// Live campaign numbers for the site tracker. Aggregates only, no personal data.
export default async function handler(req,res){
  res.setHeader('Content-Type','application/json');
  try{
    const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY||process.env.SUPABASE_PUBLISHABLE_KEY;
    if(!url||!key)throw new Error('Supabase is not configured');
    const r=await fetch(`${url.replace(/\/$/,'')}/rest/v1/rpc/campaign_stats`,{method:'POST',headers:{apikey:key,...(key.startsWith('eyJ')?{Authorization:`Bearer ${key}`}:{}),'Content-Type':'application/json'},body:'{}'});
    if(!r.ok)throw new Error(`Supabase ${r.status}`);
    const s=await r.json();
    res.setHeader('Cache-Control','public, s-maxage=15, stale-while-revalidate=60');
    res.statusCode=200;res.end(JSON.stringify({wellness_checks:+s.wellness_checks||0,checks_today:+s.checks_today||0,raised_cents:+s.raised_cents||0,backers:+s.backers||0,as_of:s.as_of}));
  }catch(e){console.error('stats failed',e.message);res.setHeader('Cache-Control','no-store');res.statusCode=503;res.end(JSON.stringify({error:'unavailable'}))}
}
