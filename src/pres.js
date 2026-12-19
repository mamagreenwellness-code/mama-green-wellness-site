/* ---------- Expo presentation mode (#/present): ~90 seconds, 7 points, works offline ---------- */
const SLIDES=[
 {img:'hero-table.jpg',n:'01 · Who we are',h:'Love is a daily <em>necessity.</em>',p:'Mama Green Wellness is an Atlanta wellness home: plant-forward pantry, body and household goods, guides and real local providers.',li:['Live Everyday Whole','Care Is the Standard','Eat greens, like Mama would']},
 {img:'hibiscus-tin-labeled.jpg',n:'02 · Shop four ways',h:'Shop the way <em>you</em> shop.',p:'Quick Shop to search and filter. Guided to answer a few questions. Mama\'s Voice to talk it through. Full Home to walk room by room.',li:['One shared box across every mode','Every product shows its review status']},
 {img:'sunday-greens.jpg',n:'03 · Signature',h:'Build a <em>Box.</em>',p:'Fill a branded box room by room. Watch it pack, adjust amounts, save it, set how often it comes, or send it as a gift.',li:['Live estimate from brand list prices','Recommendations from your Home Report']},
 {img:'patio-sip.jpg',n:'04 · Personal',h:'A Wellness Check that <em>listens.</em>',p:'Eight areas of life in about three minutes. You get a wheel, your strengths, and two small, doable ideas for the week. Never a diagnosis.',li:['Feeds My Home and Build a Box','Take it now at our booth QR']},
 {img:'towels.jpg',n:'05 · Trust',h:'The Mama <em>Standard.</em>',p:'Good for the body, good for the home, good for the earth. Nothing is Mama Green Approved until our founder signs off on that exact product.',li:['Concept · Under review · Conditional · Approved','No invented reviews or claims']},
 {img:'citrus-salad.jpg',n:'06 · Grow together',h:'Good things <em>grow together.</em>',p:'Mama Green Grow opens three founding slots for Atlanta makers, and Partner With Mama welcomes brands, suppliers, providers and community groups.',li:['Register interest today','Figures shown are illustrative']},
 {img:'kitchen-laugh.jpg',n:'07 · Where it began',h:'Mama Green <em>Kitchen.</em>',p:'Empress Satis\' cold-pressed juices, juice resets and plant-based meal prep. Ask Mama, our AI helper, is on every page to guide you.',li:['Go Green. Just Like Mama!','Scan the QR to take the Wellness Check']}
];
let presOn=false,presI=0,presT=null,presPaused=false,presStartAt=0,presLeft=0;
const PDUR=13000;
function presDraw(){$('#presStage').innerHTML=SLIDES.map((s,i)=>`<div class="sl${i===presI?' on':''}" aria-hidden="${i!==presI}"><div class="ph"><img src="img/${s.img}" alt=""></div><div class="tx"><span class="n">${s.n}</span><h2>${s.h}</h2><p>${s.p}</p><ul>${s.li.map(l=>`<li>${l}</li>`).join('')}</ul></div></div>`).join('');
 $('#presBars').innerHTML=SLIDES.map((_,i)=>`<i class="${i<presI?'d':i===presI?'now':''}"><b></b></i>`).join('')}
function presGo(i){presI=(i+SLIDES.length)%SLIDES.length;$$('#presStage .sl').forEach((s,j)=>{s.classList.toggle('on',j===presI);s.setAttribute('aria-hidden',j!==presI)});
 $$('#presBars i').forEach((b,j)=>{b.className=j<presI?'d':'';if(j===presI){void b.offsetWidth;b.className='now'}});presTimer(PDUR)}
function presTimer(ms){clearTimeout(presT);presLeft=ms;presStartAt=Date.now();if(!presPaused)presT=setTimeout(()=>presGo(presI+1),ms)}
function presStart(){if(presOn)return;presOn=true;presPaused=false;presI=0;$('#pres').classList.add('on');$('#pres').classList.remove('paused');$('#presPause').textContent='Pause';document.body.style.overflow='hidden';
 document.documentElement.style.setProperty('--dur',PDUR/1000+'s');presDraw();presTimer(PDUR);setTimeout(()=>$('#presNext').focus(),100)}
function presExit(fromRoute){if(!presOn)return;presOn=false;clearTimeout(presT);$('#pres').classList.remove('on');document.body.style.overflow='';if(!fromRoute&&location.hash==='#/present')location.hash='#/'}
$('#presX').onclick=()=>presExit();
$('#presNext').onclick=()=>presGo(presI+1);$('#presPrev').onclick=()=>presGo(presI-1);
$('#presPause').onclick=()=>{presPaused=!presPaused;$('#pres').classList.toggle('paused',presPaused);$('#presPause').textContent=presPaused?'Play':'Pause';if(presPaused){clearTimeout(presT);presLeft-=Date.now()-presStartAt}else presTimer(Math.max(800,presLeft))};
addEventListener('keydown',e=>{if(!presOn)return;if(e.key==='ArrowRight')presGo(presI+1);if(e.key==='ArrowLeft')presGo(presI-1);if(e.key===' '){e.preventDefault();$('#presPause').click()}});
