/* Oxivo bewegte Kacheln – erzeugt von tools/kunde/apply_k5.py */
/* Kachelbild aus einzelnen Teilen, die sich ruhig bewegen. K5(el, name, i) */
(()=>{
const F={ROT:['#e9788d','#a51f3c'],ORA:['#f2a062','#b44e10'],TUE:['#43bfae','#0b5f56'],LIL:['#9f88ec','#4f31a8'],BLA:['#79a5f2','#2b5abb'],GRU:['#74c488','#1b6a32'],PIN:['#e288ca','#8c2876'],NAV:['#5672a6','#1c2f58'],SLA:['#8d9cb2','#3f4e69'],GOL:['#d9b45c','#8a6212']};
const C={f_karten:'LIL',f_video:'ORA',f_pruef:'BLA',f_stand:'NAV',f_risiko:'TUE',f_battle:'ROT',c_tests:'TUE',c_bp:'NAV',c_energie2:'ORA',c_prinzip:'BLA',c_geraet2:'NAV',c_anatomie:'LIL',c_kraftdia:'LIL',c_wahl:'PIN',c_ls:'GRU',c_rechnen:'ORA',
c_bsolo:'BLA',c_bzwei:'TUE',c_bduell:'ROT',c_blive:'LIL',c_turnier:'NAV',c_schaetz:'BLA',c_paare:'TUE',c_fehler:'ROT',c_gate:'SLA',c_ablauf:'BLA',c_uebersicht:'LIL',c_an_bew:'TUE',c_an_geg:'PIN',c_an_mus:'LIL',c_an_tre:'NAV',c_an_wer:'ORA',
c_an_quiz:'ROT',c_gespraech:'BLA',c_grafik:'GRU',c_kwissen:'BLA',c_kpraxis:'GRU',c_krechnen:'LIL',c_kr1rm:'NAV',c_krpct:'NAV',c_krcmj:'LIL',c_krseite:'TUE',c_krlsbew:'GRU',c_krlsbmi:'GRU',c_kurs:'BLA',c_alle:'SLA',g_testen:'GRU',g_vorsicht:'GOL',g_anders:'BLA',g_nicht:'ROT',c_kkraft:'NAV'};
const E='cubic-bezier(.45,.05,.25,1)',o='50% 50%',u='50% 100%';
const z=(...k)=>k.map(([t,x=0,y=0,r=0,s=1,a=1])=>({offset:t,transform:`translate(${x}%,${y}%) rotate(${r}deg) scale(${s})`,opacity:a,easing:E}));
const wachs=(a)=>[{offset:0,transform:'scaleY(1)',easing:E},{offset:a,transform:'scaleY(.18)',easing:E},{offset:a+.16,transform:'scaleY(1.06)',easing:E},{offset:a+.21,transform:'scaleY(1)'},{offset:1,transform:'scaleY(1)'}];
const puls=(a,s=1.16)=>z([0],[a],[a+.05,0,0,0,s],[a+.12],[1]);
const schlag=z([0],[.1],[.13,0,0,0,1.09],[.17],[.21,0,0,0,1.06],[.27],[.5],[.53,0,0,0,1.09],[.57],[.61,0,0,0,1.06],[.67],[1]);
const blitz=z([0],[.3],[.34,0,-3,-5,1.26],[.38,0,0,4,.96],[.42,0,0,0,1.12],[.5],[1]);
const wink=(r=6,a=.3)=>z([0],[a],[a+.07,0,0,-r],[a+.16,0,0,r],[a+.24,0,0,-r*.5],[a+.32],[1]);
const zeig=z([0],[.3],[.36,0,-9,-6,1.08],[.44,0,2,4],[.52],[1]);
// Name → je Teil [Teil, Schritte, Drehpunkt]
const M={
f_pruef:[[1,z([0],[.2,-55,6,4],[.27,-20,3,-3],[.34,-55,13,4],[.41,-20,10,-3],[.5,-55,20,4],[.57,-20,17,-3],[.7],[1]),u]],
f_stand:[[0,z([0],[.12],[.5,0,0,360],[1,0,0,360]),o],[3,wachs(.12),u],[2,wachs(.18),u],[1,wachs(.24),u]],
f_battle:[[0,z([0],[.22,-9],[.32,13,0,5],[.42,-4],[.52],[1]),u],[1,z([0],[.22,9],[.32,-13,0,-5],[.42,4],[.52],[1]),u],[2,blitz,o]],
c_tests:[[0,schlag,o],[1,wink(7,.62),'50% 60%']],
c_prinzip:[[1,[{offset:0,clipPath:'inset(-10% 0 -10% 0)',transform:'none',easing:E},{offset:.12,clipPath:'inset(-10% 100% -10% 0)',transform:'none',easing:E},{offset:.4,clipPath:'inset(-10% 0 -10% 0)',transform:'none',easing:E},{offset:.46,clipPath:'inset(-10% 0 -10% 0)',transform:'translate(3%,-5%)',easing:E},{offset:.54,clipPath:'inset(-10% 0 -10% 0)',transform:'none'},{offset:1,clipPath:'inset(-10% 0 -10% 0)',transform:'none'}],o]],
c_kraftdia:[[0,z([0],[.15],[.28,0,-9,-4],[.42],[1]),o],[3,wachs(.16),u],[2,wachs(.22),u],[1,wachs(.28),u]],
c_ls:[[0,wink(5,.2),u],[1,schlag,o]],
c_rechnen:[[1,puls(.3),o],[2,puls(.3),o],[3,puls(.3),o]],
c_bsolo:[[1,z([0],[.25],[.45,0,0,144,1.2],[.6,0,0,144],[1,0,0,144]),o]],
c_bzwei:[[0,wink(4,.45),o],[1,z([0],[.2],[.26,0,-10],[.32],[1]),u],[2,z([0],[.34],[.4,0,-10],[.46],[1]),u]],
c_bduell:[[1,z([0],[.24,-4,0,-3],[.33,7,0,4],[.45],[1]),u],[0,z([0],[.24,4,0,3],[.33,-7,0,-4],[.45],[1]),u],[2,blitz,o]],
c_blive:[[0,blitz,o],...[[3,.3],[4,.3],[1,.36],[2,.36]].map(([t,a])=>[t,[{offset:0,opacity:1,transform:'none'},{offset:a-.06,opacity:1,transform:'none',easing:E},{offset:a,opacity:.15,transform:'scale(.86)',easing:E},{offset:a+.1,opacity:1,transform:'scale(1.12)',easing:E},{offset:a+.2,opacity:1,transform:'none'},{offset:1,opacity:1,transform:'none'}],o])],
c_turnier:[[0,z([0],[.25],[.36,0,-1,0,1.04],[.5],[1]),u],[2,wink(8,.26),'100% 100%'],[1,wink(-8,.26),'0% 100%']],
c_paare:[[0,z([0],[.2],[.36,7.5,0,0],[.62,7.5,0,0],[.78],[1]),o],[1,z([0],[.2],[.36,-7.5,0,0],[.62,-7.5,0,0],[.78],[1]),o]],
c_ablauf:[[0,z([0],[.16],[.26,0,107],[.38,0,107],[.5],[1]),o],[1,z([0],[.16],[.26,0,-107],[.38,0,-107],[.5],[1]),o],[2,puls(.5,1.05),o]],
c_an_bew:[[0,wink(3,.25),'30% 60%'],[1,z([0],[.25],[.35,0,0,16],[.47,0,0,-10],[.58],[1]),'-20% 90%']],
c_an_mus:[[1,zeig,o],[2,puls(.42,1.3),o]],
c_an_tre:[[1,z([0],[.14,-105,-150],[.34,-105,-150],[.46,-10,-165],[.6,-10,-165],[.76],[1]),o]],
c_an_quiz:[[0,wink(6,.2),o],[1,zeig,o],[2,puls(.42,1.3),o]],
c_kwissen:[[0,wink(3,.2),u],...[5,3,1,2,4].map((t,i)=>[t,puls(.2+i*.045,1.4),o])],
c_kpraxis:[[1,wink(10,.3),'80% 10%']],c_krechnen:[[1,z([0],[.25],[.4,0,-7,8],[.55],[1]),u]],
c_krpct:[[0,z([0],[.12],[.5,0,0,360],[1,0,0,360]),o],[1,puls(.5),o],[2,puls(.5),o],[3,puls(.5),o]],
c_krcmj:[[0,[{offset:0,transform:'none',transformOrigin:u,easing:E},{offset:.2,transform:'none',easing:E},{offset:.28,transform:'translateY(6%) scale(1.04,.9)',easing:'cubic-bezier(.1,.7,.3,1)'},{offset:.4,transform:'translateY(-7%)',easing:'cubic-bezier(.6,0,.9,.4)'},{offset:.51,transform:'translateY(5%) scale(1.03,.93)',easing:E},{offset:.6,transform:'none'},{offset:1,transform:'none'}],u],[1,z([0],[.28],[.4,0,-14],[.52],[1]),o]],
c_alle:[[2,puls(.2,1.12),o],[3,puls(.26,1.12),o],[1,puls(.32,1.12),o],[0,puls(.38,1.12),o]],
g_vorsicht:[[0,wink(4,.25),u]],g_anders:[[1,wink(6,.45),'50% 60%'],[2,z([0],[.25],[.33,28],[.41,-6],[.5],[1]),o]],c_kkraft:[[0,z([0],[.2],[.32,0,-8,-3],[.46],[1]),u],[1,blitz,o]],
g_testen:[[0,wink(5,.2),'50% 60%'],[1,puls(.42,1.22),o]]};
// einteilige Bilder: ruhiges Drehen im Raum
const DREH=[0,.2,.38,.58,.76,1].map((t,i)=>({offset:t,transform:['none','none','rotateY(-20deg) rotateZ(-2deg) scale(1.04)','rotateY(18deg) rotateZ(2deg) scale(1.04)','none','none'][i],easing:E}));
const EIGEN={c_kr1rm:z([0],[.2],[.36,0,-12,-3],[.56,0,-12,3],[.7],[1]),c_krseite:wink(4,.25),c_krlsbew:z([0],[.2],[.3,-6,-8,-9],[.42,5,0,3],[.54],[1]),c_gate:puls(.3,1.06),c_energie2:z([0],[.2,0,0,0,1.03],[.3,0,0,-2,1.06],[.4,0,0,2,1.02],[.5,0,0,-1,1.05],[.65],[1]),f_risiko:schlag,c_fehler:wink(4,.25)};
const DAUER=5600;
const T={"f_karten":{"w":448,"h":307,"t":[[0,0,448,307]]},"f_video":{"w":396,"h":294,"t":[[0,0,396,294]]},"f_pruef":{"w":371,"h":361,"t":[[0,15,245,335],[280,0,91,361]]},"f_stand":{"w":454,"h":267,"t":[[0,0,262,267],[399,54,55,205],[334,105,57,154],[270,165,57,94]]},"f_risiko":{"w":332,"h":381,"t":[[0,0,332,381]]},"f_battle":{"w":431,"h":269,"t":[[0,16,167,253],[263,15,168,254],[166,0,111,228]]},"c_tests":{"w":470,"h":272,"t":[[0,34,270,238],[270,0,200,272]]},"c_bp":{"w":437,"h":258,"t":[[0,0,437,258]]},"c_energie2":{"w":323,"h":385,"t":[[0,0,323,385]]},"c_prinzip":{"w":401,"h":365,"t":[[0,134,401,231],[38,0,316,213]]},"c_geraet2":{"w":353,"h":433,"t":[[0,0,353,433]]},"c_anatomie":{"w":381,"h":421,"t":[[0,0,381,421]]},"c_kraftdia":{"w":466,"h":282,"t":[[0,0,395,194],[408,126,58,154],[342,179,60,103],[275,221,59,61]]},"c_wahl":{"w":402,"h":386,"t":[[0,0,402,386]]},"c_ls":{"w":465,"h":324,"t":[[0,0,248,324],[262,116,203,184]]},"c_rechnen":{"w":432,"h":323,"t":[[0,0,237,323],[272,100,146,178],[344,191,88,91],[258,93,91,92]]},"c_bsolo":{"w":345,"h":380,"t":[[0,64,228,316],[185,0,160,156]]},"c_bzwei":{"w":449,"h":333,"t":[[137,0,180,333],[0,124,128,197],[323,124,126,198]]},"c_bduell":{"w":465,"h":287,"t":[[276,1,189,285],[0,2,187,285],[173,0,121,247]]},"c_blive":{"w":388,"h":286,"t":[[124,0,138,286],[0,33,85,224],[302,33,86,225],[57,72,65,145],[265,72,65,145]]},"c_turnier":{"w":477,"h":353,"t":[[68,0,344,353],[331,77,146,237],[0,76,150,238]]},"c_schaetz":{"w":417,"h":391,"t":[[0,0,417,391]]},"c_paare":{"w":447,"h":251,"t":[[0,1,218,250],[221,0,226,247]]},"c_fehler":{"w":436,"h":361,"t":[[0,0,436,361]]},"c_gate":{"w":282,"h":386,"t":[[0,0,282,386]]},"c_ablauf":{"w":303,"h":383,"t":[[0,0,303,125],[0,129,303,125],[0,259,303,124]]},"c_uebersicht":{"w":465,"h":295,"t":[[0,0,465,295]]},"c_an_bew":{"w":362,"h":380,"t":[[0,0,362,380],[117,35,164,192]]},"c_an_geg":{"w":377,"h":403,"t":[[0,0,377,403]]},"c_an_mus":{"w":327,"h":454,"t":[[0,0,169,454],[186,70,141,173],[217,248,60,62]]},"c_an_tre":{"w":432,"h":422,"t":[[0,0,432,422],[302,295,54,52]]},"c_an_wer":{"w":374,"h":439,"t":[[0,0,374,439]]},"c_an_quiz":{"w":400,"h":362,"t":[[0,0,224,362],[238,60,162,182],[283,254,65,65]]},"c_gespraech":{"w":422,"h":302,"t":[[0,0,422,302]]},"c_grafik":{"w":378,"h":318,"t":[[0,0,378,318]]},"c_kwissen":{"w":380,"h":421,"t":[[78,88,221,333],[176,0,30,75],[270,49,61,60],[52,48,60,59],[310,155,70,36],[0,155,67,35]]},"c_kpraxis":{"w":428,"h":376,"t":[[0,0,244,376],[242,184,186,184]]},"c_krechnen":{"w":404,"h":311,"t":[[0,0,229,311],[227,57,177,252]]},"c_kr1rm":{"w":447,"h":328,"t":[[0,0,447,328]]},"c_krpct":{"w":362,"h":365,"t":[[0,0,362,365],[130,124,97,126],[181,187,66,65],[110,122,66,64]]},"c_krcmj":{"w":330,"h":406,"t":[[0,0,226,346],[211,88,119,207],[7,356,175,50]]},"c_krseite":{"w":419,"h":347,"t":[[0,0,419,347]]},"c_krlsbew":{"w":413,"h":268,"t":[[0,0,413,268]]},"c_krlsbmi":{"w":347,"h":350,"t":[[0,0,347,350]]},"c_kurs":{"w":390,"h":301,"t":[[0,0,390,301]]},"c_alle":{"w":316,"h":312,"t":[[0,164,145,148],[169,164,147,148],[0,0,145,149],[169,0,147,149]]},"g_testen":{"w":468,"h":364,"t":[[0,0,272,364],[288,141,180,181]]},"g_vorsicht":{"w":691,"h":613,"t":[[0,0,691,613]]},"g_anders":{"w":893,"h":505,"t":[[0,2,326,496],[500,0,393,505],[337,186,160,163]]},"g_nicht":{"w":639,"h":629,"t":[[0,0,639,629]]},"c_kkraft":{"w":803,"h":657,"t":[[0,0,488,657],[544,152,259,439]]}};const V='/media/ka/t/',gesehen=new Set(),t0=document.timeline?document.timeline.currentTime||0:0;
// Bild bauen: el = Element mit fester Grösse; still = ohne Bewegung (für die Standbilder)
function bau(el,n,i,still,anteil){const d=T[n],f=F[C[n]];el.classList.add('k5p');el.style.setProperty('--a',f[0]);el.style.setProperty('--b',f[1]);
 const W=el.clientWidth,H=el.clientHeight,k=Math.min((anteil||.78)*H/d.h,(anteil?.52:.64)*W/d.w),b=document.createElement('ox-i'),s=document.createElement('ox-i'),A=[];b.className='k5i';s.className='k5s';b.style.width=d.w*k+'px';b.style.height=d.h*k+'px';s.style.width=d.w*k*.86+'px';
 const neu=!still&&!gesehen.has(n);gesehen.add(n);
 d.t.forEach((t,j)=>{const q=document.createElement('ox-i'),m=document.createElement('img');q.className='k5t';q.style.cssText=`left:${t[0]/d.w*100}%;top:${t[1]/d.h*100}%;width:${t[2]/d.w*100}%;height:${t[3]/d.h*100}%`;m.alt='';m.decoding='async';m.src=(window.K5V||V)+n+'_'+j+'.webp';q.append(m);b.append(q);
  if(neu)m.animate([{opacity:0,transform:'translateY(26%) scale(.72)'},{opacity:1,transform:'translateY(-4%) scale(1.04)',offset:.7},{opacity:1,transform:'none'}],{duration:560,delay:60+(i%8)*60+j*60,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'})});
 el.append(s,b);
 if(!still)(M[n]||(d.t.length===1?[[0,EIGEN[n]||DREH,o]]:[])).forEach(([t,kf,or])=>{const S=b.children[t];S.style.transformOrigin=or;const a=S.animate(kf,{duration:DAUER,iterations:Infinity});a.startTime=t0+(i*1130)%2300-(neu?0:0);A.push(a)});
 return A}
window.K5bau=bau;window.K5N=Object.keys(T);if(window.K5V)return;
// App: jede Kachel, deren Bild (--kv) aus media/ka/l/ kommt, bekommt das bewegte Bild über das Standbild gelegt. Nur solange sie sichtbar ist.
const SEL='#cards .scifold,#sci .scifold,#cards .lkmore .lklink,#lkex .exst button,#gatex .gxopts button,#bt .btseg.b4 button,#bt .btkat button,#bt .btg.bt2,#bt .bttag,#bt .btta button,.md-lern .mdb,.md-lern #lsbox>summary',RAUM='#cards,#sci,#lkex,#gatex,#bt,.md-lern',ruhig=matchMedia('(prefers-reduced-motion:reduce)');
const st=document.createElement('style');st.textContent="ox-k5{position:absolute;display:block;overflow:hidden;pointer-events:none;isolation:isolate;contain:strict;background:linear-gradient(150deg,var(--a),var(--b))}ox-k5:before{content:'';position:absolute;inset:0;background:radial-gradient(75% 95% at 50% 34%,rgb(255 255 255/.34),transparent 70%),linear-gradient(180deg,transparent 60%,rgb(0 0 0/.16))}ox-k5:after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 1px 0 rgb(255 255 255/.35),inset 0 0 0 1px rgb(255 255 255/.08)}ox-k5 ox-i,ox-k5 img{margin:0;padding:0;border:0;max-width:none}ox-k5 .k5s{position:absolute;left:50%;bottom:7%;width:auto;height:9%;border-radius:50%;background:radial-gradient(closest-side,rgb(0 0 0/.34),transparent);transform:translateX(-50%)}ox-k5 .k5i{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);perspective:600px}ox-k5 .k5t{position:absolute;display:block}ox-k5 img{position:absolute;display:block;left:0;top:0;width:100%;height:100%;filter:drop-shadow(0 2px 3px rgb(0 0 0/.22))}ox-k5.k5lk :is(.k5i,.k5s){left:42%}.k5da:not(#y#y#y#y#y#y):before,.k5da:is(.btgi,.sico):not(#y#y#y#y#y#y){background-size:0 0!important}";document.head.appendChild(st);
const io=new IntersectionObserver(L=>L.forEach(x=>{const e=x.target;if(!e.isConnected){io.unobserve(e);return}x.isIntersecting?zeig5(e):weg(e)}),{rootMargin:'40px'});
let nr=0;
function weg(e){const k=e._k5;if(k){k.remove();e._k5=null}e.querySelectorAll('.k5da').forEach(x=>x.classList.remove('k5da'));e.classList.remove('k5da')}
function zeig5(e){if(ruhig.matches||e._k5&&e._k5.isConnected)return;weg(e);
 let box=e,ps=':before',g=getComputedStyle(e,ps),m=/\/l\/(\w+)\.webp/.exec(g.content==='none'?'':g.backgroundImage);
 if(!m){box=e.querySelector('.btgi,.sico');if(!box)return;ps=null;g=getComputedStyle(box);m=/\/l\/(\w+)\.webp/.exec(g.backgroundImage);if(!m||g.display==='none')return}
 if(!T[m[1]])return;const w=parseFloat(g.width),h=parseFloat(g.height);if(!(w>40&&h>24))return;
 const k=document.createElement('ox-k5');k.setAttribute('aria-hidden','true');k.style.width=w+'px';k.style.height=h+'px';k.style.borderRadius=g.borderRadius;
 if(ps){const c=getComputedStyle(e);if(c.position==='static')e.style.position='relative';k.style.left=parseFloat(c.paddingLeft)+'px';k.style.top=(/^(inline-)?(flex|grid)$/.test(c.display)&&(c.flexDirection==='row'&&c.display.includes('flex'))?(e.clientHeight-h)/2:parseFloat(c.paddingTop))+'px'}else{if(getComputedStyle(box).position==='static')box.style.position='relative';k.style.left=k.style.top='0'}
 if(e.classList.contains('btg'))k.className='k5lk';
 box.insertBefore(k,box.firstChild);e._k5=k;bau(k,m[1],nr++%8);box.classList.add('k5da')}
let dran=0;function such(){dran=0;document.querySelectorAll(SEL).forEach(e=>{if(!e._k5o){e._k5o=1;io.observe(e)}else if(!e._k5||!e._k5.isConnected){io.unobserve(e);io.observe(e)}})}
const plan=()=>{if(!dran)dran=setTimeout(such,90)};
new MutationObserver(L=>{for(const x of L){const t=x.target;if(t.closest&&!t.closest('ox-k5')&&(t.closest(RAUM)||x.addedNodes.length&&[...x.addedNodes].some(y=>y.nodeType===1&&y.tagName!=='OX-K5'&&(y.matches(RAUM)||y.querySelector&&y.querySelector(RAUM)))||x.type==='attributes'&&t.matches(RAUM))){plan();return}}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{document.querySelectorAll(SEL).forEach(weg);plan()},250)});ruhig.addEventListener&&ruhig.addEventListener('change',()=>{document.querySelectorAll(SEL).forEach(weg);plan()});plan();
})();
