const AS={step:0,ans:{},lead:null};
function asProg(){return `<div class="as-top"><a href="#/" style="color:var(--lime);font-weight:800;text-decoration:none;font-size:14px">✕ Exit</a><div class="as-prog">${DIMS.map((d,i)=>`<i class="${AS.step-1>i||AS.step>8?'d':''}"></i>`).join('')}</div><span style="font-size:13px;font-weight:700;opacity:.8">${AS.step>=1&&AS.step<=8?AS.step+' of 8':''}</span></div>`}
const PROF=[
 ['industry','Your industry or field (pick all that apply)',['Food & beverage','Health & wellness','Beauty & personal care','Retail & e-commerce','Professional services','Creative & media','Tech','Real estate','Trades & construction','Nonprofit & community','Education','Healthcare','Government','Transportation & logistics','Finance & insurance','Other'],true],
 ['stage','Where your business is',['Idea stage','Under 1 year','1 to 3 years','3 to 10 years','10+ years']],
 ['hours','Hours you work in a typical week',['Under 30','30 to 45','45 to 60','60+']],
 ['household','People in your household',['Just me','2','3 to 4','5+']],
 ['meals','Home-cooked meals in a typical week',['0 to 2','3 to 5','6 to 10','11+']],
 ['focus','What you want more of right now (pick any)',['Energy','Less stress','Better sleep','Eating better','Movement','Family time','Time for me','Hydration','More money','Community','Peace of mind','Purpose'],true],
 ['interest','What sounds helpful (pick any)',['Juice reset','Weekly meal prep','Wellness Care Package','Healthy home goods','Healthy restaurant deals','Wellness tips by email','Wellness events','Backing wellness brands','Selling my products on Mama Green','Hosting a Wellness Check','Just the check for now'],true],
 ['diet','How you eat (pick any)',['Plant-based / vegan','Vegetarian','Pescatarian','Flexitarian','Gluten-free','Dairy-free','Halal','Kosher','No restrictions'],true],
 ['goal2027','Your wellness goals for 2027 (pick any)',['More energy','Lose or manage weight','Less stress','Better sleep','Grow my money','Cook at home more','Stronger relationships','Detox my home','Start or grow a business','Mental health'],true]
];
AS.prof=AS.prof||{};
function profHTML(){return `<div class="as-step on as-gate"><div class="eyebrow" style="color:var(--lime)">You, your business and your home</div><h2>A little about <em>your world.</em></h2><p class="lede" style="margin-top:10px">A few quick taps so your snapshot fits your life and your business.</p>
 <form id="profForm" class="prof"><label class="full">Business name<input id="pBiz" required autocomplete="organization" value="${esc(AS.prof.biz||'')}"></label><label>ZIP code<input id="pZip" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" autocomplete="postal-code" value="${esc(AS.prof.zip||'')}" placeholder="30303"></label><label>City<input id="pCity" autocomplete="address-level2" value="${esc(AS.prof.city||'')}" placeholder="Atlanta"></label>
 ${PROF.map(([k,l,opts,multi])=>`<div class="full pq"><b>${l}</b><div class="chips" data-k="${k}" data-multi="${multi?1:''}">${opts.map(o=>`<button type="button" class="${[].concat(AS.prof[k]||[]).includes(o)?'on':''}">${o}</button>`).join('')}</div></div>`).join('')}
 <div class="full as-nav"><button type="button" class="btn btn-line asBackBtn" style="color:var(--cream)">← Back</button><button class="btn btn-lime">Next →</button></div></form></div>`}

/* Optional demographics for community wellness research (12-21). Every question has "Prefer not to say"; the whole step can be skipped. */
const DEMOG=[
 ['age','Age',['18–24','25–34','35–44','45–54','55–64','65+','Prefer not to say']],
 ['gender','Gender (pick all that apply)',['Woman','Man','Non-binary','Transgender','Another identity','Prefer not to say'],true],
 ['race','Race and ethnicity (pick all that apply)',['Black or African American','African','Caribbean','Hispanic or Latino','White','Asian','Middle Eastern or North African','American Indian or Alaska Native','Native Hawaiian or Pacific Islander','Another background','Prefer not to say'],true],
 ['household','People in your home',['Just me','2','3–4','5 or more','Prefer not to say']],
 ['kids','Children under 18 at home',['Yes','No','Prefer not to say']],
 ['income','Household income (yearly)',['Under $25k','$25k–$50k','$50k–$75k','$75k–$100k','$100k–$150k','$150k+','Prefer not to say']],
 ['education','Highest education',['High school or less','Some college or trade school','Associate degree','Bachelor\'s degree','Graduate degree','Prefer not to say']],
 ['work','Work life (pick all that apply)',['Full-time','Part-time','Business owner or self-employed','Student','Retired','Not working right now','Caregiver at home','Veteran or military','Prefer not to say'],true]
];
AS.demo=AS.demo||{};
function demoHTML(){return `<div class="as-step on as-gate"><div class="eyebrow" style="color:var(--lime)">About you · optional</div><h2>Help us see <em>the whole village.</em></h2><p class="lede" style="margin-top:10px">These answers help us understand wellness across our communities and bring the right resources to the right neighborhoods. Every question is optional.</p>
 <form id="demoForm" class="prof">${DEMOG.map(([k,l,opts,multi])=>`<div class="full pq"><b>${l}</b><div class="chips" data-k="${k}" data-multi="${multi?1:''}">${opts.map(o=>`<button type="button" class="${[].concat(AS.demo[k]||[]).includes(o)?'on':''}">${o}</button>`).join('')}</div></div>`).join('')}
 <p class="full fine" style="opacity:.85">How we use this: we study it only in combined, de-identified form (no names, emails or phone numbers) to understand community wellness. We never sell it, and it's never used to decide prices or what you can buy.</p>
 <div class="full as-nav"><button type="button" class="btn btn-line asBackBtn" style="color:var(--cream)">← Back</button><button type="button" class="btn btn-line" id="demoSkip" style="color:var(--cream)">Skip</button><button class="btn btn-lime">Next →</button></div></form></div>`}
/* ===== Wellness Check v2: one tap per screen, saved progress, ladder, world compare ===== */
const SEQ=['intro',...[0,1,2,3,4,5,6,7].map(q=>'q'+q),'half',...[8,9,10,11,12,13,14,15].map(q=>'q'+q),'ladder','deep','prof','demo','contact','res'];
const FACES=[['😣','Not at all'],['😕','Rarely'],['😐','Sometimes'],['🙂','Mostly'],['🤩','Absolutely']];
const DCOL=k=>ICO[k][0];
const WORLD={us:48.9,world:33,src:'Gallup Life Evaluation Index: thriving = today 7+ and in 5 years 8+. U.S. Q1 2025; world = 2024 median of 142 countries.'};
const FACT={'4-0':['🌍','Gallup: <b>18%</b> of U.S. adults felt lonely "a lot" yesterday. You\'re not alone in this.'],'6-0':['🌍','Federal Reserve: <b>63%</b> of U.S. adults could cover a $400 surprise with cash. Wherever you are, this is a judgment-free zone.'],'0-0':['🌙','Most adults need 7 or more hours of sleep. Rest is part of the work.']};
const WCKEY='mgw.wc';
AS.i=AS.i||0;AS.ladder=AS.ladder||{};
function wcSave(){try{localStorage.setItem(WCKEY,JSON.stringify({i:AS.i,ans:AS.ans,ladder:AS.ladder,prof:AS.prof,demo:AS.demo,deep:AS.deep,at:Date.now()}))}catch(e){}}
function wcLoad(){try{return JSON.parse(localStorage.getItem(WCKEY)||'null')}catch(e){return null}}
function wcClear(){try{localStorage.removeItem(WCKEY)}catch(e){}}
const doneDims=()=>DIMS.filter((d,i)=>AS.ans[i+'-0']&&AS.ans[i+'-1']).length;
function asProg(){const cur=SEQ[AS.i];if(cur==='intro'||cur==='res')return `<div class="as-top"><a href="#/" class="as-x">✕ Exit</a></div>`;
 const bars=DIMS.map((d,i)=>{const n=(AS.ans[i+'-0']?1:0)+(AS.ans[i+'-1']?1:0);return `<i style="--c:${DCOL(d.k)}" class="${n===2?'d':''}"><b style="width:${n*50}%"></b></i>`}).join('');
 return `<div class="as-top"><button class="as-x" id="asBack" aria-label="Back">‹</button><div class="as-prog2">${bars}</div><span class="as-saved" title="Progress saved on this device">✓ Saved</span></div>`}
function qHTML(q){const di=q>>1,qi=q&1,d=DIMS[di],key=di+'-'+qi,v=AS.ans[key];
 const toast=qi===0&&di>0&&AS.ans[(di-1)+'-1']?`<div class="as-toast"><span>🌱</span><div><b>${DIMS[di-1].s} unlocked</b><small>${doneDims()} of 8 slices filled on your wheel</small></div></div>`:'';
 const f=FACT[key]?`<div class="as-fact"><span>${FACT[key][0]}</span><p>${FACT[key][1]}</p></div>`:'';
 const head=`<div class="as-kick"><span>${d.s} · ${qi+1} of 2</span><span>${di+1} / 8</span></div>`;
 if(key==='1-1'){ // this-or-that picture cards
  return `<div class="as-step on as-q">${toast}${head}<h2 class="as-qh">Which looks more like your <em>Tuesday</em> dinner?</h2>
  <div class="tot"><button data-v="5" class="${v===5?'on':''}"><span class="ph" style="background-image:url(img/hf-meal-prep.jpg)"></span><b>Home-cooked, plant-forward</b></button><button data-v="1" class="${v===1?'on':''}"><span class="ph em">🍟</span><b>Whatever's fastest</b></button></div>
  <button class="as-mid ${v===3?'on':''}" data-v="3">Honestly, somewhere in between</button>${f}</div>`}
 return `<div class="as-step on as-q">${toast}${head}<div class="as-card" style="--c:${DCOL(d.k)}"><div class="ic">${icon(d.k)}</div><h2 class="as-qh">${d.q[qi]}</h2><p>How true is this for you lately?</p></div>
 <div class="as-opts">${FACES.map((o,j)=>`<button data-v="${j+1}" class="${v===j+1?'on':''}"><span>${o[0]}</span>${o[1]}${v===j+1?'<i>✓</i>':''}</button>`).join('')}</div>${f}
 <p class="as-hint">Tap an answer to keep going · <button class="link" id="asLater">Finish later</button></p></div>`}
function ladderHTML(){const L=AS.ladder,stage=L.now==null?'now':'future';
 let rungs='';for(let n=10;n>=0;n--)rungs+=`<button data-n="${n}" class="${L.now===n?'now':''} ${L.future===n?'fut':''} ${L.now!=null&&n<L.now?'below':''}"><span>${n}</span><i></i></button>`;
 return `<div class="as-step on as-lad"><div class="eyebrow" style="color:var(--lime)">Last one · the big picture</div>
 <h2>Picture a ladder. The top step is your <em>best possible life.</em> ${stage==='now'?'Where are you standing today?':'Where will you be in five years?'}</h2>
 <p class="lede" style="margin-top:10px">This is the same question asked of people in 140+ countries, so you can see how you compare.</p>
 <div class="lad"><div class="rungs">${rungs}</div><div class="lad-read">${L.now!=null?`<b>${L.now}</b><span>Today, step ${L.now}</span>`:'<span>Tap a step</span>'}${L.now!=null?`<div class="fut-box">In 5 years? ${L.future!=null?`<b>${L.future}</b>`:'<em>tap a step</em>'}</div>`:''}</div></div>
 <div class="as-nav"><button class="btn btn-lime" id="asLadNext" ${L.now!=null&&L.future!=null?'':'disabled'}>Almost done →</button>${L.now!=null?'<button class="btn btn-line" style="color:var(--cream)" id="asLadReset">Start ladder over</button>':''}</div></div>`}
function halfHTML(){const sc=DIMS.map((d,i)=>AS.ans[i+'-1']?((AS.ans[i+'-0']||3)+(AS.ans[i+'-1']||3))/2:0);const best=sc.indexOf(Math.max(...sc));
 return `<div class="as-step on as-half"><div class="eyebrow" style="color:var(--lime)">Halfway there 🎉</div><h2>Your wheel is <em>taking shape.</em></h2>
 <div class="half-grid"><div class="wheelbox">${wheelSVG(sc,{})}</div><div><div class="band"><p class="hand">So far…</p><p>Your <b>${DIMS[best].s}</b> slice is your strongest. Four more and Mama will build your plan.</p></div>
 <div class="as-nav" style="flex-direction:column;align-items:stretch"><button class="btn btn-lime" id="asNext">Keep going · 4 left (about 90 seconds)</button><button class="btn btn-line" style="color:var(--cream)" id="asLater">Save &amp; finish later</button></div>
 <p class="fine">Your answers are saved on this device, so you can close this page and pick up where you left off.</p></div></div></div>`}
function go(i){AS.i=Math.max(0,Math.min(SEQ.length-1,i));wcSave();drawAS();scrollTo(0,0)}
function drawAS(){
 const cur=SEQ[AS.i],el=$('#as');let h='';
 if(cur==='intro'){const sv=wcLoad(),res=sv&&sv.i>0&&SEQ[sv.i]!=='res'?sv:null;const n=res?DIMS.filter((d,i)=>res.ans[i+'-0']&&res.ans[i+'-1']).length:0;
  h=`<div class="as-step on"><div class="as-intro"><div><div class="eyebrow" style="color:var(--lime)">The Mama Green Wellness Check</div><h1>How <em>whole</em> do you feel?</h1><p class="lede" style="margin-top:18px">Eight parts of you: body, food, feelings, mind, people, self-belief, money and home. About 8 minutes, mostly one tap per question. You'll get your own wellness wheel, a personal note and archetype, and a free 7-day plan built around your life.</p>
  ${res?`<div class="as-resume"><div><b>Welcome back${res.prof&&res.prof.fn?', '+esc(res.prof.fn):''}</b><span>You stopped at ${SEQ[res.i].startsWith('q')?DIMS[+SEQ[res.i].slice(1)>>1].s:'the last few steps'} · ${n} of 8 done</span></div><div class="as-prog2 mini">${DIMS.map((d,i)=>`<i style="--c:${DCOL(d.k)}" class="${res.ans[i+'-0']&&res.ans[i+'-1']?'d':''}"><b style="width:${(res.ans[i+'-0']?50:0)+(res.ans[i+'-1']?50:0)}%"></b></i>`).join('')}</div><div class="as-nav" style="margin-top:14px"><button class="btn btn-lime" id="asResume">Pick up where I left off →</button><button class="btn btn-line" style="color:var(--cream)" id="asFresh">Start over</button></div></div>`:''}
  <div class="as-grid8">${DIMS.map(d=>`<div>${icon(d.k)}${d.s}</div>`).join('')}</div>
  ${res?'':'<div class="as-nav"><button class="btn btn-lime" id="asGo">Start · about 8 minutes →</button></div>'}<p class="fine">Your progress saves on this device after every tap. A self-check for reflection, not a medical or mental health diagnosis.</p></div>
  <div class="wheel-demo">${wheelSVG([5,4,3,4,5,3,4,5],{light:true})}</div></div></div>`}
 else if(cur[0]==='q')h=qHTML(+cur.slice(1));
 else if(cur==='half')h=halfHTML();
 else if(cur==='ladder')h=ladderHTML();
 else if(cur==='deep')h=deepHTML();
 else if(cur==='prof')h=profHTML();
 else if(cur==='demo')h=demoHTML();
 else if(cur==='contact'){h=`<div class="as-step on as-gate"><div class="eyebrow" style="color:var(--lime)">Almost there</div><h2>Where should we send <em>your wheel?</em></h2><p class="lede" style="margin-top:12px">Your results show right away. ${SITE_API?'We keep your answers private and use them only to follow up with you.':'This preview form is not connected, so nothing you type is sent.'}${SITE_API?'':` To save your results with our team today, use the <a href="${LIVE.assessment}" target="_blank" rel="noopener" style="color:var(--lime)">live Expo Wellness Check ↗</a>.`}</p>
  <form id="asForm"><label>First name<input id="fFn" autocomplete="given-name" required></label><label>Email<input id="fEm" type="email" autocomplete="email" required></label><label>Phone<input id="fPh" type="tel" autocomplete="tel" required></label><label>Instagram (optional)<input id="fIg" placeholder="@yourhandle" autocomplete="off"></label>
  <label class="full">Who referred you? (optional)<input id="fRef" maxlength="80" autocomplete="off" placeholder="A friend's name, your church, salon, gym or an event" value="${esc(((SEG().referred_by||'')).replace(/[-_+]/g,' ').replace(/\b[a-z]/g,c=>c.toUpperCase()))}"></label>
  <label class="full">Which best describes you?<select id="fRole"><option>Founder or professional (shopper)</option><option>Product brand or maker</option><option>Wellness or service provider</option><option>Supporter and neighbor</option></select></label>
  <label class="full chk"><input type="checkbox" id="fOk" checked><span>Email me my results, VIP launch access and Mama Green Wellness news.</span></label><label class="full chk"><input type="checkbox" id="fCall"><span>Yes, Mama Green Wellness may call and text me at this number, including automated or AI-assisted calls and texts, about my results, a free Wellness Check call and offers. Consent is not required to buy anything. Message and data rates may apply. Reply STOP to opt out.</span></label><p class="full fine" style="opacity:.85">We only call or text if you check the box above. Unsubscribe from email anytime.</p>
  <div class="full as-nav"><button class="btn btn-lime">Show my wheel →</button></div></form></div>`}
 else h=resultHTML();
 el.innerHTML='<div class="wrap">'+asProg()+h+'</div>';
 if($('#asGo'))$('#asGo').onclick=()=>go(1);
 if($('#asResume'))$('#asResume').onclick=()=>{const sv=wcLoad();AS.ans=sv.ans||{};AS.ladder=sv.ladder||{};AS.prof=Object.assign(AS.prof||{},sv.prof||{});AS.demo=Object.assign(AS.demo||{},sv.demo||{});AS.deep=Object.assign(AS.deep||{},sv.deep||{});go(sv.i)};
 if($('#asFresh'))$('#asFresh').onclick=()=>{wcClear();AS.ans={};AS.ladder={};drawAS()};
 $$('#asBack,.asBackBtn',el).forEach(b=>b.onclick=()=>go(AS.i-1));
 if($('#asNext'))$('#asNext').onclick=()=>go(AS.i+1);
 $$('#asLater',el).forEach(b=>b.onclick=()=>{wcSave();location.hash='#/'});
 if(cur[0]==='q'){const q=+cur.slice(1),key=(q>>1)+'-'+(q&1);$$('[data-v]',el).forEach(b=>b.onclick=()=>{AS.ans[key]=+b.dataset.v;$$('[data-v]',el).forEach(x=>x.classList.toggle('on',x===b));wcSave();const at=AS.i;setTimeout(()=>{if(AS.i===at)go(at+1)},380)})}
 if(cur==='ladder'){$$('.rungs button',el).forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(AS.ladder.now==null)AS.ladder.now=n;else AS.ladder.future=n;wcSave();drawAS()});
  if($('#asLadNext'))$('#asLadNext').onclick=()=>go(AS.i+1);if($('#asLadReset'))$('#asLadReset').onclick=()=>{AS.ladder={};wcSave();drawAS()}}
 if($('#asForm')){$('#asForm').onsubmit=e=>{e.preventDefault();AS.lead={fn:$('#fFn').value.trim(),em:$('#fEm').value.trim(),role:$('#fRole').value,ok:$('#fOk').checked,call:$('#fCall').checked,at:new Date().toISOString()};AS.lead.ph=$('#fPh').value.trim();AS.lead.ig=$('#fIg').value.trim();AS.lead.ref=$('#fRef').value.trim();AS.sent=SITE_API?'sending':null;go(SEQ.indexOf('res'));if(SITE_API)sendAS()}}
 if(cur==='deep')bindDeep(el);
 if(cur==='prof'){$$('.chips',el).forEach(c=>$$('button',c).forEach(b=>b.onclick=()=>{const k=c.dataset.k;if(c.dataset.multi){let v=[].concat(AS.prof[k]||[]);v=v.includes(b.textContent)?v.filter(x=>x!==b.textContent):v.concat(b.textContent);AS.prof[k]=v;b.classList.toggle('on')}else{AS.prof[k]=b.textContent;$$('button',c).forEach(x=>x.classList.toggle('on',x===b))}wcSave()}));$('#profForm').onsubmit=e=>{e.preventDefault();AS.prof.biz=$('#pBiz').value.trim();AS.prof.zip=$('#pZip').value.trim();AS.prof.city=$('#pCity').value.trim();go(AS.i+1)}}
 if(cur==='demo'){$$('.chips',el).forEach(c=>$$('button',c).forEach(b=>b.onclick=()=>{const k=c.dataset.k,t=b.textContent,pn='Prefer not to say';if(c.dataset.multi){let v=[].concat(AS.demo[k]||[]);if(t===pn)v=v.includes(pn)?[]:[pn];else{v=v.filter(x=>x!==pn);v=v.includes(t)?v.filter(x=>x!==t):v.concat(t)}AS.demo[k]=v;$$('button',c).forEach(x=>x.classList.toggle('on',v.includes(x.textContent)))}else{AS.demo[k]=AS.demo[k]===t?undefined:t;$$('button',c).forEach(x=>x.classList.toggle('on',x.textContent===AS.demo[k]))}wcSave()}));$('#demoForm').onsubmit=e=>{e.preventDefault();AS.demoAt=new Date().toISOString();go(AS.i+1)};$('#demoSkip').onclick=()=>{AS.demoSkipped=true;go(AS.i+1)}}
 if(cur==='res'){wcClear();loadNote(scoresNow());const pc=$('#planCopy');if(pc)pc.onclick=async()=>{try{await navigator.clipboard.writeText('My Mama Green 7-day plan\n'+AS.plan.map((x,i)=>`Day ${i+1}: ${x[1]}`).join('\n'));pc.textContent='Copied ✓'}catch(e){}};requestAnimationFrame(()=>requestAnimationFrame(()=>$('.res',el).classList.add('go')));bindAsk(el);$('#asAgain').onclick=()=>{AS.ans={};AS.ladder={};go(0)};$('#asBox').onclick=()=>{S.report.picks.forEach(id=>setQty(id,Math.max(1,qtyOf(id))));location.hash='#/box'};
  const sh=$('#asShare');if(sh)sh.onclick=async()=>{const t='I just took the Village Wellness Check from Mama Green Wellness. I\'m checking on my people: how whole do you feel? Take it here:';const u=(typeof refURL==='function'?refURL('#/assessment'):location.origin+'/#/assessment');try{if(navigator.share)await navigator.share({title:'Village Wellness Check',text:t,url:u});else{await navigator.clipboard.writeText(t+' '+u);sh.textContent='Link copied ✓'}}catch(e){}}}
}
function lifeStatus(){const L=AS.ladder;if(L.now==null||L.future==null)return null;return L.now>=7&&L.future>=8?'Thriving':L.now<=4&&L.future<=4?'Suffering':'Struggling'}
function compareHTML(sc){const st=lifeStatus(),L=AS.ladder;
 const bar=(l,v,c)=>`<div class="cmp-row"><div><span>${l}</span><span>${v}%</span></div><i><b style="width:${v}%;background:${c}"></b></i></div>`;
 const you=st?`<div class="cmp-you"><span>🌿</span><div>You: <b>${st==='Thriving'?'Thriving':st==='Struggling'?'Growing':'Carrying a lot'}</b> · today ${L.now}, in 5 years ${L.future}</div></div>`:'';
 const w=AS.ans['6-0'],so=AS.ans['4-0'];
 return `<div class="band cmp"><h4>You vs. the world</h4>${you}${bar('United States',WORLD.us,'#A9D6F5')}${bar('Worldwide',WORLD.world,'#F8B796')}<p class="fine" style="margin-top:6px">Share of people thriving. ${WORLD.src}</p>
 <div class="cmp-facts"><div style="--c:${DCOL('financial')}"><b>63%</b><p>of U.S. adults could cover a $400 surprise with cash.${w?` <strong>You: ${w>=4?'yes, you\'re covered':w===3?'sometimes':'not yet, and that\'s okay'}.</strong>`:''}</p><small>Federal Reserve, 2025</small></div><div style="--c:${DCOL('social')}"><b>18%</b><p>of U.S. adults felt lonely "a lot" yesterday.${so?` <strong>You: ${so>=4?'well-connected':so===3?'somewhat connected':'needing more support'}.</strong>`:''}</p><small>Gallup, 2023 to 2024</small></div></div></div>`}
function recheckURL(){const d=new Date(Date.now()+30*864e5),f=x=>x.toISOString().slice(0,10).replace(/-/g,'');const e=new Date(d.getTime()+864e5);
 return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Mama Green Wellness Check-in')+'&dates='+f(d)+'/'+f(e)+'&details='+encodeURIComponent('Retake your 3-minute Wellness Check and watch your wheel grow: https://mamagreenwellness.com/#/assessment')}
function resultHTML(){
 const sc=DIMS.map((d,i)=>((AS.ans[i+'-0']||3)+(AS.ans[i+'-1']||3))/2);
 const avg=sc.reduce((a,b)=>a+b,0)/8;
 const idx=sc.map((v,i)=>i);
 const strong=idx.filter(i=>sc[i]>=4),steady=idx.filter(i=>sc[i]>=3&&sc[i]<4),focus=idx.filter(i=>sc[i]<3).sort((a,b)=>sc[a]-sc[b]);
 const top=(focus.length?focus:idx.slice().sort((a,b)=>sc[a]-sc[b])).slice(0,2);
 const type=avg>=4?['Rooted & Thriving','Most of your wheel is full. Keep doing what works, and share it.']:avg>=3?['Steady & Growing','You have a solid base, with a couple of areas asking for a little more care.']:['Ready for a Reset','A lot is on your plate right now. Start small: one area, one habit, one week.'];
 const picks=[...new Set(top.flatMap(i=>DIMS[i].picks||[]).concat(['sunday-greens','hibiscus']))].filter(id=>byId[id]).slice(0,3);const plan=plan7(sc),arch=archetype(sc);AS.plan=plan;S.report={sc,top,picks,plan,archetype:arch,at:Date.now()};save();
 const hc=[].concat(AS.deep.conds||[]).filter(x=>x!=='Prefer not to say').length||[].concat(AS.deep.life||[]).includes('Managing a health condition');
 const li=a=>a.map(i=>`<li><b>${DIMS[i].s}</b> · ${sc[i].toFixed(1)}</li>`).join('')||'<li>None right now</li>';
 const care=sc[2]<=2?`<p class="fine" style="opacity:.9">If you're having a really hard time, you don't have to carry it alone. Talk with someone you trust or a counselor, or call or text 988 (Suicide and Crisis Lifeline, US) any time.</p>`:'';
 const name=AS.lead&&AS.lead.fn?AS.lead.fn+', h':'H';
 return `<div class="as-step on"><div class="res"><div class="wheel">${wheelSVG(sc,{icons:true})}</div><div>
  <div class="eyebrow" style="color:var(--lime)">${name}ere's your Mama Green Snapshot</div><h2>${type[0].replace(' & ',' <em>&amp;</em> ')}</h2>
  <div class="score-big"><b>${avg.toFixed(1)}</b><span>out of 5 across all eight areas</span></div><p style="opacity:.85">${type[1]}</p>
  <div class="band as-note" id="asNote"><div class="eyebrow" style="color:var(--lime)">Your wellness archetype</div><h3>${esc(arch)}</h3><div class="nt"><p class="fine">Ask Mama is writing your personal note…</p></div><p class="fine ai">Personal note written by Ask Mama, our AI, from your answers. It's encouragement, not medical advice.</p></div>
  ${planHTML(plan)}${compareHTML(sc)}
  <div class="bands">
   <div class="band"><h4>Your focus this week</h4><ul>${top.map(i=>`<li><b>${DIMS[i].n}</b> (${sc[i].toFixed(1)}): ${rootTips(i).map(esc).join(' ')}</li>`).join('')}</ul></div>
   <div class="band"><h4>Strengths to lean on (4 to 5)</h4><ul>${li(strong)}</ul></div>
   <div class="band"><h4>Steady, room for small upgrades (3)</h4><ul>${li(steady)}</ul></div>
  </div>
  <div class="band" style="margin-top:12px"><h4>From Mama's shelf · coming soon</h4><div class="picks">${picks.map(id=>`<a href="#/product/${id}"><div style="aspect-ratio:1;background:var(--paper);display:grid;place-items:center">${thumb(byId[id])}</div><span>${byId[id].name}</span></a>`).join('')}</div></div>
  <div class="as-nav" style="flex-wrap:wrap"><button class="btn btn-lime" data-ask="My Wellness Check: ${DIMS.map((d,i)=>d.s+' '+sc[i].toFixed(1)).join(', ')}. My focus areas are ${top.map(i=>DIMS[i].s).join(' and ')}. Help me make a simple plan for this week.">Make a plan with Mama</button><a class="btn btn-line" style="color:var(--cream)" href="#/myhome">Open my Home Report</a><button class="btn btn-line" style="color:var(--cream)" id="asBox">Build a box from this</button><button class="btn btn-line" style="color:var(--cream)" id="asShare">Check on your people ↗</button><a class="btn btn-line" style="color:var(--cream)" href="${recheckURL()}" target="_blank" rel="noopener">Remind me in 30 days</a><button class="btn btn-line" style="color:var(--cream)" id="asAgain">Retake</button></div>
  ${AS.lead&&SITE_API?`<p class="fine" id="asSent">${AS.sent==='ok'?'Saved. We\'ll follow up by email.':AS.sent==='fail'?'We couldn\'t save your details. <button class="link" id="asRetry" style="color:var(--lime)">Try again</button>':'Saving your results…'}</p>`:''}${AS.lead&&!SITE_API?`<p class="fine">Preview only: your details were not sent anywhere. To get your results by email today, use the <a href="${LIVE.assessment}" target="_blank" rel="noopener" style="color:var(--lime)">live Expo Wellness Check ↗</a>, which saves to our CRM.</p>`:''}
  <div class="bands" style="margin-top:12px"><div class="band"><h4>Next: your free Wellness Check call</h4><p style="opacity:.9">${hc?'You told us you\'re managing a health condition. We care, and we\'d love to listen. On a short call, our team can help shape habits around your life and your care team\'s advice.':'Want a real person in your corner? On a short call, our team talks through your wheel and can build a 30-day plan with check-ins around your life.'}</p><p style="margin-top:10px"><a class="btn btn-sm btn-lime" href="${BOOK_URL()}" ${CALENDLY?'target="_blank" rel="noopener"':''}>Book my Wellness Check call</a></p></div><div class="band"><h4>The marketplace is coming soon</h4><p style="opacity:.9">Pantry, kitchen, body and household goods that pass the Mama Standard.</p><p style="margin-top:10px"><a class="btn btn-sm btn-line" style="color:var(--cream)" href="#/shop">Take a first look</a></p></div></div>
  ${care}<p class="fine">This self-check is for reflection and goal-setting, not a clinical diagnosis. Scores of 1 to 2 mark a priority area, 3 is steady, 4 to 5 is a strength. For health concerns, talk with your doctor.</p>
 </div></div></div>`;
}

async function sendAS(){const sc=DIMS.map((d,i)=>((AS.ans[i+'-0']||3)+(AS.ans[i+'-1']||3))/2);
 const data={first_name:AS.lead.fn,email:AS.lead.em,phone:AS.lead.ph,instagram:AS.lead.ig,referred_by:AS.lead.ref||'',referral_link:(SEG().referred_by||''),role:AS.lead.role,consent:AS.lead.ok,business:AS.prof.biz||'',profile:AS.prof,scores:Object.fromEntries(DIMS.map((d,i)=>[d.s,sc[i]])),answers:AS.ans,segment:SEG(),consents:{email:{granted:!!AS.lead.ok,at:AS.lead.ok?AS.lead.at:null},calls_texts:{granted:!!AS.lead.call,at:AS.lead.call?AS.lead.at:null,wording:'call and text incl. automated/AI; not required to buy; STOP to opt out (v2026-12-19)'}},average:+(sc.reduce((a,b)=>a+b,0)/8).toFixed(2),ladder_now:AS.ladder.now??null,ladder_future:AS.ladder.future??null,life_status:lifeStatus(),demographics:Object.fromEntries(Object.entries(AS.demo||{}).filter(([k,v])=>v!=null&&!(Array.isArray(v)&&!v.length))),demographics_meta:{skipped:!!AS.demoSkipped,answered_at:AS.demoAt||null,notice:'optional; studied combined and de-identified; never sold (v2026-12-21)'},deep:{blockers:Object.fromEntries(Object.entries(AS.deep||{}).filter(([k])=>k.startsWith('root_')).map(([k,v])=>[k.slice(5),v])),life:AS.deep.life||[],health_conditions:AS.deep.conds||[],swaps:AS.deep.swaps||[],change_style:AS.deep.style||null,own_words:AS.deep.words||''},plan_7day:AS.plan||plan7(sc),archetype:archetype(sc),version:'wc-v3'};
 try{await sendForm('Wellness Check',data);AS.sent='ok';window.__trkBumpLocal&&window.__trkBumpLocal()}catch(e){AS.sent='fail'}
 const n=$('#asSent');if(n){n.innerHTML=AS.sent==='ok'?'Saved. We\'ll follow up by email.':'We couldn\'t save your details. <button class="link" id="asRetry" style="color:var(--lime)">Try again</button>';const rb=$('#asRetry');if(rb)rb.onclick=()=>{n.textContent='Saving your results…';sendAS()}}}
