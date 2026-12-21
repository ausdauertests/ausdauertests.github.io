(function(){
var RC={stud:['#2f5fb3','#173a7a'],doz:['#b8891c','#7a5a0c'],coach:['#b3243f','#6e1023'],all:['#4a4e56','#16171a'],admin:['#4a4e56','#16171a']};
var RN={stud:'Apprenant·e·s',doz:'Enseignant·e·s',coach:'Coach',all:'Accès test',admin:'Admin'};
var IC={send:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 3 10 14"/><path d="M21 3l-7 18-4-7-7-4z"/></svg>',
 user:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
 qr:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3M21 14v.01M14 21h3M21 18v3h-1"/></svg>',
 more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'};
var MI=window.KZMI||null;
function ic(k){var M={wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A9.9 9.9 0 1 0 12.04 2zm5.8 14.1c-.25.7-1.45 1.33-2 1.41-.52.08-1.17.11-1.89-.12-.43-.14-.99-.32-1.7-.63-3-1.29-4.94-4.3-5.09-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37l.57.01c.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.12.08.72-.17 1.42z"/></svg>',
 sms:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke-width="2.6"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
 copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M8 11H6.5A2.5 2.5 0 0 0 4 13.5v5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-5a2.5 2.5 0 0 0-2.5-2.5H16"/></svg>'};return M[k]}
var TPL={de:'{g} Hier ist dein Oxivo-Zugang.\nCode: {c}\nÖffne diesen Link, der Code ist dann schon eingetragen: {u}\nGültig bis {d}.',
 en:'{g} Here is your Oxivo access.\nCode: {c}\nOpen this link and the code is filled in for you: {u}\nValid until {d}.',
 fr:'{g} Voici ton accès Oxivo.\nCode : {c}\nOuvre ce lien, le code est déjà saisi : {u}\nValable jusqu’au {d}.'};
var TPK={de:'Hallo zusammen! Hier ist euer Oxivo-Zugang für die Klasse {k}.\nCode: {c}\nÖffnet diesen Link, der Code ist dann schon eingetragen: {u}\nGültig bis {d}.',
 en:'Hi everyone! Here is your Oxivo access for class {k}.\nCode: {c}\nOpen this link and the code is filled in for you: {u}\nValid until {d}.',
 fr:'Bonjour à toutes et à tous ! Voici votre accès Oxivo pour la classe {k}.\nCode : {c}\nOuvrez ce lien, le code est déjà saisi : {u}\nValable jusqu’au {d}.'};
var HI={de:['Hallo {n}!','Hallo!'],en:['Hi {n}!','Hi!'],fr:['Bonjour {n} !','Bonjour !']};
var SUB={de:'Dein Oxivo-Zugang',en:'Your Oxivo access',fr:'Ton accès Oxivo'};
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var DATA={};
function parse(e){var bt=e.querySelector('[data-adext]'),main=e.querySelector(':scope>div:not(.adbtns)'),nm=main&&main.querySelector('b'),cd=e.querySelector('.adcode'),tx=main?main.textContent:'',m=/(\d{2})\.(\d{2})\.(\d{4})/.exec(tx),pi=e.querySelector('.adpill.in');
 var x={id:bt?bt.dataset.adext:'',label:nm?nm.textContent.trim():'',code:cd?cd.textContent.trim():'',role:e.dataset.r||'all',valid_until:m?m[3]+'-'+m[2]+'-'+m[1]:'',last:!!pi,note:tx,class:''};
 if(x.role==='stud'){var k=/^(?:Klasse|Class|Classe)\s+(.+)$/i.exec(x.label);x.class=k?k[1]:''}
 if(x.id)DATA[x.id]=x;return x}
function byId(id){return DATA[id]}
function ini(l){var k=/^Klasse\s+(.+)$/i.exec(String(l||'').trim());if(k){var t=k[1].split(/\s+/);return t[t.length-1].slice(0,3).toUpperCase()}var w=String(l||'').replace(/\(.*?\)/g,'').replace(/^(Klasse|Class)\s+/i,'').trim().split(/\s+/).filter(Boolean);if(!w.length)return '?';var a=w[0][0]||'',b=w.length>1?(w[w.length-1][0]||''):(w[0][1]||'');return (a+b).toUpperCase()}
function lnk(c){return 'https://oxivo.app/#code='+encodeURIComponent(c)}
function dt(v){return String(v||'').split('-').reverse().join('.')}
function first(x){var l=String(x.label||'').replace(/\(.*?\)/g,'').trim();if(x.role==='stud'&&/^Klasse\s/i.test(l))return '';return l.split(/\s+/)[0]||''}
function msg(x,L){var n=first(x),t=x.role==='stud'&&x.class?TPK[L].replace('{k}',x.class):TPL[L].replace('{g}',n?HI[L][0].replace('{n}',n):HI[L][1]);if(!x.valid_until)t=t.replace(/\n[^\n]*\{d\}[^\n]*$/,'');return t.replace('{c}',x.code).replace('{u}',lnk(x.code)).replace('{d}',dt(x.valid_until))}
function rowsEnh(){var out=document.getElementById('adout'),w=document.getElementById('admcodes');if(!out||!w)return;
 w.classList.add('adkg');
 w.querySelectorAll('.adh').forEach(function(h){var n=h.nextElementSibling;while(n&&!n.classList.contains('adrow2'))n=n.nextElementSibling;var r=n&&n.dataset.r;if(r&&RC[r]){h.style.setProperty('--rc',RC[r][0]);h.classList.add('adkh')}});
 w.querySelectorAll('.adrow2:not(.adk)').forEach(function(e){var r=e.dataset.r||'all',x=parse(e);
  e.classList.add('adk');var c=RC[r]||RC.all;e.style.setProperty('--rc',c[0]);e.style.setProperty('--rc2',c[1]);
  var main=e.firstElementChild;if(!main)return;var nm=main.querySelector('b');
  var av=document.createElement('span');av.className='adkav';av.setAttribute('aria-hidden','true');av.textContent=ini(nm?nm.textContent:'');e.insertBefore(av,main);
  if(nm&&!main.querySelector('.adkrole')){var rl=document.createElement('span');rl.className='adkrole';rl.textContent=RN[r]||'';nm.insertAdjacentElement('afterend',rl)}
  var B=e.querySelector('.adbtns');if(!B||!x.id)return;var old=B.innerHTML;
  B.className='adbtns adkb';
  if(main.querySelector('.ad-w,.ad-x')&&!e.classList.contains('adoff')&&!main.querySelector('.adkx')){var st=main.querySelector('.adst')||main;st.insertAdjacentHTML('beforeend','<button type="button" class="adkx" data-adext="'+E(x.id)+'" title="Prolonger d’un an">+1 an</button>')}
  B.innerHTML=(x.code?'<button type="button" class="adkp" data-adksend="'+E(x.id)+'">'+IC.send+'<span>Envoyer le code</span></button>':'')
   +(x.last&&x.role!=='stud'?'<button type="button" class="adks" data-adkprof="'+E(x.id)+'">'+IC.user+'<span>Profil</span></button>':'')
   +(x.code?'<button type="button" class="adki" data-adqr="'+E(x.code)+'" data-k="'+E(x.class||x.label||'')+'" title="QR de connexion" aria-label="QR de connexion">'+IC.qr+'</button>':'')
   +'<details class="adkm"><summary class="adki" aria-label="Autres actions" title="Autres actions">'+IC.more+'</summary><div class="adkmp">'+old+'</div></details>'});
 out.querySelectorAll('.admkpi [data-admst]').forEach(function(b){b.classList.add('adkk')})}
function sheet(id){var x=byId(id);if(!x||!x.code)return;var L=(/Sprache\s*(EN|FR)/i.exec(x.note||'')||[])[1];L=L?L.toLowerCase():'de';var c=RC[x.role]||RC.all;
 var o=document.getElementById('adks');if(o)o.remove();o=document.createElement('div');o.id='adks';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Envoyer le code');o.style.setProperty('--rc',c[0]);o.style.setProperty('--rc2',c[1]);
 var share=!!navigator.share;
 o.innerHTML='<div class="adksb"><div class="adksh"><span class="adkav">'+E(ini(x.label))+'</span><div><small>Envoyer le code</small><b>'+E(x.label)+'</b><span class="adkrole">'+E(RN[x.role]||'')+'</span></div><button type="button" class="adksx" data-adksx aria-label="Fermer">'+IC.x+'</button></div>'
  +'<div class="adkscode"><code>'+E(x.code)+'</code><small>valable jusqu’au '+E(dt(x.valid_until))+'</small></div>'
  +'<div class="adksl" role="radiogroup" aria-label="Langue du message">'+['de','en','fr'].map(function(l){return '<button type="button" role="radio" data-adksl="'+l+'" aria-checked="'+(l===L)+'">'+l.toUpperCase()+'</button>'}).join('')+'</div>'
  +'<label class="adkst"><span>Message</span><textarea id="adkst" rows="5"></textarea></label>'
  +'<div class="adksg"><a class="adksbt wa" data-adkch="wa" target="_blank" rel="noopener">'+ic('wa')+'<b>WhatsApp</b></a><a class="adksbt" data-adkch="sms">'+ic('sms')+'<b>SMS</b></a><a class="adksbt" data-adkch="mail">'+ic('mail')+'<b>E-Mail</b></a>'
  +(share?'<button type="button" class="adksbt" data-adkch="share">'+ic('share')+'<b>Partager</b></button>':'')+'<button type="button" class="adksbt" data-adkch="copy">'+ic('copy')+'<b>Copier</b></button><button type="button" class="adksbt" data-adqr="'+E(x.code)+'" data-k="'+E(x.class||x.label||'')+'">'+IC.qr.replace(/width="18" height="18"/,'')+'<b>QR de connexion</b></button></div>'
  +'<p class="adksf" id="adksf" aria-live="polite"></p></div>';
 document.body.appendChild(o);o.dataset.id=x.id;setL(L);setTimeout(function(){var b=o.querySelector('[data-adksx]');if(b)b.focus()},30)}
function setL(L){var o=document.getElementById('adks');if(!o)return;var x=byId(o.dataset.id);if(!x)return;o.dataset.l=L;o.querySelectorAll('[data-adksl]').forEach(function(b){b.setAttribute('aria-checked',String(b.dataset.adksl===L))});var t=document.getElementById('adkst');t.value=msg(x,L);links()}
function links(){var o=document.getElementById('adks');if(!o)return;var t=document.getElementById('adkst').value,L=o.dataset.l||'de',e=encodeURIComponent(t);
 var a=o.querySelector('[data-adkch="wa"]');if(a)a.href='https://wa.me/?text='+e;a=o.querySelector('[data-adkch="sms"]');if(a)a.href='sms:?&body='+e;a=o.querySelector('[data-adkch="mail"]');if(a)a.href='mailto:?subject='+encodeURIComponent(SUB[L])+'&body='+e}
function fb(t){var f=document.getElementById('adksf');if(f){f.textContent=t;f.classList.add('on');clearTimeout(fb.t);fb.t=setTimeout(function(){f.classList.remove('on')},2200)}}
function close(){var o=document.getElementById('adks');if(o)o.remove()}
function prof(id){try{admClose()}catch(e){}try{ckOpen()}catch(e){}var n=0;(function w(){try{if(typeof CK!=='undefined'&&document.getElementById('ckbody')){ckProf('c:'+id);return}}catch(e){}if(++n<30)setTimeout(w,150)})()}
document.addEventListener('click',function(ev){var t=ev.target;
 var b=t.closest('[data-adksend]');if(b){ev.preventDefault();sheet(b.dataset.adksend);return}
 b=t.closest('[data-adkprof]');if(b){ev.preventDefault();prof(b.dataset.adkprof);return}
 if(t.closest('[data-adksx]')||t.id==='adks'){close();return}
 b=t.closest('[data-adksl]');if(b){setL(b.dataset.adksl);return}
 b=t.closest('[data-adkch]');if(b){var k=b.dataset.adkch,tx=(document.getElementById('adkst')||{}).value||'';
  if(k==='copy'){ev.preventDefault();(navigator.clipboard?navigator.clipboard.writeText(tx):Promise.reject()).then(function(){fb('Message copié')}).catch(function(){var a=document.getElementById('adkst');a.select();try{document.execCommand('copy');fb('Message copié')}catch(e){fb('Sélectionne et copie le texte')}})}
  else if(k==='share'){ev.preventDefault();navigator.share({text:tx}).catch(function(){})}else fb('Ouvert');return}
 var m=t.closest('.adkm');document.querySelectorAll('.adkm[open]').forEach(function(d){if(d!==m)d.open=false});
 if(t.closest('.adkmp button'))setTimeout(function(){var d=t.closest('.adkm');if(d)d.open=false},0)},true);
document.addEventListener('input',function(e){if(e.target&&e.target.id==='adkst')links()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.getElementById('adks')){e.stopPropagation();close()}},true);
(function(){var n=0;(function w(){if(typeof adRender==='function'&&!adRender.__adk){var r=adRender;adRender=function(){var v=r.apply(this,arguments);try{rowsEnh()}catch(e){}return v};adRender.__adk=1;return}if(++n<40)setTimeout(w,250)})()})();
var mo=new MutationObserver(function(){var v=document.getElementById('admv');if(v&&!v.hidden)try{rowsEnh()}catch(e){}});
(function w2(){var o=document.getElementById('adout');if(o)mo.observe(o,{childList:true,subtree:false});else setTimeout(w2,500)})();

function avEl(t,c){var a=document.createElement('i');a.className='adkav';a.setAttribute('aria-hidden','true');a.textContent=t;if(c){a.style.setProperty('--rc',c[0]);a.style.setProperty('--rc2',c[1])}return a}
function roleOf(t){t=String(t||'');return /^(Klasse|Class|Classe)\b/i.test(t)?'stud':/(Dozier|Lectur|Enseign)/i.test(t)?'doz':/(Trainer|Coach)/i.test(t)?'coach':'all'}
function tabsEnh(){var out=document.getElementById('adout');if(!out)return;
 out.querySelectorAll(':scope>details.adnew:not(#adnew) .adrow2:not(.adk)').forEach(function(e){if(e.closest('#admcodes'))return;var b=e.querySelector(':scope>div>b'),del=e.querySelector('[data-adkdel]');if(!b||!del)return;
  e.classList.add('adk','adkcl');var c=RC.stud;e.style.setProperty('--rc',c[0]);e.style.setProperty('--rc2',c[1]);e.insertBefore(avEl(ini('Klasse '+b.textContent.trim()),c),e.firstChild);
  var m=/(\d{2})\.(\d{2})\.(\d{4})/.exec(e.textContent);
  e.querySelectorAll('.adkc').forEach(function(k){var cd=k.querySelector('.adcode');if(!cd||k.querySelector('[data-adksend]'))return;var id='k:'+cd.textContent.trim();DATA[id]={id:id,label:'Klasse '+b.textContent.trim(),code:cd.textContent.trim(),role:'stud',class:b.textContent.trim(),valid_until:m?m[3]+'-'+m[2]+'-'+m[1]:'',last:false,note:''};
   var s=document.createElement('button');s.type='button';s.className='adcp adkp';s.dataset.adksend=id;s.innerHTML=IC.send+'<span>Envoyer le code</span>';k.appendChild(s)});
  var B=e.querySelector('.adbtns');if(B&&!B.querySelector('.adkm')){var d=document.createElement('details');d.className='adkm';d.innerHTML='<summary class="adki" aria-label="Autres actions" title="Autres actions">'+IC.more+'</summary><div class="adkmp"></div>';d.lastChild.appendChild(del);B.classList.add('adkb');B.appendChild(d)}});
 out.querySelectorAll('.adseen:not(.adk)').forEach(function(e){var b=e.querySelector('b'),sm=e.querySelector('small');e.classList.add('adk');var r=roleOf(sm?sm.textContent:''),c=RC[r]||RC.all;e.style.setProperty('--rc',c[0]);e.insertBefore(avEl(ini(b?b.textContent:''),c),e.firstChild)});
 out.querySelectorAll('.adtm:not(.adk)').forEach(function(e){var b=e.querySelector('.adtmh b');e.classList.add('adk');var h=e.querySelector('.adtmh');if(h)h.insertBefore(avEl(ini(b?b.textContent:''),['#b3243f','#6e1023']),h.firstChild)});
 out.querySelectorAll('[data-oxprev]:not(.adk)').forEach(function(e){var c=RC[e.dataset.oxprev];e.classList.add('adk');if(c){e.style.setProperty('--rc',c[0]);e.style.setProperty('--rc2',c[1])}});
 out.querySelectorAll(':scope>details.adnew').forEach(function(d){d.querySelectorAll('p.adnote').forEach(function(p){var par=p.parentElement;if(par!==d&&par.children.length===1&&!p.classList.contains('adkempty'))p.classList.add('adkempty')})})
 var ABC={'ab-p':'#2f9e5a','ab-t':'#2f5fb3','ab-l':'#b8891c','ab-e':'#d99a1e','ab-d':'#b3243f','ab-o':'#4a4e56'};
 out.querySelectorAll('.abrow:not(.adk)').forEach(function(e){var b=e.querySelector('.abm b'),st=e.querySelector('.abst');e.classList.add('adk');var c='#4a4e56';if(st)Object.keys(ABC).forEach(function(k){if(st.classList.contains(k))c=ABC[k]});e.style.setProperty('--rc',c);e.insertBefore(avEl(ini(b?b.textContent:''),[c,'color-mix(in srgb,'+c+' 60%,#000)']),e.firstChild);
  var cp=e.querySelector('[data-abcp]');if(cp&&!e.querySelector('[data-adksend]')){var code=cp.dataset.abcp,id='a:'+code;DATA[id]={id:id,label:b?b.textContent.trim():code,code:code,role:'coach',class:'',valid_until:'',last:false,note:''};var s=document.createElement('button');s.type='button';s.className='abcp adkp';s.dataset.adksend=id;s.innerHTML=IC.send+'<span>Envoyer le code</span>';cp.parentNode.appendChild(s)}});
 out.querySelectorAll('.orgcard:not(.adk)').forEach(function(e){var av=e.querySelector('.orgav');e.classList.add('adk');var c=av&&av.classList.contains('schule')?RC.stud:av&&av.classList.contains('studio')?RC.coach:RC.all;e.style.setProperty('--rc',c[0]);e.style.setProperty('--rc2',c[1])});
 [['.orgtop>div',['#2f5fb3','#d99a1e','#2f9e5a']],['.abtop>div',['#2f9e5a','#2f5fb3','#b8891c','#b3243f']]].forEach(function(z){out.querySelectorAll(z[0]+':not(.adk)').forEach(function(e,i){e.classList.add('adk');e.style.setProperty('--kc',e.classList.contains('warn')?(z[0][1]==='a'?'#b3243f':'#d99a1e'):z[1][i%z[1].length])})})}

function klEnh(){var out=document.getElementById('adout');if(!out)return;
 out.querySelectorAll('.adrow2.adkl.adk:not(.adk3)').forEach(function(e){e.classList.add('adk3');
  var par=e.parentNode;if(par&&!par.classList.contains('adklg')){var g=document.createElement('div');g.className='adklg';par.insertBefore(g,e);par.querySelectorAll(':scope>.adrow2.adkl').forEach(function(x){g.appendChild(x)})}
  var h=e.querySelector('.adklh'),nm=h&&h.querySelector('b');if(nm&&!h.querySelector('.adkrole')){var rl=document.createElement('span');rl.className='adkrole';rl.textContent=RN.stud;nm.insertAdjacentElement('afterend',rl)}
  if(h&&!e.querySelector('.adkmt')){var mt=document.createElement('div');mt.className='adkmt';mt.innerHTML='<div class="adkmtl"><b>–</b><span>actifs sur 7 jours</span><em></em></div><i><s></s></i>';h.insertAdjacentElement('afterend',mt)}
  var c=e.querySelector('.adklc'),bb=e.querySelector('.adklb'),dm=e.querySelector('.adkld');if(!c||!bb)return;
  var qr=bb.querySelector('[data-adqr]');if(qr){var q=document.createElement('button');q.type='button';q.className='adki';q.setAttribute('data-adqr',qr.getAttribute('data-adqr'));q.setAttribute('data-k',qr.getAttribute('data-k')||'');q.title='QR de connexion';q.setAttribute('aria-label','QR de connexion');q.innerHTML=IC.qr;c.appendChild(q)}
  var md=document.createElement('details');md.className='adkm';md.innerHTML='<summary class="adki" aria-label="Autres actions" title="Autres actions">'+IC.more+'</summary><div class="adkmp"></div>';var mp=md.lastChild;
  if(qr){qr.textContent=qr.textContent;mp.appendChild(qr)}
  [].slice.call(bb.querySelectorAll('button')).forEach(function(x){mp.appendChild(x)});
  if(dm)[].slice.call(dm.querySelectorAll('button')).forEach(function(x){mp.appendChild(x)});
  c.appendChild(md);bb.hidden=true;if(dm)dm.hidden=true;
  var v=e.querySelector('.adklv');if(v&&/ad-w|ad-x/.test(v.className)){var ex=mp.querySelector('[data-adkext]');if(ex){var x2=document.createElement('button');x2.type='button';x2.className='adkx';x2.setAttribute('data-adkext',ex.getAttribute('data-adkext'));x2.textContent=ex.textContent;c.appendChild(x2)}}});
 out.querySelectorAll('.adrow2.adkl.adk3').forEach(function(e){var K=e.querySelectorAll('.adkls .kst b');if(K.length<3)return;var n=parseInt(K[0].textContent,10),w=parseInt(K[2].textContent,10),a=isNaN(n)||n<1?'':(w/n>=.8?'g':w/n>=.5?'o':'r'),pc=a?Math.round(Math.min(1,w/n)*100):0;
  var key=a+'|'+w+'|'+n;if(e.dataset.amp===key)return;e.dataset.amp=key;e.classList.remove('ampg','ampo','ampr');if(a)e.classList.add('amp'+a);
  var mt=e.querySelector('.adkmt');if(!mt)return;mt.querySelector('b').textContent=a?w+' / '+n:'–';mt.querySelector('em').textContent=a?pc+' %':'';mt.querySelector('s').style.width=pc+'%'})}
var tq=0;var mo2=new MutationObserver(function(){if(tq)return;tq=setTimeout(function(){tq=0;var v=document.getElementById('admv');if(v&&!v.hidden)try{tabsEnh()}catch(e){}try{klEnh()}catch(e){}},60)});
(function w3(){var o=document.getElementById('adout');if(o){mo2.observe(o,{childList:true,subtree:true});try{tabsEnh()}catch(e){}}else setTimeout(w3,500)})();
try{rowsEnh()}catch(e){}
window.oxAdk={tabs:tabsEnh,rows:rowsEnh,sheet:sheet,msg:function(id,L){var x=byId(id);return x?msg(x,L||'de'):''}};
})();