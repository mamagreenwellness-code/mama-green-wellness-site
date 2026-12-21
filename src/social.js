/* ===== Mama Green community: welcome, member profile, feed, Me (12-19) =====
   Profiles live on this device (localStorage) and a copy goes to the CRM as 'Member profile'.
   Cross-device sign-in (Google) switches on when AUTH_GOOGLE is set. Nothing is forced: "Just browse" always works. */
const AUTH_GOOGLE=true;
const SB_URL='https://gxtsyuhsptuetlknwgxg.supabase.co',SB_KEY='sb_publishable_GKVEzTHbJ4M7cuiECWktJw_eWa9l-oo';
let _sb=null;const getSB=()=>_sb||(_sb=new Promise((ok,no)=>{if(window.supabase)return ok(window.supabase);const t=document.createElement('script');t.src='vendor/supabase-2.120.1.js';t.onload=()=>ok(window.supabase);t.onerror=no;document.head.appendChild(t)}).then(m=>m.createClient(SB_URL,SB_KEY,{auth:{flowType:'pkce',persistSession:true,detectSessionInUrl:true}})));
const GBTN=(id,label='Continue with Google')=>`<button type="button" class="mg-btn mg-google" data-google id="${id}"><svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>${label}</button>`;
async function googleSignIn(){track('google_signin');try{const sb=await getSB();await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/'}})}catch(e){toast('Google sign-in is not available right now. You can still create a profile on this device.')}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-google]');if(b){e.preventDefault();b.disabled=true;setTimeout(()=>b.disabled=false,6000);googleSignIn()}});
function fromGoogle(u){if(!u)return;const m=u.user_metadata||{};const first=(m.given_name||m.full_name||m.name||'').split(' ')[0];const fresh=!ME.google;
 Object.assign(ME,{name:ME.name||first,email:u.email||ME.email,photo:ME.photo||m.avatar_url||m.picture||'',google:true,uid:u.id,joined:ME.joined||new Date().toISOString(),last:ME.last||new Date().toISOString().slice(0,10),streak:ME.streak||1});meSave();
 try{localStorage.setItem('mgw.welcomed','1')}catch(e){}
 if(fresh&&SITE_API&&ME.email)sendForm('Member profile',{first_name:ME.name,email:ME.email,city:ME.city,zip:ME.zip,grow:ME.grow,source:'google',profile:{city:ME.city,zip:ME.zip,grow:ME.grow,google:true},consents:{email:{granted:!!ME.news,at:ME.news?new Date().toISOString():null}}}).catch(()=>{});
 return fresh}
(function(){const q=new URLSearchParams(location.search);if(!q.get('code')&&!q.get('error'))return;
 getSB().then(async sb=>{let {data}=await sb.auth.getSession();if(!data.session){await new Promise(r=>setTimeout(r,800));data=(await sb.auth.getSession()).data}
  const fresh=fromGoogle(data.session&&data.session.user);history.replaceState(null,'',location.pathname+(ME.city?'#/feed':'#/me/setup'));if(typeof route==='function')route();
  document.getElementById('mgWel')&&document.getElementById('mgWel').remove()}).catch(()=>{history.replaceState(null,'',location.pathname+location.hash)})})();
const PKEY='mgw.member.v1';
const ME=(()=>{try{return JSON.parse(localStorage.getItem(PKEY)||'null')}catch(e){return null}})()||{};
function meSave(){try{localStorage.setItem(PKEY,JSON.stringify(ME))}catch(e){}}
const isMember=()=>!!ME.name;
const GROW=()=>DIMS.map(d=>({k:d.k,s:d.s}));
/* daily streak: counts consecutive days with a visit */
(function(){const t=new Date().toISOString().slice(0,10);if(!isMember()||ME.last===t)return;const y=new Date(Date.now()-864e5).toISOString().slice(0,10);ME.streak=ME.last===y?(ME.streak||1)+1:1;ME.last=t;meSave()})();
const initials=n=>esc((n||'?').trim().charAt(0).toUpperCase());
const avatar=(cls='')=>ME.photo?`<img class="mg-av ${cls}" src="${ME.photo}" alt="">`:`<span class="mg-av ${cls}">${initials(ME.name)}</span>`;

/* ---------- Welcome sheet (first visit, never forced) ---------- */
function welcomeHTML(){return `<div class="mg-wel" id="mgWel" role="dialog" aria-modal="true" aria-labelledby="mgWelH"><div class="mg-wel-card">
 <img src="img/orchard.svg" alt="Mama Green Wellness" class="mg-wel-logo">
 <p class="mg-eye">Welcome to the family</p>
 <h2 id="mgWelH">Love is a <em>daily necessity.</em></h2>
 <p class="mg-wel-sub">Check in on the whole you, shop Mama Green Approved goods, and grow with a community that cares.</p>
 ${AUTH_GOOGLE?GBTN('mgGoogle'):''}
 <a class="mg-btn mg-primary" href="#/me/setup" id="mgJoin">Create my free profile</a>
 <button class="mg-link" id="mgBrowse">Just browse the shop</button>
 <p class="mg-fine">Free. No password. Continue with Google to sign in fast next time. See our <a href="#/policies">Policies</a>.</p>
</div></div>`}
function showWelcome(){if(document.getElementById('mgWel'))return;document.body.insertAdjacentHTML('beforeend',welcomeHTML());const w=$('#mgWel');requestAnimationFrame(()=>w.classList.add('on'));
 const close=()=>{w.classList.remove('on');setTimeout(()=>w.remove(),300);try{localStorage.setItem('mgw.welcomed','1')}catch(e){}};
 $('#mgBrowse').onclick=()=>{close();track('welcome_browse')};$('#mgJoin').onclick=()=>{close();track('welcome_join')};w.addEventListener('click',e=>{if(e.target===w)close()});
 addEventListener('keydown',function k(e){if(e.key==='Escape'){close();removeEventListener('keydown',k)}})}
(function(){let seen=false;try{seen=localStorage.getItem('mgw.welcomed')==='1'}catch(e){}
 if(seen||isMember()||/assessment|me\/setup|policies/.test(location.hash))return;setTimeout(()=>{if(!/assessment|me\/setup/.test(location.hash))showWelcome()},4200)})();

/* ---------- Profile setup ---------- */
function drawSetup(W){const sel=new Set(ME.grow||[]);
 W.innerHTML=`<div class="wrap mg-setup"><div class="mg-steps"><i class="on"></i><i class="on"></i><i></i></div>
 <p class="mg-eye">Step 2 of 3 · Your profile</p><h1>Let Mama <em>get to know you.</em></h1>${AUTH_GOOGLE&&!ME.google?`<div class="mg-gwrap">${GBTN('mgGoogleSetup','Fill this in with Google')}<span>or fill it in yourself</span></div>`:''}
 <form id="mgForm" class="mg-form">
  <label class="mg-photo"><input type="file" accept="image/*" id="mgPhoto" hidden><span id="mgPhotoPrev">${ME.photo?`<img src="${ME.photo}" alt="">`:'+'}</span><span><b>Add a profile photo</b><small>Stays on this device.</small></span></label>
  <label>First name<input name="name" required autocomplete="given-name" value="${esc(ME.name||'')}"></label>
  <div class="mg-two"><label>City<input name="city" autocomplete="address-level2" value="${esc(ME.city||'')}" placeholder="Atlanta"></label><label>ZIP<input name="zip" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" autocomplete="postal-code" value="${esc(ME.zip||'')}"></label></div>
  <label>Email (optional, to save your profile with our team)<input name="email" type="email" autocomplete="email" value="${esc(ME.email||'')}"></label>
  <label class="mg-chk"><input type="checkbox" name="news" ${ME.news===false?'':'checked'}><span>Email me Mama Green news, VIP launch access and my weekly small step.</span></label>
  <p class="mg-q">What do you want to grow this season?</p>
  <div class="mg-chips">${GROW().map(g=>`<button type="button" data-k="${g.k}" class="${sel.has(g.k)?'on':''}">${icon(g.k)}${esc(g.s)}</button>`).join('')}</div>
  <button class="btn btn-lime btn-big mg-wide">Save and take my Wellness Check →</button>
  <a class="mg-link" href="#/feed" id="mgSkip">Skip for now</a>
 </form></div>`;
 $$('.mg-chips button',W).forEach(b=>b.onclick=()=>{const k=b.dataset.k;sel.has(k)?sel.delete(k):sel.add(k);b.classList.toggle('on')});
 $('#mgPhoto').onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const c=document.createElement('canvas'),s=240,r=Math.max(s/img.width,s/img.height);c.width=c.height=s;c.getContext('2d').drawImage(img,(s-img.width*r)/2,(s-img.height*r)/2,img.width*r,img.height*r);ME.photo=c.toDataURL('image/jpeg',.82);$('#mgPhotoPrev').innerHTML=`<img src="${ME.photo}" alt="">`;URL.revokeObjectURL(u)};img.src=u};
 const keep=()=>{const fd=new FormData($('#mgForm'));Object.assign(ME,{name:String(fd.get('name')||'').trim(),city:String(fd.get('city')||'').trim(),zip:String(fd.get('zip')||'').trim(),email:String(fd.get('email')||'').trim(),news:!!fd.get('news'),grow:[...sel]});if(!ME.joined)ME.joined=new Date().toISOString();ME.last=new Date().toISOString().slice(0,10);ME.streak=ME.streak||1;meSave()};
 $('#mgSkip').onclick=()=>{if($('#mgForm [name=name]').value.trim())keep()};
 $('#mgForm').onsubmit=e=>{e.preventDefault();keep();track('profile_saved');
  if(SITE_API&&ME.email){const at=new Date().toISOString();sendForm('Member profile',{first_name:ME.name,email:ME.email,city:ME.city,zip:ME.zip,grow:ME.grow,profile:{city:ME.city,zip:ME.zip,grow:ME.grow},consents:{email:{granted:ME.news,at:ME.news?at:null}}}).catch(()=>{})}
  location.hash='#/assessment'}}

/* ---------- Feed ---------- */
const STORIES=[['Check in','#/assessment',null,'plus'],['Mama','#/story','img/orchard-mark.svg'],['Kitchen','#/services','img/seasonings-labeled.jpg'],['Recipes','#/said','img/citrus-salad.jpg'],['Factor','#/grow/factor-herbals','img/fh-mark.png'],['Eats','#/eats','img/plates.jpg'],['Go Green','#/gogreen','img/sunday-greens.jpg']];
function feedPosts(){const P=[];
 SAID.forEach((s,i)=>P.push({id:'said-'+i,who:'Mama Green Kitchen',sub:'Mama Said · '+s.cat,img:'img/'+s.img,title:s.t,body:s.b,ask:s.ask,link:'#/said'}));
 const feat=['taco-bout-flava','reset-1','tote-1','tote-2'].filter(id=>byId[id]);
 feat.forEach((id,i)=>{const p=byId[id];P.splice(1+i*2,0,{id:'p-'+id,who:'Mama Green Wellness',sub:'Coming to the shop',img:p.img?('img/'+p.img):null,title:p.name,body:p.tagline||p.short||p.blurb||'',shop:id})});
 return P}
function weakest(){const R=S.report;if(!R||!R.sc)return null;let i=0;R.sc.forEach((v,j)=>{if(v<R.sc[i])i=j});return DIMS[i]}
function drawFeed(W){const liked=new Set(ME.liked||[]),saved=new Set(ME.saved||[]);const w=weakest();
 const step=w?`<b>Today's small step for ${esc(w.s)}:</b> ${esc(w.tip)}`:'<b>Start your streak:</b> take the free Wellness Check and get one small step a day.';
 W.innerHTML=`<div class="wrap mg-feed">
 <div class="mg-feed-top"><div>${isMember()?`<p class="mg-eye">Welcome back</p><h1>Hey ${esc(ME.name)}, <em>how's the whole you?</em></h1>`:`<p class="mg-eye">The Mama Green community</p><h1>Good things <em>grow together.</em></h1>`}</div></div>
 <div class="mg-stories">${STORIES.map(([l,h,img,k])=>`<a href="${h}" class="mg-story">${k==='plus'?`<span class="mg-ring add">+</span>`:`<span class="mg-ring"><img src="${img}" alt=""></span>`}<span>${l}</span></a>`).join('')}</div>
 <a class="mg-daily" href="${w?'#/myhome':'#/assessment'}"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="#ffffff22" stroke-width="5"/><circle cx="20" cy="20" r="17" fill="none" stroke="#E0F391" stroke-width="5" stroke-dasharray="${Math.min(7,ME.streak||0)/7*107} 107" transform="rotate(-90 20 20)" stroke-linecap="round"/><text x="20" y="24" text-anchor="middle" font-size="9" font-weight="800" fill="#E0F391">Day ${ME.streak||0}</text></svg><span>${step}</span></a>
 <div class="mg-posts">${feedPosts().map(p=>`<article class="mg-post" data-id="${p.id}">
  <header><img src="img/orchard-mark.svg" alt=""><div><b>${esc(p.who)}</b> <span class="mg-ok">✔</span><small>${esc(p.sub)}</small></div></header>
  ${p.img?`<div class="mg-media"><img src="${p.img}" alt="" loading="lazy">${p.shop?`<a class="mg-shoptag" href="#/product/${p.shop}">🛍 Shop this post</a>`:''}</div>`:''}
  <div class="mg-acts"><button class="mg-like ${liked.has(p.id)?'on':''}" aria-label="Love">♥</button>${p.ask?`<button data-ask="${esc(p.ask)}" aria-label="Ask Mama">💬</button>`:''}<button class="mg-share" aria-label="Share">↗</button><button class="mg-save ${saved.has(p.id)?'on':''}" aria-label="Save">🔖</button></div>
  <p><b>${esc(p.title)}.</b> ${esc(p.body)}</p>${p.link?`<a class="mg-more" href="${p.link}">Read on Mama Said →</a>`:''}
 </article>`).join('')}</div>
 ${isMember()?'':`<div class="mg-join"><p>Make it yours: save favorites, keep your streak and get a feed picked for your Wellness Check.</p><a class="btn btn-lime" href="#/me/setup">Create my free profile</a></div>`}
 </div>`;
 bindAsk&&bindAsk(W);
 $$('.mg-post',W).forEach(a=>{const id=a.dataset.id;
  $('.mg-like',a).onclick=e=>{const b=e.currentTarget;liked.has(id)?liked.delete(id):liked.add(id);b.classList.toggle('on');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');ME.liked=[...liked];meSave();track('post_love')};
  $('.mg-save',a).onclick=e=>{saved.has(id)?saved.delete(id):saved.add(id);e.currentTarget.classList.toggle('on');ME.saved=[...saved];meSave()};
  $('.mg-share',a).onclick=()=>{const url=refURL('#/feed');if(navigator.share)navigator.share({title:'Mama Green Wellness',url}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(url);a.querySelector('.mg-share').textContent='✓'}track('post_share')}})}

/* ---------- Me ---------- */
let meTab='saved';
function drawMe(W){if(!isMember()){W.innerHTML=`<div class="wrap mg-me-empty"><img src="img/orchard.svg" alt=""><h1>Your Mama Green <em>profile.</em></h1><p>Keep your wellness wheel, streak, saved posts and favorite places in one place. Free, no password.</p>${AUTH_GOOGLE?GBTN('mgGoogleMe'):''}<a class="btn btn-lime btn-big" href="#/me/setup">Create my free profile</a><a class="mg-link" href="#/assessment">or take the Wellness Check first</a></div>`;return}
 const R=S.report,g=(ME.grow||[]).map(k=>(DIMS.find(d=>d.k===k)||{}).s).filter(Boolean),saved=feedPosts().filter(p=>(ME.saved||[]).includes(p.id));
 const since=ME.joined?new Date(ME.joined).toLocaleDateString([], {month:'long',year:'numeric'}):'';
 W.innerHTML=`<div class="mg-cover"></div><div class="wrap mg-me">
 <div class="mg-me-head">${avatar('big')}<div class="mg-me-btns"><a class="mg-pill" href="#/me/setup">Edit profile</a><button class="mg-pill lime" id="mgShareMe">Share</button></div></div>
 <h1>${esc(ME.name)}</h1><p class="mg-me-sub">${esc([ME.city,g.length?'Growing: '+g.join(', '):''].filter(Boolean).join(' · '))}</p>
 <div class="mg-badges"><span>🌱 Seedling member${since?' since '+since:''}</span><span>🔥 ${ME.streak||1}-day streak</span>${R?'<span>✅ Wellness Check done</span>':''}</div>
 <a class="mg-wheel-card" href="${R?'#/myhome':'#/assessment'}"><div class="w">${wheelSVG(R?R.sc:[3,3,3,3,3,3,3,3],R?{icons:false}:{})}</div><div><p class="mg-eye">My wellness wheel</p>${R?`<p>Focus this week: <b>${R.top.map(i=>esc(DIMS[i].s)).join('</b> and <b>')}</b>.</p><span>See my plan →</span>`:`<p>Take the free Wellness Check to fill your wheel.</p><span>Start now →</span>`}</div></a>
${ME.code?`<a class="mg-aff" href="#/refer"><b>Your Mama Green link</b><span>${esc(location.host)}/?ref=${esc(ME.code)}</span><em>See your referrals →</em></a>`:`<a class="mg-aff" href="#/refer"><b>Share and earn</b><span>Get your own Mama Green link and climb the Top Referrers board.</span><em>Get my link →</em></a>`}
 <div class="mg-tabs">${[['saved','Saved'],['box','My Box'],['places','Places']].map(([k,l])=>`<button data-t="${k}" class="${meTab===k?'on':''}">${l}</button>`).join('')}</div>
 <div class="mg-tab-body">${meTab==='saved'?(saved.length?`<div class="mg-grid">${saved.map(p=>`<a href="${p.shop?'#/product/'+p.shop:'#/feed'}">${p.img?`<img src="${p.img}" alt="">`:''}<span>${esc(p.title)}</span></a>`).join('')}</div>`:`<p class="mg-none">Tap 🔖 on any post in your <a href="#/feed">feed</a> to save it here.</p>`)
  :meTab==='box'?`<p class="mg-none">${Object.keys((S.box&&S.box.items)||{}).length?'Your box is waiting.':'Your box is empty.'} <a href="#/box">Open Build a Box →</a></p>`
  :`<p class="mg-none">Save Mama Green Approved restaurants and deals from <a href="#/eats">Mama Green Eats</a>.</p>`}</div>
 </div>`;
 $$('.mg-tabs button',W).forEach(b=>b.onclick=()=>{meTab=b.dataset.t;drawMe(W)});
 $('#mgShareMe').onclick=()=>{const url=refURL('#/assessment');if(navigator.share)navigator.share({title:'Check in with the whole you',text:'Take the free Mama Green Wellness Check with me.',url}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(url);$('#mgShareMe').textContent='Link copied'}}}

function drawSocial(view,arg){const W=$(`.view[data-view="${view}"] .mg-root`);if(!W)return;
 if(view==='refer')return drawRefer(W);if(view==='feed')drawFeed(W);if(view==='me')(arg==='setup'?drawSetup:drawMe)(W)}

/* ---------- Affiliates: personal links + Top Referrers board (12-21) ----------
   A member's link is ?ref=<code>. First-touch attribution (SEG) saves the code with every form,
   so referrals are counted by code. Money: commission rate and payouts switch on with Stripe. */
function refURL(hash){return location.origin+'/'+(ME.code?'?ref='+encodeURIComponent(ME.code):'')+(hash||'')}
const newCode=n=>{const base=(n||'friend').toLowerCase().normalize('NFKD').replace(/[^a-z]/g,'').slice(0,12)||'friend';const a='abcdefghjkmnpqrstuvwxyz23456789';let r='';const b=new Uint32Array(4);crypto.getRandomValues(b);for(const x of b)r+=a[x%a.length];return base+'-'+r};
let refData=null;
function loadRefs(cb){if(!SITE_API){refData={leaders:[],mine:ME.code?{checks:0,people:0}:null};return cb()}
 fetch('/api/leaders'+(ME.code?'?code='+encodeURIComponent(ME.code):''),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{refData=j||{leaders:[],mine:null};cb()}).catch(()=>{refData={leaders:[],mine:null,err:1};cb()})}
function drawRefer(W){
 const L=(refData&&refData.leaders)||[],mine=refData&&refData.mine;
 const board=refData==null?'<p class="mg-none">Loading the board…</p>':L.length?`<ol class="rf-board">${L.map(r=>`<li><i>${r.rank}</i><b>${esc(r.name)}</b><span>${r.people} ${r.people===1?'person':'people'} · ${r.checks} check-in${r.checks===1?'':'s'}</span></li>`).join('')}</ol>`:`<div class="rf-empty"><b>The board opens with you.</b><span>Be the first name on it: get your link and invite your people to check in.</span></div>`;
 const link=ME.code?refURL('#/assessment'):'';
 W.innerHTML=`<div class="wrap rf">
 <p class="mg-eye">Your health is your wealth</p><h1>Share the village. <em>Get that check.</em></h1>
 <p class="rf-lede">Invite your people to take the free Wellness Check and shop Mama Green Approved goods. Every person who comes through your link counts toward your spot on the Top Referrers board.</p>
 <div class="rf-grid">
 <section class="rf-card rf-dark"><h2>Top Referrers</h2><p class="rf-sub">Members who chose to show their name. Counts are people who checked in or signed up through their link.</p>${board}</section>
 <section class="rf-card">${ME.code?`<h2>Your link</h2><div class="rf-link"><code>${esc(link.replace(/^https?:\/\//,''))}</code></div><div class="rf-btns"><button class="btn btn-lime" id="rfShare">Share my link</button><button class="btn btn-line" id="rfCopy">Copy</button></div>
   <div class="rf-stats"><div><b>${mine?mine.people:0}</b><span>people referred</span></div><div><b>${mine?mine.checks:0}</b><span>Wellness Checks</span></div><div><b>$0</b><span>earned so far</span></div></div>
   <p class="rf-fine">You earn ${ME.host?'15% as a host (once confirmed)':'10%'} of referred sales for 30 days after each click, paid monthly at $25. Earnings start when Mama Green checkout opens.</p>`
  :`<h2>Get your Mama Green link</h2><form id="rfForm" class="mg-form">
   <label>First name<input name="name" required value="${esc(ME.name||'')}" autocomplete="given-name"></label>
   <label>Email<input name="email" type="email" required value="${esc(ME.email||'')}" autocomplete="email"></label>
   <label>Name on the board<input name="display" maxlength="30" placeholder="Keisha B." value="${esc(ME.name?ME.name+' ':'')}"></label>
   <label class="chk"><input type="checkbox" name="host"><span>I want to host check-ins at my church, salon, gym, office or community group (hosts earn 15% once confirmed).</span></label>
   <label class="chk"><input type="checkbox" name="board"><span>Show my name on the Top Referrers board.</span></label>
   <label class="chk"><input type="checkbox" name="terms" required><span>I'll be honest when I share: I'll say it's my Mama Green link and that I may earn from it (for example #MamaGreenPartner), and I won't make health claims. I agree to the affiliate rules below.</span></label>
   <button class="btn btn-lime btn-big">Get my link →</button></form>`}</section>
 </div>
 <section class="rf-how"><h2>How it works</h2><ol><li><b>Share your link</b><span>Text it, post it, or bring the Wellness Check to your church, salon, gym or office.</span></li><li><b>Your people check in and shop</b><span>Anyone who comes through your link is credited to you.</span></li><li><b>You earn</b><span>Sharers earn 10% and confirmed hosts earn 15% of referred sales for 30 days after the click, paid monthly once you reach $25. Earnings start when checkout opens.</span></li></ol></section>
 <details class="rf-terms"><summary>Affiliate rules (draft)</summary><ul>
  <li>Always tell people you may earn from your link, in the post itself (for example #MamaGreenPartner or "my Mama Green link"). This is required by the FTC.</li>
  <li>Never make health or medical claims about products or the Wellness Check, and never promise results or income.</li>
  <li>No spam, fake accounts or buying your own orders through your link. Referrals that look fake are not counted.</li>
  <li>Credit goes to the first link a person used. Earnings apply only to real, paid, non-refunded orders.</li>
  <li>Rates: 10% of referred sales for sharers, 15% for hosts that Mama Green confirms (church, salon, gym, office or community check-ins), for 30 days after the click. Paid monthly once you reach $25. Payouts need tax information.</li>
  <li>Mama Green Wellness can update these rules or pause an affiliate who breaks them.</li></ul></details>
 </div>`;
 const f=$('#rfForm',W);if(f)f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));const b=f.querySelector('button');b.disabled=true;
  ME.name=ME.name||d.name.trim();ME.email=d.email.trim();ME.code=newCode(d.name);ME.host=!!d.host;ME.joined=ME.joined||new Date().toISOString();meSave();
  const at=new Date().toISOString();const disp=(d.display||'').trim()||d.name.trim();
  const done=()=>{refData=null;track('affiliate_signup');drawRefer(W);loadRefs(()=>drawRefer(W))};
  if(SITE_API)sendForm('Affiliate signup',{first_name:d.name.trim(),email:ME.email,code:ME.code,display_name:disp,leaderboard:!!d.board,host_request:!!d.host,rate_offered:d.host?'15% host (pending confirmation)':'10% sharer',consents:{affiliate_terms:{granted:true,at,version:'draft 2026-12-21'},leaderboard:{granted:!!d.board,at:d.board?at:null}}}).then(done).catch(()=>{ME.code='';meSave();b.disabled=false;toast('We could not save your link. Please try again.')});else done()};
 const sh=$('#rfShare',W);if(sh)sh.onclick=()=>{const url=refURL('#/assessment');if(navigator.share)navigator.share({title:'Check in with the whole you',text:'Take the free Mama Green Wellness Check with me. (My Mama Green link, #MamaGreenPartner)',url}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(url);sh.textContent='Link copied'}};
 const cp=$('#rfCopy',W);if(cp)cp.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(refURL('#/assessment'));cp.textContent='Copied'};
 if(refData==null)loadRefs(()=>{if(location.hash.startsWith('#/refer'))drawRefer(W)});
}
