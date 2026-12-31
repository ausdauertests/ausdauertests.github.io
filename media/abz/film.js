
(function(){'use strict';
var P2=Math.PI*2,kl=function(x){return x<0?0:x>1?1:x},io=function(x){x=kl(x);return x*x*(3-2*x)},aus=function(x){x=kl(x);return 1-Math.pow(1-x,3)},ein=function(x){x=kl(x);return x*x*x},rueck=function(x,s){x=kl(x);s=s||1.9;return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
function rnd(s){return function(){s=(s*16807)%2147483647;return(s-1)/2147483646}}
function cv(w,h){var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c}
function rgb(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'}
var DOT={};function dot(c){if(DOT[c])return DOT[c];var k=cv(128,128),x=k.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.14,rgb(c,.95));g.addColorStop(.42,rgb(c,.34));g.addColorStop(1,rgb(c,0));x.fillStyle=g;x.fillRect(0,0,128,128);return DOT[c]=k}
var HAL={};function hal(c){if(HAL[c])return HAL[c];var k=cv(256,256),x=k.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);[[0,.8],[.2,.5],[.45,.2],[.72,.05],[1,0]].forEach(function(q){g.addColorStop(q[0],rgb(c,q[1]))});x.fillStyle=g;x.fillRect(0,0,256,256);return HAL[c]=k}
function sekt(img,cx,cy,r,n,ri){var o=[],i;for(i=0;i<n;i++){var k=cv(img.width,img.height),x=k.getContext('2d'),a=i/n*P2-Math.PI/2,b=(i+1)/n*P2-Math.PI/2;x.beginPath();x.arc(cx,cy,r,a,b+.004);x.arc(cx,cy,ri||0,b+.004,a,true);x.closePath();x.clip();x.drawImage(img,0,0);o.push({k:k,w:(a+b)/2})}return o}
function split(img,b,n,Z){var o=[],i,cx=b[0]+b[2]/2,cy=b[1]+b[3]*.46;for(i=0;i<n;i++){var a=(i+(i%2)*.2)/n*P2,e=(i+1+((i+1)%2)*.2)/n*P2,m=.42+Z()*.22;[[0,m],[m,3]].forEach(function(q){var k=cv(b[2],b[3]),x=k.getContext('2d'),R=Math.max(b[2],b[3]);x.translate(-b[0],-b[1]);x.beginPath();x.moveTo(cx+Math.cos(a)*b[2]*q[0]*.5,cy+Math.sin(a)*b[3]*q[0]*.5);x.lineTo(cx+Math.cos(a)*(q[1]>1?R:b[2]*q[1]*.5),cy+Math.sin(a)*(q[1]>1?R:b[3]*q[1]*.5));x.lineTo(cx+Math.cos(e)*(q[1]>1?R:b[2]*q[1]*.5),cy+Math.sin(e)*(q[1]>1?R:b[3]*q[1]*.5));x.lineTo(cx+Math.cos(e)*b[2]*q[0]*.5,cy+Math.sin(e)*b[3]*q[0]*.5);x.closePath();x.clip();x.drawImage(img,0,0);o.push({k:k,w:(a+e)/2+(Z()-.5)*.5,v:.5+Z()*1.1,s:(Z()-.5)*9,q:q[0]?1:.6})})}return o}
function ekg(u){var d=u,g=function(m,b,h){var q=(d-m)/b;return h*Math.exp(-q*q)};return g(-.17,.05,.10)+g(-.045,.013,-.16)+g(0,.017,1)+g(.045,.016,-.34)+g(.19,.06,.17)}
window.OxFilm=function(x,o){
 var W=o.W,H=o.H,mx=o.cx,my=o.cy,A=o.alt,N=o.neu,st=o.stufe||0,Z=rnd(77+st*131+(o.art||0)*17),V=o.tempo||1,i,g=o.g,c1=o.c1,c2=o.c2,ch=o.c0||'#ffffff',L=o.leicht?.5:1;
 var STE=[],SPK=[],STR=[],AM=[],SA=A?sekt(A.ring,A.cx,A.cy,A.ra*1.12,8,A.ri*.97):null,SN=sekt(N.ring,N.cx,N.cy,N.ra*1.12,8,N.ri*.97),SP=A&&A.stein?split(A.stein,A.b,7,Z):[];
 for(i=0;i<150*L;i++)STE.push({x:Z(),y:Z(),s:.5+Z()*1.7,p:Z()*P2,v:.4+Z()*1.6,z:.25+Z()*.75});
 for(i=0;i<(110+st*16)*L;i++)SPK.push({w:Z()*P2,v:.35+Math.pow(Z(),1.7)*2.6,s:1.2+Z()*3.4,l:.5+Z()*1.2,k:Z(),h:Z()});
 for(i=0;i<70*L;i++)STR.push({w:Z()*P2,d:Z(),r:1.7+Z()*2.6,s:.6+Z()*1.9,l:.25+Z()*.35});
 for(i=0;i<(34+st*6)*L;i++)AM.push({x:Z(),y:Z(),s:1+Z()*2.6,p:Z()*P2,v:.4+Z()});
 var NEB=[];for(i=0;i<9;i++)NEB.push({x:(Z()-.5)*1.1,y:(Z()-.45)*1.2,r:1.4+Z()*1.8,p:Z()*P2,v:.5+Z(),c:i%2});
 var HI=cv(W/4,H/4);(function(){var h=HI.getContext('2d'),a=h.createRadialGradient(mx/4,my/4,0,mx/4,my/4,Math.max(W,H)/4*.72);a.addColorStop(0,'#1a2742');a.addColorStop(.42,'#0f1729');a.addColorStop(1,'#070a13');h.fillStyle=a;h.fillRect(0,0,HI.width,HI.height)})();
 var BL=cv(W/6,H/6),B2=cv(W/12,H/12),bx=BL.getContext('2d'),b2=B2.getContext('2d'),TX=cv(N.ring.width,N.ring.height),tx=TX.getContext('2d'),GZ=null;
 function ganz(){if(GZ)return GZ;GZ=cv(N.ring.width,N.ring.height);var z=GZ.getContext('2d');['l','r','ring','stein'].forEach(function(q){if(N[q])z.drawImage(N[q],0,0)});return GZ}
 function licht(c,X,Y,r,a){if(a<=.004||r<=0)return;x.globalAlpha=Math.min(1,a);x.drawImage(hal(c),X-r,Y-r,r*2,r*2)}
 function punkt(c,X,Y,r,a){if(a<=.01||r<=.1)return;x.globalAlpha=Math.min(1,a);x.drawImage(dot(c),X-r*3,Y-r*3,r*6,r*6)}
 function teil(E,img,sx,sy,rot,dx,dy,px,py,a){if(!img||a<=.004)return;var s=g/E.ra;x.save();x.globalAlpha=Math.min(1,a);x.translate(mx+dx,my+dy);x.scale(s,s);x.translate(px-E.cx,py-E.cy);x.rotate(rot);x.scale(sx,sy);x.translate(-px,-py);x.drawImage(img,0,0);x.restore()}
 function fluegel(E,f,a,z){var e=E.ra*.86,k=.28+.72*f,r=(1-f)*1.05,hub=E.cy+E.ra*.35;if(E.l){teil(E,E.l,k*z,(.55+.45*f)*z,-r,0,0,E.cx-e,hub,a);teil(E,E.r,k*z,(.55+.45*f)*z,r,0,0,E.cx+e,hub,a)}}
 function welle(t,r0,r1,b,c,a){if(t<=0||t>=1)return;var e=aus(t);x.globalAlpha=(1-t)*a;x.strokeStyle=c;x.lineWidth=b*(1-t)+.6;x.beginPath();x.arc(mx,my,r0+(r1-r0)*e,0,P2);x.stroke()}
 function strahlen(t,a){if(a<=.01)return;var n=st>=8?26:20,R=Math.max(W,H)*.62;x.save();x.translate(mx,my);for(var i=0;i<n;i++){var w=i/n*P2+t*(i%2?.10:-.07),b=(.03+.055*((i*7)%5)/4)*(st>=6?1.2:1),r=R*(.55+.45*((i*5)%7)/6),q=x.createLinearGradient(0,0,Math.cos(w)*r,Math.sin(w)*r);q.addColorStop(0,rgb(c2,.20*a));q.addColorStop(.3,rgb(c2,.09*a));q.addColorStop(1,rgb(c2,0));x.globalAlpha=1;x.fillStyle=q;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(w-b)*r,Math.sin(w-b)*r);x.lineTo(Math.cos(w+b)*r,Math.sin(w+b)*r);x.fill()}x.restore()}
 function puls(t,a){if(t<=0||a<=0)return;var k=t*1.25,n=o.leicht?90:170,sp=Math.min(W*.5,g*3.4),j,pas;x.lineJoin=x.lineCap='round';for(pas=0;pas<3;pas++){x.beginPath();for(j=0;j<=n;j++){var u=j/n;if(u>k)break;var v=(u-.5)*2,X=mx+v*sp,Y=my-ekg(v*.62)*g*.82;j?x.lineTo(X,Y):x.moveTo(X,Y)}x.globalAlpha=a*[.22,.55,1][pas];x.strokeStyle=pas===2?'#ffffff':c2;x.lineWidth=g*[.10,.045,.016][pas];x.stroke()}
  if(k<1){var v2=(k-.5)*2;punkt(c2,mx+v2*sp,my-ekg(v2*.62)*g*.82,g*.09,a);punkt('#ffffff',mx+v2*sp,my-ekg(v2*.62)*g*.82,g*.045,a)}}
 var wie=o.wie||0;
 function weg(i,k,w){var p=(i*5)%8,e,m,q={x:0,y:0,r:0,sx:1,sy:1,a:1,f:0};
  if(wie===1){e=kl((k-p*.085)/.36);m=1-ein(e);q.y=-3.4*m;q.r=(i%2?1:-1)*m*1.3;q.a=io(e*5);q.f=e>=1?Math.max(0,1-(k-p*.085-.36)/.12):0}
  else if(wie===2){e=kl((k-i*.035)/.72);m=1-aus(e);q.sx=Math.cos(m*13);q.y=m*(i%2?.5:-.5);q.a=io(e*3);q.f=e>.93?(1-e)/.07*.5:0}
  else if(wie===3){m=1-io(k);e=k*k*7+w;q.r=e-w-7;q.x=Math.cos(e-7)*m*2.5;q.y=Math.sin(e-7)*m*.55;q.sy=1-.55*m;q.a=io(k*4)}
  else if(wie===4){e=kl((k-p*.09)/.28);m=1-aus(e);q.x=Math.cos(w)*m*4.2;q.y=Math.sin(w)*m*4.2;q.a=io(e*6);q.sx=q.sy=1+m*.7;q.f=e>=1?Math.max(0,1-(k-p*.09-.28)/.14):0}
  else if(wie===5){m=1-io((k-.12)/.88);e=k*10+(i%2?Math.PI:0)+i*.5;q.y=((i-3.5)/3.5)*2.3*m;q.x=Math.cos(e)*1.35*m;q.sx=q.sy=1-.35*m+.2*Math.sin(e)*m;q.r=m*(i%2?2.6:-2.6);q.a=io(k*4)}
  return q}
 var F={dauer:(o.kurz?4.3:7.6)/V,name:3.35/V};
 F.frame=function(T){var t=T*V,B=1.45,I=2.72,u=t-B,q=t-I,s,i,p,a,e;
  var lad=A?io((t-.35)/1.05):0,wck=(t<B?lad*lad*3.2:0)+(u>0&&u<.5?(1-u/.5)*7:0)+(q>0&&q<.55?Math.pow(1-q/.55,2)*13:0),zo=1+.05*io(t/B)*(t<B?1:0)+(u>0&&q<0?-.05*io(u/.3)+.02*u:0)+(q>=0?.07*Math.pow(1-kl(q/.6),3):0);wck*=g/210;
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.imageSmoothingEnabled=true;x.drawImage(HI,0,0,W,H);
  x.globalCompositeOperation='lighter';
  var zu=u>0&&q<0?1+u*.5:1;for(i=0;i<STE.length;i++){s=STE[i];a=.25+.55*Math.pow(.5+.5*Math.sin(t*s.v*1.7+s.p),2);var sx=mx+(s.x*W-mx)*(1+.02*t*s.z)*zu,sy=my+(s.y*H-my)*(1+.02*t*s.z)*zu;punkt('#a9c4ff',sx,sy,s.s*g/300,a*s.z)}
  for(i=0;i<NEB.length;i++){s=NEB[i];licht(s.c?c2:(u<0&&A?c1:c2),mx+(s.x+.05*Math.sin(t*.35*s.v+s.p))*W,my+(s.y+.03*Math.cos(t*.3*s.v+s.p))*H,g*s.r,(.10+.04*Math.sin(t*.8*s.v+s.p))*(q>0?1.5:1)*(A||u>0?1:io(t/1.2)))}
  licht(c1,mx,my,g*(2.2+.5*lad),A&&t<B+.4?(.30+.5*lad)*(1-kl(u/.4))*io(t/.4):0);
  licht(c2,mx,my,g*3.1,u>0?(q<0?.28*io(u/.7):.62-.16*kl(q/1.5)+.05*Math.sin(t*2.3)):A?0:.22*io(t/1.2));
  if(q>0)strahlen(t,io(q/.35)*(1-.35*kl((q-.8)/1.6)));
  x.globalCompositeOperation='source-over';
  x.setTransform(zo,0,0,zo,mx-mx*zo+(Math.sin(t*71)*.6+Math.sin(t*113)*.4)*wck,my-my*zo+(Math.cos(t*83)*.6+Math.cos(t*127)*.4)*wck);
  if(A&&u<0){a=io(t/.4);var fz=1-io((t-.72)/.62),h0=.92+.08*rueck(t/.5);fluegel(A,fz,a*io(fz/.22),h0);teil(A,A.ring,h0,h0,0,0,0,A.cx,A.cy,a);teil(A,A.stein,h0*(1+.05*lad*Math.sin(t*40)),h0*(1+.05*lad*Math.sin(t*40)),0,0,0,A.cx,A.cy,a);
   x.globalCompositeOperation='lighter';teil(A,A.stein,h0,h0,0,0,0,A.cx,A.cy,lad*.9);licht(c1,mx,my,g*(.5+1.0*lad),lad*.95);licht('#ffffff',mx,my,g*(.15+.75*lad*lad),lad*lad*.9);
   for(i=0;i<STR.length;i++){s=STR[i];e=((t*1.35+s.d)%1);var am=lad*Math.sin(e*Math.PI);if(am<.02)continue;var r1=g*(s.r*(1-ein(e))+.18),r2=r1+g*s.l*(.4+e);x.globalAlpha=am*.8;x.strokeStyle=i%3?c1:'#ffffff';x.lineWidth=s.s*g/210;x.beginPath();x.moveTo(mx+Math.cos(s.w+e*.5)*r1,my+Math.sin(s.w+e*.5)*r1);x.lineTo(mx+Math.cos(s.w+e*.5-.1)*r2,my+Math.sin(s.w+e*.5-.1)*r2);x.stroke()}
   x.globalCompositeOperation='source-over'}
  if((u>=0||!A)&&q<.04){var uu=A?u:t-.15,ges=I-(A?B:.15),k=kl(uu/ges),rad=A?(1.02*aus(k/.42)*(1-ein((k-.62)/.38))):2.3*(1-aus(k/.55))*(1)+1.0*io(k/.4)*(1-ein((k-.68)/.32)),dreh=(A?1:.6)*(1.1*k+4.6*k*k*k),mi=A?io((k-.30)/.32):1;
   for(i=0;i<8;i++){var S2=SN[i],S1=SA&&SA[i],w=S2.w+dreh,dx=Math.cos(w)*rad*g,dy=Math.sin(w)*rad*g,ei=(i%2?1:-1)*rad*.35;
    if(wie){var B2p=weg(i,k,S2.w);
     if(S1&&uu<.6){e=uu/.6;x.save();x.globalAlpha=1-io(e);x.translate(mx+Math.cos(S1.w)*aus(e)*g*2.1,my+Math.sin(S1.w)*aus(e)*g*2.1+e*e*g*.4);x.rotate((i%2?1:-1)*e*1.6);s=g/A.ra;x.scale(s,s);x.translate(-A.cx,-A.cy);x.drawImage(S1.k,0,0);x.restore()}
     dx=B2p.x*g;dy=B2p.y*g;w=S2.w+B2p.r;s=g/N.ra;if(B2p.a>0){x.save();x.globalAlpha=Math.min(1,B2p.a);x.translate(mx+dx,my+dy);x.rotate(B2p.r);x.scale(s*B2p.sx,s*B2p.sy);x.translate(-N.cx,-N.cy);x.drawImage(S2.k,0,0);x.restore()}
     x.globalCompositeOperation='lighter';if(B2p.f>0){licht(c2,mx+dx+Math.cos(w)*g,my+dy+Math.sin(w)*g,g*(.5+.5*B2p.f),B2p.f);licht('#ffffff',mx+dx+Math.cos(w)*g,my+dy+Math.sin(w)*g,g*.3,B2p.f)}
     for(var jj=1;jj<8&&B2p.a>0;jj++){var kk=k-jj*.018;if(kk<=0)break;var q2=weg(i,kk,S2.w);punkt(c2,mx+q2.x*g+Math.cos(S2.w+q2.r)*g*q2.sx,my+q2.y*g+Math.sin(S2.w+q2.r)*g*q2.sy,g*.05*(1-jj/8),q2.a*.55*(1-jj/8)*(k<.97?1:0))}
     x.globalCompositeOperation='source-over';continue}
    [[A,S1,1-mi],[N,S2,mi]].forEach(function(z){if(!z[1]||z[2]<=0)return;var E=z[0],s=g/E.ra;x.save();x.globalAlpha=z[2]*(A?1:io(uu/.4));x.translate(mx+dx,my+dy);x.rotate(dreh+ei);x.scale(s,s);x.translate(-E.cx,-E.cy);x.drawImage(z[1].k,0,0);x.restore()});
    x.globalCompositeOperation='lighter';punkt(c2,mx+dx+Math.cos(w)*g,my+dy+Math.sin(w)*g,g*.07*(1+k),.75*Math.min(1,rad*2)*k);
    for(var j=1;j<9;j++){var wj=w-j*.05*(.4+k*2.2);punkt(c2,mx+Math.cos(wj)*(rad+1)*g,my+Math.sin(wj)*(rad+1)*g,g*.045*(1-j/9),.5*(1-j/9)*k)}x.globalCompositeOperation='source-over'}
   SP.forEach(function(p){var d=aus(u/.95)*g*(1.0+p.v*1.7)*p.q,a=1-io((u-.45)/.6),s=g/A.ra;if(a<=0)return;x.save();x.globalAlpha=a;x.translate(mx+(A.b[0]+A.b[2]/2-A.cx)*s+Math.cos(p.w)*d,my+(A.b[1]+A.b[3]*.46-A.cy)*s+Math.sin(p.w)*d+u*u*g*.35);x.rotate(p.s*u);x.scale(s*(1-.25*u),s*(1-.25*u)*Math.cos(u*p.s*.7));x.drawImage(p.k,-A.b[2]/2,-A.b[3]*.46);x.restore()});
   x.globalCompositeOperation='lighter';puls(kl((uu-.12)/(ges*.62)),1-ein((k-.72)/.28));
   if(k>.6){e=(k-.6)/.4;licht(c2,mx,my,g*(.2+1.3*e),e);licht('#ffffff',mx,my,g*(.1+.9*e*e),e*e)}
   for(i=0;i<STR.length&&k>.5;i++){s=STR[i];e=((t*1.9+s.d)%1);am=(k-.5)*2*Math.sin(e*Math.PI);r1=g*(s.r*1.2*(1-ein(e))+.2);r2=r1+g*s.l*1.4;x.globalAlpha=am*.7;x.strokeStyle=i%3?c2:'#ffffff';x.lineWidth=s.s*g/210;x.beginPath();x.moveTo(mx+Math.cos(s.w+e)*r1,my+Math.sin(s.w+e)*r1);x.lineTo(mx+Math.cos(s.w+e-.16)*r2,my+Math.sin(s.w+e-.16)*r2);x.stroke()}
   if(A){welle(u/.7,g*.5,g*3.2,g*.09,c1,.9);welle((u-.07)/.8,g*.4,g*2.4,g*.04,'#ffffff',.8);if(u<.3){licht('#ffffff',mx,my,g*(1.2+u*5),Math.pow(1-u/.3,2));}}
   x.globalCompositeOperation='source-over'}
  if(q>=0){var h=1+.42*Math.pow(1-kl(q/.26),2)*(q<.26?1:0)-(q>.26?.035*Math.sin((q-.26)*15)*Math.exp(-(q-.26)*6):0),f=kl((q-.20)/.62),fo=f<=0?0:1+Math.exp(-5.2*f)*-Math.cos(f*7.4),at=1+.006*Math.sin(t*2.1),fl=q>.85?1+.018*Math.sin((q-.85)*2.4):fo;
   x.save();if(q>.9)x.translate(0,Math.sin((q-.9)*1.5)*g*.018);
   fluegel(N,fl,io((q-.16)/.16),h*at);teil(N,N.ring,h*at,h*at,0,0,0,N.cx,N.cy,1);var sz=h*(1+.9*Math.pow(1-kl((q+.02)/.34),3));teil(N,N.stein,sz*at,sz*at,0,0,0,N.cx,N.cy,1);
   x.globalCompositeOperation='lighter';
   var hz=Math.pow(1-kl(q/.75),2);if(hz>.01){teil(N,N.ring,h*at,h*at,0,0,0,N.cx,N.cy,hz);teil(N,N.stein,sz,sz,0,0,0,N.cx,N.cy,hz);fluegel(N,fl,hz*io((q-.16)/.16),h*at)}
   teil(N,N.stein,at,at,0,0,0,N.cx,N.cy,.10+.10*Math.sin(t*2.6));licht(c2,mx,my,g*.95,.13+.08*Math.sin(t*2.6));
   [1.0,3.0].forEach(function(z0){var e=(q-z0)/.75;if(e<=0||e>=1)return;var w=TX.width,X=(e*1.7-.35)*w,gr;tx.globalCompositeOperation='source-over';tx.clearRect(0,0,w,TX.height);gr=tx.createLinearGradient(X-w*.13,0,X+w*.13,w*.10);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.85)');gr.addColorStop(1,'rgba(255,255,255,0)');tx.fillStyle=gr;tx.fillRect(0,0,w,TX.height);tx.globalCompositeOperation='destination-in';tx.drawImage(ganz(),0,0);teil(N,TX,at,at,0,0,0,N.cx,N.cy,.8)});
   x.restore();x.globalCompositeOperation='lighter';
   if(st>=6&&!o.kurz){a=Math.pow(1-kl((q-.1)/1.5),2)*io(q/.06);[[1.5,.55,c2],[.62,.8,c2],[.2,.95,'#ffffff']].forEach(function(z){var b=g*z[0]*(1+.25*kl(q/.6)),y=x.createLinearGradient(mx-b,0,mx+b,0);y.addColorStop(0,rgb(z[2],0));y.addColorStop(.5,rgb(z[2],z[1]));y.addColorStop(1,rgb(z[2],0));x.globalAlpha=a*.8;x.fillStyle=y;x.fillRect(mx-b,-20,b*2,H+40)})}
   welle(q/.75,g*.7,g*4.2,g*.13,c2,1);welle((q-.08)/.9,g*.6,g*3.1,g*.05,'#ffffff',.9);if(st>=4)welle((q-.30)/1,g*.8,g*4.8,g*.05,c2,.7);
   for(i=0;i<SPK.length;i++){p=SPK[i];e=q/(p.l*1.5);if(e>=1)continue;var d=aus(e)*g*(.7+p.v*1.25),X=mx+Math.cos(p.w+(st===6?e*1.1:0))*d,Y=my+Math.sin(p.w+(st===6?e*1.1:0))*d+(st===7?-1:.55)*e*e*g*(st===7?1.1:.9);a=(1-e)*(e<.08?e/.08:1);
    if((st===5||st===4)&&p.k>.45){x.save();x.globalAlpha=a;x.translate(X,Y);x.rotate(p.h*6+e*5);x.scale(1,.45+.55*Math.abs(Math.cos(e*7+p.h*6)));x.fillStyle=p.h>.5?ch:c2;var r=p.s*g/190*2.2;x.beginPath();x.moveTo(0,-r*1.6);x.lineTo(r,0);x.lineTo(0,r*1.6);x.lineTo(-r,0);x.fill();x.restore()}
    else{punkt(p.k>.72?'#ffffff':c2,X,Y,p.s*g/210*(1-e*.4),a);if(p.v>1.1){x.globalAlpha=a*.55;x.strokeStyle=c2;x.lineWidth=p.s*g/420;x.beginPath();x.moveTo(X,Y);x.lineTo(X-Math.cos(p.w)*g*.22*(1-e),Y-Math.sin(p.w)*g*.22*(1-e));x.stroke()}}}
   if(q<.34){a=Math.pow(1-q/.34,1.6);licht('#ffffff',mx,my,g*(2.4+q*6),a)}
   a=io((q-.6)/1);for(i=0;i<AM.length&&a>0;i++){p=AM[i];e=(p.y+(st===7||st===3?1:st===8?-.6:.5)*q*.07*p.v+10)%1;X=mx+(p.x-.5)*g*5.4+Math.sin(q*p.v+p.p)*g*.12;Y=my+(.5-e)*g*4.6;punkt(st===8&&i%3?'#ffffff':c2,X,Y,p.s*g/260,a*.75*Math.sin(e*Math.PI)*(.6+.4*Math.sin(q*3*p.v+p.p)))}
   x.globalCompositeOperation='source-over'}
  x.setTransform(1,0,0,1,0,0);
  if(!o.leicht){bx.globalCompositeOperation='copy';bx.drawImage(x.canvas,0,0,BL.width,BL.height);b2.globalCompositeOperation='copy';b2.drawImage(BL,0,0,B2.width,B2.height);x.globalCompositeOperation='lighter';x.globalAlpha=.09+(q>0&&q<.6?.28*(1-q/.6):0)+(t<B?.12*lad:0);x.drawImage(BL,0,0,W,H);x.globalAlpha*=.9;x.drawImage(B2,0,0,W,H)}
  a=q>=0&&q<.22?Math.pow(1-q/.22,1.5)*.92:q<0&&q>-.07?(1+q/.07)*.7:0;if(a>0){x.globalCompositeOperation='source-over';x.globalAlpha=a*(o.kurz?.45:.62);x.fillStyle='#fff';x.fillRect(0,0,W,H)}
  x.globalCompositeOperation='source-over';x.globalAlpha=1};
 return F};
})();
(function(){'use strict';
var GEO={"1":[256.0,236.2,337.4,348.4],"2":[256.1,235.8,284.4,298.3],"3":[255.7,236.8,267.8,282.9],"4":[255.6,238.1,243.3,250.8],"5":[255.6,257.5,232.1,219.1],"6":[256.2,251.9,214.3,212.7]},FA=['#e8935a','#9fc8ff','#ffc23a','#2fd6d0','#9a5cff','#ff4a5a'],HE=['#ffd9b8','#ffffff','#fff3bf','#d6fffb','#efe2ff','#ffe0d8'],RO=['I','II','III','IV','V','VI'],an=null,IM={};
function bild(u){return IM[u]||(IM[u]=new Promise(function(r){var i=new Image();i.onload=function(){r(i)};i.onerror=function(){delete IM[u];r(null)};i.src=u}))}
function sechs(x,cx,cy,r){x.beginPath();for(var i=0;i<6;i++){var a=i/6*Math.PI*2-Math.PI/2;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.closePath()}
function teile(img,l){var g=GEO[l],N=img.width,s=N/512,cx=g[0]*s,cy=g[1]*s,ri=g[3]*s/2*1.02,ra=ri*1.34,o={cx:cx,cy:cy,ra:ra*.94,ri:ri*.80,b:[cx-ri,cy-ri,ri*2,ri*2]},m=function(f){var k=document.createElement('canvas');k.width=k.height=N;var x=k.getContext('2d');f(x);return k};
 o.stein=m(function(x){sechs(x,cx,cy,ri);x.clip();x.drawImage(img,0,0)});
 var aus=function(x){x.globalCompositeOperation='destination-out';sechs(x,cx,cy,ri-.5);x.fill()},mit=function(x){sechs(x,cx,cy,ra);x.rect(cx-ri*.36,0,ri*.72,N)};
 o.ring=m(function(x){x.save();mit(x);x.clip();x.drawImage(img,0,0);x.restore();aus(x)});
 if(l>1)['l','r'].forEach(function(q,k){o[q]=m(function(x){x.save();x.beginPath();x.rect(k?cx:0,0,k?N-cx:cx,N);x.clip();x.drawImage(img,0,0);x.restore();x.globalCompositeOperation='destination-out';mit(x);x.fill()})});
 return o}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function zeig(b,l,fertig){if(an)an.zu();
 return Promise.all([bild('media/abz/'+b.id+'_'+l+'g.webp'),l>1?bild('media/abz/'+b.id+'_'+(l-1)+'g.webp'):null]).then(function(I){if(!I[0])throw new Error('bild');
  var o=document.createElement('div'),L=oxW('Stufe '+RO[l-1],'Level '+RO[l-1],'Niveau '+RO[l-1]),i=l-1,zu=0,raf=0,s0=0,au=null,F=null,cv,x,vib=0,tn=0,txt,mess=0,lang=0,lei=!!(window.OXR&&OXR.LITE);
  o.id='oxabz';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',bdN(b)+', '+L);o.dataset.ro=o.dataset.ru='#0d1424';o.style.setProperty('--f',FA[i]);o.style.setProperty('--h',HE[i]);
  o.innerHTML='<canvas aria-hidden="true"></canvas><div class="abt" aria-live="polite"><small>'+(l>1?oxW('Abzeichen verbessert','Badge upgraded','Badge amélioré'):oxW('Neues Abzeichen','New badge','Nouveau badge'))+'</small><h2>'+E(bdN(b))+'</h2><b>'+L+'</b><p>'+E(b.d)+'</p><button type="button">'+oxW('Weiter','Continue','Continuer')+'</button></div>';
  document.body.appendChild(o);cv=o.querySelector('canvas');x=cv.getContext('2d',{alpha:false});txt=o.querySelector('.abt');
  function auf(){var W=innerWidth,H=innerHeight,d=Math.min(lei?1.25:2,window.devicePixelRatio||1),q=W>H;cv.width=Math.round(W*d);cv.height=Math.round(H*d);
   var r=Math.min(W*.235,H*(q?.155:.145),150)*d,c1=FA[Math.max(0,i-1)];
   F=OxFilm(x,{W:cv.width,H:cv.height,cx:cv.width/2,cy:cv.height*(q?.32:.36),g:r,alt:I[1]?teile(I[1],l-1):null,neu:teile(I[0],l),c1:c1,c2:FA[i],c0:HE[i],stufe:l,art:b.id.length,tempo:1.45,kurz:1,wie:(l+1+String(b.id).split('').reduce(function(a,c){return a+c.charCodeAt(0)},0))%6,leicht:lei})}
  auf();function lauf(n){if(zu)return;var t=(n-s0)/1000;if(t<0)t=0;var p0=performance.now();F.frame(t);window.__abzT=t;
   if(!lei&&t>.2){mess++;lang+=performance.now()-p0;if(mess===25&&lang/mess>13){lei=true;auf()}}
   if(t>1.0&&vib<1){vib=1;try{rkVib('l')}catch(e){}}if(t>1.86&&vib<2){vib=2;try{rkVib('h')}catch(e){}}if(t>2.15&&!tn){tn=1;o.classList.add('da');setTimeout(function(){try{o.querySelector('button').focus({preventScroll:true})}catch(e){}},700)}
   raf=requestAnimationFrame(lauf)}
  function start(){if(s0||zu)return;s0=performance.now()-(au&&!au.paused?au.currentTime*1000:0);raf=requestAnimationFrame(lauf)}
  function sch(){if(zu)return;zu=1;an=null;cancelAnimationFrame(raf);removeEventListener('resize',auf);window.removeEventListener('keydown',ta,true);if(au){var v=setInterval(function(){try{au.volume=Math.max(0,au.volume-.12);if(au.volume<=0){au.pause();clearInterval(v)}}catch(e){clearInterval(v)}},40)}o.classList.remove('in');setTimeout(function(){o.remove();if(fertig)fertig()},300);try{if(vf&&vf.isConnected)vf.focus()}catch(e){}}
  function ta(e){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();sch()}else if(e.key==='Tab'){e.preventDefault();o.querySelector('button').focus()}}
  var vf=document.activeElement;window.addEventListener('keydown',ta,true);addEventListener('resize',auf);
  o.addEventListener('click',function(e){e.stopPropagation();if(e.target.closest('button')){sch();return}var t=(performance.now()-s0)/1000;if(!s0)return;if(t<1.8){s0-=(1.86-t)*1000;if(au)try{au.currentTime=1.86}catch(q){}}else if(t>2.8)sch()});
  F.frame(0);requestAnimationFrame(function(){o.classList.add('in')});
  if(rkMuted())setTimeout(start,60);else try{au=new Audio('media/abz/a'+l+'.mp3');au.volume=.85;au.addEventListener('playing',start,{once:true});var pp=au.play();if(pp&&pp.catch)pp.catch(function(){au=null;start()});setTimeout(start,700)}catch(e){start()}
  an={zu:sch,el:o};return an})}
window.oxAbz={zeig:zeig,get an(){return an}};
})();
