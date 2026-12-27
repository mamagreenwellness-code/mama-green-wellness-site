/* ===================== Mama Green Wellness · Expo edition app ===================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+n.toFixed(2).replace(/\.00$/,'');
/* Live, already-working pages on the current Wix site (real lead capture) */
const LIVE={assessment:'https://tytye88.wixsite.com/mama-green-kitchen/assessment',partner:'https://tytye88.wixsite.com/mama-green-kitchen/partner'};

/* ---------- Saved state (this device only) ---------- */
const KEY='mgw.expo.v1';
let S={box:{room:'kitchen',who:'Just me',items:{},freq:'Once',gift:false,giftTo:'',giftMsg:''},saved:null,routines:{},subs:{},report:null,learned:{}};
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j)S=Object.assign(S,j)}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const CAP=12;
const qtyOf=id=>S.box.items[id]||0;
const boxCount=()=>Object.values(S.box.items).reduce((a,b)=>a+b,0);
function setQty(id,q){q=Math.max(0,Math.min(q,9));if(q>0&&boxCount()-qtyOf(id)+q>CAP){toast('Your box is full. Remove something to make room.');return false}if(q)S.box.items[id]=q;else delete S.box.items[id];save();updateCount();return true}

/* ---------- Icons (original ink-line illustrations) ---------- */
/*ICONS*/
/*DIMS*/
Object.assign(ICO,{
 quick:['#E0F391','<circle cx="28" cy="28" r="16" fill="FILL" transform="translate(2 2)"/><circle cx="28" cy="28" r="16" fill="#fff"/><path d="M40 40l14 14"/><path d="M22 28h12M28 22v12"/>'],
 guided:['#F6B5C8','<path d="M12 10h40v34H30l-10 10V44h-8z" fill="FILL" transform="translate(2 2)"/><path d="M12 10h40v34H30l-10 10V44h-8z" fill="#fff"/><path d="M22 22h20M22 30h14"/><circle cx="44" cy="30" r="2"/>'],
 voice:['#BFE1F2','<rect x="24" y="8" width="16" height="30" rx="8" fill="FILL" transform="translate(2 2)"/><rect x="24" y="8" width="16" height="30" rx="8" fill="#fff"/><path d="M16 30c0 9 7 16 16 16s16-7 16-16M32 46v10M24 56h16"/>'],
 film:['#F7DE6B','<rect x="8" y="14" width="48" height="36" rx="4" fill="FILL" transform="translate(2 2)"/><rect x="8" y="14" width="48" height="36" rx="4" fill="#fff"/><path d="M28 24l12 8-12 8z"/><path d="M8 20h4M8 44h4M52 20h4M52 44h4"/>'],
 grow:['#E0F391','<path d="M32 56V28" /><path d="M32 34c-10 0-16-6-16-16 10 0 16 6 16 16z" fill="FILL"/><path d="M32 28c0-10 6-16 16-16 0 10-6 16-16 16z" fill="#fff"/><path d="M32 34c-10 0-16-6-16-16 10 0 16 6 16 16zM32 28c0-10 6-16 16-16 0 10-6 16-16 16z"/><path d="M18 56h28"/>'],
 myhome:['#F6B5C8','<path d="M10 32 32 12l22 20v22H10z" fill="FILL" transform="translate(3 2)"/><path d="M10 32 32 12l22 20v22H10z" fill="#fff"/><path d="M10 32 32 12l22 20M14 30v24h36V30"/><path d="M32 47c-6-4-9-7-9-10 0-4 5-5 7-2l2 2 2-2c2-3 7-2 7 2 0 3-3 6-9 10z" fill="#E12B36" stroke="#E12B36"/>'],
 shop:['#E0F391','<path d="M12 22h40l-4 32H16z" fill="FILL" transform="translate(2 2)"/><path d="M12 22h40l-4 32H16z" fill="#fff"/><path d="M24 22c0-8 3-12 8-12s8 4 8 12"/>']
});

/* ---------- Packshot art (illustrative, used when no photo exists and inside the box) ---------- */
function pack(p,label=true){
 const a=p.c1,b=p.c2,ink='#14261F',L=label?`<text x="50" y="__Y__" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="7.5" fill="${ink}">${esc((p.brand||'').slice(0,18))}</text>`:'';
 const lab=(y,w=46)=>`<rect x="${50-w/2}" y="${y}" width="${w}" height="22" rx="2" fill="${b}"/>`;
 const S={
  jar:`<rect x="30" y="18" width="40" height="10" rx="2" fill="${ink}"/><rect x="26" y="28" width="48" height="66" rx="8" fill="${a}"/>${lab(48,48)}${L.replace('__Y__',62)}`,
  tin:`<ellipse cx="50" cy="22" rx="24" ry="6" fill="${ink}"/><rect x="26" y="22" width="48" height="72" fill="${a}"/><ellipse cx="50" cy="94" rx="24" ry="6" fill="${a}"/>${lab(46,48)}${L.replace('__Y__',60)}`,
  bag:`<path d="M28 20h44l6 74H22z" fill="${a}"/><path d="M28 20h44l-2 8H30z" fill="${ink}" opacity=".25"/>${lab(50,40)}${L.replace('__Y__',64)}`,
  pouch:`<path d="M30 16h40l4 10-2 68H28L26 26z" fill="${a}"/>${lab(44,36)}${L.replace('__Y__',58)}`,
  box:`<path d="M18 34l32-14 32 14v52L50 98 18 86z" fill="${a}"/><path d="M50 48v50M18 34l32 14 32-14" fill="none" stroke="${ink}" stroke-opacity=".3" stroke-width="2"/><rect x="24" y="56" width="22" height="16" fill="${b}"/>`,
  book:`<rect x="24" y="14" width="52" height="78" rx="3" fill="${a}"/><rect x="24" y="14" width="7" height="78" fill="${b}"/><text x="54" y="50" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="11" fill="${b}">Mama</text><text x="54" y="62" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="11" fill="${b}">Green</text>`,
  bar:`<rect x="16" y="52" width="68" height="34" rx="12" fill="${a}"/><rect x="16" y="52" width="68" height="10" rx="5" fill="#fff" opacity=".35"/>${lab(60,40)}${L.replace('__Y__',74)}`,
  pot:`<rect x="24" y="44" width="52" height="12" rx="3" fill="${b}"/><rect x="22" y="54" width="56" height="38" rx="10" fill="${a}" stroke="${ink}" stroke-opacity=".15"/>${L.replace('__Y__',76)}`,
  bottle:`<rect x="44" y="8" width="12" height="12" fill="${ink}"/><path d="M40 20h20v10l8 10v54H32V40l8-10z" fill="${a}"/>${lab(52,36)}${L.replace('__Y__',66)}`,
  skillet:`<ellipse cx="44" cy="66" rx="30" ry="22" fill="${a}"/><ellipse cx="44" cy="62" rx="24" ry="16" fill="#3B3B38"/><rect x="72" y="58" width="24" height="9" rx="4" fill="${a}"/>`,
  pan:`<ellipse cx="44" cy="66" rx="30" ry="20" fill="${a}"/><ellipse cx="44" cy="62" rx="24" ry="14" fill="#E6EBEA"/><rect x="72" y="58" width="26" height="7" rx="3" fill="${ink}"/>`,
  container:`<rect x="18" y="40" width="64" height="46" rx="8" fill="${a}" opacity=".7"/><rect x="16" y="34" width="68" height="10" rx="4" fill="${b}"/><rect x="24" y="52" width="52" height="26" rx="5" fill="#fff" opacity=".4"/>`,
  brush:`<rect x="44" y="8" width="12" height="54" rx="6" fill="${a}"/><rect x="36" y="60" width="28" height="18" rx="5" fill="${b}"/><path d="M38 78v12M44 78v14M50 78v14M56 78v14M62 78v12" stroke="${b}" stroke-width="3"/>`,
  cloth:`<rect x="20" y="30" width="60" height="56" rx="4" fill="${a}" transform="rotate(-6 50 58)"/><rect x="26" y="36" width="48" height="44" rx="3" fill="none" stroke="${b}" stroke-width="3" stroke-dasharray="4 4" transform="rotate(-6 50 58)"/>`,
  roll:`<rect x="24" y="22" width="52" height="68" rx="6" fill="${a}"/><ellipse cx="50" cy="22" rx="26" ry="7" fill="#fff"/><ellipse cx="50" cy="22" rx="8" ry="3" fill="#C8B79A"/>${lab(48,40)}${L.replace('__Y__',62)}`,
  pitcher:`<path d="M30 20h40l-4 74H34z" fill="${a}" opacity=".75"/><path d="M70 30c14 0 14 30 0 30" fill="none" stroke="${b}" stroke-width="5"/><rect x="34" y="20" width="32" height="18" fill="${b}" opacity=".6"/>`,
  purifier:`<rect x="26" y="14" width="48" height="80" rx="20" fill="${a}"/><rect x="26" y="20" width="48" height="10" fill="${b}"/><circle cx="50" cy="60" r="12" fill="none" stroke="${b}" stroke-width="3"/>`
 };
 return `<svg viewBox="0 0 100 100" aria-hidden="true">${S[p.pack]||S.jar}</svg>`;
}
const thumb=p=>p.img?`<img src="img/${p.img}" alt="" style="width:100%;height:100%;object-fit:cover">`:pack(p);
const statusTag=p=>`<span class="st ${p.status}">${STATUS[p.status].l}</span>`;
const priceTxt=p=>p.price?`${money(p.price.amt)} <small>· ${esc(p.price.per)} brand list price</small>`:'<small>Price at launch</small>';

/* ---------- Opening film (once per device, never forced) ---------- */
(function(){const el=$('#intro');const force=/[?&]intro=1/.test(location.search)||location.hash==='#/intro';
 let seen=false;try{seen=localStorage.getItem('mgw.intro')==='1'}catch(e){}
 if(reduce||(seen&&!force)){el.remove();return}
 el.removeAttribute('aria-hidden');const done=()=>{el.classList.add('done');try{localStorage.setItem('mgw.intro','1')}catch(e){}setTimeout(()=>el.remove(),800)};
 $('#introSkip').onclick=done;el.addEventListener('click',done);setTimeout(done,2600)})();

/* ---------- Navigation: rail, strip, bottom nav, menu ---------- */
const NAV=[['Home','#/','story'],['Community','#/feed','partner'],['Share & Earn','#/refer','financial'],['Wellness Check','#/assessment','check'],['Pantry','#/shop/pantry','pantry'],['Reset','#/shop/reset','drinks'],['Lifestyle','#/shop/lifestyle','box'],['Kitchen','#/shop/kitchen','kitchen'],['Body','#/shop/body','body'],['Household','#/shop/household','home'],['Meal Prep','#/services','partner'],['Eats','#/eats','kitchen'],['Mama Said','#/said','guides'],['Grow','#/grow','grow'],['Ask Mama','#ask','ask']];
const railHTML=()=>NAV.map(([l,h,i])=>`<a href="${h}" data-route="${h}">${icon(i)}<span>${l}</span></a>`).join('');
$('#rail').innerHTML=railHTML();$('#strip').innerHTML=railHTML();
$('#bnav').innerHTML=[['Home','#/feed','story'],['Shop','#/shop','shop'],['Check in','#/assessment','plus'],['My Box','#/box','box'],['Me','#/me','me']].map(([l,h,i])=>i==='plus'?`<a href="${h}" data-route="${h}" class="bn-plus" aria-label="Take the Wellness Check"><span class="bn-plus-b">+</span><span>${l}</span></a>`:i==='me'?`<a href="${h}" data-route="${h}"><span class="bn-me" id="bnMe"></span><span>${l}</span></a>`:`<a href="${h}" data-route="${h}">${icon(i)}<span>${l}</span>${h==='#/box'?'<span class="count" id="boxCount2">0</span>':''}</a>`).join('');
$$('a[href="#ask"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openAsk('')}));
const MENU=[['Home','#/','hf-hero-mother-daughter.jpg','Love is a daily necessity.'],['Wellness <em>Check</em>','#/assessment','patio-sip.jpg','Three minutes for you.'],['The <em>Marketplace</em>','#/shop','seasonings-labeled.jpg','Whole living essentials.'],['Meal Prep & <em>Catering</em>','#/services','hf-catering.jpg','Let Mama feed you.'],['Mama Green <em>Eats</em>','#/eats','hf-catering.jpg','Eat well, waste less.'],['Mama Green <em>Approved</em>','#/standard','handwash.jpg','Care is the standard.'],['Mama <em>Said</em>','#/said','hf-generations.jpg','Seeds for thought.'],['Go <em>Green</em>','#/gogreen','tote-3.jpg','Go green, like Mama would.'],['Mama Green <em>Grow</em>','#/grow','hf-fh-stilllife.jpg','Great brands deserve room to grow.'],['Our <em>Story</em>','#/story','chef.jpg','Honor the roots.'],['Contact','#/contact','hf-meal-prep.jpg','Say hello to Mama.']];
$('#menuNav').innerHTML=MENU.map(([l,h],i)=>`<a href="${h}" data-i="${i}" style="transition-delay:${.12+i*.05}s"><span>${l}</span><small>0${i+1}</small></a>`).join('');
$('#menuPic').insertAdjacentHTML('afterbegin',MENU.map(([,,img],i)=>`<img src="img/${img}" alt="" class="${i?'':'on'}">`).join(''));
const menu=$('#menu');
function setMenu(o){menu.classList.toggle('open',o);menu.setAttribute('aria-hidden',!o);$('#menuBtn').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)setTimeout(()=>$('#menuX').focus(),300)}
$('#menuBtn').onclick=()=>setMenu(true);$('#menuX').onclick=()=>setMenu(false);
$$('#menuNav a').forEach(a=>{a.addEventListener('mouseenter',()=>{const i=+a.dataset.i;$$('#menuPic img').forEach((im,j)=>im.classList.toggle('on',i===j));$('#menuCap').textContent=MENU[i][3]});a.addEventListener('click',()=>setMenu(false))});
$('#menu .foot a').addEventListener('click',()=>setMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#pres').classList.contains('on'))presExit();else if(menu.classList.contains('open'))setMenu(false);else if($('#ask').classList.contains('open'))closeAsk()}});

/* ---------- Experience switcher (Choice with Care) ---------- */
const XP=[['quick','Quick Shop','#/shop','quick','You know what you want. Search, filter, done.'],['guided','Guided','#/guided','guided','Answer a few questions and Mama suggests a box.'],['voice','Mama\'s Voice','#/voice','voice','Talk it through out loud, hands free.'],['full','Full Home','#/full','film','The immersive tour of the whole ecosystem.']];
function drawXP(){$$('[data-xp]').forEach(el=>{el.innerHTML='<span>Choose your experience</span>'+XP.map(([k,l,h,i])=>`<a href="${h}" class="${el.dataset.xp===k?'on':''}">${icon(i)}${l}</a>`).join('')+(boxCount()?`<a href="#/box">${icon('box')}My box · ${boxCount()}</a>`:'')})}
if($('#xpCards'))$('#xpCards').innerHTML=XP.map(([k,l,h,i,d])=>`<a href="${h}" style="text-decoration:none;display:flex;gap:14px;align-items:flex-start;padding:16px;border:1.5px solid rgba(255,255,255,.25);border-radius:16px">${icon(i)}<span><b style="font-size:17px;display:block">${l}</b><span style="opacity:.85;font-size:14px">${d}</span></span></a>`).join('');
$$('#xpCards svg').forEach(s=>{s.style.width='48px';s.style.height='48px';s.style.flex='none'});

/* ---------- Product card ---------- */
function pcard(p){return `<a class="pc" href="#/product/${p.id}"><span class="soon">${p.example?'Example listing':'Coming soon'}</span><button class="add ${qtyOf(p.id)?'on':''}" data-add="${p.id}" aria-label="Add ${esc(p.name)} to your box">${qtyOf(p.id)?'✓':'+'}</button><div class="im">${p.example?'':'<img class="seal" src="img/seal-official.svg" alt="Mama Green Wellness seal">'}${p.img?`<img src="img/${p.img}" alt="${esc(p.name)}" loading="lazy">${p.alt?`<img class="alt" src="img/${p.alt}" alt="" loading="lazy">`:''}`:`<div class="art">${pack(p)}</div><span class="illus">Illustration · photo pending</span>`}</div><div class="tx"><div class="brand">${esc(p.brand)}</div><h3>${esc(p.name)}</h3><p>${esc(p.short||p.variant)}</p>${p.example?'<div class="ex">Example listing — partner confirmation pending.</div>':''}<div class="meta"><span class="price">${priceTxt(p)}</span>${statusTag(p)}</div></div></a>`}
function bindAdd(root){$$('[data-add]',root).forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();const id=b.dataset.add,on=!qtyOf(id);if(!setQty(id,on?1:0))return;toast(on?`Added ${byId[id].name} to your box`:'Removed from your box');if(b.classList.contains('add')){b.classList.toggle('on',on);b.textContent=on?'✓':'+'}else b.textContent=on?'In your box ✓':'Add to my box';drawXP()})}
function updateCount(){[$('#boxCount'),$('#boxCount2')].forEach(c=>{if(!c)return;c.textContent=boxCount();c.classList.toggle('on',boxCount()>0)})}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2400)}

/* ---------- HOME ---------- */
if($('#deptRow'))$('#deptRow').innerHTML=Object.entries(DEPTS).map(([k,d])=>`<a class="roomcard rv" href="#/shop/${k}"><div class="im"><img src="img/${d.img}" alt="${d.name}" loading="lazy"><span class="ico">${icon(d.ico)}</span></div><h3>${d.name}<span>→</span></h3><p style="color:var(--muted)">${d.line}</p></a>`).join('')+'<div style="flex:0 0 1px"></div>';
function drawHomeRow(){if(!$('#homeRow'))return;const pick=['taco-bout-flava','godis-garden','jerkalicious','reset-1','reset-3','tote-1','tote-2','tote-3','hibiscus','cast-iron','unpaper'];$('#homeRow').innerHTML=pick.map(id=>pcard(byId[id])).join('');bindAdd($('#homeRow'))}
if($('#homeBoxArt'))$('#homeBoxArt').innerHTML=`<div class="box25" style="width:100%">${$('#box25').innerHTML.replace('id="boxItems"','')}</div>`;
(function(){const it=$('#homeBoxArt .items');if(!it)return;['sunday-greens','hibiscus','cast-iron','dishcloth','castile'].forEach((id,i)=>{const d=document.createElement('div');d.className='itm';d.style.left=(4+i*19)+'%';d.style.zIndex=5+i;d.innerHTML=pack(byId[id]);it.append(d)})})();
const STD=[['body','Body','Is it good for the people using it? We read every label, so you don\'t have to guess.'],['home','Home','Does it make sense in a real home? Sized right, easy to use, worth the shelf space.'],['environment','Earth','Does it respect the world outside the door? Less plastic, more refills, built to last.']];
if($('#std'))$('#std').innerHTML=STD.map(([i,h,t],n)=>`<div class="c rv"><span class="n">0${n+1}</span>${icon(i)}<h3>${h}</h3><p>${t}</p></div>`).join('');
if($('#statusKey'))$('#statusKey').innerHTML='Every listing shows where it stands: '+['concept','review','conditional'].map(k=>`<span class="st ${k}">${STATUS[k].l}</span>`).join(' ');
if($('#cols'))$('#cols').innerHTML=COLLECTIONS.map(([t,img,n],i)=>`<a href="#/full" class="rv"><img src="img/${img}" alt="" loading="lazy"><span><small>Collection 0${i+1} · ${n} of 10 ready</small>${t}</span></a>`).join('');
if($('#homeProv'))$('#homeProv').innerHTML=provCard(PROVIDERS[0])+slotCard('Wellness coach','Your practice here')+slotCard('Cooking class','Your class here');
$('#circleForm').onsubmit=async e=>{e.preventDefault();const m=$('#circleMsg');if(!SITE_API){m.innerHTML=`Preview only: this sign-up isn't connected here, so nothing was saved.`;return}
 m.className='msg';m.textContent='Saving…';try{await sendForm('Waitlist',{email:$('#ce').value.trim()});m.className='msg ok';m.textContent="You're on the list. Welcome to the family.";e.target.reset()}catch(err){m.className='msg bad';m.textContent="That didn't save. Please try again in a moment."}};
/* Home: Wellness Check hero, services, Grow feature */
if($('#heroDims'))$('#heroDims').innerHTML=DIMS.map(d=>`<span>${icon(d.k)}${d.s}</span>`).join('');
if($('#heroWheel'))$('#heroWheel').innerHTML=wheelSVG([5,4,3,4,5,3,4,5],{});
if($('#homeSvc'))$('#homeSvc').innerHTML=PROVIDERS[0].services.map(s=>`<div>${icon(s.ico)}<span><b>${s.n}</b>${esc(s.d)}</span></div>`).join('');
function growFeatureOld(){return `<div class="ph" style="display:grid;place-items:center"><img src="img/seal-official.svg" alt="Mama Green Wellness seal" style="position:static;width:46%;height:auto;object-fit:contain;background:#FBF6E9;border-radius:50%;padding:10px"></div><div class="tx"><div class="eyebrow">${GROW_FEATURE.kicker}</div><h2>${GROW_FEATURE.name}, <em>growing with us.</em></h2><p>${GROW_FEATURE.lead}</p><p class="fine" style="margin-top:12px">${GROW_FEATURE.pending}</p><div class="next"><a class="btn btn-dark" href="#/grow">See Mama Green Grow</a><a class="btn btn-line" href="#/grow/apply">Apply to Grow</a></div></div>`}
/* ---------- 12-16 completion: helpers ---------- */
function track(name,props){try{if(window.va)window.va('event',{name,...(props||{})})}catch(e){}}
document.addEventListener('click',e=>{const a=e.target.closest('a.btn,button.btn');if(a)track('cta_click',{label:(a.textContent||'').trim().slice(0,40),page:location.hash||'#/'})});
const META_DEFAULT=(document.querySelector('meta[name=description]')||{}).content||'';
function setMeta(d){const m=document.querySelector('meta[name=description]');if(m)m.content=d}
function growFeature(){return `<div class="ph fh-ph"><img src="img/hf-fh-stilllife.jpg" alt="Botanical still life: herbal tea, sage and a mineral stone in bright sunlight" loading="lazy"><img class="fhm" src="img/${FH.logo}" alt="Factor Herbals symbol"></div><div class="tx"><div class="eyebrow">Mama Green Grow / Founding Campaign 001 — In development</div><h2>Meet Your <em>Next Factor.</em></h2><p>A new generation of wellness is taking shape. Introducing Factor Herbals, a transformative lifestyle wellness brand built around better decisions, honest conversations and the power of personal accountability.</p><p style="margin-top:10px">Follow the journey as Mama Green Grow supports the evolution of Factor Herbals into a premium wellness house.</p><p style="margin-top:12px"><span class="fh-pill">Coming soon</span></p><div class="next"><a class="btn btn-dark" href="#/grow/factor-herbals">Discover Factor Herbals</a><a class="btn btn-line" href="#/grow/factor-herbals" data-fhaccess>Get Early Access</a></div></div>`}
document.addEventListener('click',e=>{const a=e.target.closest('[data-fhaccess]');if(!a)return;e.preventDefault();location.hash='#/grow/factor-herbals';setTimeout(()=>{const t=$('#fh-access');t&&t.scrollIntoView()},450)});
/* home blocks */
if($('#houseG'))$('#houseG').innerHTML=HOUSE.map(([k,h,t,href,img])=>`<a class="house-c rv" href="${href}"><img src="img/${img}" alt="" loading="lazy"><div><b>${h}</b><p>${t}</p></div></a>`).join('');
const growingHTML=()=>`<img class="seal-lg" src="img/seal-official.svg" alt="Mama Green Wellness seal"><div><div class="eyebrow">Coming soon to the Mama Green Pantry</div><h3>${COMING.h}</h3><p>${COMING.p}</p></div><a class="btn btn-dark" href="#/contact">Get notified</a>`;
if($('#growing'))$('#growing').innerHTML=growingHTML();
const saidCard=a=>`<article class="said-c rv"><img src="img/${a.img}" alt="" loading="lazy"><div><div class="eyebrow">${a.cat}</div><h3>${esc(a.t)}</h3><p>${esc(a.b)}</p>${a.soon?'<span class="fh-pill">Coming soon</span>':`<button class="link" data-ask="${esc(a.ask)}">Ask Mama about it →</button>`}</div></article>`;
if($('#homeSaid'))$('#homeSaid').innerHTML=SAID.slice(0,3).map(saidCard).join('');
/* Mama Said */
let saidCat='';
function drawSaid(){$('#saidCats').innerHTML=['All',...SAID_CATS].map(c=>`<button class="f ${(c==='All'?'':c)===saidCat?'on':''}" data-c="${c==='All'?'':c}">${c}</button>`).join('');
 const list=SAID.filter(a=>!saidCat||a.cat===saidCat);
 $('#saidG').innerHTML=list.length?list.map(saidCard).join(''):`<p class="note-box">New ${esc(saidCat)} stories are being written. <a class="link" href="#/contact">Get them by email →</a></p>`;
 $$('#saidCats button').forEach(b=>b.onclick=()=>{saidCat=b.dataset.c;drawSaid();requestAnimationFrame(observe)});bindAsk($('#saidG'))}
drawSaid();bindAsk($('#homeSaid')||document.body);
/* Go Green */
$('#ggSteps').innerHTML=GOGREEN.map(([h,t,img],i)=>`<div class="gg-s rv"><img src="img/${img}" alt="" loading="lazy"><div><b>0${i+1}</b><h3>${h}</h3><p>${t}</p></div></div>`).join('');
/* Approved */
$('#critG').innerHTML=APPROVED_CRITERIA.map(([h,t],i)=>`<div class="panel"><b class="crit-n">0${i+1}</b><h3>${h}</h3><p>${t}</p></div>`).join('');
$('#exclT').innerHTML=`<table><thead><tr><th>Proposed exclusion</th><th>Applies to</th><th>Why (evidence to verify)</th></tr></thead><tbody>${EXCLUSIONS.map(([a,b,c])=>`<tr><td>${esc(a)}</td><td>${b}</td><td>${esc(c)}</td></tr>`).join('')}</tbody></table>`;
/* Policies */
$('#polG').innerHTML=POLICIES.map(([id,h,ps])=>`<details class="pol" id="pol-${id}"><summary>${h}</summary>${ps.map(p=>`<p>${esc(p)}</p>`).join('')}</details>`).join('');
/* Services */
$('#svcBlocks').innerHTML=SERVICES.map((s,i)=>`<div class="svc-b ${i%2?'rev':''} rv"><img src="img/${s.img}" alt="" loading="lazy"><div><div class="eyebrow">${s.k}</div><h2>${s.n}</h2><p>${s.d}</p><ul>${s.li.map(l=>`<li>${l}</li>`).join('')}</ul><button class="btn btn-dark" data-svc="${s.n}">Inquire about ${s.n.toLowerCase()}</button></div></div>`).join('');
$$('[data-svc]').forEach(b=>b.onclick=()=>{$('#svcSel').value=b.dataset.svc;$('#inq').scrollIntoView({behavior:reduce?'auto':'smooth'})});
$('#toInq').onclick=e=>{e.preventDefault();$('#inq').scrollIntoView({behavior:reduce?'auto':'smooth'})};
$('#svcForm').onsubmit=e=>{e.preventDefault();previewForm(e.target,$('#svcOut'),'Kitchen service inquiry','<b>Thank you, your inquiry is in.</b> Mama Green Kitchen will reach out to talk through your menu, dates and pricing. Nothing is booked or charged until you confirm.')};
/* Contact + newsletter */
$('#contactForm').onsubmit=e=>{e.preventDefault();previewForm(e.target,$('#contactOut'),'Contact message')};
$('#newsForm').onsubmit=async e=>{e.preventDefault();const m=$('#newsMsg');if(!SITE_API){m.innerHTML='Preview only: this sign-up isn\'t connected here, so nothing was saved.';return}
 try{await sendForm('Newsletter',{email:$('#ne').value,source:'contact page'});m.textContent='You\'re on the list. Welcome to the family.';e.target.reset()}catch(x){m.textContent='That didn\'t go through. Please try again.'}};
if(SOCIAL.instagram)$('#igLine').innerHTML=`<a class="btn btn-line" href="https://instagram.com/${SOCIAL.instagram}" target="_blank" rel="noopener">Follow @${SOCIAL.instagram} on Instagram ↗</a>`;
/* Factor Herbals campaign */
function drawFactor(W){
 W.innerHTML=`<div class="fh">
 <header class="fh-hero"><img class="bg" src="img/hf-fh-stilllife.jpg" alt="" data-par=".05"><div class="fh-in"><a class="fh-back" href="#/grow">← Mama Green Grow</a><div class="fh-pre">Presented by Mama Green Grow</div><img class="fh-logo" src="img/${FH.logo}" alt="Factor Herbals symbol"><h1>FACTOR<span>HERBALS</span></h1><p class="fh-slogan">${FH.slogan}</p><p class="fh-sub">A new approach to intentional living is taking shape.</p><span class="fh-pill">Coming soon</span><div class="fh-cta"><a class="fh-btn" href="#fh-access" data-jump="fh-access">Join the Movement</a><a class="fh-btn ghost" href="#fh-story" data-jump="fh-story">Discover the Story</a></div></div></header>
 <section class="fh-sec" id="fh-story"><div class="fh-w fh-two"><div><div class="fh-eb">The philosophy</div><h2>Every transformation begins with a <em>decision.</em></h2></div><div class="fh-body rv"><p>Factor Herbals believes wellness begins with accountability.</p><p>With understanding where you are, recognizing where you want to be and making intentional decisions about how you get there.</p><p>Through thoughtfully developed products, honest conversations and personalized lifestyle experiences, Factor Herbals is building a new relationship between people and their well-being.</p></div></div>
  <div class="fh-w"><dl class="fh-dna">${FH.dna.map(([k,v])=>`<div class="rv"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></section>
 <section class="fh-sec fh-founder"><div class="fh-w fh-two"><div class="fh-ph rv"><div class="fh-slot"><img src="img/${FH.logo}" alt=""><p>Founder portrait coming soon</p></div></div><div><div class="fh-eb">The founder</div><h2>Meet the man behind <em>the factor.</em></h2><p class="rv">The founder of Factor Herbals is the embodiment of the brand's philosophy: a coach, a mentor and a disruptor who believes the deciding factor in anyone's wellness is the decisions they make every day.</p><p class="rv">His full profile, biography and wellness philosophy will be published here with his approval.</p><div class="fh-video rv"><span>▶</span><div><b>Founder interview</b><small>Short documentary in production</small></div></div></div></div></section>
 <section class="fh-sec fh-dark fh-mani"><div class="fh-w">${['You didn\'t have to become somebody else.','+','You just had to add something different.','More intention.','More knowledge.','More accountability.','More time for yourself.','One decision becomes another.','One habit becomes a lifestyle.','Look what you added.'].map(l=>`<p class="mani rv ${l==='+'?'plus':''}">${l}</p>`).join('')}<p class="mani rv brand">FACTOR HERBALS</p><p class="mani rv sl">${FH.slogan}</p></div></section>
 <section class="fh-sec"><div class="fh-w"><div class="fh-eb">A signature experience in development</div><h2>90 Days. One Commitment. <em>Yourself.</em></h2><p class="fh-lede">The 90-Day Factor is a personalized lifestyle experience designed to help you set meaningful goals, build sustainable habits and stay accountable throughout your journey.</p>
  <figure class="fh-wide rv"><img src="img/hf-fh-journal.jpg" alt="A man writing in a notebook by a sunrise window with a cup of herbal tea" loading="lazy"><figcaption>Campaign imagery. Not the founder.</figcaption></figure><div class="fh-stages">${FH.stages.map(([h,d,t],i)=>`<div class="rv"><small>${d}</small><b>${h}</b><p>${t}</p></div>`).join('')}</div>
  <a class="fh-btn" href="#fh-access" data-jump="fh-access" data-int="The 90-Day Factor">Register Your Interest</a><p class="fh-fine">A preview of an upcoming experience. It is not a currently available medical, coaching or supplement program, and it does not involve taking cleansing products for 90 days.</p></div></section>
 <section class="fh-sec fh-stone"><div class="fh-w"><div class="fh-eb">The future product house</div><h2>An upcoming brand and <em>product experience.</em></h2><div class="fh-prods">${FH.products.map(([n,c])=>`<div class="rv"><span class="fh-pill">In development</span><img src="img/${FH.logo}" alt=""><h3>${n}</h3><p>${c}</p></div>`).join('')}</div><p class="fh-fine">Not for sale. Product names, formulas and claims are in development and subject to quality review. These products have not been evaluated for Mama Green Approved.</p></div></section>
 <section class="fh-sec"><div class="fh-w fh-two"><div><div class="fh-eb">The Mama Green Grow journey</div><h2>Great brands deserve <em>room to grow.</em></h2><p>Mama Green Grow supports emerging wellness entrepreneurs through brand development, business readiness, education and opportunities for marketplace distribution.</p><p>Through our work with Factor Herbals, we invite our community to witness the development of a wellness brand from the inside out. From philosophy and identity to product experience and customer relationships, this is the journey of building something meaningful.</p><a class="fh-btn" href="#/grow">Explore Mama Green Grow</a></div>
  <ol class="fh-time">${FH.timeline.map(([h,t,s],i)=>`<li class="${s} rv"><small>0${i+1}</small><b>${h}</b><p>${t}</p></li>`).join('')}</ol></div></section>
 <section class="fh-sec fh-stone"><div class="fh-w"><div class="fh-eb">Behind the scenes</div><h2>The Making of <em>Factor Herbals.</em></h2><div class="fh-stories">${FH.stories.map(s=>`<article class="rv">${s.img?`<img src="img/${s.img}" alt="">`:'<div class="fh-ph-s">+</div>'}<small>${s.k}</small><h3>${s.t}</h3><p>${s.d}</p>${s.soon?'<span class="fh-pill">Coming soon</span>':''}</article>`).join('')}</div></div></section>
 <section class="fh-sec fh-dark" id="fh-access"><div class="fh-w fh-two"><div><div class="fh-eb">Early access</div><h2>Be part of what's <em>becoming.</em></h2><p>Get an exclusive first look at the evolution of Factor Herbals, upcoming products, founder conversations and The 90-Day Factor.</p></div>
  <form class="fh-form" id="fhForm"><label>First name<input name="first_name" required autocomplete="given-name"></label><label>Email address<input name="email" type="email" required autocomplete="email"></label><fieldset><legend>I'm interested in (optional)</legend>${FH.interests.map(t=>`<label class="chk"><input type="checkbox" name="interest" value="${t}"><span>${t}</span></label>`).join('')}</fieldset><label class="chk"><input type="checkbox" name="consent" value="yes" required><span>Yes, Mama Green Wellness may email me updates about Factor Herbals and Mama Green Grow. I can unsubscribe anytime.</span></label><input name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true"><button class="fh-btn">Find My Factor</button><div class="fh-out" id="fhOut" role="status"></div></form></div></section>
 <section class="fh-sec"><div class="fh-w fh-grow"><h2>Building something <em>meaningful?</em></h2><p>Discover how Mama Green Grow can support your next chapter.</p><a class="fh-btn" href="#/grow/apply">Grow With Mama</a></div></section>
 <p class="fh-legal">Factor Herbals is a prospective founding campaign of Mama Green Grow. Logo and identity are in refinement. Nothing on this page is for sale, an investment offer or a health claim.</p>
 </div>`;
 $$('[data-jump]',W).forEach(a=>a.onclick=e=>{e.preventDefault();if(a.dataset.int){const c=$(`#fhForm input[value="${a.dataset.int}"]`);if(c)c.checked=true}$('#'+a.dataset.jump).scrollIntoView({behavior:reduce?'auto':'smooth'})});
 $('#fhForm').onsubmit=async e=>{e.preventDefault();const f=e.target,out=$('#fhOut');const tags=[...f.querySelectorAll('input[name=interest]:checked')].map(i=>i.value);
  if(!SITE_API){out.innerHTML='<b>Preview only.</b> This form sends on the live site. Nothing was saved here.';return}
  const btn=f.querySelector('button');btn.disabled=true;out.textContent='Sending…';
  try{await sendForm('Factor Herbals early access',{first_name:f.first_name.value,email:f.email.value,interests:tags,tags:['factor-herbals',...tags.map(t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-'))],consent:true,website:f.website.value});track('fh_register',{interests:tags.length});out.innerHTML="<b>You're part of the journey.</b> We'll keep you informed as Factor Herbals prepares for its next chapter.";f.reset()}
  catch(x){out.innerHTML='That didn\'t go through. Please try again in a moment.'}finally{btn.disabled=false}};
 bindAsk(W);
}

if($('#homeGrow'))$('#homeGrow').innerHTML=growFeature();
if(CALENDLY)$('#calLink').innerHTML=`<a class="btn btn-lime" href="${CALENDLY}" target="_blank" rel="noopener">Pick a time on our calendar ↗</a>`;
$('#consultForm').onsubmit=e=>{e.preventDefault();previewForm(e.target,$('#consultMsg'),'Consultation request')};

/* ---------- SHOP: Quick Shop ---------- */
const QS={q:'',sort:'rel',status:'',chips:new Set()};
$('#filters').insertAdjacentHTML('beforeend',[['all','Everything','story'],...Object.entries(DEPTS).map(([k,d])=>[k,d.name,d.ico])].map(([k,l,i])=>`<button class="f" data-dept="${k}">${icon(i)}${l}</button>`).join(''));
$$('#filters .f').forEach(b=>b.onclick=()=>{location.hash=b.dataset.dept==='all'?'#/shop':'#/shop/'+b.dataset.dept});
$('#qsQ').oninput=e=>{QS.q=e.target.value;drawShop(curDept)};$('#qsSort').onchange=e=>{QS.sort=e.target.value;drawShop(curDept)};$('#qsStatus').onchange=e=>{QS.status=e.target.value;drawShop(curDept)};
$$('#qsChips button').forEach(b=>b.onclick=()=>{QS.chips.has(b.dataset.c)?QS.chips.delete(b.dataset.c):QS.chips.add(b.dataset.c);b.classList.toggle('on');drawShop(curDept)});
let curDept=null;
function search(q,list=PRODUCTS){q=q.trim().toLowerCase();if(!q)return list;const ws=q.split(/\s+/);return list.filter(p=>{const h=[p.name,p.brand,p.variant,p.cat,DEPTS[p.dept].name,p.ingredients,p.short].join(' ').toLowerCase();return ws.every(w=>h.includes(w))})}
function drawShop(dept){curDept=dept;
 let list=PRODUCTS.filter(p=>!dept||p.dept===dept);list=search(QS.q,list);
 if(QS.status)list=list.filter(p=>p.status===QS.status);
 if(QS.chips.has('sub'))list=list.filter(p=>p.sub);if(QS.chips.has('own'))list=list.filter(p=>!p.example);if(QS.chips.has('price'))list=list.filter(p=>p.price);
 if(QS.sort==='az')list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
 if(QS.sort==='lo')list=[...list].sort((a,b)=>(a.price?a.price.amt:1e9)-(b.price?b.price.amt:1e9));
 if(QS.sort==='hi')list=[...list].sort((a,b)=>(b.price?b.price.amt:-1)-(a.price?a.price.amt:-1));
 $$('#filters .f').forEach(b=>b.classList.toggle('on',b.dataset.dept===(dept||'all')));
 $('#shopTitle').innerHTML=dept?`${DEPTS[dept].name}, <em>thoughtfully chosen.</em>`:'The <em>marketplace.</em>';
 $('#countLine').textContent=`${list.length} ${list.length===1?'listing':'listings'} · nothing is for sale yet · brand list prices shown for reference`;
 $('#pgrid').innerHTML=list.length?list.map(pcard).join(''):`<div class="panel"><h3>Nothing matches yet.</h3><p>Try another word, or <button class="link" data-ask="I'm looking for ${esc(QS.q)}">ask Mama</button>.</p></div>`;bindAdd($('#pgrid'));bindAsk($('#pgrid'))}

/* ---------- PRODUCT page ---------- */
function drawProduct(id){
 const p=byId[id]||PRODUCTS[0],d=DEPTS[p.dept];
 const rel=(p.related||[]).map(i=>byId[i]).filter(Boolean).concat(PRODUCTS.filter(x=>x.dept===p.dept&&x.id!==p.id)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,4);
 const learn=(p.learn||[]).map(i=>NOTES.find(n=>n.id===i)).filter(Boolean);
 const rows=[['Brand',p.brand],['Variant',p.variant],['Department',d.name+' · '+p.cat],['Size / quantity',p.qty||'To be confirmed'],['Ingredients / materials',p.ingredients],['How to use',p.usage],['Certifications',p.certs.length?p.certs.join('; '):'None verified yet'],['Packaging',p.packaging],['Dimensions',p.dims],['Origin',p.origin],['Supplier',p.supplier||'To be confirmed'],['Availability',p.availability],['Subscription',p.sub?'Eligible for a delivery rhythm':'One-time only'],['Review status',STATUS[p.status].l+' · '+STATUS[p.status].d],['Open questions',p.concerns||'None recorded'],['Source',p.src]];
 $('#pdWrap').innerHTML=`<div class="wrap"><div class="xp" data-xp="quick"></div></div><div class="wrap pd" style="padding-top:10px">
  <div class="gal"><div class="main">${p.img?`<img class="on" src="img/${p.img}" alt="${esc(p.name)}">${p.alt?`<img src="img/${p.alt}" alt="${esc(p.name)} in use">`:''}`:`<div class="art">${pack(p)}</div><span class="illus">Illustration · product photo pending</span>`}</div>
   <div class="tabs"><button class="on" data-g="0">Product</button>${p.alt?'<button data-g="1">At home</button>':''}<button data-g="2">Mama Standard</button></div></div>
  <div><a class="crumb" href="#/shop/${p.dept}">${d.name}</a>
   <div class="maker">${esc(p.brand)}</div><h1>${esc(p.name)}</h1><div class="ex">${esc(p.variant)} · ${statusTag(p)}</div>
   ${p.example?'<p class="note-box" style="margin-top:14px"><b>Example listing — partner confirmation pending.</b> This brand has not partnered with Mama Green Wellness. It appears because it is under research.</p>':''}
   <p class="lead2">${esc(p.short||'')}</p>
   ${p.opts?`<div class="opts"><span>${OPT_LABEL[p.opts]}</span>${OPT_GROUPS[p.opts].map(i=>`<a href="#/product/${i}" class="${i===p.id?'on':''}" aria-current="${i===p.id}">${OPT_SHORT[i]}</a>`).join('')}</div>`:''}
   ${p.story?`<p class="pstory">${esc(p.story)}</p>`:''}${p.tagline?`<p class="ptag">${esc(p.tagline)}</p>`:''}
   ${p.health?`<p class="note-box" style="margin-top:14px"><b>Before you start.</b> ${esc(p.health)}</p>`:''}
   <div class="pricebig">${p.price?money(p.price.amt):'Price at launch'}<small>${p.price?`Brand's own list price for ${esc(p.price.per)}, checked Dec 14, 2026. Mama Green pricing not set.`:'Not for sale yet.'}</small></div>
   <div class="ctas"><div class="qty" aria-label="Quantity"><button data-q="-1" aria-label="Fewer">−</button><span id="pq">${qtyOf(p.id)||1}</span><button data-q="1" aria-label="More">+</button></div><button class="btn btn-dark" id="pAdd">${qtyOf(p.id)?'Update my box':'Add to my box'}</button><button class="btn btn-line" data-ask="Tell me about ${esc(p.name)} by ${esc(p.brand)}. How would I use it at home?">Ask Mama</button></div>
   <h2 id="stdH">Through the Mama Standard</h2>
   <div class="stdl"><b>Body</b><span>${esc(p.std.body||'In review.')}</span><b>Home</b><span>${esc(p.std.home||'In review.')}</span><b>Earth</b><span>${esc(p.std.earth||'In review.')}</span></div>
   ${p.program?`<h2>Program details</h2><dl class="facts-t">${Object.entries(p.program).map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''}
   ${p.diet?`<p class="fine" style="margin-top:10px"><b>Dietary notes:</b> ${esc(p.diet)}</p>`:''}
   <dl class="facts-t">${rows.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
  </div></div>
  ${learn.length?`<div class="saidband"><div class="l"><div class="eyebrow">Mama Notes</div><h3>${esc(learn[0].t)}</h3><p style="opacity:.9;max-width:460px">${esc(learn[0].body)}</p><p style="margin-top:20px"><button class="link" style="color:var(--lime)" data-ask="${esc(learn[0].t)}. Tell me more, Mama.">▷ Ask Mama for more</button></p></div><div class="r" style="background-image:url(img/${learn[0].img})"></div></div>`:''}
  <section class="chap" style="padding-top:60px"><div class="wrap"><h2 class="big" style="font-size:clamp(34px,4vw,56px)">Complete the <em>routine</em></h2></div><div class="prow" style="margin-top:26px">${rel.map(pcard).join('')}</div></section>`;
 const ims=$$('#pdWrap .gal .main img');let pq=qtyOf(p.id)||1;
 $$('#pdWrap .tabs button').forEach(b=>b.onclick=()=>{const g=+b.dataset.g;$$('#pdWrap .tabs button').forEach(x=>x.classList.toggle('on',x===b));if(g===2){$('#stdH').scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});return}ims.forEach((im,i)=>im.classList.toggle('on',i===g))});
 $$('#pdWrap .qty button').forEach(b=>b.onclick=()=>{pq=Math.max(1,Math.min(9,pq+ +b.dataset.q));$('#pq').textContent=pq});
 $('#pAdd').onclick=()=>{if(setQty(p.id,pq)){toast(`${p.name} × ${pq} in your box`);$('#pAdd').textContent='Update my box';drawXP()}};
 bindAdd($('#pdWrap'));bindAsk($('#pdWrap'));drawXP();
}

/* ---------- GUIDED (text) ---------- */
const G={step:0,room:null,who:null,goal:null};
const GOALS=[['meals','Easier home-cooked meals','kitchen',['sunday-greens','moro-beans','cast-iron','flavor-guide']],['calm','A calmer evening routine','emotional',['hibiscus','peppermint','soap']],['clean','Cleaner, simpler cleaning','home',['concentrate','dishcloth','unpaper','dish-brush']],['less','Less plastic and waste','environment',['shampoo-bar','dishcloth','glass-storage','bamboo-tp']],['family','Feeding the whole family','social',['moro-beans','black-beans','taco-kit','glass-storage']]];
function drawGuided(){const el=$('#guide');const st=`<div class="gsteps">${[0,1,2,3].map(i=>`<i class="${i<=G.step?'d':''}"></i>`).join('')}</div>`;
 if(G.step===0)el.innerHTML=st+`<div class="gq"><div class="eyebrow">Guided · step 1 of 3</div><h2>Which room needs a little love first?</h2><div class="gopts">${Object.entries(DEPTS).map(([k,d])=>`<button data-v="${k}">${icon(d.ico)}${d.name}</button>`).join('')}</div></div>`;
 if(G.step===1)el.innerHTML=st+`<div class="gq"><div class="eyebrow">Guided · step 2 of 3</div><h2>Who are we caring for?</h2><div class="gopts">${['Just me','Me + my partner','My family with kids','A whole household'].map(v=>`<button data-v="${v}">${icon(v==='Just me'?'physical':'social')}${v}</button>`).join('')}</div></div>`;
 if(G.step===2)el.innerHTML=st+`<div class="gq"><div class="eyebrow">Guided · step 3 of 3</div><h2>What would make the biggest difference?</h2><div class="gopts">${GOALS.map(([k,l,i])=>`<button data-v="${k}">${icon(i)}${l}</button>`).join('')}</div></div>`;
 if(G.step===3){const g=GOALS.find(x=>x[0]===G.goal);const recs=[...new Set([...g[3],...PRODUCTS.filter(p=>p.dept===G.room).map(p=>p.id)])].slice(0,6).map(i=>byId[i]);
  el.innerHTML=st+`<div class="gq"><div class="eyebrow">Mama's suggestion</div><h2>For ${esc(G.who.toLowerCase())}, starting in the ${DEPTS[G.room].name.toLowerCase()}: ${esc(g[1].toLowerCase())}.</h2><p class="lede" style="margin-top:12px">Here's a starting box. Add what feels right; everything carries over if you switch experiences.</p></div><div class="pgrid" style="margin-top:24px">${recs.map(pcard).join('')}</div><div class="next"><button class="btn btn-dark" id="gAll">Add all to my box</button><a class="btn btn-line" href="#/box">Go to my box</a><button class="btn btn-line" id="gRe">Start over</button></div>`;
  bindAdd(el);$('#gAll').onclick=()=>{recs.forEach(p=>{if(!qtyOf(p.id))setQty(p.id,1)});toast('Added to your box');S.box.room=G.room==='guides'?'kitchen':G.room;save();drawGuided();drawXP()};$('#gRe').onclick=()=>{G.step=0;drawGuided()}}
 $$('.gopts button',el).forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(G.step===0)G.room=v;if(G.step===1)G.who=v;if(G.step===2)G.goal=v;G.step++;drawGuided();scrollTo({top:0})});
}

/* ---------- MAMA'S VOICE (speech where the browser supports it; tap otherwise) ---------- */
const V={step:0,listening:false};
const VSTEPS=[
 {say:"Hey, baby. I'm Mama, an AI helper. Tell me which room we're starting in: kitchen, pantry, body, or household.",opts:['Kitchen','Pantry','Body','Household'],key:'room'},
 {say:"Good choice. What would help most: easier meals, a calmer evening, simpler cleaning, or less waste?",opts:['Easier meals','Calmer evening','Simpler cleaning','Less waste'],key:'goal'},
 {say:"Here's what I'd put in your box. Say 'add them' or tap the button, and I'll drop them in.",opts:['Add them','Start over'],key:'done'}];
const VMAP={'easier meals':'meals','calmer evening':'calm','simpler cleaning':'clean','less waste':'less'};
const synth=window.speechSynthesis;const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function speak(t){const orb=$('.voice .orb');if(!synth){return}try{synth.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=.98;u.pitch=1.02;u.onstart=()=>orb&&orb.classList.add('talk');u.onend=()=>orb&&orb.classList.remove('talk');synth.speak(u)}catch(e){}}
function drawVoice(sayIt){const s=VSTEPS[V.step];let recs='';
 if(V.step===2){const g=GOALS.find(x=>x[0]===V.goal)||GOALS[0];V.recs=g[3].slice(0,4);recs=`<div class="addrow" style="max-width:640px;margin:24px auto 0">${V.recs.map(i=>`<button class="${qtyOf(i)?'in':''}" style="color:var(--ink)">${pack(byId[i])}${esc(byId[i].name)}</button>`).join('')}</div>`}
 $('#voiceUI').innerHTML=`<div class="orb" id="orb"><img src="img/orchard-mark.svg" alt=""></div><h2>${esc(s.say)}</h2>${recs}<div class="vopts">${s.opts.map(o=>`<button data-o="${o}">${o}</button>`).join('')}${SR?'<button data-o="__mic" style="border-color:#fff;color:#fff">🎙 Speak</button>':''}${synth?'<button data-o="__say" style="border-color:#fff;color:#fff">▶ Hear Mama</button>':''}</div><p class="heard" id="heard">${SR?'Tap “Speak” and answer out loud, or tap an answer.':'Voice input isn\'t supported in this browser. Tap an answer instead.'}</p><p style="text-align:center;margin-top:20px"><span class="demo-pill">Demonstration · scripted voice, runs offline</span></p>`;
 $$('#voiceUI [data-o]').forEach(b=>b.onclick=()=>{const o=b.dataset.o;if(o==='__say')return speak(s.say);if(o==='__mic')return listen();answer(o)});
 if(sayIt)speak(s.say)}
function answer(o){const t=o.toLowerCase();const s=VSTEPS[V.step];
 if(s.key==='room'){const k=Object.keys(DEPTS).find(k=>t.includes(DEPTS[k].name.toLowerCase())||t.includes(k));if(!k){$('#heard').textContent='I heard “'+o+'”. Try kitchen, pantry, body or household.';return}V.room=k;V.step=1}
 else if(s.key==='goal'){const k=Object.keys(VMAP).find(k=>t.includes(k.split(' ')[1])||t.includes(k));if(!k){$('#heard').textContent='I heard “'+o+'”. Try meals, evening, cleaning or waste.';return}V.goal=VMAP[k];V.step=2}
 else{if(t.includes('start')){V.step=0}else{V.recs.forEach(i=>{if(!qtyOf(i))setQty(i,1)});S.box.room=V.room==='guides'?'kitchen':V.room;save();drawXP();toast('Mama added them to your box');speak('Done, baby. They\'re in your box.');setTimeout(()=>location.hash='#/box',1600);return}}
 drawVoice(true)}
function listen(){if(!SR)return;const r=new SR();r.lang='en-US';r.interimResults=false;const orb=$('#orb');orb.classList.add('listen');$('#heard').textContent='Listening…';r.onresult=e=>{const t=e.results[0][0].transcript;$('#heard').textContent='You said: “'+t+'”';answer(t)};r.onerror=()=>{$('#heard').textContent='I couldn\'t hear that. Tap an answer instead.'};r.onend=()=>orb.classList.remove('listen');try{r.start()}catch(e){orb.classList.remove('listen')}}

/* ---------- FULL HOME (immersive film) ---------- */
const FILM=[['01 · Love','Love is a daily <em>necessity.</em>','Mama Green Wellness is a trusted marketplace, a household wellness system and a growth platform for the next generation of wellness brands.','hero-table.jpg'],
 ['02 · The founder','From Mama\'s <em>table.</em>','Empress Satis turned a family kitchen in Atlanta into Mama Green Kitchen: cold-pressed juices and plant-based meals made with love.','chef.jpg'],
 ['03 · The marketplace','Thoughtfully <em>selected.</em>','Pantry, kitchen, body and household goods, each with its maker, materials and review status in plain view.','sunday-greens.jpg'],
 ['04 · The standard','Care is the <em>standard.</em>','Body, home, earth. Three questions before anything reaches your shelf, and honesty about what we don\'t know yet.','handwash.jpg'],
 ['05 · Your home','Built around <em>your home.</em>','The Wellness Check, Build a Box and My Home turn good intentions into routines that fit real life.','towels.jpg'],
 ['06 · Grow','Good things grow <em>together.</em>','Mama Green Grow helps emerging founders develop, fund and bring quality products to market.','citrus-salad.jpg'],
 ['07 · Community','Grow together, <em>like Mama would.</em>','Providers, partners and neighbors building whole living together, starting in Atlanta.','kitchen-laugh.jpg']];
$('#film').innerHTML=`<div class="wrap" style="position:absolute;z-index:5;left:0;right:0;padding-top:12px"><div class="xp" data-xp="full" style="color:#fff"></div><span class="demo-pill" style="color:var(--lime)">Brand film coming · this tour uses our current photography</span></div>`+FILM.map(([n,h,p,img],i)=>`<div class="sc rv"><img src="img/${img}" alt="" loading="lazy"><div class="wrap"><div class="num">${n}</div><h2>${h}</h2><p>${p}</p>${i===FILM.length-1?'<div class="next"><a class="btn btn-lime" href="#/shop">Start shopping</a><a class="btn btn-line" href="#/box" style="color:#fff">Build my box</a><a class="btn btn-line" href="#/partner" style="color:#fff">Partner with Mama</a></div>':''}</div></div>`).join('');

/* ---------- BUILD A BOX ---------- */
const WHO=['Just me','Me + my family','The whole household'];const FREQ=['Once','Every 2 weeks','Monthly','Every 2 months'];
const BOXROOMS=['kitchen','pantry','body','household'];
$('#segRoom').innerHTML=BOXROOMS.map(k=>`<button data-r="${k}">${DEPTS[k].name}</button>`).join('');
$('#segWho').innerHTML=WHO.map(w=>`<button data-w="${w}">${w}</button>`).join('');
$('#segFreq').innerHTML=FREQ.map(f=>`<button data-f="${f}">${f}</button>`).join('');
$$('#segRoom button').forEach(b=>b.onclick=()=>{S.box.room=b.dataset.r;save();drawBox()});
$$('#segWho button').forEach(b=>b.onclick=()=>{S.box.who=b.dataset.w;save();drawBox()});
$$('#segFreq button').forEach(b=>b.onclick=()=>{S.box.freq=b.dataset.f;save();drawBox()});
$('#giftOn').onchange=e=>{S.box.gift=e.target.checked;save();drawBox()};
$('#giftTo').oninput=e=>{S.box.giftTo=e.target.value;save()};$('#giftMsg').oninput=e=>{S.box.giftMsg=e.target.value;save()};
function burst(){if(reduce)return;const s=$('#stage'),b=document.createElement('div');b.className='burst';for(let i=0;i<9;i++){const h=document.createElement('i');const a=Math.PI*2*i/9;h.style.setProperty('--x',Math.cos(a)*90+'px');h.style.setProperty('--y',Math.sin(a)*70-30+'px');b.append(h)}s.append(b);setTimeout(()=>b.remove(),1100)}
function drawBox(dropId){
 const B=S.box;$$('#segRoom button').forEach(b=>b.classList.toggle('on',b.dataset.r===B.room));$$('#segWho button').forEach(b=>b.classList.toggle('on',b.dataset.w===B.who));$$('#segFreq button').forEach(b=>b.classList.toggle('on',b.dataset.f===B.freq));
 $('#giftOn').checked=B.gift;$('#giftFields').hidden=!B.gift;$('#giftTo').value=B.giftTo||'';$('#giftMsg').value=B.giftMsg||'';
 const ids=Object.keys(B.items).filter(i=>byId[i]);
 /* recommendations: room items + report picks, not already in box */
 const rp=S.report?S.report.picks:[];const recs=[...new Set([...rp,...PRODUCTS.filter(p=>p.dept===B.room).map(p=>p.id)])].filter(i=>byId[i]).slice(0,8);
 $('#recRow').innerHTML=recs.map(i=>`<button data-id="${i}" class="${qtyOf(i)?'in':''}">${pack(byId[i])}<span>${esc(byId[i].name)}</span><small style="color:var(--muted);font-weight:600">${byId[i].price?money(byId[i].price.amt):'Price at launch'}</small></button>`).join('');
 $$('#recRow button').forEach(b=>b.onclick=()=>{const id=b.dataset.id;if(qtyOf(id)){setQty(id,0)}else if(setQty(id,1)){burst()}drawBox(id);drawXP()});
 $('#lineItems').innerHTML=ids.length?ids.map(i=>{const p=byId[i];return `<div class="li"><div class="th">${pack(p,false)}</div><div><b>${esc(p.name)}</b><small>${esc(p.brand)} · ${p.price?money(p.price.amt)+' list':'price at launch'}${p.example?' · example listing':''}</small></div><div class="ctl"><button data-d="-1" data-id="${i}" aria-label="One fewer ${esc(p.name)}">−</button><b style="min-width:18px;text-align:center">${B.items[i]}</b><button data-d="1" data-id="${i}" aria-label="One more ${esc(p.name)}">+</button><button class="rm" data-rm="${i}">Remove</button></div></div>`}).join(''):'<p style="color:var(--muted)">Your box is empty. Tap a recommendation, or ask Mama to fill it.</p>';
 $$('#lineItems [data-d]').forEach(b=>b.onclick=()=>{const id=b.dataset.id;if(setQty(id,qtyOf(id)+ +b.dataset.d)&&+b.dataset.d>0)burst();drawBox(+b.dataset.d>0?id:null);drawXP()});
 $$('#lineItems [data-rm]').forEach(b=>b.onclick=()=>{setQty(b.dataset.rm,0);drawBox();drawXP()});
 /* 2.5D stage: back row then front row */
 const it=$('#boxItems');const units=[];ids.forEach(i=>{for(let k=0;k<B.items[i];k++)units.push(i)});
 it.innerHTML='';units.slice(0,CAP).forEach((id,k)=>{const row=k<6?0:1,col=k%6;const d=document.createElement('div');d.className='itm';d.dataset.id=id;
  const sc=row?1:.86;d.style.width=(19*sc)+'%';d.style.left=(row?2:7)+col*(row?16.2:14.5)+'%';d.style.bottom=(row?2:20)+'%';d.style.zIndex=row?20+col:10+col;
  d.innerHTML=pack(byId[id],false);it.append(d);
  if(dropId===id&&k===units.lastIndexOf(id)&&!reduce){d.classList.add('drop');requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.remove('drop')))}});
 const n=boxCount();$('#capBar').style.width=Math.min(100,n/CAP*100)+'%';$('#capTxt').textContent=`${n} of ${CAP} spaces`;$('#capRoom').textContent=n>=CAP?'Full':CAP-n+' left';
 $('#stageCap').textContent=`${DEPTS[B.room].name} box · ${B.who.toLowerCase()}`;
 const priced=ids.filter(i=>byId[i].price),unp=ids.length-priced.length;const tot=priced.reduce((a,i)=>a+byId[i].price.amt*B.items[i],0);
 $('#sumCard').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap"><span>${n} ${n===1?'item':'items'} · ${B.freq.toLowerCase()}${B.gift?' · gift':''}</span><span class="tot">${priced.length?money(tot):'—'}</span></div><small>Estimate at each brand's own list price (checked Dec 14, 2026). ${unp?unp+(unp===1?' item has':' items have')+' no price yet. ':''}Mama Green pricing, shipping and tax are not set. Nothing can be purchased in this preview.</small>`;
 updateCount();
}
$('#saveBox').onclick=()=>{if(!boxCount()){$('#saveMsg').textContent='Add at least one item first.';return}S.saved={at:new Date().toLocaleString(),box:JSON.parse(JSON.stringify(S.box))};if(S.box.freq!=='Once')S.subs.main={freq:S.box.freq,items:S.box.items,room:S.box.room,paused:false};save();$('#saveMsg').innerHTML=`Saved on this device at ${S.saved.at}. ${S.box.freq!=='Once'?'Your '+S.box.freq.toLowerCase()+' rhythm now shows in <a href="#/myhome">My Home</a> as a demonstration. ':''}No account or payment is involved yet.`};

/* ---------- MY HOME ---------- */
let mhTab='report';
$$('#mhTabs button').forEach(b=>b.onclick=()=>{mhTab=b.dataset.t;$$('#mhTabs button').forEach(x=>x.classList.toggle('on',x===b));drawMyHome()});
const ROUTINES={kitchen:[['Sunday pot','Cook one big pot of greens and beans for the week.'],['Sink reset','Clear and wipe the sink before bed.'],['Label check','Read one label side by side with an alternative.']],body:[['Wind-down','Five quiet minutes with a caffeine-free tea.'],['Hand care','Wash, then moisturize, after the last dish.']],household:[['One surface a day','Kitchen tonight, bathroom tomorrow.'],['Cloth basket','A basket for used cloths instead of paper towels.']]};
function drawMyHome(){const el=$('#mhBody');
 if(mhTab==='report'){const R=S.report;if(!R){el.innerHTML=`<div class="report"><div class="wheel">${wheelSVG([3,3,3,3,3,3,3,3],{})}</div><div><div class="eyebrow" style="color:var(--lime)">Your Home Report</div><h2>Start with the <em>Wellness Check.</em></h2><p style="margin:12px 0 20px;opacity:.9">Eight areas, about three minutes. Your wheel, focus areas and box suggestions will appear here.</p><a class="btn btn-lime" href="#/assessment">Take the Wellness Check</a></div></div>`;return}
  el.innerHTML=`<div class="report"><div class="wheel">${wheelSVG(R.sc,{icons:true})}</div><div><div class="eyebrow" style="color:var(--lime)">Your Home Report</div><h2>Focus on <em>${R.top.map(i=>DIMS[i].s).join(' & ')}</em> this week.</h2><ul style="list-style:none;display:grid;gap:10px;margin:16px 0">${R.top.map(i=>`<li><b>${DIMS[i].n}:</b> ${DIMS[i].tip}</li>`).join('')}</ul><div class="next"><button class="btn btn-lime" id="mhBox">Build a box from my report</button><a class="btn btn-line" href="#/assessment" style="color:var(--cream)">Retake</a></div><p class="fine">Saved on this device only. For reflection, not a diagnosis.</p></div></div><h3 class="serif" style="font-size:28px;font-weight:400;margin:34px 0 14px">Suggested for your home</h3><div class="pgrid">${R.picks.map(i=>pcard(byId[i])).join('')}</div>`;
  bindAdd(el);$('#mhBox').onclick=()=>{R.picks.forEach(i=>{if(!qtyOf(i))setQty(i,1)});location.hash='#/box'}}
 if(mhTab==='routines'){el.innerHTML=`<div class="grid3">${Object.entries(ROUTINES).map(([k,rs])=>`<div class="panel">${icon(DEPTS[k].ico)}<h3>${DEPTS[k].name}</h3>${rs.map(([t,d],i)=>{const id=k+i;return `<label class="routine"><input type="checkbox" data-r="${id}" ${S.routines[id]?'checked':''}><span><b>${t}</b><small>${d}</small></span></label>`}).join('')}</div>`).join('')}</div><p class="fine" style="opacity:.8">Routines are suggestions organized by room. Tick what you did this week; it's saved on this device.</p>`;
  $$('[data-r]',el).forEach(c=>c.onchange=()=>{S.routines[c.dataset.r]=c.checked;save()});$$('.panel svg',el).forEach(s=>{s.style.width='54px';s.style.height='54px'})}
 if(mhTab==='subs'){const sb=S.subs.main;el.innerHTML=`<div class="grid2"><div class="panel"><h3>My delivery rhythm</h3><p class="demo-pill" style="margin:6px 0 12px;color:#8A4B12">Demonstration · no billing</p>${sb?`<div class="sub-row"><span><b>${DEPTS[sb.room].name} box</b><br><small>${Object.entries(sb.items).map(([i,q])=>byId[i]?byId[i].name+' × '+q:'').filter(Boolean).join(', ')}</small></span><span></span></div><div class="sub-row"><span>Frequency</span><select class="sel" id="subF">${FREQ.slice(1).map(f=>`<option ${f===sb.freq?'selected':''}>${f}</option>`).join('')}</select></div><div class="sub-row"><span>Status: <b>${sb.paused?'Paused':'Active (demo)'}</b></span><button class="btn btn-sm btn-line" id="subP">${sb.paused?'Resume':'Pause'}</button></div><div class="next"><a class="btn btn-sm btn-dark" href="#/box">Swap or replace items</a><button class="btn btn-sm btn-line" id="subX">End rhythm</button></div>`:`<p>No rhythm yet. In Build a Box, choose a delivery rhythm and tap <b>Save my box</b>.</p><div class="next"><a class="btn btn-dark" href="#/box">Build a box</a></div>`}</div><div class="panel"><h3>Eligible for a rhythm</h3>${PRODUCTS.filter(p=>p.sub).slice(0,8).map(p=>`<div class="sub-row"><a href="#/product/${p.id}" style="text-decoration:none"><b>${esc(p.name)}</b><br><small>${esc(p.brand)}</small></a><button class="btn btn-sm btn-line" data-add="${p.id}">${qtyOf(p.id)?'In your box ✓':'Add to my box'}</button></div>`).join('')}</div></div>`;
  bindAdd(el);if(sb){$('#subF').onchange=e=>{sb.freq=e.target.value;save()};$('#subP').onclick=()=>{sb.paused=!sb.paused;save();drawMyHome()};$('#subX').onclick=()=>{delete S.subs.main;save();drawMyHome()}}}
 if(mhTab==='learn'){el.innerHTML=`<div class="cards" style="margin-top:0">${NOTES.map(n=>`<div class="card"><div class="im"><img src="img/${n.img}" alt="" loading="lazy"></div><div class="lined"><small>${n.k} · ${n.tag}</small><h3>${esc(n.t)}</h3><p style="font-family:var(--hand);font-size:22px;line-height:1.3">${esc(n.body)}</p><button class="link" data-ask="${esc(n.t)}. Tell me more, Mama.">Ask Mama for more →</button></div></div>`).join('')}</div>`;bindAsk(el)}
}

/* ---------- STANDARD page ---------- */
$('#stdPath').innerHTML=[['Discover','Fella\'s research finds candidates and documents official sources.'],['Concept','The idea is written down. Nothing is for sale.'],['Under review','Body, home and earth questions are checked.'],['Conditional','Open questions must be answered before listing.'],['Approved','Founder signs off on the exact product.']].map(([b,p])=>`<div><b>${b}</b><p>${p}</p></div>`).join('');
$('#stdStatus').innerHTML=STD.map(([i,h,t])=>`<div class="panel">${icon(i)}<h3>${h}</h3><p>${t}</p></div>`).join('');$$('#stdStatus svg').forEach(s=>{s.style.width='64px';s.style.height='64px'});

/* ---------- GROW ---------- */
function drawGrow(arg){const W=$('#growWrap');
 if(arg==='factor-herbals'){drawFactor(W);return}
 const pct=c=>Math.round(c.raised/c.goal*100);
 if(arg==='founding'){W.innerHTML=`<div class="wrap" style="padding:40px 0 60px;max-width:860px"><a class="crumb link" href="#/grow">← Mama Green Grow</a><div class="pagehead" style="padding-top:20px"><div class="eyebrow">Founding list</div><h1>Every dollar is a <em>vote.</em></h1><p class="lede" style="margin-top:12px">Tell us what you want in your first Mama Green care package. Your picks show our founding brands what our community will support, before anything goes on sale. Founding members get first access when care packages open.</p></div>
  <form class="form panel" id="foundForm"><label>Your name<input name="name" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label><label>ZIP code<input name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="10"></label><label>What would you spend on your first care package?<select name="budget"><option value="">Choose one</option>${FOUND_BUDGETS.map(b=>`<option>${b}</option>`).join('')}</select></label>
  <div class="full"><span style="font-size:13px;font-weight:800">What should your care package hold? Pick all that you'd want.</span><div class="pick" style="margin-top:8px">${FOUND_PICKS.map(t=>`<label><input type="checkbox" name="pick" value="${t}">${t}</label>`).join('')}</div></div>
  <label class="full">A product or brand you'd vote for (optional)<textarea name="wish" rows="2" maxlength="500"></textarea></label>
  <input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
  <label class="full chk"><input type="checkbox" name="consent" value="yes" required><span>Yes, Mama Green Wellness may email me about the founding list and care packages. I can unsubscribe anytime.</span></label>
  <div class="full next"><button class="btn btn-dark">Join the founding list</button></div><p class="full fine">No payment is taken. Joining doesn't reserve a care package or set a price, and nothing here is an investment.</p></form><div class="formout" id="foundOut"></div></div>`;
  $('#foundForm').onsubmit=e=>{e.preventDefault();const f=e.target;previewForm(f,$('#foundOut'),'Founding list','<b>You\'re on the founding list.</b> We\'ll email you when care packages open, and your picks are counted.',{pick:new FormData(f).getAll('pick')})};return}
 if(arg==='apply'||arg==='support'){const sup=arg==='support';W.innerHTML=`<div class="wrap" style="padding:40px 0 60px;max-width:860px"><a class="crumb link" href="#/grow">← Mama Green Grow</a><div class="pagehead" style="padding-top:20px"><h1>${sup?'Support a <em>campaign.</em>':'Apply to <em>Grow.</em>'}</h1><p class="lede" style="margin-top:12px">${sup?'Register your interest and we\'ll tell you when founding campaigns open. No payment is taken, and nothing here is an investment.':'Tell us about your product. Three founding campaigns will be curated for the first season. Applying does not guarantee a campaign or a place in the marketplace.'}</p></div>
  <form class="form panel" id="growForm">${sup?`<label>Your name<input name="name" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label><label class="full">Which campaign interests you?<select name="c">${CAMPAIGNS.map(c=>`<option>${c.slot}: ${c.title}</option>`).join('')}<option>All of them</option></select></label>`:`<label>Your name<input name="name" required autocomplete="name"></label><label>Brand or product name<input name="brand" required></label><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Category<select name="cat"><option>Pantry & food</option><option>Body care</option><option>Household</option><option>Kitchen goods</option><option>Guides & education</option><option>Other</option></select></label><label>Stage<select name="stage"><option>Idea</option><option>Prototype</option><option>Selling locally</option><option>Selling online</option></select></label><label>Funding you're seeking (estimate)<input name="goal" inputmode="numeric" placeholder="e.g. 15000"></label><label class="full">What makes it pass the Mama Standard?<textarea name="why" rows="3"></textarea></label>`}<label class="full chk"><input type="checkbox" required><span>Mama Green Wellness may contact me about this. I understand this is not an offer, an investment or a guarantee of marketplace approval.</span></label><div class="full next"><button class="btn btn-dark">Review my ${sup?'interest':'application'}</button></div></form><div class="formout" id="growOut"></div></div>`;
  $('#growForm').onsubmit=e=>{e.preventDefault();previewForm(e.target,$('#growOut'),sup?'Grow interest':'Grow application')};return}
 const c=CAMPAIGNS.find(x=>x.id===arg);
 if(c){W.innerHTML=`<div class="wrap" style="padding:30px 0 60px"><a class="link" href="#/grow">← All founding campaigns</a><div class="pd" style="padding-top:20px"><div><div class="gal"><div class="main" style="aspect-ratio:4/3"><img class="on" src="img/${c.img}" alt=""></div></div><h2 class="serif" style="font-size:30px;font-weight:400;margin:26px 0 10px">The founder's story</h2><p>${c.story}</p><p class="note-box" style="margin-top:14px"><b>${c.founder}.</b> Founders and figures on this page are illustrative for the Expo.</p><h2 class="serif" style="font-size:30px;font-weight:400;margin:26px 0 10px">Founder updates</h2>${c.updates.map(u=>`<p style="border-left:3px solid var(--sprout);padding-left:12px;margin-bottom:10px">${u}</p>`).join('')}</div>
  <div><div class="eyebrow">${c.slot} · ${c.cat}</div><h1 style="font-family:var(--serif);font-weight:400;font-size:clamp(40px,5vw,72px);line-height:1;color:var(--forest);margin:10px 0">${c.title}</h1><span class="demo-pill" style="color:#8A4B12">Illustrative figures</span>
   <div class="prog"><i style="width:${pct(c)}%"></i></div><div class="pstats"><span><b>${money(c.raised)}</b>of ${money(c.goal)} goal</span><span><b>${c.backers}</b>supporters</span><span><b>${c.days}</b>days left</span></div>
   <h3 style="margin:26px 0 10px">Reward tiers</h3>${c.tiers.map(([a,t])=>`<div class="tier"><span>${t}</span><b>${a}</b></div>`).join('')}
   <h3 style="margin:26px 0 10px">Milestones</h3><ul class="ms">${c.ms.map(([t,s])=>`<li class="${s}"><i></i>${t}</li>`).join('')}</ul><p style="margin-top:10px;color:var(--muted)">Estimated fulfillment: ${c.eta}</p>
   <div class="next"><a class="btn btn-dark" href="#/grow/support">Register interest</a><button class="btn btn-line" data-ask="How does Mama Green Grow work?">Ask Mama</button></div><p class="fine" style="opacity:.8">No payments are taken. Pledging opens only after legal and payment review.</p></div></div></div>`;bindAsk(W);return}
 W.innerHTML=`<div class="grow-hero"><div class="wrap"><div class="eyebrow" style="color:var(--lime)">Mama Green Grow</div><h1>Good things grow <em>together.</em></h1><p class="lede" style="margin-top:18px">We help emerging wellness founders develop, fund and introduce quality products, starting with three curated founding campaigns. Products that pass the Mama Standard can earn a path onto our marketplace.</p><div class="next"><a class="btn btn-lime" href="#/grow/apply">Apply to Grow</a><a class="btn btn-line" href="#/grow/support" style="color:var(--cream)">Support a campaign</a></div></div></div>
  <section class="chap" style="padding-top:50px"><div class="wrap"><div class="panel found-card"><div><div class="eyebrow">Founding list · now open</div><h2 class="big">Vote for your first <em>care package.</em></h2><p style="margin-top:10px">Pick the products you want and join the founding list. Your votes show which brands our community is ready to back. No payment is taken.</p></div><a class="btn btn-dark" href="#/grow/founding">Join the founding list</a></div></div></section>
  <section class="chap" style="padding-top:60px"><div class="wrap"><div class="grow-feature">${growFeature()}</div>
  <div class="shelf-head" style="margin-top:60px"><h2 class="big">Two more founding <em>slots.</em></h2><span class="demo-pill" style="color:#8A4B12">Open for applications · examples below are illustrative</span></div>
  <div class="camps">${CAMPAIGNS.slice(1).map(c=>`<a class="camp" href="#/grow/${c.id}"><div class="im"><img src="img/${c.img}" alt="" loading="lazy"><span class="demo-pill">Illustrative</span></div><div class="tx"><div class="eyebrow">${c.slot}</div><h3>${c.title}</h3><p style="color:var(--muted);font-size:14px">${c.story}</p><div class="prog"><i style="width:${pct(c)}%"></i></div><div class="pstats"><span><b>${pct(c)}%</b>funded</span><span><b>${c.backers}</b>supporters</span><span><b>${c.days}</b>days left</span></div></div></a>`).join('')}</div>
  <h2 class="big" style="margin-top:80px">From idea to <em>shelf.</em></h2><div class="path">${[['Apply','Tell us about your product.'],['Curate','Three founding businesses per season.'],['Fund','Supporters back the first run.'],['Make','Milestones and updates in public.'],['Distribute','Products that pass the Mama Standard can join the marketplace.']].map(([b,p])=>`<div><b>${b}</b><p>${p}</p></div>`).join('')}</div>
  <p class="note-box" style="margin-top:30px">Mama Green Grow is in development. No pledges or payments are accepted, nothing here is an offer of securities, and marketplace distribution is never guaranteed.</p></div></section>`;
}

/* ---------- PARTNER ---------- */
$('#pTypes').innerHTML=[['pantry','Brands, makers & manufacturers','Wellness product brands, private-label suppliers, packaging and manufacturing partners.'],['partner','Distribution & services','Distribution partners and wellness service providers who share the Mama Standard.'],['grow','Community & education','Schools, community organizations and emerging entrepreneurs.']].map(([i,h,t])=>`<div class="panel">${icon(i)}<h3>${h}</h3><p>${t}</p></div>`).join('');$$('#pTypes svg').forEach(s=>{s.style.width='60px';s.style.height='60px'});
$('#pPick').innerHTML=PARTNER_TYPES.map(t=>`<label><input type="checkbox" name="type" value="${t}">${t}</label>`).join('');
const SITE_API=!window.claude&&/^https?:$/.test(location.protocol)&&!/claudeusercontent|claude\.ai/.test(location.host);
/* first-touch attribution for segmentation: ?src= ?event= ?ref= utm_* */
const SEG=(()=>{let s={};try{s=JSON.parse(localStorage.getItem('mgw.seg')||'{}')}catch(e){}
 const q=new URLSearchParams(location.search),pick=k=>(q.get(k)||'').slice(0,80);
 const now={source:pick('src')||pick('source')||pick('utm_source'),event:pick('event'),referred_by:pick('ref'),utm_source:pick('utm_source'),utm_medium:pick('utm_medium'),utm_campaign:pick('utm_campaign')};
 if(!s.first_visit){s={...now,landing:location.pathname+location.hash,referrer:(document.referrer||'').slice(0,200),first_visit:new Date().toISOString()};if(!s.source)s.source=s.referrer?new URL(s.referrer).hostname.replace(/^www\./,''):'direct'}
 else{for(const k in now)if(now[k]&&!s[k])s[k]=now[k];if(now.event)s.last_event=now.event;if(now.utm_campaign)s.last_campaign=now.utm_campaign}
 s.timezone=Intl.DateTimeFormat().resolvedOptions().timeZone||'';try{localStorage.setItem('mgw.seg',JSON.stringify(s))}catch(e){}
 return ()=>({...s,zip:(typeof AS!=='undefined'&&AS.prof&&AS.prof.zip)||s.zip||'',city:(typeof AS!=='undefined'&&AS.prof&&AS.prof.city)||''})})();
async function sendForm(kind,data){data=Object.assign({},data);if(!data.segment)data.segment=SEG();const r=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,data,page:location.hash||'#/'})});if(!r.ok)throw new Error('send failed '+r.status);return r.json()}
async function previewForm(f,out,kind,okMsg,extra){if(SITE_API){const btn=f.querySelector('button:not([type=button])');if(btn)btn.disabled=true;out.innerHTML='<p class="msg">Sending…</p>';
  try{await sendForm(kind,Object.assign(Object.fromEntries(new FormData(f)),extra||{}));track('form_submit',{kind});out.innerHTML=`<div class="note-box">${okMsg||'<b>Thank you, we got it.</b> A real person from the Mama Green team will follow up soon.'}</div>`;f.reset()}
  catch(e){out.innerHTML=`<div class="note-box"><b>That didn't go through.</b> Please try again in a moment, or use our <a href="${LIVE.partner}" target="_blank" rel="noopener">backup form ↗</a>.</div>`}
  finally{if(btn)btn.disabled=false}return}
 previewFormOld(f,out,kind)}
function previewFormOld(f,out,kind){const fd=new FormData(f);const lines=[...fd.entries()].filter(([k,v])=>v&&k!=='ok').map(([k,v])=>`${k}: ${v}`);const txt=kind+'\n'+lines.join('\n');
 out.innerHTML=`<div class="note-box"><b>Not sent.</b> This Expo preview isn't connected to our inbox yet, so your ${kind.toLowerCase()} was not submitted. To reach the team today, copy your answers and use our <a href="${LIVE.partner}" target="_blank" rel="noopener">live partner form ↗</a>, or hand them to Pharao at the booth.<div class="next" style="margin-top:12px"><button class="btn btn-sm btn-dark" id="cpy">Copy my answers</button><a class="btn btn-sm btn-line" href="${LIVE.partner}" target="_blank" rel="noopener">Open live form ↗</a></div></div>`;
 $('#cpy',out).onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Copied'),()=>toast('Copy not available here'))}}
$('#partnerForm').onsubmit=e=>{e.preventDefault();previewForm(e.target,$('#partnerOut'),'Partner inquiry')};

/* ---------- PROVIDERS ---------- */
function provCard(p){return `<a href="#/provider/${p.id}" class="rv"><img src="img/${p.img}" alt="" loading="lazy"><div class="tx"><div class="eyebrow">${esc(p.type)}</div><h3 class="serif" style="font-size:26px;font-weight:500;margin:6px 0">${esc(p.name)}</h3><p style="color:var(--muted);font-size:14px">${esc(p.lead)}</p></div></a>`}
function slotCard(t,s){return `<div class="slotp rv"><div>${icon('partner')}<h3 class="serif" style="font-size:22px;margin:8px 0">${t}</h3><p>${s}</p><p style="margin-top:12px"><a class="link" href="#/partner">Join as a provider →</a></p></div></div>`}
$('#provDir').innerHTML=PROVIDERS.map(provCard).join('')+slotCard('Wellness coach','Your practice here')+slotCard('Cooking class','Your class here')+slotCard('Community garden','Your program here')+slotCard('Fitness & movement','Your studio here');
function drawProvider(id){const p=PROVIDERS.find(x=>x.id===id)||PROVIDERS[0];
 $('#provWrap').innerHTML=`<div class="prov-hero"><img src="img/${p.hero}" alt=""><div class="wrap"><div class="eyebrow" style="color:var(--lime)">Provider profile · ${esc(p.city)}</div><h1>${esc(p.name)}</h1><p style="max-width:620px;font-size:19px;margin-top:10px">${esc(p.lead)}</p><div class="next"><a class="btn btn-lime" href="#/partner">Book or inquire</a><button class="btn btn-line" style="color:#fff" data-ask="Tell me about Mama Green Kitchen's juice resets and meal prep.">Ask Mama</button></div></div></div>
 <section class="chap" style="padding-top:60px"><div class="wrap"><h2 class="big">Services</h2><div class="svc" style="margin-top:30px">${p.services.map(s=>`<div class="panel">${icon(s.ico)}<h3>${s.n}</h3><p>${s.d}</p></div>`).join('')}</div>
 <div class="ed" style="margin-top:60px;min-height:0"><div class="ph"><img src="img/chef.jpg" alt="${esc(p.founder)}" loading="lazy"></div><div class="tx" style="background:var(--paper)"><div class="eyebrow">The founder</div><h2 class="big" style="font-size:clamp(34px,4vw,56px)">${esc(p.founder)}</h2><blockquote>“${esc(p.quote)}”<cite>${esc(p.founder)}</cite></blockquote><a class="link" href="#/story" style="margin-top:20px;align-self:flex-start">Read her story →</a></div></div>
 <div class="grid2" style="margin-top:40px"><div class="panel"><h3>The juices</h3>${p.juices.map(j=>`<p style="margin-top:10px"><b>${j.n}.</b> ${esc(j.d)}</p>`).join('')}<p class="fine">Flavors and ingredients as described by the founder. Full labels will be posted with each product.</p></div><div class="panel"><h3>Where to find them</h3><p>${esc(p.where)}</p><p style="margin-top:12px">${esc(p.contact)}</p></div></div>
 <p class="note-box" style="margin-top:24px"><b>Provider template.</b> Every provider profile on Mama Green Wellness uses this same layout: services, founder story, products and where to find them.</p></div></section>`;bindAsk($('#provWrap'))}

/*ASSESS*/

/* ---------- Router ---------- */
const TITLES={refer:'Top Referrers · Share and Earn',feed:'Community',me:'My Profile',eats:'Mama Green Eats: Restaurant Deals in Atlanta',services:'Meal Prep & Private Catering',said:'Mama Said',gogreen:'Go Green',contact:'Contact',policies:'Policies',home:'Mama Green Wellness | Love Is a Daily Necessity',shop:'Marketplace',product:'Product',guided:'Guided Shopping',voice:'Mama\'s Voice',full:'Full Home Tour',box:'Build a Box',myhome:'My Home',assessment:'Wellness Check',standard:'Mama Green Approved',grow:'Mama Green Grow',partner:'Partner With Mama',providers:'Providers',provider:'Provider',story:'Our Story',consult:'Request a Consultation'};
function route(){
 let h=location.hash||'#/';if(h==='#ask')return;if(h==='#main'){return}
 const [,v,arg]=h.split('/');let view=v||'home';if(view==='approved')view='standard';
 if(view==='present'){presStart();view='home'}else if($('#pres').classList.contains('on'))presExit(true);
 if(view==='intro')view='home';
 const cur=TITLES[view]?view:'home';
 $$('.view').forEach(s=>s.classList.toggle('on',s.dataset.view===cur));
 if(cur==='shop')drawShop(DEPTS[arg]?arg:null);
 if(cur==='product')drawProduct(arg);
 if(cur==='guided')drawGuided();
 if(cur==='voice')drawVoice(false);
 if(cur==='assessment')drawAS();
 if(cur==='box'){if(DEPTS[arg]&&arg!=='guides')S.box.room=arg;drawBox()}
 if(cur==='myhome')drawMyHome();
 if(cur==='grow')drawGrow(arg);
 if(cur==='provider')drawProvider(arg);
 if(cur==='eats')drawEats(arg);
 if(cur==='feed'||cur==='me'||cur==='refer')drawSocial(cur,arg);
 {const b=document.getElementById('bnMe');if(b)b.innerHTML=typeof avatar==='function'&&isMember()?avatar():icon('myhome')}
 if(cur==='home')drawHomeRow();
 if(cur==='product')track('product_view',{id:arg});if(cur==='grow'&&arg==='factor-herbals')track('campaign_visit',{campaign:'factor-herbals'});
 drawXP();
 $$('.rail a,.strip a,.bnav a').forEach(a=>{const r=a.dataset.route;a.classList.toggle('on',r===h||(r!=='#/'&&r!=='#ask'&&h.startsWith(r)))});
 document.title=cur==='home'?TITLES.home:(cur==='grow'&&arg==='factor-herbals')?'Factor Herbals Coming Soon | Mama Green Grow':(cur==='product'&&byId[arg]?byId[arg].name:TITLES[cur])+' | Mama Green Wellness';
 setMeta(cur==='grow'&&arg==='factor-herbals'?'Discover Factor Herbals, an emerging transformative lifestyle wellness brand. Follow its development through Mama Green Grow and register for exclusive launch updates.':META_DEFAULT);
 if(!presOn)scrollTo({top:0,behavior:'instant'});
 requestAnimationFrame(observe);
}
addEventListener('hashchange',route);

/* ---------- Motion ---------- */
let io;
function observe(){if(!io)io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});
 $$('.view.on .rv:not(.in),.view.on .clip:not(.in),.view.on .wt:not(.in)').forEach(el=>io.observe(el))}
let ticking=false;
function par(){ticking=false;const y=scrollY;$('#hdr').classList.toggle('shadow',y>10);if(reduce)return;
 $$('.view.on [data-par]').forEach(el=>{const r=el.getBoundingClientRect(),k=+el.dataset.par;const c=r.top+r.height/2-innerHeight/2;el.style.transform=`translateY(${(-c*k).toFixed(1)}px) scale(${el.tagName==='IMG'?1.12:1.06})`})}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(par)}},{passive:true});
function railTop(){const r=$('#hdr').getBoundingClientRect();document.documentElement.style.setProperty('--railtop',Math.max(0,r.bottom)+'px');const hh=$('.view.on .hero');document.body.classList.toggle('athero',!!(hh&&hh.getBoundingClientRect().bottom>innerHeight*.55))}
addEventListener('scroll',railTop,{passive:true});addEventListener('resize',railTop);addEventListener('hashchange',()=>setTimeout(railTop,60));
function setHdr(){document.documentElement.style.setProperty('--hdr',$('#hdr').offsetHeight+'px')}addEventListener('resize',setHdr);
$$('.roomrow').forEach(r=>{let d=false,sx,sl;r.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=true;sx=e.clientX;sl=r.scrollLeft;r.style.scrollSnapType='none'});addEventListener('pointerup',()=>{d=false;r.style.scrollSnapType=''});r.addEventListener('pointermove',e=>{if(d)r.scrollLeft=sl-(e.clientX-sx)})});

/*ASK*/
/*PRES*/
/*EATS*/
/*SOCIAL*/

/* ---------- Init ---------- */
$('#decoA').innerHTML=icon('kitchen').replace(/^<svg[^>]*>|<\/svg>$/g,'');$('#decoA').setAttribute('fill','none');$('#decoA').setAttribute('stroke','#14261F');$('#decoA').setAttribute('stroke-width','2');
$('#decoB').innerHTML=icon('drinks').replace(/^<svg[^>]*>|<\/svg>$/g,'');$('#decoB').setAttribute('fill','none');$('#decoB').setAttribute('stroke','#14261F');$('#decoB').setAttribute('stroke-width','2');
updateCount();setHdr();route();par();railTop();

/* live campaign tracker */
(function(){const btn=document.getElementById('trk'),panel=document.getElementById('trkPanel');if(!btn)return;
const all=k=>[...document.querySelectorAll('[data-trk="'+k+'"]')];let shown={checks:null},S=null;
const fmt$=c=>'$'+Math.round(c/100).toLocaleString('en-US');
const count=(el,to)=>{const from=+(el.dataset.v||0);el.dataset.v=to;if(matchMedia('(prefers-reduced-motion: reduce)').matches||from===to){el.textContent=to.toLocaleString('en-US');return}const t0=performance.now(),d=1200;const step=t=>{const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent=Math.round(from+(to-from)*e).toLocaleString('en-US');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const draw=s=>{S=s;const prev=shown.checks;all('checks').forEach(el=>count(el,s.wellness_checks));all('today').forEach(el=>count(el,s.checks_today));all('backers').forEach(el=>count(el,s.backers));
 all('raised2').forEach(el=>el.textContent=fmt$(s.raised_cents));
 all('raised').forEach(el=>el.textContent=s.raised_cents>0?fmt$(s.raised_cents):'Crowdfunding');all('raisedLbl').forEach(el=>el.textContent=s.raised_cents>0?'raised':'opens soon');
 const arc=document.getElementById('trkArc');if(arc){const lap=Math.max(100,Math.pow(10,Math.ceil(Math.log10(Math.max(1,s.wellness_checks+1)))));arc.style.strokeDashoffset=314-314*Math.min(1,s.wellness_checks/lap)}
 all('asof').forEach(el=>el.textContent=s.as_of?'Last update '+new Date(s.as_of).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+'.':'');
 if(prev!==null&&s.wellness_checks>prev){const n=s.wellness_checks-prev;btn.querySelectorAll('[data-trk="checks"]').forEach(el=>{el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')});const pop=document.getElementById('trkPop');if(pop){pop.innerHTML='+'+n+'<span class="trk-l"> just now</span>';pop.classList.add('on');setTimeout(()=>pop.classList.remove('on'),4000)}}
 window.__trkGoals&&window.__trkGoals(s);shown.checks=s.wellness_checks};
const load=()=>{if(typeof SITE_API!=='undefined'&&!SITE_API)return;fetch('/api/stats',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(s=>{if(s&&!s.error)draw(s)}).catch(()=>{})};
load();setInterval(()=>{if(!document.hidden)load()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
window.__trkDraw=draw;window.__trkBumpLocal=()=>{if(S)draw({...S,wellness_checks:S.wellness_checks+1,checks_today:S.checks_today+1})};
const toggle=open=>{if(open){const u=btn.closest('.util');panel.style.top=Math.max(0,u?u.getBoundingClientRect().bottom:0)+'px'}panel.hidden=!open;btn.setAttribute('aria-expanded',open);if(open&&S)draw(S);if(open)track&&track('tracker_open')};
btn.addEventListener('click',()=>toggle(panel.hidden));document.getElementById('trkX').addEventListener('click',()=>toggle(false));
if(matchMedia('(hover:hover) and (pointer:fine)').matches){let t=null;const stay=()=>{clearTimeout(t)},leave=()=>{clearTimeout(t);t=setTimeout(()=>toggle(false),280)};
 btn.addEventListener('mouseenter',()=>{stay();t=setTimeout(()=>{if(panel.hidden)toggle(true)},120)});btn.addEventListener('mouseleave',leave);panel.addEventListener('mouseenter',stay);panel.addEventListener('mouseleave',leave)}})();
/* hero slides */
(function(){const s=[...document.querySelectorAll('.hero-slides .hs')];if(s.length<2)return;const cap=document.querySelector('.hs-cap span'),dots=[...document.querySelectorAll('.hs-dots em')];let i=0;
const go=n=>{s[i].classList.remove('on');dots[i]&&dots[i].classList.remove('on');i=n%s.length;s[i].classList.add('on');dots[i]&&dots[i].classList.add('on');if(cap)cap.textContent=s[i].dataset.cap;const q=document.querySelector('.hs-q');if(q){q.classList.add('out');setTimeout(()=>{q.innerHTML=`<b>${s[i].dataset.cap}.</b> <span>${s[i].dataset.q}</span>`;q.classList.remove('out')},450)}};
window.__heroGo=go;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;setInterval(()=>{if(!document.hidden)go(i+1)},5000)})();

(function(){const G={checks:[[1000,'1,000','Village launch goal'],[10000000,'10 million','Americans checked in']],money:[[150000,'$150K','This season'],[100000000,'$100M','A Healthier Nation']]};
const fmt=n=>n.toLocaleString('en-US');
function goals(s){if(!s)return;const v={checks:s.wellness_checks||0,money:Math.round((s.raised_cents||0)/100)};
 document.querySelectorAll('[data-goal]').forEach(el=>{const k=el.dataset.goal,ms=G[k],val=v[k];const nx=ms.find(m=>val<m[0])||ms[ms.length-1];
  el.querySelector('[data-gn]').textContent=(k==='money'?'$'+fmt(val)+' of $'+fmt(nx[0]):fmt(val)+' of '+fmt(nx[0]));
  el.querySelector('[data-gb]').style.width=Math.min(100,100*val/nx[0])+'%';
  el.querySelector('[data-gm]').innerHTML=ms.map(m=>`<li class="${val>=m[0]?'done':m===nx?'nx':''}"><b>${m[1]}</b>${m[2]}</li>`).join('')})}
window.__trkGoals=goals;goals({wellness_checks:0,raised_cents:0})})();
