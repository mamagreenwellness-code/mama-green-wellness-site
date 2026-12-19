/* ---------- MAMA GREEN EATS: restaurant + deals locator (PROPOSAL MOCKUP) ----------
   Every listing below is an ILLUSTRATIVE example (example:true). No restaurant,
   deal, price or partnership is real until a venue signs up and is verified. */
const EAT_APPS={tgtg:{n:'Too Good To Go',c:'#00615F'},dd:{n:'DoorDash',c:'#EB1700'},ue:{n:'Uber Eats',c:'#06C167'},mg:{n:'Mama Green',c:'#00674B'}};
const EAT_CATS=[['all','All'],['rescue','Rescue bags tonight'],['plant','Plant-based'],['juice','Juice & smoothies'],['soul','Soul food'],['delivery','Delivery deals'],['under10','Under $10']];
const EATS=[
 {id:'get-fruity-cafe',name:'Get Fruity Cafe',hood:'College Park · Old National · Greenbriar',mi:null,img:'hibiscus-glass.jpg',kind:'Juice bar · smoothies · cafe',cats:['juice','plant','delivery'],open:'Several Atlanta-area locations',anchor:true,q:'Get Fruity Cafe, Atlanta, GA',
  deals:[{app:'mg',t:'Carries Mama Green Kitchen juices',w:'Ask for them at the counter'},{app:'ue',t:'Order pickup or delivery',w:'Available on Uber Eats'}],
  why:['Anchor brand','Fresh juice and smoothies','Home of Mama Green Kitchen juices']},
 {id:'yol-juice-market',name:'YOL Juice Market',hood:'Decatur',mi:null,img:'juice-reset-labeled.jpg',kind:'Cold-pressed juice · plant-based market',cats:['juice','plant'],open:'Check hours on Google',anchor:true,q:'YOL Juice Market, Decatur, GA',
  deals:[{app:'mg',t:'Carries Mama Green Kitchen juices',w:'Fresh, cold-pressed, small batch'}],
  why:['Anchor brand','Cold-pressed juice','Bright, plant-forward menu']},
 {id:'sunny-greens',name:'Sunny Greens Kitchen',hood:'West End',mi:1.2,x:34,y:58,img:'hf-meal-prep.jpg',kind:'Plant-based soul bowls',cats:['plant','soul','rescue','under10'],open:'Open until 9 PM',
  deals:[{app:'tgtg',t:'Surprise rescue bag',p:'$5.99',was:'$18',w:'Pick up 8:00 to 8:45 PM',left:3},{app:'dd',t:'20% off your first order',w:'Delivery, 25 to 35 min'}],
  why:['Greens on every plate','Scratch-made sauces','Compostable to-go ware']},
 {id:'citrus-co',name:'Citrus & Co. Juice Bar',hood:'Old Fourth Ward',mi:2.4,x:58,y:40,img:'hibiscus-glass.jpg',kind:'Cold-pressed juice · smoothies',cats:['juice','plant','rescue','under10'],open:'Open until 7 PM',
  deals:[{app:'tgtg',t:'End-of-day juice bundle',p:'$4.99',was:'$15',w:'Pick up 6:30 to 7:00 PM',left:5},{app:'ue',t:'Free delivery over $20',w:'Delivery, 20 to 30 min'}],
  why:['No added sugar','Fruit from Georgia farms','Glass-bottle returns']},
 {id:'roots-tacos',name:'Southern Roots Vegan Tacos',hood:'Marietta',mi:14.8,x:24,y:14,img:'hf-catering.jpg',kind:'Plant-based tacos · jerk jackfruit',cats:['plant','delivery','rescue'],open:'Open until 10 PM',
  deals:[{app:'tgtg',t:'Taco night rescue bag',p:'$6.99',was:'$21',w:'Pick up 9:30 to 10:00 PM',left:2},{app:'dd',t:'$0 delivery fee this week',w:'Delivery, 30 to 45 min'}],
  why:['Plant-forward menu','Local tortillas','Food-waste partner']},
 {id:'harvest-table',name:'Harvest Table Café',hood:'Decatur',mi:6.1,x:80,y:46,img:'citrus-salad.jpg',kind:'Farm-to-table breakfast & lunch',cats:['soul','delivery'],open:'Open until 3 PM',
  deals:[{app:'mg',t:'Box members: free side with any plate',w:'Show your Mama Green box pass'},{app:'ue',t:'15% off lunch, 11 AM to 2 PM',w:'Pickup or delivery'}],
  why:['Seasonal menu','Whole-grain breads','Reusable dine-in ware']},
 {id:'green-hour',name:'Green Hour Smoothie Co.',hood:'Midtown',mi:3.0,x:52,y:28,img:'patio-sip.jpg',kind:'Smoothies · acai · wellness shots',cats:['juice','under10','rescue'],open:'Open until 8 PM',
  deals:[{app:'tgtg',t:'Smoothie pack rescue bag',p:'$3.99',was:'$12',w:'Pick up 7:30 to 8:00 PM',left:4}],
  why:['Real-fruit only','No syrups','Plant-based protein']},
 {id:'mama-green-kitchen',name:'Mama Green Kitchen',hood:'Atlanta pop-ups',mi:null,x:44,y:48,img:'juice-reset-labeled.jpg',kind:'Juice resets · meal prep · catering',cats:['juice','plant'],open:'Pop-up dates soon',own:true,
  deals:[{app:'mg',t:'Juice reset pre-orders open soon',w:'Be first on the list'}],
  why:['Founder-made','Cold-pressed','Plant-forward']}
];
function eatPeek(e){const d=e.deals[0];return `<img src="img/${e.img}" alt=""><span><b>${esc(e.name)}</b><small>${esc(e.hood)}${e.mi!=null?' · '+e.mi+' mi':''}</small><em>${esc(d.t)}${d.p?' · '+d.p:''}</em></span>${e.q?`<a class="pdir" href="${DIR(e)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">➤ Go</a>`:'<i>→</i>'}`}
const DIR=e=>e.q?`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(e.q)}&dir_action=navigate`:'';
const EMBED=e=>`https://maps.google.com/maps?q=${encodeURIComponent(e.q)}&z=12&output=embed`;
const dirBtn=(e,cls)=>e.q?`<a class="btn ${cls} btn-sm" href="${DIR(e)}" target="_blank" rel="noopener">➤ Directions</a>`:`<span class="btn btn-line btn-sm dis" title="Directions turn on when this venue is verified">➤ Directions soon</span>`;
function eatMap(){const e=EATS.find(x=>x.q);return `<div class="emap gm"><iframe id="gmap" title="Google Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${EMBED(e)}"></iframe><a class="epeek" id="epeek" href="#/eats/${e.id}"></a></div>`}
function eatDeal(d){const a=EAT_APPS[d.app];return `<div class="deal"><span class="app" style="--c:${a.c}">${a.n}</span><div class="dt"><b>${esc(d.t)}</b>${d.p?` <span class="pr">${d.p}</span> <s>${d.was}</s>`:''}<small>${esc(d.w)}${d.left?` · <em>${d.left} left</em>`:''}</small></div></div>`}
function eatCard(e){return `<article class="ecard rv" data-eat="${e.id}"><a class="ph" href="#/eats/${e.id}"><img src="img/${e.img}" alt="" loading="lazy"><span class="soon${e.anchor?' anc':''}">${e.anchor?'Anchor brand · Mama Green Approved':e.own?'Our kitchen':'Example listing'}</span>${e.own?'':'<img class="seal" src="img/seal-official.svg" alt="Mama Green Approved">'}</a>
 <div class="tx"><div class="eyebrow">${esc(e.hood)}${e.mi!=null?` · ${e.mi} mi`:''}</div><h3><a href="#/eats/${e.id}">${esc(e.name)}</a></h3><p class="k">${esc(e.kind)} · <span class="open">${esc(e.open)}</span></p>
 ${e.deals.map(eatDeal).join('')}
 <div class="eact">${dirBtn(e,'btn-dark')}<a class="btn btn-line btn-sm" href="#/eats/${e.id}">${e.deals[0].app==='tgtg'?'Save this bag':'See details'}</a>${e.q?`<button class="btn btn-line btn-sm" data-showmap="${e.id}">◎ Map</button>`:''}<button class="btn btn-line btn-sm" data-eatbox="${e.id}">+ Add to my box</button></div></div></article>`}
function drawEats(id){
 if(id){drawEat(id);return}
 const w=$('#eatsWrap');const f=drawEats.f||'all';
 const list=EATS.filter(e=>f==='all'||e.cats.includes(f));
 w.innerHTML=`<div class="wrap"><div class="ehead"><div><div class="eyebrow">Mama Green Eats · Atlanta</div><h1 class="serif">Eat well, waste less. <em>Like Mama Would.</em></h1>
 <p class="lede">Mama Green Approved restaurants near you, with tonight's rescue bags and the best delivery deals from the apps you already use, all in one place.</p></div>
 <div class="esearch"><label><span class="sr">Neighborhood or ZIP</span><input placeholder="Neighborhood or ZIP" value="Atlanta, GA"></label><button class="btn btn-lime btn-sm">◎ Near me</button></div></div>
 <div class="chips" id="eatChips">${EAT_CATS.map(([k,l])=>`<button data-ec="${k}" class="${k===f?'on':''}">${l}</button>`).join('')}</div>
 <div class="etog"><button class="on" data-ev="list">List</button><button data-ev="map">Map</button></div>
 <div class="elay"><div class="elist">${list.map(eatCard).join('')}</div><div class="eside">${eatMap()}</div></div></div>
 <section class="ebox"><div class="wrap"><div class="eyebrow" style="color:var(--lime)">Box it with Mama</div><h2 class="serif">Fill your box. <em>Get more for your money.</em></h2>
 <div class="esteps"><div><b>1</b><h3>Pick your places</h3><p>Add Mama Green Approved restaurants, services and products to one box.</p></div><div><b>2</b><h3>Unlock perks</h3><p>The fuller your box, the bigger your member deals, partner offers and early access.</p></div><div><b>3</b><h3>Learn as you go</h3><p>Every pick ties back to your 8-area Wellness Check, from your plate to your wallet.</p></div></div>
 <div class="next"><a class="btn btn-lime" href="#/box">Build my box</a><a class="btn btn-line" style="color:var(--cream)" href="#/assessment">Take the Wellness Check</a></div></div></section>
 <section class="wrap eown"><div><div class="eyebrow">For restaurants</div><h2 class="serif">Own a spot Mama would love?</h2><p>Get listed free during our founding season. Already on Too Good To Go, DoorDash or Uber Eats? We send hungry, wellness-minded neighbors straight to your deals.</p></div><a class="btn btn-dark" href="#/partner">Get my restaurant listed</a></section>`;
 bindEats(w);const pk=$('#epeek',w);if(pk)pk.innerHTML=eatPeek(EATS.find(x=>x.q))}
function bindEats(w){
 $$('[data-ec]',w).forEach(b=>b.onclick=()=>{drawEats.f=b.dataset.ec;drawEats();requestAnimationFrame(observe)});
 $$('[data-ev]',w).forEach(b=>b.onclick=()=>{$$('[data-ev]',w).forEach(x=>x.classList.toggle('on',x===b));w.querySelector('.elay').classList.toggle('mapmode',b.dataset.ev==='map')});
 $$('[data-showmap]',w).forEach(b=>b.onclick=()=>{const e=EATS.find(x=>x.id===b.dataset.showmap);const f=$('#gmap',w);if(f)f.src=EMBED(e);const pk=$('#epeek',w);if(pk){pk.innerHTML=eatPeek(e);pk.href='#/eats/'+e.id}$$('.ecard',w).forEach(x=>x.classList.toggle('hl',x.dataset.eat===e.id));const t=w.querySelector('.elay');if(innerWidth<=900){$$('[data-ev]',w).forEach(x=>x.classList.toggle('on',x.dataset.ev==='map'));t.classList.add('mapmode');scrollTo({top:t.getBoundingClientRect().top+scrollY-140,behavior:'smooth'})}});
 $$('[data-eatbox]',w).forEach(b=>b.onclick=()=>{b.textContent='✓ In your box';b.classList.add('on');toast('Added to your Mama Green box')})}
function drawEat(id){const e=EATS.find(x=>x.id===id)||EATS[0];const w=$('#eatsWrap');
 w.innerHTML=`<div class="ehero"><img src="img/${e.img}" alt=""><div class="wrap"><a class="back" href="#/eats">← All Atlanta eats</a><div class="eyebrow" style="color:var(--lime)">${e.anchor?'Anchor brand · Mama Green Approved':e.own?'Our kitchen':'Example listing'} · ${esc(e.hood)}, Atlanta</div><h1 class="serif">${esc(e.name)}</h1><p>${esc(e.kind)} · ${esc(e.open)}</p></div></div>
 <div class="wrap edet"><div><h2 class="serif">Today's deals</h2>${e.deals.map(d=>`<div class="dealbig">${eatDeal(d)}<a class="btn btn-dark btn-sm" href="#/eats/${e.id}">${d.app==='mg'?'Claim':'Open in '+EAT_APPS[d.app].n+' ↗'}</a></div>`).join('')}
 <h2 class="serif" style="margin-top:36px">Why it's <em>Mama Green Approved</em></h2><p class="fine" style="margin-bottom:12px">${e.anchor?'Personally approved by Tye, Mama Green Wellness.':'Every listing is personally approved by Tye before it goes live.'}</p><ul class="ewhy">${e.why.map(x=>`<li><img src="img/seal-official.svg" alt="">${esc(x)}</li>`).join('')}</ul>
 <h2 class="serif" style="margin-top:36px">Good to know</h2><details open><summary>Is ${esc(e.name)} plant-based?</summary><p>Answered by the venue at sign-up. Every listing page carries real Q&amp;A like this so search engines and AI assistants can quote it.</p></details><details><summary>How do rescue bags work?</summary><p>Restaurants sell good food they would otherwise toss at a deep discount. You reserve in the app and pick up in the window shown.</p></details></div>
 <aside class="panel easide">${e.q?`<iframe class="dmap" title="Map to ${esc(e.name)}" loading="lazy" src="${EMBED(e)}"></iframe><a class="btn btn-dark" style="width:100%;justify-content:center;margin-bottom:22px" href="${DIR(e)}" target="_blank" rel="noopener">➤ Start directions in Google Maps</a>`:''}<img class="seal" src="img/seal-official.svg" alt=""><h3>Add it to your box</h3><p>Save ${esc(e.name)} to your Mama Green box and stack it with products and services for member perks.</p><button class="btn btn-dark" data-eatbox="${e.id}" style="width:100%;justify-content:center">+ Add to my box</button><button class="btn btn-line" style="width:100%;justify-content:center;margin-top:10px" data-ask="What should I order at ${esc(e.name)}?">Ask Mama what to order</button></aside></div>`;
 bindEats(w);bindAsk(w)}
