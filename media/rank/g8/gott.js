/* Rang «Gottheit»: Verwandlung, gezeichnet als reine Funktion der Zeit t (Sekunden), Ton media/rank/g8/gott.mp3. Wird von rank.js bei Bedarf geladen. */
(function(){
const TAU=Math.PI*2,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,pr=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-x,3),ei=x=>x*x*x,eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,back=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const el=x=>x<=0?0:x>=1?1:1+Math.pow(2,-9*x)*Math.sin((x*9-.75)*TAU/3)*-1;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
/* Bühne: 720 breit gedacht, wächst mit dem Bildschirm (Handy hoch, PC breit) */
let W=720,H=1280,CX=360,CY=520,K=1,SC=1,NM=['LEGENDE','GOTTHEIT'],SUB='',PT='',FROM=7,LT=false;
/* Zeitplan, auf die Musik gelegt */
const Z={hit1:4.45,boom:13.1,core:14.4,suck:16.1,imp:16.95,wing:17.35,snap:19.2,crown:21.4,name:21.75,sweep:23.5,end:29.7};
const BEATS=[.5,2.0,3.4,14.75,16.0];
const beat=t=>{let b=0;for(const x of BEATS)for(const[d,k]of[[0,1],[.23,.65]]){const u=t-x-d;if(u>0&&u<.6)b=Math.max(b,k*Math.exp(-u*7))}return b};
let I={},S={};
function mk(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
function glow(r,g,b){return mk(128,128,x=>{const q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,`rgba(${r},${g},${b},1)`);q.addColorStop(.18,`rgba(${r},${g},${b},.55)`);q.addColorStop(.45,`rgba(${r},${g},${b},.16)`);q.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=q;x.fillRect(0,0,128,128)})}
const LOW=['176,122,72','205,138,79','215,224,234','240,194,59','127,214,205','127,176,255','169,140,240'];
/* Splitter der Legende */
const SH=[];(function(){const R=[0,.2,.4,.66],N=[5,9,12];for(let k=0;k<3;k++){const n=N[k],o=rnd()*TAU;const J=[];for(let i=0;i<n;i++)J.push((rnd()-.5)*.35/n*TAU);
 for(let i=0;i<n;i++){const a0=o+i/n*TAU+J[i],a1=o+(i+1)/n*TAU+J[(i+1)%n];const P=k?[[a0,R[k]],[(a0+a1)/2,R[k]*1.05],[a1,R[k]],[a1,R[k+1]],[(a0+a1)/2,R[k+1]*1.05],[a0,R[k+1]]]:[[0,0],[a1,R[1]],[(a0+a1)/2,R[1]*1.05],[a0,R[1]]];
  const pts=P.map(([a,r])=>[Math.cos(a)*r,Math.sin(a)*r]);let mx=0,my=0;pts.forEach(p=>{mx+=p[0]/pts.length;my+=p[1]/pts.length});
  SH.push({pts,mx,my,a:Math.atan2(my,mx),d:mix(.55,1.5,rnd()),rot:(rnd()-.5)*5,fl:rnd()*TAU,z:mix(.75,1.5,rnd()),on:mix(5,12.4,(k+rnd())/3.2)})}}})();
const EMB=[...Array(150)].map(()=>({x:rnd(),y:rnd(),s:mix(.5,1.7,rnd()),v:mix(.05,.16,rnd()),p:rnd()*TAU}));
const VOR=[...Array(240)].map(()=>({a:rnd()*TAU,r:mix(.35,1,rnd()),t:rnd(),s:mix(.6,2,rnd()),v:mix(.35,.8,rnd())}));
const BUR=[...Array(420)].map(()=>{const a=rnd()*TAU;return{a,v:mix(120,900,Math.pow(rnd(),1.6)),s:mix(.6,2.6,rnd()),l:mix(.9,3.4,rnd()),c:rnd()}});
const FEA=[...Array(26)].map(()=>({x:rnd(),d:mix(0,9,rnd()),v:mix(75,130,rnd()),s:mix(.55,1.25,rnd()),p:rnd()*TAU,w:mix(20,60,rnd())}));
const STA=[...Array(130)].map(()=>({x:rnd(),y:rnd(),s:mix(.5,1.6,rnd()),p:rnd()*TAU}));
const CLO=[...Array(54)].map((_,i)=>({x:rnd(),y:mix(.79,1.03,Math.pow(rnd(),.8)),s:mix(130,300,rnd()),v:(rnd()-.5)*16,o:mix(.45,.95,rnd())}));
function sp(c,s,x,y,r,a){if(a<=.004||r<=0)return;c.globalAlpha=a>1?1:a;c.drawImage(s,x-r,y-r,r*2,r*2);c.globalAlpha=1}
function rays(c,x,y,n,len,rot,a,col,wd){if(a<=.004)return;c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=a;for(let i=0;i<n;i++){const L=len*(.62+.38*Math.sin(i*2.4+rot*3));const q=c.createLinearGradient(0,0,L,0);q.addColorStop(0,`rgba(${col},.75)`);q.addColorStop(.3,`rgba(${col},.32)`);q.addColorStop(1,`rgba(${col},0)`);c.fillStyle=q;const w=wd*(i%2?.55:1);c.beginPath();c.moveTo(0,0);c.lineTo(L,-L*w);c.lineTo(L,L*w);c.fill();c.rotate(TAU/n)}c.restore()}
function ring(c,x,y,r,w,col,a){if(a<=.004||r<=0)return;c.save();c.globalAlpha=a;for(const[k,o]of[[3.4,.16],[1.8,.35],[1,1]]){c.strokeStyle=`rgba(${col},${o})`;c.lineWidth=w*k;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}c.restore()}
const ecg=u=>{const g=(m,s,h)=>h*Math.exp(-Math.pow((u-m)/s,2));return g(.36,.022,.13)-g(.455,.009,.2)+g(.488,.013,1)-g(.522,.011,.36)+g(.63,.032,.2)};
/* Flügel aus Streifen: biegt sich beim Entfalten wie ein echter Flügel */
function wing(c,side,op,flap,sx){const im=side<0?I.wl:I.wr,X0=side<0?437:843,n=44,L=337,st=L/n;let x=0,y=0;c.save();
 for(let i=0;i<n;i++){const s=i/n,lag=cl(op*1.75-s*.75),e=lag<=0?0:lag>=1?1:back(lag);const ph=(1-e)*(1.5-.12*s)+flap*(s*.6+.12);const cs=Math.cos(ph),sn=Math.sin(ph);const w=Math.max(.35,st*cs);
  const px=X0+side*x,py=-y;const src=side<0?X0-(i+1)*st:X0+i*st;
  c.drawImage(im,cl(src-.5,0,1279),0,st+1,720,(side<0?px-w:px)-.5,py,w+1,720);
  if(e<1){c.globalAlpha=(1-e)*.35;c.globalCompositeOperation='lighter';c.drawImage(im,cl(src-.5,0,1279),0,st+1,720,(side<0?px-w:px)-.5,py-14*(1-e),w+1,720);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
  x+=st*cs;y+=st*sn*.55}
 c.restore()}
function txt(c,s,x,y,sz,sp2,col,a){if(a<=0)return;c.save();c.globalAlpha=cl(a);c.font=`800 ${sz}px "DM Sans",Arial,sans-serif`;c.textAlign='left';c.textBaseline='middle';c.letterSpacing=sp2+'px';const w=c.measureText(s).width-sp2;c.fillStyle=col;c.shadowColor='rgba(50,26,0,.75)';c.shadowBlur=9*SC;c.shadowOffsetY=2*SC;c.fillText(s,x-w/2,y);c.restore();return w}

function draw(c,t){
 c.setTransform(SC,0,0,SC,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 const b=beat(t),aft=t>=Z.imp,imp=t-Z.imp;
 /* Himmel */
 const heat=pr(t,0,Z.boom),g=c.createRadialGradient(CX,CY,20,CX,CY,900*K);
 if(!aft){const q=t<Z.boom?1:1-eo(pr(t,Z.boom,Z.boom+1));const r=mix(14,mix(60,150,heat),q),gg=mix(16,mix(16,44,heat),q),bb=mix(44,mix(34,30,heat),q);g.addColorStop(0,`rgb(${r|0},${gg|0},${bb|0})`);g.addColorStop(.5,`rgb(${r*.42|0},${gg*.5|0},${mix(26,bb*.8,q)|0})`);g.addColorStop(1,'rgb(9,8,20)')}
 else{const k=eo(pr(imp,0,2.4));g.addColorStop(0,`rgb(255,${mix(250,226,k)|0},${mix(235,160,k)|0})`);g.addColorStop(.2,`rgb(${mix(255,236,k)|0},${mix(236,178,k)|0},${mix(200,104,k)|0})`);g.addColorStop(.46,`rgb(${mix(240,116,k)|0},${mix(200,104,k)|0},${mix(160,152,k)|0})`);g.addColorStop(.74,`rgb(${mix(170,38,k)|0},${mix(140,58,k)|0},${mix(150,132,k)|0})`);g.addColorStop(1,`rgb(${mix(90,20,k)|0},${mix(80,34,k)|0},${mix(120,92,k)|0})`)}
 c.fillStyle=g;c.fillRect(0,0,W,H);
 /* Kamera */
 let sh=0;for(const[x,k,d]of[[Z.hit1,13,3.2],[Z.boom,24,2.6],[Z.imp,34,1.9],[Z.snap,9,4],[Z.crown,17,3.2]]){const u=t-x;if(u>0)sh+=k*Math.exp(-u*d)}
 if(t>9&&t<Z.boom)sh+=5*ei(pr(t,9,Z.boom));
 let zo=t<Z.boom?1+.13*ei(pr(t,Z.hit1,Z.boom)):!aft?mix(1.13,.94,eo(pr(t,Z.boom,Z.suck)))+.1*ei(pr(t,Z.suck,Z.imp)):1+.22*Math.exp(-imp*2.2);
 zo*=1+b*.012;c.save();c.translate(CX+Math.sin(t*61)*sh,CY+Math.cos(t*53)*sh);c.scale(zo,zo);c.translate(-CX,-CY);
 c.globalCompositeOperation='lighter';
 if(aft){for(const s of STA)sp(c,S.wh,s.x*W,s.y*H*.8,5*s.s,(.25+.35*Math.sin(t*2+s.p))*pr(imp,.6,2)*cl(Math.hypot(s.x*W-CX,s.y*H*.8-CY)/330-.5))
  const k=eo(pr(imp,0,1.2));rays(c,CX,CY,18,mix(300,1050*K,k),t*.07,.42*k+.4*Math.exp(-imp*1.5),'255,232,170',.085);rays(c,CX,CY,11,mix(200,860*K,k),-t*.05+1,.34*k,'255,255,240',.06)}
 else{ /* Glut steigt */
  const ea=t<Z.boom?1:1-pr(t,Z.boom,Z.boom+.8);for(const e of EMB){const y=((e.y-t*e.v*(1+heat))%1+1)%1;sp(c,S.or,e.x*W+Math.sin(t*1.3+e.p)*22,y*H,9*e.s,(.32+.5*heat)*ea*Math.sin(y*Math.PI))}
  if(t>Z.hit1&&t<Z.boom){const k=pr(t,Z.hit1,Z.boom);rays(c,CX,CY,14,mix(260,900*K,k),t*.12,.1+.42*k*k,'255,150,70',.07);
   for(const v of VOR){if(LT&&v.t>.6)continue;const u=(v.t+t*v.v*(.5+k))%1,r=(1-u)*v.r*640,a=v.a+u*2.6+t*.25;sp(c,v.s>1.5?S.wh:S.go,CX+Math.cos(a)*r,CY+Math.sin(a)*r*.92,(5+4*k)*v.s,k*1.1*Math.sin(u*Math.PI))}}}
 c.globalCompositeOperation='source-over';

 /* ---------- Akt 1 und 2: Legende ---------- */
 const E=300;
 if(t<Z.boom){const s=(1+b*.05)*(1+.035*Math.sin(t*1.7))*mix(.82,1,eo(pr(t,0,1.4)))*(1+.05*Math.max(0,Math.sin((t-Z.hit1)*9))*ei(pr(t,8,Z.boom)));
  c.globalCompositeOperation='lighter';sp(c,S.re,CX,CY,E*(1.55+b*.35),.5*pr(t,0,1.2)+b*.3);sp(c,S.go,CX,CY,E*1.7,ei(pr(t,6,Z.boom))*.9);c.globalCompositeOperation='source-over';
  c.save();c.translate(CX,CY+Math.sin(t*1.2)*7*(1-heat));c.scale(s,s);c.globalAlpha=pr(t,0,1);c.drawImage(I.fr,-E,-E,E*2,E*2);c.globalAlpha=1;
  /* Risse */
  if(t>Z.hit1){const M=c;c=S.cr.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,600,600);c.save();c.translate(300,300);c.globalCompositeOperation='lighter';c.lineJoin='round';for(const q of SH){const k=pr(t,q.on-.55,q.on+.5);if(k<=0)continue;const P=q.pts.map(p=>[p[0]*E*1.32,p[1]*E*1.32]);const tot=P.length;for(const[w,col,o]of[[13,'255,130,40',.13],[6,'255,190,90',.3],[2.2,'255,250,225',.95]]){c.strokeStyle=`rgba(${col},${o*(.65+.35*Math.sin(t*14+q.fl))})`;c.lineWidth=w*(.7+heat*.6);c.beginPath();c.moveTo(P[0][0],P[0][1]);for(let i=1;i<tot;i++){const kk=cl(k*tot-i+1);if(kk<=0)break;c.lineTo(mix(P[i-1][0],P[i][0],kk),mix(P[i-1][1],P[i][1],kk))}c.stroke()}}
   c.restore();c.globalCompositeOperation='destination-in';c.drawImage(I.fr,0,0,600,600);c=M;c.globalCompositeOperation='lighter';c.drawImage(S.cr,-300,-300);c.globalCompositeOperation='source-over'}
  c.restore();
  /* die sieben früheren Ränge kreisen und gehen im Kern auf */
  for(let i=0;i<FROM;i++){const a0=5+i*.62,dive=9.1+i*.52;const u=t-a0;if(u<0||t>dive+.7)continue;const inn=eo(pr(u,0,.7)),dv=ei(pr(t,dive,dive+.6));const an=-Math.PI/2+i/FROM*TAU+(t-5)*mix(.55,1.1,heat)+dv*1.6,r=mix(520,292,inn)*(1-dv),x=CX+Math.cos(an)*r,y=CY+Math.sin(an)*r*1.12,z=mix(74,18,dv)*inn;
   c.globalCompositeOperation='lighter';for(let k=1;k<9;k++){const a2=an-k*.055;sp(c,S.low[i],CX+Math.cos(a2)*r,CY+Math.sin(a2)*r*1.12,z*(1-k*.08),.22*inn)}sp(c,S.low[i],x,y,z*1.9,.75*inn);c.globalCompositeOperation='source-over';c.globalAlpha=1-dv*.6;c.drawImage(I['r'+i],x-z,y-z,z*2,z*2);c.globalAlpha=1}
  c.globalCompositeOperation='lighter';for(let i=0;i<FROM;i++){const u=t-(9.1+i*.52+.58);if(u>0&&u<1.1){sp(c,S.low[i],CX,CY,E*(.7+u),.95*Math.exp(-u*4));ring(c,CX,CY,60+u*420,4,LOW[i],Math.exp(-u*3.4))}}
  if(t>Z.hit1){const u=t-Z.hit1;ring(c,CX,CY,80+u*620,7,'255,170,90',Math.exp(-u*2.6))}
  c.globalCompositeOperation='source-over'}
 /* ---------- Akt 3: Stille ---------- */
 if(t>=Z.boom&&!aft){const u=t-Z.boom,ou=eo(cl(u/2.6)),su=ei(pr(t,Z.suck,Z.imp)),li=pr(t,Z.boom+.3,Z.suck);
  c.globalCompositeOperation='lighter';sp(c,S.go,CX,CY,520,Math.exp(-u*2.2));c.globalCompositeOperation='source-over';
  for(const q of SH){const d=q.d*(ou*250+u*8)*(1-su),x=CX+q.mx*E*1.32*(1-su)+Math.cos(q.a)*d,y=CY+q.my*E*1.32*(1-su)+Math.sin(q.a)*d*1.25+Math.sin(t*1.1+q.fl)*6*(1-su),r=q.rot*(ou*.5+u*.05)+su*4,z=mix(1,q.z,ou)*(1-su*.85)*.86;
   c.save();c.translate(x,y);c.rotate(r);c.scale(z*mix(1,Math.cos(u*.9+q.fl)*.35+.65,ou),z);c.drawImage(q.im,-q.R,-q.R);c.globalCompositeOperation='lighter';c.globalAlpha=cl(.05+.75*li*(.7+.3*Math.sin(t*3+q.fl))+su*.3);c.drawImage(q.hi,-q.R,-q.R);c.restore()}
  /* Herzkern mit Herzschlag */
  const k=eo(pr(t,Z.core-.6,Z.core+.4));if(k>0){c.globalCompositeOperation='lighter';sp(c,S.go,CX,CY,(150+b*190)*k*(1+su*1.5),.5*k+b*.5);sp(c,S.wh,CX,CY,(60+b*60)*k*(1+su*4),.35*k+b*.4+su*.6);
   for(const x of[14.75,16.0]){const v=t-x;if(v>0){ring(c,CX,CY,70+v*330,3,'255,226,150',.8*Math.exp(-v*2.6))}}
   const hd=pr(t,14.55,Z.suck+.35);c.lineJoin='round';for(const[w,o]of[[11,.12],[5,.3],[2,1]]){c.strokeStyle=`rgba(255,232,168,${o*(1-su)*k})`;c.lineWidth=w;c.beginPath();for(let i=0;i<=360;i++){const u2=i/360;if(u2>hd)break;const v=ecg((u2*2)%1);const X=CX-360+u2*720,Y=CY-v*120*(Math.abs(X-CX)<105?.0:1);i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}
   if(hd<1)sp(c,S.wh,CX-360+hd*720,CY,16,1-su);
   c.globalCompositeOperation='source-over';c.globalAlpha=k*(1-su*.3);const z=.86*(.8+.2*k+b*.1)*(1+su*.5);c.save();c.translate(CX,CY);c.scale(z,z);c.drawImage(I.heart,-640,-412);c.restore();c.globalAlpha=1}}
 /* ---------- Akt 4: Gottheit ---------- */
 if(aft){const s0=.545,app=eo(pr(imp,0,.5)),s=s0*mix(1.9,1,app)*(1+.012*Math.sin(t*1.5)),fl=Math.sin(t*1.5)*.05*pr(t,Z.snap+.6,Z.snap+2)+.1*Math.exp(-Math.max(0,t-Z.crown)*3)*(t>Z.crown);
  const oy=CY+Math.sin(t*1.5)*6;c.save();c.translate(CX,oy);c.scale(s,s);c.translate(-640,-385);
  /* Strahlenkranz zündet mit der Krone */
  const rk=eo(pr(t,Z.crown,Z.crown+1.1));if(rk>0){c.globalCompositeOperation='lighter';const rx=640,ry=228,R=205;c.lineCap='round';for(const[w,o,cc]of[[30,.14,'255,196,80'],[13,.35,'255,222,130'],[5,1,'255,252,230']]){c.strokeStyle=`rgba(${cc},${o})`;c.lineWidth=w;c.beginPath();c.arc(rx,ry,R,-Math.PI/2-Math.PI*rk*.62,-Math.PI/2+Math.PI*rk*.62);c.stroke()}
   for(let i=0;i<36;i++){const a=i/36*TAU+t*.16,up=-Math.sin(a);if(up<-.35)continue;const L=(i%3?40:92)*rk*(1+.18*Math.sin(t*3+i));c.fillStyle=`rgba(255,240,190,${.85*cl(up*2+.7)})`;c.beginPath();const co=Math.cos(a),si=Math.sin(a);c.moveTo(rx+co*(R+4)-si*4,ry+si*(R+4)+co*4);c.lineTo(rx+co*(R+4+L),ry+si*(R+4+L));c.lineTo(rx+co*(R+4)+si*4,ry+si*(R+4)-co*4);c.fill()}c.globalCompositeOperation='source-over'}
  c.save();c.shadowColor='rgba(70,40,10,.0)';const op=pr(t,Z.wing,Z.snap+.25);if(op>0){wing(c,-1,op,fl,1);wing(c,1,op,fl,1)}c.restore();
  c.globalAlpha=1;if(t<Z.crown+.1){c.lineCap='butt';const A=(y,w,cc)=>{c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.moveTo(526,y+22);c.quadraticCurveTo(640,y-18,754,y+22);c.stroke()};A(246,44,'#f3e9dd');A(222,30,'#f6efe8');A(203,13,'#c98a26');A(200,8,'#f4cf73');A(239,8,'#c98a26');A(237,4,'#ffe6a0')}c.drawImage(I.body,0,0);
  /* Krone */
  const cu=t-Z.crown,ck=pr(t,Z.crown-1.25,Z.crown);if(ck>0){const y=cu<0?-560*(1-ei(ck))-30*(1-ck):-13*Math.exp(-cu*5)*Math.abs(Math.sin(cu*13));c.globalAlpha=cl(ck*3);if(cu<0){c.globalCompositeOperation='lighter';sp(c,S.wh,640,190+y,230,.55*ck);c.fillStyle=`rgba(255,240,190,${.22*ck})`;c.fillRect(560,-1100,160,1290+y);c.globalCompositeOperation='source-over';c.globalAlpha=cl(ck*3)}c.drawImage(I.crown,0,y);c.globalAlpha=1}
  /* Herz pulsiert, Licht läuft über das Metall */
  c.globalCompositeOperation='lighter';const hb=Math.pow(.5+.5*Math.sin(t*TAU*.95),6);sp(c,S.go,640,412,185+hb*50,.18+.3*hb);
  for(const x0 of[Z.snap,Z.sweep,26.2]){const u=(t-x0)/1.25;if(u>0&&u<1&&S.sw){const q=S.sw.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,1280,720);q.drawImage(I.eA,0,0);q.globalCompositeOperation='source-in';const X=mix(-200,1480,u),lg=q.createLinearGradient(X-90,0,X+90,40);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,'rgba(255,250,225,.5)');lg.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=lg;q.fillRect(0,0,1280,720);c.globalAlpha=1;c.drawImage(S.sw,0,0)}}
  /* Edelsteine der früheren Ränge blitzen nacheinander */
  [[448,287,'127,176,255'],[832,287,'120,230,160'],[466,524,'255,110,90'],[815,524,'190,130,255'],[640,594,'255,255,255'],[640,118,'255,255,255']].forEach(([x,y,col],i)=>{const u=t-(18+i*.2),v=(t*.5+i*.37)%2.2;const a=(u>0?Math.exp(-u*3):0)+(t>22&&v<.5?Math.sin(v/.5*Math.PI)*.8:0);if(a>.01){sp(c,S.wh,x,y,60,a);c.save();c.translate(x,y);c.rotate(t*.6);c.fillStyle=`rgba(${col},${cl(a)})`;for(let k=0;k<4;k++){c.beginPath();c.moveTo(-4,0);c.lineTo(0,-75*cl(a));c.lineTo(4,0);c.fill();c.rotate(Math.PI/2)}c.restore()}});
  c.restore();c.globalCompositeOperation='lighter';
  if(t<Z.wing+.2){sp(c,S.wh,CX,CY,560,Math.exp(-imp*3))}
  for(const[x,k,n]of[[Z.imp,900,3],[Z.snap,620,1],[Z.crown,700,2]])for(let i=0;i<n;i++){const u=t-x-i*.13;if(u>0&&u<2.4)ring(c,CX,x===Z.crown?CY-150:CY,40+k*eo(u/2.4)*1.1,9-i*2,i%2?'255,255,255':'255,220,130',.95*Math.exp(-u*2.1))}
  for(const p of BUR){if(LT&&p.c>.6)continue;for(const[x,k]of[[Z.imp,1],[Z.crown,.55]]){if(k<1&&p.c>.45)continue;const u=t-x;if(u<0||u>p.l)continue;const d=p.v*k*(1-Math.exp(-u*1.9))/1.25;sp(c,p.c<.55?S.go:p.c<.85?S.wh:S.low[(p.a*3|0)%7],CX+Math.cos(p.a)*d,(k<1?CY-150:CY)+Math.sin(p.a)*d+u*u*28,11*p.s,Math.pow(1-u/p.l,1.4))}}
  c.globalCompositeOperation='source-over';
  /* fallende Lichtfedern */
  for(const f of FEA){const u=t-Z.snap-f.d*.55;if(u<0)continue;const y=-60+u*f.v;if(y>H+40)continue;const x=f.x*W+Math.sin(u*1.1+f.p)*f.w,r=Math.sin(u*1.1+f.p+1)*.8;c.save();c.translate(x,y);c.rotate(r+.6);c.scale(f.s*.62,f.s*1.1*(.75+.25*Math.cos(u*1.4+f.p)));c.globalAlpha=.85*cl(u*2)*cl(Math.hypot((x-CX)*.8,(y-CY)*1.15)/70-3.1);c.drawImage(S.fe,-14,-40);c.restore()}
 }
 c.restore();
 /* Wolken */if(!S.srt){CLO.sort((a,b)=>a.y-b.y);S.srt=1}
 if(aft){const k=eo(pr(imp,.2,2.6));for(const q of CLO){if(W<=H&&q.x*54%9<4)continue;c.globalAlpha=q.o*k;const br=W>H,z=q.s*(br?.9:1),x=((q.x*(W+500)+t*q.v)%(W+500)+W+500)%(W+500)-250;c.drawImage(S.cl,x-z,q.y*H-z*.42+(1-k)*200+(br?110:0),z*2,z*.84)}c.globalAlpha=1}
 /* Schrift */
 const NY=CY+385;if(t<Z.boom){const a=pr(t,.5,1.3)*(1-pr(t,4.7,5.5));const w=txt(c,NM[0],CX,NY,50,11,'#ffd9cf',a)}
 if(t>=Z.name-.2){const s=NM[1],sz=s.length>8?66:78,ls=9;c.font=`800 ${sz}px "DM Sans",Arial,sans-serif`;c.letterSpacing=ls+'px';const tw=c.measureText(s).width-ls;let x=CX-tw/2;c.textAlign='left';c.textBaseline='middle';
  /* dunkler, weicher Grund hinter der Schrift: auf dem goldenen Licht sonst kaum lesbar */
  {const bk=pr(t,Z.name-.1,Z.name+.6)*.72,sw=Math.max(tw*1.25,380);c.save();c.globalAlpha=bk;c.translate(CX,NY+44);c.scale(sw/150,1);const g=c.createRadialGradient(0,0,20,0,0,150);g.addColorStop(0,'rgba(18,22,64,.95)');g.addColorStop(.35,'rgba(18,22,64,.8)');g.addColorStop(.68,'rgba(18,22,64,.3)');g.addColorStop(1,'rgba(18,22,64,0)');c.fillStyle=g;c.fillRect(-150,-150,300,300);c.restore();c.textAlign='left';c.textBaseline='middle';c.font=`800 ${sz}px "DM Sans",Arial,sans-serif`;c.letterSpacing=ls+'px'}
  for(let i=0;i<s.length;i++){const k=pr(t,Z.name+i*.09,Z.name+i*.09+.55),w=c.measureText(s[i]).width;if(k>0){const e=back(k);c.save();c.translate(x+(w-ls)/2,NY-(1-e)*46);c.scale(mix(1.9,1,eo(k)),mix(1.9,1,eo(k)));c.globalAlpha=cl(k*2);c.letterSpacing='0px';c.textAlign='center';c.font=`800 ${sz}px "DM Sans",Arial,sans-serif`;c.shadowColor='rgba(60,30,0,.55)';c.shadowBlur=14;c.shadowOffsetY=4;const lg=c.createLinearGradient(0,-36,0,36);lg.addColorStop(0,'#fffdf2');lg.addColorStop(.48,'#ffe7a0');lg.addColorStop(.54,'#f2bd4a');lg.addColorStop(1,'#fff0bd');c.fillStyle=lg;c.fillText(s[i],0,0);c.restore();if(k<1){c.globalCompositeOperation='lighter';sp(c,S.wh,x+w/2,NY,70,(1-k)*.9);c.globalCompositeOperation='source-over';c.globalAlpha=1}}c.font=`800 ${sz}px "DM Sans",Arial,sans-serif`;c.letterSpacing=ls+'px';x+=w}
  c.letterSpacing='0px';txt(c,SUB,CX,NY+70,27,.6,'#fff6dc',pr(t,Z.sweep,Z.sweep+.8));txt(c,PT,CX,NY+112,27,.6,'#fff6dc',pr(t,Z.sweep+.5,Z.sweep+1.3))}
 /* Blitze */
 let f=0;for(const[x,k,d]of[[Z.hit1,.55,5],[Z.boom,.95,4],[Z.imp,1,1.9],[Z.crown,.6,4.2]]){const u=t-x;if(u>=0)f=Math.max(f,k*Math.exp(-u*d))}f=Math.max(f,ei(pr(t,Z.boom-.5,Z.boom))*(t<Z.boom)*.9);
 if(f>.004){c.globalAlpha=f;c.fillStyle='#fffaf0';c.fillRect(0,0,W,H)}
 const fo=pr(t,Z.end-.5,Z.end)*0;c.globalAlpha=1}
let RDY=null;
function load(B,from,ext){if(RDY&&FROM===from)return RDY;FROM=from;const L=(k,u)=>new Promise((r,j)=>{const i=new Image();i.onload=()=>{I[k]=i;r()};i.onerror=j;i.src=u});
 const src={wl:B+'g8/wl.webp',wr:B+'g8/wr.webp',body:B+'g8/body.webp',crown:B+'g8/crown.webp',heart:B+'g8/heart.webp',eA:B+'g8/eA.webp',fr:B+'r'+from+ext};for(let i=0;i<from;i++)src['r'+i]=B+'r'+i+ext;
 return RDY=Promise.all(Object.entries(src).map(([k,u])=>L(k,u))).then(prep).catch(e=>{RDY=null;throw e})}
function prep(){
 S.or=glow(255,140,50);S.go=glow(255,206,100);S.wh=glow(255,252,236);S.re=glow(240,70,50);S.low=LOW.map(x=>glow(...x.split(',')));S.sw=mk(1280,720,()=>{});S.cr=mk(600,600,()=>{});
 for(const q of SH){const K=300*1.32;q.R=Math.ceil(Math.max(...q.pts.map(p=>Math.hypot(p[0]-q.mx,p[1]-q.my)))*K)+4;const P=x=>{x.beginPath();q.pts.forEach((p,i)=>{const X=(p[0]-q.mx)*K,Y=(p[1]-q.my)*K;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath()};
  q.im=mk(q.R*2,q.R*2,x=>{x.translate(q.R,q.R);x.save();P(x);x.clip();x.drawImage(I.fr,-300-q.mx*K,-300-q.my*K,600,600);x.restore();x.globalCompositeOperation='source-atop';P(x);x.strokeStyle='rgba(255,236,190,.95)';x.lineWidth=3;x.stroke()});
  q.hi=mk(q.R*2,q.R*2,x=>{x.drawImage(q.im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='rgb(255,214,130)';x.fillRect(0,0,q.R*2,q.R*2)})}
 S.cl=mk(480,200,x=>{let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;const B=[];for(let i=0;i<60;i++){const X=60+r()*360,k=Math.sin((X-60)/360*Math.PI);B.push([X,150-k*r()*78,20+k*(26+r()*34)])}B.sort((a,b)=>a[1]-b[1]);for(const[X,Y,R]of B){const q=x.createRadialGradient(X-R*.15,Y-R*.45,R*.1,X,Y,R);q.addColorStop(0,'rgba(255,250,238,.42)');q.addColorStop(.5,'rgba(255,238,208,.24)');q.addColorStop(.8,'rgba(244,214,190,.07)');q.addColorStop(1,'rgba(200,170,180,0)');x.fillStyle=q;x.fillRect(X-R,Y-R,R*2,R*2)}});
 S.fe=mk(28,80,x=>{const q=x.createLinearGradient(0,0,0,80);q.addColorStop(0,'#fff');q.addColorStop(.7,'#fff1cc');q.addColorStop(1,'#e8b551');x.fillStyle=q;x.beginPath();x.moveTo(14,0);x.bezierCurveTo(31,18,27,50,15,66);x.lineTo(14,80);x.lineTo(13,66);x.bezierCurveTo(1,50,-3,18,14,0);x.fill();x.strokeStyle='rgba(214,160,60,.85)';x.lineWidth=1.4;x.beginPath();x.moveTo(14,6);x.lineTo(14,79);x.stroke()});}
/* Leinwand an den Bildschirm anpassen */
function size(cv){const w=innerWidth,h=innerHeight,z=Math.min(w/720,h/1180),d=Math.min(devicePixelRatio||1,LT?1.5:2,1600/w<1?1600/w:9);cv.width=Math.round(w*d);cv.height=Math.round(h*d);SC=z*d;W=w/z;H=h/z;CX=W/2;CY=W>H?430:Math.max(430,H*.41);K=Math.max(1,W/900,H/1280)}
/* Abspielen: audio = <audio>, short = kurze Fassung ab dem Herzschlag, stop() = übersprungen */
window.OXGOTT={load,Z,play(cv,o){return new Promise(res=>{LT=!!o.lite;NM=o.names;SUB=o.sub||'';PT=o.pts||'';size(cv);const c=cv.getContext('2d'),rz=()=>size(cv);addEventListener('resize',rz);
 const t0=o.short?15.9:0,tE=o.short?26.4:Z.end-.6;let t=t0,L=performance.now(),a=o.audio;if(a){try{a.currentTime=t0;a.volume=1;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
 (function f(){const n=performance.now(),dt=Math.min(.1,(n-L)/1000);L=n;t+=dt;if(a&&!a.paused&&a.currentTime>t0+.05){const q=a.currentTime-t;t+=Math.abs(q)>.35?q:q*.08}
  window.__gott=t;if(o.stop()||t>=tE){removeEventListener('resize',rz);res();return}draw(c,t);requestAnimationFrame(f)})()})},
 still(cv,t,o){LT=!!o.lite;NM=o.names;SUB=o.sub||'';PT=o.pts||'';size(cv);draw(cv.getContext('2d'),t)}};
})();
