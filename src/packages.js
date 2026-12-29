/* ---------- CARE PACKAGES (Stripe checkout) ----------
   Names, prices and whether checkout is open all come from /api/checkout, so the page can't show a price the checkout doesn't charge. */
/* Share & Earn counts a sale for 30 days after each click on a member's link, so remember the latest click. */
(()=>{const r=new URLSearchParams(location.search).get('ref');if(r)try{localStorage.setItem('mgw.refclick',JSON.stringify({ref:r.slice(0,60),at:Date.now()}))}catch(e){}})();
function activeRef(){try{const r=JSON.parse(localStorage.getItem('mgw.refclick')||'null');return r&&Date.now()-r.at<30*864e5?r.ref:''}catch(e){return ''}}
const cpHead=(h,p)=>`<div class="pagehead"><h1>${h}</h1><p class="lede" style="margin-top:12px">${p}</p></div>`;
async function drawPackages(arg){
 const W=$('#cpWrap');
 if(arg==='thanks')return drawThanks(W);
 W.innerHTML=cpHead('Wellness <em>Care Packages.</em>','A box of whole living essentials for your home, or a gift for our people.')+'<div id="cpList" aria-live="polite"><p class="cp-note">Loading packages…</p></div>';
 let d=null;try{if(SITE_API){const r=await fetch('/api/checkout',{cache:'no-store'});if(r.ok)d=await r.json()}}catch(e){}
 const L=$('#cpList');if(!L)return;
 if(!d){L.innerHTML='<div class="note-box"><b>Care Packages aren\'t loading right now.</b> Please try again in a moment, or <a href="#/contact">send us a message</a>.</div>';return}
 L.innerHTML=(d.test?'<div class="note-box cp-test"><b>Test checkout.</b> No real card is charged and nothing ships.</div>':'')+
  `<div class="cp-grid">${d.packages.map(p=>`<article class="cp"><h2>${esc(p.name)}</h2><p class="cp-price">${money(p.cents/100)}</p><p>${esc(p.line)}</p>${d.open?`<button class="btn btn-dark" data-buy="${esc(p.id)}">Choose this package</button>`:'<a class="btn btn-line" href="#/contact">Tell me when it opens</a>'}</article>`).join('')}</div>
  <p class="cp-note">${d.open?'Sales tax is added at checkout, based on where the package ships. Standard shipping within the United States is included. Payment is handled securely by Stripe. Read our <a href="#/policies/shipping">shipping</a> and <a href="#/policies/returns">returns</a> policies.':'Ordering isn\'t open yet. We\'re finalizing what goes in each package.'}</p><p class="cp-note" id="cpMsg" role="alert"></p>`;
 $$('[data-buy]',L).forEach(b=>b.onclick=async()=>{
  const all=$$('[data-buy]',L),txt=b.textContent;all.forEach(x=>x.disabled=true);b.textContent='Opening checkout…';$('#cpMsg').textContent='';track('checkout_start',{package:b.dataset.buy});
  try{const r=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({package:b.dataset.buy,ref:activeRef()})});const j=await r.json();if(!r.ok||!j.url)throw 0;location.href=j.url}
  catch(e){$('#cpMsg').textContent="Checkout didn't open. You haven't been charged. Please try again.";all.forEach(x=>x.disabled=false);b.textContent=txt}});
}
/* Browsers can restore the page from memory after "back" from Stripe, with its buttons still disabled. */
addEventListener('pageshow',e=>{if(e.persisted&&location.hash.startsWith('#/care-packages'))route()});
async function drawThanks(W){
 W.innerHTML=cpHead('One <em>moment.</em>','Checking your order…');
 const id=new URLSearchParams(location.search).get('session_id');let d=null;
 try{if(id&&SITE_API){const r=await fetch('/api/checkout?session_id='+encodeURIComponent(id),{cache:'no-store'});if(r.ok)d=await r.json()}}catch(e){}
 const back='<p style="margin-top:20px"><a class="btn btn-line" href="#/care-packages">Back to Care Packages</a></p>';
 if(d&&d.paid)W.innerHTML=cpHead('Thank <em>you.</em>',`Your order is in. The total was ${money(d.total_cents/100)}, including any sales tax.`)+back;
 else if(d&&d.status==='complete')W.innerHTML=cpHead('Your order is <em>processing.</em>','Your payment is still clearing with your bank. We\'ll start packing once it goes through.')+back;
 else if(d&&d.status==='open')W.innerHTML=cpHead('Your order isn\'t <em>finished.</em>','You haven\'t been charged. You can start again whenever you\'re ready.')+back;
 else W.innerHTML=cpHead('We couldn\'t look up <em>that order.</em>','If you finished paying, your payment is safe. <a href="#/contact">Send us a message</a> if you have any questions.')+back;
}
