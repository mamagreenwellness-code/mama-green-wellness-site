// Stripe calls this after a payment. It is the only thing that records an order: shoppers can close the
// tab before the thank-you page loads. Any failure returns 500 so Stripe tries again.
import {stripe,closedReason} from './_stripe.mjs';
const json=(status,o)=>Response.json(o,{status});
async function db(method,path,body,prefer){
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  const r=await fetch(`${process.env.SUPABASE_URL.replace(/\/$/,'')}/rest/v1/${path}`,{method,headers:{apikey:key,...(key.startsWith('eyJ')?{Authorization:`Bearer ${key}`}:{}),'Content-Type':'application/json',Prefer:prefer},body:JSON.stringify(body)});
  if(!r.ok)throw new Error(`Supabase ${r.status}: ${(await r.text()).slice(0,200)}`);
  return r.status===204||r.status===201&&!prefer.includes('representation')?null:r.json();
}
const idOf=x=>typeof x==='string'?x:x?.id||null;
async function saveOrder(id,failed){
  // Read the session fresh, so events that arrive late or twice still leave the order in its true state.
  const s=await stripe().checkout.sessions.retrieve(id,{expand:['line_items']});
  if(s.metadata?.source!=='mgw-site')return;
  const c=s.customer_details||{},ship=s.collected_information?.shipping_details||{};
  await db('POST','orders?on_conflict=stripe_session_id',{
    stripe_session_id:s.id,stripe_payment_intent:idOf(s.payment_intent),livemode:s.livemode,
    payment_status:s.payment_status!=='unpaid'?'paid':failed?'failed':'processing',
    package:s.metadata.package,quantity:s.line_items?.data?.[0]?.quantity||1,
    subtotal_cents:s.amount_subtotal,tax_cents:s.total_details?.amount_tax||0,total_cents:s.amount_total,currency:s.currency,
    name:ship.name||c.name||null,email:c.email||null,phone:c.phone||null,shipping_address:ship.address||null,
    gift_note:s.custom_fields?.find(f=>f.key==='gift_note')?.text?.value||null,ref:s.metadata.ref||null
  },'resolution=merge-duplicates,return=minimal');
}
async function saveRefund(ch){
  if(ch.metadata?.source!=='mgw-site')return;
  const rows=await db('PATCH',`orders?stripe_payment_intent=eq.${encodeURIComponent(idOf(ch.payment_intent))}`,{refunded_cents:ch.amount_refunded},'return=representation');
  if(!rows.length)throw new Error('refund arrived before its order'); // Stripe retries
}
export async function POST(request){
  if(closedReason())return json(503,{error:'not configured'});
  let event;
  try{event=stripe().webhooks.constructEvent(await request.text(),request.headers.get('stripe-signature')||'',process.env.STRIPE_WEBHOOK_SECRET)}
  catch(e){console.error('webhook signature rejected');return json(400,{error:'bad signature'})}
  try{
    const o=event.data.object;
    if(event.type==='checkout.session.completed'||event.type==='checkout.session.async_payment_succeeded')await saveOrder(o.id,false);
    else if(event.type==='checkout.session.async_payment_failed')await saveOrder(o.id,true);
    else if(event.type==='charge.refunded')await saveRefund(o);
    return json(200,{received:true});
  }catch(e){console.error('webhook failed',event.type,event.id,e.message);return json(500,{error:'try again'})}
}
