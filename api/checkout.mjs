// GET  /api/checkout                 -> packages, and whether checkout is open
// GET  /api/checkout?session_id=...  -> status for the thank-you page (no personal data)
// POST /api/checkout {package, ref}  -> a Stripe-hosted checkout page to send the shopper to
import {readJson,send,clip} from './_lib.mjs';
import {PACKAGES,TAX_CODE,byId} from './_catalog.mjs';
import {stripe,isLive,closedReason,taxReady,siteOrigin} from './_stripe.mjs';
export default async function handler(req,res){
  try{
    let closed=closedReason();
    if(!closed&&!(await taxReady()))closed='no active tax registration';
    if(req.method==='GET'){
      const id=new URL(req.url,'http://x').searchParams.get('session_id');
      if(id){
        if(closed||!/^cs_(test|live)_\w+$/.test(id))return send(res,404,{error:'not found'});
        const s=await stripe().checkout.sessions.retrieve(id);
        return send(res,200,{status:s.status,paid:s.payment_status!=='unpaid',package:s.metadata?.package||null,total_cents:s.amount_total});
      }
      if(closed)console.log('checkout closed:',closed);
      return send(res,200,{open:!closed,test:!closed&&!isLive(),packages:PACKAGES});
    }
    if(req.method!=='POST')return send(res,405,{error:'GET or POST only'});
    if(closed){console.log('checkout closed:',closed);return send(res,503,{error:'checkout is not open'})}
    const body=await readJson(req);
    const p=byId(body.package);
    if(!p)return send(res,400,{error:'unknown package'});
    // Referral code for Share & Earn. Kept on the order so commissions can be worked out later.
    const ref=/^[\w-]{1,60}$/.test(body.ref||'')?body.ref:'';
    const metadata={source:'mgw-site',package:p.id,...(ref?{ref}:{})};
    const origin=siteOrigin();
    const s=await stripe().checkout.sessions.create({
      mode:'payment',
      line_items:[{quantity:1,adjustable_quantity:{enabled:true,minimum:1,maximum:10},
        price_data:{currency:'usd',unit_amount:p.cents,tax_behavior:'exclusive',product_data:{name:`Mama Green Wellness ${p.name}`,description:p.line,tax_code:TAX_CODE,metadata:{package:p.id}}}}],
      automatic_tax:{enabled:true},
      shipping_address_collection:{allowed_countries:['US']},
      phone_number_collection:{enabled:true},
      custom_fields:[{key:'gift_note',type:'text',optional:true,label:{type:'custom',custom:'Gift note (if this is a gift)'},text:{maximum_length:200}}],
      // Several states only honor a return policy the shopper could see before paying. Keep in step with POLICIES in src/data.js.
      custom_text:{submit:{message:`Ships within 5 business days. Unopened boxes can be returned within 30 days of delivery, and you cover return shipping. Opened food, body care and cleaning products can't be returned unless they arrive damaged, wrong or unsafe. [Shipping policy](${origin}/#/policies/shipping) and [returns policy](${origin}/#/policies/returns).`}},
      metadata,payment_intent_data:{metadata},
      integration_identifier:'mgw_care_package_qhvzkrtw',
      success_url:`${origin}/?session_id={CHECKOUT_SESSION_ID}#/care-packages/thanks`,
      cancel_url:`${origin}/#/care-packages`
    });
    return send(res,200,{url:s.url});
  }catch(e){console.error('checkout failed',e.type||'',clip(e.message,300));return send(res,500,{error:'checkout failed'})}
}
