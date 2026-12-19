const AS={step:0,ans:{},lead:null};
function asProg(){return `<div class="as-top"><a href="#/" style="color:var(--lime);font-weight:800;text-decoration:none;font-size:14px">✕ Exit</a><div class="as-prog">${DIMS.map((d,i)=>`<i class="${AS.step-1>i||AS.step>8?'d':''}"></i>`).join('')}</div><span style="font-size:13px;font-weight:700;opacity:.8">${AS.step>=1&&AS.step<=8?AS.step+' of 8':''}</span></div>`}
const PROF=[
 ['industry','Your industry',['Food & beverage','Health & wellness','Beauty & personal care','Retail & e-commerce','Professional services','Creative & media','Tech','Real estate','Trades & construction','Nonprofit & community','Other']],
 ['stage','Where your business is',['Idea stage','Under 1 year','1 to 3 years','3 to 10 years','10+ years']],
 ['hours','Hours you work in a typical week',['Under 30','30 to 45','45 to 60','60+']],
 ['household','People in your household',['Just me','2','3 to 4','5+']],
 ['meals','Home-cooked meals in a typical week',['0 to 2','3 to 5','6 to 10','11+']],
 ['focus','What you most want more of right now',['Energy','Less stress','Better sleep','Eating better','Movement','Family time','Time for me','Hydration']],
 ['interest','What sounds helpful (pick any)',['Juice reset','Weekly meal prep','Healthy home goods','Wellness tips by email','Just the check for now'],true],
 ['diet','How you eat (pick any)',['Plant-based / vegan','Vegetarian','Pescatarian','Flexitarian','Gluten-free','Dairy-free','Halal','Kosher','No restrictions'],true],
 ['goal2027','Your #1 wellness goal for 2027',['More energy','Lose or manage weight','Less stress','Better sleep','Grow my money','Cook at home more','Stronger relationships','Detox my home']]
];
AS.prof=AS.prof||{};
function profHTML(){return `<div class="as-step on as-gate"><div class="eyebrow" style="color:var(--lime)">You, your business and your home</div><h2>A little about <em>your world.</em></h2><p class="lede" style="margin-top:10px">A few quick taps so your snapshot fits your life and your business.</p>
 <form id="profForm" class="prof"><label class="full">Business name<input id="pBiz" required autocomplete="organization" value="${esc(AS.prof.biz||'')}"></label><label>ZIP code<input id="pZip" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" autocomplete="postal-code" value="${esc(AS.prof.zip||'')}" placeholder="30303"></label><label>City<input id="pCity" autocomplete="address-level2" value="${esc(AS.prof.city||'')}" placeholder="Atlanta"></label>
 ${PROF.map(([k,l,opts,multi])=>`<div class="full pq"><b>${l}</b><div class="chips" data-k="${k}" data-multi="${multi?1:''}">${opts.map(o=>`<button type="button" class="${[].concat(AS.prof[k]||[]).includes(o)?'on':''}">${o}</button>`).join('')}</div></div>`).join('')}
 <div class="full as-nav"><button type="button" class="btn btn-line" id="asBack" style="color:var(--cream)">← Back</button><button class="btn btn-lime">Next →</button></div></form></div>`}
function drawAS(){
 const s=AS.step,el=$('#as');let h='';
 if(s===0){h=`<div class="as-step on"><div class="as-intro"><div><div class="eyebrow" style="color:var(--lime)">The Mama Green Wellness Check</div><h1>How is the <em>whole you</em> doing?</h1><p class="lede" style="margin-top:18px">Eight areas of life work together: body, food, feelings, mind, people, purpose, work and home. Rate how each has felt over the past few weeks. You'll get your own wellness wheel and one small, realistic step for the area that needs you most.</p>
  <div class="as-grid8">${DIMS.map(d=>`<div>${icon(d.k)}${d.s}</div>`).join('')}</div>
  <div class="as-nav"><button class="btn btn-lime" id="asGo">Start · about 3 minutes →</button></div><p class="fine">A self-check for reflection, not a medical or mental health diagnosis.</p></div>
  <div class="wheel-demo">${wheelSVG([5,4,3,4,5,3,4,5],{light:true})}</div></div></div>`}
 else if(s>=1&&s<=8){const d=DIMS[s-1];h=`<div class="as-step on"><div class="as-dim"><div class="badge">${icon(d.k)}<b>${s}</b></div><div><div class="eyebrow" style="color:var(--lime)">Area ${s} of 8</div><h2>${d.n.replace('&','<em>&amp;</em>')}</h2><p class="what">${d.what}</p>
  ${d.q.map((q,qi)=>`<div class="q"><p>${q}</p><div class="scale" data-q="${s-1}-${qi}">${[1,2,3,4,5].map(v=>`<button class="${AS.ans[(s-1)+'-'+qi]===v?'on':''}" data-v="${v}" aria-label="${v}, ${LABELS[v-1]}">${v}<small>${LABELS[v-1]}</small></button>`).join('')}</div></div>`).join('')}
  <div class="as-nav"><button class="btn btn-line" id="asBack" style="color:var(--cream)">← Back</button><button class="btn btn-lime" id="asNext" ${AS.ans[(s-1)+'-0']&&AS.ans[(s-1)+'-1']?'':'disabled'}>${s===8?'See my wheel →':'Next →'}</button></div></div></div></div>`}
 else if(s===9){h=profHTML()}
 else if(s===10){h=`<div class="as-step on as-gate"><div class="eyebrow" style="color:var(--lime)">Almost there</div><h2>Where should we send <em>your wheel?</em></h2><p class="lede" style="margin-top:12px">Your results show right away. ${SITE_API?'We keep your answers private and use them only to follow up with you.':'This preview form is not connected, so nothing you type is sent.'} To save your results with our team today, use the <a href="${LIVE.assessment}" target="_blank" rel="noopener" style="color:var(--lime)">live Expo Wellness Check ↗</a>.</p>
  <form id="asForm"><label>First name<input id="fFn" autocomplete="given-name" required></label><label>Email<input id="fEm" type="email" autocomplete="email" required></label><label>Phone<input id="fPh" type="tel" autocomplete="tel" required></label><label>Instagram (optional)<input id="fIg" placeholder="@yourhandle" autocomplete="off"></label>
  <label class="full">Which best describes you?<select id="fRole"><option>Founder or professional (shopper)</option><option>Product brand or maker</option><option>Wellness or service provider</option><option>Supporter and neighbor</option></select></label>
  <label class="full chk"><input type="checkbox" id="fOk" checked><span>Email me my results, VIP launch access and Mama Green Wellness news.</span></label><label class="full chk"><input type="checkbox" id="fCall"><span>Yes, Mama Green Wellness may call and text me at this number, including automated or AI-assisted calls and texts, about my results, a free Wellness Check call and offers. Consent is not required to buy anything. Message and data rates may apply. Reply STOP to opt out.</span></label><p class="full fine" style="opacity:.85">We only call or text if you check the box above. Unsubscribe from email anytime.</p>
  <div class="full as-nav"><button class="btn btn-lime">Show my wheel →</button></div></form></div>`}
 else{h=resultHTML()}
 el.innerHTML='<div class="wrap">'+asProg()+h+'</div>';
 if(s===0)$('#asGo').onclick=()=>{AS.step=1;drawAS();scrollTo(0,0)};
 $$('.scale',el).forEach(sc=>$$('button',sc).forEach(b=>b.onclick=()=>{AS.ans[sc.dataset.q]=+b.dataset.v;$$('button',sc).forEach(x=>x.classList.toggle('on',x===b));const s1=AS.step-1;$('#asNext').disabled=!(AS.ans[s1+'-0']&&AS.ans[s1+'-1']);
   if(AS.ans[s1+'-0']&&AS.ans[s1+'-1']&&sc.dataset.q.endsWith('-1'))setTimeout(()=>{if(AS.step===s1+1){AS.step++;drawAS();scrollTo(0,0)}},450)}));
 if($('#asBack'))$('#asBack').onclick=()=>{AS.step--;drawAS()};
 if($('#asNext'))$('#asNext').onclick=()=>{AS.step++;drawAS();scrollTo(0,0)};
 if($('#asForm')){$('#asForm').onsubmit=e=>{e.preventDefault();AS.lead={fn:$('#fFn').value.trim(),em:$('#fEm').value.trim(),role:$('#fRole').value,ok:$('#fOk').checked,call:$('#fCall').checked,at:new Date().toISOString()};AS.lead.ph=$('#fPh').value.trim();AS.lead.ig=$('#fIg').value.trim();AS.step=11;AS.sent=SITE_API?'sending':null;drawAS();scrollTo(0,0);if(SITE_API)sendAS()};if($('#asSkip'))$('#asSkip').onclick=()=>{AS.step=11;drawAS();scrollTo(0,0)}}
 if(s===9){$$('.chips',el).forEach(c=>$$('button',c).forEach(b=>b.onclick=()=>{const k=c.dataset.k;if(c.dataset.multi){let v=[].concat(AS.prof[k]||[]);v=v.includes(b.textContent)?v.filter(x=>x!==b.textContent):v.concat(b.textContent);AS.prof[k]=v;b.classList.toggle('on')}else{AS.prof[k]=b.textContent;$$('button',c).forEach(x=>x.classList.toggle('on',x===b))}}));$('#profForm').onsubmit=e=>{e.preventDefault();AS.prof.biz=$('#pBiz').value.trim();AS.prof.zip=$('#pZip').value.trim();AS.prof.city=$('#pCity').value.trim();AS.step=10;drawAS();scrollTo(0,0)}}
 if(s===11){requestAnimationFrame(()=>requestAnimationFrame(()=>$('.res',el).classList.add('go')));bindAsk(el);$('#asAgain').onclick=()=>{AS.step=0;AS.ans={};drawAS()};$('#asBox').onclick=()=>{S.report.picks.forEach(id=>setQty(id,Math.max(1,qtyOf(id))));location.hash='#/box'}}
}
function resultHTML(){
 const sc=DIMS.map((d,i)=>((AS.ans[i+'-0']||3)+(AS.ans[i+'-1']||3))/2);
 const avg=sc.reduce((a,b)=>a+b,0)/8;
 const idx=sc.map((v,i)=>i);
 const strong=idx.filter(i=>sc[i]>=4),steady=idx.filter(i=>sc[i]>=3&&sc[i]<4),focus=idx.filter(i=>sc[i]<3).sort((a,b)=>sc[a]-sc[b]);
 const top=(focus.length?focus:idx.slice().sort((a,b)=>sc[a]-sc[b])).slice(0,2);
 const type=avg>=4?['Rooted & Thriving','Most of your wheel is full. Keep doing what works, and share it.']:avg>=3?['Steady & Growing','You have a solid base, with a couple of areas asking for a little more care.']:['Ready for a Reset','A lot is on your plate right now. Start small: one area, one habit, one week.'];
 const picks=[...new Set(top.flatMap(i=>DIMS[i].picks||[]).concat(['sunday-greens','hibiscus']))].filter(id=>byId[id]).slice(0,3);S.report={sc,top,picks,at:Date.now()};save();
 const li=a=>a.map(i=>`<li><b>${DIMS[i].s}</b> · ${sc[i].toFixed(1)}</li>`).join('')||'<li>None right now</li>';
 const care=sc[2]<=2?`<p class="fine" style="opacity:.9">If you're having a really hard time, you don't have to carry it alone. Talk with someone you trust or a counselor, or call or text 988 (Suicide and Crisis Lifeline, US) any time.</p>`:'';
 const name=AS.lead&&AS.lead.fn?AS.lead.fn+', h':'H';
 return `<div class="as-step on"><div class="res"><div class="wheel">${wheelSVG(sc,{icons:true})}</div><div>
  <div class="eyebrow" style="color:var(--lime)">${name}ere's your Mama Green Snapshot</div><h2>${type[0].replace(' & ',' <em>&amp;</em> ')}</h2>
  <div class="score-big"><b>${avg.toFixed(1)}</b><span>out of 5 across all eight areas</span></div><p style="opacity:.85">${type[1]}</p>
  <div class="bands">
   <div class="band"><h4>Your focus this week</h4><ul>${top.map(i=>`<li><b>${DIMS[i].n}</b> (${sc[i].toFixed(1)}): ${DIMS[i].tip}</li>`).join('')}</ul></div>
   <div class="band"><h4>Strengths to lean on (4 to 5)</h4><ul>${li(strong)}</ul></div>
   <div class="band"><h4>Steady, room for small upgrades (3)</h4><ul>${li(steady)}</ul></div>
  </div>
  <div class="band" style="margin-top:12px"><h4>From Mama's shelf · coming soon</h4><div class="picks">${picks.map(id=>`<a href="#/product/${id}"><div style="aspect-ratio:1;background:var(--paper);display:grid;place-items:center">${thumb(byId[id])}</div><span>${byId[id].name}</span></a>`).join('')}</div></div>
  <div class="as-nav" style="flex-wrap:wrap"><button class="btn btn-lime" data-ask="My Wellness Check: ${DIMS.map((d,i)=>d.s+' '+sc[i].toFixed(1)).join(', ')}. My focus areas are ${top.map(i=>DIMS[i].s).join(' and ')}. Help me make a simple plan for this week.">Make a plan with Mama</button><a class="btn btn-line" style="color:var(--cream)" href="#/myhome">Open my Home Report</a><button class="btn btn-line" style="color:var(--cream)" id="asBox">Build a box from this</button><button class="btn btn-line" style="color:var(--cream)" id="asAgain">Retake</button></div>
  ${AS.lead&&SITE_API?`<p class="fine" id="asSent">${AS.sent==='ok'?'Saved. We\'ll follow up by email.':AS.sent==='fail'?'We couldn\'t save your details. <button class="link" id="asRetry" style="color:var(--lime)">Try again</button>':'Saving your results…'}</p>`:''}${AS.lead&&!SITE_API?`<p class="fine">Preview only: your details were not sent anywhere. To get your results by email today, use the <a href="${LIVE.assessment}" target="_blank" rel="noopener" style="color:var(--lime)">live Expo Wellness Check ↗</a>, which saves to our CRM.</p>`:''}
  <div class="bands" style="margin-top:12px"><div class="band"><h4>Next: your free Wellness Check call</h4><p style="opacity:.9">A short call with our team to talk through your wheel, your week and how Mama Green Kitchen's juice resets and meal prep could help.</p><p style="margin-top:10px"><a class="btn btn-sm btn-lime" href="${BOOK_URL()}" ${CALENDLY?'target="_blank" rel="noopener"':''}>Book my Wellness Check call</a></p></div><div class="band"><h4>The marketplace is coming soon</h4><p style="opacity:.9">Pantry, kitchen, body and household goods that pass the Mama Standard.</p><p style="margin-top:10px"><a class="btn btn-sm btn-line" style="color:var(--cream)" href="#/shop">Take a first look</a></p></div></div>
  ${care}<p class="fine">This self-check is for reflection and goal-setting, not a clinical diagnosis. Scores of 1 to 2 mark a priority area, 3 is steady, 4 to 5 is a strength. For health concerns, talk with your doctor.</p>
 </div></div></div>`;
}

async function sendAS(){const sc=DIMS.map((d,i)=>((AS.ans[i+'-0']||3)+(AS.ans[i+'-1']||3))/2);
 const data={first_name:AS.lead.fn,email:AS.lead.em,phone:AS.lead.ph,instagram:AS.lead.ig,role:AS.lead.role,consent:AS.lead.ok,business:AS.prof.biz||'',profile:AS.prof,scores:Object.fromEntries(DIMS.map((d,i)=>[d.s,sc[i]])),answers:AS.ans,segment:SEG(),consents:{email:{granted:!!AS.lead.ok,at:AS.lead.ok?AS.lead.at:null},calls_texts:{granted:!!AS.lead.call,at:AS.lead.call?AS.lead.at:null,wording:'call and text incl. automated/AI; not required to buy; STOP to opt out (v2026-12-19)'}},average:+(sc.reduce((a,b)=>a+b,0)/8).toFixed(2)};
 try{await sendForm('Wellness Check',data);AS.sent='ok';window.__trkBumpLocal&&window.__trkBumpLocal()}catch(e){AS.sent='fail'}
 const n=$('#asSent');if(n){n.innerHTML=AS.sent==='ok'?'Saved. We\'ll follow up by email.':'We couldn\'t save your details. <button class="link" id="asRetry" style="color:var(--lime)">Try again</button>';const rb=$('#asRetry');if(rb)rb.onclick=()=>{n.textContent='Saving your results…';sendAS()}}}
