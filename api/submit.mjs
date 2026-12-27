import {readJson,send,insert,clip} from './_lib.mjs';
const KINDS=new Set(['Wellness Check','Waitlist','Consultation request','Ask Mama follow-up','Partner inquiry','Grow application','Grow interest','Kitchen service inquiry','Factor Herbals early access','Newsletter','Contact message','Member profile','Affiliate signup','Shop for you request']);
export default async function handler(req,res){
  if(req.method!=='POST')return send(res,405,{error:'POST only'});
  try{
    const body=await readJson(req);
    const kind=String(body.kind||'');
    if(!KINDS.has(kind))return send(res,400,{error:'unknown form'});
    const data=body.data&&typeof body.data==='object'?body.data:{};
    if(data.website)return send(res,200,{ok:true}); // honeypot
    const email=clip(String(data.email||data.contact||'').trim(),200);
    await insert('submissions',{kind,email:email||null,name:clip(String(data.name||data.first_name||'').trim(),200)||null,data,page:clip(String(body.page||''),200),user_agent:clip(req.headers['user-agent']||'',300)});
    return send(res,200,{ok:true});
  }catch(e){console.error('submit failed',e.message);return send(res,500,{error:'could not save'})}
}
