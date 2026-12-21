/*MEPROFJS>*/(function(){
const LS='oxivo-me',LF='oxivo-mefoto',$=s=>document.querySelector(s),H=document.documentElement;
const sv=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const I={chev:'<path d="M9 6l6 6-6 6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M6 16c.6-1.6 1.7-2.3 3-2.3s2.4.7 3 2.3M14 10h4M14 13h4"/>',crown:'<path d="M4 17h16l-1.5-9-4.5 4-2-6-2 6-4.5-4z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',share:'<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>',print:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'};
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=()=>{try{return JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(e){return {}}};
const BM={st:'name',loc:'city',mail:'mail',tel:'tel',web:'web'};
const free=()=>H.classList.contains('oxfree');
const brand=()=>{if(free())return {};try{return JSON.parse(localStorage.getItem('oxivo-brand')||'{}')||{}}catch(e){return {}}};
const val=k=>{const g=get();if(g[k])return g[k];const b=brand();return BM[k]&&b[BM[k]]?String(b[BM[k]]):''};
let STQ=0;const stRole=()=>{try{return acc().s==='stud'}catch(e){return false}};
const spP=()=>{try{const P=typeof spGet==='function'?spGet():null;return P&&P.tok&&P.vn?P:null}catch(e){return null}};
async function stPush(){const P=spP(),A=acc(),L=local();if(!P||!L||!window.oxDB)return;try{await window.oxDB('stud_me_set',{p:A.c,student:(P.vn+' '+P.nn).trim(),tok:P.tok,d:L})}catch(e){}}
async function stPull(){const P=spP(),A=acc();if(!stRole()||!P||!window.oxDB)return;try{const r=await window.oxDB('stud_me_get',{p:A.c,student:(P.vn+' '+P.nn).trim(),tok:P.tok});if(r&&r.ok&&r.d)apply({d:r.d})}catch(e){}}
const syn=()=>{if(stRole()){clearTimeout(STQ);STQ=setTimeout(stPush,2000);return}try{window.synSoon&&window.synSoon()}catch(e){}};
const put=o=>{o.u=Date.now();try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}syn()};
const foto=()=>{try{return localStorage.getItem(LF)||''}catch(e){return ''}};
const role=()=>{try{return window.oxNav2&&window.oxNav2.R?window.oxNav2.R():''}catch(e){return ''}};
const trainer=r=>r==='pro'||r==='basis'||r==='coach';
const T=window.F?((t,o)=>window.F(t,o)):((t,o)=>o?t.replace(/\{(\w+)\}/g,(m,k)=>o[k]):t);
function acc(){try{return (window.oxAcc&&window.oxAcc())||{}}catch(e){return {}}}
function baseName(){const t=$('#oxtop .oxtnm b');let n=t&&t.firstChild?t.firstChild.textContent:'';if(!n){try{n=(typeof spName==='function'&&spName())||acc().l||''}catch(e){n=acc().l||''}}return String(n).replace(/\s*\([^)]*\)\s*$/,'').trim()}
function name(){return (get().n||baseName()||'').trim()}
function ini(n){const a=String(n||'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/).filter(Boolean).slice(0,2);return a.map(w=>w[0]).join('').toUpperCase()||'?'}
function rlTxt(r){return ({stud:'Apprenant·e·s',doz:'Enseignant·e·s',basis:'Coach · Basic',pro:'Coach · Pro',coach:'Coach',admin:'Admin'})[r]||''}
function paint(){const f=foto(),sig=f?String(f.length)+f.slice(-24):'';
 document.querySelectorAll('#nvpg .nvdark.mecard .nvav2,#oxdock [data-nv="prof"] .nvav,#oxtop .oxtav,.st2pt .st2av,#meov .meav,#mecv .vav').forEach(el=>{const sg=el.classList.contains('nofoto')?'':sig;if((el.dataset.mef||'')===sg&&el.dataset.mef!==undefined)return;el.dataset.mef=sg;const f2=sg?f:'';
  if(f2){el.style.backgroundImage='url("'+f2+'")';el.classList.add('mefoto')}else{el.style.backgroundImage='';el.classList.remove('mefoto')}})}
function pick(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const fl=i.files&&i.files[0];if(!fl)return;const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const S=320,z=0,c=document.createElement('canvas');c.width=c.height=S;const k=Math.min(img.width,img.height),x=c.getContext('2d');x.drawImage(img,(img.width-k)/2,(img.height-k)/2,k,k,z,z,S,S);
  try{localStorage.setItem(LF,c.toDataURL('image/jpeg',.82))}catch(e){toast(T('Photo trop grande – choisis-en une autre'));return}put(get());paint();if($('#meov'))meOpen();toast(T('Photo de profil enregistrée'))};img.src=r.result};r.readAsDataURL(fl)};i.click()}
function toast(t){try{if(window.oxToast)window.oxToast(t)}catch(e){}}
function mark(){const p=$('#nvpg');if(!p||p.hidden||p.dataset.k!=='prof')return;const c=p.querySelector('.nvgrid .nvdark');if(!c||c.querySelector('.nvlb'))return;
 if(!c.classList.contains('mecard')){c.classList.add('mecard');c.setAttribute('role','button');c.tabIndex=0;c.setAttribute('aria-label',T('Ouvrir mon profil'));c.insertAdjacentHTML('beforeend','<span class="mechev">'+sv(I.chev)+'</span>');
  const a=c.querySelector('.nvav2');if(a&&!a.querySelector('.mecam')){a.insertAdjacentHTML('beforeend','<span class="mecam" data-mepic aria-label="'+esc(T('Changer la photo de profil'))+'">'+sv(I.cam)+'</span>')}
  const pr=c.querySelector('.nvpro');if(pr){pr.dataset.meabo='1';pr.setAttribute('role','button');pr.setAttribute('aria-label',T('Voir l’abonnement'))}
  const g=get(),nb=c.querySelector('b');if(g.n&&nb&&nb.firstChild&&nb.firstChild.nodeType===3)nb.firstChild.textContent=g.n}
 {const n=prog(),nt=FILL.length+1,sm=c.querySelector('small');let pg=c.querySelector('.meprog');const tx=n<nt?T('Compléter le profil · {a}',{a:n+'/'+nt}):'';if(sm&&tx&&!pg){pg=document.createElement('span');pg.className='meprog';sm.after(pg)}if(pg&&!tx)pg.remove();else if(pg&&pg.textContent!==tx){pg.textContent=tx;pg.style.setProperty('--p',Math.round(n*100/nt)+'%')}}
 const r=role();{const S=p.querySelectorAll('.nvstats .nvstat');const L=trainer(r)?['lyku','ms','lyrt']:r==='stud'?['lern','rang','lern']:['kla','ko','ko'];S.forEach((s,i)=>{if(s.dataset.melink||!L[i])return;s.dataset.melink=L[i];s.dataset.nox='';s.setAttribute('role','button');s.tabIndex=0})}
 paint()}
let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;mark();paint()})}).observe(document.body,{childList:true,subtree:true});
setTimeout(stPull,4000);
function meOpen(){stPull();const r=role(),A=acc(),g=get(),n=name(),f=foto(),isP=r==='pro';let o=$('#meov');if(o)o.remove();o=document.createElement('div');o.id='meov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Mon profil'));
 const tg=(k,l,on)=>'<label class="metg"><span>'+l+'</span><input type="checkbox" data-meopt="'+k+'"'+(on?' checked':'')+'><i aria-hidden="true" data-nox=""></i></label>';
 const fld=(k,l,ph,w,ty)=>'<label'+(w?' class="w"':'')+'>'+l+'<input data-mek="'+k+'" type="'+(ty||'text')+'" value="'+esc(val(k))+'" placeholder="'+esc(ph)+'" autocomplete="off"></label>';
 const tr=true,st=r==='stud',pb=isP?'<i class="nvpro" data-meabo>PRO</i>':'';
 o.innerHTML='<div class="mew"><div class="mehd"><button type="button" class="meav'+(isP?' gold':'')+'" data-mepic aria-label="'+esc(T('Changer la photo de profil'))+'">'+esc(ini(n))+'<span class="mecam">'+sv(I.cam)+'</span></button><div style="min-width:0"><b>'+esc(n||T('Mon profil'))+pb+'</b><small>'+esc(rlTxt(r))+'</small></div><button type="button" class="mex" data-mex aria-label="'+esc(T('Fermer'))+'">'+sv(I.x)+'</button></div>'+
 (tr?'<section class="mesec"><h3>'+T('Infos pour la carte de visite')+'</h3><div class="mef">'+fld('n',T('Name'),baseName()||T('Prénom Nom'),1)+fld('fn',T('Fonction'),T('p. ex. Personal Trainer'),1)+fld('st',T('Studio ou entreprise'),T('p. ex. salle de fitness'))+fld('loc',T('Lieu'),T('p. ex. Basel'))+fld('mail',T('E-Mail'),'name@example.com',0,'email')+fld('tel',T('Téléphone'),'+41 …',0,'tel')+fld('web',T('Site web'),'www.example.ch',1,'url')+fld('ig','Instagram','@deinname')+fld('tt','TikTok','@deinname')+'</div><p class="menote">'+T(st||free()?'Sauvegardé avec ton compte.':'Sert aussi d’en-tête pour tes rapports et est sauvegardé avec ton compte.')+'</p></section>':'')+
 '<section class="mesec"><h3>'+T('Dans le rapport de test')+'</h3><p class="menote" style="margin:0 0 4px">'+T('Ton nom figure comme responsable du test dans le rapport.')+'</p>'+tg('pdf',T('Photo de profil dans le rapport'),!!g.pdf)+tg('qr',T('QR de contact dans le rapport'),g.qr!==0)+'</section>'+
 '<section class="mesec"><h3>'+T('Compte')+'</h3>'+
 (tr?'<button type="button" class="merow" data-mevk>'+sv(I.card)+'<span><b>'+T('Carte de visite avec QR code')+'</b><small>'+T('Les clients scannent et enregistrent ton contact')+'</small></span>'+sv(I.chev)+'</button>':'')+
 (r==='pro'||r==='basis'?'<button type="button" class="merow" data-meabo>'+sv(I.crown)+'<span><b>'+T(isP?'Abonnement Pro':'Débloquer Pro')+'</b><small>'+T(isP?'Statut, contenu et gestion':'Force, mode de vie, équipe et plus')+'</small></span>'+sv(I.chev)+'</button>':'')+
 (r==='stud'&&typeof spOpen==='function'?'<button type="button" class="merow" data-mesp>'+sv(I.user)+'<span><b>'+T('Nom et PIN')+'</b><small>'+T('Configurer ou modifier le profil')+'</small></span>'+sv(I.chev)+'</button>':'')+
 '<button type="button" class="merow" data-meset>'+sv(I.gear)+'<span><b>'+T('Paramètres')+'</b><small>'+T('Compte, affichage, langue')+'</small></span>'+sv(I.chev)+'</button>'+
 (f?'<button type="button" class="merow" data-mefdel>'+sv(I.trash)+'<span><b>'+T('Supprimer la photo de profil')+'</b><small>'+T('Revenir aux initiales')+'</small></span></button>':'')+'</section>'+
 (tr?'<div class="mebtns"><button type="button" class="main" data-mevk>'+sv(I.card)+T('Carte de visite')+'</button></div>':'')+'</div>';
 document.body.appendChild(o);paint();(o.querySelector('[data-mex]')||o).focus()}
function cur(){const o={};['fn','st','loc','mail','tel','web','ig','tt'].forEach(k=>{const v=val(k);if(v)o[k]=v});return o}
function vcard(g,n){const e=s=>String(s||'').replace(/[\\;,]/g,m=>'\\'+m).replace(/\n/g,' ');const p=String(n||'').trim().split(/\s+/),nn=p.length>1?p.pop():'',vn=p.join(' ')||n;
 return ['BEGIN:VCARD','VERSION:3.0','N:'+e(nn)+';'+e(vn)+';;;','FN:'+e(n),g.st?'ORG:'+e(g.st):'',g.fn?'TITLE:'+e(g.fn):'',g.tel?'TEL;TYPE=CELL:'+e(g.tel):'',g.mail?'EMAIL:'+e(g.mail):'',g.loc?'ADR;TYPE=WORK:;;;'+e(g.loc)+';;;':'',g.web?'URL:'+e(g.web):'','END:VCARD'].filter(Boolean).join('\n')}
const VK={kd:'',code:'',err:'',busy:0};
function vkS(){return Object.assign({m:'k',tel:0,mail:0,loc:1,web:1,ig:1,tt:1,d:'ox',ph:1,ox:1,an:'no',o:'q',e:'top'},get().vk||{})}
const tpU=()=>{try{return window.oxTp&&window.oxTp.url()||''}catch(e){return ''}};
const askMode=()=>trainer(role())&&vkS().m==='a';
const soc=g=>[g.ig?'Instagram '+g.ig:'',g.tt?'TikTok '+g.tt:''];
function logo(){const b=brand();return b.logo||get().lg||''}
function pickLogo(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const fl=i.files&&i.files[0];if(!fl)return;const rd=new FileReader();rd.onload=()=>{const img=new Image();img.onload=()=>{const k=Math.min(1,600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);let u=c.toDataURL('image/png');if(typeof logoTrim==='function'){try{u=logoTrim(c).c.toDataURL('image/png')}catch(e){}}
  if(!free()&&!stRole()){const b=brand();b.logo=u;try{localStorage.setItem('oxivo-brand',JSON.stringify(b));typeof brRefresh==='function'&&brRefresh(true)}catch(e){}put(get())}else{const g=get();g.lg=u;put(g)}vkRender();toast(T('Logo enregistré'))};img.src=rd.result};rd.readAsDataURL(fl)};i.click()}
const EKG='<svg class="vekg" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34h120l12-20 16 36 14-44 14 28h224" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function lgMode(){const V=vkS();return V.lg||(logo()?'eigen':'pas')}
function oxLogoCv(dk){const c=document.createElement('canvas');c.width=560;c.height=150;const x=c.getContext('2d'),FF=getComputedStyle(document.body).fontFamily||'sans-serif';oxMark(x,75,75,62,dk);x.font='700 104px '+FF;x.textBaseline='middle';x.fillStyle=dk?'#ffffff':'#16171a';x.fillText('oxivo',160,80);const w=Math.ceil(160+x.measureText('oxivo').width+6);const d=document.createElement('canvas');d.width=w;d.height=150;d.getContext('2d').drawImage(c,0,0);return d}
async function topLogo(dk){const m=lgMode();return m==='ox'?oxLogoCv(dk):m==='eigen'?await ldImg(logo()):null}
function lgDraw(c,x,lg,X,Y,w,h){x.drawImage(lg,X,Y,w,h);c._lg=[X,Y,w,h,lg]}
function nmT(c,x,t,X,Y,o){c._nm={t,X,Y,al:x.textAlign||'left',font:x.font,col:x.fillStyle};if(!(o&&o.noName))x.fillText(t,X,Y)}
function fnT(c,o,x,t,X,Y,sz,FF,col,al){c._fn={t,X,Y,sz,FF,col,al:al||'left'};if(!(o&&o.noName))oxCaps(x,t,X,Y,sz,FF,col,al)}
function vkPut(k,v){const g=get(),o=Object.assign({},g.vk||{});o[k]=v;g.vk=o;put(g)}
function curVk(){const g=cur(),V=vkS();['tel','mail','loc','web','ig','tt'].forEach(k=>{if(!V[k])delete g[k]});return g}
function kdList(){try{return (typeof kdAll==='function'?kdAll():[]).filter(x=>x&&x.id&&x.n).sort((a,b)=>String(a.n).localeCompare(String(b.n)))}catch(e){return []}}
const kzUrl=c=>'https://oxivo.app/#kz='+c;
const APPST='https://apps.apple.com/ch/app/oxivo/id6846186784';
function kdOf(id){return kdList().find(x=>x.id===id)||null}
function custMode(){return trainer(role())&&vkS().m==='c'}
function vkHTML(){const n=name(),r=role(),cm=custMode(),g=cm?{fn:val('fn'),st:val('st')}:curVk();const L=cm?[g.st].filter(Boolean):[g.st,g.loc,g.tel,g.mail,g.web].concat(soc(g)).filter(Boolean);
 const C=cm&&VK.kd?kdOf(VK.kd):null,qr=cm?(VK.code&&typeof qrSVG==='function'?qrSVG(kzUrl(VK.code)):''):(typeof qrSVG==='function'?qrSVG(vcard(g,n)):'');
 const lg=cm?(C?T('Pour {a}',{a:C.n})+' · '+T('Scanner = tes résultats'):T('Choisir la personne')):T('Enregistrer le contact : vise le code avec l’appareil photo');
 const V=vkS(),lgo=logo();return '<div class="mevk d-'+esc(V.d)+(cm?' cust':'')+'">'+(V.d==='ox'?EKG:'')+'<div>'+(lgo?'<img class="vlogo" alt="" src="'+lgo+'">':'')+'<div class="vav'+(r==='pro'?' gold':'')+(V.ph&&foto()?'':' nofoto')+'">'+esc(ini(n))+'</div><b>'+esc(n)+'</b><div class="vfn">'+esc(g.fn||rlTxt(r))+'</div>'+(L.length?'<ul>'+L.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+(cm&&VK.code?'<div class="vcode">'+T('Code')+' <b>'+esc(VK.code)+'</b></div>':'')+'</div><div class="vqr'+(qr?'':' empty')+'">'+qr+'</div><div class="vlg">'+esc(lg)+'</div><div class="vox"><i aria-hidden="true" data-nox=""></i><b>oxivo</b><span>oxivo.app</span></div></div>'}
function chip(k,l,on,a){return '<button type="button" class="mechip" '+a+'="'+k+'" aria-pressed="'+(on?'true':'false')+'">'+l+'</button>'}
function vkBody(){const hasF=!!foto(),V=vkS(),cm=custMode(),tr=trainer(role());let h='';
 if(tr)h+='<div class="meseg" role="tablist">'+chip('k',T('Contact'),!cm&&V.m!=='a','data-vkm')+chip('a',T('Demander un test'),V.m==='a','data-vkm')+chip('c',T('Accès client'),cm,'data-vkm')+'</div>';
 if(tr&&V.m==='a'&&!tpU())h+='<p class="menote">'+T('Avec ta page de coach, le QR code mène au formulaire « Demander un test ».')+' <button type="button" class="mechip" data-vktp>'+T('Créer la page')+'</button></p>';
 const sw=(k,l,bg,fg,ln)=>'<button type="button" class="vkt" data-vkd="'+k+'" aria-pressed="'+(V.d===k)+'"><span class="vksw" style="background:'+bg+';color:'+fg+'"><i style="background:'+ln+'"></i></span><span>'+l+'</span><b class="vkc">'+sv('<path d="M5 12.5l4.5 4.5L19 7"/>')+'</b></button>';
 const tt=(a,k,l,ic,on,dis)=>'<button type="button" class="vkt" '+a+'="'+k+'" aria-pressed="'+!!on+'"'+(dis?' disabled data-x':'')+'><span class="vki">'+sv(ic)+'</span><span>'+l+'</span><b class="vkc">'+sv('<path d="M5 12.5l4.5 4.5L19 7"/>')+'</b></button>';
 const grp=(t,inner,cls)=>'<div class="vkg"><h4>'+t+'</h4><div class="vkgrid'+(cls?' '+cls:'')+'">'+inner+'</div></div>';
 const lm=lgMode();h+='<div class="vkdes"><div class="vpw"><img class="vprev" alt="'+esc(T('Carte de visite'))+'"><canvas class="vanimc" hidden aria-hidden="true"></canvas></div><div class="vkctl"><div class="vkg"><h4>'+T('Nom et fonction')+'</h4><div class="vknf"><input data-vkn maxlength="60" value="'+esc(name())+'" placeholder="'+esc(T('Prénom Nom'))+'" aria-label="'+esc(T('Name'))+'"><input data-vkfn maxlength="60" value="'+esc(val('fn'))+'" placeholder="'+esc(rlTxt(role())||T('p. ex. Personal Trainer'))+'" aria-label="'+esc(T('Fonction'))+'"></div></div><div class="vkg"><h4>'+T('Texte pour la story Insta')+'</h4><div class="vknf"><input data-vkh maxlength="60" value="'+esc(V.h||'')+'" placeholder="'+esc(T('Je teste avec Oxivo'))+'"></div></div>';
 h+=grp(T('Modèle'),tt('data-vkp','druck',T('Impression et e-mail'),'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 8l9 6 9-6"/>',V.p==='druck')+tt('data-vkp','story',T('Story'),'<rect x="7" y="3" width="10" height="18" rx="2"/><circle cx="12" cy="11" r="2.5"/>',V.p==='story')+tt('data-vkp','sport',T('Sportif'),'<path d="M2 12h4l2-5 3 10 2-5h9"/>',V.p==='sport'),'c3');
 h+=grp(T('Format'),tt('data-vko','q',T('Paysage'),'<rect x="3" y="7" width="18" height="11" rx="2"/>',V.o!=='h')+tt('data-vko','h',T('Portrait'),'<rect x="7" y="3" width="11" height="18" rx="2"/>',V.o==='h'),'c2');
 h+=grp(T('Design'),sw('ox',T('Oxivo'),'#0f1012','#fff','#c9ced6')+sw('graphit',T('Graphite'),'#2a2c31','#fff','#c9ced6')+sw('hell',T('Clair'),'#fbfbf9','#16171a','#9da1a8')+sw('studio',T('Studio'),'#ffffff','#16171a','#16171a'),'c4');
 const ac=(k,l,bg)=>'<button type="button" class="vkt" data-vkac="'+k+'" aria-pressed="'+((V.ac||'auto')===k)+'"><span class="vksw" style="background:'+bg+'"></span><span>'+l+'</span><b class="vkc">'+sv('<path d="M5 12.5l4.5 4.5L19 7"/>')+'</b></button>';
 h+=grp(T('Couleur d’accent'),ac('auto',T('Automatique'),'linear-gradient(135deg,#a87e14,#f8e9b6 50%,#9da1a8 50%,#f2f3f5)')+ac('gold',T('Or'),'linear-gradient(135deg,#a87e14,#f8e9b6,#c9971a)')+ac('silber',T('Argent'),'linear-gradient(135deg,#8d9198,#f2f3f5,#9da1a8)')+ac('rot',T('Rouge'),'linear-gradient(135deg,#8e1b22,#ff8a8f,#b3242c)'),'c4');
 h+=grp(T('Ligne ECG'),tt('data-vke','none',T('Aucune'),'<path d="M4 12h16"/>',V.e==='none')+tt('data-vke','top',T('En haut'),'<path d="M3 7h6l1.5-3 2 6 1.5-3H21"/><path d="M3 17h18" opacity=".35"/>',(V.e||'top')==='top')+tt('data-vke','full',T('Toute la carte'),'<path d="M2 12h4l2-5 3 10 2-5h9"/>',V.e==='full')+tt('data-vke','logo',T('À travers le logo'),'<circle cx="17" cy="12" r="4"/><path d="M2 12h3l1.5-3 2 6 1.5-3H13"/>',V.e==='logo',V.ox===0),'c4');
 h+=grp(T('Logo en haut'),tt('data-vklg','pas',T('Aucun'),'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M5 18L19 6"/>',lm==='pas')+tt('data-vklg','eigen',logo()?T('Le mien'):T('Importer le vôtre'),'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 14l3-3 3 3 2-2 3 3"/>',lm==='eigen')+tt('data-vklg','ox','Oxivo','<circle cx="12" cy="12" r="8"/><path d="M6 12h3l1.5-3 2 6 1.5-3H18"/>',lm==='ox'),'c3');
 h+=grp(T('Animation'),tt('data-vkan','no',T('Aucune'),'<rect x="4" y="5" width="16" height="14" rx="2"/>',(V.an||'no')==='no')+tt('data-vkan','ekg',T('ECG animé'),'<path d="M3 12h4l2-5 3 10 2-5h7"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/>',V.an==='ekg')+tt('data-vkan','logo',T('Logo pulsé'),'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" opacity=".5"/><circle cx="12" cy="12" r="10" opacity=".25"/>',V.an==='logo'&&lm!=='pas',lm==='pas')+tt('data-vkan','name',T('Le nom apparaît'),'<path d="M4 17h4M10 17h3M15 17h5" opacity=".45"/><path d="M4 12h9"/><path d="M4 7h6" opacity=".7"/>',V.an==='name'),'c4');
 h+=grp(T('Extras'),(hasF?tt('data-vkf','ph',T('Photo'),'<circle cx="12" cy="9" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',!!V.ph):'')+tt('data-vkf','ox',T('petit oxivo en bas'),'<circle cx="12" cy="12" r="8"/><path d="M6 12h3l1.5-3 2 6 1.5-3H18"/>',V.ox!==0),'c3');
 if(!cm)h+=grp(T('Sur la carte'),[['tel',T('Téléphone'),'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'],['mail',T('E-Mail'),'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'],['loc',T('Lieu'),'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'],['web',T('Site web'),'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>'],['ig','Instagram','<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/>'],['tt','TikTok','<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.6 2.6 2.4 4.3 5 4.6"/>']].map(q=>tt('data-vkf',q[0],q[1],q[2],!!V[q[0]]&&!!val(q[0]),!val(q[0]))).join(''),'c3');
 else{const K=kdList();h+='<label class="mesel">'+T('Personne')+'<select data-vkkd><option value="">'+T('Choisir la personne')+'</option>'+K.map(x=>'<option value="'+esc(x.id)+'"'+(x.id===VK.kd?' selected':'')+(x.cons?'':' disabled')+'>'+esc(x.n)+(x.cons?'':' – '+T('sans consentement'))+'</option>').join('')+'</select></label>'+(VK.err?'<p class="menote" style="color:var(--bad)">'+esc(VK.err)+'</p>':'')+(VK.busy?'<p class="menote">'+T('Préparation de l’accès …')+'</p>':'')}
 h+='</div></div>';
  h+=vkHTML();
 const ok=!cm||!!VK.code;h+='<div class="mebtns"><button type="button" class="main" data-meshare'+(ok?'':' disabled')+'>'+sv(I.share)+T(cm?'Envoyer l’accès':'Partager le contact')+'</button><button type="button" data-meimg'+(ok?'':' disabled')+'>'+sv(I.img)+T('En image')+'</button><button type="button" data-mestory'+(ok?'':' disabled')+'>'+sv(I.img)+T('Story Insta')+'</button>'+(V.an&&V.an!=='no'?'<button type="button" data-mevid'+(ok?'':' disabled')+'>'+sv(I.img)+T('Story en vidéo')+'</button>':'')+(V.an&&V.an!=='no'?'<button type="button" data-mevidc'+(ok?'':' disabled')+'>'+sv(I.img)+T('Carte en vidéo')+'</button>':'')+'<button type="button" data-meprint'+(ok?'':' disabled')+'>'+sv(I.print)+T('Imprimer')+'</button>'+(cm?'':'<button type="button" data-mea5'+(ok?'':' disabled')+'>'+sv(I.print)+T('Présentoir A5')+'</button>')+'</div><p class="menote">'+T(cm?'Envoyer ouvre AirDrop, Messages ou WhatsApp. Le lien ouvre l’app Oxivo ou le navigateur, le code est déjà saisi.':'Téléphone et e-mail n’apparaissent que si tu les actives.')+'</p>';
 return h}
let PVT=0,PVA=0,PVS=0;function prevSoon(){clearTimeout(PVS);PVS=setTimeout(prevUpd,90)}
async function prevUpd(){const t=++PVT,im=$('#mecv .vprev');if(!im)return;try{const V=vkS(),an=(V.an==='logo'&&lgMode()==='pas')?'no':(V.an||'no');let c=VK.st?await storyCanvas():await cardCanvas('front');if(an==='name')c._alt=VK.st?await storyCanvas({noName:1}):await cardCanvas('front',{noName:1});c._loop=1;if(t!==PVT||!im.isConnected)return;
 let shown=c;if(VK.st&&c._ht){const d=document.createElement('canvas');d.width=c.width;d.height=c.height;const y=d.getContext('2d');y.drawImage(c,0,0);const [hx,hy,hw,hh]=c._ht;y.save();y.setLineDash([18,12]);y.lineWidth=5;y.strokeStyle='#e35d52';y.beginPath();y.roundRect?y.roundRect(hx,hy,hw,hh,28):y.rect(hx,hy,hw,hh);y.stroke();y.restore();shown=d}
 im.src=shown.toDataURL('image/png');im.style.aspectRatio=c.width+'/'+c.height;im.classList.toggle('vst',!!VK.st);const cv=$('#mecv .vanimc'),dk=V.d==='ox'||V.d==='graphit';cancelAnimationFrame(PVA);if(!cv)return;
 if(VK.st||an==='no'||matchMedia('(prefers-reduced-motion: reduce)').matches){cv.hidden=true;return}cv.hidden=false;const sc=Math.min(1,760/c.width);cv.width=Math.round(c.width*sc);cv.height=Math.round(c.height*sc);const x=cv.getContext('2d'),t0=performance.now();
 const f=()=>{if(!cv.isConnected||t!==PVT)return;animFrame(x,c,an,(performance.now()-t0)/1000,dk,sc);PVA=requestAnimationFrame(f)};f()}catch(e){}}
function vkRender(){const o=$('#mecv .mevkb');if(o){o.innerHTML=vkBody();paint();prevUpd()}}
function vkOpen(){let o=$('#mecv');if(o)o.remove();o=document.createElement('div');o.id='mecv';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Carte de visite'));
 o.innerHTML='<div class="mew"><div class="mehd"><div style="min-width:0"><b>'+T('Carte de visite')+'</b><small>'+T('Montrer, partager ou imprimer')+'</small></div><button type="button" class="mex" data-mecx aria-label="'+esc(T('Fermer'))+'">'+sv(I.x)+'</button></div><div class="mevkb">'+vkBody()+'</div></div>';document.body.appendChild(o);paint();prevUpd()}
async function vkPick(id){VK.kd=id;VK.code='';VK.err='';if(!id){vkRender();return}VK.busy=1;vkRender();const A=acc();
 try{const r=await window.oxDB('kz_create',{p:A.c,kd_id:id,renew:false});if(r&&r.ok&&r.code){VK.code=r.code;if(r.active===false)VK.err=T('L’accès est bloqué – réactive-le dans le profil client.')}else VK.err=r&&r.err==='sync'?T('Cette personne n’est pas encore dans le cloud – réessaie dans un instant.'):r&&r.err==='role'?T('L’accès client est inclus dans Oxivo Pro.'):T('Cela n’a pas marché – réessaie.')}catch(e){VK.err=T('Pas de connexion.')}
 VK.busy=0;if(VK.kd===id)vkRender()}
function custMsg(){const C=kdOf(VK.kd);let t='';try{t=typeof kzmMsg==='function'?kzmMsg(C,VK.code):''}catch(e){}if(!t)t=kzUrl(VK.code);return t+'\n\n'+T('App pour iPhone :')+' '+APPST}
async function share(){const n=name();
 if(custMode()){if(!VK.code)return;const t=custMsg();try{if(navigator.share){await navigator.share({title:'Oxivo',text:t});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);toast(T('Texte copié'))}catch(e){}return}
 const g=curVk(),v=vcard(g,n);try{const fl=new File([v],(n||'contact').replace(/[^\w\u00C0-\u024F-]+/g,'_')+'.vcf',{type:'text/vcard'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share(tpU()?{files:[fl],title:n,text:T('Demande un test chez moi :')+' '+tpU()}:{files:[fl],title:n});return}}catch(e){if(e&&e.name==='AbortError')return}
 const t=[n,g.fn,g.st,g.loc,g.tel,g.mail,g.web,g.ig,g.tt,tpU()].filter(Boolean).join('\n');try{if(navigator.share){await navigator.share({title:n,text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(t);toast(T('Contact copié'))}catch(e){}}
const ldImg=u=>new Promise(ok=>{if(!u)return ok(null);const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=u});
function cardData(){const n=name(),r=role(),cm=custMode(),V=vkS(),g=cm?{fn:val('fn'),st:val('st')}:curVk(),C=cm&&VK.kd?kdOf(VK.kd):null;
 return {n,r,cm,V,fn:g.fn||rlTxt(r),L:cm?[g.st].filter(Boolean):[g.st,g.loc,g.tel,g.mail,g.web].concat(soc(g)).filter(Boolean),qr:cm?(VK.code?kzUrl(VK.code):''):askMode()&&tpU()?tpU():vcard(g,n),code:cm?VK.code:'',cap:cm?(C?T('Scanner = tes résultats'):''):askMode()&&tpU()?T('Scanner = demander un test chez moi'):T('Enregistrer le contact : vise le code avec l’appareil photo'),lab:cm?T('Scanner = tes résultats'):askMode()&&tpU()?T('Demander un test'):T('Enregistrer le contact'),who:C?C.n:''}}
const MXL=6;
function oxBg(x,W,H,dk,gr){const z0=0;if(dk){x.fillStyle=gr?'#26282d':'#0f1012';x.fillRect(z0,z0,W,H);const g=x.createRadialGradient(W*.18,-H*.1, 10,W*.18,-H*.1,Math.max(W,H)*1.1);g.addColorStop(0,'rgba(255, 255, 255,.10)');g.addColorStop(.55,'rgba(255, 255, 255,.02)');g.addColorStop(1,'rgba(0, 0, 0, 0)');x.fillStyle=g;x.fillRect(z0,z0,W,H)}
 else{x.fillStyle='#fbfbf9';x.fillRect(z0,z0,W,H);const g=x.createRadialGradient(W*.85,H*1.1, 10,W*.85,H*1.1,Math.max(W,H));g.addColorStop(0,'rgba(44, 46, 51,.06)');g.addColorStop(1,'rgba(44, 46, 51, 0)');x.fillStyle=g;x.fillRect(z0,z0,W,H)}
 const m=Math.round(Math.min(W,H)*.035);x.strokeStyle=dk?'rgba(255, 255, 255,.13)':'rgba(44, 46, 51,.16)';x.lineWidth=1.6;x.strokeRect(m,m,W-2*m,H-2*m)}
function acK(D){const a=vkS().ac;return a==='gold'?true:a==='silber'?false:a==='rot'?'rot':D.r==='pro'}
function oxMetal(x,x0,y0,x1,y1,gold){const g=x.createLinearGradient(x0,y0,x1,y1);if(gold==='rot'){g.addColorStop(0,'#8e1b22');g.addColorStop(.5,'#ff8a8f');g.addColorStop(1,'#b3242c')}else if(gold){g.addColorStop(0,'#a87e14');g.addColorStop(.5,'#f8e9b6');g.addColorStop(1,'#c9971a')}else{g.addColorStop(0,'#8d9198');g.addColorStop(.5,'#f2f3f5');g.addColorStop(1,'#9da1a8')}return g}
function ekgBeat(x0,w,Y,a){const P=[],f=(t,y)=>P.push([x0+t*w,Y-y*a]);f(0,0);f(.18,0);for(let k=1;k<=6;k++){const t=k/6;f(.18+.12*t,Math.sin(Math.PI*t)*.12)}f(.34,0);f(.38,0);f(.41,-.14);f(.45,1);f(.49,-.32);f(.52,0);f(.6,0);for(let k=1;k<=8;k++){const t=k/8;f(.6+.2*t,Math.sin(Math.PI*t)*.24)}f(.84,0);f(1,0);return P}
function ekgLine(X0,X1,Y,a,beats){const P=[[X0,Y]],n=beats||1,seg=(X1-X0)/n;for(let b=0;b<n;b++){const bw=Math.min(seg*.62,a*5.2),bx=X0+b*seg+(seg-bw)/2;P.push([bx,Y]);ekgBeat(bx,bw,Y,a).forEach(q=>P.push(q))}P.push([X1,Y]);return P}
function oxEkgP(x,P,dk,lw,al){if(!P||P.length<2)return;const X0=P[0][0],X1=P[P.length-1][0];x.save();const g=x.createLinearGradient(X0,0,X1,0);const c=dk?'255, 255, 255':'44, 46, 51';g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(.12,'rgba('+c+','+(al||.6)+')');g.addColorStop(.88,'rgba('+c+','+(al||.6)+')');g.addColorStop(1,'rgba('+c+',0)');
 x.lineJoin='round';x.lineCap='round';if(dk){x.shadowColor='rgba(255, 255, 255,.35)';x.shadowBlur=lw*3}x.strokeStyle=g;x.lineWidth=lw;x.beginPath();P.forEach((p,k)=>k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore()}
function oxEkg(x,X0,X1,Y,amp,dk,lw){const P=ekgLine(X0,X1,Y,amp*1.45,1);oxEkgP(x,P,dk,lw*1.15,.75);return P}
function oxMark(x,cx,cy,r,dk){x.save();x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fillStyle='#16171a';x.fill();x.lineWidth=r*.2;x.strokeStyle=oxMetal(x,cx-r,cy-r,cx+r,cy+r,false);x.stroke();x.strokeStyle='#ffffff';x.lineWidth=r*.16;x.lineJoin='round';x.lineCap='round';const k=r/12;x.beginPath();[[-8, 0],[-4.5, 0],[-2.2,-5.5],[1.4, 5.5],[3.8, 0],[8, 0]].forEach((p,i)=>{const X=cx+p[0]*k,Y=cy+p[1]*k;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke();x.restore()}
function oxFoot(x,W,Y,dk,FF,sz,align,X0){const r=sz*.62,txt='oxivo',url='oxivo.app';x.save();x.textAlign='left';x.font='700 '+sz+'px '+FF;const w1=x.measureText(txt).width;x.font='500 '+(sz*.78)+'px '+FF;const w2=x.measureText(url).width;const tw=r*2+10+w1+14+w2,X=align==='left'?X0:(W-tw)/2;
 oxMark(x,X+r,Y-sz*.33,r,dk);x.__mk=[X+r,Y-sz*.33,r,X+r*2+10+w1+14+w2];x.fillStyle=dk?'#ffffff':'#16171a';x.font='700 '+sz+'px '+FF;x.fillText(txt,X+r*2+10,Y);x.fillStyle=dk?'rgba(255, 255, 255,.6)':'rgba(44, 46, 51,.6)';x.font='500 '+(sz*.78)+'px '+FF;x.fillText(url,X+r*2+10+w1+14,Y);x.restore()}
function oxFootV(D,x,W,Y,dk,FF,sz,align,X0){if(D.V.ox!==0){oxFoot(x,W,Y,dk,FF,sz,align,X0);return}x.save();x.globalAlpha=.55;x.font='500 '+Math.round(sz*.58)+'px '+FF;x.fillStyle=dk?'#ffffff':'#2c2e33';x.textAlign=align==='left'?'left':'center';x.textBaseline='alphabetic';x.fillText(T('créé avec oxivo.app'),align==='left'?X0:W/2,Y);x.restore()}
function oxCaps(x,t,X,Y,sz,FF,col,align){x.save();x.font='600 '+sz+'px '+FF;x.fillStyle=col;x.textAlign=align||'left';try{x.letterSpacing=Math.round(sz*.16)+'px'}catch(e){}x.fillText(String(t||'').toUpperCase(),X,Y);x.restore()}
function oxTile(x,X,Y,w,r,dk){x.save();x.shadowColor=dk?'rgba(0, 0, 0,.45)':'rgba(44, 46, 51,.18)';x.shadowBlur=w*.12;x.shadowOffsetY=w*.03;x.fillStyle='#fff';x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+w,r);x.arcTo(X+w,Y+w,X,Y+w,r);x.arcTo(X,Y+w,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();x.fill();x.restore()}
async function oxAvatar(x,D,cx,cy,av,dk,FF){const fo=D.V.ph&&foto()?await ldImg(foto()):null;x.save();x.beginPath();x.arc(cx,cy,av/2, 0,Math.PI*2);x.fillStyle=dk?'#f4f5f7':'#eceef0';x.fill();x.clip();if(fo)x.drawImage(fo,cx-av/2,cy-av/2,av,av);else{x.font='700 '+Math.round(av*.36)+'px '+FF;x.fillStyle='#16171a';x.textAlign='center';x.textBaseline='middle';x.fillText(ini(D.n),cx,cy+2)}x.restore();
 x.lineWidth=Math.max(5,av*.055);x.strokeStyle=oxMetal(x,cx-av/2,cy-av/2,cx+av/2,cy+av/2,acK(D));x.beginPath();x.arc(cx,cy,av/2, 0,Math.PI*2);x.stroke()}
async function cardCanvas(side,o){const D=cardData(),V=D.V,hoch=V.o==='h',W=hoch?650:1004,H=hoch?1004:650,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),dk=V.d==='ox'||V.d==='graphit',z0=0,E=V.ox===0&&V.e==='logo'?'top':(V.e||'top');
 const FF=getComputedStyle(document.body).fontFamily||'sans-serif',fnt=(w,s)=>{x.font=w+' '+s+'px '+FF};const ink=dk?'#ffffff':'#1c1d21',sub=dk?'rgba(255, 255, 255,.68)':'rgba(44, 46, 51,.66)';
 const fit=(t,mw)=>{t=String(t||'');if(x.measureText(t).width<=mw)return t;while(t.length>1&&x.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…'};
 oxBg(x,W,H,dk,V.d==='graphit');c._lg=null;c._nm=null;c._fn=null;const lg=await topLogo(dk),P=hoch?52:64,qi=await ldImg(D.qr?qrPng(D.qr):'');c._ekg=null;c._mk=null;
 if(E==='full'){c._ekg=ekgLine(P*.4,W-P*.4,hoch?H*.3:H*.64,hoch?60:70,hoch?2:3);oxEkgP(x,c._ekg,dk,3,dk?.13:.1)}
 const foot=(Y,sz,al,X0)=>{oxFootV(D,x,W,Y,dk,FF,sz,al,X0);if(V.ox!==0&&x.__mk){c._mk=x.__mk.slice();x.__mk=null}};
 const logoLine=(xa,xb)=>{if(E==='logo'&&c._mk){const m=c._mk,Y=m[1];c._ekg=ekgLine(xa,xb,Y,m[2]*2.1,1);oxEkgP(x,c._ekg,dk,3,.8)}};
 if(side==='back'){let top=P+6;if(lg){const h=V.d==='studio'?96:60,w=Math.min(W*.6,lg.width*h/lg.height);lgDraw(c,x,lg,(W-w)/2,top,w,w*lg.height/lg.width);top+=h+22}else if(E==='top'){c._ekg=oxEkg(x,W*.25,W*.75,top+30, 22,dk,3);top+=70}else top+=30;
  const qs=Math.min(hoch?380:300,H-top-150,W-2*P);if(qi){oxTile(x,(W-qs)/2-16,top,qs+32, 22,dk);x.drawImage(qi,(W-qs)/2,top+16,qs,qs)}
  oxCaps(x,fit(D.cap+(D.code?' · '+D.code:''),W-2*P),W/2,H-P-58, 19,FF,sub,'center');foot(H-P+2,25);if(E==='logo'&&c._mk){const m=c._mk;c._ekg=ekgLine(P,m[0]-m[2]-10,m[1],m[2]*1.1,1);oxEkgP(x,c._ekg,dk,3,.7)}return c}
 if(hoch){let y=P+8;if(lg){const h=V.d==='studio'?90:56,w=Math.min(W-2*P,lg.width*h/lg.height),hh=w*lg.height/lg.width;lgDraw(c,x,lg,(W-w)/2,y,w,hh);y+=hh+26}else if(E==='top'){c._ekg=oxEkg(x,W*.18,W*.82,y+26,22,dk,3);y+=64}else y+=20;
  const av=150;await oxAvatar(x,D,W/2,y+av/2,av,dk,FF);y+=av+64;x.textAlign='center';fnt('700',42);x.fillStyle=ink;nmT(c,x,fit(D.n,W-2*P),W/2,y,o);y+=34;fnT(c,o,x,fit(D.fn,W-2*P),W/2,y,17,FF,sub,'center');y+=22;
  x.fillStyle=oxMetal(x,W/2-45,y,W/2+45,y,acK(D));x.fillRect(W/2-45,y,90,2.5);y+=40;fnt('400',22);x.fillStyle=ink;x.textAlign='center';
  const qs=qi?190:0,qy=H-P-74-qs;D.L.slice(z0,MXL).forEach(l=>{if(y<qy-46){x.fillText(fit(l,W-2*P),W/2,y);y+=31}});if(D.code&&y<qy-30){fnt('700',24);x.fillText(T('Code')+' '+D.code,W/2,y)}x.textAlign='left';
  if(qi){const qx=(W-qs)/2;oxTile(x,qx-14,qy-14,qs+28,18,dk);x.drawImage(qi,qx,qy,qs,qs);oxCaps(x,D.lab,W/2,qy-30,14,FF,sub,'center')}
  foot(H-P+4,22);if(E==='logo'&&c._mk){const m=c._mk;logoLine(P*.6,m[0]-m[2]-6)}return c}
 const qs=qi?206:0,qx=W-P-qs,qy=H-P-qs-6;
 if(dk&&!lg&&E==='top')c._ekg=oxEkg(x,W*.5,W-P,P+40, 24,dk,3);else if(!dk&&!lg&&E==='top')c._ekg=oxEkg(x,W*.5,W-P,P+40, 24,dk,3);
 let y=P;if(lg){const h=V.d==='studio'?100:56,w=Math.min(V.d==='studio'?520:300,lg.width*h/lg.height),hh=w*lg.height/lg.width;lgDraw(c,x,lg,P,y,w,hh);y+=hh+30}
 const av=112;await oxAvatar(x,D,P+av/2,y+av/2,av,dk,FF);
 const mw=W-2*P-qs-36;let ty=y+av+62;fnt('700',44);x.fillStyle=ink;x.textAlign='left';nmT(c,x,fit(D.n,mw),P,ty,o);ty+=36;fnT(c,o,x,fit(D.fn,mw),P,ty,18,FF,sub);ty+=24;
 x.fillStyle=oxMetal(x,P,ty,P+90,ty,acK(D));x.fillRect(P,ty,90, 2.5);ty+=40;fnt('400',23);x.fillStyle=ink;
 D.L.slice(z0,MXL).forEach(l=>{if(ty<H-P-44){x.fillText(fit(l,mw),P,ty);ty+=32}});if(D.code&&ty<H-P-30){fnt('700',26);x.fillText(T('Code')+' '+D.code,P,ty)}
 if(qi){oxTile(x,qx-14,qy-14,qs+28, 18,dk);x.drawImage(qi,qx,qy,qs,qs);oxCaps(x,D.lab,W-P,qy-32, 15,FF,sub,'right')}
 foot(H-P+6,21,'left',P);if(E==='logo'&&c._mk){const m=c._mk;logoLine(m[3]+24,(qi?qx-34:W-P))}return c}
async function storyCanvas(o){const D=cardData(),W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),dk=D.V.d==='ox'||D.V.d==='graphit',E=D.V.ox===0&&D.V.e==='logo'?'top':(D.V.e||'top'),FF=getComputedStyle(document.body).fontFamily||'sans-serif';
 const ink=dk?'#ffffff':'#1c1d21',sub=dk?'rgba(255, 255, 255,.68)':'rgba(44, 46, 51,.66)',fnt=(w,s)=>{x.font=w+' '+s+'px '+FF};const z0=0;
oxBg(x,W,H,dk,D.V.d==='graphit');c._ekg=null;c._mk=null;if(E==='full'){c._ekg=ekgLine(40,W-40,H*.5,110,3);oxEkgP(x,c._ekg,dk,4,dk?.16:.12)}
 const wrap=(t,mw,lh,y0,mx)=>{const w=String(t||'').split(/\s+/);let l='',y=y0,n=0;for(const v of w){const tt=l?l+' '+v:v;if(x.measureText(tt).width>mw&&l){x.fillText(l,W/2,y);y+=lh;l=v;if(++n>=mx-1)break}else l=tt}if(l){x.fillText(l,W/2,y);y+=lh}return y};
 x.textAlign='center';c._lg=null;c._nm=null;c._fn=null;const lg=await topLogo(dk);let y=190;if(lg){const h=100,w=Math.min(480,lg.width*h/lg.height);lgDraw(c,x,lg,(W-w)/2,y,w,w*lg.height/lg.width);y+=h+70}else if(E==='top'){c._ekg=oxEkg(x,W*.22,W*.78,y+40, 34,dk,4);y+=130}else y+=60
 fnt('700',84);x.fillStyle=ink;const WP={m:180,lh:98,n:3};const hy0=y+60-78;y=wrap(D.V.h||T('Je teste avec Oxivo'),W-WP.m,WP.lh,y+60,WP.n);c._ht=[60,hy0,W-120,y-hy0-40];
 x.fillStyle=oxMetal(x,W/2-70,y,W/2+70,y,acK(D));x.fillRect(W/2-70,y-26, 140, 3);
 const av=220;await oxAvatar(x,D,W/2,y+50+av/2,av,dk,FF);y+=50+av+96;
 x.textAlign='center';fnt('700',62);x.fillStyle=ink;nmT(c,x,D.n,W/2,y,o);y+=56;fnT(c,o,x,D.fn,W/2,y,28,FF,sub,'center');y+=62;fnt('400',36);x.fillStyle=ink;D.L.slice(z0,WP.n).forEach(l=>{x.fillText(l,W/2,y);y+=50});
 const qi=await ldImg(D.qr?qrPng(D.qr):'');if(qi){const qs=270,qx=(W-qs)/2,qy=Math.min(y+50,H-qs-330);oxTile(x,qx-24,qy-24,qs+48, 30,dk);x.drawImage(qi,qx,qy,qs,qs);oxCaps(x,D.lab,W/2,qy+qs+86, 24,FF,sub,'center')}
 oxFootV(D,x,W,H-118,dk,FF,42);if(D.V.ox!==0&&x.__mk){c._mk=x.__mk.slice();x.__mk=null;if(E==='logo'){const m=c._mk;c._ekg=ekgLine(60,m[0]-m[2]-14,m[1],m[2]*1.3,1);oxEkgP(x,c._ekg,dk,4,.75)}}x.textAlign='left';return c}
async function saveStory(){const c=await storyCanvas();const b=await new Promise(r=>c.toBlob(r,'image/png'));if(!b)return;const n='oxivo-story.png';
 try{const fl=new File([b],n,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share(tpU()?{files:[fl],text:tpU()}:{files:[fl]});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(T('Image enregistrée'))}

function ekgLen(P){let L=[0];for(let k=1;k<P.length;k++)L.push(L[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));return L}
function ekgAt(P,L,d){let k=1;while(k<L.length&&L[k]<d)k++;if(k>=L.length)return P[P.length-1];const a=P[k-1],b=P[k],f=(d-L[k-1])/((L[k]-L[k-1])||1);return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
const ez=v=>v<=0?0:v>=1?1:1-Math.pow(1-v,3);
function hbeat(t){const u=t%1.1,g=(m,w)=>Math.exp(-Math.pow((u-m)/w,2));return g(.1,.06)+.55*g(.34,.07)}
function animFrame(x,base,an,t,dk,sc){x.drawImage(an==='name'&&base._alt?base._alt:base,0,0,x.canvas.width,x.canvas.height);const s=sc||1,P=base._ekg,G=base._lg;
 if(an==='ekg'&&P){const L=ekgLen(P),tot=L[L.length-1],head=(t%1.6)/1.6*tot,tail=tot*.22;x.save();x.lineCap='round';x.lineJoin='round';const col=dk?'255, 90, 118':'179, 36, 63';
  for(let k=0;k<24;k++){const d0=head-tail+tail*k/24,d1=head-tail+tail*(k+1)/24;if(d1<=0)continue;const a=ekgAt(P,L,Math.max(0,d0)),b=ekgAt(P,L,d1);x.strokeStyle='rgba('+col+','+(.05+.95*k/24)+')';x.lineWidth=5*s;x.beginPath();x.moveTo(a[0]*s,a[1]*s);
   const n=6;for(let q=1;q<=n;q++){const p=ekgAt(P,L,Math.max(0,d0)+(d1-Math.max(0,d0))*q/n);x.lineTo(p[0]*s,p[1]*s)}x.stroke()}
  const h=ekgAt(P,L,head);x.shadowColor='rgba('+col+',1)';x.shadowBlur=24*s;x.fillStyle='#fff';x.beginPath();x.arc(h[0]*s,h[1]*s,7*s,0,Math.PI*2);x.fill();x.restore()}
 else if(an==='logo'&&G){const [X,Y,w,h,img]=G,cx=X+w/2,cy=Y+h/2,b=hbeat(t),k=1+.075*b,u=t%1.1,q=ez(Math.max(0,u-.08)/.75);x.save();x.scale(s,s);
  if(u>.08&&q<1){x.globalAlpha=(1-q)*.32;x.strokeStyle=dk?'#ffffff':'#b3243f';x.lineWidth=3;x.beginPath();x.ellipse(cx,cy,(w/2+10)*(1+q*.28),(h/2+10)*(1+q*.28*Math.max(1,w/h)),0,0,Math.PI*2);x.stroke();x.globalAlpha=1}
  x.shadowColor=dk?'rgba(255,255,255,.55)':'rgba(179,36,63,.32)';x.shadowBlur=6+26*b;x.drawImage(img,cx-w*k/2,cy-h*k/2,w*k,h*k);x.restore()}
 else if(an==='name'&&base._nm){const N=base._nm,F=base._fn,L=base._loop?5.6:1e9,u=t%L,out=base._loop?1-ez(Math.max(0,u-5.1)/.5):1;x.save();x.scale(s,s);x.font=N.font;x.fillStyle=N.col;x.textBaseline='alphabetic';
  const ch=[...N.t],tw=x.measureText(N.t).width;let cx=N.al==='center'?N.X-tw/2:N.al==='right'?N.X-tw:N.X;x.textAlign='left';
  ch.forEach((c2,i)=>{const a=ez((u-.25-i*.04)/.45)*out;const cw=x.measureText(c2).width;if(a>0){x.globalAlpha=a;x.fillText(c2,cx,N.Y+(1-a)*14)}cx+=cw});
  if(F){const a=ez((u-.45-ch.length*.04)/.6)*out;if(a>0){x.globalAlpha=a;oxCaps(x,F.t,F.X,F.Y+(1-a)*8,F.sz,F.FF,F.col,F.al)}}x.restore()}}
async function saveVid(what){const V=vkS(),an=(V.an==='logo'&&lgMode()==='pas')?'no':(V.an||'no');if(an==='no'){what==='card'?saveImg():saveStory();return}const btn=$('#mecv [data-mevid'+(what==='card'?'c':'')+']');if(btn){btn.disabled=true;btn.dataset.l=btn.innerHTML;btn.textContent=T('Création de la vidéo …')}
 const done=()=>{if(btn){btn.disabled=false;btn.innerHTML=btn.dataset.l||T('En vidéo')}};
 try{const base=what==='card'?await cardCanvas('front'):await storyCanvas(),c=document.createElement('canvas');if(an==='name')base._alt=what==='card'?await cardCanvas('front',{noName:1}):await storyCanvas({noName:1});c.width=base.width;c.height=base.height;const x=c.getContext('2d'),dk=V.d==='ox'||V.d==='graphit';
  if(!c.captureStream||typeof MediaRecorder==='undefined'){done();toast(T('La vidéo n’est pas disponible sur cet appareil – une image est enregistrée.'));what==='card'?saveImg():saveStory();return}
  const ty=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';
  const st=c.captureStream(30),rec=new MediaRecorder(st,ty?{mimeType:ty,videoBitsPerSecond:6e6}:{}),ch=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
  const D=6400,t0=performance.now(),fr=()=>{const t=(performance.now()-t0)/1000;animFrame(x,base,an,t,dk,1);if(performance.now()-t0<D)requestAnimationFrame(fr);else rec.stop()};
  const fin=new Promise(ok=>{rec.onstop=ok});rec.start(200);fr();await fin;
  const b=new Blob(ch,{type:(ty||'video/webm').split(';')[0]}),ext=/mp4/.test(b.type)?'mp4':'webm',n=(what==='card'?'oxivo-visitenkarte.':'oxivo-story.')+ext;done();
  try{const fl=new File([b],n,{type:b.type});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share(tpU()?{files:[fl],text:tpU()}:{files:[fl]});return}}catch(e){if(e&&e.name==='AbortError')return}
  const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(T('Vidéo enregistrée'))}catch(e){done();toast(T('La vidéo n’est pas disponible sur cet appareil – une image est enregistrée.'));what==='card'?saveImg():saveStory()}}
async function saveImg(){const c=await cardCanvas('front'),n=(name()||'card').replace(/[^\w\u00C0-\u024F-]+/g,'_');const b=await new Promise(r=>c.toBlob(r,'image/png'));if(!b)return;
 try{const fl=new File([b],n+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share(tpU()?{files:[fl],title:name(),text:tpU()}:{files:[fl],title:name()});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(T('Image enregistrée'))}
async function prn(){const fr=(await cardCanvas('front')).toDataURL('image/png'),bk=(await cardCanvas('back')).toDataURL('image/png'),one=custMode(),N=one?1:(vkS().o==='h'?9:10);
 const cell=u=>'<div class="c"><img src="'+u+'"></div>',pg=u=>'<div class="pg">'+Array.from({length:N},()=>cell(u)).join('')+'</div>';
 const ho=vkS().o==='h',cw=ho?55:85,chh=ho?85:55,css='@page{size:A4;margin:12mm 15mm}body{margin:0}.pg{display:grid;grid-template-columns:repeat('+(ho?3:2)+','+cw+'mm);grid-auto-rows:'+chh+'mm;justify-content:center;page-break-after:always}.c{width:'+cw+'mm;height:'+chh+'mm;outline:.1mm dashed #bbb;outline-offset:0}.c img{width:'+cw+'mm;height:'+chh+'mm;display:block}.pg:last-child{page-break-after:auto}';
 const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.appendChild(f);window.__mePrintHTML=pg(fr)+pg(bk);
 f.srcdoc='<!doctype html><html><head><meta charset="utf-8"><style>'+css+'</style></head><body>'+pg(fr)+pg(bk)+'</body></html>';
 f.onload=()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(()=>f.remove(),2000)}}
async function prnA5(){const g=get(),old=g.vk&&g.vk.o;vkPut('o','h');let u;try{u=(await cardCanvas('front')).toDataURL('image/png')}finally{vkPut('o',old||'q')}const ask=vkS().m==='a'&&tpU();
 const ttl=ask?T('Scanne-moi – demande un test'):T('Scanne-moi – enregistre le contact'),sub=ask?T('Endurance, force ou mode de vie – je te recontacte.'):T('Scanne avec l’appareil photo et enregistre.');
 const css='@page{size:A5;margin:0}body{margin:0;font-family:"DM Sans",-apple-system,Helvetica,Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}.a5{width:148mm;height:210mm;box-sizing:border-box;padding:12mm 14mm;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fff;color:#16171a;text-align:center}.a5 h1{font-size:22pt;margin:0 0 2mm;letter-spacing:-.3pt}.a5 p{font-size:11pt;margin:0 0 7mm;color:#555}.a5 img{width:96mm;height:148mm;border-radius:4mm;box-shadow:0 1mm 4mm rgba(0,0,0,.25)}.a5 small{margin-top:5mm;font-size:8pt;color:#888}';
 const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.appendChild(f);const body='<div class="a5"><h1>'+esc(ttl)+'</h1><p>'+esc(sub)+'</p><img src="'+u+'"><small>oxivo.app</small></div>';window.__mePrintHTML=body;
 f.srcdoc='<!doctype html><html><head><meta charset="utf-8"><style>'+css+'</style></head><body>'+body+'</body></html>';f.onload=()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(()=>f.remove(),2000)}}
function saveField(i){const g=get(),k=i.dataset.mek,v=i.value.trim();if(v)g[k]=v;else delete g[k];put(g);
 if(BM[k]&&!free()){const b=brand();if(v)b[BM[k]]=v;else delete b[BM[k]];b.v2=1;try{localStorage.setItem('oxivo-brand',JSON.stringify(b));typeof brRefresh==='function'&&brRefresh(true)}catch(e){}}if(i.dataset.mek==='n'){const b=$('#meov .mehd b');if(b&&b.firstChild)b.firstChild.textContent=v||baseName()}}
document.addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('#mecv [data-vkh]')&&!VK.st){VK.st=1;prevUpd()}});document.addEventListener('focusout',e=>{if(e.target.closest&&e.target.closest('#mecv [data-vkh]')){setTimeout(()=>{const a=document.activeElement;if(!(a&&a.closest&&a.closest('#mecv [data-vkh]'))&&VK.st){VK.st=0;prevUpd()}},150)}});
document.addEventListener('input',e=>{const h=e.target.closest&&e.target.closest('#mecv [data-vkh]');if(h){vkPut('h',h.value.trim());VK.st=1;prevSoon();return}const nn=e.target.closest&&e.target.closest('#mecv [data-vkn],#mecv [data-vkfn]');if(nn){const g=get();g[nn.matches('[data-vkn]')?'n':'fn']=nn.value.trim();put(g);prevSoon();return}const i=e.target.closest&&e.target.closest('#meov [data-mek]');if(i)saveField(i)});
document.addEventListener('change',e=>{const sk=e.target.closest&&e.target.closest('#mecv [data-vkkd]');if(sk){vkPick(sk.value);return}const i=e.target.closest&&e.target.closest('#meov [data-meopt]');if(!i)return;const g=get();if(i.dataset.meopt==='pdf'){if(i.checked)g.pdf=1;else delete g.pdf}else{if(i.checked)delete g.qr;else g.qr=0}put(g)});
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('#meov [data-mex]')||t.id==='meov'){$('#meov').remove();const p=$('#nvpg');if(p&&p.dataset.k==='prof'&&!p.hidden&&window.oxNav2)try{window.oxNav2.go('prof')}catch(x){}return}
 if(t.closest('#mecv [data-mecx]')||t.id==='mecv'){$('#mecv').remove();return}
 const vm=t.closest('#mecv [data-vkm]');if(vm){vkPut('m',vm.dataset.vkm);vkRender();if(vm.dataset.vkm==='a'&&window.oxTp)window.oxTp.load(true).then(()=>{if(vkS().m==='a')vkRender()});return}const va=t.closest('#mecv [data-vkan]');if(va&&!va.disabled){vkPut('an',va.dataset.vkan);vkRender();return}const vl=t.closest('#mecv [data-vklg]');if(vl){const k=vl.dataset.vklg;if(k==='eigen'&&(!logo()||lgMode()==='eigen')){vkPut('lg','eigen');pickLogo();return}vkPut('lg',k);vkRender();return}if(t.closest('#mecv [data-vktp]')){$('#mecv').remove();window.oxTp&&window.oxTp.setup();return}if(t.closest('#mecv [data-mevid]')){saveVid('story');return}if(t.closest('#mecv [data-mevidc]')){saveVid('card');return}const vo=t.closest('#mecv [data-vko]');if(vo){vkPut('p','');vkPut('o',vo.dataset.vko);vkRender();return}const ve=t.closest('#mecv [data-vke]');if(ve&&!ve.disabled){vkPut('p','');vkPut('e',ve.dataset.vke);vkRender();return}const vd=t.closest('#mecv [data-vkd]');if(vd){vkPut('p','');vkPut('d',vd.dataset.vkd);vkRender();return}if(t.closest('#mecv [data-vklogo]')){pickLogo();return}if(t.closest('#mecv [data-meimg]')){saveImg();return}if(t.closest('#mecv [data-mestory]')){saveStory();return}const vf=t.closest('#mecv [data-vkf]');if(vf&&!vf.disabled){const k=vf.dataset.vkf;vkPut(k,vkS()[k]?0:1);if(k==='ox'&&vkS().ox===0&&vkS().e==='logo')vkPut('e','top');vkRender();return}
 if(t.closest('#mecv [data-meshare]')){share();return}if(t.closest('#mecv [data-meprint]')){prn();return}if(t.closest('#mecv [data-mea5]')){prnA5();return}const vp=t.closest('#mecv [data-vkp]');if(vp){const P={druck:{o:'q',d:'ox',e:'top',an:'no'},story:{o:'h',d:'ox',e:vkS().ox===0?'top':'logo',an:'logo'},sport:{o:'q',d:'graphit',e:'full',an:'ekg'}}[vp.dataset.vkp];if(P){Object.keys(P).forEach(k=>vkPut(k,P[k]));vkPut('p',vp.dataset.vkp);vkRender()}return}const vac=t.closest('#mecv [data-vkac]');if(vac){vkPut('ac',vac.dataset.vkac);vkRender();return}
 if(t.closest('#meov [data-mevk]')){vkOpen();return}
 if(t.closest('#meov [data-meset]')){$('#meov').remove();if(window.oxNvSet)window.oxNvSet('');return}
 if(t.closest('#meov [data-mesp]')){$('#meov').remove();spOpen();return}
 if(t.closest('#meov [data-mefdel]')){try{localStorage.removeItem(LF)}catch(x){}put(get());paint();meOpen();return}
 const c=t.closest('#nvpg .nvdark.mecard,#meov');
 if(c&&t.closest('[data-mepic]')){e.preventDefault();e.stopPropagation();pick();return}
 if(c&&t.closest('[data-meabo]')){e.preventDefault();e.stopPropagation();if(typeof aboOpen==='function'&&role()==='pro')aboOpen();else{const b=document.querySelector('[data-nvpro]');if(b)b.click();else if(typeof aboOpen==='function')aboOpen()}return}
 if(t.closest('#nvpg .nvdark.mecard')){e.preventDefault();e.stopPropagation();meOpen();return}
 const s=t.closest('#nvpg .nvstat[data-melink]');if(s){e.preventDefault();e.stopPropagation();const k=s.dataset.melink;const cl=x=>{const b=document.querySelector('#nvpg '+x);if(b)b.click();return !!b};
 if(k==='ms')cl('[data-nvms]');else if(k==='lern')cl('[data-nvlern]');else if(k==='rang'){if(typeof rkPop==='function')rkPop()}else if(k==='kla'){try{window.oxNav2.go('kla')}catch(x){}}else if(k==='ko'){if(!cl('[data-nvgo="#kontrolle"]'))location.hash='#kontrolle'}else{const x=document.createElement('button');x.dataset.lygo=k;x.hidden=true;document.body.appendChild(x);x.click();x.remove()}}
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const v=$('#mecv');if(v){v.remove();e.stopPropagation();return}const o=$('#meov');if(o){o.remove();e.stopPropagation();return}}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('#nvpg .nvdark.mecard,#nvpg .nvstat[data-melink]')){e.preventDefault();e.target.click()}},true);
const FILL=['fn','st','loc','mail','tel'];
function prog(){let n=foto()?1:0;FILL.forEach(k=>{if(val(k))n++});return n}
function lead(){const g=get(),n=name(),o={n:n,fn:val('fn')};if(g.pdf&&foto())o.f=foto();if(g.qr!==0)o.qr=vcard(curVk(),n);return o}
function qrPng(t){try{const q=qrcode(0,'M');q.addData(t);q.make();const N=q.getModuleCount(),S=8,c=document.createElement('canvas');c.width=c.height=(N+2)*S;const x=c.getContext('2d');x.fillStyle='#fff';const z=0;x.fillRect(z,z,c.width,c.height);x.fillStyle='#000';for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(q.isDark(i,j))x.fillRect((j+1)*S,(i+1)*S,S,S);return c.toDataURL('image/png')}catch(e){return ''}}
window.oxLeadSuf=()=>{const n=name();return n?': '+n:''};
window.oxLeadPDF=async(doc,M,y,gp)=>{if(gp<12)return;const L=lead(),qs=12,ps=10;let x=M+75;
 if(L.qr){const u=qrPng(L.qr);if(u){x-=12;doc.addImage(u,'PNG',x,y-12.5,qs,qs)}}
 if(L.f){x-=12;try{doc.saveGraphicsState();doc.circle(x+5,y-6.5,5,null);doc.clip();doc.discardPath();doc.addImage(L.f,'JPEG',x,y-11.5,ps,ps);doc.restoreGraphicsState()}catch(e){try{doc.restoreGraphicsState()}catch(x2){}}}};
window.oxLeadHTML=()=>{const L=lead();let h='';if(L.f)h+='<img alt="" src="'+L.f+'" style="width:10mm;height:10mm;border-radius:50%;object-fit:cover">';if(L.qr&&typeof qrSVG==='function')h+='<span style="display:inline-block;width:12mm">'+qrSVG(L.qr).replace('<svg','<svg style="width:12mm;height:12mm;display:block"')+'</span>';return h?'<span style="float:right;display:flex;gap:2mm;align-items:center;margin-top:-14mm">'+h+'</span>':''};
{const o=window.oxCond;if(typeof o==='function'&&!o.__me){window.oxCond=function(m){const C=o(m)||{kv:[]};const n=name();if(n&&!C.kv.some(x=>x[0]==='Responsable du test'))C.kv=C.kv.concat([['Responsable du test',n+(val('fn')?' · '+val('fn'):'')]]);return C};window.oxCond.__me=1}}
function local(){const g=get(),f=foto();if(!g.u&&!f)return null;const o=Object.assign({},g);if(f)o.f=f;return o}
function apply(r){if(!r||r.x||!r.d)return;const d=r.d,g=get();if((+d.u||0)<=(+g.u||0))return;const o=Object.assign({},d);delete o.f;try{localStorage.setItem(LS,JSON.stringify(o));if(d.f)localStorage.setItem(LF,d.f);else localStorage.removeItem(LF)}catch(e){}paint();const p=$('#nvpg');if(p&&!p.hidden&&p.dataset.k==='prof'&&!$('#meov'))try{window.oxNav2.go('prof')}catch(e){}}
window.oxMe={ini:()=>ini(name()),name,saveVid,cardCust:()=>{vkPut('m','c');vkOpen()},cardKontakt:()=>{vkPut('m','k');vkOpen()},storyCanvas,cardCanvas,saveImg,prn,vkPick,custMsg,curVk,open:meOpen,card:vkOpen,paint,vcard,local,apply,pull:stPull,push:stPush,lead};
})();/*<MEPROFJS*/
;/*PROF2JS>*/(()=>{
const $=s=>document.querySelector(s),H=document.documentElement;
const T=window.F?((t,o)=>window.F(t,o)):((t,o)=>o?t.replace(/\{(\w+)\}/g,(m,k)=>o[k]):t);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sv=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const I={x:'<path d="M6 6l12 12M18 6 6 18"/>',chev:'<path d="M9 6l6 6-6 6"/>',inbox:'<path d="M4 13l2.5-7h11L20 13v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M6 16c.8-1.6 2-2.2 3-2.2s2.2.6 3 2.2M15 10h3M15 13h3"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',share:'<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6h14v-6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',tel:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',wa:'<path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/><path d="M9 9.5c.4 2 2.5 4.1 4.5 4.5l1-1.2 1.8.8c-.3 1.3-1.3 1.8-2.3 1.6-3-.6-5.3-2.9-5.9-5.9-.2-1 .3-2 1.6-2.3l.8 1.8z"/>',ig:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',tt:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.6 2.6 2.4 4.3 5 4.6"/>',check:'<path d="M5 12.5l4.5 4.5L19 7"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'};
const acc=()=>{try{return (window.oxAcc&&window.oxAcc())||{}}catch(e){return {}}};
const role=()=>{try{return window.oxNav2&&window.oxNav2.R?window.oxNav2.R():''}catch(e){return ''}};
const isPC=()=>!!$('#oxtop')&&matchMedia('(min-width: 900px)').matches;
const can=()=>{const A=acc();return !!A.c&&(A.s==='coach'||A.s==='admin'||A.s==='all'||role()==='pro')};
const tr=()=>{const r=role();return r==='pro'||r==='basis'||r==='coach'};
const toast=t=>{try{window.oxToast&&window.oxToast(t)}catch(e){}};
const db=(f,a)=>window.oxDB?window.oxDB(f,a):Promise.reject(new Error('db'));
const LSME='oxivo-me';
const me=()=>{try{return JSON.parse(localStorage.getItem(LSME)||'{}')||{}}catch(e){return {}}};
const brand=()=>{try{return JSON.parse(localStorage.getItem('oxivo-brand')||'{}')||{}}catch(e){return {}}};
const meVal=k=>{const g=me();if(g[k])return g[k];const b=brand(),m={st:'name',loc:'city',mail:'mail',tel:'tel',web:'web'};return m[k]&&b[m[k]]?String(b[m[k]]):''};
const mePut=o=>{const g=Object.assign(me(),o);Object.keys(o).forEach(k=>{if(o[k]===''||o[k]==null)delete g[k]});g.u=Date.now();try{localStorage.setItem(LSME,JSON.stringify(g))}catch(e){}try{window.synSoon&&window.synSoon()}catch(e){}try{window.oxMe&&window.oxMe.paint()}catch(e){}};
const myName=()=>{const n=me().n;if(n)return n;const b=$('#oxtop .oxtnm b');return b&&b.firstChild?String(b.firstChild.textContent||'').trim():''};
const ini=n=>String(n||'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'·';
const foto=()=>{try{return localStorage.getItem('oxivo-mefoto')||''}catch(e){return ''}};
const slugOf=n=>String(n||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,32);
const TESTS=[['aus','Test d’endurance'],['kraft','Test de force'],['ls','Conseil mode de vie'],['check','Bilan forme'],['pt','Coaching personnel']];
const GIC={fit:'<path d="M13 3L4 14h7l-1 7 9-11h-7z"/>',aus:'<path d="M3 12h4l2-5 3.5 10 2.5-6 1.5 1H21"/>',kraft:'<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',gew:'<path d="M5 8h14l-1.5 12h-11z"/><path d="M9 8a3 3 0 0 1 6 0"/>',ges:'<path d="M12 21c-4.5-2.6-8-6-8-10a4 4 0 0 1 8-1.5A4 4 0 0 1 20 11c0 4-3.5 7.4-8 10z"/>',wk:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/>',neu:'<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/>',m:'<circle cx="12" cy="14" r="4"/><path d="M12 4v3M4.9 8.9l2 2M19.1 8.9l-2 2M2 18h20"/>',mi:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',a:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',we:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M14 15h3v3h-3z"/>',d:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h2"/>',n:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M10 14l3 2-3 2"/>',f:'<path d="M7 7h11l-3-3M17 17H6l3 3"/>'};
const tl=(at,v,on,lab,ic)=>'<button type="button" class="pbt" '+at+'="'+v+'" aria-pressed="'+!!on+'"><span class="pbti">'+sv(ic||'')+'</span><span class="pbtl">'+lab+'</span><span class="pbkc" aria-hidden="true">'+sv(I.check)+'</span></button>';
const GOALS=[['fit','Être en meilleure forme'],['gew','Perdre du poids'],['kraft','Prendre du muscle'],['aus','Augmenter l’endurance'],['ges','Dos et santé'],['wk','Compétition']];
const TIC={aus:'<path d="M3 12h4l2-5 3.5 10 2.5-6 1.5 1H21"/>',kraft:'<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',ls:'<path d="M12 21c-4.5-2.6-8-6-8-10a4 4 0 0 1 8-1.5A4 4 0 0 1 20 11c0 4-3.5 7.4-8 10z"/>',check:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',pt:'<circle cx="12" cy="7" r="3"/><path d="M6 21v-2a6 6 0 0 1 12 0v2"/>'};
const tLab=k=>{const x=TESTS.find(t=>t[0]===k);return x?T(x[1]):k};

const TP={slug:'',data:null,open:0,t:0,busy:0};
const LST='oxivo-tp';
try{const c=JSON.parse(localStorage.getItem(LST)||'null');if(c&&c.slug){TP.slug=c.slug;TP.data=c.data||null;TP.open=+c.open||0}}catch(e){}
const url=s=>'https://oxivo.app/#t='+(s||TP.slug);
async function load(force){if(!can())return TP;if(TP.busy||(!force&&Date.now()-TP.t<170000))return TP;TP.busy=1;
 try{const r=await db('tp_mine',{p:acc().c});if(r&&r.ok){const was=TP.open;if(r.none){TP.slug='';TP.data=null;TP.open=0}else{TP.slug=r.slug;TP.data=r.data||{};TP.open=+r.open||0}TP.t=Date.now();
  try{localStorage.setItem(LST,JSON.stringify({slug:TP.slug,data:TP.data,open:TP.open}))}catch(e){}
  if(TP.open>was&&was>=0&&TP.t0)toast(TP.open===1?T('Nouvelle demande de test'):T('{n} demandes de test ouvertes',{n:TP.open}));TP.t0=1;badge()}}catch(e){}TP.busy=0;return TP}
function badge(){document.querySelectorAll('[data-tpn]').forEach(b=>{const n=TP.open;b.textContent=n>99?'99+':String(n);b.hidden=!n})}

function smallFoto(){const f=foto();if(!f)return Promise.resolve('');return new Promise(ok=>{const i=new Image();i.onload=()=>{try{const s=180,c=document.createElement('canvas');c.width=s;c.height=s;const x=c.getContext('2d'),m=Math.min(i.width,i.height);x.drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,s,s);ok(c.toDataURL('image/jpeg',.72))}catch(e){ok('')}};i.onerror=()=>ok('');i.src=f})}
async function pageData(){const g=Object.assign(me(),WZ.v||{});const mv=k=>(WZ.v&&WZ.v[k])||meVal(k);return {n:mv('n')||myName(),fn:mv('fn'),st:mv('st'),loc:mv('loc'),web:mv('web'),mail:g.tpm?meVal('mail'):'',tel:g.tpt?meVal('tel'):'',txt:g.tpx||'',tests:g.tpk||['aus','kraft'],ig:g.ig||'',tt:g.tt||'',wa:g.wa||'',f:await smallFoto(),pro:role()==='pro'||acc().s==='coach'}}
async function publish(slug,active){const d=await pageData();const r=await db('tp_set',{p:acc().c,slug:slug,data:d,active:active!==false});if(r&&r.ok){TP.slug=r.slug;TP.data=d;TP.t=0;load(true)}return r}
window.oxTp={url:()=>TP.slug?url():'',slug:()=>TP.slug,open:()=>TP.open,load,setup:wizOpen,inbox:inOpen,can,publish};

let WZ={s:1,slug:'',err:'',v:{}};
function wizOpen(){if(!can()){if(tr()){toast(T('La page de coach et les demandes sont incluses dans Oxivo Pro.'));try{const b=document.querySelector('[data-meabo]');if(b)b.click();else if(typeof aboOpen==='function')aboOpen()}catch(e){}}return}
 WZ={s:TP.slug?3:1,slug:TP.slug||slugOf(myName())||'',err:'',v:{}};let o=$('#tpwz');if(o)o.remove();o=document.createElement('div');o.id='tpwz';o.className='tpov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Ma page de coach'));document.body.appendChild(o);wizR();H.classList.add('tpon')}
function steps(){return '<ol class="tpst">'+[T('Toi'),T('Offre'),T('En ligne')].map((t,i)=>'<li class="'+(WZ.s>i+1?'done':WZ.s===i+1?'on':'')+'"><i>'+(WZ.s>i+1?sv(I.check):i+1)+'</i><span>'+t+'</span></li>').join('')+'</ol>'}
function fld(k,l,v,ph,ty,w){return '<label'+(w?' class="w"':'')+'><span>'+l+'</span><input data-tpf="'+k+'" type="'+(ty||'text')+'" value="'+esc(v)+'" placeholder="'+esc(ph||'')+'" autocomplete="off"></label>'}
function wizR(){const o=$('#tpwz');if(!o)return;const g=me();let b='';
 if(WZ.s===1)b='<h2>'+T('Qui es-tu ?')+'</h2><p class="tpl">'+T('C’est ainsi que les nouveaux clients te voient.')+'</p><div class="tpme"><button type="button" class="tpav" data-tppic>'+(foto()?'<img alt="" src="'+foto()+'">':esc(ini(myName())))+'<span>'+T('Photo')+'</span></button><div class="tpg">'+fld('n',T('Name'),myName(),T('Prénom Nom'),'',1)+fld('fn',T('Fonction'),meVal('fn'),T('p. ex. Personal Trainer'),'',1)+fld('st',T('Studio ou entreprise'),meVal('st'),T('p. ex. salle de fitness'))+fld('loc',T('Lieu'),meVal('loc'),T('p. ex. Basel'))+'</div></div>';
 else if(WZ.s===2){const k=g.tpk||['aus','kraft'];b='<h2>'+T('Que proposes-tu ?')+'</h2><p class="tpl">'+T('Les clients choisissent parmi ces offres lors de leur demande.')+'</p><div class="tpchips">'+TESTS.map(t=>'<button type="button" class="tpchip" data-tpk="'+t[0]+'" aria-pressed="'+(k.includes(t[0])?'true':'false')+'"><span class="tpci">'+sv(TIC[t[0]]||'')+'</span><span>'+T(t[1])+'</span><span class="tpcc" aria-hidden="true">'+sv(I.check)+'</span></button>').join('')+'</div>'+
  '<label class="w tpta"><span>'+T('À propos de toi')+'</span><textarea data-tpf="tpx" maxlength="240" rows="3" placeholder="'+esc(T('p. ex. Je teste ton endurance et ta force et je te fais un plan adapté à ton quotidien.'))+'">'+esc(g.tpx||'')+'</textarea></label>'+
  '<div class="tpg">'+fld('ig',T('Instagram'),g.ig||'','@deinname')+fld('tt',T('TikTok'),g.tt||'','@deinname')+fld('wa',T('WhatsApp'),g.wa||'','+41 79 …','tel')+fld('web',T('Site web'),meVal('web'),'www.example.ch','url')+'</div>'+
  '<label class="tptg"><span>'+T('Afficher l’e-mail sur la page')+'</span><input type="checkbox" data-tpo="tpm"'+(g.tpm?' checked':'')+'><i aria-hidden="true"></i></label><label class="tptg"><span>'+T('Afficher le téléphone sur la page')+'</span><input type="checkbox" data-tpo="tpt"'+(g.tpt?' checked':'')+'><i aria-hidden="true"></i></label>'}
 else{const u=url(WZ.slug);b='<h2>'+(TP.slug?T('Ta page est en ligne'):T('Presque terminé'))+'</h2><p class="tpl">'+T('Partage le lien ou fais scanner le QR code. Les demandes arrivent dans ton compte sous « Demandes ».')+'</p>'+
  '<label class="w tpslug"><span>'+T('Ton lien')+'</span><div><em>oxivo.app/#t=</em><input data-tpslug value="'+esc(WZ.slug)+'" maxlength="40" autocomplete="off" spellcheck="false"></div></label>'+(WZ.err?'<p class="tperr">'+esc(WZ.err)+'</p>':'')+
  (TP.slug&&TP.slug===WZ.slug?'<div class="tpqr">'+(typeof qrSVG==='function'?qrSVG(u):'')+'</div><div class="tpbtns"><button type="button" class="main" data-tpshare>'+sv(I.share)+T('Partager le lien')+'</button><button type="button" data-tpcopy>'+sv(I.copy)+T('Kopieren')+'</button><button type="button" data-tpvk>'+sv(I.card)+T('Carte de visite avec ce QR')+'</button><button type="button" data-tpview>'+sv(I.eye)+T('Voir la page')+'</button></div><p class="tpl small">'+T('Astuce : sur Instagram, mets le lien dans ta bio ou ajoute-le en sticker lien dans une story – les images elles-mêmes ne sont pas cliquables.')+'</p>':'')}
 const last=WZ.s===3;o.innerHTML='<div class="tpw"><div class="tphd"><b>'+T('Ma page de coach')+'</b><button type="button" class="tpx" data-tpx aria-label="'+esc(T('Fermer'))+'">'+sv(I.x)+'</button></div>'+steps()+'<div class="tpbody">'+b+'</div><div class="tpnav">'+(WZ.s>1?'<button type="button" data-tpback>'+T('Retour')+'</button>':'<span></span>')+(last?(TP.slug&&TP.slug===WZ.slug?'<button type="button" class="main" data-tpdone>'+T('Terminé')+'</button>':'<button type="button" class="main" data-tppub>'+T('Publier la page')+'</button>'):'<button type="button" class="main" data-tpnext>'+T('Suivant')+'</button>')+'</div></div>';
 const f=o.querySelector('input,textarea');if(f&&WZ.s<3)setTimeout(()=>{try{if(isPC())f.focus()}catch(e){}},60)}
function wizSave(){const o=$('#tpwz');if(!o)return;const p={};o.querySelectorAll('[data-tpf]').forEach(i=>{p[i.dataset.tpf]=i.value.trim()});if(p.ig)p.ig=p.ig.replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/^@?/,'@').replace(/\/.*$/,'');if(p.tt)p.tt=p.tt.replace(/^https?:\/\/(www\.)?tiktok\.com\//i,'').replace(/^@?/,'@').replace(/\/.*$/,'');if(p.ig==='@')p.ig='';if(p.tt==='@')p.tt='';Object.assign(WZ.v,p);mePut(p)}
function wizClose(){const o=$('#tpwz');if(o){wizSave();o.remove()}if(!$('.tpov'))H.classList.remove('tpon')}
async function wizPub(){const i=$('#tpwz [data-tpslug]');const s=slugOf(i?i.value:WZ.slug);WZ.slug=s;if(s.length<3){WZ.err=T('Le lien doit contenir au moins 3 caractères.');wizR();return}
 const b=$('#tpwz [data-tppub]');if(b){b.disabled=true;b.textContent=T('Publication …')}
 try{const r=await publish(s);if(r&&r.ok){WZ.err='';WZ.slug=r.slug;wizR();toast(T('Ta page est en ligne'))}else{WZ.err=r&&r.err==='taken'?T('Ce lien est déjà pris – choisis-en un autre.'):r&&r.err==='role'?T('La page de coach et les demandes sont incluses dans Oxivo Pro.'):T('Cela n’a pas marché – réessaie.');wizR()}}catch(e){WZ.err=T('Pas de connexion.');wizR()}}
async function share(u,txt){try{if(navigator.share){await navigator.share({title:T('Demander un test'),text:txt||T('Tu peux demander un test chez moi ici :'),url:u});return}}catch(e){if(e&&e.name==='AbortError')return}copy(u)}
function copy(u){try{navigator.clipboard.writeText(u).then(()=>toast(T('Lien copié')),()=>toast(u))}catch(e){toast(u)}}

let IN={list:null,f:'open',err:''};
async function inOpen(){if(!can()){wizOpen();return}let o=$('#tpin');if(o)o.remove();o=document.createElement('div');o.id='tpin';o.className='tpov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Demandes'));document.body.appendChild(o);H.classList.add('tpon');IN.list=null;IN.err='';inR();
 try{const r=await db('tp_list',{p:acc().c});if(r&&r.ok)IN.list=r.list||[];else IN.err=T('Cela n’a pas marché – réessaie.')}catch(e){IN.err=T('Pas de connexion.')}inR();load(true)}
const ST={neu:'Nouveau',ok:'Acceptée',erledigt:'Terminé',abgelehnt:'Refusée'};
function when(a){try{const d=new Date(a),n=new Date(),h=(n-d)/36e5;if(h<1)return T('vor {n} min',{n:Math.max(1,Math.round(h*60))});if(h<24)return T('vor {n} h',{n:Math.round(h)});return d.toLocaleDateString('fr-CH',{day:'numeric',month:'short'})}catch(e){return ''}}
function links(c){const s=String(c||'').trim(),m=/@/.test(s),p=s.replace(/[^\d+]/g,'');let h='';if(m)h+='<a class="tpa" href="mailto:'+esc(s)+'?subject='+encodeURIComponent(T('Ta demande de test'))+'">'+sv(I.mail)+T('E-Mail')+'</a>';
 if(!m&&p.length>=7){h+='<a class="tpa" href="tel:'+esc(p)+'">'+sv(I.tel)+T('Appeler')+'</a>';const w=p.replace(/^\+/,'').replace(/^0(?=7)/,'41');h+='<a class="tpa" href="https://wa.me/'+esc(w)+'" target="_blank" rel="noopener">'+sv(I.wa)+'WhatsApp</a>'}return h}
function inR(){const o=$('#tpin');if(!o)return;const L=IN.list||[],F=IN.f==='open'?L.filter(x=>x.status==='nouveau'||x.status==='ok'):L,nOpen=L.filter(x=>x.status==='nouveau').length;
 let b='';if(IN.list==null&&!IN.err)b='<p class="tpl">'+T('Chargement …')+'</p>';else if(IN.err)b='<p class="tperr">'+esc(IN.err)+'</p>';
 else if(!TP.slug&&!L.length)b='<div class="tpempty">'+sv(I.globe)+'<b>'+T('Pas encore de page de coach')+'</b><p>'+T('Crée ta page en 1 minute. Les clients scannent ton QR code et demandent directement un test.')+'</p><button type="button" class="main" data-tpsetup>'+T('Créer la page')+'</button></div>';
 else if(!F.length)b='<div class="tpempty">'+sv(I.inbox)+'<b>'+T(IN.f==='open'?'Aucune demande ouverte':'Pas encore de demandes')+'</b><p>'+T('Partage ton lien ou montre ta carte de visite – les demandes apparaissent ici.')+'</p><button type="button" data-tpshare2>'+sv(I.share)+T('Partager le lien')+'</button></div>';
 else b='<ul class="tplist">'+F.map(x=>'<li class="s-'+esc(x.status)+'" data-tpid="'+esc(x.id)+'"><div class="tpr1"><b>'+esc(x.name)+'</b><span class="tpstat">'+T(ST[x.status]||x.status)+'</span><small>'+esc(when(x.at))+'</small></div>'+
  '<div class="tpr2">'+(x.test?String(x.test).split(',').filter(Boolean).map(y=>'<span class="tptag">'+esc(tLab(y.trim()))+'</span>').join(''):'')+(x.wish?'<span>'+sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')+esc(x.wish)+'</span>':'')+'</div>'+(x.note?'<p class="tpnote">'+esc(x.note)+'</p>':'')+
  '<div class="tpr3"><span class="tpc">'+esc(x.contact)+'</span>'+links(x.contact)+'</div><div class="tpr4">'+(x.status==='nouveau'?'<button type="button" class="main" data-tpsta="ok">'+T('Accepter')+'</button><button type="button" data-tpsta="abgelehnt">'+T('Refuser')+'</button>':x.status==='ok'?'<button type="button" class="main" data-tpsta="terminé">'+sv(I.check)+T('Terminé')+'</button><button type="button" data-tpkd>'+T('Créer comme client')+'</button>':'<button type="button" data-tpsta="nouveau">'+T('Rouvrir')+'</button>')+'</div></li>').join('')+'</ul>';
 o.innerHTML='<div class="tpw wide"><div class="tphd"><b>'+T('Demandes')+(nOpen?' <i class="tpcnt">'+nOpen+'</i>':'')+'</b><button type="button" class="tpx" data-tpx aria-label="'+esc(T('Fermer'))+'">'+sv(I.x)+'</button></div>'+
  (TP.slug?'<div class="tpbar"><span>'+sv(I.globe)+'<a href="'+esc(url())+'" target="_blank" rel="noopener">oxivo.app/#t='+esc(TP.slug)+'</a></span><button type="button" data-tpshare2 aria-label="'+esc(T('Partager le lien'))+'">'+sv(I.share)+'</button><button type="button" data-tpsetup aria-label="'+esc(T('Modifier la page'))+'">'+sv(I.edit)+'</button></div>':'')+
  (L.length?'<div class="tpseg" role="tablist"><button type="button" data-tpflt="open" aria-pressed="'+(IN.f==='open')+'">'+T('Ouvertes')+'</button><button type="button" data-tpflt="all" aria-pressed="'+(IN.f==='all')+'">'+T('Tous')+' · '+L.length+'</button></div>':'')+'<div class="tpbody">'+b+'</div></div>'}
async function setSta(id,s){const x=(IN.list||[]).find(y=>y.id===id);if(!x)return;const old=x.status;x.status=s;inR();try{const r=await db('tp_status',{p:acc().c,id:id,status:s});if(!r){x.status=old;inR();toast(T('Cela n’a pas marché – réessaie.'))}else{TP.open=(IN.list||[]).filter(y=>y.status==='nouveau').length;badge()}}catch(e){x.status=old;inR();toast(T('Pas de connexion.'))}}
function asKunde(id){const x=(IN.list||[]).find(y=>y.id===id);if(!x)return;inClose();
 const go=document.querySelector('[data-profadd]');if(go)go.click();else{try{window.oxNav2&&window.oxNav2.go('kunden')}catch(e){}}
 setTimeout(()=>{const n=document.querySelector('#v-prof input[name="n"],#pfn,#pn,input[data-pk="n"]');if(n&&!n.value){n.value=x.name;n.dispatchEvent(new Event('input',{bubbles:true}))}toast(T('Contact : {c}',{c:x.contact}))},500)}
function inClose(){const o=$('#tpin');if(o)o.remove();if(!$('.tpov'))H.classList.remove('tpon')}

let PUB={slug:'',d:null,st:'load',sel:[],goals:[],err:'',w1:'',w2:'',sum:''};
function pubCheck(){const m=/^#t=([a-z0-9-]{3,40})$/i.exec(location.hash||'');if(!m){if($('#tpub')){$('#tpub').remove();H.classList.remove('tpubon')}return}
 const s=m[1].toLowerCase();if(PUB.slug===s&&$('#tpub'))return;PUB={slug:s,d:null,st:'load',sel:[],goals:[],err:'',w1:'',w2:'',sum:''};let o=$('#tpub');if(!o){o=document.createElement('div');o.id='tpub';o.setAttribute('role','main');document.body.appendChild(o)}H.classList.add('tpubon');pubR();
 const tryLoad=n=>{if(!window.oxDB){if(n<40)setTimeout(()=>tryLoad(n+1),150);else{PUB.st='err';pubR()}return}db('tp_get',{slug:s}).then(r=>{if(r&&r.ok){PUB.d=r.data||{};PUB.st='form';const k=PUB.d.tests||[];if(k.length===1)PUB.sel=[k[0]]}else PUB.st='none';pubR()},()=>{PUB.st='err';pubR()})};tryLoad(0)}
function soc(d){let h='';const ig=String(d.ig||'').replace(/^@/,''),tt=String(d.tt||'').replace(/^@/,''),wa=String(d.wa||'').replace(/[^\d+]/g,'').replace(/^\+/,'').replace(/^0(?=7)/,'41');
 if(ig)h+='<a href="https://instagram.com/'+encodeURIComponent(ig)+'" target="_blank" rel="noopener">'+sv(I.ig)+'Instagram</a>';if(tt)h+='<a href="https://www.tiktok.com/@'+encodeURIComponent(tt)+'" target="_blank" rel="noopener">'+sv(I.tt)+'TikTok</a>';
 if(wa.length>=8)h+='<a href="https://wa.me/'+esc(wa)+'" target="_blank" rel="noopener">'+sv(I.wa)+'WhatsApp</a>';if(d.web){const w=/^https?:/i.test(d.web)?d.web:'https://'+d.web;h+='<a href="'+esc(w)+'" target="_blank" rel="noopener">'+sv(I.globe)+T('Site web')+'</a>'}
 if(d.mail)h+='<a href="mailto:'+esc(d.mail)+'">'+sv(I.mail)+T('E-Mail')+'</a>';if(d.tel)h+='<a href="tel:'+esc(String(d.tel).replace(/[^\d+]/g,''))+'">'+sv(I.tel)+T('Appeler')+'</a>';return h?'<div class="pbsoc">'+h+'</div>':''}
const TSUB={aus:'Quelle est la forme de ton système cardio-vasculaire ? Avec ta fréquence cardiaque d’entraînement.',kraft:'Jambes, tronc et haut du corps – avec un plan pour progresser.',ls:'Activité, sommeil, stress et alimentation – avec des prochaines étapes claires.',check:'Endurance, force et mode de vie en un rendez-vous.',pt:'Entraînement avec accompagnement personnel.'};
const WT=[['m','Le matin'],['mi','À midi'],['a','Le soir'],['we','Week-end']],WW=[['d','Cette semaine'],['n','La semaine prochaine'],['f','Flexible']];
const ekgL='<svg class="pbekg" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34h120l12-14 14 30 14-46 14 40 12-10h90l10-8 10 8h104"/></svg>';
const ekgS='<svg viewBox="0 0 40 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 9h11l2.5-5 3.5 10 3-7 2 2h16"/></svg>';
function pubKeep(){const g=$('#tpub form');if(!g)return null;const o={};['n','c','m'].forEach(k=>{if(g.elements[k])o[k]=g.elements[k].value});o.ok=g.elements.ok&&g.elements.ok.checked;return o}
function pubPut(o){const g=$('#tpub form');if(!g||!o)return;['n','c','m'].forEach(k=>{if(g.elements[k]&&o[k]!=null)g.elements[k].value=o[k]});if(g.elements.ok)g.elements.ok.checked=!!o.ok}
function wish(){return [PUB.w1?T((WT.find(x=>x[0]===PUB.w1)||[])[1]||''):'',PUB.w2?T((WW.find(x=>x[0]===PUB.w2)||[])[1]||''):''].filter(Boolean).join(' · ')}
function vcf(d){const e=v=>String(v||'').replace(/[\\;,]/g,m=>'\\'+m);const n=String(d.n||'').trim().split(/\s+/),ln=n.length>1?n.pop():'',fn=n.join(' ');
 return ['BEGIN:VCARD','VERSION:3.0','N:'+e(ln)+';'+e(fn)+';;;','FN:'+e(d.n),d.st?'ORG:'+e(d.st):'',d.fn?'TITLE:'+e(d.fn):'',d.tel?'TEL;TYPE=CELL:'+e(d.tel):(d.wa?'TEL;TYPE=CELL:'+e(d.wa):''),d.mail?'EMAIL:'+e(d.mail):'',d.web?'URL:'+e(d.web):'','URL:'+url(PUB.slug),d.loc?'ADR;TYPE=WORK:;;;'+e(d.loc)+';;;':'','END:VCARD'].filter(Boolean).join('\r\n')}
function pubR(){const o=$('#tpub');if(!o)return;const keep=pubKeep();const d=PUB.d||{};let b='';const first=esc((d.n||'').split(' ')[0]||T('Ton coach'));
 const sec=(n,t,sub)=>'<div class="pbsec"><span class="pbn">'+n+'</span><div><h3>'+t+'</h3>'+(sub?'<small>'+sub+'</small>':'')+'</div></div>';
 if(PUB.st==='load')b='<div class="pbhero"><p>'+T('Chargement …')+'</p></div>';
 else if(PUB.st==='none'||PUB.st==='err')b='<div class="pbhero"><h1>'+T(PUB.st==='none'?'Page introuvable':'Pas de connexion')+'</h1><p class="pbfn">'+T(PUB.st==='none'?'Cette page de coach n’existe pas ou est en pause.':'Merci de réessayer plus tard.')+'</p><a class="pbgo" href="https://oxivo.app/">'+T('Vers Oxivo')+'</a></div>';
 else{const k=(d.tests&&d.tests.length?d.tests:['aus','kraft','ls']);const where=[d.st,d.loc].filter(Boolean);
  const head='<div class="pbhero">'+ekgL+'<div class="pbav'+(d.pro?' gold':'')+'">'+(d.f?'<img alt="" src="'+esc(d.f)+'">':esc(ini(d.n)))+'</div><h1>'+esc(d.n||T('Coach'))+'</h1><p class="pbfn">'+esc(d.fn||T('Coach'))+'</p><i class="pbbar" aria-hidden="true"></i>'+(where.length?'<p class="pbwh">'+where.map(esc).join('<span>·</span>')+'</p>':'')+(d.txt?'<p class="pbtx">'+esc(d.txt)+'</p>':'')+soc(d)+(PUB.st==='form'?'<button type="button" class="pbcta" data-pbcta>'+T('Demander un rendez-vous')+sv(I.chev)+'</button>':'')+'</div>';
  if(PUB.st==='sent'){const wa=String(d.wa||'').replace(/[^\d+]/g,'').replace(/^\+/,'').replace(/^0(?=7)/,'41');const msg=T('Salut {n}, je t’ai envoyé une demande via Oxivo.',{n:(d.n||'').split(' ')[0]||''});
   b=head+'<div class="pbcard"><div class="pbok">'+sv(I.check)+'<h2>'+T('Demande envoyée')+'</h2><p>'+T('{n} te recontactera.',{n:first})+'</p>'+(PUB.sum?'<div class="pbsum">'+PUB.sum+'</div>':'')+'<div class="pbacts"><button type="button" data-pbvcf>'+sv(I.card)+T('Enregistrer le contact')+'</button>'+(wa.length>=8?'<a href="https://wa.me/'+esc(wa)+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">'+sv(I.wa)+T('Écrire sur WhatsApp')+'</a>':'')+'</div></div></div>'}
  else b=head+'<div class="pbcard" id="pbform"><form class="pbform" novalidate><h2>'+T('Demander un test')+'</h2><p class="pbintro">'+T('Rempli en 1 minute. {n} te proposera un rendez-vous.',{n:first})+'</p>'+
   sec(1,T('Que souhaites-tu ?'),T('Plusieurs choix possibles'))+'<div class="pbk" role="group" aria-label="'+esc(T('Que souhaites-tu ?'))+'">'+k.map(x=>'<button type="button" data-pbk="'+esc(x)+'" aria-pressed="'+PUB.sel.includes(x)+'"><span class="pbki">'+sv(TIC[x]||TIC.check)+'</span><span class="pbkt"><b>'+esc(tLab(x))+'</b>'+(TSUB[x]?'<small>'+T(TSUB[x])+'</small>':'')+'</span><span class="pbkc" aria-hidden="true">'+sv(I.check)+'</span></button>').join('')+'</div>'+
   sec(2,T('Quel est ton objectif ?'),T('Plusieurs choix possibles'))+'<div class="pbgrid" role="group" aria-label="'+esc(T('Quel est ton objectif ?'))+'">'+GOALS.map(x=>tl('data-pbg',x[0],PUB.goals.includes(x[0]),T(x[1]),GIC[x[0]])).join('')+'</div>'+
   sec(3,T('Quand cela te convient-il ?'))+'<div class="pbgrid g4" role="group" aria-label="'+esc(T('Moment de la journée'))+'">'+WT.map(x=>tl('data-pbw1',x[0],PUB.w1===x[0],T(x[1]),GIC[x[0]])).join('')+'</div><div class="pbgrid g3" role="group" aria-label="'+esc(T('Période'))+'">'+WW.map(x=>tl('data-pbw2',x[0],PUB.w2===x[0],T(x[1]),GIC[x[0]])).join('')+'</div>'+
   sec(4,T('Tes coordonnées'))+'<div class="pbf2"><label><span>'+T('Ton nom')+'</span><input name="n" autocomplete="name" required maxlength="80" placeholder="'+esc(T('Prénom Nom'))+'"></label><label><span>'+T('Comment te joindre')+'</span><input name="c" autocomplete="tel" required maxlength="120" placeholder="'+esc(T('Numéro de portable ou e-mail'))+'"></label></div><p class="pbhint">'+T('WhatsApp, appel ou e-mail – comme tu préfères.')+'</p>'+
   '<label><span>'+T('Message')+' <em>'+T('optional')+'</em></span><textarea name="m" rows="2" maxlength="600" placeholder="'+esc(T('p. ex. expérience, douleurs, questions'))+'"></textarea></label>'+
   '<input name="hp" class="pbhp" tabindex="-1" autocomplete="off" aria-hidden="true"><label class="pbcons"><input type="checkbox" name="ok" required><span>'+T('J’accepte que {n} me contacte au sujet de cette demande.',{n:esc(d.n||T('le coach'))})+'</span></label>'+(PUB.err?'<p class="tperr" role="alert">'+esc(PUB.err)+'</p>':'')+'<button type="submit" class="pbsend">'+T('Envoyer la demande')+sv(I.chev)+'</button><p class="pbtrust">'+sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')+T('Tes données sont transmises uniquement à {n}. Gratuit et sans engagement.',{n:first})+'</p></form></div>'}
 o.innerHTML='<div class="pbwrap">'+b+'<p class="pbfoot"><a href="https://oxivo.app/" data-pbhome>'+ekgS+T('Créé avec Oxivo')+'</a></p></div>';pubPut(keep)}
async function pubSend(f){const v=n=>(f.elements[n]&&f.elements[n].value||'').trim();PUB.err='';
 if(!PUB.sel.length&&(PUB.d&&PUB.d.tests||[1,2]).length>1){PUB.err=T('Merci de choisir au moins une offre.')}else if(v('n').length<2){PUB.err=T('Merci d’indiquer ton nom.')}else if(!/@.+\./.test(v('c'))&&v('c').replace(/[^\d]/g,'').length<7){PUB.err=T('Merci d’indiquer un e-mail ou un numéro de téléphone.')}else if(!f.elements.ok.checked){PUB.err=T('Merci de cocher le consentement.')}
 if(PUB.err){pubR();const e=$('#tpub .tperr');if(e)e.scrollIntoView({block:'center'});return}
 const btn=f.querySelector('.pbsend');btn.disabled=true;btn.textContent=T('Envoi …');
 try{const gl=PUB.goals.map(g=>T((GOALS.find(x=>x[0]===g)||[])[1]||'')).filter(Boolean),note=(gl.length?T('Objectif')+': '+gl.join(', ')+(v('m')?'\n':''):'')+v('m');const r=await db('tp_req',{slug:PUB.slug,name:v('n'),contact:v('c'),test:PUB.sel.join(','),wish:wish(),note:note,hp:v('hp')});if(r&&r.ok){PUB.sum=[PUB.sel.length?PUB.sel.map(x=>esc(tLab(x))).join(', '):'',gl.length?esc(gl.join(', ')):'',wish()?esc(wish()):'',esc(v('c'))].filter(Boolean).join(' · ');PUB.st='sent';pubR();try{$('#tpub').scrollTo(0,0)}catch(e){}return}PUB.err=r&&r.err==='rate'?T('Trop de demandes – merci de réessayer plus tard.'):T('Cela n’a pas marché – réessaie.')}catch(e){PUB.err=T('Pas de connexion.')}
 btn.disabled=false;btn.textContent=T('Envoyer la demande');pubR()}
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest||!t.closest('#tpub'))return;
 if(t.closest('[data-pbcta]')){const f=$('#pbform');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});return}
 const a=t.closest('[data-pbw1]');if(a){PUB.w1=PUB.w1===a.dataset.pbw1?'':a.dataset.pbw1;document.querySelectorAll('#tpub [data-pbw1]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pbw1===PUB.w1)));return}
 const w=t.closest('[data-pbw2]');if(w){PUB.w2=PUB.w2===w.dataset.pbw2?'':w.dataset.pbw2;document.querySelectorAll('#tpub [data-pbw2]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pbw2===PUB.w2)));return}
 if(t.closest('[data-pbvcf]')){const d=PUB.d||{},b=new Blob([vcf(d)],{type:'text/vcard'}),n=(d.n||'kontakt').replace(/[^\w\u00C0-\u024F-]+/g,'_')+'.vcf';
  (async()=>{try{const fl=new File([b],n,{type:'text/vcard'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share({files:[fl],title:d.n});return}}catch(x){if(x&&x.name==='AbortError')return}
   const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download=n;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)})();return}
},true);

function stats(){try{return (window.oxNav2&&window.oxNav2.stats&&window.oxNav2.stats())||{}}catch(e){return {}}}
function side(){const dd=$('#nvdd');if(!dd){H.classList.remove('pfsideon');return}if(!isPC()||dd.dataset.pf)return;dd.dataset.pf='1';dd.classList.add('pfside');H.classList.add('pfsideon');
 const n=myName(),r=role(),D=stats(),f=foto(),st=(v,l,k)=>'<button type="button" class="pfst" data-pfgo="'+k+'"><b>'+(v==null||v===''?'–':esc(v))+'</b><small>'+T(l)+'</small></button>';
 const S=r==='stud'||r==='doz'||r==='admin'?'':'<div class="pfsts">'+st(D.kd,'Clients','prof')+st(D.ms,'Mesures','prof')+st((+D.rtToday||0)+(+D.rtOver||0),'retests dus','prof')+'</div>';
 const prog=(()=>{let k=f?1:0;['fn','st','loc','mail','tel'].forEach(x=>{if(meVal(x))k++});return k})();
 const big=(tr()||acc().s==='admin')?'<div class="pfbig"><button type="button" data-pfvk>'+sv(I.card)+'<span>'+T('Carte de visite')+'</span></button><button type="button" data-pfedit>'+sv(I.edit)+'<span>'+T('Modifier le profil')+'</span></button><button type="button" data-pfreq>'+sv(I.inbox)+'<span>'+T('Demandes')+'</span><i class="pfn" data-tpn hidden></i></button></div>':'<div class="pfbig one"><button type="button" data-pfedit>'+sv(I.edit)+'<span>'+T('Modifier le profil')+'</span></button></div>';
 const h=document.createElement('div');h.className='pfhead';h.innerHTML='<button type="button" class="pfx" data-pfx aria-label="'+esc(T('Fermer'))+'">'+sv(I.x)+'</button><div class="pfme"><span class="pfav'+(r==='pro'?' gold':'')+'" data-mef>'+(f?'<img alt="" src="'+f+'">':esc(ini(n)))+'</span><div><b>'+esc(n)+(r==='pro'?' <i class="nvpro">PRO</i>':'')+'</b><small>'+esc(($('#oxtop .oxtnm small')||{}).textContent||'')+'</small></div></div>'+
  (tr()?'<button type="button" class="pfprog" data-pfedit><span>'+T('Compléter le profil')+' · '+prog+'/6</span><i style="--p:'+Math.round(prog/6*100)+'%"></i></button>':'')+S+big;
 dd.insertBefore(h,dd.firstChild);badge();if(can())load()}
function sideClose(){const dd=$('#nvdd');if(dd){const b=document.querySelector('[data-oxt="me"]');if(b)b.click();else dd.remove()}H.classList.remove('pfsideon')}

function tile(){const p=$('#nvpg');if(!p||p.hidden||p.dataset.k!=='prof'||!tr())return;const g=p.querySelector('.nvgrid');if(!g||g.querySelector('.tptile'))return;
 const c=document.createElement('button');c.type='button';c.className='tptile';c.dataset.pfreq='';c.innerHTML='<span class="tpti">'+sv(I.globe)+'</span><span><b>'+T('Page de coach et demandes')+'</b><small>'+(TP.slug?'oxivo.app/#t='+esc(TP.slug):T('Les clients demandent un test via QR code'))+'</small></span><i class="pfn" data-tpn hidden></i>'+sv(I.chev);
 const sts=g.querySelector('.nvstats');const card=g.querySelector('.mecard,.nvdark');(sts&&sts.parentElement===g?sts:card||g.firstChild).insertAdjacentElement('afterend',c);badge()}

let PVQ=0,PVN=0;
async function pv(){const im=$('#meov .pfprev img');if(!im||!window.oxMe||!window.oxMe.cardCanvas)return;const n=++PVN;try{const c=await window.oxMe.cardCanvas('front');if(n===PVN)im.src=c.toDataURL('image/png')}catch(e){}}
function wide(){const o=$('#meov');if(!o||!isPC()||o.classList.contains('pfwide')||!tr())return;const w=o.querySelector('.mew');if(!w)return;o.classList.add('pfwide');
 const a=document.createElement('aside');a.className='pfprev';a.innerHTML='<img alt="'+esc(T('Carte de visite'))+'"><small>'+T('Aperçu – se met à jour pendant la saisie')+'</small><button type="button" data-pfvk2>'+sv(I.card)+T('Ouvrir la carte de visite')+'</button><button type="button" class="sec" data-pfreq>'+sv(I.globe)+T('Page de coach et demandes')+'</button>';
 const hd=w.querySelector('.mehd');if(hd)hd.insertAdjacentElement('afterend',a);else w.appendChild(a);pv()}
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#meov.pfwide [data-mek]')){clearTimeout(PVQ);PVQ=setTimeout(pv,350)}});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#meov [data-pfvk2]')){const o=$('#meov');if(o)o.remove();try{window.oxMe.card()}catch(x){}}},true);

document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
 if(t.closest('[data-pfx]')){e.preventDefault();sideClose();return}
 if(t.closest('#nvdd [data-pfvk]')){e.preventDefault();sideClose();try{window.oxMe&&window.oxMe.card()}catch(x){}return}
 if(t.closest('#nvdd [data-pfedit]')){e.preventDefault();sideClose();try{window.oxMe&&window.oxMe.open()}catch(x){}return}
 if(t.closest('[data-pfreq]')){e.preventDefault();if(t.closest('#nvdd'))sideClose();can()?inOpen():wizOpen();return}
 if(t.closest('#nvdd [data-pfgo]')){e.preventDefault();const b=document.querySelector('#nvdd [data-nvdd="prof"]');if(b)b.click();return}
 if(t.closest('[data-tpx]')){e.preventDefault();t.closest('#tpwz')?wizClose():inClose();return}
 const ov=t.classList&&t.classList.contains('tpov')?t:null;if(ov){ov.id==='tpwz'?wizClose():inClose();return}
 if(t.closest('#tpwz [data-tpnext]')){wizSave();WZ.s++;if(WZ.s===3&&!TP.slug)WZ.slug=slugOf(myName());wizR();return}
 if(t.closest('#tpwz [data-tpback]')){wizSave();WZ.s--;wizR();return}
 if(t.closest('#tpwz [data-tppub]')){wizSave();wizPub();return}
 if(t.closest('#tpwz [data-tpdone]')){wizClose();return}
 if(t.closest('#tpwz [data-tppic]')){wizSave();try{window.oxMe&&window.oxMe.open()}catch(x){}setTimeout(()=>{const b=document.querySelector('#meov [data-mepic]');if(b)b.click()},80);return}
 const k=t.closest('#tpwz [data-tpk]');if(k){const g=me(),a=(g.tpk||['aus','kraft']).slice(),i=a.indexOf(k.dataset.tpk);if(i>=0)a.splice(i,1);else a.push(k.dataset.tpk);wizSave();mePut({tpk:a.length?a:['aus']});wizR();return}
 if(t.closest('#tpwz [data-tpshare],#tpin [data-tpshare2]')){share(url());return}
 if(t.closest('#tpwz [data-tpcopy]')){copy(url());return}
 if(t.closest('#tpwz [data-tpview]')){window.open(url(),'_blank','noopener');return}
 if(t.closest('#tpwz [data-tpvk]')){wizClose();try{const g=me();g.vk=Object.assign({},g.vk||{},{m:'a'});g.u=Date.now();localStorage.setItem(LSME,JSON.stringify(g));window.oxMe&&window.oxMe.card()}catch(x){}return}
 if(t.closest('#tpin [data-tpsetup]')){inClose();wizOpen();return}
 const fl=t.closest('#tpin [data-tpflt]');if(fl){IN.f=fl.dataset.tpflt;inR();return}
 const sa=t.closest('#tpin [data-tpsta]');if(sa){const li=sa.closest('[data-tpid]');if(li)setSta(li.dataset.tpid,sa.dataset.tpsta);return}
 const kd=t.closest('#tpin [data-tpkd]');if(kd){const li=kd.closest('[data-tpid]');if(li)asKunde(li.dataset.tpid);return}
 const pk=t.closest('#tpub [data-pbk]');if(pk){const v=pk.dataset.pbk,i=PUB.sel.indexOf(v);if(i>=0)PUB.sel.splice(i,1);else PUB.sel.push(v);pk.setAttribute('aria-pressed',String(i<0));return}
 const pg=t.closest('#tpub [data-pbg]');if(pg){const v=pg.dataset.pbg,i=PUB.goals.indexOf(v);if(i>=0)PUB.goals.splice(i,1);else PUB.goals.push(v);pg.setAttribute('aria-pressed',String(i<0));return}
},true);
document.addEventListener('change',e=>{const o=e.target.closest&&e.target.closest('#tpwz [data-tpo]');if(o){mePut({[o.dataset.tpo]:o.checked?1:0})}});
document.addEventListener('input',e=>{const s=e.target.closest&&e.target.closest('#tpwz [data-tpslug]');if(s){const v=slugOf(s.value);WZ.slug=v;WZ.err='';const pb=$('#tpwz [data-tpdone]');if(pb&&v!==TP.slug){wizR();const i=$('#tpwz [data-tpslug]');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}}});
document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('#tpub form');if(f){e.preventDefault();pubSend(f)}},true);
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('#tpwz')){e.preventDefault();e.stopImmediatePropagation();wizClose()}else if($('#tpin')){e.preventDefault();e.stopImmediatePropagation();inClose()}},true);
window.addEventListener('hashchange',pubCheck);
pubCheck();
let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;side();tile();wide();if(!$('#nvdd'))H.classList.remove('pfsideon')})}).observe(document.body,{childList:true,subtree:true});
setInterval(()=>{if(can()&&!document.hidden)load()},60000);setTimeout(()=>{if(can())load()},4000);
})();/*<PROF2JS*/
;/*ADTJS>*/(function(){
var H=document.documentElement,$=function(i){return document.getElementById(i)};
var LG=String(H.lang).slice(0,2);
function adm(){try{var a=window.oxAcc&&window.oxAcc();return !!(a&&a.s==='admin')}catch(e){return false}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch(e){return null}}
function toast(t){try{window.oxToast?oxToast(t):0}catch(e){}}
var I={
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>',
 demo:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
 pres:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M7 9l3 2-3 2"/>',
 check:'<path d="M5 12l5 5 9-10"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 dev:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 cart:'<path d="M3 4h2l2.4 11h11l2-8H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
 reset:'<path d="M4 4v6h6"/><path d="M20 12a8 8 0 1 1-2.3-5.7L20 9"/>',
 route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7L11.5 7"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5"/>',
 all:'<path d="M3 7l3 3 5-6M3 17l3 3 5-6M14 8h7M14 18h7"/>',
 bug:'<rect x="7" y="8" width="10" height="12" rx="5"/><path d="M12 8V5M9 5l1.5 2M15 5l-1.5 2M4 13h3M17 13h3M5 18l2.5-1.5M19 18l-2.5-1.5"/>',
 back:'<path d="M15 6l-6 6 6 6"/>',
 next:'<path d="M9 6l6 6-6 6"/>'};
function ic(n){return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>'}
function E(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

function presOn(){return ss('oxivo-pres')==='1'}
function presSet(on){ss('oxivo-pres',on?'1':null);if(H.classList.contains('oxpres')!==on)H.classList.toggle('oxpres',on)}
if(presOn())H.classList.add('oxpres');

function demoOn(){return ss('oxivo-demo')==='1'}
function demoStart(){fetch('media/demo/demo-seed.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(seed){
  var mem={};Object.keys(seed).forEach(function(k){mem[k]=seed[k]});
  ss('oxivo-demo-mem',JSON.stringify(mem));ss('oxivo-demo','1');location.reload()}).catch(function(){toast('Les données d’exemple n’ont pas pu être chargées.')})}
function pub(){return ss('oxivo-demo-pub')==='1'}
function demoEnd(){['oxivo-demo','oxivo-demo-mem','oxivo-demo-pub','oxivo-demo-t','oxivo-demo-fa'].forEach(function(k){ss(k,null)});location.reload()}
function demoReset(){ss('oxivo-demo-mem',null);demoStart()}
function badge(){var b=$('oxdemob');if(!demoOn()){if(b)b.remove();return}if(b)return;b=document.createElement('div');b.id='oxdemob';b.setAttribute('role','status');
 b.innerHTML='<b>Démo</b><span>Données d’exemple · rien n’est enregistré</span><button type="button" data-adt="fastart">Déroulement</button><button type="button" data-adt="demoend">Terminer</button>';document.body.appendChild(b)}

function chk(){var L=[],add=function(n,ok,d){L.push([n,ok,d])};
 var on=navigator.onLine!==false;add('Internet',on,on?'connecté':'offline');
 var st=false;try{localStorage.setItem('oxivo-adt-t','1');st=localStorage.getItem('oxivo-adt-t')==='1';localStorage.removeItem('oxivo-adt-t')}catch(e){}add('Stockage sur l’appareil',st,st?'fonctionne':'bloqué (mode privé ?)');
 var sw=!!(navigator.serviceWorker&&navigator.serviceWorker.controller);add('Utilisable sans internet',sw,sw?'Copie hors ligne active':'pas encore de copie hors ligne');
 var nat=false;try{nat=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())}catch(e){}
 var iap=false;try{iap=!!(window.oxIap&&window.oxIap())}catch(e){}add('Achat Apple',iap||!nat,iap?'disponible':nat?'non disponible':'Web : achat par carte');
 var pn=window.Notification?Notification.permission:'';add('Notifications',pn==='granted'||nat,nat?'App iPhone : vérifier dans les réglages':pn==='granted'?'autorisé':pn==='denied'?'bloqué':'pas encore autorisé');
 add('Langue',true,({de:'Deutsch',en:'English',fr:'Français'})[LG]||LG);
 var P=[['Protocole (PDF)','media/Protokoll_PWC.pdf'],['Protocole court (1 page)',LG==='en'?'media/Short_protocol_pwc_EN.pdf':LG==='fr'?'media/Protocole_court_pwc_FR.pdf':'media/Kurzprotokoll_PWC.pdf'],['Données d’exemple','media/demo/demo-seed.json']];
 return Promise.all(P.map(function(p){return fetch(p[1],{method:'GET',cache:'no-store'}).then(function(r){return r.ok}).catch(function(){return false})})).then(function(R){
  P.forEach(function(p,i){add(p[0],R[i],R[i]?'se charge':'ne se charge pas')});
  var db=typeof window.oxDB==='function';add('Cloud',db,db?(window.oxDB.__demo?'Démo : lecture seule':'prêt'):'pas prêt');return L})}

function buySim(){var o=$('adtsim');if(o)o.remove();o=document.createElement('div');o.id='adtsim';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Simulation d’achat');
 var steps=[
  ['Offre de Noël','3 mois de Pro offerts','Voici la carte sur l’écran de connexion. La personne touche «Utiliser chez Apple».','Utiliser chez Apple'],
  ['App Store','Utiliser le code promotionnel','Apple affiche sa propre fenêtre avec le code. La personne confirme avec son identifiant Apple.','Confirmer'],
  ['Retour dans Oxivo','Activation de l’abonnement …','L’app récupère l’abonnement chez Apple et connecte la personne. Aucune question supplémentaire n’apparaît.','Suivant'],
  ['Bienvenue dans Oxivo Pro','Ton abonnement est actif','Code d’accès personnel pour d’autres appareils : DEMO-PRO. Gratuit pendant 3 mois, ensuite renouvelé via l’identifiant Apple.','Terminé']];
 var i=0;function draw(){var s=steps[i];o.innerHTML='<div class="adtsb"><div class="adtsh"><small>Simulation · étape '+(i+1)+' sur '+steps.length+'</small><button type="button" class="adtx" data-adt="simx" aria-label="Fermer">'+ic('x')+'</button></div><div class="adtsc"><small>'+E(s[0])+'</small><b>'+E(s[1])+'</b><p>'+E(s[2])+'</p></div><div class="adtsd">'+steps.map(function(_,j){return '<i'+(j<=i?' class="on"':'')+'></i>'}).join('')+'</div><button type="button" class="adtgo" data-adt="simnext">'+E(s[3])+'</button><p class="adtnote">Aperçu seulement : aucun achat Apple, rien n’est enregistré.</p></div>'}
 o.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-adt]');if(!b)return;if(b.dataset.adt==='simnext'){if(++i>=steps.length){o.remove();return}draw()}if(b.dataset.adt==='simx')o.remove()});
 draw();document.body.appendChild(o)}

function close(){var o=$('adtv');if(o)o.remove();H.classList.remove('adton')}
function go(h){close();try{var p=$('nvpg');if(p&&!p.hidden){p.hidden=true;H.classList.remove('nvpgon')}}catch(e){}location.hash=h}
function clickNew(attr,val){var b=document.createElement('button');b.setAttribute(attr,val||'');b.hidden=true;document.body.appendChild(b);b.click();setTimeout(function(){b.remove()},500)}
var TC=[
 ['Page de test en 4 étapes','Test PWC : mesures, calculer soi-même, résultat, cartes',function(){go('#pwc')}],
 ['Protocole court (1 page)','PDF du test PWC sur une page A4',function(){go('#pwc');setTimeout(function(){var b=document.querySelector('#v-pwc [data-dl="k1_pwc"]');if(b)b.click()},900)}],
 ['Cartes avec phrase-clé','Test de Cooper : la phrase-clé apparaît après la réponse',function(){close();try{cardsHome()}catch(e){}setTimeout(function(){var c=$('cards');if(!c)return;var b=document.createElement('button');b.dataset.ckt='cooper';b.hidden=true;c.appendChild(b);b.click()},400)}],
 ['Voir l’app client','Choisir une personne et voir l’app comme elle',function(){close();clickNew('data-nvkz')}],
 ['Partager le résultat (image)','Image story avec valeur et «Testé chez»',function(){share()}],
 ['Carte de visite','Carte, story Insta et accès client',function(){close();try{window.oxMe&&window.oxMe.card()}catch(e){}}],
 ['Introduction','Visite de l’app',function(){close();try{window.oxIntro&&window.oxIntro()}catch(e){}}],
 ['Nouveautés','Toutes les nouveautés des derniers jours',function(){close();clickNew('data-news')}]];
function share(){var M=[];try{M=(window.msAll&&msAll())||[]}catch(e){}var m=M.filter(function(x){return x&&x.snap&&x.snap.big}).slice(-1)[0];
 if(!m||!window.oxKzShare){toast(demoOn()?'Aucune mesure disponible.':'Aucune mesure disponible. Astuce : lancer le mode démo.');return}
 var big=String(m.snap.big).split(' · '),d=String(m.d||'').split('-').reverse().join('.');
 var cv=window.oxKzShare.draw({t:m.snap.title,v:big[0],r:big.slice(1).join(' · '),d:d,dl:''});
 var o=document.createElement('div');o.id='adtsim';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.innerHTML='<div class="adtsb adtimg"><div class="adtsh"><small>Partager le résultat · aperçu</small><button type="button" class="adtx" data-adt="simx" aria-label="Fermer">'+ic('x')+'</button></div><img alt="Aperçu de l’image du résultat"></div>';
 o.querySelector('img').src=cv.toDataURL('image/png');o.addEventListener('click',function(e){if(e.target===o||(e.target.closest&&e.target.closest('[data-adt="simx"]')))o.remove()});document.body.appendChild(o)}

var CLX=/^(Schliessen|Close|Fermer)$/;function closers(){[].slice.call(document.querySelectorAll('button[aria-label]')).forEach(function(b){if(!CLX.test(b.getAttribute('aria-label')||'')||b.closest('#adtfa,#adtv')||!b.getClientRects().length)return;var f=b.closest('[role=dialog],[aria-modal]');if(!f||f===document.body)return;try{b.click()}catch(e){}})}
function dismiss(){var s=$('adtsim');if(s)s.remove();closers();for(var k=0;k<2;k++){try{document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))}catch(e){}}try{var p=$('nvpg');if(p&&!p.hidden){p.hidden=true;H.classList.remove('nvpgon')}}catch(e){}}
function home(){dismiss();try{if(window.oxNav2&&window.oxNav2.go){window.oxNav2.go('home');return}}catch(e){}location.hash='#'}
var FA=[
 ['Vue d’ensemble','Tout en un coup d’œil : lancer un test, dernières mesures et rendez-vous.',function(){home()}],
 ['Ouvrir le client','Laura Beispiel avec toutes les mesures et l’évolution.',function(){home();setTimeout(function(){try{profOpen('Laura Beispiel')}catch(e){}},300)}],
 ['Réaliser le test','Test PWC en 4 étapes : mesures, calculer soi-même, résultat et cartes.',function(){dismiss();location.hash='#pwc'}],
 ['Protocole sur papier','Protocole court sur une page, à imprimer pour le test.',function(){dismiss();location.hash='#pwc';setTimeout(function(){var b=document.querySelector('#v-pwc [data-dl="k1_pwc"]');if(b)b.click()},900)}],
 ['Mode de vie','Questionnaire sur le sommeil, l’alimentation, l’activité et le stress avec rapport.',function(){dismiss();try{window.oxErnGo&&window.oxErnGo()}catch(e){}}],
 ['App client','Voici comment la personne voit ses résultats sur son téléphone.',function(){dismiss();clickNew('data-nvkz')}],
 ['Carte de visite','Carte et story Insta avec ton logo, pour de nouveaux clients.',function(){dismiss();try{window.oxMe&&window.oxMe.card()}catch(e){}}],
 ['Terminé','Oxivo existe pour les coachs, les studios et les écoles.',function(){home()}]];
function faIdx(){var v=ss('oxivo-demo-fa');return v==null||v==='x'?-1:Math.max(0,Math.min(FA.length-1,+v||0))}
function faDraw(run){var i=faIdx(),o=$('adtfa');if(i<0||!demoOn()){if(o)o.remove();if(H.classList.contains('adtfaon'))H.classList.remove('adtfaon');return}
 if(!o){o=document.createElement('div');o.id='adtfa';o.setAttribute('role','region');o.setAttribute('aria-label','Déroulé de présentation');document.body.appendChild(o)}
 if(!H.classList.contains('adtfaon'))H.classList.add('adtfaon');
 var f=FA[i],last=i===FA.length-1;
 o.innerHTML='<div class="adtfh"><small>Déroulé de présentation · '+(i+1)+' / '+FA.length+'</small><span class="adtfd">'+FA.map(function(_,j){return '<i'+(j<=i?' class="on"':'')+'></i>'}).join('')+'</span><button type="button" class="adtx" data-adt="fax" aria-label="Fermer">'+ic('x')+'</button></div>'+
  '<b>'+E(f[0])+'</b><p>'+E(f[1])+'</p><div class="adtfb">'+
  '<button type="button" class="adtfs" data-adt="faback"'+(i?'':' disabled')+'>'+ic('back')+'<span>Retour</span></button>'+
  (last?(pub()?'<button type="button" class="adtfp" data-adt="demoend"><span>Terminer la démo</span></button>':'<button type="button" class="adtfp" data-adt="fax"><span>Terminé</span></button>'):'<button type="button" class="adtfp" data-adt="fanext"><span>Suivant</span>'+ic('next')+'</button>')+'</div>';
 if(run){try{f[2]()}catch(e){}}}
function faGo(i){ss('oxivo-demo-fa',String(i));faDraw(true)}
function faStart(){close();if(!demoOn()){ss('oxivo-demo-fa','0');demoStart();return}faGo(0)}

var ERRS=[];window.addEventListener('error',function(e){ERRS.push(String(e&&e.message||'Erreur'))});window.addEventListener('unhandledrejection',function(e){ERRS.push(String(e&&e.reason&&e.reason.message||e&&e.reason||'Erreur'))});
function runAll(){close();var R=[],j=0,bx=document.createElement('div');bx.id='adtrun';bx.setAttribute('role','status');document.body.appendChild(bx);
 function step(){if(j>=TC.length){bx.remove();dismiss();location.hash='#';setTimeout(function(){open();var t=$('adtall');if(!t)return;var bad=R.filter(function(x){return !x[1]}).length;
   t.innerHTML='<p class="adtsum '+(bad?'bad':'ok')+'">'+(bad?bad+' avec erreur':'Tous '+R.length+' sans erreur')+'</p>'+R.map(function(x){return '<div class="adtc '+(x[1]?'ok':'bad')+'"><i>'+ic(x[1]?'check':'x')+'</i><b>'+E(x[0])+'</b><span>'+E(x[1]?'s’ouvre':x[2])+'</span></div>'}).join('')},400);return}
  var t=TC[j],e0=ERRS.length;bx.textContent='Vérification '+(j+1)+' sur '+TC.length+' · '+t[0];
  try{t[2]()}catch(x){ERRS.push(String(x&&x.message||x))}
  setTimeout(function(){var er=ERRS.slice(e0);R.push([t[0],!er.length,er.length?er[0].slice(0,60):'']);dismiss();try{var c=$('cards');if(c&&!c.hidden&&c.classList.contains('open'))c.classList.remove('open')}catch(x){}j++;setTimeout(step,350)},1700)}
 step()}

function dev(u){u=String(u||'');return /iPad/.test(u)?'iPad':/iPhone/.test(u)?'iPhone':/Android/.test(u)?'Android':/Mac OS/.test(u)?'Mac':/Windows/.test(u)?'Windows':'Appareil'}
var MX=140,PG=20,RL={stud:'Apprenant·e·s',doz:'Enseignant·e·s',coach:'Coach',admin:'Admin',all:'Coach'};
function errs(){var t=$('adterr');if(!t)return;var A=window.oxAcc&&window.oxAcc();if(!A||!window.oxDB){t.innerHTML='<p class="adtnote">Non disponible.</p>';return}
 t.innerHTML='<p class="adtnote">Chargement …</p>';
 window.oxDB('admin_errors',{p:A.c}).then(function(L){L=Array.isArray(L)?L:[];var since=Date.now()-864e5,O=L.filter(function(x){return !x.done&&!/^feedback/.test(x.src||'')}),N=O.filter(function(x){return Date.parse(x.created_at)>=since});
  var t2=$('adterr');if(!t2)return;
  if(!N.length){t2.innerHTML='<p class="adtsum ok">Aucune nouvelle erreur ces dernières 24 heures</p>'+(O.length?'<p class="adtnote">Ouvertes au total : '+O.length+'</p>':'');return}
  t2.innerHTML='<p class="adtsum bad">'+N.length+' nouvelles erreurs en 24 heures</p>'+N.slice(0,8).map(function(x){var d=new Date(x.created_at),hh=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2),pg=String(x.url||'').split('#')[1]||'';
   return '<div class="adte"><div><b>'+E(hh)+'</b><span>'+E(RL[x.role]||x.role||'')+' · '+E(dev(x.ua))+(pg?' · #'+E(pg.slice(0,PG)):'')+'</span></div><p>'+E(String(x.msg||'').slice(0,MX))+'</p></div>'}).join('')+(N.length>8?'<p class="adtnote">Plus dans le cockpit admin</p>':'')
 }).catch(function(){var t3=$('adterr');if(t3)t3.innerHTML='<p class="adtnote">Impossible de charger.</p>'})}

function demoLink(){var u=location.origin+location.pathname+'#demo';
 var msg='Découvre Oxivo, sans connexion, avec données d’exemple : '+u;
 if(navigator.share){navigator.share({title:'Oxivo Démo',text:msg}).catch(function(){})}
 else{try{navigator.clipboard.writeText(u).then(function(){toast('Lien copié')},function(){prompt('Lien',u)})}catch(e){}}}

var PLP=null;function needPL(){if(window.PDFLib)return Promise.resolve();return PLP||(PLP=new Promise(function(ok,no){var x=document.createElement('script');x.src='media/pdflib.js';x.onload=ok;x.onerror=function(){PLP=null;no()};document.head.appendChild(x)}))}
var WM='DEMO',WF='Version démo d’Oxivo · pas pour de vrais tests · oxivo.app';
function stamp(b){return needPL().then(function(){return b.arrayBuffer()}).then(function(ab){return PDFLib.PDFDocument.load(ab,{ignoreEncryption:true})}).then(function(doc){var L=PDFLib;return doc.embedFont(L.StandardFonts.HelveticaBold).then(function(F){
  doc.getPages().forEach(function(p){var W=p.getWidth(),Hh=p.getHeight(),sz=Math.min(W,Hh)/3.2,w=F.widthOfTextAtSize(WM,sz),a=Math.atan2(Hh,W),c=Math.cos(a),si=Math.sin(a);
   p.drawText(WM,{x:W/2-(w/2)*c+(sz*0.35)*si,y:Hh/2-(w/2)*si-(sz*0.35)*c,size:sz,font:F,color:L.rgb(.70,.16,.25),opacity:.16,rotate:L.radians(a)});
   var fs=9,fw=F.widthOfTextAtSize(WF,fs);p.drawText(WF,{x:(W-fw)/2,y:10,size:fs,font:F,color:L.rgb(.70,.16,.25),opacity:.9})});
  return doc.save()})}).then(function(u8){return new Blob([u8],{type:'application/pdf'})}).catch(function(){return b})}
if(pub()){(function(){var cur=window.oxPdfView;var wrapF=function(f){if(typeof f!=='function'||f.__wm)return f;var g=function(b,n){var self=this,args=arguments;if(!(b instanceof Blob))return f.apply(self,args);stamp(b).then(function(sb){f.call(self,sb,n)})};g.__wm=1;return g};
 try{Object.defineProperty(window,'oxPdfView',{configurable:true,get:function(){return cur},set:function(v){cur=wrapF(v)}});cur=wrapF(cur)}catch(e){}})()}

function row(n,t,s,attr,cls){return '<button type="button" class="adtr'+(cls?' '+cls:'')+'" '+attr+'><span class="adti">'+ic(n)+'</span><span class="adtt"><b>'+E(t)+'</b><small>'+E(s)+'</small></span></button>'}
function open(){if(!adm()){toast('Réservé à l’admin.');return}close();var o=document.createElement('div');o.id='adtv';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Tester et présenter');H.classList.add('adton');
 var dOn=demoOn(),pOn=presOn();
 o.innerHTML='<div class="adtin"><div class="adth"><div><small>Admin</small><h2>Tester et présenter</h2></div><button type="button" class="adtx" data-adt="x" aria-label="Fermer">'+ic('x')+'</button></div>'+
  '<section class="adtg"><h3>Mode</h3>'+
   row('demo','Mode démo',dOn?'Actif · données d’exemple, rien n’est enregistré':'Charger des clients et mesures d’exemple, tes propres données restent intactes','data-adt="demo" role="switch" aria-checked="'+dOn+'"','sw'+(dOn?' on':''))+
   (dOn?row('reset','Réinitialiser les données d’exemple','Tout comme au début de la démo','data-adt="demoreset"'):'')+
   row('pres','Mode présentation',pOn?'Actif · conseils et notifications masqués':'Masque les conseils, «Nouveautés», les cartes de points et la pastille admin','data-adt="pres" role="switch" aria-checked="'+pOn+'"','sw'+(pOn?' on':''))+
   row('route','Déroulé de présentation','8 étapes avec des données d’exemple, de l’aperçu à la carte de visite','data-adt="fastart"')+
   row('link','Partager le lien démo','Pour les autres : sans connexion, avec données d’exemple, valable 1 heure','data-adt="dlink"')+
  '</section>'+
  '<section class="adtg"><h3>Vérifier</h3>'+row('all','Tout vérifier','Ouvre toutes les nouvelles fonctions l’une après l’autre et signale les erreurs','data-adt="all"')+'<div id="adtall"></div>'+row('dev','Contrôle de l’appareil','Internet, stockage, PDF, achat Apple, notifications','data-adt="chk"')+'<div id="adtchk"></div>'+row('cart','Simuler l’utilisation chez Apple','Offre de Noël jusqu’à Pro actif, sans vrai achat','data-adt="sim"')+row('bug','Dernières erreurs de l’app','Messages des dernières 24 heures avec appareil et rôle','data-adt="err"')+'<div id="adterr"></div>'+'</section>'+
  '<section class="adtg"><h3>Essayer les nouvelles fonctions</h3>'+TC.map(function(x,j){return row('play',x[0],x[1],'data-adt="tc" data-adtc="'+j+'"')}).join('')+'</section></div>';
 document.body.appendChild(o);var f=o.querySelector('.adtx');if(f)f.focus()}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-adt],[data-adtools]');if(!b)return;
 if(b.hasAttribute('data-adtools')){e.preventDefault();e.stopImmediatePropagation();open();return}
 var a=b.dataset.adt;if(!a||b.closest('#adtsim'))return;e.preventDefault();
 if(a==='fastart'){faStart();return}
 if(a==='fanext'){faGo(faIdx()+1);return}
 if(a==='faback'){faGo(Math.max(0,faIdx()-1));return}
 if(a==='fax'){ss('oxivo-demo-fa','x');faDraw(false);return}
 if(a==='dlink'){demoLink();return}
 if(a==='all'){runAll();return}
 if(a==='err'){errs();return}
 if(a==='x'){close();return}
 if(a==='demo'){if(demoOn())demoEnd();else demoStart();return}
 if(a==='demoend'){demoEnd();return}
 if(a==='demoreset'){demoReset();return}
 if(a==='pres'){presSet(!presOn());open();return}
 if(a==='sim'){buySim();return}
 if(a==='chk'){var t=$('adtchk');if(t)t.innerHTML='<p class="adtnote">Vérification …</p>';chk().then(function(L){var t2=$('adtchk');if(!t2)return;var bad=L.filter(function(x){return !x[1]}).length;
   t2.innerHTML='<p class="adtsum '+(bad?'bad':'ok')+'">'+(bad?bad+' point'+(bad>1?'e':'')+' vérifier':'Tout est prêt')+'</p>'+L.map(function(x){return '<div class="adtc '+(x[1]?'ok':'bad')+'"><i>'+ic(x[1]?'check':'x')+'</i><b>'+E(x[0])+'</b><span>'+E(x[2])+'</span></div>'}).join('')});return}
 if(a==='tc'){var j=+b.dataset.adtc;try{TC[j][2]()}catch(x){toast('Impossible d’ouvrir.')}return}},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var s=$('adtsim');if(s){s.remove();e.stopImmediatePropagation();return}if($('adtv')){close();e.stopImmediatePropagation()}}},true);
function ckBtn(){var h=document.querySelector('#ckv .ckhd');if(!h||h.querySelector('[data-adtools]'))return;var b=document.createElement('button');b.type='button';b.className='adtck';b.setAttribute('data-adtools','');b.innerHTML=ic('play')+'<span>Tester</span>';var x=h.querySelector('[data-ckx]');h.insertBefore(b,x||null)}
var tm=0;new MutationObserver(function(){if(tm)return;tm=setTimeout(function(){tm=0;ckBtn();badge();if(demoOn()&&faIdx()>=0&&!$('adtfa'))faDraw(false)},120)}).observe(document.body,{childList:true});
badge();if(demoOn()&&faIdx()>=0)setTimeout(function(){faDraw(true)},1800);window.oxAdTools=open;window.oxAdT={chk:chk,buySim:buySim,share:share,demoOn:demoOn,presOn:presOn,TC:TC,FA:FA,stamp:stamp,faGo:faGo,runAll:runAll,errs:errs,ERRS:ERRS};
})();/*<ADTJS*/