/* Oxivo Testansicht: same app, fictional data only. Loaded first in <head> and only after #testansicht.
   Real localStorage, IndexedDB and server are out of reach: storage lives in this tab (sessionStorage, prefix oxt:), every request to another host is answered here or refused. */
(function(){
var SS=window.sessionStorage,RO={trainer:1,mitglied:1,mitgliedpro:1,kunde:1,lernende:1,dozent:1},m=/^#testansicht(?:&r=([a-z]+))?(?:&(neu))?/.exec(location.hash),W=window;
var g=function(k){try{return SS.getItem(k)}catch(e){return null}},rolle=g('oxivo-tst-r');
function leer(r){var L=[],i,k;for(i=0;i<SS.length;i++){k=SS.key(i);if(k.indexOf('oxt:'+r+':')===0)L.push(k)}L.forEach(function(k){SS.removeItem(k)})}
function rest(){var L=[],i,k;for(i=0;i<SS.length;i++){k=SS.key(i);if(!/^(oxt:|oxivo-tst-r$)/.test(k))L.push(k)}L.forEach(function(k){SS.removeItem(k)})}
if(m){var nr=m[1]&&RO[m[1]]?m[1]:rolle||'trainer';if(nr!==rolle||m[2])rest();if(m[2])leer(nr);rolle=nr;SS.setItem('oxivo-tst-r',rolle);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
if(!rolle||!RO[rolle])return;
var P='oxt:'+rolle+':',D={},X=new XMLHttpRequest();
try{X.open('GET','/media/demo/testansicht.json?v=8cec7d47',false);X.send();D=JSON.parse(X.responseText)}catch(e){}
if(!D.srv){SS.removeItem('oxivo-tst-r');document.documentElement.innerHTML='<p style="font:16px sans-serif;padding:24px">Testansicht: Beispieldaten konnten nicht geladen werden.</p>';W.stop&&W.stop();throw new Error('testansicht')}
var df=Math.round((Date.parse(new Date(Date.now()-6e4*new Date().getTimezoneOffset()).toISOString().slice(0,10))-Date.parse(D.d0))/864e5);
function neu(t){return String(t).replace(/\b20[2-4]\d-\d\d-\d\d/g,function(d){var q=Date.parse(d);return isNaN(q)?d:new Date(q+df*864e5).toISOString().slice(0,10)}).replace(/\b1[7-9]\d{11}\b/g,function(n){return String(+n+df*864e5)})}
if(g(P+'_da')===null){var sd=D.seed[rolle]||{};Object.keys(sd).forEach(function(k){SS.setItem(P+k,neu(sd[k]))});SS.setItem(P+'_da','1')}
/* storage of this tab in place of localStorage */
var tot=0,A={getItem:function(k){return g(P+k)},setItem:function(k,v){if(!tot)SS.setItem(P+k,String(v))},removeItem:function(k){SS.removeItem(P+k)},clear:function(){leer(rolle)},key:function(i){var L=ks();return i<L.length?L[i]:null}};
function ks(){var L=[],i,k;for(i=0;i<SS.length;i++){k=SS.key(i);if(k.indexOf(P)===0&&k!==P+'_da')L.push(k.slice(P.length))}return L}
var LS=new Proxy(A,{get:function(t,k){if(k==='length')return ks().length;if(typeof k==='symbol')return undefined;if(Object.prototype.hasOwnProperty.call(A,k))return A[k];var v=A.getItem(k);return v===null?undefined:v},set:function(t,k,v){A.setItem(k,v);return true},deleteProperty:function(t,k){A.removeItem(k);return true},has:function(t,k){return k in A||A.getItem(k)!==null},ownKeys:function(){return ks()},getOwnPropertyDescriptor:function(t,k){var v=typeof k==='string'?A.getItem(k):null;return v===null?undefined:{value:v,writable:true,enumerable:true,configurable:true}}});
try{W.Storage.prototype.clear=function(){rest()}}catch(e){}
/* small fictional server: fixed answers per role, member account and training with memory */
var JS=function(k,v){if(v===undefined){try{return JSON.parse(A.getItem(k)||'null')}catch(e){return null}}A.setItem(k,JSON.stringify(v));return v};
var log=W.__oxTstLog=[];
function b64(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
var UID='11111111-2222-4333-8444-555555555555';
function auth(u,b){if(/logout/.test(u))return {};var k=JS('_ktm')||'mia@beispiel.ch';if(b&&b.email){k=b.email;JS('_ktm',k)}if(/recover|resend/.test(u))return {};return {access_token:b64({alg:'x'})+'.'+b64({sub:UID,exp:4e9})+'.s',refresh_token:'test',expires_in:36e5,user:{id:UID,email:k}}}
function rpc(f,b){b=b||{};var K,C;
 if(f==='konto_set'){K=Object.assign(JS('_kto')||{mail:JS('_ktm')||'',alt:false,gesund:false,codes:[]},b.d||{});JS('_kto',K);return Object.assign({ok:true},K)}
 if(f==='konto_ich')return Object.assign({ok:true},JS('_kto')||{mail:JS('_ktm')||'',alt:false,gesund:false,codes:[]});
 if(f==='konto_tr'){C=JS('_ktr')||{};(b.rows||[]).forEach(function(x){if(x.x)delete C[x.id];else C[x.id]=x.d});JS('_ktr',C);return {ok:true,rows:b.since?[]:Object.keys(C).map(function(i){return {id:i,d:C[i]}}),now:new Date().toISOString(),no:[]}}
 if(f==='konto_pro')return rolle==='mitgliedpro'?{ok:true,pro:true,von:'abo',abo:{was:'tm',bis:new Date(Date.now()+25e8).toISOString()}}:{ok:true,pro:false,von:null,abo:null};
 if(f==='konto_loeschen'){JS('_kto',{});JS('_ktr',{});return {ok:true}}
 if(f==='stud_prof_get')return {ok:true,d:JS('_spr')||{}};if(f==='stud_prof_set'){JS('_spr',Object.assign(JS('_spr')||{},b.d||{}));return {ok:true}}
 if(f==='sync_pull')return {ok:true,rows:[],now:new Date().toISOString()};if(f==='sync_push')return {ok:true,n:(b.rows||[]).length};
 if(f==='check_code'){var c=String(b.p||'').trim().toUpperCase(),q=D.codes[c];return q?JSON.parse(neu(JSON.stringify(q))):null}
 var R=D.srv[rolle]||{};return Object.prototype.hasOwnProperty.call(R,f)?JSON.parse(neu(JSON.stringify(R[f]))):null}
function antw(u,b){if(/\/auth\/v1\//.test(u))return auth(u,b);var f=/\/rpc\/([a-z0-9_]+)/i.exec(u);return f?rpc(f[1],b):undefined}
function eigen(u){try{var q=new URL(u,location.href);return q.origin===location.origin||/^(blob|data):$/.test(q.protocol)}catch(e){return false}}
var TX={de:['In der Testansicht gesperrt: Es geht nichts nach draussen.','Testansicht','Zurücksetzen','Beenden','Alle Eingaben dieser Rolle löschen?','Nochmals tippen zum Löschen',{trainer:'Trainer/in',mitglied:'Mitglied · Training Gratis',mitgliedpro:'Mitglied · Training Pro',kunde:'Mitglied · Kunden-App',lernende:'Lernende',dozent:'Dozent/in'},'Nur Beispieldaten in diesem Tab'],
 en:['Blocked in the test view: nothing leaves this page.','Test view','Reset','Exit','','Tap again to delete',{trainer:'Trainer',mitglied:'Member · training, free',mitgliedpro:'Member · Training Pro',kunde:'Member · client app',lernende:'Learners',dozent:'Teacher'},'Sample data in this tab only'],
 fr:['Bloqué dans la vue test : rien ne sort de cette page.','Vue test','Réinitialiser','Quitter','','Toucher encore pour effacer',{trainer:'Coach',mitglied:'Membre · entraînement gratuit',mitgliedpro:'Membre · Training Pro',kunde:'Membre · app client',lernende:'Élèves',dozent:'Enseignant·e'},'Données d’exemple dans cet onglet seulement']};
function T(){return TX[String(document.documentElement.lang||'de').slice(0,2)]||TX.de}
function zu(w){log.push(w);try{var d=document.getElementById('oxtst');if(d){d.dataset.z=T()[0];clearTimeout(d._t);d._t=setTimeout(function(){delete d.dataset.z},3200)}}catch(e){}}
/* applied to this page and to the training frame */
function schloss(w){
 try{Object.defineProperty(w,'localStorage',{configurable:true,get:function(){return LS}})}catch(e){}
 var ft=w.fetch&&w.fetch.bind(w);w.fetch=function(i,o){var u=typeof i==='string'?i:i&&i.url||String(i);if(eigen(u))return ft(i,o);var b=null;try{b=JSON.parse(o&&o.body||'null')}catch(e){}var r=antw(u,b);if(r===undefined){zu(u.split('?')[0]);return Promise.resolve(new w.Response('{"ok":false,"err":"test"}',{status:503,headers:{'Content-Type':'application/json'}}))}return Promise.resolve(new w.Response(JSON.stringify(r),{status:200,headers:{'Content-Type':'application/json'}}))};
 var xo=w.XMLHttpRequest.prototype.open;w.XMLHttpRequest.prototype.open=function(a,u){if(!eigen(u)){zu(String(u).split('?')[0]);throw new Error('testansicht')}return xo.apply(this,arguments)};
 ['WebSocket','EventSource','RTCPeerConnection'].forEach(function(k){if(w[k])w[k]=function(u){zu(k);throw new Error('testansicht')}});
 var N=w.navigator,np=function(k,v){try{Object.defineProperty(N,k,{configurable:true,value:v})}catch(e){}};
 np('sendBeacon',function(){return true});np('share',function(){zu('share');return Promise.resolve()});np('canShare',function(){return true});
 var wo=w.open;w.open=function(u){if(u&&!eigen(u)){zu(String(u).split('?')[0]);return null}return wo.apply(w,arguments)};
 try{var NO=w.Notification;if(NO){Object.defineProperty(NO,'permission',{configurable:true,get:function(){return 'denied'}});NO.requestPermission=function(){return Promise.resolve('denied')}}}catch(e){}
 try{var ID=w.indexedDB,io=ID.open.bind(ID),idl=ID.deleteDatabase.bind(ID);Object.defineProperty(w,'indexedDB',{configurable:true,value:{open:function(n,v){var L=JS('_idb')||[];if(L.indexOf(n)<0){L.push(n);JS('_idb',L)}return v===undefined?io(P+n):io(P+n,v)},deleteDatabase:function(n){return idl(P+n)},cmp:ID.cmp.bind(ID),databases:function(){return Promise.resolve([])}}})}catch(e){}
 w.document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&!/^(javascript:|#)/.test(a.getAttribute('href')||'')&&!eigen(a.href)){e.preventDefault();e.stopImmediatePropagation();zu(a.href.split('?')[0])}},true);
 w.document.addEventListener('submit',function(e){var f=e.target;if(f.action&&!eigen(f.action)){e.preventDefault();zu('form')}},true);
 var c=w.document.createElement('meta');c.httpEquiv='Content-Security-Policy';c.content="connect-src 'self' data: blob:; form-action 'self'; frame-src 'self' data: blob:; img-src 'self' data: blob:; object-src 'none'";(w.document.head||w.document.documentElement).appendChild(c)}
var iD=W.indexedDB;
W.__oxTst=schloss;W.__oxTstRolle=rolle;document.documentElement.classList.add('oxtst');schloss(W);
function weg(r,f){try{(JS('_idb')||[]).forEach(function(n){iD.deleteDatabase(P+n)})}catch(e){}W.onbeforeunload=null;if(f||r!==rolle)tot=1;location.hash='#testansicht&r='+r+(f?'&neu':'');location.reload()}
function ende(){tot=1;var L=[],i;for(i=0;i<SS.length;i++)L.push(SS.key(i));try{(JS('_idb')||[]).forEach(function(n){iD.deleteDatabase(P+n)})}catch(e){}L.forEach(function(k){SS.removeItem(k)});location.hash='';location.reload()}
W.oxTestA={rolle:rolle,wechsel:function(r){if(RO[r])weg(r)},neu:function(){weg(rolle,1)},ende:ende,log:log,version:''};
document.addEventListener('DOMContentLoaded',function(){var h=document.createElement('div'),t=T(),s=document.createElement('style');h.id='oxtst';h.setAttribute('role','region');h.setAttribute('aria-label',t[1]);
 s.textContent='#oxtst{display:block!important;visibility:visible!important;opacity:1!important;position:fixed;left:0;top:38%;z-index:2147483000;font:500 13px/1.35 Figtree,system-ui,sans-serif;color:#fff}#oxtst>button{background:#16171a;color:#fff;border:1px solid #55585f;border-left:0;border-radius:0 12px 12px 0;padding:12px 5px;min-height:44px;writing-mode:vertical-rl;font:600 11px/1 Figtree,system-ui,sans-serif;cursor:pointer}#oxtst>div{display:none;position:fixed;left:0;top:8px;max-height:calc(100vh - 16px);overflow:auto;width:250px;background:#16171a;border:1px solid #55585f;border-radius:0 12px 12px 0;padding:14px;box-shadow:0 8px 30px rgba(0,0,0,.35)}#oxtst.auf>div{display:block}#oxtst>div b{display:block;font-size:15px}#oxtst>div small{display:block;color:#c9cbd0;font-size:12px;margin:2px 0 10px}#oxtst>div button{display:block;width:100%;min-height:44px;text-align:left;background:none;border:0;border-top:1px solid #34363c;color:#fff;font:500 14px/1.3 Figtree,system-ui,sans-serif;padding:8px 2px;cursor:pointer}#oxtst>div button[aria-pressed=true]{font-weight:700}#oxtst>div button[aria-pressed=true]:after{content:" ✓"}#oxtst[data-z]:after{content:attr(data-z);position:fixed;left:16px;right:16px;bottom:96px;margin:auto;max-width:360px;background:#16171a;border:1px solid #55585f;border-radius:12px;padding:12px 14px;text-align:center}@media print{#oxtst{display:none}}';
 h.innerHTML='<button type="button" data-tx="auf">'+t[1]+'</button><div><b>'+t[1]+'</b><small>'+t[7]+'<br><span></span></small>'+Object.keys(RO).map(function(r){return '<button type="button" data-tr="'+r+'" aria-pressed="'+(r===rolle)+'">'+t[6][r]+'</button>'}).join('')+'<button type="button" data-tx="neu">'+t[2]+'</button><button type="button" data-tx="ende">'+t[3]+'</button><button type="button" data-tx="auf">×</button></div>';
 W.fetch('/sw.js').then(function(x){return x.text()}).then(function(x){var v=(/C\s*=\s*'(oxivo-\d+)'/.exec(x)||[])[1]||'';W.oxTestA.version=v;h.querySelector('small span').textContent=v}).catch(function(){});document.head.appendChild(s);document.documentElement.appendChild(h);
 h.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('button');if(!b)return;if(b.dataset.tr)return weg(b.dataset.tr);var x=b.dataset.tx;if(x==='auf')h.classList.toggle('auf');else if(x==='ende')ende();else if(x==='neu'){if(b._s)weg(rolle,1);else{b._s=1;b.textContent=t[5]}}})});
})();
