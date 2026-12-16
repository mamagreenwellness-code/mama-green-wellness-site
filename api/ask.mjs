import {readJson,send,insert,clip} from './_lib.mjs';
import {SYSTEM,PAGES,IDS} from './_prompt.mjs';
const TOOLS=[
 {name:'request_followup',description:'Show a short form so a real person from the Mama Green team can follow up. Use when you cannot answer, or for pricing, booking, a consultation or a custom plan.',input_schema:{type:'object',properties:{topic:{type:'string'}},required:['topic']}},
 {name:'go_to',description:'Offer a button to a page: '+PAGES.join(', ')+', or a product id.',input_schema:{type:'object',properties:{page:{type:'string'}},required:['page']}},
 {name:'add_to_box',description:"Add products to the visitor's box. Exact product ids only.",input_schema:{type:'object',properties:{items:{type:'array',items:{type:'string',enum:IDS}}},required:['items']}}
];
function endpoint(req){
  if(process.env.ANTHROPIC_API_KEY)return {url:'https://api.anthropic.com/v1/messages',headers:{'x-api-key':process.env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01'},model:process.env.ASK_MODEL||'claude-sonnet-5-5'};
  const token=process.env.AI_GATEWAY_API_KEY||req.headers['x-vercel-oidc-token']||process.env.VERCEL_OIDC_TOKEN;
  if(!token)throw new Error('No AI credentials');
  return {url:'https://ai-gateway.vercel.sh/v1/messages',headers:{Authorization:`Bearer ${token}`,'anthropic-version':'2023-06-01'},model:process.env.ASK_MODEL||'anthropic/claude-sonnet-5.5'};
}
export default async function handler(req,res){
  if(req.method!=='POST')return send(res,405,{error:'POST only'});
  let question='';
  try{
    const body=await readJson(req);
    const msgs=(Array.isArray(body.messages)?body.messages:[]).filter(m=>m&&(m.role==='user'||m.role==='assistant')&&typeof m.content==='string').slice(-12).map(m=>({role:m.role,content:clip(m.content,1500)}));
    while(msgs.length&&msgs[0].role!=='user')msgs.shift();
    if(!msgs.length||msgs[msgs.length-1].role!=='user')return send(res,400,{error:'no question'});
    question=msgs[msgs.length-1].content;
    const ep=endpoint(req);const out={text:'',go:null,add:[],followup:null};
    let convo=msgs.slice();
    for(let turn=0;turn<3;turn++){
      const r=await fetch(ep.url,{method:'POST',headers:{'Content-Type':'application/json',...ep.headers},body:JSON.stringify({model:ep.model,max_tokens:900,system:[{type:'text',text:SYSTEM,cache_control:{type:'ephemeral'}}],tools:TOOLS,messages:convo})});
      if(!r.ok)throw new Error(`AI ${r.status}: ${(await r.text()).slice(0,300)}`);
      const j=await r.json();
      const text=(j.content||[]).filter(b=>b.type==='text').map(b=>b.text).join('\n').trim();
      if(text)out.text=(out.text?out.text+'\n\n':'')+text;
      const uses=(j.content||[]).filter(b=>b.type==='tool_use');
      if(j.stop_reason!=='tool_use'||!uses.length)break;
      const results=uses.map(u=>{const i=u.input||{};
        if(u.name==='request_followup')out.followup=String(i.topic||'your question');
        if(u.name==='go_to')out.go=String(i.page||'');
        if(u.name==='add_to_box')out.add=(i.items||[]).filter(x=>IDS.includes(x));
        return {type:'tool_result',tool_use_id:u.id,content:'done'}});
      convo=[...convo,{role:'assistant',content:j.content},{role:'user',content:results}];
    }
    if(!out.text)out.text="Let me get back to you on that. Leave your name and the best way to reach you, and someone from our team will follow up.",out.followup=out.followup||'your question';
    try{await insert('ask_logs',{question:clip(question,1500),answer:clip(out.text,4000),followup:!!out.followup,page:clip(String(body.page||''),200)})}catch(e){console.error('log failed',e.message)}
    return send(res,200,out);
  }catch(e){console.error('ask failed',e.message);return send(res,502,{error:'Mama is unavailable right now',...(req.headers['x-mgw-debug']==='1'?{detail:String(e.message).slice(0,240)}:{})})}
}
