// Stripe setup shared by the checkout and the webhook. Keys live only in Vercel environment variables.
import Stripe from 'stripe';
let client;
export function stripe(){
  // STRIPE_API_HOST/PORT are only for the automated tests, which run against a local stand-in.
  if(!client)client=new Stripe(process.env.STRIPE_SECRET_KEY,process.env.STRIPE_API_HOST?{host:process.env.STRIPE_API_HOST,port:process.env.STRIPE_API_PORT,protocol:'http',maxNetworkRetries:0}:{});
  return client;
}
export const isLive=()=>/^(sk|rk)_live_/.test(process.env.STRIPE_SECRET_KEY||'');
// Why checkout is closed, or null when it can take an order.
export function closedReason(){
  const e=process.env;
  if(!e.STRIPE_SECRET_KEY)return 'no Stripe key';
  if(!e.STRIPE_WEBHOOK_SECRET)return 'no webhook secret';
  if(!e.SUPABASE_URL||!e.SUPABASE_SERVICE_ROLE_KEY)return 'orders cannot be saved';
  if(isLive()&&e.CHECKOUT_LIVE!=='on')return 'live payments not switched on';
  if(!isLive()&&e.VERCEL_ENV==='production')return 'test key on the public site';
  return null;
}
let taxOk=false;
// Stripe silently collects no tax without an active registration, so real sales stay closed until there is one.
export async function taxReady(){
  if(!isLive()||taxOk)return true;
  const r=await stripe().tax.registrations.list({status:'active',limit:1});
  taxOk=r.data.length>0;
  return taxOk;
}
export function siteOrigin(){
  const e=process.env;
  if(e.VERCEL_ENV==='production')return 'https://mamagreenwellness.com';
  const h=e.VERCEL_BRANCH_URL||e.VERCEL_URL;
  return h?`https://${h}`:'http://localhost:3000';
}
