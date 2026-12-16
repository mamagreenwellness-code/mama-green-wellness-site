// Shared helpers for the serverless functions. Secrets live only in Vercel environment variables.
export async function readJson(req){
  if(req.body&&typeof req.body==='object')return req.body;
  const chunks=[];for await(const c of req)chunks.push(c);
  const raw=Buffer.concat(chunks).toString('utf8');
  if(raw.length>60000)throw new Error('too large');
  return raw?JSON.parse(raw):{};
}
export function send(res,code,obj){res.statusCode=code;res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(obj))}
export async function insert(table,row){
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY||process.env.SUPABASE_PUBLISHABLE_KEY;
  if(!url||!key)throw new Error('Supabase is not configured');
  const r=await fetch(`${url.replace(/\/$/,'')}/rest/v1/${table}`,{method:'POST',headers:{apikey:key,...(key.startsWith('eyJ')?{Authorization:`Bearer ${key}`}:{}),'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row)});
  if(!r.ok)throw new Error(`Supabase ${r.status}: ${(await r.text()).slice(0,200)}`);
}
export const clip=(v,n=2000)=>typeof v==='string'?v.slice(0,n):v;
