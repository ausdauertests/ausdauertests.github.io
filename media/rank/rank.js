/* Oxivo Rangsystem */
(function(){'use strict';
const B=((document.currentScript&&document.currentScript.src)||'').replace(/[^\/]*$/,'');
const EN=/^en/i.test(document.documentElement.lang||'');
const $=i=>document.getElementById('oxr-'+i);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let busy=false,uid=0,NAME='',DONE=null,MUTE=false;
const L=EN?{pts:'points',miss:(a,b)=>a+' points to '+b,top:'Highest rank reached',skip:'Skip',up:'Promoted'}:{pts:'Punkte',miss:(a,b)=>'Noch '+a+' Punkte bis '+b,top:'Höchster Rang erreicht',skip:'Überspringen',up:'Aufgestiegen'};
const T=[{n:'Holz',p:0,c:['#4a2e18','#7a4e2c','#b07a48','#e7c49a']},{n:'Bronze',p:150,c:['#5a3214','#8f5527','#cd8a4f','#ffd2a3']},{n:'Silber',p:400,c:['#4d5662','#7f8a96','#c3ccd6','#f4f7fa']},{n:'Gold',p:800,c:['#6e4c00','#a87700','#f0c23b','#fff3bf']},{n:'Platin',p:1400,c:['#0f4f4c','#1f7c78','#7fd6cd','#e2fffb']},{n:'Diamant',p:2200,c:['#16367d','#2652b8','#7fb0ff','#e6f0ff']},{n:'Master',p:3200,c:['#2f1863','#4d2a96','#a98cf0','#f1e9ff']},{n:'Legende',p:4000,c:['#5e0d14','#8f1a24','#f0634f','#ffe0d8']}];

const tierOf=p=>{let i=0;T.forEach((t,k)=>{if(p>=t.p)i=k});return i};
const hex=(r,cx=100,cy=100)=>[0,1,2,3,4,5].map(k=>{const a=Math.PI/3*k-Math.PI/2;return (cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1)}).join(' ');
function emb(i,c){return ['<path d="M78 92H122M78 108H122" stroke="'+c+'" stroke-width="7" stroke-linecap="round"/>','<path d="M76 112L100 88L124 112" fill="none" stroke="'+c+'" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>','<path d="M76 104L100 82L124 104M76 122L100 100L124 122" fill="none" stroke="'+c+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>','<path d="M78 96L100 78L122 96M78 112L100 94L122 112M78 128L100 110L122 128" fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>','<polygon points="100,72 109,92 131,92 113,105 120,127 100,114 80,127 87,105 69,92 91,92" fill="'+c+'"/>','<polygon points="74,90 87,76 113,76 126,90 100,128" fill="'+c+'"/><path d="M74 90H126M87 76L100 90L113 76M100 90V128" stroke="#ffffff66" stroke-width="1.5" fill="none"/>','<path d="M72 118V86L86 101L100 76L114 101L128 86V118Z" fill="'+c+'"/><rect x="72" y="122" width="56" height="8" rx="2" fill="'+c+'"/>','<path d="M100 70C118 88 125 102 120 117C116 130 84 130 80 117C75 102 89 95 93 82C99 93 103 98 103 106C108 95 106 84 100 70Z" fill="'+c+'"/>'][i]}


const TN_EN=['Wood','Bronze','Silver','Gold','Platinum','Diamond','Master','Legend'];if(EN)T.forEach((t,i)=>t.n=TN_EN[i]);
const IMG=T.map((t,i)=>B+'r'+i+'.webp');
function badge(i,cls){return '<img class="bdi '+(cls||'')+'" src="'+IMG[i]+'" alt="'+T[i].n+'">'}
const PARTS=[[{x:160,y:140,rx:98,ry:66,k:'emb'}],[{x:160,y:160,rx:74,ry:70,k:'chev'}],[{x:160,y:160,rx:74,ry:72,k:'chev'}],[{x:160,y:145,rx:70,ry:80,k:'chev'}],[{x:152,y:138,rx:62,ry:66,k:'gem'}],[{x:158,y:136,rx:66,ry:62,k:'gem'}],[{x:152,y:50,rx:54,ry:42,k:'crown'},{x:160,y:162,rx:64,ry:68,k:'gem'}],[{x:152,y:58,rx:48,ry:36,k:'crown'},{x:155,y:150,rx:42,ry:58,k:'gem'}]];
function live(i){const u=IMG[i],w=i>=3;let h=(i>=6?'<div class="aura a'+i+'"></div>':'')+'<div class="bl t'+i+'" style="--m:url('+u+')">';
 {const q='w'+(uid++),sd=Math.floor(Math.random()*999),fr=(0.008+Math.random()*.006).toFixed(4),du=(3+Math.random()*3).toFixed(1),sc=4+i*1.5,I=(x)=>'<image href="'+u+'" width="320" height="320"'+(x||'')+'/>',P=PARTS[i]||[];
  let d='<defs><radialGradient id="g'+q+'"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><radialGradient id="h'+q+'"><stop offset="0" stop-color="#000"/><stop offset=".7" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><filter id="d'+q+'"><feColorMatrix type="matrix" values=".22 0 0 0 0  0 .2 0 0 0  0 0 .26 0 0  0 0 0 1 0"/><feGaussianBlur stdDeviation="1.5"/></filter><filter id="b'+q+'"><feColorMatrix type="matrix" values="1.4 0 0 0 .25  0 1.4 0 0 .25  0 0 1.4 0 .25  0 0 0 1 0"/></filter><filter id="l'+q+'" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feFlood flood-color="'+T[i].c[3]+'"/><feComposite in2="b" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
  P.forEach((p,k)=>{d+='<mask id="p'+q+k+'" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="320"><ellipse cx="'+p.x+'" cy="'+p.y+'" rx="'+p.rx+'" ry="'+p.ry+'" fill="url(#g'+q+')"/></mask><mask id="o'+q+k+'" maskUnits="userSpaceOnUse" x="-50" y="-50" width="420" height="420"><rect x="-50" y="-50" width="420" height="420" fill="#fff"/><ellipse cx="'+p.x+'" cy="'+p.y+'" rx="'+p.rx+'" ry="'+p.ry+'" fill="url(#h'+q+')"/></mask>'});
  if(i===7){const fs=(bf,dur)=>'<feTurbulence type="fractalNoise" baseFrequency="'+bf+'" numOctaves="3" seed="'+sd+'" stitchTiles="stitch" x="0" y="-150" width="300" height="300" result="n0"/><feTile in="n0" result="n1"/><feOffset in="n1" x="0" y="-150" width="300" height="300" result="n2"><animate attributeName="dy" from="0" to="-300" dur="'+dur+'s" repeatCount="indefinite"/></feOffset><feTile in="n2" result="m"/>';
   const th=(inp,res,sl,ic)=>'<feComponentTransfer in="'+inp+'" result="'+res+'"><feFuncA type="linear" slope="'+sl+'" intercept="'+ic+'"/></feComponentTransfer>',fl=(c,a,r)=>'<feFlood flood-color="'+c+'"/><feComposite in2="'+a+'" operator="in" result="'+r+'"/>';
   d+='<linearGradient id="V'+q+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff"/><stop offset=".92" stop-color="#000"/></linearGradient><mask id="M'+q+'" maskUnits="userSpaceOnUse" x="-80" y="-120" width="480" height="520"><rect x="-80" y="-120" width="480" height="520" fill="url(#V'+q+')"/></mask>';
   d+='<filter id="F'+q+'" x="-40%" y="-60%" width="180%" height="230%">'+fs('0.034 0.013',2.6)+'<feMorphology in="SourceAlpha" operator="dilate" radius="4" result="d"/><feGaussianBlur in="d" stdDeviation="8" result="db"/><feDisplacementMap in="db" in2="m" scale="115" xChannelSelector="R" yChannelSelector="G" result="w"/><feOffset in="w" dy="-28" result="w2"/>'+th('w2','a1',2.4,-.4)+th('w2','a2',3.2,-1.15)+th('w2','a3',4.2,-2.6)+fl('#9e1208','a1','c1')+fl('#ff5a12','a2','c2')+fl('#ffd66e','a3','c3')+'<feGaussianBlur in="c1" stdDeviation="2" result="b1"/><feGaussianBlur in="c3" stdDeviation="1.5" result="b3"/><feMerge><feMergeNode in="b1"/><feMergeNode in="c2"/><feMergeNode in="b3"/></feMerge></filter>';
   d+='<filter id="Y'+q+'" filterUnits="userSpaceOnUse" x="-10" y="-160" width="330" height="620">'+fs('0.06 0.02',1.1)+'<feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 3.4 0 0 -1.6" result="k"/><feMorphology in="k" operator="dilate" radius="2"/><feGaussianBlur stdDeviation="3" result="kb"/><feDisplacementMap in="kb" in2="m" scale="52" xChannelSelector="R" yChannelSelector="G" result="w"/><feOffset in="w" dy="-26" result="w2"/>'+th('w2','a1',2.6,-.5)+th('w2','a2',4,-2)+fl('#ff5414','a1','c1')+fl('#fff1a6','a2','c2')+'<feGaussianBlur in="c1" stdDeviation="1" result="b1"/><feMerge><feMergeNode in="b1"/><feMergeNode in="c2"/></feMerge></filter>';
   d+='<filter id="Z'+q+'" x="-20%" y="-50%" width="140%" height="200%">'+fs('0.035 0.11',1.6)+'<feDisplacementMap in="SourceGraphic" in2="m" scale="13" xChannelSelector="R" yChannelSelector="G" result="s"/><feGaussianBlur in="s" stdDeviation="6" result="gb"/><feColorMatrix in="gb" type="matrix" values="1.6 0 0 0 .2  0 1 0 0 .05  0 0 .4 0 0  0 0 0 1.4 0" result="gc"/><feMerge><feMergeNode in="gc"/><feMergeNode in="s"/></feMerge></filter>'}
  if(i===7)d+='<mask id="t'+q+'" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="320"><ellipse cx="155" cy="148" rx="30" ry="46" fill="url(#g'+q+')"/></mask>';
  let g;
  if(w){d+='<linearGradient id="c'+q+'"><stop offset="0" stop-color="#000"/><stop offset=".23" stop-color="#000"/><stop offset=".33" stop-color="#fff"/><stop offset=".67" stop-color="#fff"/><stop offset=".77" stop-color="#000"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="v'+q+'"><stop offset="0" stop-color="#fff"/><stop offset=".23" stop-color="#fff"/><stop offset=".33" stop-color="#000"/><stop offset=".67" stop-color="#000"/><stop offset=".77" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="m'+q+'"><rect width="320" height="320" fill="url(#c'+q+')"/></mask><mask id="n'+q+'"><rect width="320" height="320" fill="url(#v'+q+')"/></mask><filter id="f'+q+'" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="'+fr+' '+(fr*3).toFixed(4)+'" numOctaves="2" seed="'+sd+'"><animate attributeName="baseFrequency" dur="'+du+'s" values="'+fr+' '+(fr*3).toFixed(4)+';'+(fr*1.4).toFixed(4)+' '+(fr*4).toFixed(4)+';'+fr+' '+(fr*3).toFixed(4)+'" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" scale="'+sc+'" xChannelSelector="R" yChannelSelector="G"/></filter>';
   g='<g mask="url(#n'+q+')"><g class="wg">'+I(' filter="url(#f'+q+')"')+'</g></g>'+I(' mask="url(#m'+q+')"')}
  else g=I();
  let pt='';P.forEach((p,k)=>{if(p.k!=='crown')pt+='<g class="sk" style="opacity:0" mask="url(#p'+q+k+')">'+I(' filter="url(#d'+q+')"')+'</g>';
   pt+='<g class="pt" data-k="'+k+'" data-t="'+p.k+'" data-o="o'+q+k+'" data-l="l'+q+'" style="transform-box:view-box;transform-origin:'+p.x+'px '+(p.y+(p.k==='crown'?p.ry*.6:0))+'px">'+(i===7&&k===1?'<g filter="url(#Y'+q+')"><g mask="url(#t'+q+')">'+I()+'</g></g>':'')+'<g mask="url(#p'+q+k+')">'+I(i===7&&k===1?' filter="url(#Z'+q+')"':'')+'<g class="fx'+(i===7&&k===1?' flk':'')+'" style="opacity:0">'+I(' filter="url(#b'+q+')"')+'</g></g></g>'});
  h+='<svg class="bsv" viewBox="0 0 320 320" aria-label="'+T[i].n+'">'+d+'</defs>'+(i===7?'<g class="fire" mask="url(#M'+q+')">'+I(' filter="url(#F'+q+')"')+'</g>':'')+'<g class="bg">'+g+'</g>'+pt+'</svg>'}
 h+='<div class="sh"></div>';
 if(i===4||i===5)h+=[[30,28],[70,34],[50,72],[22,62],[78,66]].map((p,k)=>'<i class="spk" style="left:'+p[0]+'%;top:'+p[1]+'%;animation-delay:'+(k*.37)+'s"></i>').join('');
 if(i===7)h+=Array.from({length:10},(_,k)=>'<i class="emr" style="left:'+(22+Math.random()*56).toFixed(0)+'%;top:'+(30+Math.random()*35).toFixed(0)+'%;--dx:'+((Math.random()-.5)*30).toFixed(0)+'cqw;animation-delay:'+(Math.random()*2.4).toFixed(2)+'s;animation-duration:'+(1.8+Math.random()*1.4).toFixed(2)+'s"></i>').join('');
 if(i===6)h+='<i class="gl"></i>';
 if(i>=6)h=h.replace('<div class="bl','<div class="bl')+'';
 if(i>=5)h+=Array.from({length:i-4},(_,k)=>'<i class="orb" style="animation-delay:-'+(k*(3/(i-4)))+'s"></i>').join('');
 return '<div class="blw w'+i+'">'+h+'</div></div>'}
/* ---- Partikel ---- */
let cv=null,cx=null;let P=[],R=[],run=false;
function fit(){if(!cv)return;cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;cx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}addEventListener('resize',fit);
function loop(){if(!run)return;cx.clearRect(0,0,innerWidth,innerHeight);const W=innerWidth/2,H=innerHeight*.42;
 R.forEach(r=>{r.t+=1/60;const k=r.t/r.d;if(k>1||k<0)return;cx.beginPath();cx.arc(W,H,r.r0+(r.r1-r.r0)*(1-Math.pow(1-k,3)),0,7);cx.strokeStyle=r.c;cx.globalAlpha=1-k;cx.lineWidth=r.w*(1-k)+1;cx.stroke()});
 if(R.rays){const r=R.rays;r.t+=1/60;const k=Math.min(1,r.t/r.d);cx.save();cx.translate(W,H);cx.rotate(r.t*.4);cx.globalAlpha=(k<.2?k/.2:1-(k-.2)/.8)*.45;const nr=r.n||18;for(let j=0;j<nr;j++){cx.rotate(Math.PI*2/nr);cx.beginPath();cx.moveTo(-6,0);cx.lineTo(6,0);cx.lineTo(0,-Math.max(innerWidth,innerHeight));cx.fillStyle=r.c;cx.fill()}cx.restore()}
 if(BEAM){BEAM.t+=1/60;const k=Math.min(1,BEAM.t/.5),wd=(40+60*k)*(BEAM.t<2.5?1:Math.max(0,1-(BEAM.t-2.5)));cx.globalAlpha=.35*Math.min(1,BEAM.t*3);const g=cx.createLinearGradient(W-wd,0,W+wd,0);g.addColorStop(0,'transparent');g.addColorStop(.5,BEAM.c);g.addColorStop(1,'transparent');cx.fillStyle=g;cx.fillRect(W-wd,0,wd*2,innerHeight);cx.globalAlpha=1}
 BOLTS=BOLTS.filter(b=>(b.t+=1/60)<.35);BOLTS.forEach(b=>{cx.globalAlpha=1-b.t/.35;cx.strokeStyle=b.c;cx.lineWidth=3;cx.shadowColor=b.c;cx.shadowBlur=18;cx.beginPath();b.pts.forEach((p,k)=>k?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke();cx.shadowBlur=0});
 if(EMB&&Math.random()<.7)P.push({x:Math.random()*innerWidth,y:innerHeight+10,vx:(Math.random()-.5)*.6,vy:-2-Math.random()*3,g:-.01,s:1.5+Math.random()*3,c:Math.random()<.5?'#ffb347':'#f0634f',l:3,L:3});
 P=P.filter(p=>p.l>0);P.forEach(p=>{p.l-=1/60;if(p.sp){p.a+=p.w;p.r*=p.k;p.x=W+Math.cos(p.a)*p.r;p.y=H+Math.sin(p.a)*p.r*.75}else if(p.in){p.x+=(W-p.x)*.08;p.y+=(H-p.y)*.08}else{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.985;p.vy*=.985}cx.globalAlpha=Math.max(0,Math.min(1,p.l/p.L*1.5));cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s,0,7);cx.fill()});
 cx.globalAlpha=1;requestAnimationFrame(loop)}
function inward(c,n){const W=innerWidth/2,H=innerHeight*.42;for(let k=0;k<n;k++){const a=Math.random()*7,d=180+Math.random()*260;P.push({x:W+Math.cos(a)*d,y:H+Math.sin(a)*d,in:1,s:1+Math.random()*2.5,c:Math.random()<.3?'#fff':c,l:1.2,L:1.2})}}
function outward(cols,n){const W=innerWidth/2,H=innerHeight*.42;for(let k=0;k<n;k++){const a=Math.random()*7,v=3+Math.random()*9;P.push({x:W,y:H,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,g:.06,s:1+Math.random()*3.5,c:cols[k%cols.length],l:1.4+Math.random(),L:2})}}
function shards(c){const W=innerWidth/2,H=innerHeight*.42;for(let k=0;k<26;k++){const a=Math.random()*7,v=4+Math.random()*8;P.push({x:W+Math.cos(a)*30,y:H+Math.sin(a)*30,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.15,s:3+Math.random()*5,c:k%2?c[1]:c[2],l:1,L:1})}}
/* ---- Ton ---- */
let AC=null;function ac(){if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();return AC}
const AUD={};function snd(id){if(!AUD[id]){const f=id[0]==='f'?'g'+id.slice(1):id;AUD[id]=new Audio(B+f+'.mp3');AUD[id].preload='auto'}return AUD[id]}
function play(id,vol,rate){if(MUTE)return;const a=snd(id);try{a.currentTime=0;a.volume=vol||1;a.playbackRate=rate||1;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function boom(){try{const c=ac(),o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(70,c.currentTime);o.frequency.exponentialRampToValueAtTime(30,c.currentTime+.8);g.gain.setValueAtTime(.6,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.9);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+1)}catch(e){}}
/* ---- Aufstieg ---- */
function A(el,k,o){return el.animate(k,Object.assign({fill:'forwards',easing:'cubic-bezier(.2,.8,.2,1)'},o))}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let SKIP=false;

const RN=(a,b)=>a+Math.random()*(b-a),PK=a=>a[Math.floor(Math.random()*a.length)];
function flash(pt,d){const f=pt.querySelector('.fx');f&&f.animate([{opacity:0},{opacity:RN(.45,.8),offset:RN(.25,.45)},{opacity:0}],{duration:d,easing:'ease-out'})}
const ACT={
 wings(bl,t){const el=bl.querySelector('.wg');const n=1+Math.floor(Math.random()*(t>=6?4:3)),amp=.02+Math.random()*.03+t*.006,d=380+Math.random()*520-t*30,up=-(2+Math.random()*4);const kf=[];for(let k=0;k<n;k++){const a=amp*(1-k*.18);kf.push({transform:'scale(1,1) translateY(0)'},{transform:`scale(${1+a},${1-a*.4}) translateY(${up}px)`},{transform:`scale(${1-a*.3},${1+a*.15}) translateY(0)`})}kf.push({transform:'scale(1,1) translateY(0)'});el.animate(kf,{duration:d*n,easing:'ease-in-out'});return d*n},
 pop(bl,t,pt){const s=RN(1.08,1.18),d=RN(650,1000),r=RN(-4,4);pt.animate([{transform:'none'},{transform:`scale(${s}) rotate(${r}deg)`,offset:.35},{transform:`scale(${2-s*.95}) rotate(${-r/2}deg)`,offset:.65},{transform:'none'}],{duration:d,easing:'ease-in-out'});flash(pt,d);return d},
 beat(bl,t,pt){const d=RN(900,1300),s=RN(1.07,1.13);pt.animate([{transform:'none'},{transform:`scale(${s})`,offset:.12},{transform:'scale(1)',offset:.26},{transform:`scale(${s*1.03})`,offset:.4},{transform:'none',offset:.62},{transform:'none'}],{duration:d,easing:'ease-out'});flash(pt,d*.6);return d},
 slide(bl,t,pt){const d=RN(800,1200),y=-RN(7,13);pt.animate([{transform:'none'},{transform:`translateY(${y}px) scale(1.04)`,offset:.3},{transform:`translateY(${-y*.25}px)`,offset:.6},{transform:'translateY(-2px)',offset:.8},{transform:'none'}],{duration:d,easing:'ease-in-out'});flash(pt,d);return d},
 lift(bl,t,pt,spin){const sk=pt.previousElementSibling,d=RN(2300,3400)+(spin?600:0),y=-RN(14,24),r=RN(3,8)*(Math.random()<.5?-1:1);pt.setAttribute('filter','url(#'+pt.dataset.l+')');
  const kf=spin?[{transform:'none'},{transform:`translateY(${y}px) scale(1.12)`,offset:.22},{transform:`translateY(${y*1.2}px) scale(-1.12,1.12)`,offset:.42},{transform:`translateY(${y*1.2}px) scale(1.12)`,offset:.62},{transform:`translateY(${y}px) scale(1.1) rotate(${r}deg)`,offset:.75},{transform:'translateY(2px) scale(.97)',offset:.92},{transform:'none'}]
   :[{transform:'none'},{transform:`translateY(${y}px) scale(1.1) rotate(${r}deg)`,offset:.25},{transform:`translateY(${y*1.25}px) scale(1.12) rotate(${-r}deg)`,offset:.5},{transform:`translateY(${y*.9}px) scale(1.1) rotate(${r/2}deg)`,offset:.72},{transform:'translateY(2px) scale(.97)',offset:.9},{transform:'none'}];
  pt.animate(kf,{duration:d,easing:'ease-in-out'});sk&&sk.animate([{opacity:0},{opacity:.95,offset:.15},{opacity:.95,offset:.82},{opacity:0}],{duration:d});flash(pt,d*.5);setTimeout(()=>pt.removeAttribute('filter'),d);return d},
 spin(bl,t,pt){return ACT.lift(bl,t,pt,1)},
 hop(bl,t,pt){const bg=bl.querySelector('.bg'),d=RN(1500,2100),h=-RN(28,46),turns=Math.random()<.4?2:1,kf=[{transform:'none'},{transform:'scale(1.12,.84)',offset:.1},{transform:`translateY(${h*.7}px) scale(.94,1.1)`,offset:.22}];
  for(let k=0;k<turns;k++){const o=.22+.5*(k+.5)/turns;kf.push({transform:`translateY(${h}px) scale(-1,1) rotate(${RN(-8,8)}deg)`,offset:o},{transform:`translateY(${h*(k===turns-1?.85:1)}px) scale(1,1)`,offset:.22+.5*(k+1)/turns})}
  kf.push({transform:'translateY(0) scale(1.14,.82)',offset:.84},{transform:'translateY(-4px) scale(.96,1.05)',offset:.92},{transform:'none'});
  bg.setAttribute('mask','url(#'+pt.dataset.o+')');pt.setAttribute('filter','url(#'+pt.dataset.l+')');pt.animate(kf,{duration:d,easing:'ease-in-out'});setTimeout(()=>{bg.removeAttribute('mask');pt.removeAttribute('filter')},d);
  setTimeout(()=>flash(pt,500),d*.84);return d},
 tilt(bl,t){const s=bl.querySelector('.bsv'),d=RN(1600,2400),y=RN(14,26)*(Math.random()<.5?-1:1),x=RN(-8,8);s.animate([{transform:'none'},{transform:`perspective(700px) rotateY(${y}deg) rotateX(${x}deg)`,offset:.4},{transform:`perspective(700px) rotateY(${-y*.4}deg)`,offset:.75},{transform:'none'}],{duration:d,easing:'ease-in-out'});return d},
 wobble(bl,t){const s=bl.querySelector('.bsv'),d=RN(700,1000),a=RN(4,8);s.animate([{transform:'none'},{transform:`rotate(${a}deg) scale(1.04)`},{transform:`rotate(${-a*.8}deg)`},{transform:`rotate(${a*.4}deg)`},{transform:'none'}],{duration:d,easing:'ease-in-out'});return d}};
function idle(bl,t){if(!bl||bl.dataset.on)return;bl.dataset.on=1;const pts=[...bl.querySelectorAll('.pt')],L=[];
 if(bl.querySelector('.wg'))L.push(['wings',null,2]);
 pts.forEach(p=>{const k=p.dataset.t;if(k==='crown')L.push(['hop',p,3]);else if(k==='gem'){L.push(['lift',p,3],['spin',p,2],['pop',p,1])}else if(k==='emb')L.push(['beat',p,3],['pop',p,1]);else L.push(['slide',p,3],['pop',p,2])});
 L.push(['tilt',null,1]);if(t<4)L.push(['wobble',null,1]);let last='';
 const go=()=>{if(!bl.isConnected)return;let c,tot=L.reduce((a,x)=>a+x[2],0),n=0;do{let r=Math.random()*tot;c=L.find(x=>(r-=x[2])<0)||L[0]}while(L.length>1&&c[0]===last&&n++<6);last=c[0];const d=ACT[c[0]](bl,t,c[1]);setTimeout(go,d+RN(900,3400-t*250))};setTimeout(go,RN(400,1600))}
function liveStart(root){(root||document).querySelectorAll('.bl').forEach(b=>{const t=+((b.className.match(/t(\d)/)||[])[1]||0);idle(b,t)})}
function fmt(n){return Math.round(n).toLocaleString(EN?'en-GB':'de-CH')}
function faceHTML(i){return '<div class="bd">'+live(i)+'</div>'}
function infoHTML(i,p){const w=T[i+1]?Math.max(4,(p-T[i].p)/(T[i+1].p-T[i].p)*100):100;return '<div class="rk" style="color:'+T[i].c[3]+'">'+T[i].n+'</div><div class="nm">'+esc(NAME)+'</div><div class="pw"><div class="pts"><span class="cnt">'+fmt(p)+'</span> '+L.pts+'</div><div class="rkbar t'+i+'" style="width:220px;margin:12px auto 0"><i style="width:'+w+'%"></i><span class="tip" style="left:'+w+'%"></span></div></div>'}
const E=[null,
 {vx:0,ch:900,w:3,out:70,rings:1,rays:0,shake:0,flip:180,bolt:0,beam:0,ember:0,slow:1},
 {vx:0,ch:1100,w:4,out:110,rings:1,rays:12,shake:0,flip:180,bolt:0,beam:0,ember:0,slow:1},
 {vx:900,ch:1300,w:5,out:160,rings:2,rays:16,shake:4,flip:540,bolt:0,beam:0,ember:0,slow:1},
 {vx:1400,ch:1500,w:6,out:220,rings:2,rays:20,shake:6,flip:540,bolt:0,beam:0,ember:0,slow:1.1},
 {vx:1900,ch:1800,w:7,out:280,rings:3,rays:24,shake:9,flip:540,bolt:4,beam:0,ember:0,slow:1.2},
 {vx:2600,ch:2100,w:9,out:340,rings:3,rays:28,shake:12,flip:540,bolt:6,beam:1,ember:0,slow:1.3},
 {vx:3600,ch:2600,w:11,out:420,rings:4,rays:32,shake:16,flip:900,bolt:8,beam:1,ember:1,slow:1.5}];
let BOLTS=[],EMB=false,BEAM=null;
function strike(c){const W=innerWidth/2,H=innerHeight*.42-20;let x=W+(Math.random()-.5)*innerWidth*.8,y=-20,pts=[[x,y]];const N=14;for(let k=1;k<=N;k++){const t=k/N;pts.push([x+(W-x)*t+(Math.random()-.5)*50*(1-t),y+(H-y)*t])}BOLTS.push({pts,t:0,c});R.push({t:0,d:.35,r0:10,r1:90,c:'#fff',w:8});const b=document.querySelector('#oxr-stage .blw');if(b)b.animate([{filter:'brightness(3)'},{filter:'brightness(1)'}],{duration:280})}
function bolt(c){const W=innerWidth/2,H=innerHeight*.42,a=Math.random()*7,L=Math.max(innerWidth,innerHeight)*.7;let x=W,y=H,pts=[[x,y]];for(let k=0;k<12;k++){x+=Math.cos(a)*L/12+(Math.random()-.5)*40;y+=Math.sin(a)*L/12+(Math.random()-.5)*40;pts.push([x,y])}BOLTS.push({pts,t:0,c})}
const _loop=loop;
function shake(px,ms){const el=$('stage');if(!px)return;el.animate(Array.from({length:10},(_,k)=>({transform:`translate(${(Math.random()-.5)*px*(1-k/10)}px,${(Math.random()-.5)*px*(1-k/10)}px)`})).concat([{transform:'none'}]),{duration:ms||500})}

function vortex(c,c2,n){for(let k=0;k<n;k++){const r=140+Math.random()*220;P.push({sp:1,a:Math.random()*7,r,w:.05+Math.random()*.06,k:.975+Math.random()*.012,x:0,y:0,s:1.5+Math.random()*3,c:k%3?c:(k%2?c2:'#fff'),l:1.6,L:1.6})}}
async function rankUp(from,to,p0,p1){mount();busy=true;SKIP=false;const st=$('stage'),card=$('card'),ff=$('ff'),fb=$('fb'),tt=$('tt'),o=T[from],n=T[to],e=E[to];
 [card,tt,$('scene'),st].forEach(x=>x.getAnimations().forEach(a=>a.cancel()));const info=$('info');info.getAnimations().forEach(a=>a.cancel());ff.innerHTML=faceHTML(from);fb.innerHTML=faceHTML(to);info.innerHTML=infoHTML(from,p0);liveStart(ff);liveStart(fb);info.querySelector('.pw').style.opacity=0;tt.style.opacity=0;$('tm').style.opacity=0;
 st.style.background=`radial-gradient(circle at 50% 45%,${n.c[0]}cc 0%,#07080c ${60+to*3}%),#07080c`;st.classList.add('on');P=[];R=[];R.rays=null;BOLTS=[];EMB=false;BEAM=null;run=true;loop();
 A($('scene'),[{transform:'scale(.6) translateY(40px)',opacity:0},{transform:'scale(1) translateY(0)',opacity:1}],{duration:600});
 await wait(450);if(SKIP)return end(to);play('c'+to,1);
 const bd=ff.querySelector('.bd');A(bd,[{transform:'scale(1)',filter:'brightness(1)'},{transform:'scale(1.06) rotate(-2deg)',filter:'brightness(1.6) drop-shadow(0 0 12px '+o.c[3]+')',offset:.5},{transform:'scale(1.12) rotate(2deg)',filter:'brightness(2.6) drop-shadow(0 0 30px '+n.c[3]+')'}],{duration:e.ch,easing:'ease-in'});
 const step=e.ch/e.w;for(let k=0;k<e.w;k++){inward(n.c[3],14+to*3);if(e.shake&&k>e.w/2)shake(e.shake*.4,step);if(e.bolt&&k>e.w-3)bolt(n.c[3]);if(to>=5&&k%2)strike(to===7?'#ffd27a':n.c[3]);await wait(step);if(SKIP)return end(to)}
 shards(o.c);R.push({t:0,d:.7,r0:40,r1:420,c:'#fff',w:14});A(bd,[{filter:'brightness(2.6)'},{filter:'brightness(1.4) drop-shadow(0 0 24px '+n.c[3]+')'}],{duration:400});shake(e.shake,600);
 A($('fl2'),[{opacity:to>=5?.9:.5},{opacity:0}],{duration:500});
 if(e.vx){const sc=$('scene'),steps=Math.round(e.vx/150);A(sc,[{transform:'scale(1)'},{transform:`scale(${.9-to*.02}) rotate(${to%2?-6:6}deg)`,offset:.5},{transform:'scale(1)'}],{duration:e.vx,easing:'ease-in-out'});
  for(let k=0;k<steps;k++){vortex(n.c[3],n.c[2],10+to*4);if(to>=5&&k%3===0)strike(n.c[3]);if(k%4===0)R.push({t:0,d:.6,r0:240,r1:30,c:n.c[2],w:4});if(to>=6&&k%5===0)shake(e.shake*.5,300);await wait(150);if(SKIP)return end(to)}
  R.push({t:0,d:.5,r0:20,r1:300,c:'#fff',w:18});}
 await wait(120);play('x'+to,1);
 const fl=e.flip,dur=900*e.slow*(fl>180?1.4:1);A(card,[{transform:'rotateY(0deg) scale(1)'},{transform:`rotateY(${fl+20}deg) scale(${1.1+to*.02})`,offset:.78},{transform:`rotateY(${fl}deg) scale(1)`}],{duration:dur,easing:'cubic-bezier(.5,0,.2,1)'});
 setTimeout(()=>{const rk=info.querySelector('.rk');rk.textContent=n.n;rk.style.color=n.c[3];A(rk,[{transform:'scale(1.8)',opacity:0,letterSpacing:'.8em'},{transform:'scale(1)',opacity:1,letterSpacing:'.3em'}],{duration:600})},dur*.6);
 if(e.beam)BEAM={t:0,c:n.c[3]};if(e.ember)EMB=true;
 A(fb.querySelector('.bd img,.bd .bsv'),[{filter:'brightness(3) saturate(0)',transform:'scale(.7)'},{filter:'brightness(1.6)',transform:'scale(1.08)',offset:.6},{filter:'brightness(1)',transform:'scale(1)'}],{duration:1100,delay:dur*.45});
 await wait(dur*.8);if(SKIP)return end(to);play('f'+to,1);boom();shake(e.shake*1.3,800);
 for(let k=0;k<e.rings;k++)R.push({t:-k*.15,d:1+k*.2,r0:60,r1:420+k*120,c:k%2?n.c[2]:n.c[3],w:20-k*3});if(e.rays)R.rays={t:0,d:3+to*.3,c:n.c[3],n:e.rays};outward([n.c[3],n.c[2],'#fff'],e.out);for(let k=0;k<e.bolt;k++)setTimeout(()=>k%2?strike('#fff'):bolt(n.c[3]),k*120);
 A(fb.querySelector('.bd'),[{transform:'scale(1.4)'},{transform:'scale(.95)',offset:.6},{transform:'scale(1)'}],{duration:700});
 $('tn').textContent=n.n;$('tn').style.color=n.c[3];$('tn').style.fontSize=(34+to*3)+'px';const nx=T[to+1];$('tm').textContent=nx?L.miss(fmt(nx.p-p1),nx.n):L.top;
 A(tt,[{opacity:0,transform:'translateY(20px) scale(.8)',letterSpacing:'.5em'},{opacity:1,transform:'translateY(0) scale(1)',letterSpacing:'.06em'}],{duration:800*e.slow,delay:150});
 await wait(1400+to*150);if(SKIP)return end(to);const pw0=info.querySelector('.pw');pw0.outerHTML=infoHTML(to,p1).match(/<div class="pw">.*$/)[0].replace(/<\/div>$/,'');const pw=info.querySelector('.pw'),cnt=info.querySelector('.cnt');cnt.textContent=fmt(p0);A(pw,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:500});A($('tm'),[{opacity:0},{opacity:1}],{duration:500,delay:300});
 const t0=performance.now();(function roll(){const k=Math.min(1,(performance.now()-t0)/1300);cnt.textContent=fmt(p0+(p1-p0)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(roll)})();try{const c=ac(),o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(660,c.currentTime);o.frequency.exponentialRampToValueAtTime(1320,c.currentTime+1.2);g.gain.setValueAtTime(.04,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+1.3);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+1.4)}catch(x){}
 await wait(2600+to*200);end(to)}
function end(to){const st=$('stage');A(st,[{opacity:1},{opacity:0}],{duration:400}).onfinish=()=>{st.classList.remove('on');st.getAnimations().forEach(a=>a.cancel());run=false;busy=false;if(DONE){const d=DONE;DONE=null;d()}}}

function mount(){if($('stage'))return;document.body.insertAdjacentHTML('beforeend','<div id="oxr-stage" role="dialog" aria-modal="true" aria-label="'+L.up+'"><canvas id="oxr-fx"></canvas><div id="oxr-fl2" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:4"></div><button id="oxr-skip">'+L.skip+'</button><div class="scene" id="oxr-scene"><div class="card" id="oxr-card"><div class="face front" id="oxr-ff"></div><div class="face back" id="oxr-fb"></div></div><div class="info" id="oxr-info"></div></div><div class="title" id="oxr-tt"><small>'+L.up+'</small><b id="oxr-tn"></b><div class="ms" id="oxr-tm"></div></div></div>');
 cv=$('fx');cx=cv.getContext('2d');fit();$('skip').onclick=()=>{SKIP=true;end(CUR)}}
let CUR=0;
function bar(i,p){const t=T[i],nx=T[i+1],w=nx?Math.max(3,(p-t.p)/(nx.p-t.p)*100):100;return '<div class="rkbar t'+i+'"><i style="width:'+w+'%"></i><span class="tip" style="left:'+w+'%"></span></div><div class="rkmiss">'+(nx?L.miss('<b>'+fmt(nx.p-p)+'</b>',esc(nx.n)):L.top)+'</div>'}
window.OXR={T,tierOf,live,start:liveStart,fmt,bar,
 badge:i=>badge(i),
 me(name,p){const i=tierOf(p);return '<div class="rkme"><div class="bd">'+live(i)+'</div><div class="nm"><b>'+esc(name)+'</b><small style="color:'+T[i].c[3]+'">'+esc(T[i].n)+' · '+fmt(p)+' '+L.pts+'</small>'+bar(i,p)+'</div></div>'},
 ladder(rows,me,short){const k=(me||'').trim().toLowerCase(),nm=n=>short?String(n).split(/\s+/).map((w,i)=>i?w[0]+'.':w).join(' '):n;return rows.map((x,j)=>{const t=tierOf(x.pts);return '<div class="lr r'+t+((x.name||'').trim().toLowerCase()===k?' you':'')+'"><span class="p">'+(j+1)+'</span><span class="bd">'+badge(t)+'</span><span class="n"><b>'+esc(nm(x.name))+'</b><small>'+esc(T[t].n)+'</small></span><span class="pt">'+fmt(x.pts)+'</span></div>'}).join('')},
 tiers(){return '<div class="rktiers">'+T.map((t,i)=>'<div>'+badge(i)+esc(t.n)+'<br>'+fmt(t.p)+'</div>').join('')+'</div>'},
 up(from,to,p0,p1,name){return new Promise(res=>{if(busy||to<=from)return res();NAME=name||'';CUR=to;DONE=res;try{ac().resume()}catch(e){}rankUp(from,to,p0,p1)})},
 mute(v){MUTE=!!v}};
})();
