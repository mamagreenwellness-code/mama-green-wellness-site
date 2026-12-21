// Top referrers leaderboard (opted-in affiliates only) and, with ?code=, one affiliate's own counts. Aggregates only.
export default async function handler(req,res){
  res.setHeader('Content-Type','application/json');
  try{
    const url=(process.env.SUPABASE_URL||'').replace(/\/$/,''),key=process.env.SUPABASE_SERVICE_ROLE_KEY||process.env.SUPABASE_PUBLISHABLE_KEY;
    if(!url||!key)throw new Error('Supabase is not configured');
    const h={apikey:key,...(key.startsWith('eyJ')?{Authorization:`Bearer ${key}`}:{}),'Content-Type':'application/json'};
    const rpc=async(fn,body)=>{const r=await fetch(`${url}/rest/v1/rpc/${fn}`,{method:'POST',headers:h,body:JSON.stringify(body)});if(!r.ok)throw new Error(`Supabase ${r.status}`);return r.json()};
    const code=String((new URL(req.url,'http://x')).searchParams.get('code')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,40);
    const [leaders,mine]=await Promise.all([rpc('top_referrers',{p_limit:20}),code?rpc('my_referrals',{p_code:code}):Promise.resolve(null)]);
    res.setHeader('Cache-Control',code?'private, no-store':'public, s-maxage=30, stale-while-revalidate=120');
    res.statusCode=200;res.end(JSON.stringify({leaders:(leaders||[]).map(r=>({rank:r.rank,name:r.name,checks:r.checks,people:r.people})),mine:mine&&mine[0]?{checks:mine[0].checks,people:mine[0].people}:null}));
  }catch(e){console.error('leaders failed',e.message);res.setHeader('Cache-Control','no-store');res.statusCode=503;res.end(JSON.stringify({error:'unavailable'}))}
}
