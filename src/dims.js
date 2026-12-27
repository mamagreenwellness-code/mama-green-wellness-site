const DIMS=[
 {k:'physical',n:'Physical & Movement',s:'Physical',what:'Sleep, energy, daily movement, and listening to your body\'s signals.',q:['I wake up feeling rested most days.','I move my body in some way most days, even a short walk.'],tip:'Pick a set bedtime three nights this week, and take a 10-minute walk after one meal a day.',picks:['water-pitcher']},
 {k:'nutrition',n:'Nutrition & Nourishment',s:'Nutrition',what:'Regular meals, water, whole foods, and how you feel about food.',q:['I eat regular meals instead of grabbing whatever is closest.','Most of my plate comes from whole, plant-forward foods, and I drink enough water.'],tip:'Cook one big pot of greens and beans on Sunday, and keep a full water bottle where you work.',picks:['sunday-greens','moro-beans','flavor-guide']},
 {k:'emotional',n:'Emotional & Nervous System',s:'Emotional',what:'Handling stress, expressing feelings, and bouncing back after heavy days.',q:['I can calm myself down after a stressful day.','I have healthy ways to let my feelings out.'],tip:'Choose a 5-minute wind-down: a warm cup of caffeine-free tea, slow breaths, phone in another room.',picks:['hibiscus','peppermint']},
 {k:'mental',n:'Mental & Intellectual',s:'Mental',what:'Focus, curiosity, learning, and a clear head without burnout.',q:['My mind feels clear enough to focus on what matters.','I make time to learn or create something I enjoy.'],tip:'End each workday with a three-line list for tomorrow, then close the laptop.',picks:['label-kit']},
 {k:'social',n:'Social & Relationships',s:'Social',what:'Supportive people, healthy boundaries, and a sense of belonging.',q:['I have people I can lean on when life gets heavy.','I can say no without feeling guilty.'],tip:'Invite one person to share a meal this week. Practice one kind, clear “no.”',picks:['taco-kit']},
 {k:'spiritual',n:'Spirit & Self-Belief',s:'Spiritual',what:'Faith in yourself: believing you can reach your goals, love for yourself, and knowing you have people in your corner.',q:['I believe I can reach my money, family and life goals.','I have love for myself, and people in my corner who believe in me.'],tip:'Write one goal and the smallest next step toward it. Do that step this week, and notice that you kept your word.',picks:['hibiscus']},
 {k:'financial',n:'Wealth & Work',s:'Wealth',what:'Money peace, a work pace you can keep, and building something that lasts.',q:['I could cover a surprise $400 expense without stress.','My work pace feels like something I can keep up.'],tip:'Open a rainy-day jar or account this week and put in $5. Then pick one evening with a hard stop time and protect it like a client meeting.',picks:['glass-storage']},
 {k:'environment',n:'Environment & Home',s:'Home',what:'How calm, safe and supportive your home and daily spaces feel.',q:['My home feels calm and supportive.','My kitchen and bathroom hold products I actually trust.'],tip:'Reset one surface a day: the kitchen sink tonight, the bathroom counter tomorrow.',picks:['concentrate','unpaper','dishcloth']}
];
const LABELS=['Needs attention','Low','Steady','Good','Thriving'];
function wheelSVG(scores,opts={}){
 const cx=250,cy=250,R=200,n=8,cols=['#F8B796','#E0F391','#F6B5C8','#F7DE6B','#BFE1F2','#CDB8F0','#CDEBD6','#65B72E'];
 let g='';
 for(let r=1;r<=5;r++)g+=`<circle cx="${cx}" cy="${cy}" r="${R*r/5}" fill="none" stroke="${opts.light?'#FAF4E8':'#13241D'}" stroke-opacity="${r===5?.5:.14}" stroke-width="${r===5?2:1}"/>`;
 DIMS.forEach((d,i)=>{
   const a0=(i/n)*2*Math.PI-Math.PI/2-Math.PI/n,a1=((i+1)/n)*2*Math.PI-Math.PI/2-Math.PI/n,v=scores[i]||0,rr=R*v/5;
   const p=(a,r)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
   const [x0,y0]=p(a0,rr),[x1,y1]=p(a1,rr);
   if(v>0)g+=`<path class="sl" style="transition-delay:${i*.07}s" d="M${cx} ${cy}L${x0} ${y0}A${rr} ${rr} 0 0 1 ${x1} ${y1}Z" fill="${cols[i]}" stroke="#13241D" stroke-width="2"/>`;
   const [lx,ly]=p(a0,R);g+=`<line x1="${cx}" y1="${cy}" x2="${lx}" y2="${ly}" stroke="${opts.light?'#FAF4E8':'#13241D'}" stroke-opacity=".25"/>`;
   const am=(a0+a1)/2,[tx,ty]=p(am,R+30),[ix,iy]=p(am,R-34);
   g+=`<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle" font-family="Manrope" font-weight="800" font-size="15" fill="${opts.light?'#FAF4E8':'#13241D'}">${d.s}</text>`;
   if(opts.icons)g+=`<g transform="translate(${ix-17} ${iy-17}) scale(.53)">${icon(d.k).replace(/^<svg[^>]*>|<\/svg>$/g,'').replace(/^/,'<g fill="none" stroke="#13241D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">')+'</g>'}</g>`;
 });
 g+=`<circle cx="${cx}" cy="${cy}" r="30" fill="#FBF6E9" stroke="#00674B" stroke-width="2"/><g transform="translate(${cx-20} ${cy-20}) scale(.04)"><image href="img/orchard-mark.svg" width="1000" height="980"/></g>`;
 return `<svg viewBox="-60 -40 620 580" role="img" aria-label="Wellness wheel">${g}</svg>`;
}
