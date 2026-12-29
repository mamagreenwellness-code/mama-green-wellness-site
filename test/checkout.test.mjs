// Runs the real handlers and the real Stripe SDK against a local stand-in for Stripe and Supabase.
import {test,before,after,beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {Readable} from 'node:stream';
import Stripe from 'stripe';
let server,calls=[],session,regs=[],orders=[];
const WH='whsec_test';
Object.assign(process.env,{STRIPE_WEBHOOK_SECRET:WH,SUPABASE_SERVICE_ROLE_KEY:'sb_secret_x',STRIPE_API_HOST:'127.0.0.1'});
before(async()=>{
  server=http.createServer(async(q,r)=>{
    let b='';for await(const c of q)b+=c;calls.push({m:q.method,u:q.url,b,h:q.headers});
    const out=(o,c=200)=>{r.writeHead(c,{'Content-Type':'application/json'});r.end(o===null?'':JSON.stringify(o))};
    if(q.url.startsWith('/v1/tax/registrations'))return out({object:'list',data:regs});
    if(q.method==='POST'&&q.url==='/v1/checkout/sessions')return out({id:'cs_test_1',url:'https://checkout.stripe.com/c/pay/cs_test_1'});
    if(q.url.startsWith('/v1/checkout/sessions/'))return out(session);
    if(q.url.startsWith('/rest/v1/orders')){
      if(q.method==='POST'){const o=JSON.parse(b),i=orders.findIndex(x=>x.stripe_session_id===o.stripe_session_id);i<0?orders.push(o):Object.assign(orders[i],o);return out(null,201)}
      const pi=q.url.split('eq.')[1],rows=orders.filter(o=>o.stripe_payment_intent===pi);rows.forEach(o=>Object.assign(o,JSON.parse(b)));return out(rows)}
    out({error:{message:'unexpected '+q.url}},404)}).listen(0);
  await new Promise(r=>server.once('listening',r));
  process.env.STRIPE_API_PORT=String(server.address().port);process.env.SUPABASE_URL=`http://127.0.0.1:${server.address().port}`;
});
after(()=>server.close());
beforeEach(()=>{calls=[];orders=[];regs=[];process.env.STRIPE_SECRET_KEY='rk_test_x';delete process.env.VERCEL_ENV;delete process.env.CHECKOUT_LIVE;delete process.env.VERCEL_URL;
  session={id:'cs_test_1',status:'complete',payment_status:'paid',livemode:false,payment_intent:'pi_1',currency:'usd',amount_subtotal:30000,amount_total:32670,total_details:{amount_tax:2670},metadata:{source:'mgw-site',package:'greens',ref:'tye-ab12'},customer_details:{name:'Pat',email:'p@example.com',phone:'+14045550100'},collected_information:{shipping_details:{name:'Pat Lee',address:{state:'GA',postal_code:'30303'}}},custom_fields:[{key:'gift_note',text:{value:'For you'}}],line_items:{data:[{quantity:1}]}}});
// A fresh copy of the modules each time, so nothing is remembered between tests.
let n=0;const load=f=>import(`../api/${f}.mjs?${n++}`);
async function call(method,url,body){const {default:h}=await load('checkout');const req=Readable.from(body?[Buffer.from(JSON.stringify(body))]:[]);Object.assign(req,{method,url,headers:{}});
  return new Promise(done=>{const res={setHeader(){},end(t){done({status:this.statusCode,body:JSON.parse(t)})}};h(req,res)})}
async function hook(type,object,secret=WH){const {POST}=await load('stripe-webhook');const payload=JSON.stringify({id:'evt_1',object:'event',type,data:{object}});
  const sig=new Stripe('sk_test_x').webhooks.generateTestHeaderString({payload,secret});return (await POST(new Request('http://x',{method:'POST',body:payload,headers:{'stripe-signature':sig}}))).status}
const created=()=>new URLSearchParams(calls.find(c=>c.m==='POST'&&c.u==='/v1/checkout/sessions').b);

test('charges the listed price with tax, US shipping and the referral code',async()=>{
  const r=await call('POST','/api/checkout',{package:'greens',ref:'tye-ab12',cents:1});
  assert.equal(r.status,200);assert.match(r.body.url,/^https:\/\/checkout\.stripe\.com/);
  const b=created();
  assert.equal(b.get('line_items[0][price_data][unit_amount]'),'30000');
  assert.equal(b.get('line_items[0][price_data][tax_behavior]'),'exclusive');
  assert.equal(b.get('automatic_tax[enabled]'),'true');
  assert.equal(b.get('shipping_address_collection[allowed_countries][0]'),'US');
  assert.equal(b.get('metadata[ref]'),'tye-ab12');assert.equal(b.get('payment_intent_data[metadata][source]'),'mgw-site');
  assert.equal([...b.keys()].some(k=>k.startsWith('payment_method_types')),false);
  assert.match(b.get('custom_text[submit][message]'),/within 30 days.*#\/policies\/returns\)/);
});
test('refuses unknown packages and drops malformed referral codes',async()=>{
  assert.equal((await call('POST','/api/checkout',{package:'free'})).status,400);
  await call('POST','/api/checkout',{package:'root',ref:'<script>'});assert.equal(created().get('metadata[ref]'),null);
});
test('stays closed without a key, with a test key in production, and with an unapproved live key',async()=>{
  const open=async()=>(await call('GET','/api/checkout')).body.open;
  assert.equal(await open(),true);
  process.env.VERCEL_ENV='production';assert.equal(await open(),false);
  process.env.STRIPE_SECRET_KEY='rk_live_x';assert.equal(await open(),false);
  assert.equal((await call('POST','/api/checkout',{package:'root'})).status,503);
  process.env.CHECKOUT_LIVE='on';assert.equal(await open(),false,'no tax registration');
  regs=[{id:'taxreg_1'}];assert.equal(await open(),true);
  delete process.env.STRIPE_SECRET_KEY;const r=await call('GET','/api/checkout');assert.equal(r.body.open,false);assert.equal(r.body.packages.length,3);
});
test('thank-you lookup shares no personal data',async()=>{
  const r=await call('GET','/api/checkout?session_id=cs_test_1');
  assert.deepEqual(r.body,{status:'complete',paid:true,package:'greens',total_cents:32670});
  assert.equal((await call('GET','/api/checkout?session_id=../x')).status,404);
});
test('a paid checkout is saved once, even if Stripe sends it twice',async()=>{
  assert.equal(await hook('checkout.session.completed',{id:'cs_test_1'}),200);assert.equal(await hook('checkout.session.completed',{id:'cs_test_1'}),200);
  assert.equal(orders.length,1);const o=orders[0];
  assert.deepEqual([o.payment_status,o.package,o.tax_cents,o.total_cents,o.ref,o.name,o.gift_note],['paid','greens',2670,32670,'tye-ab12','Pat Lee','For you']);
});
test('slow bank payments wait, then clear or fail',async()=>{
  session.payment_status='unpaid';await hook('checkout.session.completed',{id:'cs_test_1'});assert.equal(orders[0].payment_status,'processing');
  await hook('checkout.session.async_payment_failed',{id:'cs_test_1'});assert.equal(orders[0].payment_status,'failed');
  session.payment_status='paid';await hook('checkout.session.async_payment_succeeded',{id:'cs_test_1'});assert.equal(orders[0].payment_status,'paid');
});
test('refunds update the order, and retry if the order is not there yet',async()=>{
  const ch={payment_intent:'pi_1',amount_refunded:32670,metadata:{source:'mgw-site'}};
  assert.equal(await hook('charge.refunded',ch),500);
  await hook('checkout.session.completed',{id:'cs_test_1'});assert.equal(await hook('charge.refunded',ch),200);assert.equal(orders[0].refunded_cents,32670);
});
test('forged and unrelated events change nothing',async()=>{
  assert.equal(await hook('checkout.session.completed',{id:'cs_test_1'},'whsec_wrong'),400);
  session.metadata={};assert.equal(await hook('checkout.session.completed',{id:'cs_test_1'}),200);
  assert.equal(await hook('charge.refunded',{payment_intent:'pi_9',amount_refunded:1,metadata:{}}),200);assert.equal(orders.length,0);
});
