/* Personalized Wellness Check (12-27, Tye's answers). DRAFT tip library: Claude drafted, Tye and team approve.
   Deeper "go-deeper" step after the ladder: what gets in the way in the two lowest areas, life situation,
   optional health condition, habit swaps, change style and their own words. Results use all of it. */
const ROOTS={
 physical:{q:'What gets in the way of rest and movement?',o:[
  ['Stress keeps me up','Try a 10-minute "power down" before bed: lights low, phone charging in another room, a warm cup of caffeine-free tea.'],
  ['Kids or family wake me','Trade one early or late shift a week with your partner or a family member, and nap or rest while the house is quiet.'],
  ['Late work or screens','Set a hard stop alarm one hour before bed. Screens off after it, even if the inbox isn\'t empty.'],
  ['No time to move','Stack movement onto what you already do: a 10-minute walk after one meal, or stretches while dinner cooks.'],
  ['Pain or low energy','Choose gentle movement like walking, stretching or water, and talk with your doctor about what\'s right for your body.']]},
 nutrition:{q:'What gets in the way of eating well?',o:[
  ['No time to cook','Cook once, eat three times: one big pot of greens and beans on Sunday covers lunches into Wednesday.'],
  ['Healthy food costs too much','Build meals around beans, lentils, frozen vegetables and in-season produce, which are some of the most affordable whole foods.'],
  ['Cravings and sugar','Don\'t fight cravings, crowd them out: fruit and nuts within reach, sweet drinks swapped for water with lemon or hibiscus tea.'],
  ['I skip meals','Set two "eat" alarms a day and keep one ready-to-grab option (fruit, nuts, a prepped bowl) where you work.'],
  ['Picky family','Put one shared base on the table (rice, beans, greens) and let everyone add their own toppings.']]},
 emotional:{q:'What makes heavy days harder?',o:[
  ['Too much on my plate','Write everything down, then circle just three things for today. The rest can wait until tomorrow.'],
  ['I keep it all inside','Give feelings an exit: five minutes of journaling, a voice note to a friend, or a walk with music.'],
  ['Hard to calm down','Try box breathing: in for 4, hold for 4, out for 4, hold for 4, four rounds. It\'s free and works anywhere.'],
  ['Caring for everyone else','Put yourself on your own calendar: 20 minutes a day that belongs only to you, protected like an appointment.']]},
 mental:{q:'What clouds your focus?',o:[
  ['Too many tabs open','Close the day with a three-line list for tomorrow, then close the laptop.'],
  ['Phone and social media','Move social apps off your home screen and check them at set times, not in between.'],
  ['Burnout','Schedule one real day off this month, and one no-meeting block a week to think and breathe.'],
  ['No time for what I enjoy','Give 15 minutes this week to something just for fun or learning: a book, a class, a craft.']]},
 social:{q:'What makes connection harder?',o:[
  ['Too busy to see people','Make it a standing date: same day, same time, every week or every two weeks, even if it\'s a phone call.'],
  ['New to my area','Show up to one community event this month: a market, church, run club or a Mama Green event.'],
  ['Hard to say no','Practice one kind, clear "no" this week: "I can\'t this time, but thank you for thinking of me."'],
  ['People drain me','Spend more time with the people who leave you feeling lighter, and keep visits with the others short and kind.']]},
 spiritual:{q:'What gets in the way of believing in yourself?',o:[
  ['Doubting I can reach my goals','Write one goal and the smallest next step toward it. Do that step this week, and notice that you kept your word.'],
  ['Comparing myself to others','Keep a "wins" note on your phone and add one thing you did well every night for a week.'],
  ['Not sure I have the resources','List three people or places that could help you: a mentor, a program, a friend. Reach out to one.'],
  ['Hard to love myself','Each morning, say one true, kind thing to yourself in the mirror. It feels silly at first, then it works.']]},
 financial:{q:'What makes money or work feel heavy?',o:[
  ['Living paycheck to paycheck','Start a rainy-day jar or account this week with $5. Small, steady deposits build the habit before the balance.'],
  ['Debt','List every debt with its rate. Pay the minimum on all and put any extra on one, then celebrate when it\'s gone.'],
  ['Working too many hours','Pick one evening a week with a hard stop time and protect it like a client meeting.'],
  ['Income goes up and down','On good months, set aside a set share first, so the slow months feel less scary.'],
  ['Unsure how to grow my money','Spend 30 minutes this week learning one thing: a budget app, a free workshop or a talk with a trusted advisor.']]},
 environment:{q:'What makes home feel less calm?',o:[
  ['Clutter','Reset one surface a day: the kitchen sink tonight, the bathroom counter tomorrow.'],
  ['Harsh cleaning products','Swap one product as it runs out for a simpler, gentler one, and read the label before you buy.'],
  ['Noise and a full house','Make one small calm corner: a chair, a plant, soft light, and a "do not disturb" rule for 15 minutes.'],
  ['No time to keep up','Set a 10-minute family reset each evening with music on. Many hands, short time.']]}
};
const LIFE=['Parent or guardian','Entrepreneur or business owner','Caregiver for a loved one','Managing a health condition','Student','Senior (65+)','On a tight budget','New to healthy living','Pregnant or new parent','Working long hours'];
const CONDS=['Diabetes or prediabetes','High blood pressure','Heart health','Weight management','Digestive health','Autoimmune','Chronic pain','Pregnancy or postpartum','Cancer journey','Mental health','Something else','Prefer not to say'];
const SWAPS=[['Sugary drinks','water with fruit, or a caffeine-free herbal tea'],['Fast food','a simple meal you prepped ahead'],['Late-night screens','a book or a short wind-down before bed'],['Skipping meals','two set meal times a day'],['Sitting all day','a stretch or short walk every hour or two'],['Harsh cleaning products','a gentler, simpler cleaner'],['Processed snacks','fruit, nuts or roasted chickpeas'],['Smoking or vaping','a short walk, gum or a call to a friend when the urge hits'],['Alcohol most nights','a fun mocktail or sparkling water on weeknights'],['Overspending','a 24-hour wait before any non-essential buy'],['Overworking','a hard stop time a few nights a week']];
const STYLE=['Small daily steps','A full reset','Doing it with family or friends','A coach to guide me'];
const PERSONA={
 'Parent or guardian':'Turn one healthy habit into family time this week: a walk after dinner, or letting the kids help wash and chop vegetables.',
 'Pregnant or new parent':'Rest when you can, accept help when it\'s offered, and keep easy, nourishing snacks within reach.',
 'Entrepreneur or business owner':'Block one 30-minute "CEO of me" meeting on your calendar this week for a walk, a real lunch or quiet planning.',
 'Caregiver for a loved one':'Ask one person to cover a few hours this week so you can rest. Caring for yourself is part of caring for them.',
 'Managing a health condition':'Bring your plan to your doctor or care team, and ask which one change would help you most right now.',
 'On a tight budget':'Plan meals around what\'s on sale and in season, and buy beans, rice and frozen vegetables in bulk.',
 'Working long hours':'Prep two grab-and-go lunches on your day off, so busy days still have a real meal in them.',
 'Student':'Pair study blocks with short breaks: 50 minutes on, 10 minutes up and moving.',
 'Senior (65+)':'Choose gentle daily movement and one social plan a week, which both support energy and mood.',
 'New to healthy living':'Start with one change, not ten. Keep it for a week before adding the next.'
};
const ARCH_STRONG={physical:'Energized',nutrition:'Well-Fed',emotional:'Steady-Hearted',mental:'Clear-Minded',social:'Well-Loved',spiritual:'Self-Believing',financial:'Money-Wise',environment:'Home-Rooted'};
const ARCH_WEAK={physical:'Ready to Recharge',nutrition:'Ready to Refuel',emotional:'Learning to Exhale',mental:'Clearing the Noise',social:'Building the Village',spiritual:'Growing in Belief',financial:'Building the Cushion',environment:'Resetting the Home'};
const ARCH_NOUN={'Parent or guardian':'Parent','Pregnant or new parent':'New Parent','Entrepreneur or business owner':'Builder','Caregiver for a loved one':'Caregiver','Student':'Learner','Senior (65+)':'Elder','Working long hours':'Hard Worker'};
AS.deep=AS.deep||{};
const scoresNow=()=>DIMS.map((d,i)=>((AS.ans[i+'-0']||3)+(AS.ans[i+'-1']||3))/2);
const lowTwo=sc=>sc.map((v,i)=>i).sort((a,b)=>sc[a]-sc[b]||a-b).slice(0,2);
function chipRow(k,opts,multi,sel){const s=[].concat(sel||[]);return `<div class="chips" data-dk="${k}" data-multi="${multi?1:''}">${opts.map(o=>`<button type="button" class="${s.includes(o)?'on':''}">${esc(o)}</button>`).join('')}</div>`}
function deepHTML(){const sc=scoresNow(),[a,b]=lowTwo(sc),D=AS.deep,hc=[].concat(D.life||[]).includes('Managing a health condition');
 const rq=i=>{const R=ROOTS[DIMS[i].k];return `<div class="full pq"><b>${DIMS[i].s}: ${R.q} <small style="opacity:.7">(pick any)</small></b>${chipRow('root_'+DIMS[i].k,R.o.map(x=>x[0]).concat('Something else'),true,D['root_'+DIMS[i].k])}</div>`};
 return `<div class="as-step on as-gate"><div class="eyebrow" style="color:var(--lime)">Go a little deeper · about 2 minutes</div><h2>Let's make this <em>about you.</em></h2><p class="lede" style="margin-top:10px">Your two lowest areas right now are <b>${DIMS[a].s}</b> and <b>${DIMS[b].s}</b>. A few taps here turn your results into a plan built around your real life.</p>
 <form id="deepForm" class="prof">${rq(a)}${rq(b)}
 <div class="full pq"><b>Which describe your life right now? <small style="opacity:.7">(pick any)</small></b>${chipRow('life',LIFE,true,D.life)}</div>
 <div class="full pq" id="condBox" ${hc?'':'hidden'}><b>Would you like to tell us more? <small style="opacity:.7">(optional, pick any)</small></b>${chipRow('conds',CONDS,true,D.conds)}<p class="fine" style="margin-top:8px;opacity:.85">We care, and we're listening. This only shapes your plan, is never sold or shared with partners, and isn't medical advice. Keep working with your doctor or care team.</p></div>
 <div class="full pq"><b>Old habits you're ready to swap <small style="opacity:.7">(pick any)</small></b>${chipRow('swaps',SWAPS.map(x=>x[0]),true,D.swaps)}</div>
 <div class="full pq"><b>How do you like to make changes?</b>${chipRow('style',STYLE,false,D.style)}</div>
 <label class="full">In your own words: what would make the biggest difference for you right now? <small style="opacity:.7">(optional)</small><textarea id="dWords" maxlength="400" rows="3" placeholder="For example: more energy after work so I can play with my kids">${esc(D.words||'')}</textarea></label>
 <div class="full as-nav"><button type="button" class="btn btn-line asBackBtn" style="color:var(--cream)">← Back</button><button class="btn btn-lime">Next →</button></div></form></div>`}
function bindDeep(el){$$('.chips[data-dk]',el).forEach(c=>$$('button',c).forEach(b=>b.onclick=()=>{const k=c.dataset.dk,t=b.textContent,D=AS.deep,pn='Prefer not to say';
  if(c.dataset.multi){let v=[].concat(D[k]||[]);if(t===pn)v=v.includes(pn)?[]:[pn];else{v=v.filter(x=>x!==pn);v=v.includes(t)?v.filter(x=>x!==t):v.concat(t)}D[k]=v;$$('button',c).forEach(x=>x.classList.toggle('on',v.includes(x.textContent)))}
  else{D[k]=D[k]===t?undefined:t;$$('button',c).forEach(x=>x.classList.toggle('on',x.textContent===D[k]))}
  if(k==='life'){const box=$('#condBox');box.hidden=!D.life.includes('Managing a health condition');if(box.hidden)D.conds=[]}
  wcSave()}));
 $('#dWords').oninput=e=>{AS.deep.words=e.target.value.slice(0,400);wcSave()};
 $('#deepForm').onsubmit=e=>{e.preventDefault();AS.deep.words=$('#dWords').value.trim().slice(0,400);go(AS.i+1)}}
/* Results helpers */
function rootTips(i){const k=DIMS[i].k,sel=[].concat(AS.deep['root_'+k]||[]);const t=ROOTS[k].o.filter(o=>sel.includes(o[0])).map(o=>o[1]);return t.length?t:[DIMS[i].tip]}
function archetype(sc){const hi=sc.indexOf(Math.max(...sc)),lo=lowTwo(sc)[0],life=[].concat(AS.deep.life||[]);const noun=life.map(l=>ARCH_NOUN[l]).find(Boolean)||'Go-Getter';
 return `The ${ARCH_STRONG[DIMS[hi].k]} ${noun}, ${ARCH_WEAK[DIMS[lo].k]}`}
function plan7(sc){const [a,b]=lowTwo(sc),hi=sc.indexOf(Math.max(...sc)),D=AS.deep,out=[];
 const A=rootTips(a),B=rootTips(b),sw=SWAPS.filter(s=>[].concat(D.swaps||[]).includes(s[0]));
 const L=[].concat(D.life||[]),life=[...L.filter(l=>l==='Managing a health condition'),...L.filter(l=>l!=='Managing a health condition')].map(l=>PERSONA[l]).filter(Boolean);
 const pool=[[DIMS[a].s,A[0]],[DIMS[b].s,B[0]]];
 if(sw[0])pool.push(['Swap',`Swap ${sw[0][0].toLowerCase()} for ${sw[0][1]}.`]);
 if(A[1])pool.push([DIMS[a].s,A[1]]);if(life[0])pool.push(['Your life',life[0]]);if(B[1])pool.push([DIMS[b].s,B[1]]);
 if(life[1])pool.push(['Your life',life[1]]);if(sw[1])pool.push(['Swap',`Swap ${sw[1][0].toLowerCase()} for ${sw[1][1]}.`]);
 pool.push(['Home','Look in your kitchen and bathroom. Pick one product to replace, as it runs out, with something simpler you trust.']);
 if(D.style==='Doing it with family or friends')pool.splice(2,0,['Together','Invite one person to do this week\'s plan with you, and check in with each other every night.']);
 pool.push([DIMS[hi].s,`Lean on your strength in ${DIMS[hi].s.toLowerCase()}: share what works for you with one person this week.`]);
 for(let d=0;d<6;d++)out.push(pool[d]||[DIMS[[a,b][d%2]].s,DIMS[[a,b][d%2]].tip]);
 out.push(['Look back','Notice what felt easier this week. Keep the habit that stuck, and book a free Wellness Check call if you want a 30-day plan with check-ins.']);
 return out}
function planHTML(p){return `<div class="band plan7"><h4>Your free 7-day plan</h4><ol>${p.map((x,i)=>`<li><span>Day ${i+1} · ${esc(x[0])}</span>${esc(x[1])}</li>`).join('')}</ol><div class="as-nav" style="margin-top:10px;flex-wrap:wrap"><button class="btn btn-sm btn-lime" id="planCopy">Copy my plan</button><a class="btn btn-sm btn-line" style="color:var(--cream)" target="_blank" rel="noopener" href="${planCalURL(p)}">Add Day 1 to my calendar</a></div></div>`}
function planCalURL(p){const d=new Date(Date.now()+864e5),f=x=>x.toISOString().slice(0,10).replace(/-/g,'');const e=new Date(d.getTime()+864e5);
 return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Mama Green 7-day plan: Day 1')+'&dates='+f(d)+'/'+f(e)+'&details='+encodeURIComponent(p.map((x,i)=>`Day ${i+1}: ${x[1]}`).join('\n')+'\n\nhttps://mamagreenwellness.com/#/myhome')}
function noteCtx(sc){const pr=AS.prof||{},dm=AS.demo||{},D=AS.deep||{},[a,b]=lowTwo(sc),hi=sc.indexOf(Math.max(...sc));
 return {first_name:(AS.lead&&AS.lead.fn)||'',scores:Object.fromEntries(DIMS.map((d,i)=>[d.s,sc[i]])),lowest:[DIMS[a].s,DIMS[b].s],strongest:DIMS[hi].s,
  blockers:Object.fromEntries([a,b].map(i=>[DIMS[i].s,[].concat(D['root_'+DIMS[i].k]||[])])),life:[].concat(D.life||[]),health:[].concat(D.conds||[]).filter(x=>x!=='Prefer not to say'),
  swaps:[].concat(D.swaps||[]),style:D.style||'',words:D.words||'',wants:[].concat(pr.focus||[]),goals:[].concat(pr.goal2027||[]),diet:[].concat(pr.diet||[]),
  gender:[].concat(dm.gender||[]).filter(x=>x!=='Prefer not to say'),ladder_now:AS.ladder.now??null,ladder_future:AS.ladder.future??null,archetype_hint:archetype(sc)}}
async function loadNote(sc){const box=$('#asNote');if(!box)return;
 const fb=()=>{box.querySelector('.nt').textContent='';box.classList.add('fb')};
 if(!SITE_API)return fb();
 try{const r=await fetch('/api/note',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(noteCtx(sc))});if(!r.ok)throw 0;const j=await r.json();if(!j.note)throw 0;
  AS.note=j;box.querySelector('h3').textContent=j.archetype||archetype(sc);box.querySelector('.nt').innerHTML=esc(j.note).replace(/\n{2,}/g,'</p><p>').replace(/^/,'<p>')+'</p>';box.classList.add('ok');
  if(S.report){S.report.note=j;save()}}catch(e){fb()}}
