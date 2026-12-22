(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='media/rk/rangkl.css?v=1b60b574';document.head.appendChild(l);var l=document.createElement('link');l.rel='stylesheet';l.href='media/rk/sai.css?v=f8e0ca9b';document.head.appendChild(l);var l=document.createElement('link');l.rel='stylesheet';l.href='media/rk/rkb.css?v=747fdb92';document.head.appendChild(l);})();
/*RANGKLJS>*/(function(){
var $=function(i){return document.getElementById(i)},H=document.documentElement;
var E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var CUP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg>';
var UP='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2l4.5 7h-9z" fill="currentColor"/></svg>',DN='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 10L1.500 3h9z" fill="currentColor"/></svg>';
var WK={};
function key(x){return x.h||String(x.name||'').toLowerCase()}
function trend(o){var L=o&&o._L;if(!L||!L.length||!window.oxDB)return;try{if(o.querySelector('[data-rkw="1"]').classList.contains('on'))return}catch(e){return}
 var A=window.oxAcc&&window.oxAcc();if(!A)return;var k=o._k||'',me='';try{me=rkName()}catch(e){}
 var q=k?{p:A.c,class_name:k}:{p:A.c,me:me},c=WK[k];
 var P=c&&Date.now()-c.t<60000?Promise.resolve(c.v):Promise.all([window.oxDB('class_ranking',Object.assign({},q)),window.oxDB('class_ranking_week',Object.assign({days:7},q))]).then(function(v){WK[k]={t:Date.now(),v:v};return v});
 P.then(function(v){var R=Array.isArray(v[0])?v[0]:[],W={};(Array.isArray(v[1])?v[1]:[]).forEach(function(x){W[key(x)]=+x.pts||0});
  if(!Object.keys(W).length)return;
  var old=R.map(function(x){return {k:key(x),p:(+x.pts||0)-(W[key(x)]||0)}}).sort(function(a,b){return b.p-a.p}),pos={};old.forEach(function(x,i){if(x.p>0)pos[x.k]=i});
  if(window.oxLohn)oxLohn.riser(o,R,W,pos,key);
  var rows=o.querySelectorAll('.lr');o._L.forEach(function(x,i){var r=rows[i],d=pos[key(x)]==null?0:pos[key(x)]-i;if(!r||!d||r.querySelector('.rktr'))return;
   var s=document.createElement('span');s.className='rktr '+(d>0?'up':'dn');s.innerHTML=(d>0?UP:DN)+Math.abs(d);s.setAttribute('aria-label',(d>0?'Places gagnées':'Places perdues')+': '+Math.abs(d));r.querySelector('.p').appendChild(s)})}).catch(function(){})}
window.oxRkLad=function(O,L,me,sh){var h=O.ladder(L,me,sh);if(L.length<3)return h;
 var d=document.createElement('div');d.innerHTML=h;var r=[].slice.call(d.children),p=document.createElement('div');p.className='rkpod';
 r.slice(0,3).forEach(function(x,i){x.classList.add('pl'+(i+1));p.appendChild(x)});d.insertBefore(p,d.firstChild);return d.innerHTML};
window.oxRkDone=function(o){setTimeout(function(){trend(o)},60);
 if(!o.querySelector('.rkadm')||o.querySelector('[data-rkceremony]')||!(o._L&&o._L.length>2))return;
 var b=document.createElement('button');b.type='button';b.className='rkcer';b.setAttribute('data-rkceremony','');b.innerHTML=CUP+'<span>Afficher la remise des prix</span>';var s=o.querySelector('.rkseg');if(s)s.after(b)};
function calm(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}}
function ceremony(L,title){var O=window.OXR;if(!O||!L||L.length<3)return;var old=$('rkcer');if(old)old.remove();
 var o=document.createElement('div');o.id='rkcer';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Remise des prix');
 o.innerHTML='<button type="button" class="rkcx" data-rkcx aria-label="Fermer">'+X+'</button><div class="rkch"><small>'+E(title||'')+'</small><h2>Remise des prix</h2></div><div class="rkcs">'+[1,0,2].map(function(i){var x=L[i],t=O.tierOf(x.pts||0);return '<div class="rkcp c'+(i+1)+'" data-c="'+(i+1)+'"><span class="rkcb">'+O.badge(t)+'</span><b>'+E(x.name)+'</b><small>'+E(O.T[t].n)+'</small><div class="rkcst"><i>'+(i+1)+'</i><em>'+O.fmt(x.pts||0)+'</em></div></div>'}).join('')+'</div><button type="button" class="rkcn" data-rkcn>Afficher la 3e place</button>';
 document.body.appendChild(o);var n=3,btn=o.querySelector('[data-rkcn]');
 function next(){if(n<1){o.remove();return}var c=o.querySelector('[data-c="'+n+'"]');c.classList.add('on');if(n===1&&!calm())conf(o);n--;btn.textContent=n===2?'Afficher la 2e place':n===1?'Afficher la 1re place':'Terminé'}
 o._next=next;btn.addEventListener('click',next);btn.focus();
 o.addEventListener('click',function(e){if(e.target.closest('[data-rkcx]'))o.remove()})}
function conf(o){var C=['#f0c23b','#c3ccd6','#cd8a4f','#7fd6cd','#7fb0ff','#f0634f'],d=document.createElement('div');d.className='rkconf';d.setAttribute('aria-hidden','true');
 for(var i=0;i<60;i++){var s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.background=C[i%6];s.style.animationDelay=Math.random()*1.2+'s';s.style.animationDuration=2.4+Math.random()*1.8+'s';d.appendChild(s)}o.appendChild(d);setTimeout(function(){d.remove()},6000)}
function demoUp(){var O=window.OXR,go=function(){O=window.OXR;if(!O)return;var old=$('rkdem');if(old)old.remove();var o=document.createElement('div');o.id='rkdem';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Montrer une montée de rang');
  o.innerHTML='<div class="rkdb"><div class="rkdh"><div><small>Pour la démonstration, les points ne changent pas</small><h3>Montrer une montée de rang</h3></div><button type="button" class="rkcx" data-rkdx aria-label="Fermer">'+X+'</button></div><div class="rkdg">'+O.T.map(function(t,i){return i?'<button type="button" class="lr r'+i+'" data-rkdu="'+i+'"><span class="bd">'+O.badge(i)+'</span><b>'+E(t.n)+'</b></button>':''}).join('')+'</div></div>';
  document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-rkdx]')){o.remove();return}var b=e.target.closest('[data-rkdu]');if(!b)return;var i=+b.dataset.rkdu,T=O.T;Promise.resolve(O.up(i-1,i,T[i].p-60,T[i].p,'',true)).catch(function(){})})};
 try{rkLib().then(go)}catch(e){go()}}
window.oxRkShow={ceremony:ceremony,demo:demoUp};
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
 if(t.closest('[data-rkceremony]')){var o=t.closest('.rkadm');while(o&&!o._L)o=o.parentElement;if(o)ceremony(o._L.slice(0,3),o._k||'');return}
 if(t.closest('[data-rkdemo]'))demoUp()});
document.addEventListener('keydown',function(e){var c=$('rkcer'),d=$('rkdem');if(e.key==='Escape'){if(c){c.remove();e.stopImmediatePropagation()}else if(d&&!$('oxr-stage')){d.remove();e.stopImmediatePropagation()}}
 else if(c&&(e.key==='ArrowRight'||e.key==='PageDown')){e.preventDefault();c._next()}},true);
try{var R0=$('rkout');if(R0&&R0._L)window.oxRkDone(R0)}catch(e){}
})();/*<RANGKLJS*/
;/*SAISJS>*/(function(){
var $=function(i){return document.getElementById(i)},H=document.documentElement;
var E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var SV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
var CAL=SV+'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8.500 15l2.500 2.500 4.500-4.500"/></svg>';
function w(d,e,f){var l=window.oxLang?window.oxLang():'de';return l==='en'?e:l==='fr'?f:d}
var SN=[['Winter','Winter','Hiver'],['Frühling','Spring','Printemps'],['Sommer','Summer','Été'],['Herbst','Autumn','Automne']],D=null,CLS='',SEA='',BLD='',CERT=null;
function loc(){var l=window.oxLang?window.oxLang():'de';return l==='en'?'en-GB':l==='fr'?'fr-CH':'fr-CH'}
function dt(x,s){var o={timeZone:'Europe/Zurich',day:'numeric',month:s?'short':'long'};if(s!==2)o.year='numeric';return new Date(x).toLocaleDateString(loc(),o)}
function nf(n){return String(Math.round(n||0)).replace(/\B(?=(\d{3})+$)/g,w("'",',',"'"))}
function pos(n){return w(n+'.','#'+n,n===1?'1re':n+'e')}
function sn(s){var a=String(s).split('-');return a[1]==='0'?w('Vorsaison','Pre-season','Avant-saison')+' '+a[0]:w.apply(null,SN[+a[1]-1])+' '+a[0]}
function rng(z){return /-0$/.test(z.s)?w('d’ici','until','jusqu’au')+' '+dt(ze(z),1):dt(z.t0,1)+' – '+dt(ze(z),1)}
function ze(z){return +new Date(z.t1)-1000}
function pk(){return w('points','points','points')}function days(n){return n===1?w('jour','day','jour'):w('jours','days','jours')}
function left(z){return Math.max(1,Math.ceil((new Date(z.t1)-new Date(D.now))/864e5))}
function top(p,z){var t=null;(p.reach||[]).forEach(function(r){if(new Date(r[1])<new Date(z.t1)&&(!t||r[0]>=t[0]))t=r});return t||[0,z.t0]}
function lead(){try{return rkTeach()}catch(e){return false}}
function img(t){return '<img src="media/rank/r'+t+(window.__noWebp?'.png':'.webp')+'" alt="">'}
function demo(){var n=Date.now(),d=function(x){return new Date(n-x*864e5).toISOString()},nm='Lena Keller';try{nm=rkName()||nm}catch(e){}
 return {ok:true,ex:true,cls:'24B',now:d(0),seasons:[{s:'2027-1',t0:'2026-12-31T23:00:00Z',t1:'2027-03-31T22:00:00Z',open:false,n:18},{s:'2027-2',t0:'2027-03-31T22:00:00Z',t1:'2027-06-30T22:00:00Z',open:true,n:18}],
  people:[{name:nm,me:true,reach:[[0,'2027-01-08T09:00:00Z'],[1,'2027-01-11T09:00:00Z'],[2,'2027-01-22T09:00:00Z'],[3,'2027-02-14T09:00:00Z'],[4,'2027-03-19T09:00:00Z'],[5,'2027-04-27T09:00:00Z']],seas:{'2027-1':[1980,2],'2027-2':[860,4]}}]}}
function get(k){var A=window.oxAcc&&window.oxAcc();if(!A||!window.oxDB)return Promise.reject(new Error('off'));
 var q=k?{p:A.c,class_name:k}:{p:A.c,me:rkName(),tok:spTok()||null};
 return Promise.resolve(k?0:rkFlush()).catch(function(){}).then(function(){return window.oxDB('season_get',q)}).then(function(r){if(r&&r.ok)return r;var adm=false;try{adm=koAdm()}catch(e){}if(!k&&adm){r=demo();r.now='2027-05-12T10:00:00Z';return r}var x=new Error(r&&r.err||'x');x.er=1;throw x})}
function box(id,small,title,body){var ov=lkOv(id);ov.innerHTML='<div class="lvbox"><div class="lvtop"><div><small>'+E(small)+'</small><b>'+E(title)+'</b></div><button class="lvx" data-saix="'+id+'" aria-label="Fermer"><i class="ic ic-close"></i></button></div>'+body+'</div>';ov.scrollTop=0;return ov}
function shut(id){var o=$(id);if(o){o.hidden=true;o.innerHTML=''}if(![].some.call(document.querySelectorAll('.lvov'),function(x){return !x.hidden}))H.classList.remove('lvon')}
function fail(e){var m=e&&e.er?(e.message==='class'?'Les saisons commencent dès que tu fais partie d’une classe.':e.message==='pin'?'Connecte-toi avec ton PIN dans ton profil. Tu verras alors ta saison.':'La saison n’a pas pu être chargée.'):'Pas de connexion. Réessaie plus tard.';return '<p class="sain">'+m+'</p>'}
function mine(){var p=D.people[0],Z=D.seasons,z=Z[Z.length-1],O=window.OXR;
 if(!p||!(p.reach||[]).length)return '<p class="sain">Pas encore de points. Fais une série de cartes et ta saison commence.</p>';
 var S=(p.seas||{})[z.s]||[0,0],t=top(p,z),a=+new Date(z.t0),b=+new Date(z.t1),n=+new Date(D.now),pr=/-0$/.test(z.s)?Math.max(0,1-(b-n)/(92*864e5)):(n-a)/(b-a),L=left(z);
 var h=(D.ex?'<span class="saie">'+w('Exemple','Example','Exemple')+'</span>':'')+'<div class="saih"><div><h3>'+E(sn(z.s))+'</h3><small>'+E(rng(z))+'</small></div><div class="saik"><div><b>'+nf(S[0])+'</b><span>Points de saison</span></div><div><b>'+(S[1]?pos(S[1]):'–')+'</b><span>'+w('Place','Place','Place')+'</span></div><div><b>'+E(O.T[t[0]].n)+'</b><span>Ton rang</span></div></div><div><div class="saib"><i style="width:'+Math.round(pr*100)+'%"></i></div><small>'+w('Encore '+L+' '+days(L),L+' '+days(L)+' left','Encore '+L+' '+days(L))+'</small></div></div>';
 h+='<h4>Ce que tu as atteint et quand</h4><ul class="sait">';
 var nx=t[0]+1;if(O.T[nx])h+='<li class="nx">'+img(nx)+'<span><b>'+E(O.T[nx].n)+'</b><small>'+w('ab','from','dès')+' '+nf(O.T[nx].p)+' '+w('points','points','points')+'</small></span><em>Prochain objectif</em></li>';
 h+=p.reach.slice().reverse().map(function(r){var now=new Date(r[1])>=new Date(z.t0)&&!/-0$/.test(z.s);return '<li>'+img(r[0])+'<span><b>'+E(O.T[r[0]].n)+'</b><small>'+E(dt(r[1]))+'</small></span>'+(now?'<em>Cette saison</em>':'')+'</li>'}).join('')+'</ul>';
 h+='<h4>Tes saisons</h4>'+Z.slice().reverse().filter(function(q){return (p.seas||{})[q.s]}).map(function(q){var s=p.seas[q.s];return '<button type="button" class="sair" data-saiu="0" data-s="'+q.s+'">'+img(top(p,q)[0])+'<span><b>'+E(sn(q.s))+'</b><small>'+nf(s[0])+' '+pk()+(s[1]<=3&&!q.open?' · '+w('Place','Place','Place')+' '+s[1]:'')+'</small></span><span class="go">'+(q.open?'Aperçu':'Certificat')+' ›</span></button>'}).join('');
 return h+'<p class="sain">Une saison dure trois mois. Ensuite, les points de saison repartent à 0. Tu gardes ton rang. À la fin, toutes les personnes qui ont participé reçoivent un certificat.</p>'}
function rows(z){return D.people.map(function(p,i){return {p:p,i:i,s:(p.seas||{})[z.s]}}).filter(function(x){return x.s}).sort(function(a,b){return b.s[0]-a.s[0]||String(a.p.name).localeCompare(b.p.name)})}
function klass(C){var Z=D.seasons,z=Z.filter(function(q){return q.s===SEA})[0];if(!z){z=Z.slice().reverse().filter(function(q){return q.n>0})[0]||Z[Z.length-1];SEA=z.s}
 var R=rows(z),O=window.OXR;
 return '<div class="sais"><label><span>'+w('Classe','Classe','Classe')+'</span><select data-saik>'+C.map(function(n){return '<option'+(n===CLS?' selected':'')+'>'+E(n)+'</option>'}).join('')+'</select></label><label><span>'+w('Saison','Season','Saison')+'</span><select data-sais>'+Z.slice().reverse().map(function(q){return '<option value="'+q.s+'"'+(q.s===SEA?' selected':'')+'>'+E(sn(q.s))+'</option>'}).join('')+'</select></label></div>'+
 '<p class="sain">'+E(rng(z))+(z.open?' · '+w('läuft noch','ends in','se termine dans')+' '+left(z)+' '+days(left(z)):'')+'</p>'+
 (R.length?'<button type="button" class="main" data-saiall style="width:100%">Tous les certificats en PDF</button><p class="sain" id="saip" aria-live="polite">'+(z.open?'La saison est encore en cours. Les certificats portent la mention « Provisoire ».':'Une page par personne, à imprimer et à signer.')+'</p>'+
 R.map(function(x){var t=top(x.p,z);return '<button type="button" class="sair" data-saiu="'+x.i+'" data-s="'+z.s+'">'+img(t[0])+'<span><b>'+x.s[1]+'.'+' '+E(x.p.name)+'</b><small>'+nf(x.s[0])+' '+pk()+' · '+E(O.T[t[0]].n)+' '+w('depuis','since','depuis')+' '+E(dt(t[1],2))+'</small></span><span class="go">Certificat ›</span></button>'}).join(''):'<p class="sain">Personne n’a encore récolté de points cette saison.</p>')}
function open(k){var L=lead(),id=BLD=Math.random();var dr=document.querySelector('[data-mclose]');if(dr)dr.click();var rp=$('rkpop');if(rp)rp.remove();
 box('sai',L?w('Classe','Classe','Classe'):'Ton profil',L?'Saison et certificats':'Ma saison','<p class="sain">Chargement …</p>');
 var C=L?window.oxDB('list_classes',{p:window.oxAcc().c}).then(function(c){var t=new Date().toISOString().slice(0,10);return (Array.isArray(c)?c:[]).filter(function(x){return !x.valid_until||x.valid_until>=t}).map(function(x){return x.name})}):Promise.resolve([]);
 Promise.all([rkLib(),C]).then(function(v){var c=v[1];if(L){if(!c.length){box('sai',w('Classe','Classe','Classe'),'Saison et certificats','<p class="sain">Aucune classe active.</p>');return}var w=k||CLS;try{w=w||RKCK}catch(e){}CLS=c.indexOf(w)>=0?w:c[0]}
  return get(L?CLS:'').then(function(r){if(BLD!==id)return;D=r;box('sai',L?CLS:r.cls||'',L?'Saison et certificats':'Ma saison',L?klass(c):mine());$('sai')._c=c})}).catch(function(e){if(BLD!==id)return;box('sai',L?w('Classe','Classe','Classe'):'Ton profil',L?'Saison et certificats':'Ma saison',fail(e))})}
var TG='Ce certificat est décerné à',TP='points cette saison',TD='Enseignant·e';
var IM={};function pic(u){return IM[u]||(IM[u]=new Promise(function(r){var i=new Image();i.onload=function(){r(i)};i.onerror=function(){r(null)};i.src=u}))}
function mix(a,b,f){var p=function(x){return [1,3,5].map(function(i){return parseInt(x.substr(i,2),16)})},A=p(a),B=p(b);return 'rgb('+A.map(function(v,i){return Math.round(v+(B[i]-v)*f)}).join(',')+')'}
function draw(p,z,cls){var W=2339,Hh=1654,t=top(p,z),S=(p.seas||{})[z.s]||[0,0],T=window.OXR.T[t[0]],c=T.c,g8=t[0]===8;
 return Promise.all([pic('media/rank/r'+t[0]+'.png'),pic('icon-512.png'),document.fonts&&document.fonts.load?Promise.all(['500','700','800'].map(function(w){return document.fonts.load(w+' 40px "DM Sans"')})).catch(function(){}):0]).then(function(v){
 var k=document.createElement('canvas');k.width=W;k.height=Hh;var x=k.getContext('2d'),m=W/2,F=function(w,s){x.font=w+' '+s+'px "DM Sans",Arial,sans-serif'};
 x.fillStyle='#fff';x.fillRect(0,0,W,Hh);
 var bg=x.createRadialGradient(m,430,60,m,700,1500);bg.addColorStop(0,'#ffffff');if(g8){bg.addColorStop(.45,'#fbf6ff');bg.addColorStop(.75,'#eef4ff');bg.addColorStop(1,'#fdeed2')}else bg.addColorStop(1,mix('#ffffff',c[2],.3));x.fillStyle=bg;x.fillRect(50,50,W-100,Hh-100);
 var gr=x.createLinearGradient(0,0,W,Hh);if(g8)['#c9973a','#ffe9b0','#cbbcf2','#b7d8f5','#f6c9dc','#ffe9b0','#c9973a'].forEach(function(q,i){gr.addColorStop(i/6,q)});else [c[0],c[1],c[2],c[1],c[0]].forEach(function(q,i){gr.addColorStop(i/4,q)});
 x.strokeStyle=gr;x.lineWidth=20;x.strokeRect(60,60,W-120,Hh-120);x.lineWidth=3;x.strokeStyle=g8?'#c9973a':c[1];x.strokeRect(94,94,W-188,Hh-188);
 [[94,94],[W-94,94],[94,Hh-94],[W-94,Hh-94]].forEach(function(q){x.save();x.translate(q[0],q[1]);x.rotate(Math.PI/4);x.fillStyle=gr;x.fillRect(-15,-15,30,30);x.restore()});
 x.textAlign='center';var ink='#1b2036',sub='#4b5264',fit=function(s,w,z0,mx){F(w,z0);while(x.measureText(s).width>mx&&z0>30){z0-=4;F(w,z0)}};
 x.fillStyle=g8?'#87672a':mix(c[0],'#1b2036',.25);F(700,46);try{x.letterSpacing='18px'}catch(e){}x.fillText(w('URKUNDE','CERTIFICATE','CERTIFICAT'),m+9,200);try{x.letterSpacing='0px'}catch(e){}
 F(500,40);x.fillStyle=sub;x.fillText(w('Saison '+sn(z.s),sn(z.s)+' season','Saison : '+sn(z.s)),m,258);
 if(v[0]){var s=Math.min(470/v[0].height,620/v[0].width),iw=v[0].width*s,ih=v[0].height*s;x.drawImage(v[0],m-iw/2,290+(470-ih)/2,iw,ih)}
 x.fillStyle=ink;F(500,42);x.fillStyle=sub;x.fillText(TG,m,840);x.fillStyle=ink;fit(p.name,800,112,W-420);x.fillText(p.name,m,955);
 F(500,42);x.fillStyle=sub;x.fillText(w('Classe','Classe','Classe')+' '+cls,m,1022);
 x.fillStyle=ink;F(800,68);x.fillText(w('Rang','Rank','Rang')+' '+T.n,m,1138);F(500,42);x.fillStyle=sub;x.fillText(w('erreicht am','reached on','atteint le')+' '+dt(t[1]),m,1200);
 x.fillText(nf(S[0])+' '+TP,m,1260);
 if(S[1]>0&&S[1]<=3&&!z.open){var pc=[['#a87700','#f0c23b','#fff3bf'],['#6b7480','#b8c1cb','#f4f7fa'],['#7a431c','#c07a43','#f3d0b0']][S[1]-1],px=W-370,py=370,pg=x.createLinearGradient(px-130,py-130,px+130,py+130);pg.addColorStop(0,pc[0]);pg.addColorStop(.4,pc[1]);pg.addColorStop(.55,pc[2]);pg.addColorStop(.7,pc[1]);pg.addColorStop(1,pc[0]);
  x.fillStyle=pg;x.beginPath();for(var i=0;i<48;i++){var r=i%2?128:142,a=i*Math.PI/24;x.lineTo(px+Math.cos(a)*r,py+Math.sin(a)*r)}x.closePath();x.fill();x.fillStyle='#fffdf7';x.beginPath();x.arc(px,py,106,0,7);x.fill();x.fillStyle=ink;F(800,108);x.fillText(w(S[1]+'.',String(S[1]),String(S[1])),px,py+24);F(700,34);x.fillText(w('Place','Place','Place'),px,py+68)}
 if(z.open){x.save();x.translate(310,310);x.rotate(-.22);x.strokeStyle=x.fillStyle='#8b91a1';x.lineWidth=5;F(700,42);var zt=w('Zwischenstand','Interim','Provisoire'),zw=x.measureText(zt).width;x.strokeRect(-zw/2-28,-46,zw+56,70);x.fillText(zt,0,4);x.restore()}
 x.strokeStyle='#8b91a1';x.lineWidth=3;[[220,740],[W-740,W-220]].forEach(function(q){x.beginPath();x.moveTo(q[0],1470);x.lineTo(q[1],1470);x.stroke()});F(500,36);x.fillStyle=sub;x.fillText(w('Date','Date','Date'),480,1518);x.fillText(TD,W-480,1518);x.fillStyle=ink;F(500,40);x.fillText(dt(z.open?D.now:ze(z)),480,1452);
 if(v[1]){x.save();x.beginPath();x.arc(m,1440,66,0,7);x.clip();x.drawImage(v[1],m-66,1374,132,132);x.restore()}F(700,32);x.fillStyle=ink;x.fillText('oxivo.app',m,1542);
 return k})}
function fname(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'')}
function out(blob,fn,type){try{var f=new File([blob],fn,{type:type});if((H.classList.contains('oxnat')||/iPhone|iPad|Android/.test(navigator.userAgent))&&navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f]}).catch(function(e){if(e&&e.name==='AbortError')return;dl(blob,fn)})}catch(e){}dl(blob,fn);return Promise.resolve()}
function dl(blob,fn){var u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},8000)}
function pdf(L,z,cls,step){return needPDF().then(function(P){var d=new P({orientation:'landscape',unit:'mm',format:'a4'}),i=0;function nx(){if(i>=L.length)return d.output('blob');return draw(L[i],z,cls).then(function(k){if(i)d.addPage('a4','landscape');d.addImage(k.toDataURL('image/jpeg',.9),'JPEG',0,0,297,210);k.width=1;i++;if(step)step(i);return new Promise(function(r){setTimeout(r,0)}).then(nx)})}return nx()})}
function cert(i,s){var z=D.seasons.filter(function(q){return q.s===s})[0],p=D.people[i];if(!z||!p)return;CERT={p:p,z:z};draw(p,z,D.cls||CLS).then(function(k){k.setAttribute('role','img');k.setAttribute('aria-label',w('Certificat','Certificate','Certificat')+' '+p.name);
 box('saiu',sn(z.s),z.open?'Aperçu du certificat':'Certificat','<div class="saiuc"></div>'+(z.open?'<p class="sain">La saison est encore en cours. Le certificat définitif sera disponible après le dernier jour.</p>':'')+'<div class="btns"><button class="main" data-saipdf>En PDF</button><button data-saiimg>En image</button></div>').querySelector('.saiuc').appendChild(k)})}
document.addEventListener('click',function(e){var t=e.target,b;if(!t.closest)return;
 if(b=t.closest('[data-saix]')){shut(b.dataset.saix);return}
 if(b=t.closest('[data-saison]')){e.preventDefault();var o=b.closest('#oxr-me,#rkout');open(o&&o._k||'');return}
 if(b=t.closest('[data-saiu]')){cert(+b.dataset.saiu,b.dataset.s);return}
 if(b=t.closest('[data-saipdf]')){b.disabled=true;pdf([CERT.p],CERT.z,D.cls||CLS).then(function(f){return out(f,'Urkunde_'+fname(CERT.p.name)+'_'+fname(sn(CERT.z.s))+'.pdf','application/pdf')}).catch(function(){}).then(function(){b.disabled=false});return}
 if(b=t.closest('[data-saiimg]')){$('saiu').querySelector('canvas').toBlob(function(f){out(f,'Urkunde_'+fname(CERT.p.name)+'.png','image/png')},'image/png');return}
 if(b=t.closest('[data-saiall]')){var z=D.seasons.filter(function(q){return q.s===SEA})[0],L=rows(z).map(function(x){return x.p}),m=$('saip');b.disabled=true;pdf(L,z,CLS,function(i){if(m)m.textContent=i+' / '+L.length}).then(function(f){if(m)m.textContent='Le PDF est prêt.';return out(f,'Urkunden_'+fname(CLS)+'_'+fname(sn(z.s))+'.pdf','application/pdf')}).catch(function(){if(m)m.textContent='Le PDF n’a pas pu être créé.'}).then(function(){b.disabled=false})}});
document.addEventListener('change',function(e){var t=e.target;if(!t.matches)return;if(t.matches('[data-saik]')){CLS=t.value;SEA='';open(CLS)}else if(t.matches('[data-sais]')){SEA=t.value;box('sai',CLS,'Saison et certificats',klass($('sai')._c||[CLS]))}});
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var o=['saiu','sai'].filter(function(i){var x=$(i);return x&&!x.hidden&&x.innerHTML})[0];if(o){e.stopImmediatePropagation();shut(o)}},true);
var od=window.oxRkDone;window.oxRkDone=function(o){if(od)od(o);if(!o||o.querySelector('[data-saison]'))return;var r=o.querySelector('.oxr')||o,b=document.createElement('button');b.type='button';b.className='saibt';b.setAttribute('data-saison','');b.innerHTML=CAL+'<span>'+(o.querySelector('.rkadm')?'Saison et certificats':'Ma saison')+'</span>';r.appendChild(b)};
setTimeout(function(){try{if(H.dataset.role!=='stud'||!rkOn()||lead()&&!koAdm()||rkName().length<2)return;var n=new Date(),q=Math.floor(n.getMonth()/3),y=n.getFullYear();if(y<2027)return;var s=q?y+'-'+q:y===2027?'2026-0':(y-1)+'-4';if(localStorage.getItem('oxivo-saiseen')===s)return;
 get('').then(function(r){if(r.ex)return;localStorage.setItem('oxivo-saiseen',s);var p=r.people[0],z=r.seasons.filter(function(w){return w.s===s})[0];if(!p||!z||z.open||!(p.seas||{})[s])return;D=r;var b=document.createElement('button');b.type='button';b.className='saito';b.innerHTML=img(top(p,z)[0])+'<span><b>Ton certificat est arrivé</b><small>'+E(sn(s))+'</small></span>';b.onclick=function(){b.remove();rkLib().then(function(){D=r;cert(0,s)})};document.body.appendChild(b);setTimeout(function(){b.remove()},12000)}).catch(function(){})}catch(e){}},9000);
function cl(){if(!H.dataset.sky)return;var b=document.querySelector('#st2 .lyband');if(!b||b.querySelector('.saicl'))return;['','b'].forEach(function(q){var i=document.createElement('i');i.className='saicl '+q;i.setAttribute('aria-hidden','true');b.insertBefore(i,b.firstChild)})}
try{new MutationObserver(cl).observe(H,{attributes:true,attributeFilter:['data-sky','class']});var s2=$('st2');if(s2)new MutationObserver(cl).observe(s2,{childList:true,subtree:true})}catch(e){}cl();
window.oxSaison={open:open,draw:draw,cert:cert,pdf:pdf,get D(){return D},set D(v){D=v}};
})();/*<SAISJS*/
;/*LOHNJS>*/(function(){
var H=document.documentElement,E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function w(d,e,f){var l=window.oxLang?window.oxLang():'de';return l==='en'?e:l==='fr'?f:d}
function calm(){try{return H.hasAttribute('data-reduce-motion')||matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}}
var PERK=['','Ta propre couleur dans l’app','Cadre autour de ta photo de profil','Entrée en scène dans le battle','Éclat dans le classement','Effet de victoire dans le battle','Cadre animé','Entrée en scène avec du feu','Ciel, ailes et Cœur divin'];
function top(i,named){if(i>=2&&named){var c=window.OXR.T[i].c;H.dataset.rktop=i;[0,1,2,3].forEach(function(k){H.style.setProperty('--rf'+k,c[k])})}else delete H.dataset.rktop}
function tier(P){try{return P&&P.pts!=null&&window.OXR?OXR.tierOf(P.pts):-1}catch(e){return -1}}
function vars(t){var c=window.OXR.T[t].c;return '--lc1:'+c[1]+';--lc2:'+c[2]+';--lc3:'+c[3]}
function fx(t){return '<i class="lohnr"></i><i class="lohnw"></i>'+(t===7?'<canvas class="lohnf" width="220" height="330" aria-hidden="true"></canvas>':'')}
function fire(){[].forEach.call(document.querySelectorAll('canvas.lohnf'),function(k){if(k._on||calm())return;k._on=1;var x=k.getContext('2d'),P=[],W=k.width,Y=k.height,t0=performance.now();
 (function f(){if(!k.isConnected||performance.now()-t0>9000)return;for(var i=0;i<5;i++)P.push({x:Math.random()*W,y:Y-10-Math.random()*14,r:9+Math.random()*15,v:1.6+Math.random()*2.6,l:1,d:Math.random()*6});x.globalCompositeOperation='source-over';x.clearRect(0,0,W,Y);x.globalCompositeOperation='lighter';P=P.filter(function(p){return p.l>0});
  P.forEach(function(p){p.y-=p.v;p.l-=.016;p.x+=Math.sin(p.y/16+p.d)*.8;var r=p.r*Math.max(.1,p.l),g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,'rgba(255,225,130,'+(.55*p.l)+')');g.addColorStop(.45,'rgba(255,110,20,'+(.4*p.l)+')');g.addColorStop(1,'rgba(200,20,0,0)');x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill()});requestAnimationFrame(f)})()})}
function cheer(t){if(t<5||calm())return false;var o=document.getElementById('lohnj');if(o)o.remove();o=document.createElement('canvas');o.id='lohnj';o.setAttribute('aria-hidden','true');var W=o.width=innerWidth,Y=o.height=innerHeight,x=o.getContext('2d'),c=window.OXR.T[t].c,P=[],t0=performance.now();document.body.appendChild(o);
 [0,1].forEach(function(s){for(var i=0;i<46;i++){var a=(s?-1:1)*(.35+Math.random()*.75),v=13+Math.random()*13;P.push({x:s?W+10:-10,y:Y*.72,vx:Math.sin(a)*v*(W>700?1.5:.8),vy:-Math.cos(a)*v,r:6+Math.random()*11,a:Math.random()*6,s:(Math.random()-.5)*.22,k:i%4,z:Math.random()*420})}});
 (function f(){var n=performance.now()-t0;if(n>4600||!o.isConnected){o.remove();return}x.clearRect(0,0,W,Y);x.globalAlpha=n>3600?1-(n-3600)/1000:1;P.forEach(function(p){if(n<p.z)return;p.x+=p.vx;p.y+=p.vy;p.vy+=.32;p.vx*=.992;p.a+=p.s;var q=Math.abs(Math.cos(p.a*1.6))*.8+.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(q,1);x.fillStyle=c[p.k];x.beginPath();x.moveTo(0,-p.r*1.3);x.lineTo(p.r,-p.r*.3);x.lineTo(0,p.r*1.3);x.lineTo(-p.r,-p.r*.3);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.moveTo(0,-p.r*1.3);x.lineTo(p.r*.45,-p.r*.3);x.lineTo(-p.r,-p.r*.3);x.closePath();x.fill();x.restore()});requestAnimationFrame(f)})();return true}
function dbl(){try{var d=JSON.parse(localStorage.getItem('oxivo-lkdbl')||'{}'),t=new Date().toISOString().slice(0,10);return d.d===t?d:{d:t,k:[]}}catch(e){return {d:'',k:[]}}}
function weak(o,k){return !!o&&(o.n-(o.c||0))>=2&&(o.c||0)/o.n<.6&&dbl().k.indexOf(k)<0}
function used(k){var d=dbl();d.k.push(k);try{localStorage.setItem('oxivo-lkdbl',JSON.stringify(d))}catch(e){}}
function riser(o,R,W,pos,key){var b=null;R.forEach(function(x,i){var k=key(x),d=pos[k]==null?0:pos[k]-i,p=W[k]||0;if(d>0&&p>0&&(!b||d>b.d||d===b.d&&p>b.p))b={x:x,d:d,p:p}});var old=o.querySelector('.lohna');if(old)old.remove();if(!b||R.length<3)return;
 var a=document.createElement('div');a.className='lohna';a.innerHTML='<span>'+window.OXR.badge(OXR.tierOf(b.x.pts||0))+'</span><div><small>Progression de la semaine</small><b>'+E(b.x.name)+'</b><small>'+w('+'+OXR.fmt(b.p)+' Punkte in 7 Tagen','+'+OXR.fmt(b.p)+' points in 7 days','+'+OXR.fmt(b.p)+' points en 7 jours')+'</small></div><em><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2l4.500 7h-9z" fill="currentColor"/></svg>'+b.d+' '+(b.d===1?w('Place','place','place'):w('places','places','places'))+'</em>';
 var p=o.querySelector('.rkpod')||o.querySelector('.lr');if(p)p.parentNode.insertBefore(a,p)}
window.oxLohn={perk:PERK,top:top,tier:tier,vars:vars,fx:fx,fire:fire,cheer:cheer,weak:weak,used:used,riser:riser};
try{hdRank()}catch(e){}
})();/*<LOHNJS*/