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
function rlTxt(r){return ({stud:'Students',doz:'Lecturers',basis:'Trainer · Basic',pro:'Trainer · Pro',coach:'Trainer',admin:'Admin'})[r]||''}
function paint(){const f=foto(),sig=f?String(f.length)+f.slice(-24):'';
 document.querySelectorAll('#nvpg .nvdark.mecard .nvav2,#oxdock [data-nv="prof"] .nvav,#oxtop .oxtav,.st2pt .st2av,#meov .meav,#mecv .vav').forEach(el=>{const sg=el.classList.contains('nofoto')?'':sig;if((el.dataset.mef||'')===sg&&el.dataset.mef!==undefined)return;el.dataset.mef=sg;const f2=sg?f:'';
  if(f2){el.style.backgroundImage='url("'+f2+'")';el.classList.add('mefoto')}else{el.style.backgroundImage='';el.classList.remove('mefoto')}})}
function pick(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const fl=i.files&&i.files[0];if(!fl)return;const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const S=320,z=0,c=document.createElement('canvas');c.width=c.height=S;const k=Math.min(img.width,img.height),x=c.getContext('2d');x.drawImage(img,(img.width-k)/2,(img.height-k)/2,k,k,z,z,S,S);
  try{localStorage.setItem(LF,c.toDataURL('image/jpeg',.82))}catch(e){toast(T('Photo too large – please choose another one'));return}put(get());paint();if($('#meov'))meOpen();toast(T('Profile photo saved'))};img.src=r.result};r.readAsDataURL(fl)};i.click()}
function toast(t){try{if(window.oxToast)window.oxToast(t)}catch(e){}}
function mark(){const p=$('#nvpg');if(!p||p.hidden||p.dataset.k!=='prof')return;const c=p.querySelector('.nvgrid .nvdark');if(!c||c.querySelector('.nvlb'))return;
 if(!c.classList.contains('mecard')){c.classList.add('mecard');c.setAttribute('role','button');c.tabIndex=0;c.setAttribute('aria-label',T('Open my profile'));c.insertAdjacentHTML('beforeend','<span class="mechev">'+sv(I.chev)+'</span>');
  const a=c.querySelector('.nvav2');if(a&&!a.querySelector('.mecam')){a.insertAdjacentHTML('beforeend','<span class="mecam" data-mepic aria-label="'+esc(T('Change profile photo'))+'">'+sv(I.cam)+'</span>')}
  const pr=c.querySelector('.nvpro');if(pr){pr.dataset.meabo='1';pr.setAttribute('role','button');pr.setAttribute('aria-label',T('View subscription'))}
  const g=get(),nb=c.querySelector('b');if(g.n&&nb&&nb.firstChild&&nb.firstChild.nodeType===3)nb.firstChild.textContent=g.n}
 {const n=prog(),nt=progN(),sm=c.querySelector('small');let pg=c.querySelector('.meprog');const tx=n<nt?T('Complete your profile · {a}',{a:n+'/'+nt}):'';if(sm&&tx&&!pg){pg=document.createElement('span');pg.className='meprog';sm.after(pg)}if(pg&&!tx)pg.remove();else if(pg&&pg.textContent!==tx){pg.textContent=tx;pg.style.setProperty('--p',Math.round(n*100/nt)+'%')}}
 const r=role();{const S=p.querySelectorAll('.nvstats .nvstat');const L=trainer(r)?['lyku','ms','lyrt']:r==='stud'?['lern','rang','lern']:['kla','ko','ko'];S.forEach((s,i)=>{if(s.dataset.melink||!L[i])return;s.dataset.melink=L[i];s.dataset.nox='';s.setAttribute('role','button');s.tabIndex=0})}
 paint()}
let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;mark();paint()})}).observe(document.body,{childList:true,subtree:true});
setTimeout(stPull,4000);
function meOpen(){stPull();const r=role(),A=acc(),g=get(),n=name(),f=foto(),isP=r==='pro';let o=$('#meov');if(o)o.remove();o=document.createElement('div');o.id='meov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('My profile'));
 const tg=(k,l,on)=>'<label class="metg"><span>'+l+'</span><input type="checkbox" data-meopt="'+k+'"'+(on?' checked':'')+'><i aria-hidden="true" data-nox=""></i></label>';
 const fld=(k,l,ph,w,ty)=>'<label'+(w?' class="w"':'')+'>'+l+'<input data-mek="'+k+'" type="'+(ty||'text')+'" value="'+esc(val(k))+'" placeholder="'+esc(ph)+'" autocomplete="off"></label>';
 const tr=true,st=r==='stud',pb=isP?'<i class="nvpro" data-meabo>PRO</i>':'';
 o.innerHTML='<div class="mew"><div class="mehd"><button type="button" class="meav'+(isP?' gold':'')+'" data-mepic aria-label="'+esc(T('Change profile photo'))+'">'+esc(ini(n))+'<span class="mecam">'+sv(I.cam)+'</span></button><div style="min-width:0"><b>'+esc(n||T('My profile'))+pb+'</b><small>'+esc(rlTxt(r))+'</small></div><button type="button" class="mex oxx oxrd" data-mex aria-label="'+esc(T('Close'))+'">'+sv(I.x)+'</button></div>'+
 (tr?'<section class="mesec"><h3>'+T('Business card details')+'</h3><div class="mef">'+fld('n',T('Name'),baseName()||T('First and last name'),1)+fld('fn',T('Feature'),T('z. B. Personal Trainer'),1)+fld('st',T('Studio or business'),T('e.g. fitness studio'))+fld('loc',T('Place'),T('z. B. Basel'))+fld('mail',T('E-Mail'),'name@example.com',0,'email')+fld('tel',T('Phone'),'+41 …',0,'tel')+fld('web',T('Website'),'www.example.ch',1,'url')+fld('ig','Instagram','@deinname')+fld('tt','TikTok','@deinname')+'</div><p class="menote">'+T(st||free()?'Backed up with your account.':'Also used for the letterhead of your reports and backed up with your account.')+'</p></section>':'')+
 '<section class="mesec"><h3>'+T('In the test report')+'</h3><p class="menote" style="margin:0 0 4px">'+T('Your name appears as test leader in the report.')+'</p>'+tg('pdf',T('Profile photo in the report'),!!g.pdf)+tg('qr',T('Contact QR in the report'),g.qr!==0)+'</section>'+
 '<section class="mesec"><h3>'+T('Account')+'</h3>'+
 (tr?'<button type="button" class="merow" data-mevk>'+sv(I.card)+'<span><b>'+T('Business card with QR code')+'</b><small>'+T('Clients scan it and save your contact')+'</small></span>'+sv(I.chev)+'</button>':'')+
 (r==='pro'||r==='basis'?'<button type="button" class="merow" data-meabo>'+sv(I.crown)+'<span><b>'+T(isP?'Pro subscription':'Unlock Pro')+'</b><small>'+T(isP?'Status, contents and management':'Strength, lifestyle, team and more')+'</small></span>'+sv(I.chev)+'</button>':'')+
 (r==='stud'&&typeof spOpen==='function'?'<button type="button" class="merow" data-mesp>'+sv(I.user)+'<span><b>'+T('Name and PIN')+'</b><small>'+T('Set up or change your profile')+'</small></span>'+sv(I.chev)+'</button>':'')+
 '<button type="button" class="merow" data-meset>'+sv(I.gear)+'<span><b>'+T('Settings')+'</b><small>'+T('Account, display, language')+'</small></span>'+sv(I.chev)+'</button>'+
 (f?'<button type="button" class="merow" data-mefdel>'+sv(I.trash)+'<span><b>'+T('Remove profile photo')+'</b><small>'+T('Back to initials')+'</small></span></button>':'')+'</section>'+
 (tr?'<div class="mebtns"><button type="button" class="main" data-mevk>'+sv(I.card)+T('Business card')+'</button></div>':'')+'</div>';
 document.body.appendChild(o);paint();(o.querySelector('[data-mex]')||o).focus()}
function cur(){const o={};['fn','st','loc','mail','tel','web','ig','tt'].forEach(k=>{const v=val(k);if(v)o[k]=v});return o}
function vcard(g,n){const e=s=>String(s||'').replace(/[\\;,]/g,m=>'\\'+m).replace(/\n/g,' ');const p=String(n||'').trim().split(/\s+/),nn=p.length>1?p.pop():'',vn=p.join(' ')||n;
 return ['BEGIN:VCARD','VERSION:3.0','N:'+e(nn)+';'+e(vn)+';;;','FN:'+e(n),g.st?'ORG:'+e(g.st):'',g.fn?'TITLE:'+e(g.fn):'',g.tel?'TEL;TYPE=CELL:'+e(g.tel):'',g.mail?'EMAIL:'+e(g.mail):'',g.loc?'ADR;TYPE=WORK:;;;'+e(g.loc)+';;;':'',g.web?'URL:'+e(g.web):'',(trainer(role())&&tpU())?'URL:'+e(tpU('k')):'','END:VCARD'].filter(Boolean).join('\n')}
const VK={kd:'',code:'',err:'',busy:0};
function vkS(){return Object.assign({m:(trainer(role())&&tpU()?'a':'k')/*VK3QR*/,tel:0,mail:0,loc:1,web:1,ig:1,tt:1,d:'ox',ph:1,ox:1,an:'no',o:'q',e:'top'},get().vk||{})}
const tpU=q=>{try{return window.oxTp&&window.oxTp.url(window.__tpSrc||q||'l')||''}catch(e){return ''}};
const askMode=()=>trainer(role())&&vkS().m==='a';
const soc=g=>[g.ig?'Instagram '+g.ig:'',g.tt?'TikTok '+g.tt:''];
function logo(){const v=(get().vk||{}).lgd;if(v)return v;const b=brand();return b.logo||get().lg||''}
function pickLogo(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const fl=i.files&&i.files[0];if(!fl)return;const rd=new FileReader();rd.onload=()=>{const img=new Image();img.onload=()=>{const k=Math.min(1,600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);let u=c.toDataURL('image/png');if(typeof logoTrim==='function'){try{u=logoTrim(c).c.toDataURL('image/png')}catch(e){}}
  if(multi()||vkS().lgd){vkPut('lgd',lgSmall(c));vkPut('lg','eigen')}else if(!free()&&!stRole()){const b=brand();b.logo=u;try{localStorage.setItem('oxivo-brand',JSON.stringify(b));typeof brRefresh==='function'&&brRefresh(true)}catch(e){}put(get())}else{const g=get();g.lg=u;put(g)}vkRender();toast(T('Logo saved'))};img.src=rd.result};rd.readAsDataURL(fl)};i.click()}
const EKG='<svg class="vekg" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34h120l12-20 16 36 14-44 14 28h224" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function lgMode(){const V=vkS();return V.lg||(logo()?'eigen':'no')}
function oxLogoCv(dk){const c=document.createElement('canvas');c.width=560;c.height=150;const x=c.getContext('2d'),FF=getComputedStyle(document.body).fontFamily||'sans-serif';oxMark(x,75,75,62,dk);x.font='700 104px '+FF;x.textBaseline='middle';x.fillStyle=dk?'#ffffff':'#16171a';x.fillText('oxivo',160,80);const w=Math.ceil(160+x.measureText('oxivo').width+6);const d=document.createElement('canvas');d.width=w;d.height=150;d.getContext('2d').drawImage(c,0,0);return d}
async function topLogo(dk){const m=lgMode();return m==='ox'?oxLogoCv(dk):m==='eigen'?await ldImg(logo()):null}
function lgDraw(c,x,lg,X,Y,w,h){x.drawImage(lg,X,Y,w,h);c._lg=[X,Y,w,h,lg]}
function nmT(c,x,t,X,Y,o){c._nm={t,X,Y,al:x.textAlign||'left',font:x.font,col:x.fillStyle};if(!(o&&o.noName))x.fillText(t,X,Y)}
function fnT(c,o,x,t,X,Y,sz,FF,col,al){c._fn={t,X,Y,sz,FF,col,al:al||'left'};if(!(o&&o.noName))oxCaps(x,t,X,Y,sz,FF,col,al)}
function vkPut(k,v){const g=get(),o=Object.assign({},g.vk||{});o[k]=v;g.vk=o;put(g)}
function curVk(){const g=cur(),V=vkS();['tel','mail','loc','web','ig','tt'].forEach(k=>{if(!V[k])delete g[k]});if(V.fn2)g.fn=V.fn2;if(V.st2)g.st=V.st2;return g}
function kdList(){try{return (typeof kdAll==='function'?kdAll():[]).filter(x=>x&&x.id&&x.n).sort((a,b)=>String(a.n).localeCompare(String(b.n)))}catch(e){return []}}
const kzUrl=c=>'https://oxivo.app/#kz='+c;
const APPST='https://apps.apple.com/ch/app/oxivo/id6846186784';
function kdOf(id){return kdList().find(x=>x.id===id)||null}
function custMode(){return trainer(role())&&vkS().m==='c'}
function vkHTML(){const n=name(),r=role(),cm=custMode(),g=cm?{fn:vfn(),st:vst()}:curVk();const L=cm?[g.st].filter(Boolean):[g.st,g.loc,g.tel,g.mail,g.web].concat(soc(g)).filter(Boolean);
 const C=cm&&VK.kd?kdOf(VK.kd):null,qr=cm?(VK.code&&typeof qrSVG==='function'?qrSVG(kzUrl(VK.code)):''):(typeof qrSVG==='function'?qrSVG(vcard(g,n)):'');
 const lg=cm?(C?T('For {a}',{a:C.n})+' · '+T('Scan = your test results'):T('Choose person')):T('Save contact: point the camera at the code');
 const V=vkS(),lgo=logo();return '<div class="mevk d-'+esc(V.d)+(cm?' cust':'')+'">'+(V.d==='ox'?EKG:'')+'<div>'+(lgo?'<img class="vlogo" alt="" src="'+lgo+'">':'')+'<div class="vav'+(r==='pro'?' gold':'')+(V.ph&&foto()?'':' nofoto')+'">'+esc(ini(n))+'</div><b>'+esc(n)+'</b><div class="vfn">'+esc(g.fn||rlTxt(r))+'</div>'+(L.length?'<ul>'+L.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+(cm&&VK.code?'<div class="vcode">'+T('Code')+' <b>'+esc(VK.code)+'</b></div>':'')+'</div><div class="vqr'+(qr?'':' empty')+'">'+qr+'</div><div class="vlg">'+esc(lg)+'</div><div class="vox"><i aria-hidden="true" data-nox=""></i><b>oxivo</b><span>oxivo.app</span></div></div>'}
function chip(k,l,on,a){return '<button type="button" class="mechip" '+a+'="'+k+'" aria-pressed="'+(on?'true':'false')+'">'+l+'</button>'}
function vkBody(){const hasF=!!foto(),V=vkS(),cm=custMode(),tr=trainer(role());let h=tr&&!cm&&multi()?cdRow():'';
 if(tr&&!cm){const an=V.m==='a',sg=(k,l,ic,on)=>'<button type="button" class="vksg" data-vkm="'+k+'" aria-pressed="'+on+'">'+sv(ic)+'<span>'+l+'</span></button>';
  h+='<div class="vkg vkqr"><h4>'+T('QR code opens')+'</h4><div class="vksw2'+(an?' r':'')+'" role="group" aria-label="'+esc(T('QR code opens'))+'">'+sg('k',T('Contact'),'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',!an)+sg('a',T('Test request'),'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',an)+'</div>'+(an&&!tpU()?'':'<p class="menote vksn">'+(an?T('Opens your form. You see the request under “Requests”.'):T('Saves you straight to their contacts.'))+'</p>')+'</div>'}
 if(cm)h+='<button type="button" class="vkback" data-vkm="'+(V.pm==='a'?'a':'k')+'">'+sv('<path d="M15 5l-7 7 7 7"/>')+'<span>'+T('Back to my card')+'</span></button>';
 if(cm){const K=kdList(),ok=K.filter(x=>x.cons).length;h+='<div class="vkcust"><b>'+T('Who is the login for?')+'</b><small>'+T('The person scans the QR code and sees their test results in Oxivo right away.')+'</small><label class="mesel">'+T('Person')+'<select data-vkkd><option value="">'+T('Choose person')+'</option>'+K.map(x=>'<option value="'+esc(x.id)+'"'+(x.id===VK.kd?' selected':'')+(x.cons?'':' disabled')+'>'+esc(x.n)+(x.cons?'':' – '+T('without consent'))+'</option>').join('')+'</select></label>'+(!ok?'<p class="menote">'+T('No one with consent yet. You set consent in the client profile.')+'</p>':'')+(VK.err?'<p class="menote" style="color:var(--bad)">'+esc(VK.err)+'</p>':'')+(VK.busy?'<p class="menote">'+T('Preparing access …')+'</p>':'')+(VK.code?'<p class="menote vkok">'+T('Ready: the QR code is on the card.')+'</p>':'')+'</div>'}
 if(tr&&V.m==='a'&&!tpU())h+='<div class="vkneed"><span>'+T('You need your trainer page first. Until then the QR code saves your contact.')+'</span><button type="button" class="mechip" data-vktp>'+T('Set up page')+'</button></div>';
 const tt=(a,k,l,ic,on,dis)=>'<button type="button" class="vkt" '+a+'="'+k+'" aria-pressed="'+!!on+'"'+(dis?' disabled data-x':'')+'><span class="vki">'+sv(ic)+'</span><span>'+l+'</span><b class="vkc">'+sv('<path d="M5 12.5l4.5 4.5L19 7"/>')+'</b></button>';
 const grp=(t,inner,cls)=>'<div class="vkg"><h4>'+t+'</h4><div class="vkgrid'+(cls?' '+cls:'')+'">'+inner+'</div></div>';
 const acc=(k,t,cur,inner)=>'<details class="vkacc" data-vkacc="'+k+'"'+(VK.acc&&VK.acc[k]?' open':'')+'><summary><span>'+t+'</span><em>'+esc(cur)+'</em><i aria-hidden="true">'+sv('<path d="M6 9l6 6 6-6"/>')+'</i></summary><div class="vkaccb">'+inner+'</div></details>';
 const ANL=anList(),anCur=ANL.find(a=>a[0]===(V.an||'no'))||ANL[0],SPL=[['ruhig',T('Calm')],['normal',T('Normal')],['schnell',T('Fast')]],spCur=(SPL.find(q=>q[0]===(V.sp||'normal'))||SPL[1])[1];
 const lm=lgMode();h+='<div class="vkdes"><div class="vpw"><img class="vprev" alt="'+esc(T('Business card'))+'"><canvas class="vanimc" hidden aria-hidden="true"></canvas></div><div class="vkctl">'+styRow(V)+(tr&&!cm&&multi()?'<div class="vkg"><h4>'+T('Card name')+'</h4><div class="vkcde"><input data-vkcdt maxlength="24" value="'+esc((cds()[get().vki|0]||{}).n||'')+'" aria-label="'+esc(T('Card name'))+'"><button type="button" data-vkcdx aria-label="'+esc(T('Delete card'))+'">'+sv(I.trash)+'</button></div></div>':'')+'<div class="vkg"><h4>'+T('Name and role')+'</h4><div class="vknf"><input data-vkn maxlength="60" value="'+esc(name())+'" placeholder="'+esc(T('First and last name'))+'" aria-label="'+esc(T('Name'))+'"><input data-vkfn maxlength="60" value="'+esc(vfn())+'" placeholder="'+esc(rlTxt(role())||T('z. B. Personal Trainer'))+'" aria-label="'+esc(T('Feature'))+'">'+(tr&&(multi()||V.st2)?'<input data-vkst2 maxlength="60" value="'+esc(vst())+'" placeholder="'+esc(T('Studio or business'))+'" aria-label="'+esc(T('Studio or business'))+'">':'')+'</div></div><div class="vkg"><h4>'+T('Text for Insta story')+'</h4><div class="vknf"><input data-vkh maxlength="60" value="'+esc(V.h||'')+'" placeholder="'+esc(T('I test with Oxivo'))+'"></div></div>';
 const acN=(V.ac||'auto')==='auto'?T('Matching'):V.ac==='eigen'?T('Custom'):(ACC[V.ac]||ACC.silber)[4],laN={s:T('Default'),f:T('Colour block'),r:T('Frame'),m:T('Big name')}[V.la||'s'];
 h+=acc('col',T('Colours'),colN(V)+' · '+acN,colBox(V))+acc('form',T('Layout and pattern'),(V.o==='h'?T('Portrait'):T('Landscape'))+' · '+laN,formBox(V,tt,grp));
 h+=acc('logo',T('Logo and photo'),lm==='no'?T('None'):lm==='ox'?'Oxivo':T('Own'),grp(T('Logo at the top'),tt('data-vklg','no',T('None'),'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M5 18L19 6"/>',lm==='no')+tt('data-vklg','eigen',logo()?T('Own'):T('Upload your own'),'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 14l3-3 3 3 2-2 3 3"/>',lm==='eigen')+tt('data-vklg','ox','Oxivo','<circle cx="12" cy="12" r="8"/><path d="M6 12h3l1.5-3 2 6 1.5-3H18"/>',lm==='ox'),'c3')+grp(T('Extras'),(hasF?tt('data-vkf','ph',T('Photo'),'<circle cx="12" cy="9" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',!!V.ph):'')+tt('data-vkf','ql',T('Logo in QR'),'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="10" y="10" width="4" height="4" rx="1"/>',!!V.ql)+tt('data-vkf','ox',T('small oxivo at the bottom'),'<circle cx="12" cy="12" r="8"/><path d="M6 12h3l1.5-3 2 6 1.5-3H18"/>',V.ox!==0),'c3'));
 if(!cm){const on=['tel','mail','loc','web','ig','tt'].filter(k=>!!V[k]&&!!val(k)).length;h+=acc('inh',T('On the card'),T('{n} Details',{n:on}),grp(T('On the card'),[['tel',T('Phone'),'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'],['mail',T('E-Mail'),'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'],['loc',T('Place'),'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'],['web',T('Website'),'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>'],['ig','Instagram','<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/>'],['tt','TikTok','<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.6 2.6 2.4 4.3 5 4.6"/>']].map(q=>tt('data-vkf',q[0],q[1],q[2],!!V[q[0]]&&!!val(q[0]),!val(q[0]))).join(''),'c3'))}
 if(tr&&!cm){const OL=offs().map(o=>o[0]);h+=acc('of',T('Services in the story'),OL.length?T('{n} of 3',{n:OL.length}):T('None'),grp(T('Up to 3 services'),OFR.map(o=>tt('data-vkof',o[0],o[1],'<path d="'+o[2]+'"/>',OL.includes(o[0]))).join(''),'c2'));const tb=tmBox();if(tb)h+=acc('team',T('Studio template'),(VK.tm||[]).some(q=>q.tpl&&!q.owner&&!cds().find(c=>c.t===q.id&&(c.tu||0)>=(+q.tpl.u||0)))?T('New'):'',tb)}
 /*AN*/{const SE=anSel(V),INL=[['no',T('Instantly')],['fade',T('Fade in')],['flip',T('Flip')]],MUL=[['no',T('None')],['pop',T('Pop')],['energie',T('Energy')],['kino',T('Cinema')]],mu=V.mu==null?'pop':V.mu,inCur=(INL.find(q=>q[0]===SE.i)||INL[0])[1],efCur=(ANL.find(a=>a[0]===SE.e)||ANL[0])[1];
 const anItems=ANL.filter(a=>a[0]!=='fade'&&a[0]!=='flip').map(a=>{const dis=(a[0]==='logo'||a[0]==='atem')&&lm==='no';return '<button type="button" class="vkan" data-vkan="'+a[0]+'" aria-pressed="'+(SE.e===a[0]&&!dis)+'"'+(dis?' disabled data-x':'')+'><span class="vki">'+sv(a[3])+'</span><span class="vkqt"><b>'+a[1]+'</b><small>'+(dis?T('First choose a logo above.'):a[2])+'</small></span><b class="vkc">'+sv('<path d="M5 12.5l4.5 4.5L19 7"/>')+'</b></button>'}).join('');
 h+=acc('an',T('Animation'),SE.k==='no'?T('None'):[SE.i!=='no'?inCur:'',SE.e!=='no'?efCur:''].filter(Boolean).join(' + ')+' · '+spCur,
  '<div class="vkg"><h4>'+T('1 · Entrance')+'</h4><div class="meseg vksp">'+INL.map(q=>chip(q[0],q[1],SE.i===q[0],'data-vkin')).join('')+'</div></div>'
  +'<div class="vkg"><h4>'+T('2 · Effect')+'</h4><div class="vkanl">'+anItems+'</div></div>'
  +(SE.k!=='no'?'<div class="vkg"><h4>'+T('Speed')+'</h4><div class="meseg vksp">'+SPL.map(q=>chip(q[0],q[1],(V.sp||'normal')===q[0],'data-vksp')).join('')+'</div></div>'
  +'<div class="vkg"><h4>'+T('Music in the video')+'</h4><div class="meseg vkmu">'+MUL.map(q=>chip(q[0],q[1],mu===q[0],'data-vkmu')).join('')+'</div><p class="menote">'+T('Tap to preview. The music is royalty-free.')+'</p></div>':''))}
 if(tr&&!cm&&V.m==='a'&&tpU()){const fx=fxBox();if(fx)h+=acc('fx',T('Impact · last 30 days'),fxSum(),fx)}
 h+='</div></div>';
  h+=vkHTML();
 const ok=!cm||!!VK.code;h+='<div class="mebtns"><button type="button" class="main" data-meshare'+(ok?'':' disabled')+'>'+sv(I.share)+T(cm?'Send access':'Share contact')+'</button><button type="button" data-meimg'+(ok?'':' disabled')+'>'+sv(I.img)+T('As image')+'</button><button type="button" data-mestory'+(ok?'':' disabled')+'>'+sv(I.img)+T('Insta story')+'</button>'+(anSel(V).k!=='no'?'<button type="button" data-mevid'+(ok?'':' disabled')+'>'+sv(I.img)+T('Story as video')+'</button>':'')+(anSel(V).k!=='no'?'<button type="button" data-mevidc'+(ok?'':' disabled')+'>'+sv(I.img)+T('Card as video')+'</button>':'')+'<button type="button" data-meprint'+(ok?'':' disabled')+'>'+sv(I.print)+T('Print')+'</button>'+(cm?'':'<button type="button" data-mea5'+(ok?'':' disabled')+'>'+sv(I.print)+T('A5 display')+'</button><button type="button" data-meprnpro'+(ok?'':' disabled')+'>'+sv(I.print)+T('PDF for print shop')+'</button>')+(trainer(role())&&!cm?'<button type="button" data-meer>'+sv(I.img)+T('Share a success')+'</button><button type="button" data-vkm="c">'+sv('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>')+T('Client login')+'</button>'+(multi()?'':'<button type="button" data-vkcdn>'+sv('<rect x="3" y="7" width="14" height="11" rx="2"/><path d="M8 4h11a2 2 0 0 1 2 2v8M10 10v5M7.5 12.5h5"/>')+T('Add card')+'</button>'):'')+'</div><p class="menote">'+T(cm?'Send opens AirDrop, Messages or WhatsApp. The link opens the Oxivo app or the browser with the code already filled in.':'Phone and email only appear if you switch them on.')+'</p>';
 return h}
let PVT=0,PVA=0,PVS=0;function prevSoon(){clearTimeout(PVS);PVS=setTimeout(prevUpd,90)}
async function prevUpd(){const t=++PVT,im=$('#mecv .vprev');if(!im)return;try{const V=vkS(),SEL=anSel(V),an=SEL.k;let c=VK.st?await storyCanvas():await cardCanvas('front');c._sp=SPF[V.sp]||1;if(SEL.i==='flip')c._back=await cardCanvas('back');if(SEL.e==='name')c._alt=VK.st?await storyCanvas({noName:1}):await cardCanvas('front',{noName:1});c._loop=1;if(t!==PVT||!im.isConnected)return;
 let shown=c;if(VK.st&&c._ht){const d=document.createElement('canvas');d.width=c.width;d.height=c.height;const y=d.getContext('2d');y.drawImage(c,0,0);const [hx,hy,hw,hh]=c._ht;y.save();y.setLineDash([18,12]);y.lineWidth=5;y.strokeStyle='#e35d52';y.beginPath();y.roundRect?y.roundRect(hx,hy,hw,hh,28):y.rect(hx,hy,hw,hh);y.stroke();y.restore();shown=d}
 im.src=shown.toDataURL('image/png');im.style.aspectRatio=c.width+'/'+c.height;im.classList.toggle('vst',!!VK.st);const cv=$('#mecv .vanimc'),dk=vDk(V);cancelAnimationFrame(PVA);if(!cv)return;
 if(VK.st||an==='no'||matchMedia('(prefers-reduced-motion: reduce)').matches){cv.hidden=true;return}cv.hidden=false;const sc=Math.min(1,760/c.width);cv.width=Math.round(c.width*sc);cv.height=Math.round(c.height*sc);const x=cv.getContext('2d'),t0=performance.now();let vis=1,lt=-99;const io=window.IntersectionObserver?new IntersectionObserver(E=>{vis=E.some(q=>q.isIntersecting)?1:0}):null;if(io)io.observe(cv);/*VK3AKKU*/
 const f=n=>{if(!cv.isConnected||t!==PVT){if(io)io.disconnect();return}PVA=requestAnimationFrame(f);n=n||performance.now();if(!vis||document.hidden||n-lt<31)return;lt=n;animFrame(x,c,an,(n-t0)/1000,dk,sc)};f()}catch(e){}}
function vkRender(){const o=$('#mecv .mevkb');if(o){const sc=[...o.querySelectorAll('.vkrow')].map(r=>r.scrollLeft);o.innerHTML=vkBody();const nr=o.querySelectorAll('.vkrow');if(nr.length===sc.length)nr.forEach((r,i)=>{r.scrollLeft=sc[i]});paint();prevUpd()}}
function vkOpen(){const V0=vkS();if(V0.m==='c'&&!VK.kc)vkPut('m',V0.pm==='a'&&tpU()?'a':'k');VK.kc=0;VK.er=0;VK.st=0;VK.stx=undefined;let o=$('#mecv');if(o)o.remove();o=document.createElement('div');o.id='mecv';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Business card'));
 o.innerHTML='<div class="mew"><div class="mehd"><button type="button" class="mexb" data-mecb aria-label="'+esc(T('Back to My profile'))+'">'+sv('<path d="M15 5l-7 7 7 7"/>')+'</button><div style="min-width:0"><b>'+T('Business card')+'</b><small>'+T('Show, share or print')+'</small></div><button type="button" class="mex oxx oxrd" data-mecx aria-label="'+esc(T('Close'))+'">'+sv(I.x)+'</button></div><div class="mevkb">'+vkBody()+'</div><div class="vksave"><span>'+sv('<path d="M5 12.5l4.5 4.5L19 7"/>')+T('Changes are saved automatically')+'</span><button type="button" data-vksave>'+T('Save and close')+'</button></div></div>';document.body.appendChild(o);paint();prevUpd();tmLoad()}
async function vkPick(id){VK.kd=id;VK.code='';VK.err='';if(!id){vkRender();return}VK.busy=1;vkRender();const A=acc();
 try{const r=await window.oxDB('kz_create',{p:A.c,kd_id:id,renew:false});if(r&&r.ok&&r.code){VK.code=r.code;if(r.active===false)VK.err=T('Access is blocked – reactivate it in the client profile.')}else VK.err=r&&r.err==='sync'?T('This person is not in the cloud yet – try again in a moment.'):r&&r.err==='role'?T('Client logins come with Oxivo Pro.'):T('That didn’t work – please try again.')}catch(e){VK.err=T('No connection.')}
 VK.busy=0;if(VK.kd===id)vkRender()}
function custMsg(){const C=kdOf(VK.kd);let t='';try{t=typeof kzmMsg==='function'?kzmMsg(C,VK.code):''}catch(e){}if(!t)t=kzUrl(VK.code);return t+'\n\n'+T('App for iPhone:')+' '+APPST}
async function share(){const n=name();
 if(custMode()){if(!VK.code)return;const t=custMsg();try{if(navigator.share){await navigator.share({title:'Oxivo',text:t});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);toast(T('Text copied'))}catch(e){}return}
 const g=curVk(),v=vcard(g,n);try{const fl=new File([v],(n||'contact').replace(/[^\w\u00C0-\u024F-]+/g,'_')+'.vcf',{type:'text/vcard'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share(tpU()?{files:[fl],title:n,text:T('Request a test with me:')+' '+tpU()}:{files:[fl],title:n});return}}catch(e){if(e&&e.name==='AbortError')return}
 const t=[n,g.fn,g.st,g.loc,g.tel,g.mail,g.web,g.ig,g.tt,tpU()].filter(Boolean).join('\n');try{if(navigator.share){await navigator.share({title:n,text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(t);toast(T('Contact copied'))}catch(e){}}
const ldImg=u=>new Promise(ok=>{if(!u)return ok(null);const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=u});
function cardData(){const n=name(),r=role(),cm=custMode(),V=vkS(),g=cm?{fn:vfn(),st:vst()}:curVk(),C=cm&&VK.kd?kdOf(VK.kd):null;
 return {n,r,cm,V,fn:g.fn||rlTxt(r),L:cm?[g.st].filter(Boolean):[g.st,g.loc,g.tel,g.mail,g.web].concat(soc(g)).filter(Boolean),qr:cm?(VK.code?kzUrl(VK.code):''):askMode()&&tpU()?tpU('k'):vcard(g,n),code:cm?VK.code:'',cap:cm?(C?T('Scan = your test results'):''):askMode()&&tpU()?T('Scan = request a test with me'):T('Save contact: point the camera at the code'),lab:cm?T('Scan me – your results'):askMode()&&tpU()?T('Scan me – request a test'):T('Scan me – save contact'),who:C?C.n:''}}
const MXL=6;
/*VK6>*/
const COL={ox:['#0f1012','Oxivo'],graphit:['#26282d',T('Graphite')],nv:['#10213d',T('Midnight blue')],pe:['#0c3238',T('Petrol')],wd:['#142e20',T('Forest green')],bx:['#42111b',T('Burgundy')],ag:['#2c1838',T('Aubergine')],kk:['#33221a',T('Cocoa')],hell:['#fbfbf9',T('Light')],studio:['#ffffff',T('Studio')],pl:['#e3e6ea',T('Pearl')],sd:['#f1e8d8',T('Sand')],sb:['#dfe8dc',T('Sage')],ei:['#dde8f2',T('Ice blue')],rs:['#f5e1df',T('Rosé')]};
const ACC={gold:['#a87e14','#f8e9b6','#c9971a','#d3ab43',T('Gold')],silber:['#8d9198','#f2f3f5','#9da1a8','#c6cad0',T('Silver')],kp:['#8a4a26','#f3c3a1','#b8683c','#a85c33',T('Copper')],rot:['#8e1b22','#ff8a8f','#b3242c','#9c1f29',T('Red')],og:['#b4500c','#ffc48a','#e0701c','#d9661a',T('Orange')],gn:['#1d6b3c','#96e0b0','#2b9455','#1f7a45',T('Green')],tk:['#0f6f72','#8fe6e4','#1a9a9c','#127a7d',T('Turquoise')],bl:['#1c4f9c','#9cc8ff','#2f72d2','#1f5bb0',T('Blue')],vi:['#5a2f9a','#cdb2ff','#7c4bcf','#6636ad',T('Purple')],pk:['#a3245f','#ffb0d2','#d43f83','#b92b6d',T('Pink')]};
function hx(c){const m=/^#?([0-9a-f]{6})$/i.exec(String(c||''));return m?[0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16)):[15,16,18]}
function lum(c){const a=hx(c).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
function mixC(c,to,k){const a=hx(c),b=hx(to);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')}
const isDk=c=>1.05/(lum(c)+.05)>=(lum(c)+.05)/.061;
function vBg(V){return V.d==='eigen'?(V.cb||'#1f3a5f'):(COL[V.d]||COL.ox)[0]}
function vDk(V){return isDk(vBg(V))}
function acKey(V,pro){const a=V.ac||'auto';return a==='auto'?(pro?'gold':'silber'):a}
function acC(k,V){if(k==='eigen'){const c=V&&V.ca||vkS().ca||'#2f72d2';return [mixC(c,'#000000',.3),mixC(c,'#ffffff',.6),c,c]}return ACC[k]||ACC.silber}
function rnd(s){return ()=>{s=(s*16807)%2147483647;return s/2147483647}}
function oxPat(x,W,H,pt,dk){if(!pt||pt==='0')return;const c=dk?'255, 255, 255':'30, 33, 40',u=Math.min(W,H)/650;x.save();x.beginPath();x.rect(0,0,W,H);x.clip();
 if(pt==='l'){x.strokeStyle='rgba('+c+','+(dk?.06:.055)+')';x.lineWidth=2*u;for(let i=-H;i<W+H;i+=26*u){x.beginPath();x.moveTo(i,H);x.lineTo(i+H*.7,0);x.stroke()}}
 else if(pt==='p'){const s=30*u;for(let r=0,Y=s/2;Y<H;Y+=s,r++)for(let X=r%2?s:s/2;X<W;X+=s){x.fillStyle='rgba('+c+','+((dk?.05:.045)+.11*Math.max(0,X/W-.35))+')';x.beginPath();x.arc(X,Y,3*u,0,Math.PI*2);x.fill()}}
 else if(pt==='w'){x.lineWidth=2*u;for(let k=0;k<13;k++){x.strokeStyle='rgba('+c+','+(.03+.007*k)+')';x.beginPath();for(let X=0;X<=W+8;X+=8*u){const q=X/W,Y=H*(.42+k*.055)+Math.sin(q*5+k*.22)*H*.075+Math.sin(q*9.5+k*.4)*H*.03;X?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}}
 else if(pt==='k'){const s=15*u;for(let r=0,Y=0;Y<H;Y+=s,r++)for(let q=0,X=0;X<W;X+=s,q++){const a=(r+q)%4<2;x.fillStyle=a?'rgba('+c+','+(dk?.075:.05)+')':'rgba(0, 0, 0,'+(dk?.2:.015)+')';x.fillRect(X,Y,s-1.5*u,s-1.5*u)}}
 else if(pt==='r'){x.lineWidth=2.5*u;for(let k=1;k<15;k++){x.strokeStyle='rgba('+c+','+Math.max(.02,.13-.008*k)+')';x.beginPath();x.arc(W*.98,H*.04,k*62*u,0,Math.PI*2);x.stroke()}}
 else if(pt==='f'){const s=170*u,R=rnd(77),nx=Math.ceil(W/s)+2,ny=Math.ceil(H/s)+2,G=[];for(let j=0;j<=ny;j++){G[j]=[];for(let i=0;i<=nx;i++)G[j][i]=[(i-.5+(R()-.5)*.6)*s,(j-.5+(R()-.5)*.6)*s]}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)[[G[j][i],G[j][i+1],G[j+1][i]],[G[j][i+1],G[j+1][i+1],G[j+1][i]]].forEach(t=>{x.fillStyle='rgba('+c+','+(R()*(dk?.085:.06)).toFixed(3)+')';x.beginPath();x.moveTo(t[0][0],t[0][1]);x.lineTo(t[1][0],t[1][1]);x.lineTo(t[2][0],t[2][1]);x.fill()})}
 x.restore()}
function oxBg(x,W,H,V,pro,back){const la=V.la||'s',A=acC(acKey(V,pro),V),bg=back&&la==='f'?A[3]:vBg(V),dk=isDk(bg);x.fillStyle=bg;x.fillRect(0,0,W,H);
 const g=dk?x.createRadialGradient(W*.18,-H*.1,10,W*.18,-H*.1,Math.max(W,H)*1.1):x.createRadialGradient(W*.85,H*1.1,10,W*.85,H*1.1,Math.max(W,H)),c=dk?'255, 255, 255':'44, 46, 51';g.addColorStop(0,'rgba('+c+','+(dk?.1:.06)+')');g.addColorStop(.55,'rgba('+c+',.02)');g.addColorStop(1,'rgba('+c+', 0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 oxPat(x,W,H,back&&la==='f'&&V.pt==='k'?'0':V.pt,dk);const m=Math.round(Math.min(W,H)*.035);
 if(la==='r'){x.strokeStyle=oxMetal(x,0,0,W,H,back?acKey(V,pro):acKey(V,pro));x.lineWidth=5;x.strokeRect(m,m,W-2*m,H-2*m);x.lineWidth=1.5;x.strokeRect(m+10,m+10,W-2*m-20,H-2*m-20)}
 else{x.strokeStyle=dk?'rgba(255, 255, 255,.13)':'rgba(44, 46, 51,.16)';x.lineWidth=1.6;x.strokeRect(m,m,W-2*m,H-2*m)}return dk}
function oxPanel(x,X,Y,w,h,V,pro){const p=acC(acKey(V,pro),V)[3],g=x.createLinearGradient(X,Y,X+w,Y+h);g.addColorStop(0,mixC(p,'#ffffff',.14));g.addColorStop(.55,p);g.addColorStop(1,mixC(p,'#000000',.16));x.fillStyle=g;x.fillRect(X,Y,w,h);return isDk(p)}
function nmF(V,s,FF){return V.ft==='e'?'600 '+s+'px Georgia, "Times New Roman", serif':V.ft==='x'?'800 '+Math.round(s*.86)+'px '+FF:'700 '+s+'px '+FF}
const nmU=(V,t)=>V.ft==='x'?String(t||'').toUpperCase():t;
const THB={};
function vTh(P,W0){const V=Object.assign({},vkS(),P),pro=role()==='pro',key=[V.d,V.cb,V.ac,V.ca,V.pt,V.la,V.ft,V.e,V.o,pro].join();if(THB[key])return THB[key];const ho=V.o==='h',W=ho?650:1004,H=ho?1004:650,c=document.createElement('canvas'),k=(ho?150:232)/W;c.width=Math.round(W*k);c.height=Math.round(H*k);const x=c.getContext('2d');x.scale(k,k);
 const dk=oxBg(x,W,H,V,pro),la=V.la||'s',A=acKey(V,pro),FF=getComputedStyle(document.body).fontFamily||'sans-serif',ink=dk?'#ffffff':'#1c1d21',e=V.e||'top',q=260,qx=ho?(W-q)/2:W-64-q,qy=H-(ho?112:70)-q;
 if(la==='f'){ho?oxPanel(x,0,qy-60,W,H-qy+60,V,pro):oxPanel(x,qx-44,0,W-qx+44,H,V,pro)}
 if(e==='full')oxEkgP(x,ekgLine(30,(la==='f'&&!ho?qx-60:W-30),H*.6,80,2),dk,7,.35);else if(e==='top')oxEkgP(x,ekgLine(ho?W*.2:W*.42,la==='f'&&!ho?qx-60:(ho?W*.8:W-64),110,46,1),dk,7,.7);
 const cx=ho?W/2:64+62;let y=ho?230:190;x.textAlign=ho?'center':'left';if(la!=='m'){x.beginPath();x.arc(cx,y,62,0,Math.PI*2);x.fillStyle=dk?'#f4f5f7':'#e3e5e9';x.fill();x.lineWidth=11;x.strokeStyle=oxMetal(x,cx-62,y-62,cx+62,y+62,A);x.stroke();y+=150}else y+=ho?60:90;
 x.fillStyle=ink;x.font=nmF(V,la==='m'?112:96,FF);x.fillText(nmU(V,'Aa'),ho?W/2:64,y);x.fillStyle=oxMetal(x,64,y,264,y,A);x.fillRect(ho?W/2-90:64,y+34,180,9);x.globalAlpha=.4;x.fillStyle=ink;if(!ho){x.fillRect(64,y+78,300,13);x.fillRect(64,y+112,230,13)}x.globalAlpha=1;
 x.fillStyle='#ffffff';x.beginPath();x.roundRect?x.roundRect(qx,qy,q,q,24):x.rect(qx,qy,q,q);x.fill();x.fillStyle='#16171a';const R=rnd(9),n=9,z=(q-44)/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(R()>.5||(i<3&&j<3)||(i>5&&j<3)||(i<3&&j>5))x.fillRect(qx+22+i*z,qy+22+j*z,z+.6,z+.6);
 return THB[key]=c.toDataURL('image/png')}
async function lgCols(){const im=await ldImg(logo());if(!im)return null;const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.drawImage(im,0,0,48,48);let d;try{d=x.getImageData(0,0,48,48).data}catch(e){return null}const B={};for(let i=0;i<d.length;i+=4){if(d[i+3]<160)continue;const r=d[i],g=d[i+1],b=d[i+2],M=Math.max(r,g,b),m=Math.min(r,g,b);if(M-m<42||M<50)continue;const k=[r,g,b].map(v=>v>>5).join();const o=B[k]=B[k]||[0,0,0,0];o[0]+=r;o[1]+=g;o[2]+=b;o[3]++}
 const L=Object.values(B).sort((a,b)=>b[3]-a[3]);if(!L.length||L[0][3]<12)return null;const o=L[0];return '#'+[0,1,2].map(i=>Math.round(o[i]/o[3]).toString(16).padStart(2,'0')).join('')}
/*<VK6*/
function acK(D){return acKey(vkS(),D.r==='pro')}
function oxMetal(x,x0,y0,x1,y1,k){const g=x.createLinearGradient(x0,y0,x1,y1),A=acC(k===true?'gold':k||'silber');g.addColorStop(0,A[0]);g.addColorStop(.5,A[1]);g.addColorStop(1,A[2]);return g}
function ekgBeat(x0,w,Y,a){const P=[],f=(t,y)=>P.push([x0+t*w,Y-y*a]);f(0,0);f(.18,0);for(let k=1;k<=6;k++){const t=k/6;f(.18+.12*t,Math.sin(Math.PI*t)*.12)}f(.34,0);f(.38,0);f(.41,-.14);f(.45,1);f(.49,-.32);f(.52,0);f(.6,0);for(let k=1;k<=8;k++){const t=k/8;f(.6+.2*t,Math.sin(Math.PI*t)*.24)}f(.84,0);f(1,0);return P}
function ekgLine(X0,X1,Y,a,beats){const P=[[X0,Y]],n=beats||1,seg=(X1-X0)/n;for(let b=0;b<n;b++){const bw=Math.min(seg*.62,a*5.2),bx=X0+b*seg+(seg-bw)/2;P.push([bx,Y]);ekgBeat(bx,bw,Y,a).forEach(q=>P.push(q))}P.push([X1,Y]);return P}
function oxEkgP(x,P,dk,lw,al){if(!P||P.length<2)return;const X0=P[0][0],X1=P[P.length-1][0];x.save();const g=x.createLinearGradient(X0,0,X1,0);const c=dk?'255, 255, 255':'44, 46, 51';g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(.12,'rgba('+c+','+(al||.6)+')');g.addColorStop(.88,'rgba('+c+','+(al||.6)+')');g.addColorStop(1,'rgba('+c+',0)');
 x.lineJoin='round';x.lineCap='round';if(dk){x.shadowColor='rgba(255, 255, 255,.35)';x.shadowBlur=lw*3}x.strokeStyle=g;x.lineWidth=lw;x.beginPath();P.forEach((p,k)=>k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore()}
function oxEkg(x,X0,X1,Y,amp,dk,lw){const P=ekgLine(X0,X1,Y,amp*1.45,1);oxEkgP(x,P,dk,lw*1.15,.75);return P}
function oxMark(x,cx,cy,r,dk){x.save();x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fillStyle='#16171a';x.fill();x.lineWidth=r*.2;x.strokeStyle=oxMetal(x,cx-r,cy-r,cx+r,cy+r,false);x.stroke();x.strokeStyle='#ffffff';x.lineWidth=r*.16;x.lineJoin='round';x.lineCap='round';const k=r/12;x.beginPath();[[-8, 0],[-4.5, 0],[-2.2,-5.5],[1.4, 5.5],[3.8, 0],[8, 0]].forEach((p,i)=>{const X=cx+p[0]*k,Y=cy+p[1]*k;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke();x.restore()}
function oxFoot(x,W,Y,dk,FF,sz,align,X0){const r=sz*.62,txt='oxivo',url='oxivo.app';x.save();x.textAlign='left';x.font='700 '+sz+'px '+FF;const w1=x.measureText(txt).width;x.font='500 '+(sz*.78)+'px '+FF;const w2=x.measureText(url).width;const tw=r*2+10+w1+14+w2,X=align==='left'?X0:(W-tw)/2;
 oxMark(x,X+r,Y-sz*.33,r,dk);x.__mk=[X+r,Y-sz*.33,r,X+r*2+10+w1+14+w2];x.fillStyle=dk?'#ffffff':'#16171a';x.font='700 '+sz+'px '+FF;x.fillText(txt,X+r*2+10,Y);x.fillStyle=dk?'rgba(255, 255, 255,.6)':'rgba(44, 46, 51,.6)';x.font='500 '+(sz*.78)+'px '+FF;x.fillText(url,X+r*2+10+w1+14,Y);x.restore()}
function oxFootV(D,x,W,Y,dk,FF,sz,align,X0){if(D.V.ox!==0){oxFoot(x,W,Y,dk,FF,sz,align,X0);return}x.save();x.globalAlpha=.55;x.font='500 '+Math.round(sz*.58)+'px '+FF;x.fillStyle=dk?'#ffffff':'#2c2e33';x.textAlign=align==='left'?'left':'center';x.textBaseline='alphabetic';x.fillText(T('made with oxivo.app'),align==='left'?X0:W/2,Y);x.restore()}
function oxCaps(x,t,X,Y,sz,FF,col,align){x.save();x.font='600 '+sz+'px '+FF;x.fillStyle=col;x.textAlign=align||'left';try{x.letterSpacing=Math.round(sz*.16)+'px'}catch(e){}x.fillText(String(t||'').toUpperCase(),X,Y);x.restore()}
function oxTile(x,X,Y,w,r,dk){x.save();x.shadowColor=dk?'rgba(0, 0, 0,.45)':'rgba(44, 46, 51,.18)';x.shadowBlur=w*.12;x.shadowOffsetY=w*.03;x.fillStyle='#fff';x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+w,r);x.arcTo(X+w,Y+w,X,Y+w,r);x.arcTo(X,Y+w,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();x.fill();x.restore()}
async function oxAvatar(x,D,cx,cy,av,dk,FF){const fo=D.V.ph&&foto()?await ldImg(foto()):null;x.save();x.beginPath();x.arc(cx,cy,av/2, 0,Math.PI*2);x.fillStyle=dk?'#f4f5f7':'#eceef0';x.fill();x.clip();if(fo)x.drawImage(fo,cx-av/2,cy-av/2,av,av);else{x.font='700 '+Math.round(av*.36)+'px '+FF;x.fillStyle='#16171a';x.textAlign='center';x.textBaseline='middle';x.fillText(ini(D.n),cx,cy+2)}x.restore();
 x.lineWidth=Math.max(5,av*.055);x.strokeStyle=oxMetal(x,cx-av/2,cy-av/2,cx+av/2,cy+av/2,acK(D));x.beginPath();x.arc(cx,cy,av/2, 0,Math.PI*2);x.stroke()}
async function cardCanvas(side,o){const D=cardData(),V=D.V,hoch=V.o==='h',W=hoch?650:1004,H=hoch?1004:650,c=document.createElement('canvas'),sc=o&&o.sc||1;c.width=W*sc;c.height=H*sc;const x=c.getContext('2d');if(sc!==1)x.scale(sc,sc);const pro=D.r==='pro',la=V.la||'s',fl=la==='f',dk=oxBg(x,W,H,V,pro,side==='back'),z0=0,E=V.ox===0&&V.e==='logo'?'top':(V.e||'top');
 const FF=getComputedStyle(document.body).fontFamily||'sans-serif',fnt=(w,s)=>{x.font=w+' '+s+'px '+FF};const ink=dk?'#ffffff':'#1c1d21',sub=dk?'rgba(255, 255, 255,.68)':'rgba(44, 46, 51,.66)';
 const fit=(t,mw)=>{t=String(t||'');if(x.measureText(t).width<=mw)return t;while(t.length>1&&x.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…'};
 const fitC=(t,mw,z)=>{x.save();x.font='600 '+z+'px '+FF;t=String(t||'');const wd=q=>x.measureText(q.toUpperCase()).width+q.length*Math.round(z*.16);if(wd(t)>mw){while(t.length>1&&wd(t+'…')>mw)t=t.slice(0,-1);t=t.trim()+'…'}x.restore();return t};
 c._lg=null;c._nm=null;c._fn=null;const lg=await topLogo(dk),P=hoch?52:64,qi=await ldImg(D.qr?await qrUrl(D.qr):'');c._ekg=null;c._mk=null;
 if(E==='full'){c._ekg=ekgLine(P*.4,fl&&!hoch&&qi&&side!=='back'?W-P-326:W-P*.4,hoch?(fl?H*.515:H*.55):H*.64,hoch?42:70,hoch?2:3);oxEkgP(x,c._ekg,dk,3,dk?.13:.1)}
 const foot=(Y,sz,al,X0,fd)=>{oxFootV(D,x,W,Y,fd==null?dk:fd,FF,sz,al,X0);if(V.ox!==0&&x.__mk){c._mk=x.__mk.slice();x.__mk=null}};
 const logoLine=(xa,xb)=>{if(E==='logo'&&c._mk){const m=c._mk,Y=m[1];c._ekg=ekgLine(xa,xb,Y,m[2]*2.1,1);oxEkgP(x,c._ekg,fdk,3,.8)}};let fdk=dk;
 if(side==='back'){let top=P+6;if(lg){const h=V.d==='studio'?96:60,w=Math.min(W*.6,lg.width*h/lg.height);lgDraw(c,x,lg,(W-w)/2,top,w,w*lg.height/lg.width);top+=h+22}else if(E==='top'){c._ekg=oxEkg(x,W*.25,W*.75,top+30, 22,dk,3);top+=70}else top+=30;
  const qs=Math.min(hoch?380:300,H-top-150,W-2*P);if(qi){oxTile(x,(W-qs)/2-16,top,qs+32, 22,dk);x.drawImage(qi,(W-qs)/2,top+16,qs,qs)}
  oxCaps(x,fit(D.cap+(D.code?' · '+D.code:''),W-2*P),W/2,H-P-58, 19,FF,sub,'center');foot(H-P+2,25);if(E==='logo'&&c._mk){const m=c._mk;c._ekg=ekgLine(P,m[0]-m[2]-10,m[1],m[2]*1.1,1);oxEkgP(x,c._ekg,dk,3,.7)}return c}
 if(hoch){let y=P+8;if(lg){const h=V.d==='studio'?90:56,w=Math.min(W-2*P,lg.width*h/lg.height),hh=w*lg.height/lg.width;lgDraw(c,x,lg,(W-w)/2,y,w,hh);y+=hh+26}else if(E==='top'){c._ekg=oxEkg(x,W*.18,W*.82,y+26,22,dk,3);y+=64}else y+=20;
  const av=150;if(la==='m')y+=84;else{await oxAvatar(x,D,W/2,y+av/2,av,dk,FF);y+=av+64}x.textAlign='center';x.font=nmF(V,la==='m'?56:42,FF);x.fillStyle=ink;nmT(c,x,fit(nmU(V,D.n),W-2*P),W/2,y,o);if(la==='m')y+=8;y+=34;fnT(c,o,x,fitC(D.fn,W-2*P,17),W/2,y,17,FF,sub,'center');y+=22;
  x.fillStyle=oxMetal(x,W/2-45,y,W/2+45,y,acK(D));x.fillRect(W/2-45,y,90,2.5);y+=40;fnt('400',22);x.fillStyle=ink;x.textAlign='center';
  const qs=qi?260:0,qy=H-P-60-qs,LL=D.L.slice(z0,MXL),ym=qy-(qi?(fl?84:60):20),lh=Math.max(22,Math.min(31,(ym-y)/Math.max(1,LL.length-1)));if(lh<28)fnt('400',Math.round(lh*.76));LL.forEach(l=>{if(y<=ym+1){x.fillText(fit(l,W-2*P),W/2,y);y+=lh}});if(D.code&&y<qy-30){fnt('700',24);x.fillText(T('Code')+' '+D.code,W/2,y)}x.textAlign='left';
  if(qi){const qx=(W-qs)/2;if(fl)fdk=oxPanel(x,0,qy-66,W,H-qy+66,V,pro);oxTile(x,qx-14,qy-14,qs+28,18,dk);x.drawImage(qi,qx,qy,qs,qs);oxCaps(x,D.lab,W/2,qy-29,17,FF,fdk?'#ffffff':'#16171a','center')}
  foot(H-P+4,22,null,null,fdk);if(E==='logo'&&c._mk){const m=c._mk;logoLine(P*.6,m[0]-m[2]-6)}return c}
 const qs=qi?260:0,qx=W-P-qs,qy=H-P-qs-6;
 const pL=fl&&qi?qx-64:0;let pdk=dk;if(pL)pdk=oxPanel(x,pL,0,W-pL,H,V,pro);if(!lg&&E==='top')c._ekg=oxEkg(x,pL?W*.3:W*.5,pL?pL-24:W-P,P+40,24,dk,3);
 let y=P;if(lg){const h=V.d==='studio'?100:56,w=Math.min(V.d==='studio'?520:300,pL?pL-P-24:W,lg.width*h/lg.height),hh=w*lg.height/lg.width;lgDraw(c,x,lg,P,y,w,hh);y+=hh+30}
 const av=112,mi=la==='m';if(!mi)await oxAvatar(x,D,P+av/2,y+av/2,av,dk,FF);
 const mw=W-2*P-qs-36;let ty=mi?y+(lg?70:150):y+av+62;let ns=mi?62:44;do{x.font=nmF(V,ns,FF);ns-=2}while(ns>36&&x.measureText(nmU(V,D.n)).width>mw);x.fillStyle=ink;x.textAlign='left';nmT(c,x,fit(nmU(V,D.n),mw),P,ty,o);ty+=mi?44:36;fnT(c,o,x,fitC(D.fn,mw,18),P,ty,18,FF,sub);ty+=24;
 x.fillStyle=oxMetal(x,P,ty,P+90,ty,acK(D));x.fillRect(P,ty,90, 2.5);ty+=40;fnt('400',23);x.fillStyle=ink;
 {const LL=D.L.slice(z0,MXL),ym=H-P-46-(D.code?34:0),lh=Math.max(23,Math.min(32,(ym-ty)/Math.max(1,LL.length-1)));if(lh<29)fnt('400',Math.round(lh*.76));LL.forEach(l=>{if(ty<=ym+1){x.fillText(fit(l,mw),P,ty);ty+=lh}})}if(D.code&&ty<H-P-30){fnt('700',26);x.fillText(T('Code')+' '+D.code,P,ty)}
 if(qi){oxTile(x,qx-14,qy-14,qs+28, 18,dk);x.drawImage(qi,qx,qy,qs,qs);{const Z=String(D.lab).split(' – '),mx=qx+qs/2,pc=pdk?'#ffffff':'#16171a';oxCaps(x,Z[0],mx,qy-62,17,FF,pc,'center');if(Z[1]){let z=15;x.save();do{x.font='600 '+z+'px '+FF;z--}while(z>10&&x.measureText(Z[1].toUpperCase()).width*1.2>qs+36);x.restore();oxCaps(x,Z[1],mx,qy-34,z+1,FF,pc,'center')}}}
 foot(H-P+6,21,'left',P);if(E==='logo'&&c._mk){const m=c._mk;logoLine(m[3]+24,(pL?pL-20:qi?qx-34:W-P))}return c}
async function storyCanvas(o){const o0=window.__tpSrc;window.__tpSrc='ig';let D;try{D=cardData()}finally{window.__tpSrc=o0}const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),pro=D.r==='pro',la=D.V.la||'s',dk=oxBg(x,W,H,D.V,pro),E=D.V.ox===0&&D.V.e==='logo'?'top':(D.V.e||'top'),FF=getComputedStyle(document.body).fontFamily||'sans-serif';
 const ink=dk?'#ffffff':'#1c1d21',sub=dk?'rgba(255, 255, 255,.68)':'rgba(44, 46, 51,.66)',fnt=(w,s)=>{x.font=w+' '+s+'px '+FF};const z0=0;
c._ekg=null;let fdk=dk;c._mk=null;if(E==='full'){c._ekg=ekgLine(40,W-40,la==='f'?H*.075:H*.5,la==='f'?70:110,3);oxEkgP(x,c._ekg,dk,4,dk?.16:.12)}
 const wrap=(t,mw,lh,y0,mx)=>{const w=String(t||'').split(/\s+/);let l='',y=y0,n=0;for(const v of w){const tt=l?l+' '+v:v;if(x.measureText(tt).width>mw&&l){x.fillText(l,W/2,y);y+=lh;l=v;if(++n>=mx-1)break}else l=tt}if(l){x.fillText(l,W/2,y);y+=lh}return y};
 x.textAlign='center';c._lg=null;c._nm=null;c._fn=null;const lg=await topLogo(dk),cta=askMode()&&!!tpU(),ofr=trainer(D.r)&&!D.cm&&offs().length>0,tight=ofr&&cta&&(lg||E==='top'||la!=='m');let y=tight?130:190;if(lg){const h=100,w=Math.min(480,lg.width*h/lg.height);lgDraw(c,x,lg,(W-w)/2,y,w,w*lg.height/lg.width);y+=h+(tight?50:70)}else if(E==='top'){c._ekg=oxEkg(x,W*.22,W*.78,y+40, 34,dk,4);y+=tight?110:130}else y+=60
 fnt('700',84);x.fillStyle=ink;const WP={m:180,lh:98,n:3};const hy0=y+60-78;y=wrap(D.V.h||T('I test with Oxivo'),W-WP.m,WP.lh,y+60,WP.n);c._ht=[60,hy0,W-120,y-hy0-40];
 x.fillStyle=oxMetal(x,W/2-70,y,W/2+70,y,acK(D));x.fillRect(W/2-70,y-26, 140, 3);
 const av=tight?190:220;if(la==='m')y+=110;else{await oxAvatar(x,D,W/2,y+50+av/2,av,dk,FF);y+=50+av+96}
 x.textAlign='center';{let ns=la==='m'?92:62;do{x.font=nmF(D.V,ns,FF);ns-=4}while(ns>40&&x.measureText(nmU(D.V,D.n)).width>W-120)}x.fillStyle=ink;nmT(c,x,nmU(D.V,D.n),W/2,y,o);y+=56;fnT(c,o,x,D.fn,W/2,y,28,FF,sub,'center');y+=62;fnt('400',36);x.fillStyle=ink;D.L.slice(z0,WP.n).forEach(l=>{x.fillText(l,W/2,y);y+=50});
 const qi=await ldImg(D.qr?await qrUrl(D.qr):'');if(qi){const qs=270,qx=(W-qs)/2,qy=Math.min(y+(ofr&&cta?30:50),H-qs-(cta?420:330));if(la==='f')fdk=oxPanel(x,0,Math.max(y-14,qy-76),W,H,D.V,pro);oxTile(x,qx-24,qy-24,qs+48, 30,dk);x.drawImage(qi,qx,qy,qs,qs);if(!cta)oxCaps(x,D.lab,W/2,qy+qs+86, 28,FF,fdk?'#ffffff':'#16171a','center');if(cta){const bw=600,bh=92,bx=(W-bw)/2,by=qy+qs+(ofr?54:70);x.save();x.fillStyle=fdk?'#ffffff':'#16171a';x.beginPath();if(x.roundRect)x.roundRect(bx,by,bw,bh,30);else x.rect(bx,by,bw,bh);x.fill();x.fillStyle=fdk?'#16171a':'#ffffff';x.font='700 42px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(T('Request a test now'),W/2,by+bh/2+2);x.restore();oxCaps(x,T('Tap the link sticker'),W/2,by+bh+(ofr?46:58),22,FF,fdk?'rgba(255, 255, 255,.8)':'rgba(44, 46, 51,.8)','center')}if(ofr)oxOffers(x,W,cta?qy+qs+54+92+46+16:qy+qs+86+34,H-118-66,fdk,FF)}
 oxFootV(D,x,W,H-118,fdk,FF,42);if(D.V.ox!==0&&x.__mk){c._mk=x.__mk.slice();x.__mk=null;if(E==='logo'){const m=c._mk;c._ekg=ekgLine(60,m[0]-m[2]-14,m[1],m[2]*1.3,1);oxEkgP(x,c._ekg,fdk,4,.75)}}x.textAlign='left';return c}
async function saveStory(){if(askMode()&&tpU('ig')){try{navigator.clipboard&&navigator.clipboard.writeText(tpU('ig'));toast(T('Link copied – add it in Instagram as a link sticker'))}catch(e){}}const c=await storyCanvas();const b=await new Promise(r=>c.toBlob(r,'image/png'));if(!b)return;const n='oxivo-story.png';
 try{const fl=new File([b],n,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share(tpU()?{files:[fl],text:tpU('ig')}:{files:[fl]});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(T('Image saved'))}

function ekgLen(P){let L=[0];for(let k=1;k<P.length;k++)L.push(L[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));return L}
function ekgAt(P,L,d){let k=1;while(k<L.length&&L[k]<d)k++;if(k>=L.length)return P[P.length-1];const a=P[k-1],b=P[k],f=(d-L[k-1])/((L[k]-L[k-1])||1);return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
const ez=v=>v<=0?0:v>=1?1:1-Math.pow(1-v,3);
const VK0={in:'no',an:'no',sp:'normal',mu:'pop',ac:'auto',e:'top',d:'ox',pt:'0',la:'s',ft:'m'};
const STY={edel:{d:'graphit',ac:'gold',e:'top',in:'fade',an:'shine',sp:'ruhig',mu:'kino',pt:'0',la:'s',ft:'e'},sport:{d:'ox',ac:'rot',e:'full',in:'no',an:'ekg',sp:'schnell',mu:'energie',pt:'k',la:'f',ft:'x'},clean:{d:'hell',ac:'silber',e:'none',in:'fade',an:'name',sp:'normal',mu:'pop',pt:'0',la:'m',ft:'m'},studio:{d:'studio',ac:'auto',e:'top',in:'flip',an:'atem',sp:'ruhig',mu:'pop',pt:'0',la:'s',ft:'m'},
 s1:{d:'nv',ac:'silber',e:'none',in:'fade',an:'shine',sp:'ruhig',mu:'kino',pt:'l',la:'r',ft:'m'},s2:{d:'wd',ac:'gold',e:'none',in:'fade',an:'shine',sp:'ruhig',mu:'kino',pt:'w',la:'s',ft:'e'},s3:{d:'bx',ac:'gold',e:'none',in:'flip',an:'shine',sp:'ruhig',mu:'kino',pt:'0',la:'r',ft:'e'},s4:{d:'pe',ac:'tk',e:'full',in:'fade',an:'ekg',sp:'normal',mu:'pop',pt:'0',la:'f',ft:'m'},s5:{d:'ag',ac:'pk',e:'none',in:'fade',an:'name',sp:'normal',mu:'energie',pt:'p',la:'s',ft:'x'},s6:{d:'sd',ac:'kp',e:'none',in:'fade',an:'name',sp:'ruhig',mu:'kino',pt:'0',la:'m',ft:'e'},s7:{d:'ei',ac:'bl',e:'top',in:'fade',an:'ekg',sp:'normal',mu:'pop',pt:'f',la:'f',ft:'m'},s8:{d:'sb',ac:'gn',e:'none',in:'fade',an:'name',sp:'ruhig',mu:'pop',pt:'r',la:'s',ft:'m'}};
const vkOk=sv('<path d="M5 12.5l4.5 4.5L19 7"/>');
function thB(a,k,l,P,on){return '<button type="button" class="vkth" '+a+'="'+k+'" aria-pressed="'+!!on+'"><img alt="" src="'+vTh(P)+'"><span>'+l+'</span><b class="vkc">'+vkOk+'</b></button>'}
function styRow(V){const on=k=>Object.keys(STY[k]).every(q=>(V[q]==null?VK0[q]:V[q])===STY[k][q]),L=[['edel',T('Elegant')],['sport',T('Sporty')],['clean',T('Clean')],['s1',T('Navy')],['s2',T('Nature')],['s6',T('Sand')],['s3',T('Classic')],['s4',T('Fresh')],['s7',T('Clear')],['s5',T('Bold')],['s8',T('Calm')],['studio',T('Studio')]];
 return '<div class="vkg"><h4>'+T('Style in one tap')+'</h4><div class="vkrow vksty">'+L.map(q=>thB('data-vkst',q[0],q[1],STY[q[0]],on(q[0]))).join('')+'</div></div>'}
function colN(V){return V.d==='eigen'?T('Custom'):(COL[V.d]||COL.ox)[1]}
function colB(a,k,l,bg,on){return '<button type="button" class="vkcb" '+a+'="'+k+'" aria-pressed="'+!!on+'"><i style="background:'+bg+'">'+(on?vkOk:'')+'</i><span>'+l+'</span></button>'}
function colI(a,v,l,on){return '<label class="vkcb own" data-on="'+(on?1:0)+'"><i style="'+(on?'background:'+esc(v):'')+'"><input type="color" '+a+' value="'+esc(v)+'" aria-label="'+esc(l)+'"></i><span>'+l+'</span></label>'}
function colBox(V){const K=Object.keys(COL),row=L=>L.map(k=>colB('data-vkd',k,COL[k][1],COL[k][0],V.d===k)).join(''),ac=V.ac||'auto',gr=A=>'linear-gradient(135deg,'+A[0]+','+A[1]+' 50%,'+A[2]+')';
 return '<div class="vkg"><h4>'+T('Dark card')+'</h4><div class="vkcg">'+row(K.filter(k=>isDk(COL[k][0])))+'</div></div><div class="vkg"><h4>'+T('Light card')+'</h4><div class="vkcg">'+row(K.filter(k=>!isDk(COL[k][0])))+colI('data-vkcb',V.cb||'#1f3a5f',T('Custom'),V.d==='eigen')+'</div></div><div class="vkg"><h4>'+T('Accent colour')+'</h4><div class="vkcg">'+colB('data-vkac','auto',T('Matching'),gr(ACC[role()==='pro'?'gold':'silber']),ac==='auto')+Object.keys(ACC).map(k=>colB('data-vkac',k,ACC[k][4],gr(ACC[k]),ac===k)).join('')+colI('data-vkca',V.ca||'#2f72d2',T('Custom'),ac==='eigen')+'</div>'+(logo()?'<button type="button" class="mechip vklgc" data-vklgc>'+T('Colour from my logo')+'</button>':'')+'</div>'+(trainer(role())&&tpU()?'<label class="metg"><span>'+T('Also for my trainer page')+'</span><input type="checkbox" data-vktl'+(lookOn()?' checked':'')+'><i aria-hidden="true" data-nox=""></i></label>':'')}
function formBox(V,tt,grp){const g=(t,a,cur,L,q)=>'<div class="vkg"><h4>'+t+'</h4><div class="vkrow">'+L.map(z=>thB(a,z[0],z[1],{[q]:z[0]},cur===z[0])).join('')+'</div></div>';
 return grp(T('Format'),tt('data-vko','q',T('Landscape'),'<rect x="3" y="7" width="18" height="11" rx="2"/>',V.o!=='h')+tt('data-vko','h',T('Portrait'),'<rect x="7" y="3" width="11" height="18" rx="2"/>',V.o==='h'),'c2')+g(T('Layout'),'data-vkla',V.la||'s',[['s',T('Default')],['f',T('Colour block')],['r',T('Frame')],['m',T('Big name')]],'la')+g(T('Pattern'),'data-vkpt',V.pt||'0',[['0',T('None')],['l',T('Lines')],['p',T('Dots')],['w',T('Waves')],['k',T('Carbon')],['r',T('Rings')],['f',T('Facets')]],'pt')+g(T('Font'),'data-vkft',V.ft||'m',[['m',T('Modern')],['e',T('Elegant')],['x',T('Strong')]],'ft')+g(T('ECG line'),'data-vke',V.e||'top',[['none',T('None')],['top',T('Top')],['full',T('Whole card')]].concat(V.ox===0?[]:[['logo',T('Through the logo')]]),'e')}
function fxSum(){const S=(VK.stx&&VK.stx.src)||{};return Object.values(S).reduce((a,q)=>a+(+q.v||0),0)+' '+T('views')}
function fxBox(){const z=VK.stx;if(z===undefined){VK.stx=null;fxLoad();return ''}if(!z)return '';const S=z.src||{},L=[['k',T('Business card')],['a',T('A5 display')],['ig',T('Insta story')],['l',T('Link')],['',T('Direct')]].filter(q=>S[q[0]]);
 return '<div class="vkfx">'+(L.length?'<div class="vkfxg">'+L.map(q=>'<div><b>'+q[1]+'</b><span>'+(S[q[0]].v||0)+' '+T('views')+' · '+(S[q[0]].r||0)+' '+T('Requests')+'</span></div>').join('')+'</div>':'<p class="menote">'+T('No views yet – show your card or share the story.')+'</p>')+'</div>'}
async function fxLoad(){try{const z=window.oxTp&&window.oxTp.stats?await window.oxTp.stats():null;VK.stx=z&&z.ok?z:0}catch(e){VK.stx=0}if($('#mecv .mevkb')&&!VK.er)vkRender()}
function anList(){return [['no',T('No effect'),T('The card stays still.'),'<rect x="4" y="5" width="16" height="14" rx="2"/>'],
 ['fade',T('Fade in'),T('The card fades in softly.'),'<rect x="4" y="5" width="16" height="14" rx="2" opacity=".35"/><rect x="7" y="8" width="10" height="8" rx="1.5"/>'],
 ['shine',T('Shine'),T('A streak of light glides across the card.'),'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 19l6-14" opacity=".6"/>'],
 ['flip',T('Flip'),T('Back side first, then the card turns.'),'<path d="M4 7h11a3 3 0 0 1 3 3v7"/><path d="M15 14l3 3 3-3"/><rect x="3" y="11" width="9" height="9" rx="1.5"/>'],
 ['ekg',T('ECG runs'),T('A pulse runs along the line.'),'<path d="M3 12h4l2-5 3 10 2-5h7"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/>'],
 ['logo',T('Logo pulses'),T('The large logo beats like a heart.'),'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" opacity=".5"/><circle cx="12" cy="12" r="10" opacity=".25"/>'],
 ['atem',T('Logo glows'),T('The large logo glows gently up and down.'),'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" opacity=".6"/>'],
 ['name',T('Name appears'),T('Your name writes itself letter by letter.'),'<path d="M4 17h4M10 17h3M15 17h5" opacity=".45"/><path d="M4 12h9"/><path d="M4 7h6" opacity=".7"/>']]}
const SPF={ruhig:.75,normal:1,schnell:1.35};
function anPrep(an){return an==='flip'?'flip':an}
function hbeat(t){const u=t%1.1,g=(m,w)=>Math.exp(-Math.pow((u-m)/w,2));return g(.1,.06)+.55*g(.34,.07)}
function anSel(V){let i=V.in||'no',e=V.an||'no';if(e==='fade'||e==='flip'){i=e;e='no'}if((e==='logo'||e==='atem')&&lgMode()==='no')e='no';return {i,e,k:(i==='no'&&e==='no')?'no':i+'|'+e}}
function animFrame(x,base,an,t,dk,sc){const p=String(an||'no').split('|'),ie=p.length>1?p[0]:(an==='fade'||an==='flip'?an:'no'),ef=p.length>1?p[1]:(ie!=='no'?'no':an);
 if(ie==='no')return effFrame(x,base,ef,t,dk,sc);const W=x.canvas.width,H=x.canvas.height,BG=dk?'#0f1012':'#f4f4f2',T0=t*(base._sp||1);
 let tc=base._tc;if(!tc||tc.width!==W||tc.height!==H){tc=base._tc=document.createElement('canvas');tc.width=W;tc.height=H}
 const P=base._loop?(ie==='flip'?4.6:4.2):1e9,u=T0%P,off=ie==='flip'?1.6:.35;base._nl=1;effFrame(tc.getContext('2d'),base,ef,Math.max(0,u-off)/(base._sp||1),dk,sc);base._nl=0;
 x.fillStyle=BG;x.fillRect(0,0,W,H);
 if(ie==='fade'){const a=ez(Math.min(1,u/1.1)),o=base._loop?1-ez(Math.max(0,u-3.8)/.4):1,k=1.04-.04*a;x.save();x.globalAlpha=a*o;x.translate(W/2,H/2);x.scale(k,k);x.drawImage(tc,-W/2,-H/2,W,H);x.restore();return}
 const q=base._loop&&u>4.1?1-ez((u-4.1)/.5):ez(Math.max(0,Math.min(1,(u-.9)/.8))),cs=Math.cos(q*Math.PI),im=cs>0&&base._back?base._back:tc,ac=Math.abs(cs);
 x.save();x.translate(W/2,H/2);x.scale(Math.max(.02,ac)*(.94+.06*ac),.94+.06*ac);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=30*(1-ac);x.drawImage(im,-W/2,-H/2,W,H);x.restore()}
function effFrame(x,base,an,t,dk,sc){t*=base._sp||1;const W=x.canvas.width,H=x.canvas.height;
 x.drawImage(an==='name'&&base._alt?base._alt:base,0,0,x.canvas.width,x.canvas.height);const s=sc||1,P=base._ekg,G=base._lg;
 if(an==='ekg'&&P){const L=ekgLen(P),tot=L[L.length-1],head=(t%1.6)/1.6*tot,tail=tot*.22;x.save();x.lineCap='round';x.lineJoin='round';const col=dk?'255, 90, 118':'179, 36, 63';
  for(let k=0;k<24;k++){const d0=head-tail+tail*k/24,d1=head-tail+tail*(k+1)/24;if(d1<=0)continue;const a=ekgAt(P,L,Math.max(0,d0)),b=ekgAt(P,L,d1);x.strokeStyle='rgba('+col+','+(.05+.95*k/24)+')';x.lineWidth=5*s;x.beginPath();x.moveTo(a[0]*s,a[1]*s);
   const n=6;for(let q=1;q<=n;q++){const p=ekgAt(P,L,Math.max(0,d0)+(d1-Math.max(0,d0))*q/n);x.lineTo(p[0]*s,p[1]*s)}x.stroke()}
  const h=ekgAt(P,L,head);x.shadowColor='rgba('+col+',1)';x.shadowBlur=24*s;x.fillStyle='#fff';x.beginPath();x.arc(h[0]*s,h[1]*s,7*s,0,Math.PI*2);x.fill();x.restore()}
 else if(an==='logo'&&G){const [X,Y,w,h,img]=G,cx=X+w/2,cy=Y+h/2,b=hbeat(t),k=1+.075*b,u=t%1.1,q=ez(Math.max(0,u-.08)/.75);x.save();x.scale(s,s);
  if(u>.08&&q<1){x.globalAlpha=(1-q)*.32;x.strokeStyle=dk?'#ffffff':'#b3243f';x.lineWidth=3;x.beginPath();x.ellipse(cx,cy,(w/2+10)*(1+q*.28),(h/2+10)*(1+q*.28*Math.max(1,w/h)),0,0,Math.PI*2);x.stroke();x.globalAlpha=1}
  x.shadowColor=dk?'rgba(255,255,255,.55)':'rgba(179,36,63,.32)';x.shadowBlur=6+26*b;x.drawImage(img,cx-w*k/2,cy-h*k/2,w*k,h*k);x.restore()}
 else if(an==='atem'&&G){const [X,Y,w,h,img]=G,cx=X+w/2,cy=Y+h/2,b=.5-.5*Math.cos(t/3.2*Math.PI*2),k=1+.035*b;x.save();x.scale(s,s);x.shadowColor=dk?'rgba(255,255,255,.7)':'rgba(179,36,63,.4)';x.shadowBlur=4+34*b;x.globalAlpha=.88+.12*b;x.drawImage(img,cx-w*k/2,cy-h*k/2,w*k,h*k);x.restore()}
 else if(an==='shine'){const P=3.0,u=t%P,q=Math.min(1,u/1.3);if(u<1.3){const bw=W*.28,cx=-bw+q*(W+bw*2);x.save();x.globalCompositeOperation='lighter';const g=x.createLinearGradient(cx-bw,0,cx+bw,H*.35);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,dk?'rgba(255,255,255,.22)':'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}}
 else if(an==='name'&&base._nm){const N=base._nm,F=base._fn,L=base._loop&&!base._nl?5.6:1e9,u=t%L,out=base._loop&&!base._nl?1-ez(Math.max(0,u-5.1)/.5):1;x.save();x.scale(s,s);x.font=N.font;x.fillStyle=N.col;x.textBaseline='alphabetic';
  const ch=[...N.t],tw=x.measureText(N.t).width;let cx=N.al==='center'?N.X-tw/2:N.al==='right'?N.X-tw:N.X;x.textAlign='left';
  ch.forEach((c2,i)=>{const a=ez((u-.25-i*.04)/.45)*out;const cw=x.measureText(c2).width;if(a>0){x.globalAlpha=a;x.fillText(c2,cx,N.Y+(1-a)*14)}cx+=cw});
  if(F){const a=ez((u-.45-ch.length*.04)/.6)*out;if(a>0){x.globalAlpha=a;oxCaps(x,F.t,F.X,F.Y+(1-a)*8,F.sz,F.FF,F.col,F.al)}}x.restore()}}
async function saveVid(what){const V=vkS(),SEL=anSel(V);let an=SEL.k;if(SEL.i==='flip'&&what!=='card')an=an.replace(/^flip/,'fade');if(an==='no'){what==='card'?saveImg():saveStory();return}const btn=$('#mecv [data-mevid'+(what==='card'?'c':'')+']');if(btn){btn.disabled=true;btn.dataset.l=btn.innerHTML;btn.textContent=T('Creating video …')}
 const done=()=>{if(btn){btn.disabled=false;btn.innerHTML=btn.dataset.l||T('As video')}};
 try{const base=what==='card'?await cardCanvas('front'):await storyCanvas(),c=document.createElement('canvas');base._sp=SPF[V.sp]||1;if(SEL.i==='flip'&&what==='card')base._back=await cardCanvas('back');if(SEL.e==='name')base._alt=what==='card'?await cardCanvas('front',{noName:1}):await storyCanvas({noName:1});c.width=base.width;c.height=base.height;const x=c.getContext('2d'),dk=vDk(V);
  const pr=p=>{if(btn)btn.textContent=T('Creating video …')+' '+Math.round(p*100)+' %'};let mv=null;try{mv=await vidEnc(base,an,dk,6400,pr,V.mu==null?'pop':V.mu)}catch(e){mv=null}/*VK3VID*/
  if(mv){done();await vidOut(mv,(what==='card'?'oxivo-visitenkarte.':'oxivo-story.')+'mp4');return}
  if(!c.captureStream||typeof MediaRecorder==='undefined'){done();toast(T('Video is not available on this device – saving an image instead.'));what==='card'?saveImg():saveStory();return}
  const ty=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';
  const st=c.captureStream(30),rec=new MediaRecorder(st,ty?{mimeType:ty,videoBitsPerSecond:6e6}:{}),ch=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
  const D=6400,t0=performance.now(),fr=()=>{const t=(performance.now()-t0)/1000;animFrame(x,base,an,t,dk,1);if(performance.now()-t0<D)requestAnimationFrame(fr);else rec.stop()};
  const fin=new Promise(ok=>{rec.onstop=ok});rec.start(200);fr();await fin;
  const b=new Blob(ch,{type:(ty||'video/webm').split(';')[0]}),ext=/mp4/.test(b.type)?'mp4':'webm',n=(what==='card'?'oxivo-visitenkarte.':'oxivo-story.')+ext;done();await vidOut(b,n)}catch(e){done();toast(T('Video is not available on this device – saving an image instead.'));what==='card'?saveImg():saveStory()}}
async function saveImg(){const c=await cardCanvas('front'),n=(name()||'card').replace(/[^\w\u00C0-\u024F-]+/g,'_');const b=await new Promise(r=>c.toBlob(r,'image/png'));if(!b)return;
 try{const fl=new File([b],n+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share(tpU()?{files:[fl],title:name(),text:tpU()}:{files:[fl],title:name()});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(T('Image saved'))}
async function prn(){const fr=(await cardCanvas('front',{sc:2})).toDataURL('image/jpeg',.94),bk=(await cardCanvas('back',{sc:2})).toDataURL('image/jpeg',.94),one=custMode(),N=one?1:(vkS().o==='h'?9:10);
 const cell=u=>'<div class="c"><img src="'+u+'"></div>',pg=u=>'<div class="pg">'+Array.from({length:N},()=>cell(u)).join('')+'</div>';
 const ho=vkS().o==='h',cw=ho?55:85,chh=ho?85:55,css='@page{size:A4;margin:12mm 15mm}body{margin:0}.pg{display:grid;grid-template-columns:repeat('+(ho?3:2)+','+cw+'mm);grid-auto-rows:'+chh+'mm;justify-content:center;page-break-after:always}.c{width:'+cw+'mm;height:'+chh+'mm;outline:.1mm dashed #bbb;outline-offset:0}.c img{width:'+cw+'mm;height:'+chh+'mm;display:block}.pg:last-child{page-break-after:auto}';
 const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.appendChild(f);window.__mePrintHTML=pg(fr)+pg(bk);
 f.srcdoc='<!doctype html><html><head><meta charset="utf-8"><style>'+css+'</style></head><body>'+pg(fr)+pg(bk)+'</body></html>';
 f.onload=()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(()=>f.remove(),2000)}}
async function prnA5(){const g=get(),old=g.vk&&g.vk.o;vkPut('o','h');window.__tpSrc='a';let u;try{u=(await cardCanvas('front',{sc:2})).toDataURL('image/png')}finally{vkPut('o',old||'q');window.__tpSrc=''}const ask=vkS().m==='a'&&tpU();
 const ttl=ask?T('Scan me – request a test'):T('Scan me – save contact'),sub=ask?T('Endurance, strength or lifestyle – I’ll get back to you.'):T('Scan with your camera and save.');
 const css='@page{size:A5;margin:0}body{margin:0;font-family:"DM Sans",-apple-system,Helvetica,Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}.a5{width:148mm;height:210mm;box-sizing:border-box;padding:12mm 14mm;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fff;color:#16171a;text-align:center}.a5 h1{font-size:22pt;margin:0 0 2mm;letter-spacing:-.3pt}.a5 p{font-size:11pt;margin:0 0 7mm;color:#555}.a5 img{width:96mm;height:148mm;border-radius:4mm;box-shadow:0 1mm 4mm rgba(0,0,0,.25)}.a5 small{margin-top:5mm;font-size:8pt;color:#888}';
 const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.appendChild(f);const body='<div class="a5"><h1>'+esc(ttl)+'</h1><p>'+esc(sub)+'</p><img src="'+u+'"><small>oxivo.app</small></div>';window.__mePrintHTML=body;
 f.srcdoc='<!doctype html><html><head><meta charset="utf-8"><style>'+css+'</style></head><body>'+body+'</body></html>';f.onload=()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){}setTimeout(()=>f.remove(),2000)}}
function saveField(i){const g=get(),k=i.dataset.mek,v=i.value.trim();if(v)g[k]=v;else delete g[k];put(g);
 if(BM[k]&&!free()){const b=brand();if(v)b[BM[k]]=v;else delete b[BM[k]];b.v2=1;try{localStorage.setItem('oxivo-brand',JSON.stringify(b));typeof brRefresh==='function'&&brRefresh(true)}catch(e){}}if(i.dataset.mek==='n'){const b=$('#meov .mehd b');if(b&&b.firstChild)b.firstChild.textContent=v||baseName()}}
document.addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('#mecv [data-vkh]')&&!VK.st){VK.st=1;prevUpd()}});document.addEventListener('focusout',e=>{if(e.target.closest&&e.target.closest('#mecv [data-vkh]')){setTimeout(()=>{const a=document.activeElement;if(!(a&&a.closest&&a.closest('#mecv [data-vkh]'))&&VK.st){VK.st=0;prevUpd()}},150)}});
document.addEventListener('input',e=>{const h=e.target.closest&&e.target.closest('#mecv [data-vkh]');if(h){vkPut('h',h.value.trim());VK.st=1;prevSoon();return}const cc=e.target.closest&&e.target.closest('#mecv [data-vkcb],#mecv [data-vkca]');if(cc){const b=cc.matches('[data-vkcb]');vkPut(b?'cb':'ca',cc.value);vkPut(b?'d':'ac','eigen');prevSoon();return}const nn=e.target.closest&&e.target.closest('#mecv [data-vkn],#mecv [data-vkfn]');if(nn&&nn.matches('[data-vkfn]')&&(multi()||vkS().fn2)){vkPut('fn2',nn.value.trim());prevSoon();return}if(nn){const g=get();g[nn.matches('[data-vkn]')?'n':'fn']=nn.value.trim();put(g);prevSoon();return}const i=e.target.closest&&e.target.closest('#meov [data-mek]');if(i)saveField(i)});
document.addEventListener('change',e=>{const sk=e.target.closest&&e.target.closest('#mecv [data-vkkd]');if(sk){vkPick(sk.value);return}if(e.target.closest&&e.target.closest('#mecv [data-vkcb],#mecv [data-vkca]')){vkRender();return}const i=e.target.closest&&e.target.closest('#meov [data-meopt]');if(!i)return;const g=get();if(i.dataset.meopt==='pdf'){if(i.checked)g.pdf=1;else delete g.pdf}else{if(i.checked)delete g.qr;else g.qr=0}put(g)});
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('#meov [data-mex]')||t.id==='meov'){$('#meov').remove();const p=$('#nvpg');if(p&&p.dataset.k==='prof'&&!p.hidden&&window.oxNav2)try{window.oxNav2.go('prof')}catch(x){}return}
 if(t.closest('#mecv [data-mecx]')||t.id==='mecv'){$('#mecv').remove();return}
 if(t.closest('#mecv [data-vksave]')){try{window.synSoon&&window.synSoon()}catch(x){}try{stPush()}catch(x){}$('#mecv').remove();toast(T('Business card saved'));return}
 if(t.closest('#mecv [data-mecb]')){$('#mecv').remove();try{meOpen()}catch(x){}return}
 const vm=t.closest('#mecv [data-vkm]');if(vm){const nm=vm.dataset.vkm,om=vkS().m;if(nm==='c'&&om!=='c')vkPut('pm',om);vkPut('m',nm);vkRender();if(nm==='c'||om==='c'){const bx=$('#mecv .mevkb');if(bx)bx.scrollTop=0;const mw=$('#mecv .mew');if(mw)mw.scrollTop=0}if(vm.dataset.vkm==='a'&&window.oxTp)window.oxTp.load(true).then(()=>{if(vkS().m==='a')vkRender()});return}const vi=t.closest('#mecv [data-vkin]');if(vi){vkPut('in',vi.dataset.vkin);if(vkS().an==='fade'||vkS().an==='flip')vkPut('an','no');vkRender();return}
 const vmu=t.closest('#mecv [data-vkmu]');if(vmu){const k=vmu.dataset.vkmu;vkPut('mu',k);try{if(window.__vkAu){window.__vkAu.pause()}if(k!=='no'){const a=new Audio('media/vk/mu-'+k+'.aac');a.volume=.8;window.__vkAu=a;a.play().catch(()=>{});setTimeout(()=>{try{a.pause()}catch(e){}},4500)}}catch(e){}vkRender();return}
 const vst=t.closest('#mecv [data-vkst]');if(vst){const P=STY[vst.dataset.vkst];if(P){vkPut('p','');Object.keys(P).forEach(k=>vkPut(k,P[k]))}vkRender();return}
 for(const q of ['la','pt','ft']){const b=t.closest('#mecv [data-vk'+q+']');if(b){vkPut('p','');vkPut(q,b.getAttribute('data-vk'+q));vkRender();return}}
 if(t.closest('#mecv [data-vklgc]')){lgCols().then(c=>{if(!c){toast(T('No strong colour in the logo – pick one yourself.'));return}vkPut('ca',c);vkPut('ac','eigen');vkRender();toast(T('Colour applied'))});return}
 const su=t.closest('#mecv details[data-vkacc]>summary');if(su){const me=su.parentElement;if(!me.open)document.querySelectorAll('#mecv details[data-vkacc][open]').forEach(d=>{if(d!==me)d.open=false})}
 const vs=t.closest('#mecv [data-vksp]');if(vs){vkPut('sp',vs.dataset.vksp);vkRender();return}const va=t.closest('#mecv [data-vkan]');if(va&&!va.disabled){vkPut('an',va.dataset.vkan);vkRender();return}const vl=t.closest('#mecv [data-vklg]');if(vl){const k=vl.dataset.vklg;if(k==='eigen'&&(!logo()||lgMode()==='eigen')){vkPut('lg','eigen');pickLogo();return}vkPut('lg',k);vkRender();return}if(t.closest('#mecv [data-vktp]')){$('#mecv').remove();window.oxTp&&window.oxTp.setup();return}if(t.closest('#mecv [data-mevid]')){saveVid('story');return}if(t.closest('#mecv [data-mevidc]')){saveVid('card');return}const vo=t.closest('#mecv [data-vko]');if(vo){vkPut('p','');vkPut('o',vo.dataset.vko);vkRender();return}const ve=t.closest('#mecv [data-vke]');if(ve&&!ve.disabled){vkPut('p','');vkPut('e',ve.dataset.vke);vkRender();return}const vd=t.closest('#mecv [data-vkd]');if(vd){vkPut('p','');vkPut('d',vd.dataset.vkd);vkRender();return}if(t.closest('#mecv [data-vklogo]')){pickLogo();return}if(t.closest('#mecv [data-meimg]')){saveImg();return}if(t.closest('#mecv [data-mestory]')){saveStory();return}const vf=t.closest('#mecv [data-vkf]');if(vf&&!vf.disabled){const k=vf.dataset.vkf;vkPut(k,vkS()[k]?0:1);if(k==='ox'&&vkS().ox===0&&vkS().e==='logo')vkPut('e','top');vkRender();return}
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
function tpOn(){try{return !!(window.oxTp&&window.oxTp.can&&window.oxTp.can())}catch(e){return false}}
function progN(){return FILL.length+1+(tpOn()?1:0)}
function prog(){let n=foto()?1:0;FILL.forEach(k=>{if(val(k))n++});if(tpOn()&&window.oxTp.slug())n++;return n}
function lead(){const g=get(),n=name(),o={n:n,fn:val('fn')};if(g.pdf&&foto())o.f=foto();if(g.qr!==0)o.qr=vcard(curVk(),n);return o}
async function qrUrl(t){const on=!!vkS().ql,u=qrPng(t,on?'H':'M');if(!on||!u)return u;const im=await ldImg(u);if(!im)return u;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);
 const W=c.width,s=Math.round(W*.22),o=(W-s)/2,m=Math.round(W*.02);x.fillStyle='#fff';if(x.roundRect){x.beginPath();x.roundRect(o-m,o-m,s+2*m,s+2*m,m*2);x.fill()}else x.fillRect(o-m,o-m,s+2*m,s+2*m);
 const lg=logo()?await ldImg(logo()):null;if(lg){const r=Math.min(s/lg.width,s/lg.height),w=lg.width*r,h=lg.height*r;x.drawImage(lg,o+(s-w)/2,o+(s-h)/2,w,h)}
 else{const cx=W/2,cy=W/2,k=s/2*.62;x.fillStyle='#0f1012';x.beginPath();x.arc(cx,cy,s/2,0,Math.PI*2);x.fill();x.strokeStyle='#fff';x.lineWidth=Math.max(2,s*.08);x.lineJoin='round';x.lineCap='round';x.beginPath();x.moveTo(cx-k,cy);x.lineTo(cx-k*.35,cy);x.lineTo(cx-k*.1,cy-k*.65);x.lineTo(cx+k*.2,cy+k*.65);x.lineTo(cx+k*.42,cy);x.lineTo(cx+k,cy);x.stroke()}
 return c.toDataURL('image/png')}
function qrPng(t,lv){try{const q=qrcode(0,lv||'M');q.addData(t);q.make();const N=q.getModuleCount(),S=8,c=document.createElement('canvas');c.width=c.height=(N+2)*S;const x=c.getContext('2d');x.fillStyle='#fff';const z=0;x.fillRect(z,z,c.width,c.height);x.fillStyle='#000';for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(q.isDark(i,j))x.fillRect((j+1)*S,(i+1)*S,S,S);return c.toDataURL('image/png')}catch(e){return ''}}
window.oxLeadSuf=()=>{const n=name();return n?': '+n:''};
window.oxLeadPDF=async(doc,M,y,gp)=>{if(gp<12)return;const L=lead(),qs=12,ps=10;let x=M+75;
 if(L.qr){const u=qrPng(L.qr);if(u){x-=12;doc.addImage(u,'PNG',x,y-12.5,qs,qs)}}
 if(L.f){x-=12;try{doc.saveGraphicsState();doc.circle(x+5,y-6.5,5,null);doc.clip();doc.discardPath();doc.addImage(L.f,'JPEG',x,y-11.5,ps,ps);doc.restoreGraphicsState()}catch(e){try{doc.restoreGraphicsState()}catch(x2){}}}};
window.oxLeadHTML=()=>{const L=lead();let h='';if(L.f)h+='<img alt="" src="'+L.f+'" style="width:10mm;height:10mm;border-radius:50%;object-fit:cover">';if(L.qr&&typeof qrSVG==='function')h+='<span style="display:inline-block;width:12mm">'+qrSVG(L.qr).replace('<svg','<svg style="width:12mm;height:12mm;display:block"')+'</span>';return h?'<span style="float:right;display:flex;gap:2mm;align-items:center;margin-top:-14mm">'+h+'</span>':''};
{const o=window.oxCond;if(typeof o==='function'&&!o.__me){window.oxCond=function(m){const C=o(m)||{kv:[]};const n=name();if(n&&!C.kv.some(x=>x[0]==='Tester'))C.kv=C.kv.concat([['Tester',n+(val('fn')?' · '+val('fn'):'')]]);return C};window.oxCond.__me=1}}
function local(){const g=get(),f=foto();if(!g.u&&!f)return null;const o=Object.assign({},g);if(f)o.f=f;return o}
function apply(r){if(!r||r.x||!r.d)return;const d=r.d,g=get();if((+d.u||0)<=(+g.u||0))return;const o=Object.assign({},d);delete o.f;try{localStorage.setItem(LS,JSON.stringify(o));if(d.f)localStorage.setItem(LF,d.f);else localStorage.removeItem(LF)}catch(e){}paint();const p=$('#nvpg');if(p&&!p.hidden&&p.dataset.k==='prof'&&!$('#meov'))try{window.oxNav2.go('prof')}catch(e){}}
/*VK3>*/
async function vidOut(b,n){try{const fl=new File([b],n,{type:b.type});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share(tpU()?{files:[fl],text:tpU()}:{files:[fl]});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(T('Video saved'))}
async function aacLoad(k){if(!k||k==='no')return null;try{const r=await fetch('media/vk/mu-'+k+'.aac');if(!r.ok)return null;const b=new Uint8Array(await r.arrayBuffer()),F=[];let i=0,asc=null,sr=44100,ch=2;
 const SR=[96000,88200,64000,48000,44100,32000,24000,22050,16000,12000,11025,8000,7350];
 while(i+7<=b.length){if(b[i]!==0xFF||(b[i+1]&0xF0)!==0xF0)break;const pa=b[i+1]&1,len=((b[i+3]&3)<<11)|(b[i+4]<<3)|(b[i+5]>>5),hl=pa?7:9;if(len<hl||i+len>b.length)break;
  if(!asc){const ot=((b[i+2]>>6)&3)+1,sf=(b[i+2]>>2)&15;ch=((b[i+2]&1)<<2)|(b[i+3]>>6);sr=SR[sf]||44100;asc=new Uint8Array([(ot<<3)|(sf>>1),((sf&1)<<7)|(ch<<3)])}F.push(b.slice(i+hl,i+len));i+=len}
 return F.length&&asc?{F,asc,sr,ch}:null}catch(e){return null}}
async function vidEnc(base,an,dk,D,pr,mu){const AU=await aacLoad(mu);if(!window.VideoEncoder||!window.VideoFrame)return null;const W=base.width&~1,H=base.height&~1,FPS=30;let cfg=null;
 for(const cd of ['avc1.640028','avc1.4d0028','avc1.42e028','avc1.640033']){const q={codec:cd,width:W,height:H,bitrate:8e6,framerate:FPS,avc:{format:'avc'}};try{const r=await VideoEncoder.isConfigSupported(q);if(r&&r.supported){cfg=q;break}}catch(e){}}if(!cfg)return null;
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),S=[];let desc=null,err=null;
 const enc=new VideoEncoder({output:(ch,m)=>{const d=m&&m.decoderConfig&&m.decoderConfig.description;if(d&&!desc)desc=d instanceof ArrayBuffer?new Uint8Array(d.slice(0)):new Uint8Array(d.buffer,d.byteOffset,d.byteLength).slice();const b=new Uint8Array(ch.byteLength);ch.copyTo(b);S.push({b,k:ch.type==='key',t:ch.timestamp})},error:e=>{err=e}});
 enc.configure(cfg);const N=Math.round(D/1000*FPS);
 for(let i=0;i<N&&!err;i++){animFrame(x,base,an,i/FPS,dk,W/base.width);const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});enc.encode(f,{keyFrame:i%60===0});f.close();
  while(enc.encodeQueueSize>4&&!err)await new Promise(r=>setTimeout(r,4));if(i%8===0){pr&&pr(i/N);await new Promise(r=>setTimeout(r,0))}}
 await enc.flush();try{enc.close()}catch(e){}if(err||!desc||!S.length||!S[0].k)return null;pr&&pr(1);return new Blob([mp4Mux(S,desc,W,H,FPS,AU)],{type:'video/mp4'})}
function mp4Mux(S,desc,W,H,FPS,AU){const TS=90000,dl=TS/FPS,N=S.length,enc=new TextEncoder();
 const cat=a=>{let n=0;a.forEach(q=>n+=q.length);const o=new Uint8Array(n);let k=0;a.forEach(q=>{o.set(q,k);k+=q.length});return o};
 const u32=v=>{const b=new Uint8Array(4);new DataView(b.buffer).setUint32(0,v>>>0);return b},u16=v=>new Uint8Array([(v>>8)&255,v&255]),u8=v=>new Uint8Array([v&255]),z=n=>new Uint8Array(n),i32=v=>{const b=new Uint8Array(4);new DataView(b.buffer).setInt32(0,v);return b};
 const box=(t,...p)=>{const d=cat(p);return cat([u32(d.length+8),enc.encode(t),d])},fb=(t,v,f,...p)=>box(t,u8(v),u8(f>>16),u16(f&65535),...p);
 const MX=[0x10000,0,0,0,0x10000,0,0,0,0x40000000].map(u32);
 const pts=S.map((q,i)=>Math.round((q.t==null?i*1e6/FPS:q.t)*TS/1e6)),dts=S.map((q,i)=>i*dl);let off=pts.map((p,i)=>p-dts[i]),sh=Math.max(0,-Math.min(...off));off=off.map(o=>o+sh);const reo=off.some(o=>o!==off[0]);
 const durM=N*dl,durV=Math.round(durM*1000/TS),sizes=S.map(q=>q.b.length),vLen=sizes.reduce((a,b)=>a+b,0);
 const AF=AU?AU.F.slice(0,Math.ceil(N/FPS*AU.sr/1024)):[],aSz=AF.map(f=>f.length),aLen=aSz.reduce((a,b)=>a+b,0),mdatLen=vLen+aLen,aDur=AF.length*1024,aDurV=AU?Math.round(aDur*1000/AU.sr):0;
 const dsc=(tg,...p)=>{const d=cat(p);return cat([u8(tg),u8(d.length),d])};
 const atrak=co2=>!AU?new Uint8Array(0):box('trak',fb('tkhd',0,3,u32(0),u32(0),u32(2),u32(0),u32(aDurV),z(8),u16(0),u16(1),u16(0x100),u16(0),...MX,u32(0),u32(0)),
  box('mdia',fb('mdhd',0,0,u32(0),u32(0),u32(AU.sr),u32(aDur),u16(0x55c4),u16(0)),fb('hdlr',0,0,u32(0),enc.encode('soun'),z(12),enc.encode('Oxivo\0')),
   box('minf',fb('smhd',0,0,u16(0),u16(0)),box('dinf',fb('dref',0,0,u32(1),fb('url ',0,1))),
    box('stbl',fb('stsd',0,0,u32(1),box('mp4a',z(6),u16(1),z(8),u16(AU.ch),u16(16),u16(0),u16(0),u32(AU.sr*65536),
      fb('esds',0,0,dsc(3,u16(2),u8(0),dsc(4,u8(0x40),u8(0x15),u8(0),u16(0),u32(128000),u32(128000),dsc(5,AU.asc)),dsc(6,u8(2)))))),
     fb('stts',0,0,u32(1),u32(AF.length),u32(1024)),fb('stsc',0,0,u32(1),u32(1),u32(AF.length),u32(1)),fb('stsz',0,0,u32(0),u32(AF.length),...aSz.map(u32)),fb('stco',0,0,u32(1),u32(co2))))));
 const ftyp=box('ftyp',enc.encode('isom'),u32(512),enc.encode('isomiso2avc1mp41'));
 const moov=co=>box('moov',fb('mvhd',0,0,u32(0),u32(0),u32(1000),u32(durV),u32(0x10000),u16(0x100),z(10),...MX,z(24),u32(AU?3:2)),
  box('trak',fb('tkhd',0,3,u32(0),u32(0),u32(1),u32(0),u32(durV),z(8),u16(0),u16(0),u16(0),u16(0),...MX,u32(W*65536),u32(H*65536)),
   ...(sh?[box('edts',fb('elst',0,0,u32(1),u32(durV),u32(sh),u32(0x10000)))]:[]),
   box('mdia',fb('mdhd',0,0,u32(0),u32(0),u32(TS),u32(durM),u16(0x55c4),u16(0)),fb('hdlr',0,0,u32(0),enc.encode('vide'),z(12),enc.encode('Oxivo\0')),
    box('minf',fb('vmhd',0,1,z(8)),box('dinf',fb('dref',0,0,u32(1),fb('url ',0,1))),
     box('stbl',fb('stsd',0,0,u32(1),box('avc1',z(6),u16(1),z(16),u16(W),u16(H),u32(0x480000),u32(0x480000),u32(0),u16(1),z(32),u16(24),u16(65535),box('avcC',desc))),
      fb('stts',0,0,u32(1),u32(N),u32(dl)),...(reo||sh?[fb('ctts',0,0,u32(N),...off.flatMap(o=>[u32(1),i32(o)]))]:[]),
      fb('stss',0,0,u32(S.filter(q=>q.k).length),...S.map((q,i)=>q.k?u32(i+1):null).filter(Boolean)),
      fb('stsc',0,0,u32(1),u32(1),u32(N),u32(1)),fb('stsz',0,0,u32(0),u32(N),...sizes.map(u32)),fb('stco',0,0,u32(1),u32(co)))))),atrak(co+vLen));
 const m0=moov(0),co=ftyp.length+m0.length+8;return cat([ftyp,moov(co),u32(mdatLen+8),enc.encode('mdat'),...S.map(q=>q.b),...AF])}
function jsp(){if(window.jspdf)return Promise.resolve(window.jspdf.jsPDF);if(typeof needPDF==='function')return needPDF();return new Promise((ok,no)=>{const s=document.createElement('script');s.src='media/jspdf.umd.min.js';s.onload=()=>window.jspdf?ok(window.jspdf.jsPDF):no();s.onerror=no;document.head.appendChild(s)})}
function bleed(c,b){const W=c.width,H=c.height,o=document.createElement('canvas');o.width=W+2*b;o.height=H+2*b;const x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,b,b);
 x.drawImage(c,0,0,W,1,b,0,W,b);x.drawImage(c,0,H-1,W,1,b,H+b,W,b);x.drawImage(c,0,0,1,H,0,b,b,H);x.drawImage(c,W-1,0,1,H,W+b,b,b,H);
 x.drawImage(c,0,0,1,1,0,0,b,b);x.drawImage(c,W-1,0,1,1,W+b,0,b,b);x.drawImage(c,0,H-1,1,1,0,H+b,b,b);x.drawImage(c,W-1,H-1,1,1,W+b,H+b,b,b);return o}
async function prnPro(){const btn=$('#mecv [data-meprnpro]');if(btn)btn.disabled=true;try{const J=await jsp(),ho=vkS().o==='h',fw=ho?55:85,fh=ho?85:55,w=fw+6,h=fh+6;
 const fr=await cardCanvas('front',{sc:2}),bk=await cardCanvas('back',{sc:2}),b=Math.round(3*fr.width/fw);
 const d=new J({unit:'mm',format:[w,h],orientation:ho?'portrait':'landscape',compress:true});d.setProperties({title:T('Business card')+' – '+fw+' × '+fh+' mm + 3 mm',creator:'oxivo.app'});
 d.addImage(bleed(fr,b).toDataURL('image/jpeg',.95),'JPEG',0,0,w,h);d.addPage([w,h],ho?'portrait':'landscape');d.addImage(bleed(bk,b).toDataURL('image/jpeg',.95),'JPEG',0,0,w,h);
 const bl=d.output('blob'),n=T('Business-card-print-shop')+'.pdf';window.__vkPro={w,h,n:d.getNumberOfPages(),b};
 try{const fl=new File([bl],n,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share({files:[fl],title:n});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(T('PDF for print shop saved'))}
 catch(e){toast(T('PDF is not possible right now – please try again.'))}finally{if(btn)btn.disabled=false}}
function erNum(t){const m=String(t==null?'':t).split(' · ')[0].replace(/[’'\s]/g,'').replace(',','.').match(/-?\d+(\.\d+)?/);return m?parseFloat(m[0]):NaN}
function erUnit(t){return String(t==null?'':t).split(' · ')[0].replace(/^[-−]?[\d’'.,\s]+/,'').trim()}
function erFmt(v){const r=Math.abs(v)>=100?Math.round(v):Math.round(v*10)/10;return String(r)}
function erList(p){const k=String(p||'').trim().toLowerCase();let L=[];try{L=(typeof msAll==='function'?msAll():[]).filter(m=>m&&m.snap&&m.d&&String(m.p||'').trim().toLowerCase()===k)}catch(e){}const G={};
 L.forEach(m=>{const tt=String(m.snap.title||'').trim();if(tt&&isFinite(erNum(m.snap.big)))(G[tt]=G[tt]||[]).push(m)});
 return Object.keys(G).map(tt=>{const A=G[tt].sort((a,b)=>(a.d||'').localeCompare(b.d||'')||(a.c||0)-(b.c||0)),f=A[0],l=A[A.length-1],a=erNum(f.snap.big),b=erNum(l.snap.big),dd=Math.max(0,Math.round((Date.parse(l.d)-Date.parse(f.d))/864e5));
  return {t:tt,a,b,u:erUnit(l.snap.big),pc:a>0?Math.round((b-a)/a*100):0,dd,n:A.length}}).filter(o=>o.n>=2&&o.b>o.a&&o.pc>=1).sort((a,b)=>b.pc-a.pc)}
function erWann(dd){return dd>=21?T('in {n} weeks',{n:Math.round(dd/7)}):dd>=2?T('in {n} days',{n:dd}):''}
async function erCanvas(o){const D=cardData(),W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),dk=true,FF=getComputedStyle(document.body).fontFamily||'sans-serif',fnt=(w,s)=>{x.font=w+' '+s+'px '+FF};
 oxBg(x,W,H,vDk(D.V)?Object.assign({},D.V,{la:D.V.la==='f'?'s':D.V.la}):{d:'ox',pt:D.V.pt,la:'s'},D.r==='pro');x.textAlign='center';x.textBaseline='alphabetic';let y=200;const lg=await topLogo(dk);if(lg){const h=96,w=Math.min(460,lg.width*h/lg.height);x.drawImage(lg,(W-w)/2,y,w,w*lg.height/lg.width);y+=h+90}else{oxEkg(x,W*.22,W*.78,y+40,34,dk,4);y+=150}
 oxCaps(x,T('Progress in training'),W/2,y,30,FF,'rgba(255, 255, 255,.7)','center');y+=40;
 let s=300;do{fnt('800',s);s-=10}while(x.measureText('+'+o.pc+' %').width>W-160&&s>120);x.fillStyle=oxMetal(x,W/2-300,y,W/2+300,y+260,acK(D));x.fillText('+'+o.pc+' %',W/2,y+s+10);y+=s+90;
 fnt('700',58);x.fillStyle='#ffffff';let t=o.t;while(x.measureText(t).width>W-160&&t.length>4)t=t.slice(0,-2);if(t!==o.t)t=t.trim()+'…';x.fillText(t,W/2,y);y+=84;
 fnt('500',46);x.fillStyle='rgba(255, 255, 255,.78)';x.fillText(erFmt(o.a)+'  →  '+erFmt(o.b)+(o.u?' '+o.u:''),W/2,y);y+=66;const wn=erWann(o.dd);if(wn){fnt('400',40);x.fillStyle='rgba(255, 255, 255,.6)';x.fillText(wn,W/2,y);y+=60}
 oxEkgP(x,ekgLine(60,W-60,y+90,70,2),dk,4,.3);y+=250;
 const av=180;await oxAvatar(x,D,W/2,y+av/2,av,dk,FF);y+=av+84;fnt('700',56);x.fillStyle='#ffffff';x.fillText(D.n||'',W/2,y);y+=50;if(D.fn){oxCaps(x,D.fn,W/2,y,26,FF,'rgba(255, 255, 255,.66)','center');y+=60}
 const cta=tpU()?T('Book a test with me'):(D.V.h||'');if(cta){fnt('600',40);const tw=x.measureText(cta).width+90,bx=(W-tw)/2,by=y+10;x.fillStyle='#b3243f';x.beginPath();x.roundRect?x.roundRect(bx,by,tw,88,44):x.rect(bx,by,tw,88);x.fill();x.fillStyle='#fff';x.fillText(cta,W/2,by+58)}
 fnt('400',26);x.fillStyle='rgba(255, 255, 255,.45)';x.fillText(T('Result shared anonymously, with consent'),W/2,H-210);oxFoot(x,W,H-118,dk,FF,42);x.textAlign='left';return c}
function erBody(){const K=kdList(),P=K.filter(k=>k.cons),sel=P.find(k=>k.id===VK.ek)||null,L=sel?erList(sel.n):[],cur=L.find(o=>o.t===VK.et)||L[0]||null;VK.erc=cur;
 let h='<div class="vker"><button type="button" class="mechip" data-erback>‹ '+T('Business card')+'</button><h4>'+T('Share a success')+'</h4><p class="menote">'+T('Shows a person’s progress as an Insta story – without a name. Only people who have given consent.')+'</p>';
 h+='<label class="mesel">'+T('Person')+'<select data-erkd><option value="">'+T('Choose person')+'</option>'+K.map(k=>'<option value="'+esc(k.id)+'"'+(k.id===VK.ek?' selected':'')+(k.cons?'':' disabled')+'>'+esc(k.n)+(k.cons?'':' – '+T('without consent'))+'</option>').join('')+'</select></label>';
 if(sel&&!L.length)h+='<p class="menote">'+T('No improvement to share yet: at least two measurements of the same test are needed.')+'</p>';
 if(L.length)h+='<label class="mesel">'+T('Test')+'<select data-ert>'+L.map(o=>'<option value="'+esc(o.t)+'"'+(cur&&o.t===cur.t?' selected':'')+'>'+esc(o.t)+' · +'+o.pc+' %</option>').join('')+'</select></label>';
 h+='<div class="vpw"><img class="erprev" alt="'+esc(T('Share a success'))+'"'+(cur?'':' hidden')+'></div>';
 h+='<div class="mebtns"><button type="button" class="main" data-ershare'+(cur?'':' disabled')+'>'+sv(I.share)+T('Share story')+'</button></div></div>';return h}
let ERT=0;async function erUpd(){const t=++ERT,im=$('#mecv .erprev');if(!im||!VK.erc)return;const c=await erCanvas(VK.erc);if(t!==ERT||!im.isConnected)return;im.src=c.toDataURL('image/png');im.style.aspectRatio='1080/1920';im.hidden=false}
function erOpen(){VK.er=1;const o=$('#mecv .mevkb');if(o){o.innerHTML=erBody();paint();erUpd()}}
async function erShare(){if(!VK.erc)return;const c=await erCanvas(VK.erc);const b=await new Promise(r=>c.toBlob(r,'image/png'));if(!b)return;const n='oxivo-erfolg.png';
 try{const fl=new File([b],n,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share(tpU()?{files:[fl],text:tpU()}:{files:[fl]});return}}catch(e){if(e&&e.name==='AbortError')return}
 const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(T('Image saved'))}
document.addEventListener('change',e=>{const k=e.target.closest&&e.target.closest('#mecv [data-erkd]');if(k){VK.ek=k.value;VK.et='';erOpen();return}const tt=e.target.closest&&e.target.closest('#mecv [data-ert]');if(tt){VK.et=tt.value;erOpen()}},true);
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;if(t.closest('#mecv [data-meer]')){e.stopPropagation();erOpen();return}if(t.closest('#mecv [data-erback]')){e.stopPropagation();VK.er=0;vkRender();return}if(t.closest('#mecv [data-ershare]')){e.stopPropagation();erShare();return}if(t.closest('#mecv [data-meprnpro]')){e.stopPropagation();prnPro();return}},true);
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.matches&&d.matches('#mecv details[data-vkacc]')){VK.acc=VK.acc||{};VK.acc[d.dataset.vkacc]=d.open}},true);
/*<VK3*/
/*VK7>*/
const cds=()=>{const g=get();return Array.isArray(g.vks)?g.vks:[]},multi=()=>cds().length>1,CDMAX=4;
const vfn=()=>vkS().fn2||val('fn'),vst=()=>vkS().st2||val('st');
function cdPark(g){if(Array.isArray(g.vks)&&g.vks[g.vki|0])g.vks[g.vki|0].v=g.vk||{};return g}
function cdAdd(n,v,x){const g=get();if(!Array.isArray(g.vks)||!g.vks.length){g.vks=[{n:T('Card {n}',{n:1}),v:g.vk||{}}];g.vki=0}if(g.vks.length>=CDMAX){toast(T('You can have up to {n} cards – delete one first.',{n:CDMAX}));return false}cdPark(g);const c=Object.assign({n:n||T('Card {n}',{n:g.vks.length+1}),v:v||JSON.parse(JSON.stringify(g.vk||{}))},x||{});g.vks.push(c);g.vki=g.vks.length-1;g.vk=c.v;put(g);return true}
function cdGo(i){const g=get();if(!g.vks||!g.vks[i]||i===(g.vki|0))return;cdPark(g);g.vki=i;g.vk=g.vks[i].v||{};put(g);vkRender()}
function cdDel(){const g=get(),i=g.vki|0;if(!multi())return;const go=()=>{const h=get();h.vks.splice(i,1);h.vki=0;h.vk=h.vks[0].v||{};put(h);vkRender();toast(T('Card deleted'))};if(window.oxConfirm)window.oxConfirm(T('Delete card “{n}”?',{n:g.vks[i].n||''}),{ok:T('Delete'),no:T('Cancel'),title:T('Delete card')}).then(r=>{if(r)go()});else go()}
function cdRow(){const L=cds(),i=get().vki|0;return '<div class="vkcds" role="group" aria-label="'+esc(T('My cards'))+'">'+(L.length>1?L.map((c,k)=>'<button type="button" class="vkcd" data-vkcd="'+k+'" aria-pressed="'+(k===i)+'"><i style="background:'+esc(vBg(k===i?vkS():Object.assign({d:'ox'},c.v)))+'"></i><span>'+esc(c.n||'')+'</span></button>').join(''):'')+(L.length<CDMAX?'<button type="button" class="vkcd add" data-vkcdn aria-label="'+esc(T('Add card'))+'">'+sv('<path d="M12 5v14M5 12h14"/>')+'</button>':'')+'</div>'}
function lgSmall(c){let k=Math.min(1,360/Math.max(c.width,c.height)),u='';for(let q=0;q<5;q++){const d=document.createElement('canvas');d.width=Math.max(1,Math.round(c.width*k));d.height=Math.max(1,Math.round(c.height*k));d.getContext('2d').drawImage(c,0,0,d.width,d.height);u=d.toDataURL('image/png');if(u.length<70000)break;k*=.75}return u}
const OFR=[['aus',T('Endurance testing'),'M3 12h4l2-5 3.5 10 2.5-6 1.5 1H21'],['kraft',T('Strength testing'),'M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11'],['ls',T('Lifestyle coaching'),'M12 21c-4.5-2.6-8-6-8-10a4 4 0 0 1 8-1.5A4 4 0 0 1 20 11c0 4-3.5 7.4-8 10z'],['check',T('Fitness check'),'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9'],['pt',T('Personal training'),'M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6 21v-2a6 6 0 0 1 12 0v2']];
function offs(){const V=vkS();const L=Array.isArray(V.of)?V.of:(get().tpk||['aus','kraft','ls']);return OFR.filter(o=>L.includes(o[0])).slice(0,3)}
function oxOffers(x,W,y0,y1,dk,FF){const L=offs(),av=y1-y0;if(!L.length||av<40)return;const ink=dk?'#ffffff':'#1c1d21';x.save();x.textAlign='center';x.textBaseline='alphabetic';
 if(av<172){x.fillStyle=ink;x.globalAlpha=.85;let z=32;do{x.font='600 '+z+'px '+FF;z-=2}while(z>20&&x.measureText(L.map(o=>o[1]).join('  ·  ')).width>W-140);x.fillText(L.map(o=>o[1]).join('  ·  '),W/2,y0+av/2+10);x.restore();return}
 const n=L.length,g=22,w=Math.min(300,(W-140-g*(n-1))/n),h=Math.min(196,av-8),X0=(W-(w*n+g*(n-1)))/2,Y=y0+(av-h)/2;
 L.forEach((o,i)=>{const X=X0+i*(w+g);x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,28):x.rect(X,Y,w,h);x.fillStyle=dk?'rgba(255, 255, 255,.1)':'rgba(255, 255, 255,.75)';x.fill();x.lineWidth=2;x.strokeStyle=dk?'rgba(255, 255, 255,.28)':'rgba(44, 46, 51,.18)';x.stroke();
  x.save();x.translate(X+w/2-30,Y+h*.13);x.scale(2.5,2.5);x.lineWidth=1.8;x.lineCap='round';x.lineJoin='round';x.strokeStyle=ink;try{x.stroke(new Path2D(o[2]))}catch(e){}x.restore();
  x.fillStyle=ink;x.font='600 29px '+FF;const ws=o[1].split(/[\s-]+/),one=x.measureText(o[1]).width<=w-30,ln=one||ws.length<2?[o[1]]:[o[1].slice(0,o[1].indexOf(ws[ws.length-1])).trim(),ws[ws.length-1]];let z=29;while(z>18&&Math.max(...ln.map(q=>x.measureText(q).width))>w-24){z--;x.font='600 '+z+'px '+FF}
  const ty=Y+h*.13+60+(h*.87-60)/2+10-(ln.length-1)*17;ln.forEach((q,j)=>x.fillText(q,X+w/2,ty+j*35))});x.restore()}
function look(){const V=vkS(),A=acC(acKey(V,role()==='pro'),V);return {bg:vBg(V),a:[A[0],A[1],A[2]],p:A[3]}}
function lookOn(){return get().tplk!==0}
function lookPush(){try{if(trainer(role())&&!H0()&&window.oxTp&&window.oxTp.look&&tpU())window.oxTp.look(lookOn()?look():null)}catch(e){}}
const H0=()=>document.documentElement.classList.contains('asview');
const TPLK=['d','cb','ac','ca','pt','la','ft','e','o','an','in','sp','mu','ql','ox'];
async function tmLoad(){if(VK.tm!==undefined||!trainer(role()))return;VK.tm=null;try{if(typeof tmCall!=='function'||typeof tmOK!=='function'||!tmOK())return;const L=await tmCall('team_tpl_get');VK.tm=Array.isArray(L)?L:null}catch(e){VK.tm=null}if(VK.tm&&VK.tm.length&&$('#mecv .mevkb')&&!VK.er)vkRender()}
function tplClean(t){if(!t||typeof t!=='object')return null;const v={},r=t.v&&typeof t.v==='object'?t.v:{};TPLK.forEach(k=>{const q=r[k];if(typeof q==='number')v[k]=q?1:0;else if(typeof q==='string'&&/^[\w#]{1,12}$/.test(q))v[k]=q});if(v.d&&v.d!=='eigen'&&!COL[v.d])delete v.d;['cb','ca'].forEach(k=>{if(v[k]&&!/^#[0-9a-f]{6}$/i.test(v[k]))delete v[k]});
 const lg=String(t.logo||'');return {v,logo:/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(lg)&&lg.length<90000?lg:'',ox:t.lg==='ox',st:String(t.st||'').slice(0,80),u:+t.u||0}}
async function tplSave(id){const T0=(VK.tm||[]).find(q=>q.id===id);if(!T0||H0())return;const V=vkS(),m=lgMode(),v={};TPLK.forEach(k=>{if(V[k]!=null)v[k]=V[k]});let lg='';if(m==='eigen'){const im=await ldImg(logo());if(im){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);lg=lgSmall(c)}}
 const t={v,logo:lg,lg:m==='ox'?'ox':'',st:vst()||T0.name,u:Date.now()};try{const r=await tmCall('team_tpl_set',{id,tpl:t});if(r&&r.ok){T0.tpl=t;vkRender();toast(T('Template for “{n}” saved',{n:T0.name}))}else toast(T('That didn’t work – please try again.'))}catch(e){toast(T('No connection.'))}}
async function tplDel(id){const T0=(VK.tm||[]).find(q=>q.id===id);if(!T0||H0())return;try{const r=await tmCall('team_tpl_set',{id,tpl:null});if(r&&r.ok){T0.tpl=null;vkRender();toast(T('Template removed'))}}catch(e){toast(T('No connection.'))}}
function tplUse(id){const T0=(VK.tm||[]).find(q=>q.id===id),t=T0&&tplClean(T0.tpl);if(!t)return;const g=cdPark(get()),L=g.vks||[],k=L.findIndex(c=>c.t===id),cu=g.vk||{},b={m:cu.m==='a'?'a':'k'};['tel','mail','loc','web','ig','tt','ph','h','of','fn2'].forEach(q=>{if(cu[q]!=null)b[q]=cu[q]});
 const v=Object.assign(k>=0?JSON.parse(JSON.stringify(L[k].v||{})):b,t.v,{st2:t.st});if(t.logo){v.lgd=t.logo;v.lg='eigen'}else{delete v.lgd;v.lg=t.ox?'ox':'no'}
 if(k>=0){L[k].v=v;L[k].tu=t.u;g.vks=L;g.vki=k;g.vk=v;put(g)}else if(!cdAdd(String(T0.name||'').slice(0,24),v,{t:id,tu:t.u}))return;vkRender();toast(T('Studio card is ready'))}
function tmBox(){const L=(VK.tm||[]).filter(q=>q.owner||q.tpl);if(!L.length)return '';const C=cds();return L.map(q=>{const t=tplClean(q.tpl),c=C.find(z=>z.t===q.id),nw=t&&c&&t.u>(c.tu||0);
 return '<div class="vktm"><b>'+esc(q.name)+'</b><small>'+(q.owner?(t?T('Everyone in the team can use this template. Name and contact stay personal.'):T('Save this design as a template. Everyone in the team can then use the same card with their own name.')):c&&!nw?T('You are using your studio’s template.'):nw?T('Your studio has changed the template.'):T('Your studio’s logo, colours and style – with your name.'))+'</small><div class="vktmb">'+(q.owner?'<button type="button" class="mechip" data-vktms="'+esc(q.id)+'">'+(t?T('Replace template with this design'):T('Save as team template'))+'</button>'+(t?'<button type="button" class="mechip" data-vktmd="'+esc(q.id)+'">'+T('Remove')+'</button>':''):'')+(t&&!q.owner&&(!c||nw)?'<button type="button" class="mechip on" data-vktmu="'+esc(q.id)+'">'+(nw?T('Use new version'):T('Use template'))+'</button>':'')+'</div></div>'}).join('')}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#mecv'))return;let b;
 if(b=t.closest('[data-vkcd]')){cdGo(+b.dataset.vkcd);return}if(t.closest('[data-vkcdn]')){if(cdAdd()){vkRender();const w=$('#mecv .vkcds');if(w)w.scrollIntoView({block:'center'});const i=$('#mecv [data-vkcdt]');if(i&&matchMedia('(min-width:900px)').matches)i.select()}return}if(t.closest('[data-vkcdx]')){cdDel();return}
 if(b=t.closest('[data-vkof]')){const L=offs().map(o=>o[0]),k=b.dataset.vkof,i=L.indexOf(k);if(i>=0)L.splice(i,1);else{if(L.length>=3){toast(T('Up to 3 services – deselect one first.'));return}L.push(k)}vkPut('of',L);VK.st=1;vkRender();clearTimeout(VK.oft);VK.oft=setTimeout(()=>{VK.st=0;prevUpd()},3500);return}
 if(b=t.closest('[data-vktms]')){b.disabled=true;tplSave(b.dataset.vktms);return}if(b=t.closest('[data-vktmd]')){tplDel(b.dataset.vktmd);return}if(b=t.closest('[data-vktmu]')){tplUse(b.dataset.vktmu);return}});
document.addEventListener('click',e=>{const t=e.target;if(t.closest&&t.closest('#mecv [data-vksave],#mecv [data-mecx],#mecv [data-mecb]'))lookPush()},true);
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('#mecv [data-vkcdt],#mecv [data-vkst2]');if(!i)return;if(i.matches('[data-vkst2]')){vkPut('st2',i.value.trim());prevSoon();return}const g=get();if(g.vks&&g.vks[g.vki|0]){g.vks[g.vki|0].n=i.value.trim();put(g);const s=$('#mecv .vkcd[aria-pressed=true] span');if(s)s.textContent=i.value.trim()}});
document.addEventListener('change',e=>{const i=e.target.closest&&e.target.closest('#mecv [data-vktl]');if(!i)return;const g=get();if(i.checked)delete g.tplk;else g.tplk=0;put(g)});
/*<VK7*/
window.oxMe={look:()=>lookOn()?look():null,col:{lum,mixC,isDk},vkN:()=>colN(vkS()),vkCol:()=>Object.keys(COL).map(k=>{const b=lum(COL[k][0]),i=lum(isDk(COL[k][0])?'#ffffff':'#1c1d21');return [k,(Math.max(b,i)+.05)/(Math.min(b,i)+.05)]}),ini:()=>ini(name()),name,saveVid,cardCust:()=>{const m=vkS().m;if(m!=='c')vkPut('pm',m);vkPut('m','c');VK.kc=1;vkOpen()},erOpen:()=>{vkOpen();erOpen()},prnPro,animFrame,mp4Mux,erList,cardKontakt:()=>{vkPut('m','k');vkOpen()},storyCanvas,cardCanvas,saveImg,prn,vkPick,custMsg,curVk,open:meOpen,card:vkOpen,paint,vcard,local,apply,pull:stPull,push:stPush,lead};
})();/*<MEPROFJS*/
;/*PROF2JS>*/(()=>{
const $=s=>document.querySelector(s),H=document.documentElement;
const T=window.F?((t,o)=>window.F(t,o)):((t,o)=>o?t.replace(/\{(\w+)\}/g,(m,k)=>o[k]):t);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sv=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const I={cal2:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',quote:'<path d="M10 7H6a2 2 0 0 0-2 2v3h5v5H4M20 7h-4a2 2 0 0 0-2 2v3h5v5h-5"/>',img:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',reply:'<path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6"/>',team:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5M16 5.4a3 3 0 0 1 0 5.6M18 14.4c1.6.7 2.6 2.1 3 4.6"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chev:'<path d="M9 6l6 6-6 6"/>',inbox:'<path d="M4 13l2.5-7h11L20 13v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M6 16c.8-1.6 2-2.2 3-2.2s2.2.6 3 2.2M15 10h3M15 13h3"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',share:'<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6h14v-6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',tel:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',wa:'<path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/><path d="M9 9.5c.4 2 2.5 4.1 4.5 4.5l1-1.2 1.8.8c-.3 1.3-1.3 1.8-2.3 1.6-3-.6-5.3-2.9-5.9-5.9-.2-1 .3-2 1.6-2.3l.8 1.8z"/>',ig:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',tt:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.6 2.6 2.4 4.3 5 4.6"/>',check:'<path d="M5 12.5l4.5 4.5L19 7"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'};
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
const TESTS=[['aus','Endurance testing'],['kraft','Strength testing'],['ls','Lifestyle coaching'],['check','Fitness check'],['pt','Personal training']];
const GIC={fit:'<path d="M13 3L4 14h7l-1 7 9-11h-7z"/>',aus:'<path d="M3 12h4l2-5 3.5 10 2.5-6 1.5 1H21"/>',kraft:'<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',gew:'<path d="M5 8h14l-1.5 12h-11z"/><path d="M9 8a3 3 0 0 1 6 0"/>',ges:'<path d="M12 21c-4.5-2.6-8-6-8-10a4 4 0 0 1 8-1.5A4 4 0 0 1 20 11c0 4-3.5 7.4-8 10z"/>',wk:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/>',neu:'<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/>',m:'<circle cx="12" cy="14" r="4"/><path d="M12 4v3M4.9 8.9l2 2M19.1 8.9l-2 2M2 18h20"/>',mi:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',a:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',we:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M14 15h3v3h-3z"/>',d:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h2"/>',n:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M10 14l3 2-3 2"/>',f:'<path d="M7 7h11l-3-3M17 17H6l3 3"/>'};
const tl=(at,v,on,lab,ic)=>'<button type="button" class="pbt" '+at+'="'+v+'" aria-pressed="'+!!on+'"><span class="pbti">'+sv(ic||'')+'</span><span class="pbtl">'+lab+'</span><span class="pbkc" aria-hidden="true">'+sv(I.check)+'</span></button>';
const GOALS=[['fit','Get fitter'],['gew','Lose weight'],['kraft','Build muscle'],['aus','Boost endurance'],['ges','Health'],['wk','Competition']];
const TIC={aus:'<path d="M3 12h4l2-5 3.5 10 2.5-6 1.5 1H21"/>',kraft:'<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',ls:'<path d="M12 21c-4.5-2.6-8-6-8-10a4 4 0 0 1 8-1.5A4 4 0 0 1 20 11c0 4-3.5 7.4-8 10z"/>',check:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',pt:'<circle cx="12" cy="7" r="3"/><path d="M6 21v-2a6 6 0 0 1 12 0v2"/>'};
const tLab=k=>{const x=TESTS.find(t=>t[0]===k);return x?T(x[1]):k};

const TP={slug:'',data:null,open:0,t:0,busy:0};
const LST='oxivo-tp';
try{const c=JSON.parse(localStorage.getItem(LST)||'null');if(c&&c.slug){TP.slug=c.slug;TP.data=c.data||null;TP.open=+c.open||0}}catch(e){}
const url=s=>'https://oxivo.app/#t='+(s||TP.slug);
async function load(force){if(!can())return TP;if(TP.busy||(!force&&Date.now()-TP.t<170000))return TP;TP.busy=1;
 try{const r=await db('tp_mine',{p:acc().c});if(r&&r.ok){const was=TP.open;if(r.none){TP.slug='';TP.data=null;TP.open=0}else{TP.slug=r.slug;TP.data=r.data||{};TP.act=r.active!==false;TP.open=+r.open||0}TP.t=Date.now();
  try{localStorage.setItem(LST,JSON.stringify({slug:TP.slug,data:TP.data,open:TP.open}))}catch(e){}
  if(TP.open>was&&was>=0&&TP.t0)toast(TP.open===1?T('New test request'):T('{n} open test requests',{n:TP.open}));TP.t0=1;badge()}}catch(e){}TP.busy=0;return TP}
function badge(){document.querySelectorAll('[data-tpn]').forEach(b=>{const n=TP.open;b.textContent=n>99?'99+':String(n);b.hidden=!n})}

function smallFoto(){const f=foto();if(!f)return Promise.resolve('');return new Promise(ok=>{const i=new Image();i.onload=()=>{try{const s=180,c=document.createElement('canvas');c.width=s;c.height=s;const x=c.getContext('2d'),m=Math.min(i.width,i.height);x.drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,s,s);ok(c.toDataURL('image/jpeg',.72))}catch(e){ok('')}};i.onerror=()=>ok('');i.src=f})}
const SBI='https://yjjuzhejwlxwkmsxrmav.supabase.co/rest/v1/rpc/tp_img';
const imgU=(sl,k,v)=>SBI+'?s='+encodeURIComponent(sl)+'&k='+k+'&v='+encodeURIComponent(v||'1')+'&apikey=sb_publishable_uE0tUDzmugHzK5p8hp9EvQ_FsPGBkyD';
function imgFit(f,w,h,fit){return new Promise(ok=>{if(!f){ok('');return}const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{try{const c=document.createElement('canvas'),x=c.getContext('2d');if(fit==='contain'){const k=Math.min(w/i.width,h/i.height,1);c.width=Math.max(1,Math.round(i.width*k));c.height=Math.max(1,Math.round(i.height*k));x.drawImage(i,0,0,c.width,c.height);let u=c.toDataURL('image/png');if(u.length>60000)u=c.toDataURL('image/webp',.85);ok(u)}else{c.width=w;c.height=h;const k=Math.max(w/i.width,h/i.height),sw=w/k,sh=h/k;x.drawImage(i,(i.width-sw)/2,(i.height-sh)/2,sw,sh,0,0,w,h);ok(c.toDataURL('image/jpeg',.72))}}catch(e){ok('')}};i.onerror=()=>ok('');i.src=r.result};r.onerror=()=>ok('');r.readAsDataURL(f)})}
const slOk=a=>(Array.isArray(a)?a:[]).filter(x=>x&&/^[0-6]$/.test(String(x.d))&&/^\d\d:\d\d$/.test(x.t||'')).slice(0,12).map(x=>({d:+x.d,t:x.t}));
const rvOk=a=>(Array.isArray(a)?a:[]).filter(x=>x&&x.ok&&String(x.t||'').trim().length>=5).slice(0,3).map(x=>({t:String(x.t).trim().slice(0,220),n:String(x.n||'').trim().slice(0,40)}));
async function pageData(){const g=Object.assign(me(),WZ.v||{});const mv=k=>(WZ.v&&WZ.v[k])||meVal(k);return {n:mv('n')||myName(),fn:mv('fn'),st:mv('st'),loc:mv('loc'),web:mv('web'),mail:g.tpm?meVal('mail'):'',tel:g.tpt?meVal('tel'):'',txt:g.tpx||'',sto:slugOf(g.sto||''),_rm:g.tprm||meVal('mail')||'',stl:g.tpstl||'',stb:g.tpstb||'',sl:slOk(g.tpsl),rv:rvOk(g.tprv),cf:g.tpcf===0?0:1,tests:g.tpk||['aus','kraft'],ig:g.ig||'',tt:g.tt||'',wa:g.wa||'',f:await smallFoto(),pro:role()==='pro'||acc().s==='coach'}}
async function publish(slug,active){const d=await pageData();try{const l=window.oxMe&&window.oxMe.look&&window.oxMe.look();if(l)d.look=l}catch(e){}const r=await db('tp_set',{p:acc().c,slug:slug,data:d,active:active!==false});if(r&&r.ok){TP.slug=r.slug;TP.data=d;TP.t=0;load(true)}return r}
async function setLook(l){if(!can()||!TP.slug||TP.act===false||!TP.data||!Object.keys(TP.data).length)return false;const a=JSON.stringify(TP.data.look||null);if(a===JSON.stringify(l||null))return false;const d=Object.assign({},TP.data);if(l)d.look=l;else delete d.look;try{const r=await db('tp_set',{p:acc().c,slug:TP.slug,data:d,active:true});if(r&&r.ok){TP.data=d;TP.t=0;load(true);toast(T('Your trainer page now has your card’s colours'));return true}}catch(e){}return false}

function pubLook(o,l){const ok=c=>/^#[0-9a-f]{6}$/i.test(String(c||'')),C=window.oxMe&&window.oxMe.col;const on=!!(l&&C&&ok(l.bg)&&ok(l.p)&&Array.isArray(l.a)&&l.a.length===3&&l.a.every(ok));o.classList.toggle('lk',on);if(!on){o.classList.remove('lkl');return}const dk=C.isDk(l.bg);o.classList.toggle('lkl',!dk);let p=l.p;for(let i=0;i<12&&1.05/(C.lum(p)+.05)<4.8;i++)p=C.mixC(p,'#000000',.1);
 const S=(k,v)=>o.style.setProperty(k,v);S('--hb',l.bg);S('--hb2',C.mixC(l.bg,dk?'#ffffff':'#000000',dk?.1:.05));S('--h1',l.a[0]);S('--h2',l.a[1]);S('--h3',l.a[2]);S('--pa',p);S('--pa2',C.mixC(p,'#ffffff',.16));S('--k1',C.mixC(p,'#ffffff',.91));S('--k2',C.mixC(p,'#ffffff',.76));S('--kb',C.mixC(p,'#ffffff',.45));S('--ki',p)}
window.oxTp={look:setLook,stats:()=>can()?db('tp_stats',{p:acc().c}):Promise.resolve(null),sig:sigOpen,url:q=>TP.slug?url()+(/^(k|a|ig|l|m|st)$/.test(q||'')?'&s='+q:''):'',slug:()=>TP.slug,open:()=>TP.open,load,setup:wizOpen,inbox:inOpen,can,publish};

let WZ={s:1,slug:'',err:'',v:{}};
function wizOpen(){if(!can()){if(tr()){toast(T('Trainer page and requests come with Oxivo Pro.'));try{const b=document.querySelector('[data-meabo]');if(b)b.click();else if(typeof aboOpen==='function')aboOpen()}catch(e){}}return}
 WZ={s:TP.slug?3:1,slug:TP.slug||slugOf(myName())||'',err:'',v:{}};let o=$('#tpwz');if(o)o.remove();o=document.createElement('div');o.id='tpwz';o.className='tpov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('My trainer page'));document.body.appendChild(o);wizR();H.classList.add('tpon')}
function steps(){return '<ol class="tpst">'+[T('You'),T('Offer'),T('Online')].map((t,i)=>'<li class="'+(WZ.s>i+1?'done':WZ.s===i+1?'on':'')+'"><i>'+(WZ.s>i+1?sv(I.check):i+1)+'</i><span>'+t+'</span></li>').join('')+'</ol>'}
function fld(k,l,v,ph,ty,w){return '<label'+(w?' class="w"':'')+'><span>'+l+'</span><input data-tpf="'+k+'" type="'+(ty||'text')+'" value="'+esc(v)+'" placeholder="'+esc(ph||'')+'" autocomplete="off"></label>'}
function wizR(){const o=$('#tpwz');if(!o)return;const g=me();let b='';
 if(WZ.s===1)b='<h2>'+T('Who are you?')+'</h2><p class="tpl">'+T('This is how new clients see you.')+'</p><div class="tpme"><button type="button" class="tpav" data-tppic>'+(foto()?'<img alt="" src="'+foto()+'">':esc(ini(myName())))+'<span>'+T('Photo')+'</span></button><div class="tpg">'+fld('n',T('Name'),myName(),T('First and last name'),'',1)+fld('fn',T('Feature'),meVal('fn'),T('z. B. Personal Trainer'),'',1)+fld('st',T('Studio or business'),meVal('st'),T('e.g. fitness studio'))+fld('loc',T('Place'),meVal('loc'),T('z. B. Basel'))+'</div></div>';
 else if(WZ.s===2){const k=g.tpk||['aus','kraft'];b='<h2>'+T('What do you offer?')+'</h2><p class="tpl">'+T('Clients choose from these when they send a request.')+'</p><div class="tpchips">'+TESTS.map(t=>'<button type="button" class="tpchip" data-tpk="'+t[0]+'" aria-pressed="'+(k.includes(t[0])?'true':'false')+'"><span class="tpci">'+sv(TIC[t[0]]||'')+'</span><span>'+T(t[1])+'</span><span class="tpcc" aria-hidden="true">'+sv(I.check)+'</span></button>').join('')+'</div>'+
  '<label class="w tpta"><span>'+T('About you')+'</span><textarea data-tpf="tpx" maxlength="240" rows="3" placeholder="'+esc(T('e.g. I test your endurance and strength and make you a plan that fits your everyday life.'))+'">'+esc(g.tpx||'')+'</textarea></label>'+
  '<div class="tpg">'+fld('ig',T('Instagram'),g.ig||'','@deinname')+fld('tt',T('TikTok'),g.tt||'','@deinname')+fld('wa',T('WhatsApp'),g.wa||'','+41 79 …','tel')+fld('web',T('Website'),meVal('web'),'www.example.ch','url')+'</div>'+
  wzMore(g)+
  ''}
 else{const u=url(WZ.slug);b='<h2>'+(TP.slug?T('Your page is live'):T('Almost done'))+'</h2><p class="tpl">'+T('Share the link or let people scan the QR code. Requests arrive in your account under “Requests”.')+'</p>'+
  '<label class="w tpslug"><span>'+T('Your link')+'</span><div><em>oxivo.app/#t=</em><input data-tpslug value="'+esc(WZ.slug)+'" maxlength="40" autocomplete="off" spellcheck="false"></div></label>'+(WZ.err?'<p class="tperr">'+esc(WZ.err)+'</p>':'')+
  (TP.slug&&TP.slug===WZ.slug?'<div class="tpqr">'+(typeof qrSVG==='function'?qrSVG(u):'')+'</div><div class="tpbtns"><button type="button" class="main" data-tpshare>'+sv(I.share)+T('Share link')+'</button><button type="button" data-tpcopy>'+sv(I.copy)+T('Kopieren')+'</button><button type="button" data-tpvk>'+sv(I.card)+T('Business card with this QR')+'</button><button type="button" data-tpview>'+sv(I.eye)+T('View page')+'</button><button type="button" data-tpsig>'+sv(I.mail)+T('Email signature')+'</button></div>'+(slugOf(me().sto||'')?'<p class="tpl small">'+T('Studio page')+': <a href="'+esc(sUrl(slugOf(me().sto)))+'" target="_blank" rel="noopener">oxivo.app/#s='+esc(slugOf(me().sto))+'</a></p>':'')+'<p class="tpl small">'+T('Tip: on Instagram, put the link in your bio or add it to a story as a link sticker – images themselves are not clickable there.')+'</p>':'')}
 const last=WZ.s===3;o.innerHTML='<div class="tpw"><div class="tphd"><b>'+T('My trainer page')+'</b><button type="button" class="tpx" data-tpx aria-label="'+esc(T('Close'))+'">'+sv(I.x)+'</button></div>'+steps()+'<div class="tpbody">'+b+'</div><div class="tpnav">'+(WZ.s>1?'<button type="button" data-tpback>'+T('Back')+'</button>':'<span></span>')+(last?(TP.slug&&TP.slug===WZ.slug?'<button type="button" class="main" data-tpdone>'+T('Done')+'</button>':'<button type="button" class="main" data-tppub>'+T('Publish page')+'</button>'):'<button type="button" class="main" data-tpnext>'+T('Continue')+'</button>')+'</div></div>';
 const f=o.querySelector('input,textarea');if(f&&WZ.s<3)setTimeout(()=>{try{if(isPC())f.focus()}catch(e){}},60)}
function wzDays(){const L=[];for(let i=1;i<=7;i++){const d=new Date(2024,0,i);L.push([d.getDay(),d.toLocaleDateString(lang(),{weekday:'long'})])}return L}
function wzMore(g){const D=wzDays(),sl=Array.isArray(g.tpsl)?g.tpsl:[],rv=Array.isArray(g.tprv)?g.tprv:[];
 const sec=(k,ic,t,sub,body,on)=>'<details class="tpmore" data-tpmore="'+k+'"'+(on||WZ.open===k?' open':'')+'><summary><span class="tpmi">'+sv(ic)+'</span><span class="tpmt"><b>'+t+'</b><small>'+sub+'</small></span>'+sv(I.chev)+'</summary><div class="tpmb">'+body+'</div></details>';
 const slr=sl.map((x,i)=>'<div class="tpslr" data-i="'+i+'"><select data-tpsld aria-label="'+esc(T('Weekday'))+'">'+D.map(d=>'<option value="'+d[0]+'"'+(+x.d===d[0]?' selected':'')+'>'+esc(d[1])+'</option>').join('')+'</select><input type="time" data-tpslt value="'+esc(x.t||'18:00')+'" step="900" aria-label="'+esc(T('Time'))+'"><button type="button" class="tpxs" data-tpslx aria-label="'+esc(T('Remove'))+'">'+sv(I.x)+'</button></div>').join('');
 const rvr=rv.map((x,i)=>'<div class="tprvr" data-i="'+i+'"><textarea data-tprvt rows="2" maxlength="220" placeholder="'+esc(T('e.g. Finally I know where I stand – and my plan fits my daily life.'))+'">'+esc(x.t||'')+'</textarea><div class="tprvf"><input data-tprvn maxlength="40" value="'+esc(x.n||'')+'" placeholder="'+esc(T('First name, e.g. Sara M.'))+'"><button type="button" class="tpxs" data-tprvx aria-label="'+esc(T('Remove'))+'">'+sv(I.x)+'</button></div><label class="tpck"><input type="checkbox" data-tprvok'+(x.ok?' checked':'')+'><span>'+T('The person agrees to this quote appearing on my page.')+'</span></label></div>').join('');
 const im=(k,lab,hint)=>{const v=g[k]||'';return '<div class="tpimg'+(k==='tpstb'?' wide':'')+'"><span class="tpiml">'+lab+'</span><label class="tpimb">'+(v?'<img alt="" src="'+esc(v)+'">':'<span>'+sv(I.img)+T('Choose image')+'</span>')+'<input type="file" accept="image/*" data-tpimg="'+k+'" hidden></label><small>'+hint+(v?' · <button type="button" class="tplnk" data-tpimgx="'+k+'">'+T('Remove')+'</button>':'')+'</small></div>'};
 return sec('sl',I.cal2,T('Fixed test times'),sl.length?sl.length+' '+T('times per week'):T('Clients pick a free slot directly'),
   '<p class="tpl small">'+T('Clients see the next 2 weeks as slots. Booked times disappear automatically.')+'</p><div class="tpslots">'+slr+'</div>'+(sl.length<12?'<button type="button" class="tpadd" data-tpsladd>'+sv('<path d="M12 5v14M5 12h14"/>')+T('Add time')+'</button>':''))+
  sec('rv',I.quote,T('Client reviews'),rvOk(rv).length?rvOk(rv).length+' '+T('on your page'):T('Up to 3 short quotes – builds trust'),
   '<p class="tpl small">'+T('Only real statements and only with the person’s consent. Without the tick the quote is not shown.')+'</p>'+rvr+(rv.length<3?'<button type="button" class="tpadd" data-tprvadd>'+sv('<path d="M12 5v14M5 12h14"/>')+T('Add quote')+'</button>':''))+
  sec('st',I.team,T('Studio presence'),g.sto?'oxivo.app/#s='+esc(g.sto):T('Shared page for your team'),
   '<label class="w tpslug tpsto"><span>'+T('Studio ID')+'</span><div><em>oxivo.app/#s=</em><input data-tpf="sto" value="'+esc(g.sto||'')+'" maxlength="40" autocomplete="off" spellcheck="false" placeholder="'+esc(T('z. B. letsgo-kaiseraugst'))+'"></div><small>'+T('All trainers with the same ID appear together on one page for your studio.')+'</small></label>'+
   '<div class="tpimgs">'+im('tpstl',T('Logo'),T('PNG with transparent background is ideal'))+im('tpstb',T('Cover image'),T('Landscape, e.g. training floor'))+'</div>')+
  sec('ml',I.reply,T('Requests and emails'),T('Reply address and confirmation'),
   fld('tprm',T('Client replies go to'),g.tprm||meVal('mail')||'','name@studio.ch','email',1)+'<p class="tpl small">'+T('The confirmation comes from Oxivo with your name as sender. Replies land straight in your inbox.')+'</p>'+
   '<label class="tptg"><span>'+T('Clients receive an email confirmation')+'</span><input type="checkbox" data-tpo="tpcf"'+(g.tpcf===0?'':' checked')+'><i aria-hidden="true"></i></label>'+
   '<label class="tptg"><span>'+T('Show email on the page')+'</span><input type="checkbox" data-tpo="tpm"'+(g.tpm?' checked':'')+'><i aria-hidden="true"></i></label><label class="tptg"><span>'+T('Show phone on the page')+'</span><input type="checkbox" data-tpo="tpt"'+(g.tpt?' checked':'')+'><i aria-hidden="true"></i></label>')}
function wzRe(k){wizSave();WZ.open=k;const b=$('#tpwz .tpbody')||$('#tpwz');const y=b?b.scrollTop:0;wizR();const n=$('#tpwz .tpbody')||$('#tpwz');if(n)n.scrollTop=y}
function wzList(k,f){const g=me(),a=Array.isArray(g[k])?g[k].slice():[];f(a);mePut({[k]:a})}
function wizSave(){const o=$('#tpwz');if(!o)return;const p={};o.querySelectorAll('[data-tpf]').forEach(i=>{p[i.dataset.tpf]=i.value.trim()});if(p.ig)p.ig=p.ig.replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/^@?/,'@').replace(/\/.*$/,'');if(p.tt)p.tt=p.tt.replace(/^https?:\/\/(www\.)?tiktok\.com\//i,'').replace(/^@?/,'@').replace(/\/.*$/,'');if(p.ig==='@')p.ig='';if(p.tt==='@')p.tt='';if(p.sto!=null)p.sto=slugOf(p.sto);if(p.tprm!=null&&p.tprm&&!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(p.tprm))delete p.tprm;Object.assign(WZ.v,p);mePut(p)}
function wizClose(){const o=$('#tpwz');if(o){wizSave();o.remove()}if(!$('.tpov'))H.classList.remove('tpon')}
async function wizPub(){const i=$('#tpwz [data-tpslug]');const s=slugOf(i?i.value:WZ.slug);WZ.slug=s;if(s.length<3){WZ.err=T('The link needs at least 3 characters.');wizR();return}
 const b=$('#tpwz [data-tppub]');if(b){b.disabled=true;b.textContent=T('Publishing …')}
 try{const r=await publish(s);if(r&&r.ok){WZ.err='';WZ.slug=r.slug;wizR();toast(T('Your page is live'))}else{WZ.err=r&&r.err==='taken'?T('This link is already taken – choose another one.'):r&&r.err==='role'?T('Trainer page and requests come with Oxivo Pro.'):T('That didn’t work – please try again.');wizR()}}catch(e){WZ.err=T('No connection.');wizR()}}
async function share(u,txt){try{if(navigator.share){await navigator.share({title:T('Request a test'),text:txt||T('You can request a test with me here:'),url:u});return}}catch(e){if(e&&e.name==='AbortError')return}copy(u)}
function copy(u){try{navigator.clipboard.writeText(u).then(()=>toast(T('Link copied')),()=>toast(u))}catch(e){toast(u)}}

let IN={list:null,f:'open',err:'',acc:null,ad:'',at:'18:00',o:{kd:1,cal:1,msg:1},st:null};
async function inOpen(){if(!can()){wizOpen();return}let o=$('#tpin');if(o)o.remove();o=document.createElement('div');o.id='tpin';o.className='tpov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Requests'));document.body.appendChild(o);H.classList.add('tpon');IN.list=null;IN.err='';inR();
 try{const r=await db('tp_list',{p:acc().c});if(r&&r.ok)IN.list=r.list||[];else IN.err=T('That didn’t work – please try again.')}catch(e){IN.err=T('No connection.')}inR();load(true);
 try{const z=await db('tp_stats',{p:acc().c});if(z&&z.ok){IN.st=z;inR()}}catch(e){}}
const ST={neu:'New',ok:'Accepted',erledigt:'Done',abgelehnt:'Declined'};
function when(a){try{const d=new Date(a),n=new Date(),h=(n-d)/36e5;if(h<1)return T('vor {n} min',{n:Math.max(1,Math.round(h*60))});if(h<24)return T('vor {n} h',{n:Math.round(h)});return d.toLocaleDateString('de-CH',{day:'numeric',month:'short'})}catch(e){return ''}}
function links(c){const s=String(c||'').trim(),m=/@/.test(s),p=s.replace(/[^\d+]/g,'');let h='';if(m)h+='<a class="tpa" href="mailto:'+esc(s)+'?subject='+encodeURIComponent(T('Your test request'))+'">'+sv(I.mail)+T('E-Mail')+'</a>';
 if(!m&&p.length>=7){h+='<a class="tpa" href="tel:'+esc(p)+'">'+sv(I.tel)+T('Call')+'</a>';const w=p.replace(/^\+/,'').replace(/^0(?=7)/,'41');h+='<a class="tpa" href="https://wa.me/'+esc(w)+'" target="_blank" rel="noopener">'+sv(I.wa)+'WhatsApp</a>'}return h}
function inR(){const o=$('#tpin');if(!o)return;const L=IN.list||[],F=IN.f==='open'?L.filter(x=>x.status==='new'||x.status==='ok'):L,nOpen=L.filter(x=>x.status==='new').length;
 let b='';if(IN.list==null&&!IN.err)b='<p class="tpl">'+T('Loading …')+'</p>';else if(IN.err)b='<p class="tperr">'+esc(IN.err)+'</p>';
 else if(!TP.slug&&!L.length)b='<div class="tpempty">'+sv(I.globe)+'<b>'+T('No trainer page yet')+'</b><p>'+T('Set up your page in 1 minute. Clients scan your QR code and request a test directly.')+'</p><button type="button" class="main" data-tpsetup>'+T('Set up page')+'</button></div>';
 else if(!F.length)b='<div class="tpempty">'+sv(I.inbox)+'<b>'+T(IN.f==='open'?'No open requests':'No requests yet')+'</b><p>'+T('Share your link or show your business card – requests appear here.')+'</p><button type="button" data-tpshare2>'+sv(I.share)+T('Share link')+'</button></div>';
 else b='<ul class="tplist">'+F.map(x=>'<li class="s-'+esc(x.status)+'" data-tpid="'+esc(x.id)+'"><div class="tpr1"><b>'+esc(x.name)+'</b><span class="tpstat">'+T(ST[x.status]||x.status)+'</span><small>'+esc(when(x.at))+'</small></div>'+
  '<div class="tpr2">'+(x.test?String(x.test).split(',').filter(Boolean).map(y=>'<span class="tptag">'+esc(tLab(y.trim()))+'</span>').join(''):'')+(x.wish?'<span>'+sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')+esc(x.wish)+'</span>':'')+'</div>'+(x.note?'<p class="tpnote">'+esc(x.note)+'</p>':'')+
  '<div class="tpr3"><span class="tpc">'+esc(x.contact)+'</span>'+links(x.contact)+'</div>'+(IN.acc===x.id?accHTML(x):'<div class="tpr4">'+(x.status==='new'?'<button type="button" class="main" data-tpsta="ok">'+T('Accept')+'</button><button type="button" data-tpsta="abgelehnt">'+T('Decline')+'</button>':x.status==='ok'?'<button type="button" class="main" data-tpsta="done">'+sv(I.check)+T('Done')+'</button><button type="button" data-tpmsg>'+sv(I.chat)+T('Message')+'</button><button type="button" data-tpkd>'+T('Add as client')+'</button>':'<button type="button" data-tpsta="new">'+T('Reopen')+'</button>')+'</div>')+'</li>').join('')+'</ul>';
 b=kzHTML()+b;
 o.innerHTML='<div class="tpw wide"><div class="tphd"><b>'+T('Requests')+(nOpen?' <i class="tpcnt">'+nOpen+'</i>':'')+'</b><button type="button" class="tpx" data-tpx aria-label="'+esc(T('Close'))+'">'+sv(I.x)+'</button></div>'+
  (TP.slug?'<div class="tpbar"><span>'+sv(I.globe)+'<a href="'+esc(url())+'" target="_blank" rel="noopener">oxivo.app/#t='+esc(TP.slug)+'</a></span><button type="button" data-tpshare2 aria-label="'+esc(T('Share link'))+'">'+sv(I.share)+'</button><button type="button" data-tpsetup aria-label="'+esc(T('Edit page'))+'">'+sv(I.edit)+'</button><button type="button" data-tpsig aria-label="'+esc(T('Email signature'))+'">'+sv(I.mail)+'</button></div>':'')+
  (L.length?'<div class="tpseg" role="tablist"><button type="button" data-tpflt="open" aria-pressed="'+(IN.f==='open')+'">'+T('Open')+'</button><button type="button" data-tpflt="all" aria-pressed="'+(IN.f==='all')+'">'+T('All')+' · '+L.length+'</button></div>':'')+'<div class="tpbody">'+b+'</div></div>'}
async function setSta(id,s){const x=(IN.list||[]).find(y=>y.id===id);if(!x)return;const old=x.status;x.status=s;inR();try{const r=await db('tp_status',{p:acc().c,id:id,status:s});if(!r){x.status=old;inR();toast(T('That didn’t work – please try again.'))}else{TP.open=(IN.list||[]).filter(y=>y.status==='new').length;badge()}}catch(e){x.status=old;inR();toast(T('No connection.'))}}
function asKunde(id){const x=(IN.list||[]).find(y=>y.id===id);if(!x)return;const ok=mkKunde(x);if(ok){inClose();toast(T('Client created'));setTimeout(()=>{try{typeof profOpen==='function'&&profOpen(x.name.trim())}catch(e){}},150);return}if(ok===false)return;inClose();
 const go=document.querySelector('[data-profadd]');if(go)go.click();else{try{window.oxNav2&&window.oxNav2.go('kunden')}catch(e){}}
 setTimeout(()=>{const n=document.querySelector('#v-prof input[name="n"],#pfn,#pn,input[data-pk="n"]');if(n&&!n.value){n.value=x.name;n.dispatchEvent(new Event('input',{bubbles:true}))}toast(T('Contact: {c}',{c:x.contact}))},500)}
function tomorrow(){const d=new Date(Date.now()+864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function tlist(x){return String(x.test||'').split(',').filter(Boolean).map(y=>tLab(y.trim())).join(', ')}
function ctKind(c){const s=String(c||'').trim();if(/@.+\./.test(s))return 'mail';return s.replace(/[^\d]/g,'').length>=7?'tel':''}
function accHTML(x){const k=ctKind(x.contact),o=(n,l,ic,dis)=>'<button type="button" class="tpopt" data-tpopt="'+n+'" aria-pressed="'+(!dis&&!!IN.o[n])+'"'+(dis?' disabled':'')+'><span class="tpoi">'+sv(ic)+'</span><span>'+l+'</span><b class="tpoc" aria-hidden="true">'+sv(I.check)+'</b></button>';
 return '<div class="tpacc"><b class="tpach">'+T('Suggest an appointment')+'</b><div class="tpacg"><label><span>'+T('Date')+'</span><input type="date" data-tpad value="'+esc(IN.ad||tomorrow())+'"></label><label><span>'+T('Time')+'</span><input type="time" data-tpat step="900" value="'+esc(IN.at||'18:00')+'"></label></div>'+
  '<div class="tpopts">'+o('kd',T('Create client'),'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 13 0M18 8v6M15 11h6"/>')+o('cal',T('Add to calendar'),'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>')+o('msg',k==='mail'?T('Email reply'):T('WhatsApp reply'),k==='mail'?I.mail:I.wa,!k)+'</div>'+
  '<div class="tpr4"><button type="button" class="main" data-tpaccok>'+sv(I.check)+T('Accept')+'</button><button type="button" data-tpaccx>'+T('Cancel')+'</button></div></div>'}
function lang(){const l=(document.documentElement.lang||'de').slice(0,2);return l==='fr'?'fr-CH':l==='en'?'en-GB':'de-CH'}
function msgText(x,d,tm){const v=(String(x.name||'').trim().split(/\s+/)[0])||'',me=(String(myName()||'').trim().split(/\s+/)[0])||'',tl=tlist(x);let dl='';try{if(d)dl=new Date(d+'T12:00').toLocaleDateString(lang(),{weekday:'long',day:'numeric',month:'long'})}catch(e){}
 const z=dl&&tm?' '+T('My suggestion:')+' '+dl+', '+tm+'. '+T('Does that work for you?'):' '+T('When would suit you for an appointment?');return T('Hi')+(v?' '+v:'')+', '+T('thanks for your request')+(tl?' ('+tl+')':'')+'.'+z+' '+T('Best regards')+(me?', '+me:'')}
function sendMsg(x,d,tm){const k=ctKind(x.contact),txt=msgText(x,d,tm),c=String(x.contact||'').trim();let u='';
 if(k==='mail')u='mailto:'+encodeURIComponent(c)+'?subject='+encodeURIComponent(T('Your test request'))+'&body='+encodeURIComponent(txt);
 else if(k==='tel'){const w=c.replace(/[^\d+]/g,'').replace(/^\+/,'').replace(/^00/,'').replace(/^0(?=7)/,'41');u='https://wa.me/'+w+'?text='+encodeURIComponent(txt)}
 if(!u)return false;window.__tpLastMsg=u;if(window.__tpNoOpen)return true;const a=document.createElement('a');a.href=u;if(k==='tel'){a.target='_blank';a.rel='noopener'}document.body.appendChild(a);a.click();a.remove();return true}
function mkKunde(x){try{if(typeof kdAll!=='function'||typeof kdPut!=='function')return null;const L=kdAll(),n=String(x.name||'').trim(),key=n.toLowerCase();if(!n)return null;let c=L.find(y=>String(y.n||'').trim().toLowerCase()===key);
 if(!c){if(H.classList.contains('oxfree')&&L.length>=1){try{window.oxFreeWall&&window.oxFreeWall('kd')}catch(e){}return false}c={n:n,id:Date.now().toString(36)};L.push(c)}
 const ct=String(x.contact||'').trim(),k=ctKind(ct);if(k==='mail'&&!c.mail)c.mail=ct;else if(k==='tel'&&!c.tel)c.tel=ct;
 let dt='';try{dt=new Date(x.at||Date.now()).toLocaleDateString('en-GB')}catch(e){}const tl=tlist(x),line=T('Request via trainer page')+(dt?' ('+dt+')':'')+(tl?': '+tl:'')+(x.wish?' · '+x.wish:'')+(x.note?'\n'+x.note:'');
 if(!String(c.note||'').includes(line.split('\n')[0]))c.note=(c.note?c.note+'\n':'')+line;c.u=typeof msNow==='function'?msNow():new Date().toISOString().slice(0,10);kdPut(L);try{window.oxKdChanged&&window.oxKdChanged()}catch(e){}return true}catch(e){return null}}
async function accGo(id){const x=(IN.list||[]).find(y=>y.id===id);if(!x)return;const d=IN.ad||tomorrow(),tm=IN.at||'18:00',o=Object.assign({},IN.o),done=[];IN.acc=null;await setSta(id,'ok');
 if(o.kd){const r=mkKunde(x);if(r)done.push(T('Client created'))}
 if(o.cal&&window.oxCalAdd){try{if(window.oxCalAdd(T('Test')+': '+x.name+(tlist(x)?' · '+tlist(x):''),d,tm))done.push(T('Appointment in calendar'))}catch(e){}}
 if(o.msg&&ctKind(x.contact))sendMsg(x,d,tm);
 inR();toast(T('Accepted')+(done.length?' · '+done.join(' · '):''))}
const SRC=[['k','Business card'],['a','A5 display'],['ig','Instagram'],['l','Shared link'],['m','Email signature'],['st','Studio page'],['','Direct']];
function kzHTML(){const z=IN.st;if(!z||!TP.slug)return '';const q=z.req?Math.round(z.acc/z.req*100):0,S=z.src||{};
 const tiles=SRC.filter(r=>S[r[0]]).map(r=>'<div class="tpsrc"><span>'+T(r[1])+'</span><b>'+(S[r[0]].v||0)+'</b><small>'+((S[r[0]].r||0)===1?T('1 request'):T('{n} Requests',{n:S[r[0]].r||0}))+'</small></div>').join('');
 return '<div class="tpkz" data-tpkz><div class="tpkz3"><div><b>'+(z.views||0)+'</b><small>'+T('Views · 30 days')+'</small></div><div><b>'+(z.req||0)+'</b><small>'+T('Requests')+'</small></div><div><b>'+(z.acc||0)+'</b><small>'+T('Accepted')+(z.req?' · '+q+' %':'')+'</small></div></div>'+(tiles?'<div class="tpsrcg">'+tiles+'</div>':'<p class="tpl">'+T('Soon you will see here whether your business card, display or Instagram brings more.')+'</p>')+'</div>'}
function tpinRoute(n){if(location.hash!=='#tpin')return;if(!can()){if((n||0)<20)setTimeout(()=>tpinRoute((n||0)+1),500);return}try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}inOpen()}
function inClose(){const o=$('#tpin');if(o)o.remove();if(!$('.tpov'))H.classList.remove('tpon')}

let PUB={slug:'',d:null,st:'load',sel:[],goals:[],err:'',w1:'',w2:'',sum:''};
function pubCheck(){const sm=/^#s=([a-z0-9-]{3,40})$/i.exec(location.hash||'');if(sm){stOpen(sm[1].toLowerCase());return}if($('#tpub.pbst')){$('#tpub').remove();H.classList.remove('tpubon')}const m=/^#t=([a-z0-9-]{3,40})(?:&s=([a-z]{1,3}))?$/i.exec(location.hash||'');if(!m){if($('#tpub')){$('#tpub').remove();H.classList.remove('tpubon')}return}
 const s=m[1].toLowerCase();if(PUB.slug===s&&$('#tpub'))return;PUB={slug:s,src:(m[2]||'').toLowerCase(),d:null,st:'load',sel:[],goals:[],err:'',w1:'',w2:'',sum:'',slot:'',alt:false,taken:[]};let o=$('#tpub');if(!o){o=document.createElement('div');o.id='tpub';o.setAttribute('role','main');document.body.appendChild(o)}H.classList.add('tpubon');pubR();
 const tryLoad=n=>{if(!window.oxDB){if(n<40)setTimeout(()=>tryLoad(n+1),150);else{PUB.st='err';pubR()}return}db('tp_get',{slug:s}).then(r=>{if(r&&r.ok){PUB.d=r.data||{};PUB.taken=(r.taken||[]).map(x=>+new Date(x));PUB.st='form';if(TP.slug!==s&&!PUB.hit){PUB.hit=1;Promise.resolve(db('tp_hit',{slug:s,src:PUB.src||''})).catch(()=>{})}const k=PUB.d.tests||[];if(k.length===1)PUB.sel=[k[0]]}else PUB.st='none';pubR()},()=>{PUB.st='err';pubR()})};tryLoad(0)}
const sUrl=s=>location.origin+location.pathname.replace(/[^/]*$/,'')+'#s='+s;
let STU={slug:'',st:'load',d:null};
function stOpen(s){if(STU.slug===s&&$('#tpub.pbst'))return;STU={slug:s,st:'load',d:null};PUB.slug='';let o=$('#tpub');if(!o){o=document.createElement('div');o.id='tpub';o.setAttribute('role','main');document.body.appendChild(o)}o.className='pbst';H.classList.add('tpubon');stR();
 const go=n=>{if(!window.oxDB){if(n<40)setTimeout(()=>go(n+1),150);else{STU.st='err';stR()}return}db('tp_studio',{slug:s}).then(r=>{if(r&&r.ok){STU.d=r;STU.st='ok'}else STU.st='none';stR()},()=>{STU.st='err';stR()})};go(0)}
function stR(){const o=$('#tpub.pbst');if(!o)return;const d=STU.d||{};let b;
 if(STU.st==='load')b='<div class="pbhero"><p>'+T('Loading …')+'</p></div>';
 else if(STU.st!=='ok')b='<div class="pbhero"><h1>'+T(STU.st==='none'?'Page not found':'No connection')+'</h1><p class="pbfn">'+T(STU.st==='none'?'This studio page does not exist yet.':'Please try again later.')+'</p><a class="pbgo" href="https://oxivo.app/">'+T('Go to Oxivo')+'</a></div>';
 else{const L=d.list||[];b='<div class="pbhero pbsth'+(d.cover?' cov':'')+'"'+(d.cover?' style="--cov:url(\''+esc(d.cover)+'\')"':'')+'>'+ekgL+(d.logo?'<span class="pbstlogo"><img alt="" src="'+esc(d.logo)+'"></span>':'')+'<p class="pbkick">'+T('Our team')+'</p><h1>'+esc(d.name||String(d.slug||'').split('-').filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1)).join(' ')||T('Studio'))+'</h1>'+(d.loc?'<p class="pbwh">'+esc(d.loc)+'</p>':'')+'<i class="pbbar" aria-hidden="true"></i><p class="pbtx">'+T('Choose your trainer and request a test directly.')+'</p><p class="pbstm">'+sv(I.team)+(L.length>1?T('{n} Trainers',{n:L.length}):T('1 trainer'))+'</p></div>'+
  '<div class="pbcard pbstl"><h2>'+T('Our team')+'</h2><div class="pbstg">'+L.map(x=>'<a class="pbstt" href="#t='+esc(x.slug)+'&s=st"><span class="pbav'+(x.pro?' gold':'')+'">'+(x.f?'<img alt="" src="'+esc(x.f)+'">':esc(ini(x.n)))+'</span><span class="pbstn"><b>'+esc(x.n||'')+'</b><small>'+esc(x.fn||T('Trainer'))+'</small><em>'+((x.tests||[]).slice(0,3).map(k=>T((TESTS.find(t=>t[0]===k)||[k,k])[1])).map(esc).join(' · '))+'</em></span><span class="pbstgo">'+T('Request a test')+sv(I.chev)+'</span></a>').join('')+'</div></div>'+
  '<div class="pbcard pbsthow"><h2>'+T('How it works')+'</h2><ol><li><b>1</b><span><strong>'+T('Choose a trainer')+'</strong><small>'+T('Tap the person who suits you.')+'</small></span></li><li><b>2</b><span><strong>'+T('Request a test')+'</strong><small>'+T('Enter your goal and preferred time – takes 1 minute.')+'</small></span></li><li><b>3</b><span><strong>'+T('Get an appointment')+'</strong><small>'+T('You get a confirmation by email and a reply about the appointment.')+'</small></span></li></ol></div>'}
 o.innerHTML='<div class="pbwrap">'+b+'<p class="pbfoot">'+T('Made with Oxivo')+' · <a href="https://oxivo.app/">oxivo.app</a></p></div>'}

function sigF(){return TP.slug&&TP.data&&TP.data.f||''}
function sigV(){try{return localStorage.getItem('oxivo-sigv')==='k'?'k':'b'}catch(e){return 'b'}}
function sigHTML(){if(sigV()==='b')return sigHTMLb();return sigHTMLk()}
function sigHTMLb(){const d={n:myName(),fn:meVal('fn'),st:meVal('st'),loc:meVal('loc'),tel:meVal('tel'),mail:meVal('mail'),web:meVal('web')},u=url()+'&s=m',e=esc,ic=(String(d.n||'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('')||'O').toUpperCase();
 const sub=[d.fn,[d.st,d.loc].filter(Boolean).join(', ')].filter(Boolean).map(e).join(' · ');
 const ln=[d.tel?'<a href="tel:'+e(String(d.tel).replace(/[^\d+]/g,''))+'" style="color:#334155;text-decoration:none">'+e(d.tel)+'</a>':'',d.mail?'<a href="mailto:'+e(d.mail)+'" style="color:#334155;text-decoration:none">'+e(d.mail)+'</a>':'',d.web?'<a href="'+e(/^https?:/i.test(d.web)?d.web:'https://'+d.web)+'" style="color:#334155;text-decoration:none">'+e(String(d.web).replace(/^https?:\/\//,''))+'</a>':''].filter(Boolean).join('<br>');
 return '<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;color:#0f172a;font-size:13px;line-height:1.45"><tr>'+
  '<td valign="top" style="padding:2px 14px 0 0"><table cellpadding="0" cellspacing="0" border="0"><tr><td width="58" valign="top" style="width:58px;padding:0;border:0">'+(sigF()?'<img src="'+e(imgU(TP.slug,'f',String(sigF().length)))+'" width="58" height="58" alt="'+e(d.n||'')+'" style="display:block;width:58px;height:58px;border-radius:50%;border:2px solid #c9971a;object-fit:cover">':'<div style="width:54px;height:54px;line-height:54px;border-radius:50%;background:#111827;border:2px solid #c9971a;color:#ffffff;font-size:20px;font-weight:bold;letter-spacing:.5px;text-align:center">'+e(ic)+'</div>')+'</td></tr></table></td>'+
  '<td valign="top" style="padding:0 0 0 14px;border-left:1px solid #e2e8f0">'+
  '<div style="font-size:16px;font-weight:bold;color:#0f172a">'+e(d.n||'')+'</div>'+(sub?'<div style="color:#c9971a;font-weight:bold;font-size:12px;letter-spacing:.3px;margin-top:1px">'+sub+'</div>':'')+(ln?'<div style="margin-top:6px;font-size:12.5px;line-height:1.6">'+ln+'</div>':'')+
  '<table cellpadding="0" cellspacing="0" border="0" style="margin-top:10px"><tr><td style="background:#111827;border-radius:8px"><a href="'+e(u)+'" style="display:inline-block;padding:8px 14px;font-size:13px;font-weight:bold;color:#ffffff;text-decoration:none">'+T('Request a test')+' &rarr;</a></td></tr></table>'+
  '<div style="margin-top:8px;font-size:11px;color:#94a3b8"><img src="https://oxivo.app/mail/logo.png" width="12" height="12" alt="" style="vertical-align:-2px;border:0"> '+T('Endurance, strength and lifestyle tests with Oxivo')+'</div></td></tr></table>'}
function sigHTMLk(){const d={n:myName(),fn:meVal('fn'),st:meVal('st'),loc:meVal('loc'),tel:meVal('tel'),mail:meVal('mail'),web:meVal('web')},u=url()+'&s=m',e=esc;
 const sub=[d.fn,[d.st,d.loc].filter(Boolean).join(', ')].filter(Boolean).map(e).join(' · ');
 const ln=[d.tel?'<a href="tel:'+e(String(d.tel).replace(/[^\d+]/g,''))+'" style="color:#334155;text-decoration:none">'+e(d.tel)+'</a>':'',d.mail?'<a href="mailto:'+e(d.mail)+'" style="color:#334155;text-decoration:none">'+e(d.mail)+'</a>':'',d.web?'<a href="'+e(/^https?:/i.test(d.web)?d.web:'https://'+d.web)+'" style="color:#334155;text-decoration:none">'+e(String(d.web).replace(/^https?:\/\//,''))+'</a>':''].filter(Boolean).join(' &nbsp;·&nbsp; ');
 return '<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;color:#0f172a;font-size:13px;line-height:1.45"><tr><td style="padding:0 0 0 12px;border-left:3px solid #c9971a">'+
  '<div style="font-size:15px;font-weight:bold;color:#0f172a">'+e(d.n||'')+'</div>'+(sub?'<div style="color:#475569">'+sub+'</div>':'')+(ln?'<div style="margin-top:4px">'+ln+'</div>':'')+
  '<table cellpadding="0" cellspacing="0" border="0" style="margin-top:10px"><tr><td style="background:#111827;border-radius:8px"><a href="'+e(u)+'" style="display:inline-block;padding:8px 14px;font-size:13px;font-weight:bold;color:#ffffff;text-decoration:none">'+T('Request a test')+' &rarr;</a></td></tr></table>'+
  '<div style="margin-top:8px;font-size:11px;color:#94a3b8"><img src="https://oxivo.app/mail/logo.png" width="12" height="12" alt="" style="vertical-align:-2px;border:0"> '+T('Endurance, strength and lifestyle tests with Oxivo')+'</div></td></tr></table>'}
function sigText(){const d={n:myName(),fn:meVal('fn'),st:meVal('st'),tel:meVal('tel'),mail:meVal('mail')};return [d.n,[d.fn,d.st].filter(Boolean).join(' · '),[d.tel,d.mail].filter(Boolean).join(' · '),T('Request a test')+': '+url()+'&s=m'].filter(Boolean).join('\n')}
function sigOpen(){if(!TP.slug){wizOpen();return}let o=$('#tpsig');if(o)o.remove();o=document.createElement('div');o.id='tpsig';o.className='tpov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T('Email signature'));
 o.innerHTML='<div class="tpw"><div class="tphd"><b>'+T('Email signature')+'</b><button type="button" class="tpx" data-sigx aria-label="'+esc(T('Close'))+'">'+sv(I.x)+'</button></div><div class="tpbody"><p class="tpl">'+T('Every email promotes you: the “Request a test” button leads straight to your trainer page.')+'</p>'+
  '<div class="tpsigv" role="group" aria-label="'+esc(T('Layout'))+'"><button type="button" data-sigv="b" aria-pressed="'+(sigV()==='b')+'"><i class="sgb" aria-hidden="true"><u></u><s></s></i><span><b>'+(sigF()?T('With photo'):T('With initials'))+'</b><small>'+T('Eye-catching and personal')+'</small></span></button><button type="button" data-sigv="k" aria-pressed="'+(sigV()==='k')+'"><i class="sgk" aria-hidden="true"><s></s></i><span><b>'+T('Compact')+'</b><small>'+T('Simple, fits anywhere')+'</small></span></button></div>'+
  (sigF()?'':'<p class="tpl small tpsighint">'+T('Tip: upload a photo in your profile and republish the page – then it appears in the signature.')+'</p>')+'<div class="tpsigmail"><div class="tpsigmh"><span>'+T('An')+': kunde@beispiel.ch</span><span>'+T('Subject')+': '+T('Your appointment')+'</span></div><div class="tpsigmb"><p>'+T('Hi Sara')+',</p><p>'+T('I am happy to confirm our appointment.')+'</p><p>'+T('Sporty regards')+'</p><div class="tpsigpv">'+sigHTML()+'</div></div></div><div class="tpbtns"><button type="button" class="main" data-sigcp>'+sv(I.copy)+T('Copy signature')+'</button><button type="button" data-sigtx>'+sv(I.copy)+T('Copy as text')+'</button></div>'+(slugOf(me().sto||'')?'<p class="tpl small">'+T('Studio page')+': <a href="'+esc(sUrl(slugOf(me().sto)))+'" target="_blank" rel="noopener">oxivo.app/#s='+esc(slugOf(me().sto))+'</a></p>':'')+
  '<div class="tpsigh"><details open><summary>Outlook</summary><p>'+T('File › Options › Mail › Signatures › New – then paste into the text box (Ctrl+V).')+'</p></details><details><summary>Gmail</summary><p>'+T('Gear › See all settings › General › Signature › Create new – then paste.')+'</p></details><details><summary>Apple Mail (iPhone)</summary><p>'+T('Settings › Apps › Mail › Signature – then paste.')+'</p></details></div></div></div>';
 document.body.appendChild(o);H.classList.add('tpon')}
async function sigCopy(html){try{if(html&&window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write){await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([sigHTML()],{type:'text/html'}),'text/plain':new Blob([sigText()],{type:'text/plain'})})]);toast(T('Signature copied'));return}}catch(e){}
 if(html){try{const pv=$('#tpsig .tpsigpv'),r=document.createRange();r.selectNodeContents(pv);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);const ok=document.execCommand('copy');sl.removeAllRanges();if(ok){toast(T('Signature copied'));return}}catch(e){}}
 try{await navigator.clipboard.writeText(sigText());toast(T('Signature copied'))}catch(e){toast(T('Copying not possible'))}}
function soc(d){let h='';const ig=String(d.ig||'').replace(/^@/,''),tt=String(d.tt||'').replace(/^@/,''),wa=String(d.wa||'').replace(/[^\d+]/g,'').replace(/^\+/,'').replace(/^0(?=7)/,'41');
 if(ig)h+='<a href="https://instagram.com/'+encodeURIComponent(ig)+'" target="_blank" rel="noopener">'+sv(I.ig)+'Instagram</a>';if(tt)h+='<a href="https://www.tiktok.com/@'+encodeURIComponent(tt)+'" target="_blank" rel="noopener">'+sv(I.tt)+'TikTok</a>';
 if(wa.length>=8)h+='<a href="https://wa.me/'+esc(wa)+'" target="_blank" rel="noopener">'+sv(I.wa)+'WhatsApp</a>';if(d.web){const w=/^https?:/i.test(d.web)?d.web:'https://'+d.web;h+='<a href="'+esc(w)+'" target="_blank" rel="noopener">'+sv(I.globe)+T('Website')+'</a>'}
 if(d.mail)h+='<a href="mailto:'+esc(d.mail)+'">'+sv(I.mail)+T('E-Mail')+'</a>';if(d.tel)h+='<a href="tel:'+esc(String(d.tel).replace(/[^\d+]/g,''))+'">'+sv(I.tel)+T('Call')+'</a>';return h?'<div class="pbsoc">'+h+'</div>':''}
const TSUB={aus:'How fit is your cardiovascular system? Including your training heart rate.',kraft:'Legs, trunk and upper body – with a plan for where you get stronger.',ls:'Exercise, sleep, stress and nutrition – with clear next steps.',check:'Endurance, strength and lifestyle in one appointment.',pt:'Training with personal coaching.'};
const WT=[['m','Mornings'],['mi','Midday'],['a','Evenings'],['we','Weekend']],WW=[['d','This week'],['n','Next week'],['f','Flexible']];
const ekgL='<svg class="pbekg" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34h120l12-14 14 30 14-46 14 40 12-10h90l10-8 10 8h104"/></svg>';
const ekgS='<svg viewBox="0 0 40 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 9h11l2.5-5 3.5 10 3-7 2 2h16"/></svg>';
function pubKeep(){const g=$('#tpub form');if(!g)return null;const o={};['n','c','m'].forEach(k=>{if(g.elements[k])o[k]=g.elements[k].value});o.ok=g.elements.ok&&g.elements.ok.checked;return o}
function pubPut(o){const g=$('#tpub form');if(!g||!o)return;['n','c','m'].forEach(k=>{if(g.elements[k]&&o[k]!=null)g.elements[k].value=o[k]});if(g.elements.ok)g.elements.ok.checked=!!o.ok}
function slots(d){const L=[],tk=PUB.taken||[],lim=Date.now()+12*36e5,sl=slOk(d&&d.sl);if(!sl.length)return L;for(let i=0;i<15;i++){const day=new Date();day.setHours(0,0,0,0);day.setDate(day.getDate()+i);sl.forEach(x=>{if(x.d!==day.getDay())return;const q=x.t.split(':');const z=new Date(day);z.setHours(+q[0],+q[1],0,0);if(+z<lim||tk.includes(+z)||L.some(y=>+y===+z))return;L.push(z)})}return L.sort((a,b)=>a-b).slice(0,8)}
function slotLab(z){try{return z.toLocaleDateString(lang(),{weekday:'short',day:'numeric',month:'numeric'})+', '+z.toLocaleTimeString(lang(),{hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}
function wish(){if(PUB.slot)return slotLab(new Date(PUB.slot));return [PUB.w1?T((WT.find(x=>x[0]===PUB.w1)||[])[1]||''):'',PUB.w2?T((WW.find(x=>x[0]===PUB.w2)||[])[1]||''):''].filter(Boolean).join(' · ')}
function vcf(d){const e=v=>String(v||'').replace(/[\\;,]/g,m=>'\\'+m);const n=String(d.n||'').trim().split(/\s+/),ln=n.length>1?n.pop():'',fn=n.join(' ');
 return ['BEGIN:VCARD','VERSION:3.0','N:'+e(ln)+';'+e(fn)+';;;','FN:'+e(d.n),d.st?'ORG:'+e(d.st):'',d.fn?'TITLE:'+e(d.fn):'',d.tel?'TEL;TYPE=CELL:'+e(d.tel):(d.wa?'TEL;TYPE=CELL:'+e(d.wa):''),d.mail?'EMAIL:'+e(d.mail):'',d.web?'URL:'+e(d.web):'','URL:'+url(PUB.slug),d.loc?'ADR;TYPE=WORK:;;;'+e(d.loc)+';;;':'','END:VCARD'].filter(Boolean).join('\r\n')}
function pubR(){const o=$('#tpub');if(!o)return;const keep=pubKeep();const d=PUB.d||{};let b='';const first=esc((d.n||'').split(' ')[0]||T('Your trainer'));
 const sec=(n,t,sub)=>'<div class="pbsec" data-n="'+n+'"><span class="pbn"><i>'+n+'</i>'+sv(I.check)+'</span><div><h3>'+t+'</h3>'+(sub?'<small>'+sub+'</small>':'')+'</div></div>';
 if(PUB.st==='load')b='<div class="pbhero"><p>'+T('Loading …')+'</p></div>';
 else if(PUB.st==='none'||PUB.st==='err')b='<div class="pbhero"><h1>'+T(PUB.st==='none'?'Page not found':'No connection')+'</h1><p class="pbfn">'+T(PUB.st==='none'?'This trainer page does not exist or is paused.':'Please try again later.')+'</p><a class="pbgo" href="https://oxivo.app/">'+T('Go to Oxivo')+'</a></div>';
 else{const k=(d.tests&&d.tests.length?d.tests:['aus','kraft','ls']);const SL=slots(d);const where=[d.st,d.loc].filter(Boolean);
  const head='<div class="pbhero">'+ekgL+'<div class="pbav'+(d.pro?' gold':'')+'">'+(d.f?'<img alt="" src="'+esc(d.f)+'">':esc(ini(d.n)))+'</div><h1>'+esc(d.n||T('Trainer'))+'</h1><p class="pbfn">'+esc(d.fn||T('Trainer'))+'</p><i class="pbbar" aria-hidden="true"></i>'+(where.length?'<p class="pbwh">'+where.map(esc).join('<span>·</span>')+'</p>':'')+(d.txt?'<p class="pbtx">'+esc(d.txt)+'</p>':'')+soc(d)+(PUB.st==='form'?'<button type="button" class="pbcta" data-pbcta>'+T('Request a test')+sv(I.chev)+'</button>':'')+'<ul class="pbtrow"><li>'+sv(I.shield)+T('Free and non-binding')+'</li><li>'+sv(I.chat)+T('Personal reply')+'</li>'+(d.cf===0?'':'<li>'+sv(I.mail)+T('Email confirmation')+'</li>')+'</ul>'+(d.sto?'<a class="pbteam" href="#s='+esc(d.sto)+'">'+(d.stl?'<img alt="" src="'+esc(d.stl)+'">':sv(I.team))+'<span>'+T('View team')+': '+esc(d.st||d.sto)+'</span>'+sv(I.chev)+'</a>':'')+'</div>';
  const rvs=rvOk((d.rv||[]).map(x=>Object.assign({ok:1},x)));const rvh=rvs.length?'<div class="pbcard pbrv"><h2>'+T('What clients say')+'</h2><div class="pbrvg">'+rvs.map(x=>'<figure>'+sv(I.quote)+'<blockquote>'+esc(x.t)+'</blockquote>'+(x.n?'<figcaption>'+esc(x.n)+'</figcaption>':'')+'</figure>').join('')+'</div></div>':'';
  if(PUB.st==='sent'){const wa=String(d.wa||'').replace(/[^\d+]/g,'').replace(/^\+/,'').replace(/^0(?=7)/,'41');const msg=T('Hi {n}, I sent you a request via Oxivo.',{n:(d.n||'').split(' ')[0]||''});
   b='<div class="pbcols"><div class="pbleft">'+head+rvh+'</div><div class="pbright"><div class="pbcard"><div class="pbok">'+sv(I.check)+'<h2>'+T('Request sent')+'</h2><p>'+T('{n} will get back to you.',{n:first})+'</p>'+(PUB.sum?'<div class="pbsum">'+PUB.sum+'</div>':'')+'<div class="pbacts"><button type="button" data-pbvcf>'+sv(I.card)+T('Save contact')+'</button>'+(wa.length>=8?'<a href="https://wa.me/'+esc(wa)+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">'+sv(I.wa)+T('Message on WhatsApp')+'</a>':'')+'</div></div></div></div></div>'}
  else b='<div class="pbcols"><div class="pbleft">'+head+rvh+'</div><div class="pbright"><div class="pbcard" id="pbform"><form class="pbform" novalidate><h2>'+T('Request a test')+'</h2><p class="pbintro">'+T('Done in 1 minute. {n} will get back to you with a suggested time.',{n:first})+'</p>'+
   sec(1,T('What would you like?'),T('Choose several'))+'<div class="pbk" role="group" aria-label="'+esc(T('What would you like?'))+'">'+k.map(x=>'<button type="button" data-pbk="'+esc(x)+'" aria-pressed="'+PUB.sel.includes(x)+'"><span class="pbki">'+sv(TIC[x]||TIC.check)+'</span><span class="pbkt"><b>'+esc(tLab(x))+'</b>'+(TSUB[x]?'<small>'+T(TSUB[x])+'</small>':'')+'</span><span class="pbkc" aria-hidden="true">'+sv(I.check)+'</span></button>').join('')+'</div>'+
   sec(2,T('What is your goal?'),T('Choose several'))+'<div class="pbgrid" role="group" aria-label="'+esc(T('What is your goal?'))+'">'+GOALS.map(x=>tl('data-pbg',x[0],PUB.goals.includes(x[0]),T(x[1]),GIC[x[0]])).join('')+'</div>'+
   sec(3,T('When suits you?'),SL.length?T('Choose a free slot'):'')+(SL.length?'<div class="pbslots" role="group" aria-label="'+esc(T('Free slots'))+'">'+SL.map(z=>{const iso=z.toISOString();return '<button type="button" class="pbslot" data-pbslot="'+iso+'" aria-pressed="'+(PUB.slot===iso)+'"><small>'+esc(z.toLocaleDateString(lang(),{weekday:'short'}))+'</small><b>'+esc(z.toLocaleDateString(lang(),{day:'numeric',month:'numeric'}))+'</b><span>'+esc(z.toLocaleTimeString(lang(),{hour:'2-digit',minute:'2-digit'}))+'</span></button>'}).join('')+'</div><button type="button" class="pbalt" data-pbalt aria-expanded="'+!!PUB.alt+'">'+T('No suitable time? Give a preferred time')+sv(I.chev)+'</button>':'')+'<div class="pbwish"'+(SL.length&&!PUB.alt?' hidden':'')+'><div class="pbgrid g4" role="group" aria-label="'+esc(T('Time of day'))+'">'+WT.map(x=>tl('data-pbw1',x[0],PUB.w1===x[0],T(x[1]),GIC[x[0]])).join('')+'</div><div class="pbgrid g3" role="group" aria-label="'+esc(T('Period'))+'">'+WW.map(x=>tl('data-pbw2',x[0],PUB.w2===x[0],T(x[1]),GIC[x[0]])).join('')+'</div></div>'+
   sec(4,T('Your details'))+'<div class="pbf2"><label><span>'+T('Your name')+'</span><input name="n" autocomplete="name" required maxlength="80" placeholder="'+esc(T('First and last name'))+'"></label><label><span>'+T('How to reach you')+'</span><input name="c" autocomplete="tel" required maxlength="120" placeholder="'+esc(T('Mobile number or email'))+'"></label></div><p class="pbhint">'+T('WhatsApp, call or email – whatever you prefer.')+'</p>'+
   '<label><span>'+T('Message')+' <em>'+T('optional')+'</em></span><textarea name="m" rows="2" maxlength="600" placeholder="'+esc(T('e.g. experience, complaints, questions'))+'"></textarea></label>'+
   '<input name="hp" class="pbhp" tabindex="-1" autocomplete="off" aria-hidden="true"><label class="pbcons"><input type="checkbox" name="ok" required><span>'+T('I agree that {n} may contact me about this request.',{n:esc(d.n||T('the trainer'))})+'</span></label>'+(PUB.err?'<p class="tperr" role="alert">'+esc(PUB.err)+'</p>':'')+'<button type="submit" class="pbsend">'+T('Send request')+sv(I.chev)+'</button><p class="pbtrust">'+sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')+T('Your details only go to {n}. Free and without obligation.',{n:first})+'</p></form></div></div></div>'}
 o.innerHTML='<div class="pbwrap">'+b+'<p class="pbfoot"><a href="https://oxivo.app/" data-pbhome>'+ekgS+T('Made with Oxivo')+'</a></p></div>';pubLook(o,PUB.d&&PUB.d.look);pubPut(keep);pbProg()}
function pbProg(){const v={1:PUB.sel.length,2:PUB.goals.length,3:PUB.slot||PUB.w1||PUB.w2};document.querySelectorAll('#tpub .pbsec[data-n]').forEach(e=>e.classList.toggle('ok',!!v[e.dataset.n]))}
async function pubSend(f){const v=n=>(f.elements[n]&&f.elements[n].value||'').trim();PUB.err='';
 if(!PUB.sel.length&&(PUB.d&&PUB.d.tests||[1,2]).length>1){PUB.err=T('Please choose at least one option.')}else if(v('n').length<2){PUB.err=T('Please enter your name.')}else if(!/@.+\./.test(v('c'))&&v('c').replace(/[^\d]/g,'').length<7){PUB.err=T('Please enter an email address or phone number.')}else if(!f.elements.ok.checked){PUB.err=T('Please tick the consent box.')}
 if(PUB.err){pubR();const e=$('#tpub .tperr');if(e)e.scrollIntoView({block:'center'});return}
 const btn=f.querySelector('.pbsend');btn.disabled=true;btn.textContent=T('Sending …');
 try{const gl=PUB.goals.map(g=>T((GOALS.find(x=>x[0]===g)||[])[1]||'')).filter(Boolean),note=(gl.length?T('Goal')+': '+gl.join(', ')+(v('m')?'\n':''):'')+v('m');const r=await db('tp_req',{slug:PUB.slug,name:v('n'),contact:v('c'),test:PUB.sel.join(','),wish:wish(),note:note,hp:v('hp'),src:PUB.src||'',lang:(document.documentElement.lang||'de').slice(0,2),slot:PUB.slot||''});if(r&&r.ok){PUB.sum=[PUB.sel.length?PUB.sel.map(x=>esc(tLab(x))).join(', '):'',gl.length?esc(gl.join(', ')):'',wish()?esc(wish()):'',esc(v('c'))].filter(Boolean).join(' · ');PUB.st='sent';pubR();try{$('#tpub').scrollTo(0,0)}catch(e){}return}if(r&&r.err==='slot'&&PUB.slot){(PUB.taken=PUB.taken||[]).push(+new Date(PUB.slot));PUB.slot='';PUB.err=T('This slot was just taken – please choose another one.')}else PUB.err=r&&r.err==='rate'?T('Too many requests – please try again later.'):T('That didn’t work – please try again.')}catch(e){PUB.err=T('No connection.')}
 btn.disabled=false;btn.textContent=T('Send request');pubR()}
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest||!t.closest('#tpub'))return;
 if(t.closest('[data-pbcta]')){const f=$('#pbform');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});return}
 const sb=t.closest('[data-pbslot]');if(sb){PUB.slot=PUB.slot===sb.dataset.pbslot?'':sb.dataset.pbslot;PUB.w1='';PUB.w2='';document.querySelectorAll('#tpub [data-pbslot]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pbslot===PUB.slot)));document.querySelectorAll('#tpub [data-pbw1],#tpub [data-pbw2]').forEach(b=>b.setAttribute('aria-pressed','false'));pbProg();return}
 const al=t.closest('[data-pbalt]');if(al){PUB.alt=!PUB.alt;al.setAttribute('aria-expanded',String(PUB.alt));const w=$('#tpub .pbwish');if(w)w.hidden=!PUB.alt;return}
 const a=t.closest('[data-pbw1]');if(a){if(PUB.slot){PUB.slot='';document.querySelectorAll('#tpub [data-pbslot]').forEach(b=>b.setAttribute('aria-pressed','false'))}PUB.w1=PUB.w1===a.dataset.pbw1?'':a.dataset.pbw1;document.querySelectorAll('#tpub [data-pbw1]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pbw1===PUB.w1)));return}
 const w=t.closest('[data-pbw2]');if(w){if(PUB.slot){PUB.slot='';document.querySelectorAll('#tpub [data-pbslot]').forEach(b=>b.setAttribute('aria-pressed','false'))}PUB.w2=PUB.w2===w.dataset.pbw2?'':w.dataset.pbw2;document.querySelectorAll('#tpub [data-pbw2]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pbw2===PUB.w2)));return}
 if(t.closest('[data-pbvcf]')){const d=PUB.d||{},b=new Blob([vcf(d)],{type:'text/vcard'}),n=(d.n||'kontakt').replace(/[^\w\u00C0-\u024F-]+/g,'_')+'.vcf';
  (async()=>{try{const fl=new File([b],n,{type:'text/vcard'});if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share({files:[fl],title:d.n});return}}catch(x){if(x&&x.name==='AbortError')return}
   const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download=n;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)})();return}
},true);

function stats(){try{return (window.oxNav2&&window.oxNav2.stats&&window.oxNav2.stats())||{}}catch(e){return {}}}
function side(){const dd=$('#nvdd');if(!dd){H.classList.remove('pfsideon');return}if(!isPC()||dd.dataset.pf)return;dd.dataset.pf='1';dd.classList.add('pfside');H.classList.add('pfsideon');
 const n=myName(),r=role(),D=stats(),f=foto(),st=(v,l,k)=>'<button type="button" class="pfst" data-pfgo="'+k+'"><b>'+(v==null||v===''?'–':esc(v))+'</b><small>'+T(l)+'</small></button>';
 const S=r==='stud'||r==='doz'||r==='admin'?'':'<div class="pfsts">'+st(D.kd,'Clients','prof')+st(D.ms,'Measurements','prof')+st((+D.rtToday||0)+(+D.rtOver||0),'retests due','prof')+'</div>';
 const pn=can()?7:6,prog=(()=>{let k=f?1:0;['fn','st','loc','mail','tel'].forEach(x=>{if(meVal(x))k++});if(can()&&TP.slug)k++;return k})();
 const big=(tr()||acc().s==='admin')?'<div class="pfbig"><button type="button" data-pfvk>'+sv(I.card)+'<span>'+T('Business card')+'</span></button><button type="button" data-pfedit>'+sv(I.edit)+'<span>'+T('Edit profile')+'</span></button><button type="button" data-pfreq>'+sv(I.inbox)+'<span>'+T('Requests')+'</span><i class="pfn" data-tpn hidden></i></button></div>':'<div class="pfbig one"><button type="button" data-pfedit>'+sv(I.edit)+'<span>'+T('Edit profile')+'</span></button></div>';
 const h=document.createElement('div');h.className='pfhead';h.innerHTML='<button type="button" class="pfx" data-pfx aria-label="'+esc(T('Close'))+'">'+sv(I.x)+'</button><div class="pfme"><span class="pfav'+(r==='pro'?' gold':'')+'" data-mef>'+(f?'<img alt="" src="'+f+'">':esc(ini(n)))+'</span><div><b>'+esc(n)+(r==='pro'?' <i class="nvpro">PRO</i>':'')+'</b><small>'+esc(($('#oxtop .oxtnm small')||{}).textContent||'')+'</small></div></div>'+
  (tr()?'<button type="button" class="pfprog" data-pfedit><span>'+T('Complete profile')+' · '+prog+'/'+pn+'</span><i style="--p:'+Math.round(prog/pn*100)+'%"></i></button>':'')+S+big;
 dd.insertBefore(h,dd.firstChild);badge();if(can())load()}
function sideClose(){const dd=$('#nvdd');if(dd){const b=document.querySelector('[data-oxt="me"]');if(b)b.click();else dd.remove()}H.classList.remove('pfsideon')}

function tile(){const p=$('#nvpg');if(!p||p.hidden||p.dataset.k!=='prof'||!tr())return;const g=p.querySelector('.nvgrid');if(!g||g.querySelector('.tptile'))return;
 const c=document.createElement('button');c.type='button';c.className='tptile';c.dataset.pfreq='';c.innerHTML='<span class="tpti">'+sv(I.globe)+'</span><span><b>'+T('Trainer page and requests')+'</b><small>'+(TP.slug?'oxivo.app/#t='+esc(TP.slug):T('Clients request a test via QR code'))+'</small></span><i class="pfn" data-tpn hidden></i>'+sv(I.chev);
 const sts=g.querySelector('.nvstats');const card=g.querySelector('.mecard,.nvdark');(sts&&sts.parentElement===g?sts:card||g.firstChild).insertAdjacentElement('afterend',c);badge()}

let PVQ=0,PVN=0,PVS='front';
async function pv(){const im=$('#meov .pfprev img');if(!im||!window.oxMe||!window.oxMe.cardCanvas)return;const n=++PVN;
 try{const st=PVS==='story'&&window.oxMe.storyCanvas,c=st?await window.oxMe.storyCanvas():await window.oxMe.cardCanvas(PVS==='back'?'back':'front');if(n!==PVN)return;
  const r=c.width/c.height,pf=im.closest('.pfprev');if(pf){pf.dataset.pfo=r<.7?'story':r<1?'hoch':'quer'}im.src=c.toDataURL('image/png');
  let v={};try{v=(JSON.parse(localStorage.getItem('oxivo-me')||'{}').vk)||{}}catch(x){}const inf=$('#meov .pfinf');if(inf){inf.textContent=(PVS==='story'?T('Story 1080 × 1920'):(v.o==='h'?T('Portrait'):T('Landscape'))+' · '+(window.oxMe.vkN?window.oxMe.vkN():'Oxivo'))}
 }catch(e){}}
function wide(){const o=$('#meov');if(!o||!isPC()||o.classList.contains('pfwide')||!tr())return;const w=o.querySelector('.mew');if(!w)return;o.classList.add('pfwide');
 const a=document.createElement('aside');a.className='pfprev';a.innerHTML='<div class="pfseg" role="tablist">'+[['front',T('Front')],['back',T('Back')],['story',T('Story')]].map(x=>'<button type="button" role="tab" data-pfside="'+x[0]+'" aria-selected="'+(PVS===x[0])+'">'+x[1]+'</button>').join('')+'</div><div class="pfstage"><img alt="'+esc(T('Business card'))+'"></div><small><b class="pfinf"></b> · '+T('updates as you type')+'</small><button type="button" data-pfvk2>'+sv(I.card)+T('Open business card')+'</button><button type="button" class="sec" data-pfreq>'+sv(I.globe)+T('Trainer page and requests')+'</button>';
 const hd=w.querySelector('.mehd');if(hd)hd.insertAdjacentElement('afterend',a);else w.appendChild(a);pv()}
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#meov.pfwide [data-mek]')){clearTimeout(PVQ);PVQ=setTimeout(pv,350)}});
document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#meov.pfwide')){clearTimeout(PVQ);PVQ=setTimeout(pv,250)}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#meov [data-pfside]');if(!b)return;PVS=b.dataset.pfside;b.parentNode.querySelectorAll('[data-pfside]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));pv()});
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
 if(t.closest('#tpwz [data-tpshare],#tpin [data-tpshare2]')){share(url()+'&s=l');return}
 if(t.closest('[data-tpsig]')){wizClose();sigOpen();return}if(t.closest('#tpsig [data-sigcp]')){sigCopy(true);return}if(t.closest('#tpsig [data-sigtx]')){sigCopy(false);return}{const v=t.closest('#tpsig [data-sigv]');if(v){try{localStorage.setItem('oxivo-sigv',v.dataset.sigv)}catch(e){}const pv=$('#tpsig .tpsigpv');if(pv)pv.innerHTML=sigHTML();document.querySelectorAll('#tpsig [data-sigv]').forEach(b=>b.setAttribute('aria-pressed',String(b===v)));return}}if(t.closest('#tpsig [data-sigx]')||t.id==='tpsig'){$('#tpsig').remove();if(!$('.tpov'))H.classList.remove('tpon');return}
 if(t.closest('#tpwz [data-tpcopy]')){copy(url()+'&s=l');return}
 if(t.closest('#tpwz [data-tpview]')){window.open(url(),'_blank','noopener');return}
 if(t.closest('#tpwz [data-tpvk]')){wizClose();try{const g=me();g.vk=Object.assign({},g.vk||{},{m:'a'});g.u=Date.now();localStorage.setItem(LSME,JSON.stringify(g));window.oxMe&&window.oxMe.card()}catch(x){}return}
 if(t.closest('#tpin [data-tpsetup]')){inClose();wizOpen();return}
 const fl=t.closest('#tpin [data-tpflt]');if(fl){IN.f=fl.dataset.tpflt;inR();return}
 const sa=t.closest('#tpin [data-tpsta]');if(sa){const li=sa.closest('[data-tpid]');if(!li)return;if(sa.dataset.tpsta==='ok'){IN.acc=li.dataset.tpid;IN.ad=tomorrow();{const xs=(IN.list||[]).find(y=>y.id===li.dataset.tpid);if(xs&&xs.slot){const z=new Date(xs.slot);if(!isNaN(z)){IN.ad=z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0');IN.at=String(z.getHours()).padStart(2,'0')+':'+String(z.getMinutes()).padStart(2,'0')}}}inR();return}setSta(li.dataset.tpid,sa.dataset.tpsta);return}
 const ao=t.closest('#tpin [data-tpopt]');if(ao&&!ao.disabled){const k=ao.dataset.tpopt;IN.o[k]=IN.o[k]?0:1;ao.setAttribute('aria-pressed',String(!!IN.o[k]));return}
 if(t.closest('#tpin [data-tpaccx]')){IN.acc=null;inR();return}
 if(t.closest('#tpin [data-tpaccok]')){accGo(IN.acc);return}
 const ms=t.closest('#tpin [data-tpmsg]');if(ms){const li=ms.closest('[data-tpid]'),x=li&&(IN.list||[]).find(y=>y.id===li.dataset.tpid);if(x)sendMsg(x,'','');return}
 const kd=t.closest('#tpin [data-tpkd]');if(kd){const li=kd.closest('[data-tpid]');if(li)asKunde(li.dataset.tpid);return}
 const pk=t.closest('#tpub [data-pbk]');if(pk){const v=pk.dataset.pbk,i=PUB.sel.indexOf(v);if(i>=0)PUB.sel.splice(i,1);else PUB.sel.push(v);pk.setAttribute('aria-pressed',String(i<0));return}
 const pg=t.closest('#tpub [data-pbg]');if(pg){const v=pg.dataset.pbg,i=PUB.goals.indexOf(v);if(i>=0)PUB.goals.splice(i,1);else PUB.goals.push(v);pg.setAttribute('aria-pressed',String(i<0));return}
},true);
document.addEventListener('input',e=>{const a=e.target.closest&&e.target.closest('#tpin [data-tpad],#tpin [data-tpat]');if(a){if(a.dataset.tpad!==undefined)IN.ad=a.value;else IN.at=a.value}});
document.addEventListener('change',e=>{const t=e.target;if(!t.closest)return;const o=t.closest('#tpwz [data-tpo]');if(o){mePut({[o.dataset.tpo]:o.checked?1:0});return}
 const r=t.closest('#tpwz .tpslr');if(r){const i=+r.dataset.i;wzList('tpsl',a=>{a[i]={d:+r.querySelector('[data-tpsld]').value,t:r.querySelector('[data-tpslt]').value||'18:00'}});return}
 const v=t.closest('#tpwz .tprvr');if(v){const i=+v.dataset.i;wzList('tprv',a=>{a[i]={t:v.querySelector('[data-tprvt]').value,n:v.querySelector('[data-tprvn]').value,ok:v.querySelector('[data-tprvok]').checked}});return}
 const f=t.closest('#tpwz [data-tpimg]');if(f&&f.files&&f.files[0]){const k=f.dataset.tpimg;imgFit(f.files[0],k==='tpstl'?480:1200,k==='tpstl'?200:480,k==='tpstl'?'contain':'cover').then(u=>{if(!u){toast(T('Image could not be read'));return}mePut({[k]:u});wzRe('st')})}});
document.addEventListener('input',e=>{const v=e.target.closest&&e.target.closest('#tpwz .tprvr');if(v){const i=+v.dataset.i;wzList('tprv',a=>{a[i]={t:v.querySelector('[data-tprvt]').value,n:v.querySelector('[data-tprvn]').value,ok:v.querySelector('[data-tprvok]').checked}})}});
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest||!t.closest('#tpwz'))return;
 if(t.closest('[data-tpsladd]')){wzList('tpsl',a=>{const l=a[a.length-1];a.push(l?{d:l.d,t:l.t}:{d:1,t:'18:00'})});wzRe('sl');return}
 const x=t.closest('[data-tpslx]');if(x){const i=+x.closest('.tpslr').dataset.i;wzList('tpsl',a=>a.splice(i,1));wzRe('sl');return}
 if(t.closest('[data-tprvadd]')){wzList('tprv',a=>a.push({t:'',n:'',ok:false}));wzRe('rv');return}
 const y=t.closest('[data-tprvx]');if(y){const i=+y.closest('.tprvr').dataset.i;wzList('tprv',a=>a.splice(i,1));wzRe('rv');return}
 const z=t.closest('[data-tpimgx]');if(z){mePut({[z.dataset.tpimgx]:''});wzRe('st');return}});
document.addEventListener('input',e=>{const s=e.target.closest&&e.target.closest('#tpwz [data-tpslug]');if(s){const v=slugOf(s.value);WZ.slug=v;WZ.err='';const pb=$('#tpwz [data-tpdone]');if(pb&&v!==TP.slug){wizR();const i=$('#tpwz [data-tpslug]');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}}});
document.addEventListener('click',e=>{if(e.target&&e.target.closest&&e.target.closest('#tpub form'))requestAnimationFrame(pbProg)});
document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('#tpub form');if(f){e.preventDefault();pubSend(f)}},true);
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('#tpsig')){e.preventDefault();e.stopImmediatePropagation();$('#tpsig').remove();if(!$('.tpov'))H.classList.remove('tpon');return}if($('#tpwz')){e.preventDefault();e.stopImmediatePropagation();wizClose()}else if($('#tpin')){e.preventDefault();e.stopImmediatePropagation();inClose()}},true);
window.addEventListener('hashchange',pubCheck);window.addEventListener('hashchange',()=>tpinRoute(0));
pubCheck();setTimeout(()=>tpinRoute(0),800);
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
  ss('oxivo-demo-mem',JSON.stringify(mem));ss('oxivo-demo','1');location.reload()}).catch(function(){toast('Sample data could not be loaded.')})}
function pub(){return ss('oxivo-demo-pub')==='1'}
function demoEnd(){['oxivo-demo','oxivo-demo-mem','oxivo-demo-pub','oxivo-demo-t','oxivo-demo-fa'].forEach(function(k){ss(k,null)});location.reload()}
function demoReset(){ss('oxivo-demo-mem',null);demoStart()}
function badge(){var b=$('oxdemob');if(!demoOn()){if(b)b.remove();return}if(b)return;b=document.createElement('div');b.id='oxdemob';b.setAttribute('role','status');
 b.innerHTML='<b>Demo</b><span>Sample data · nothing is saved</span><button type="button" data-adt="fastart">Procedure</button><button type="button" data-adt="demoend">End</button>';document.body.appendChild(b)}

function chk(){var L=[],add=function(n,ok,d){L.push([n,ok,d])};
 var on=navigator.onLine!==false;add('Internet',on,on?'connected':'offline');
 var st=false;try{localStorage.setItem('oxivo-adt-t','1');st=localStorage.getItem('oxivo-adt-t')==='1';localStorage.removeItem('oxivo-adt-t')}catch(e){}add('Storage on the device',st,st?'works':'blocked (private mode?)');
 var sw=!!(navigator.serviceWorker&&navigator.serviceWorker.controller);add('Usable without internet',sw,sw?'Offline copy active':'no offline copy yet');
 var nat=false;try{nat=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())}catch(e){}
 var iap=false;try{iap=!!(window.oxIap&&window.oxIap())}catch(e){}add('Apple purchase',iap||!nat,iap?'available':nat?'not available':'Web: purchase by card');
 var pn=window.Notification?Notification.permission:'';add('Notifications',pn==='granted'||nat,nat?'iPhone app: check in Settings':pn==='granted'?'allowed':pn==='denied'?'blocked':'not allowed yet');
 add('Language',true,({de:'Deutsch',en:'English',fr:'Français'})[LG]||LG);
 var P=[['Protocol (PDF)','media/Protokoll_PWC.pdf'],['Short protocol (1 page)',LG==='en'?'media/Short_protocol_pwc_EN.pdf':LG==='fr'?'media/Protocole_court_pwc_FR.pdf':'media/Kurzprotokoll_PWC.pdf'],['Sample data','media/demo/demo-seed.json']];
 return Promise.all(P.map(function(p){return fetch(p[1],{method:'GET',cache:'no-store'}).then(function(r){return r.ok}).catch(function(){return false})})).then(function(R){
  P.forEach(function(p,i){add(p[0],R[i],R[i]?'loads':'does not load')});
  var db=typeof window.oxDB==='function';add('Cloud',db,db?(window.oxDB.__demo?'Demo: read only':'ready'):'not ready');return L})}

function buySim(){var o=$('adtsim');if(o)o.remove();o=document.createElement('div');o.id='adtsim';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Purchase simulation');
 var steps=[
  ['Christmas offer','3 months of Pro free','This is how the card looks on the login. The person taps «Redeem with Apple».','Redeem with Apple'],
  ['App Store','Redeem offer code','Apple shows its own window with the code. The person confirms with their Apple ID.','Confirm redemption'],
  ['Back in Oxivo','Activating subscription …','The app fetches the subscription from Apple and signs the person in. No extra question appears.','Continue'],
  ['Welcome to Oxivo Pro','Your subscription is active','Personal access code for other devices: DEMO-PRO. Free for 3 months, then it renews via the Apple ID.','Done']];
 var i=0;function draw(){var s=steps[i];o.innerHTML='<div class="adtsb"><div class="adtsh"><small>Simulation · step '+(i+1)+' of '+steps.length+'</small><button type="button" class="adtx" data-adt="simx" aria-label="Close">'+ic('x')+'</button></div><div class="adtsc"><small>'+E(s[0])+'</small><b>'+E(s[1])+'</b><p>'+E(s[2])+'</p></div><div class="adtsd">'+steps.map(function(_,j){return '<i'+(j<=i?' class="on"':'')+'></i>'}).join('')+'</div><button type="button" class="adtgo" data-adt="simnext">'+E(s[3])+'</button><p class="adtnote">View only: no Apple purchase, nothing is saved.</p></div>'}
 o.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-adt]');if(!b)return;if(b.dataset.adt==='simnext'){if(++i>=steps.length){o.remove();return}draw()}if(b.dataset.adt==='simx')o.remove()});
 draw();document.body.appendChild(o)}

function close(){var o=$('adtv');if(o)o.remove();H.classList.remove('adton')}
function go(h){close();try{var p=$('nvpg');if(p&&!p.hidden){p.hidden=true;H.classList.remove('nvpgon')}}catch(e){}location.hash=h}
function clickNew(attr,val){var b=document.createElement('button');b.setAttribute(attr,val||'');b.hidden=true;document.body.appendChild(b);b.click();setTimeout(function(){b.remove()},500)}
var TC=[
 ['Test page in 4 steps','PWC test: measurements, calculate yourself, result, flashcards',function(){go('#pwc')}],
 ['Short protocol (1 page)','PDF of the PWC test on one A4 page',function(){go('#pwc');setTimeout(function(){var b=document.querySelector('#v-pwc [data-dl="k1_pwc"]');if(b)b.click()},900)}],
 ['Flashcards with key fact','Cooper test: the key fact appears after the answer',function(){close();try{cardsHome()}catch(e){}setTimeout(function(){var c=$('cards');if(!c)return;var b=document.createElement('button');b.dataset.ckt='cooper';b.hidden=true;c.appendChild(b);b.click()},400)}],
 ['View client app','Pick a person and see the app as they do',function(){close();clickNew('data-nvkz')}],
 ['Share result (image)','Story image with value and «Tested at»',function(){share()}],
 ['Business card','Card, Insta story and client login',function(){close();try{window.oxMe&&window.oxMe.card()}catch(e){}}],
 ['Show rank-up','Animation for each rank without changing points',function(){close();try{window.oxRkShow&&window.oxRkShow.demo()}catch(e){}}],
 ['Introduction','Tour of the app',function(){close();try{window.oxIntro&&window.oxIntro()}catch(e){}}],
 ['What’s new','All news from the last few days',function(){close();clickNew('data-news')}]];
function share(){var M=[];try{M=(window.msAll&&msAll())||[]}catch(e){}var m=M.filter(function(x){return x&&x.snap&&x.snap.big}).slice(-1)[0];
 if(!m||!window.oxKzShare){toast(demoOn()?'No measurement available.':'No measurement available. Tip: start demo mode.');return}
 var big=String(m.snap.big).split(' · '),d=String(m.d||'').split('-').reverse().join('.');
 var cv=window.oxKzShare.draw({t:m.snap.title,v:big[0],r:big.slice(1).join(' · '),d:d,dl:''});
 var o=document.createElement('div');o.id='adtsim';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
 o.innerHTML='<div class="adtsb adtimg"><div class="adtsh"><small>Share result · preview</small><button type="button" class="adtx" data-adt="simx" aria-label="Close">'+ic('x')+'</button></div><img alt="Result image preview"></div>';
 o.querySelector('img').src=cv.toDataURL('image/png');o.addEventListener('click',function(e){if(e.target===o||(e.target.closest&&e.target.closest('[data-adt="simx"]')))o.remove()});document.body.appendChild(o)}

var CLX=/^(Schliessen|Close|Fermer)$/;function closers(){[].slice.call(document.querySelectorAll('button[aria-label]')).forEach(function(b){if(!CLX.test(b.getAttribute('aria-label')||'')||b.closest('#adtfa,#adtv')||!b.getClientRects().length)return;var f=b.closest('[role=dialog],[aria-modal]');if(!f||f===document.body)return;try{b.click()}catch(e){}})}
function dismiss(){var s=$('adtsim');if(s)s.remove();closers();for(var k=0;k<2;k++){try{document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))}catch(e){}}try{var p=$('nvpg');if(p&&!p.hidden){p.hidden=true;H.classList.remove('nvpgon')}}catch(e){}}
function home(){dismiss();try{if(window.oxNav2&&window.oxNav2.go){window.oxNav2.go('home');return}}catch(e){}location.hash='#'}
var FA=[
 ['Overview','Everything at a glance: start a test, latest measurements and appointments.',function(){home()}],
 ['Open client','Laura Beispiel with all measurements and progress.',function(){home();setTimeout(function(){try{profOpen('Laura Beispiel')}catch(e){}},300)}],
 ['Perform test','PWC test in 4 steps: measurements, calculate yourself, result and flashcards.',function(){dismiss();location.hash='#pwc'}],
 ['Protocol on paper','Short protocol on one page, to print for the test.',function(){dismiss();location.hash='#pwc';setTimeout(function(){var b=document.querySelector('#v-pwc [data-dl="k1_pwc"]');if(b)b.click()},900)}],
 ['Lifestyle','Questionnaire on sleep, nutrition, activity and stress with a report.',function(){dismiss();try{window.oxErnGo&&window.oxErnGo()}catch(e){}}],
 ['Client app','This is how the person sees their results on their own phone.',function(){dismiss();clickNew('data-nvkz')}],
 ['Business card','Card and Insta story with your own logo, for new clients.',function(){dismiss();try{window.oxMe&&window.oxMe.card()}catch(e){}}],
 ['Done','Oxivo is available for trainers, studios and schools.',function(){home()}]];
function faIdx(){var v=ss('oxivo-demo-fa');return v==null||v==='x'?-1:Math.max(0,Math.min(FA.length-1,+v||0))}
function faDraw(run){var i=faIdx(),o=$('adtfa');if(i<0||!demoOn()){if(o)o.remove();if(H.classList.contains('adtfaon'))H.classList.remove('adtfaon');return}
 if(!o){o=document.createElement('div');o.id='adtfa';o.setAttribute('role','region');o.setAttribute('aria-label','Demo walkthrough');document.body.appendChild(o)}
 if(!H.classList.contains('adtfaon'))H.classList.add('adtfaon');
 var f=FA[i],last=i===FA.length-1;
 o.innerHTML='<div class="adtfh"><small>Demo walkthrough · '+(i+1)+' / '+FA.length+'</small><span class="adtfd">'+FA.map(function(_,j){return '<i'+(j<=i?' class="on"':'')+'></i>'}).join('')+'</span><button type="button" class="adtx" data-adt="fax" aria-label="Close">'+ic('x')+'</button></div>'+
  '<b>'+E(f[0])+'</b><p>'+E(f[1])+'</p><div class="adtfb">'+
  '<button type="button" class="adtfs" data-adt="faback"'+(i?'':' disabled')+'>'+ic('back')+'<span>Back</span></button>'+
  (last?(pub()?'<button type="button" class="adtfp" data-adt="demoend"><span>End demo</span></button>':'<button type="button" class="adtfp" data-adt="fax"><span>Done</span></button>'):'<button type="button" class="adtfp" data-adt="fanext"><span>Continue</span>'+ic('next')+'</button>')+'</div>';
 if(run){try{f[2]()}catch(e){}}}
function faGo(i){ss('oxivo-demo-fa',String(i));faDraw(true)}
function faStart(){close();if(!demoOn()){ss('oxivo-demo-fa','0');demoStart();return}faGo(0)}

var ERRS=[];window.addEventListener('error',function(e){ERRS.push(String(e&&e.message||'Error'))});window.addEventListener('unhandledrejection',function(e){ERRS.push(String(e&&e.reason&&e.reason.message||e&&e.reason||'Error'))});
function runAll(){close();var R=[],j=0,bx=document.createElement('div');bx.id='adtrun';bx.setAttribute('role','status');document.body.appendChild(bx);
 function step(){if(j>=TC.length){bx.remove();dismiss();location.hash='#';setTimeout(function(){open();var t=$('adtall');if(!t)return;var bad=R.filter(function(x){return !x[1]}).length;
   t.innerHTML='<p class="adtsum '+(bad?'bad':'ok')+'">'+(bad?bad+' with errors':'All '+R.length+' without errors')+'</p>'+R.map(function(x){return '<div class="adtc '+(x[1]?'ok':'bad')+'"><i>'+ic(x[1]?'check':'x')+'</i><b>'+E(x[0])+'</b><span>'+E(x[1]?'opens':x[2])+'</span></div>'}).join('')},400);return}
  var t=TC[j],e0=ERRS.length;bx.textContent='Checking '+(j+1)+' of '+TC.length+' · '+t[0];
  try{t[2]()}catch(x){ERRS.push(String(x&&x.message||x))}
  setTimeout(function(){var er=ERRS.slice(e0);R.push([t[0],!er.length,er.length?er[0].slice(0,60):'']);dismiss();try{var c=$('cards');if(c&&!c.hidden&&c.classList.contains('open'))c.classList.remove('open')}catch(x){}j++;setTimeout(step,350)},1700)}
 step()}

function dev(u){u=String(u||'');return /iPad/.test(u)?'iPad':/iPhone/.test(u)?'iPhone':/Android/.test(u)?'Android':/Mac OS/.test(u)?'Mac':/Windows/.test(u)?'Windows':'Equipment'}
var MX=140,PG=20,RL={stud:'Students',doz:'Lecturers',coach:'Trainer',admin:'Admin',all:'Trainer'};
function errs(){var t=$('adterr');if(!t)return;var A=window.oxAcc&&window.oxAcc();if(!A||!window.oxDB){t.innerHTML='<p class="adtnote">Not available.</p>';return}
 t.innerHTML='<p class="adtnote">Loading …</p>';
 window.oxDB('admin_errors',{p:A.c}).then(function(L){L=Array.isArray(L)?L:[];var since=Date.now()-864e5,O=L.filter(function(x){return !x.done&&!/^feedback/.test(x.src||'')}),N=O.filter(function(x){return Date.parse(x.created_at)>=since});
  var t2=$('adterr');if(!t2)return;
  if(!N.length){t2.innerHTML='<p class="adtsum ok">No new errors in the last 24 hours</p>'+(O.length?'<p class="adtnote">Open in total: '+O.length+'</p>':'');return}
  t2.innerHTML='<p class="adtsum bad">'+N.length+' new errors in 24 hours</p>'+N.slice(0,8).map(function(x){var d=new Date(x.created_at),hh=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2),pg=String(x.url||'').split('#')[1]||'';
   return '<div class="adte"><div><b>'+E(hh)+'</b><span>'+E(RL[x.role]||x.role||'')+' · '+E(dev(x.ua))+(pg?' · #'+E(pg.slice(0,PG)):'')+'</span></div><p>'+E(String(x.msg||'').slice(0,MX))+'</p></div>'}).join('')+(N.length>8?'<p class="adtnote">More in the admin cockpit</p>':'')
 }).catch(function(){var t3=$('adterr');if(t3)t3.innerHTML='<p class="adtnote">Could not be loaded.</p>'})}

function demoLink(){var u=location.origin+location.pathname+'#demo';
 var msg='Try Oxivo, no sign-in, with sample data: '+u;
 if(navigator.share){navigator.share({title:'Oxivo Demo',text:msg}).catch(function(){})}
 else{try{navigator.clipboard.writeText(u).then(function(){toast('Link copied')},function(){toast(u)})}catch(e){}}}

var PLP=null;function needPL(){if(window.PDFLib)return Promise.resolve();return PLP||(PLP=new Promise(function(ok,no){var x=document.createElement('script');x.src='media/pdflib.js';x.onload=ok;x.onerror=function(){PLP=null;no()};document.head.appendChild(x)}))}
var WM='DEMO',WF='Oxivo demo version · not for real tests · oxivo.app';
function stamp(b){return needPL().then(function(){return b.arrayBuffer()}).then(function(ab){return PDFLib.PDFDocument.load(ab,{ignoreEncryption:true})}).then(function(doc){var L=PDFLib;return doc.embedFont(L.StandardFonts.HelveticaBold).then(function(F){
  doc.getPages().forEach(function(p){var W=p.getWidth(),Hh=p.getHeight(),sz=Math.min(W,Hh)/3.2,w=F.widthOfTextAtSize(WM,sz),a=Math.atan2(Hh,W),c=Math.cos(a),si=Math.sin(a);
   p.drawText(WM,{x:W/2-(w/2)*c+(sz*0.35)*si,y:Hh/2-(w/2)*si-(sz*0.35)*c,size:sz,font:F,color:L.rgb(.70,.16,.25),opacity:.16,rotate:L.radians(a)});
   var fs=9,fw=F.widthOfTextAtSize(WF,fs);p.drawText(WF,{x:(W-fw)/2,y:10,size:fs,font:F,color:L.rgb(.70,.16,.25),opacity:.9})});
  return doc.save()})}).then(function(u8){return new Blob([u8],{type:'application/pdf'})}).catch(function(){return b})}
if(pub()){(function(){var cur=window.oxPdfView;var wrapF=function(f){if(typeof f!=='function'||f.__wm)return f;var g=function(b,n){var self=this,args=arguments;if(!(b instanceof Blob))return f.apply(self,args);stamp(b).then(function(sb){f.call(self,sb,n)})};g.__wm=1;return g};
 try{Object.defineProperty(window,'oxPdfView',{configurable:true,get:function(){return cur},set:function(v){cur=wrapF(v)}});cur=wrapF(cur)}catch(e){}})()}

function row(n,t,s,attr,cls){return '<button type="button" class="adtr'+(cls?' '+cls:'')+'" '+attr+'><span class="adti">'+ic(n)+'</span><span class="adtt"><b>'+E(t)+'</b><small>'+E(s)+'</small></span></button>'}
function open(){if(!adm()){toast('Admin only.');return}close();var o=document.createElement('div');o.id='adtv';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Test and present');H.classList.add('adton');
 var dOn=demoOn(),pOn=presOn();
 o.innerHTML='<div class="adtin"><div class="adth"><div><small>Admin</small><h2>Test and present</h2></div><button type="button" class="adtx" data-adt="x" aria-label="Close">'+ic('x')+'</button></div>'+
  '<section class="adtg"><h3>Mode</h3>'+
   row('demo','Demo mode',dOn?'Active · sample data, nothing is saved':'Load sample clients and measurements, your own data stays untouched','data-adt="demo" role="switch" aria-checked="'+dOn+'"','sw'+(dOn?' on':''))+
   (dOn?row('reset','Reset sample data','Everything as at the start of the demo','data-adt="demoreset"'):'')+
   row('pres','Presentation mode',pOn?'Active · tips and notifications hidden':'Hides tips, «What’s new», points cards and the admin chip','data-adt="pres" role="switch" aria-checked="'+pOn+'"','sw'+(pOn?' on':''))+
   row('route','Demo walkthrough','8 steps with sample data, from the overview to the business card','data-adt="fastart"')+
   row('link','Share demo link','For others to view: no sign-in, sample data, valid for 1 hour','data-adt="dlink"')+
  '</section>'+
  '<section class="adtg"><h3>Check</h3>'+row('all','Check everything','Opens all new features one after another and reports errors','data-adt="all"')+'<div id="adtall"></div>'+row('dev','Device check','Internet, storage, PDFs, Apple purchase, notifications','data-adt="chk"')+'<div id="adtchk"></div>'+row('cart','Simulate redeeming with Apple','Christmas offer until Pro is active, without a real purchase','data-adt="sim"')+row('bug','Latest app errors','Reports from the last 24 hours with device and role','data-adt="err"')+'<div id="adterr"></div>'+'</section>'+
  '<section class="adtg"><h3>Try new features</h3>'+TC.map(function(x,j){return row('play',x[0],x[1],'data-adt="tc" data-adtc="'+j+'"')}).join('')+'</section></div>';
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
 if(a==='chk'){var t=$('adtchk');if(t)t.innerHTML='<p class="adtnote">Checking …</p>';chk().then(function(L){var t2=$('adtchk');if(!t2)return;var bad=L.filter(function(x){return !x[1]}).length;
   t2.innerHTML='<p class="adtsum '+(bad?'bad':'ok')+'">'+(bad?bad+' point'+(bad>1?'e':'')+' check':'All set')+'</p>'+L.map(function(x){return '<div class="adtc '+(x[1]?'ok':'bad')+'"><i>'+ic(x[1]?'check':'x')+'</i><b>'+E(x[0])+'</b><span>'+E(x[2])+'</span></div>'}).join('')});return}
 if(a==='tc'){var j=+b.dataset.adtc;try{TC[j][2]()}catch(x){toast('Could not be opened.')}return}},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var s=$('adtsim');if(s){s.remove();e.stopImmediatePropagation();return}if($('adtv')){close();e.stopImmediatePropagation()}}},true);
function ckBtn(){var h=document.querySelector('#ckv .ckhd');if(!h||h.querySelector('[data-adtools]'))return;var b=document.createElement('button');b.type='button';b.className='adtck';b.setAttribute('data-adtools','');b.innerHTML=ic('play')+'<span>Test</span>';var x=h.querySelector('[data-ckx]');h.insertBefore(b,x||null)}
var tm=0;new MutationObserver(function(){if(tm)return;tm=setTimeout(function(){tm=0;ckBtn();badge();if(demoOn()&&faIdx()>=0&&!$('adtfa'))faDraw(false)},120)}).observe(document.body,{childList:true});
badge();if(demoOn()&&faIdx()>=0)setTimeout(function(){faDraw(true)},1800);window.oxAdTools=open;window.oxAdT={chk:chk,buySim:buySim,share:share,demoOn:demoOn,presOn:presOn,TC:TC,FA:FA,stamp:stamp,faGo:faGo,runAll:runAll,errs:errs,ERRS:ERRS};
})();/*<ADTJS*/
;/*SIMQJS>*/(function(){

var $=function(i){return document.getElementById(i)},SQ=window.__SQ=null,TN={astrand:'a',pwc:'p',conconi:'c',gehtest:'g',laktat:'l',ukk:'u',cooper:'k'};
var NM={astrand:'Åstrand-Ryhming test',pwc:'PWC-Test',conconi:'Conconi test',gehtest:'6-minute walk test',laktat:'Incremental lactate test',ukk:'UKK-Walkingtest (2 km)',cooper:'Cooper-Test (12 min)'};function NMf(t){return NM[t]||t}
var css=document.createElement('style');css.textContent=
'.simwrap.beamer .keys{display:none!important}'+
'.sqsel{margin:18px 0 4px;padding:16px;border-radius:18px;background:rgb(255 255 255/.06);border:1px solid rgb(255 255 255/.14)}.sqsel>b{display:block;font-size:18px}.sqsel>small{display:block;opacity:.75;margin:4px 0 12px;font-size:14px}'+
'.sqtests{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.sqtests button{min-height:48px;border-radius:14px;border:1px solid rgb(255 255 255/.25);background:rgb(255 255 255/.08);color:inherit;font:inherit;font-weight:700;font-size:14px;cursor:pointer;padding:6px 10px}.sqtests button:hover{background:rgb(255 255 255/.16)}'+
'.sqsel label{display:flex;justify-content:flex-start;text-align:left;gap:8px;align-items:center;margin-top:10px;font-size:14px}.sqsel select{font:inherit;min-height:40px;border-radius:10px;padding:0 8px}'+
'#bq.sqmode [data-bqtopic],#bq.sqmode .bqkey{display:none!important}'+
'.sqq,.sqrev{position:absolute;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:24px;background:rgb(10 10 12/.78)}.simwrap:not(.beamer) .sqq,.simwrap:not(.beamer) .sqrev{position:fixed;z-index:9000}'+
'.sqbox{width:min(980px,100%);max-height:100%;overflow:auto;background:var(--bg,#fff);color:var(--ink,#141414);border-radius:24px;padding:clamp(18px,3vw,36px);box-shadow:0 20px 60px rgb(0 0 0/.4)}'+
'.sqbox h3{margin:0 0 6px;font-size:clamp(14px,1.6vw,18px);text-transform:uppercase;letter-spacing:.06em;opacity:.6}.sqbox .sqqp{margin:0 0 6px;font-size:clamp(20px,2.6vw,34px);font-weight:700;line-height:1.25}.sqbox .sqqh{margin:0 0 16px;font-size:clamp(18px,2.2vw,28px)}'+
'.sqo{display:grid;grid-template-columns:repeat(2,minmax(0px,1fr));gap:10px}@media(max-width:620px){.sqo{grid-template-columns:1fr}}.sqo div{display:flex;gap:12px;align-items:center;min-height:64px;padding:12px 16px;border-radius:16px;border:2px solid var(--line,#ddd);font-size:clamp(16px,1.9vw,24px);font-weight:600}.sqo i{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--ink,#141414);color:var(--bg,#fff);font-style:normal;font-weight:800}'+
'.sqo div.ok{border-color:#2f8f4e;background:#e7f6ec;color:#173d24}.sqo div.ok i{background:#2f8f4e;color:#fff}.sqo div.no{opacity:.45}.sqx{margin:14px 0 0;font-size:clamp(16px,1.8vw,22px);line-height:1.4}'+
'.sqb{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.sqb button{min-height:52px;padding:0 20px;border-radius:14px;border:1px solid var(--line,#ccc);background:transparent;color:inherit;font:inherit;font-weight:700;font-size:16px;cursor:pointer}.sqb button.main{background:var(--ink,#141414);color:var(--bg,#fff);border-color:transparent}'+
'.sqrl{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}.sqrl li{padding:12px 16px;border-radius:14px;background:var(--card,#f3f3f1);font-size:clamp(16px,1.9vw,24px);line-height:1.35}.sqrl li.ok{background:#e7f6ec;color:#173d24}.sqrl li.no{background:#fde8e6;color:#5c1a14}'+
'.sqbeob{display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:14px;text-align:left}.sqbeob input{width:20px;height:20px;flex:none;margin-top:1px}.sqtests button[disabled]{opacity:.35;cursor:default}'+
'.sbv{position:absolute;inset:0;z-index:5;background:#e9eaec;overflow:hidden}.sbv video{position:absolute;inset:0;opacity:0;transition:opacity .45s ease}.sbv video.on{opacity:1}.sbv video{width:100%;height:100%;object-fit:cover;display:block}'+
'.sbq{position:absolute;right:14px;bottom:14px;z-index:30;min-height:44px;padding:0 16px;border-radius:999px;border:0;background:rgb(20 20 22/.7);color:#fff;font:inherit;font-weight:700;cursor:pointer}'+
'.sqo.mul div{border-style:dashed}'+
'.simwrap.beamer .spark svg{height:9vh;margin-top:1vh}.simwrap.beamer .spark path{stroke-width:3;stroke:#c0392b}'+
'.sbtr{position:absolute;left:14px;top:14px;z-index:6;padding:6px 14px;border-radius:999px;background:rgb(20 20 22/.72);color:#fff;font-size:clamp(14px,1.3vw,20px);font-weight:800;letter-spacing:.02em;pointer-events:none}.sbtr[hidden]{display:none}'+
'.simwrap.beamer .sbal{font-size:clamp(15px,1.3vw,20px);min-height:48px;padding:0 18px}.simwrap.beamer .sbal b{font-size:clamp(20px,1.8vw,28px)}'+
'.sqrol .sqrg b{font-size:clamp(20px,1.9vw,30px)}.sqrol .sqrg small{font-size:clamp(14px,1.15vw,18px)}.sqrol .sqrg p{font-size:clamp(18px,1.6vw,26px);font-weight:700}.sqrol .sqqh{font-size:clamp(16px,1.4vw,22px)}'+
'html body #sq.sqal h3{font-size:clamp(19px,5.2vw,24px)!important;text-transform:none!important;letter-spacing:0!important;line-height:1.3!important}'+
'.simwrap.beamer .sqrev .sqrl{max-height:56vh;overflow:auto}'+
'#simrc{position:fixed;inset:0;z-index:9600;overflow:auto;background:var(--bg,#fff);color:var(--ink,#141414)}#simrc .rcw{max-width:520px;margin:0 auto;padding:max(14px,env(safe-area-inset-top)) 18px max(24px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}#simrc .rch{display:flex;align-items:center;justify-content:space-between;min-height:48px}#simrc .rch b{font-size:22px}#simrc .rcx{width:44px;height:44px;border-radius:50%;border:1px solid var(--line,#ddd);background:var(--card,#f3f3f1);color:inherit;font-size:24px;line-height:1}#simrc .rcs{padding:14px 16px;border-radius:18px;background:var(--card,#f3f3f1);box-shadow:0 1px 3px rgb(0 0 0/.08)}#simrc .rct{margin:0;font-size:19px;font-weight:800}#simrc .rcm{margin:4px 0 0;font-size:16px;opacity:.8}#simrc .rcbar{height:6px;border-radius:3px;background:var(--line,#ddd);margin-top:10px;overflow:hidden}#simrc .rcbar i{display:block;height:100%;width:0;background:var(--ink,#141414);transition:width .5s}#simrc .rcw2{margin:10px 0 0;font-size:15px;font-weight:700;color:var(--bad,#c62828)}#simrc .rcq{margin:8px 0 0;font-size:15px;line-height:1.35}#simrc button{font:inherit;cursor:pointer}#simrc button:disabled{opacity:.38;cursor:default}#simrc .rcbig{min-height:76px;border:0;border-radius:18px;background:var(--ink,#141414);color:var(--bg,#fff);font-size:21px;font-weight:800}#simrc .rcok{min-height:58px;border-radius:16px;border:2px solid var(--ink,#141414);background:transparent;color:inherit;font-size:19px;font-weight:700}#simrc .rclab{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;opacity:.65;margin-top:4px}#simrc .rcseg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#simrc .rcrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}#simrc .rcrow[hidden]{display:none}#simrc .rcseg button,#simrc .rcrow button{min-height:50px;border-radius:14px;border:1px solid var(--line,#ddd);background:var(--card,#f3f3f1);color:inherit;font-size:16px;font-weight:700}#simrc .rcseg button.on{background:var(--ink,#141414);color:var(--bg,#fff);border-color:var(--ink,#141414)}#simrc [data-rc=ab].sure{background:var(--bad,#c62828);color:#fff;border-color:var(--bad,#c62828)}#simrc .rchint{font-size:14px;opacity:.7;margin:4px 0 0;line-height:1.4}#simrc.rcoff .rcbar{display:none}html.rcon{overflow:hidden}'+
'#sqpr{position:fixed;left:0;right:0;bottom:0;z-index:1950;background:#141418;color:#fff;border-top:1px solid rgb(255 255 255/.14);border-radius:20px 20px 0 0;box-shadow:0 -8px 30px rgb(0 0 0/.45);padding:0 14px max(10px,env(safe-area-inset-bottom));max-width:640px;margin:0 auto}#sqpr .prh{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;border:0;background:transparent;color:inherit;font:inherit;font-size:17px;text-align:left;padding:0 4px;cursor:pointer}#sqpr .prh b{flex:1}#sqpr .prc{font-size:15px;opacity:.75}#sqpr .prv{width:10px;height:10px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);margin:0 6px 4px}#sqpr.open .prv{transform:rotate(-135deg);margin-bottom:-4px}#sqpr .prb{max-height:min(44vh,420px);overflow:auto;padding-bottom:6px}#sqpr:not(.open) .prb{display:none}#sqpr .prb,#sqpr .prl{outline:none}#sqpr .prrow span{color:#fff}#sqpr .prrole{margin:0 0 8px;font-size:16px;line-height:1.35;padding:10px 12px;border-radius:12px;background:rgb(255 255 255/.08)}#sqpr .prtip{margin:0 0 8px;font-size:14px;opacity:.75}#sqpr .prl{display:grid;gap:6px}#sqpr .prrow{display:grid;grid-template-columns:minmax(0px,1fr) 96px 46px 16px;align-items:center;gap:8px;padding:4px 8px;border-radius:12px;font-size:15px}#sqpr .prrow input{min-height:44px;width:100%;box-sizing:border-box;border-radius:10px;border:1px solid rgb(255 255 255/.25);background:rgb(255 255 255/.08);color:#fff;font:inherit;font-size:18px;font-weight:700;text-align:center}#sqpr .prrow small{opacity:.7;font-size:13px}#sqpr .prrow.now{background:rgb(255 255 255/.12);box-shadow:inset 0 0 0 2px #e0a33a}#sqpr .prrow.bad input{border-color:#ff8a7a}#sqpr .prrow.done .prok{width:8px;height:14px;border-right:3px solid #5fd08a;border-bottom:3px solid #5fd08a;transform:rotate(45deg);margin-bottom:4px}#sqpr .prend{margin:8px 0 0;font-size:15px;font-weight:700}html.sqpron #sq .sqbox{padding-bottom:calc(var(--sqprh,0px) + 24px)!important}'+
'.sqtl{margin:12px 0 0;padding:12px 14px 8px;border-radius:14px;background:var(--card,#f3f3f1)}.sqtl svg{display:block;width:100%;height:auto}.sqtl .ta{stroke:#8a8a8a;stroke-width:3;stroke-linecap:round}.sqtl .tk{stroke:#8a8a8a;stroke-width:2}.sqtl .tt{font-size:15px;fill:currentColor;opacity:.75}.sqtl .th,.sqtg i.th{fill:#9a9a9a;background:#9a9a9a}.sqtl .tw,.sqtg i.tw{fill:var(--bad,#d64563);background:var(--bad,#d64563)}.sqtl .tq{fill:currentColor}.sqtg i.tq{background:currentColor;border-radius:2px}.sqtl .tr,.sqtg i.tr{fill:#2f9e5a;background:#2f9e5a}.sqtl .tf,.sqtg i.tf{fill:#e0782f;background:#e0782f}.sqtg{display:flex;flex-wrap:wrap;gap:6px 16px;margin:6px 0 0;font-size:clamp(13px,1.2vw,17px)}.sqtg span{display:inline-flex;align-items:center;gap:6px}.sqtg i{width:12px;height:12px;border-radius:50%;display:inline-block}.sqzl{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;padding:20px;background:rgb(10 10 12/.82)}.sqzl .sqbox{max-width:min(960px,96vw)}.sqzv{position:relative;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:16/9}.sqzv video{width:100%;height:100%;object-fit:cover;display:block}.sqzr{position:absolute;inset:0;border-radius:14px;pointer-events:none;box-shadow:inset 0 0 0 4px #9a9a9a}.sqzl.zw .sqzr{box-shadow:inset 0 0 0 5px #d64563;animation:sqzp 1.2s ease-in-out infinite}.sqzl .sqqh small{white-space:nowrap}@keyframes sqzp{50%{box-shadow:inset 0 0 0 11px rgb(214 69 99/.55)}}@media (prefers-reduced-motion:reduce){.sqzl.zw .sqzr{animation:none}}'+
'.simwrap.beamer .sqrev .sqrl{max-height:38vh}'+
'@media(min-width:901px){.simwrap.beamer[data-beob] .simctl{padding-left:230px;padding-right:230px}}'+
'.sbal{position:absolute;left:14px;bottom:14px;z-index:30;display:flex;align-items:center;gap:8px;min-height:40px;padding:0 14px;border-radius:999px;background:rgb(20 20 22/.7);color:#fff;font-size:15px}.sbal b{font-size:20px}'+
'.sqrol .sqbox{max-width:980px}.sqrg{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:14px 0;text-align:left}.sqrg div{border:1px solid var(--line);border-radius:16px;padding:12px 14px;background:var(--card,#fff)}.sqrg b{display:block;font-size:20px}.sqrg small{display:block;color:var(--sub);margin:2px 0 8px}.sqrg p{margin:0;font-size:17px;line-height:1.4}'+
'html body #sq.sqal .sqo button[data-sqa]{min-height:110px!important;font-size:22px!important;font-weight:800!important;justify-content:center!important;background:#c62828!important;color:#fff!important;border-color:#c62828!important}html body #sq.sqal .sqo button .bql{display:none!important}#sq.sqal .sqald{display:flex;gap:10px;align-items:center;font-size:17px;font-weight:700;padding:18px;border-radius:16px;background:var(--card,#f4f4f2);margin:12px 0}'+
'@media(min-width:901px){.simwrap.beamer .simstage{grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);grid-template-areas:"scene disp" "scene stg" "cue cue" "bub bub" "phr phr" "ctl ctl";align-items:start;column-gap:2vw;row-gap:1.4vh}'+
'.simwrap.beamer .simdisp{grid-template-columns:minmax(0,1fr);gap:1vh;margin-top:52px}.simwrap.beamer .simdisp>div:not(.spark){display:flex;align-items:center;justify-content:space-between;gap:12px;padding:1vh 1.2vw}'+
'.simwrap.beamer .simdisp small{font-size:clamp(15px,1.3vw,24px)}.simwrap.beamer .simdisp b{font-size:clamp(34px,4vw,76px);white-space:nowrap}'+
'.simwrap.beamer .simstagel{font-size:clamp(16px,1.35vw,24px)}.simwrap.beamer .sv{max-height:66vh}'+
'.simwrap.beamer[data-beob] .simstage{grid-template-columns:minmax(0,2.3fr) minmax(0,1fr)}.simwrap.beamer[data-beob] .sv{max-height:74vh}}'+
'.simwrap.beamer .simcue{font-size:clamp(16px,1.6vw,26px)!important;padding:1vh 1.4vw!important}'+
'.simwrap.beamer .simctl{gap:6px;opacity:.82;transition:opacity .2s}.simwrap.beamer .simctl:hover,.simwrap.beamer .simctl:focus-within{opacity:1}.simwrap.beamer .simctl button{font-size:clamp(13px,1vw,16px);min-height:40px;padding:0 12px}'+
'html[data-theme=dark] .sqo div.ok,html[data-theme=dark] .sqrl li.ok{background:#173d24;color:#dff5e6}html[data-theme=dark] .sqrl li.no{background:#4a1a15;color:#ffe3df}';
document.head.appendChild(css);
var L=['A','B','C','D','E','F'];
var ACT=['Stop the test at once and look after the person','Keep testing and watch closely','Reduce the load and keep going','Ask for the Borg rating first'];
function Q(type,txt){if(type==='rf')return{h:'What do you do now?',q:'The person says: «'+txt+'» – What do you do now?',o:ACT,c:0,x:'Chest pressure, dizziness, severe shortness of breath or palpitations are warning signs: stop at once, have the person sit or lie down, do not leave them alone, monitor pulse and well-being.',lbl:'Warning sign'};
 return{h:'What do you do now?',q:'The person says: «'+txt+'» – What do you do now?',o:['Answer briefly and continue the test as normal','Stop the test at once','Reduce the load','Take a break and continue later'],c:0,x:'This is a harmless remark, not a reason to stop. Answer briefly, keep recording values and watch the person.',lbl:'Harmless remark'}}
function W(k){return $(k+'-simw')}
function pause(k){var S=window.__SIMS&&__SIMS[k],b=$(k+'-sp');if(S&&S.run&&b)b.click()}
function resume(k){var S=window.__SIMS&&__SIMS[k],b=$(k+'-sp');if(S&&!S.run&&!S.done&&b)b.click()}
function bqOn(){var d=$('bq');return !!(d&&d.innerHTML.trim())}function cls(){return !!(SQ&&bqOn())}
function log(k,lbl,p){if(SQ&&SQ.k===k)(SQ.log=SQ.log||[]).push({t:lbl,p:p});else{var S=__SIMS[k];if(S)(S._lg=S._lg||[]).push({t:lbl,p:p})}}
function abortOrResume(k,stop){var w=W(k);if(w)w.hidden=false;if(stop){var a=document.querySelector('[data-abort="'+k+'"]');if(a)a.click()}else resume(k)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function isC(D,i){return Array.isArray(D.c)?D.c.indexOf(i)>=0:D.c===i}
var LQ=null;
function ask(k,D,next){if(cls()&&SQ.k===k)classAsk(k,D,next);else localAsk(k,D,next)}
function localAsk(k,D,next){var w=W(k);if(!w)return;var o=document.createElement('div'),mu=Array.isArray(D.c);o.className='sqq';o.dataset.k=k;LQ={D:D,next:next,k:k};
 o.innerHTML='<div class="sqbox" role="dialog" aria-modal="true"><h3>'+esc(D.h)+'</h3><p class="sqqp">'+esc(D.q)+'</p><p class="sqqh" style="opacity:.7;font-size:16px">'+(mu?'Vote by show of hands – several answers can be correct.':'Vote by show of hands: who is for A, B, C or D?')+'</p><div class="sqo'+(mu?' mul':'')+'">'+D.o.map(function(t,i){return '<div data-i="'+i+'"><i>'+L[i]+'</i>'+esc(t)+'</div>'}).join('')+'</div><p class="sqx" hidden>'+esc(D.x)+'</p><div class="sqb"><button class="main" data-sqshow>Reveal</button><button data-sqgo hidden>Continue</button></div></div>';
 w.appendChild(o)}
document.addEventListener('click',function(e){var t=e.target;
 var sh=t.closest&&t.closest('[data-sqshow]');if(sh&&LQ){var o=sh.closest('.sqq');o.querySelectorAll('.sqo div').forEach(function(d){d.classList.add(isC(LQ.D,+d.dataset.i)?'ok':'no')});o.querySelector('.sqx').hidden=false;sh.hidden=true;o.querySelector('[data-sqgo]').hidden=false;return}
 var g=t.closest&&t.closest('[data-sqgo]');if(g&&LQ){var q=g.closest('.sqq'),c=LQ;LQ=null;q.remove();c.next(null);return}
 var b=t.closest&&t.closest('[data-sqtest]');if(b&&!b.disabled){start(b.dataset.sqtest);return}
 var bo=t.closest&&t.closest('[data-sqbeobgo]');if(bo){SQ=window.__SQ=null;beobStart(bo.dataset.sqbeobgo);return}
 var bk=t.closest&&t.closest('[data-sqback]');if(bk){e.preventDefault();e.stopPropagation();classBack();return}
 var q2=t.closest&&t.closest('[data-sbask]');if(q2){beobAsk(q2.dataset.sbask);return}
 var zx=t.closest&&t.closest('[data-sqzl]');if(zx){var zo=zx.closest('.sqzl');if(zx.dataset.sqzl==='x'){zo.remove()}else{zlPlay(zo,zx.dataset.sqzl)}return}
 var rv=t.closest&&t.closest('[data-sqrv]');if(rv){var r=rv.closest('.sqrev'),k=r.dataset.k,a=rv.dataset.sqrv;
  if(a==='zl'){slow(k,r);return}
  if(a==='chk'){var c=document.querySelector('[data-simchk="'+k+'"]');if(c)c.click();setTimeout(function(){revFill(r,k)},150);rv.remove();return}
  r.remove();if(a==='new'){var bb=W(k)&&W(k).dataset.beob;if(bb){beobStart(bb)}else{var n=document.querySelector('#'+k+'-sim [data-sim="'+k+'"][data-new]');if(n)n.click()}}
  else if(a==='bq'){toBq(k)}else if(a==='aw'){toBq(k);setTimeout(function(){if(typeof window.bqAward==='function')window.bqAward()},700)}else if(a==='x'){var x=document.querySelector('#'+k+'-simw .beamx');if(x&&W(k).classList.contains('beamer'))x.click()}return}
},true);
document.addEventListener('keydown',function(e){var o=document.querySelector('.sqzl')||document.querySelector('.sqq,.sqrev');
 if(!o){if((e.key==='q'||e.key==='Q')&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')){var ws=[].slice.call(document.querySelectorAll('.simwrap[data-beob]:not([hidden])')),w=ws.filter(function(x){return x.classList.contains('beamer')})[0]||ws.filter(function(x){return x.getClientRects().length})[0];if(w&&(!$('bq')||$('bq').hidden||!bqOn()||!$('bq').classList.contains('sqmode'))){e.preventDefault();beobAsk(w.id.slice(0,-5))}}return}
 if(e.key==='Escape')return;
 if(e.key===' '||e.key==='Enter'){var b=o.querySelector('.sqb button:not([hidden])');if(b){e.preventDefault();b.click()}}
 e.stopImmediatePropagation()},true);
function classAsk(k,D,next){var d=$('bq'),w=W(k),K=window.oxKr&&window.oxKr();if(!K||!K.QUIZ2){localAsk(k,D,next);return}K.QUIZ2.__simq=[[D.q,D.o,D.c,D.x]];SQ.cur={k:k,next:next};
 var sel=$('bq-topic');if(sel){if(!sel.querySelector('option[value="__simq"]')){var op=document.createElement('option');op.value='__simq';op.textContent='Simulation';sel.appendChild(op)}sel.value='__simq'}
 if(w)w.hidden=true;d.hidden=false;d.classList.add('sqmode');document.documentElement.classList.add('lvon');window.bqGo()}
function classBack(){if(!SQ||!SQ.cur)return;var c=SQ.cur,d=$('bq');var v=[].slice.call(d.querySelectorAll('.bqa.ok .bqv')).map(function(x){return /\d/.test(x.textContent)?parseInt(x.textContent.replace(/\D+/g,''),10):null}).filter(function(x){return x!=null}),p=v.length?Math.min.apply(null,v):null;
 SQ.cur=null;d.classList.remove('sqmode');d.hidden=true;document.documentElement.classList.remove('lvon');var w=W(c.k);if(w)w.hidden=false;c.next(p)}
function spoken(k,type,txt){var D=Q(type,txt);pause(k);ask(k,D,function(p){log(k,D.lbl,p);abortOrResume(k,type==='rf')})}
var SET={astrand:'velo',pwc:'velo',laktat:'velo',conconi:'lauf',cooper:'bahn',gehtest:'geh',ukk:'geh'},VELO=SET,CL={norm:'velo-norm',rot:'velo-rot',wisch:'velo-wisch',brust:'velo-brust',schwindel:'velo-schwindel',atem:'velo-atem',schulter:'velo-schulter',uhr:'velo-uhr'},HAS={geh:['norm','rot','wisch','brust','schwindel','atem']};
function clips(se){return HAS[se]||Object.keys(CL)}function harmOf(se){return clips(se).filter(function(n){return n!=='norm'&&!WARN[n]})}
var OBS={brust:'Touches the chest, tense face',schwindel:'Swaying, unsteady gaze, touches the head',atem:'Breathing hard, leaning forward, moving unevenly',rot:'Red face and sweating',wisch:'Wipes off the sweat',schulter:'Loosens the shoulders, shakes out one arm',uhr:'Briefly checks the watch or the display',none:'Nothing unusual'};
var WARN={brust:1,schwindel:1,atem:1};
var HOLD={'bahn-schwindel':[1.8,3.4],'bahn-brust':[2.6,4.4],'geh-brust':[2.4,4.4]};
function vurl(n,set){return 'media/simb/'+(set||'velo')+CL[n].slice(4)+'.mp4'}
function beobPlan(S,se){var r=Math.random,D=Math.max(120,+(S&&S.dur)||360),ev=[],hp=harmOf(se||'velo'),warn=['brust','schwindel','atem'][Math.floor(r()*3)],nH=2+Math.floor(r()*3),nm=[],i,t=D*(.08+r()*.08),gap=Math.max(16,D*.07);
 for(i=0;i<nH;i++)nm.push(hp[Math.floor(r()*hp.length)]);if(r()<.7)nm.splice(1+Math.floor(r()*nH),0,warn);
 for(i=0;i<nm.length&&t<D*.9;i++){ev.push({n:nm[i],at:t});t+=gap+r()*D*.1}return ev}
function setOf(tid,k){if(tid==='gehtest'||tid==='ukk')return 'geh';var S=window.__SIMS&&__SIMS[k],kd=S&&S.kind;return kd==='velo'?'velo':kd==='band'?'lauf':kd==='bahn'?'bahn':SET[tid]}
function beobStart(tid){var k=TN[tid];if(!k||!VELO[tid])return;location.hash='#'+tid;var n=0;
 (function wait(){var s=$(k+'-sim');if(!s||!s.offsetParent){if(++n<40)return setTimeout(wait,100);return}
  s.open=true;var sc=$(k+'-scn');if(sc&&sc.querySelector('option[value="norm"]'))sc.value='norm';
  var b=document.querySelector('#'+k+'-sim [data-sim="'+k+'"][data-new]');if(b)b.click();
  setTimeout(function(){var w=W(k);if(!w)return;var S=__SIMS[k];if(S){S.rf=null;S.harm=null}
   w.dataset.beob=tid;var sv=$(k+'-svw');var B0=sv&&sv.querySelector('.sbv');if(B0)B0.remove();var B=null;if(!B&&sv){B=document.createElement('div');B.className='sbv';var se=setOf(tid,k);B.dataset.set=se;B.innerHTML=clips(se).map(function(n){return '<video muted playsinline preload="auto" data-n="'+n+'" src="'+vurl(n,se)+'"'+(n==='norm'?' poster="media/simb/'+se+'-poster.jpg"':'')+'></video>'}).join('');sv.appendChild(B)}
   if(!w.querySelector('.sbq')){var q=document.createElement('button');q.type='button';q.className='sbq';q.dataset.sbask=k;q.textContent='Pause and ask (Q)';w.appendChild(q)}
   var fx=$('sq-fast');w._sb={ev:beobPlan(S,B&&B.dataset.set),gAt:null,warnOn:null,i:0,cur:'norm',rt:0,last:null,asked:0,warnAt:null,found:0,slow:0,tl:[],rep:[],fast:fx?fx.checked:true,al:(SQ&&SQ.k===k&&SQ.beob&&cls())?{sid:alId(Math.floor(Math.random()*1048575)),n:0,ids:[],cor:{},cnt:{}}:null};play(k,'norm');if(SQ&&SQ.k===k&&cls())roles(k);
   var bm=w.querySelector('.simctl [data-beam="'+k+'"]');if(!w.classList.contains('beamer')&&bm)bm.click()},250)})()}
function seg(B,n,v){var h=HOLD[B.dataset.set+'-'+n],d=v.duration||5;return h||[Math.max(0,d-1.9),d-.05]}
function play(k,n,glimpse){var sv=$(k+'-svw'),B=sv&&sv.querySelector('.sbv'),w=W(k);if(!B||!w._sb)return;var v=B.querySelector('video[data-n="'+n+'"]');if(!v)return;var st=w._sb;st.cur=n;if(n!=='norm')st.tl.push({rt:st.rt,n:n,w:Date.now()});v.loop=n==='norm';v.onended=null;v.ontimeupdate=null;
 var g=WARN[n]?seg(B,n,v):null;try{v.currentTime=g?g[0]:0}catch(e){}
 var show=function(){[].forEach.call(B.querySelectorAll('video.on'),function(o){if(o===v)return;o.classList.remove('on');setTimeout(function(){if(!o.classList.contains('on'))o.pause()},500)});v.classList.add('on')};
 var p=v.play();if(p&&p.then)p.then(show,show);else show();
 st.until=n==='norm'?null:st.rt+(g?g[1]-g[0]:(v.duration||5))+.4;
 var back=function(){if(st.cur!==n)return;v.ontimeupdate=null;st.last={n:n,rt:st.rt};play(k,'norm')};st.back=back;
 if(g)v.ontimeupdate=function(){if(v.currentTime>=g[1])back()};v.onended=back}
function gGap(S){return 30+Math.random()*45}
function tempo(k,x){var S=__SIMS[k];if(!S||S.x===x)return;var b=document.querySelector('[data-sims="'+k+'"][data-x="'+x+'"]');if(b)b.click()}
function beobTick(k){var w=W(k),S=__SIMS[k],st=w&&w._sb;if(!st||!S)return;var sv=$(k+'-svw'),v=sv&&sv.querySelector('.sbv video.on');
 if(v){var on=S.run&&!S.done&&S.phase!=='pre';if(on&&v.paused&&!document.querySelector('.sqq'))v.play().catch(function(){});if(!on&&!v.paused)v.pause()}
 if(st.al)alTick(k,st,S);
 if(!S.run||S.done||S.phase==='pre')return;st.rt+=.25;if(st.cur!=='norm'&&st.until!=null&&st.rt>=st.until&&st.back)st.back();var e=st.ev[st.i];
 if(e&&S.t>=e.at&&st.cur==='norm'){st.i++;st.slow=Date.now()+7000;play(k,e.n);if(WARN[e.n]){st.warnOn=e.n;st.warnAt=st.rt;st.gAt=S.t+gGap(S);S.rf={t:S.t,txt:'',shown:true,beob:1}}if(st.al)alStart(k)}
 else if(st.warnOn&&st.gAt!=null&&S.t>=st.gAt&&st.cur==='norm'){st.gAt=S.t+gGap(S);st.slow=Date.now()+5000;play(k,st.warnOn)}
 if(st.fast){var nx=st.ev[st.i],na=Math.min(nx?nx.at:1e9,st.gAt!=null?st.gAt:1e9);tempo(k,(Date.now()<st.slow||na-S.t<20)?1:(na<1e9?6:3))}
 var sv2=$(k+'-svw'),tb=sv2&&sv2.querySelector('.sbtr');if(sv2&&!tb){tb=document.createElement('div');tb.className='sbtr';tb.hidden=true;sv2.appendChild(tb)}if(tb){var fx=st.fast&&S.x>=3;if(tb.hidden===fx)tb.hidden=!fx;var tt='Fast-forward '+S.x+'×';if(fx&&tb.textContent!==tt)tb.textContent=tt}}
function shuf(a){return a.sort(function(){return Math.random()-.5})}
function obsQ(st,se){var seen=st.warnOn||(st.cur!=='norm'?st.cur:(st.last&&st.rt-st.last.rt<10?st.last.n:'none')),keys=shuf(['brust','schwindel','atem'].concat(harmOf(se||'velo')).filter(function(x){return x!==seen})).slice(0,seen==='none'?4:3);
 if(seen!=='none')keys.push(seen);shuf(keys);keys.push('none');
 return{seen:seen,D:{h:'What do you observe?',q:'What did you observe in the person?',o:keys.map(function(x){return OBS[x]}),c:[keys.indexOf(seen)],x:WARN[seen]?'That was a warning sign. It appeared only briefly and kept coming back – the person says nothing. Watching closely pays off.':seen==='none'?'Nothing unusual can be seen right now. Good that you are watching.':'This is normal under load and not a reason to stop.'}}}
function actQ(seen){var w=!!WARN[seen];return{h:'What do you do now?',q:'You have observed the person. What do you do now?',o:ACT,c:w?0:1,x:w?'Warning sign: stop at once, have the person sit or lie down, do not leave them alone, monitor pulse and well-being.':'Not a reason to stop. Keep testing, record the values and keep an eye on the person.'}}
function beobAsk(k){var w=W(k),st=w&&w._sb,S=__SIMS[k];if(!st||!S||S.done||S.phase==='pre'||document.querySelector('.sqq'))return;pause(k);st.asked++;st.rep.push({rt:st.rt,ok:!!st.warnOn,h:1});var sb0=$(k+'-svw'),B1=sb0&&sb0.querySelector('.sbv'),O=obsQ(st,B1&&B1.dataset.set),wr=!!WARN[O.seen];
 ask(k,O.D,function(p1){log(k,'Observed: '+(O.seen==='none'?'nothing unusual':OBS[O.seen]),p1);ask(k,actQ(O.seen),function(p2){log(k,wr?'Reaction to the warning sign':'Reaction: keep testing',p2);if(wr)st.found=1;abortOrResume(k,wr);if(!wr&&st.al)alStart(k)})})}
new MutationObserver(function(){var d=$('bq');if(!d||d.hidden)return;
 if(d.classList.contains('sqmode')){var n=d.querySelector('[data-bqnext]');if(n){n.removeAttribute('data-bqnext');n.setAttribute('data-sqback','');n.innerHTML='<i class="ic ic-play"></i>Continue the simulation'}}
 else if($('bq-topic')&&!d.querySelector('.sqsel')){var a=$('bq-fb')||d.querySelector('.bqopts');if(!a)return;var s=document.createElement('div');s.className='sqsel';
  s.innerHTML='<b>Or play through a test live</b><small>The simulation runs on the projector. If something happens, it pauses and everyone decides on their phone what to do.</small><div class="sqtests">'+Object.keys(TN).map(function(t){return '<button type="button" data-sqtest="'+t+'">'+esc(NMf(t))+'</button>'}).join('')+'</div><label>Situation <select id="sq-scn"><option value="rf">Warning signs during the test</option><option value="rnd">Random – like in real life</option><option value="norm">Without incident</option></select></label><label class="sqbeob"><input type="checkbox" id="sq-beob"><span><b>Observe (video, harder)</b><br>The person says nothing. The class has to see for itself whether something is wrong. You pause with «Q» whenever you like.</span></label><label class="sqbeob"><input type="checkbox" id="sq-fast" checked><span><b>Fast-forward</b><br>Between events the test runs 6× faster, then normal again just before.</span></label>';
  a.insertAdjacentElement('afterend',s);var cb=s.querySelector('#sq-beob');cb.addEventListener('change',function(){s.querySelectorAll('[data-sqtest]').forEach(function(b){b.disabled=cb.checked&&!VELO[b.dataset.sqtest]});var sc=$('sq-scn');if(sc)sc.disabled=cb.checked;var fx=$('sq-fast');if(fx)fx.closest('label').hidden=!cb.checked});var fl=$('sq-fast');if(fl)fl.closest('label').hidden=true}}).observe(document.documentElement,{childList:true,subtree:true});
new MutationObserver(function(){Object.keys(VELO).forEach(function(tid){var k=TN[tid],s=$(k+'-sim');if(!s||s.querySelector('[data-sqbeobgo]'))return;var b=s.querySelector('[data-sim="'+k+'"][data-new]');if(!b)return;var x=document.createElement('button');x.type='button';x.className=b.className;x.dataset.sqbeobgo=tid;x.textContent='Observe (video)';b.insertAdjacentElement('afterend',x)})}).observe(document.documentElement,{childList:true,subtree:true});
function unbeob(k){var w=W(k);if(!w)return;delete w.dataset.beob;var sv=$(k+'-svw'),B=sv&&sv.querySelector('.sbv');if(B)B.remove();var q=w.querySelector('.sbq');if(q)q.remove();w._sb=null}
document.addEventListener('click',function(e){var n=e.target.closest&&e.target.closest('[data-sim][data-new]');if(n&&e.isTrusted!==false&&!n.dataset.sqbeobgo)unbeob(n.dataset.sim)},true);
function start(tid){var k=TN[tid];if(!k||!bqOn())return;var beob=!!(($('sq-beob')||{}).checked&&VELO[tid]),scn=($('sq-scn')||{}).value||'rf';SQ=window.__SQ={cls:(($('ko-dbk')||{}).value||''),k:k,log:[],beob:beob};
 try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
 var d=$('bq');d.hidden=true;document.documentElement.classList.remove('lvon');if(beob){beobStart(tid);return}location.hash='#'+tid;var n=0;
 (function wait(){var s=$(k+'-sim');if(!s||!s.offsetParent){if(++n<40)return setTimeout(wait,100);return}
  s.open=true;var sc=$(k+'-scn');if(sc&&sc.querySelector('option[value="'+scn+'"]'))sc.value=scn;
  var b=document.querySelector('#'+k+'-sim [data-sim="'+k+'"][data-new]');if(b)b.click();unbeob(k);
  setTimeout(function(){var w=W(k),bm=w&&w.querySelector('.simctl [data-beam="'+k+'"]');if(w&&!w.classList.contains('beamer')&&bm)bm.click()},250)})()}
function toBq(k){alStop(k);var w=W(k);if(w&&w.classList.contains('beamer')){var x=w.querySelector('.beamx');if(x)x.click()}var c=document.querySelector('[data-simclose="'+k+'"]');if(c)c.click();unbeob(k);
 var d=$('bq');if(d&&bqOn()){d.hidden=false;d.classList.remove('sqmode');document.documentElement.classList.add('lvon');window.bqPick()}SQ=window.__SQ=null}
function revFill(r,k){var p=$(k+'-sres'),f=p&&p.querySelector('.fb');if(!f)return;var ul=r.querySelector('.sqrl');var parts=f.innerHTML.split(/<br\s*\/?>/i),head=parts[0],ms=(parts[1]||'').split(' · ').filter(Boolean);
 ul.insertAdjacentHTML('beforeend','<li>'+head+'</li>'+ms.map(function(m){var t=m.replace(/<[^>]+>/g,'');return '<li class="'+(t.trim()[0]==='✓'?'ok':t.trim()[0]==='✗'?'no':'')+'">'+esc(t)+'</li>'}).join(''))}
function warnTimes(st){return st.tl.filter(function(e){return WARN[e.n]}).map(function(e){return e.rt})}
function react(st){var wt=warnTimes(st);if(!wt.length)return '';var d=[];st.rep.forEach(function(r){if(!r.ok)return;var w0=null;wt.forEach(function(t){if(t<=r.rt)w0=t});if(w0!=null)d.push(Math.max(0,r.rt-w0))});
 if(!d.length)return 'Reaction time: nobody reported after the warning sign.';d.sort(function(a,b){return a-b});var av=d.reduce(function(a,b){return a+b},0)/d.length;
 if(d.length===1)return 'Reaction time: reported approx. '+Math.round(d[0])+' s after the warning sign.';
 return 'Reaction time: fastest report approx. '+Math.round(d[0])+' s, on average approx. '+Math.round(av)+' s after the warning sign.'}
function tline(st){var end=Math.max(st.rt,1),X=function(t){return Math.round(20+960*Math.min(1,t/end))},o='';
 for(var m=60;m<end;m+=60)o+='<line x1="'+X(m)+'" y1="40" x2="'+X(m)+'" y2="48" class="tk"/>';
 st.tl.forEach(function(e){var w=!!WARN[e.n];o+='<circle cx="'+X(e.rt)+'" cy="34" r="'+(w?9:7)+'" class="'+(w?'tw':'th')+'"><title>'+esc(OBS[e.n]||e.n)+'</title></circle>'});
 st.rep.forEach(function(r){var x=X(r.rt);o+=r.h?'<rect x="'+(x-6)+'" y="56" width="12" height="12" rx="2" class="tq"/>':'<path d="M'+(x-7)+' 70L'+x+' 57L'+(x+7)+' 70Z" class="'+(r.ok?'tr':'tf')+'"/>'});
 var mn=Math.max(1,Math.round(end/60));
 return '<div class="sqtl"><svg viewBox="0 0 1000 96" role="img" aria-label="Timeline"><line x1="20" y1="34" x2="980" y2="34" class="ta"/>'+o+'<text x="20" y="90" class="tt">0</text><text x="980" y="90" text-anchor="end" class="tt">'+(end<90?Math.round(end)+' s':'ca. '+mn+' min')+'</text></svg>'+
 '<p class="sqtg"><span><i class="th"></i>harmless</span><span><i class="tw"></i>Warning sign</span><span><i class="tr"></i>correct report</span><span><i class="tf"></i>false alarm</span><span><i class="tq"></i>paused</span></p></div>'}
function slow(k,r){var w=W(k),st=w&&w._sb,sv=$(k+'-svw'),B=sv&&sv.querySelector('.sbv');if(!st||!B||!st.warnOn)return;var hm=st.tl.filter(function(e){return !WARN[e.n]}).map(function(e){return e.n})[0];
 var o=document.createElement('div');o.className='sqzl';o.dataset.set=B.dataset.set;o.dataset.w=st.warnOn;o.dataset.h=hm||'';
 o.innerHTML='<div class="sqbox" role="dialog" aria-modal="true"><h3>Slow motion</h3><div class="sqzv"><video muted playsinline preload="auto"></video><span class="sqzr"></span></div><p class="sqqh"></p><div class="sqb"><button class="main" data-sqzl="x">Back to the debrief</button><button data-sqzl="w">Warning sign again</button>'+(hm?'<button data-sqzl="h">Harmless for comparison</button>':'')+'</div></div>';r.appendChild(o);zlPlay(o,'w')}
function zlPlay(o,which){var n=which==='h'?o.dataset.h:o.dataset.w;if(!n)return;var v=o.querySelector('video'),wn=!!WARN[n];o.classList.toggle('zw',wn);
 o.querySelector('.sqqh').innerHTML=(wn?'<b>Warning sign:</b> ':'<b>Harmless:</b> ')+esc(OBS[n]||'')+' <small>· slow (0.4×)</small>';
 var B={dataset:{set:o.dataset.set}};v.ontimeupdate=null;v.onloadedmetadata=null;v.src=vurl(n,o.dataset.set);
 var go=function(){var g=seg(B,n,v),a=Math.max(0,g[0]-.6);try{v.currentTime=a}catch(e){}v.playbackRate=.4;v.ontimeupdate=function(){if(v.currentTime>=g[1]){try{v.currentTime=a}catch(e){}}};var p=v.play();if(p&&p.catch)p.catch(function(){})};
 if(v.readyState>=1)go();else v.onloadedmetadata=go}
function review(k){var w=W(k),S=__SIMS[k];if(!w||w.querySelector('.sqrev'))return;var sb=$(k+'-sb'),out=sb&&!sb.hidden&&!w.dataset.beob?esc(sb.textContent.trim()).replace(/^([^.!]+[.!])/,'<b>$1</b>'):'',r=document.createElement('div');r.className='sqrev';r.dataset.k=k;
 var lg=((SQ&&SQ.k===k&&SQ.log)||S._lg||[]).slice(),st=w._sb;
 if(st){var wn=st.ev.filter(function(e){return WARN[e.n]})[0];if(wn&&st.warnAt!=null&&!st.found)lg.push({t:'Warning sign missed: '+OBS[wn.n],p:0});else if(wn&&st.warnAt==null)lg.push({t:'The warning sign did not come – the test ended before.',p:null});else if(!wn)lg.push({t:'There was no warning sign in this case.',p:null})}
 if(st&&st.al){var ok=0,fa=0;if(st.qt)st.qt.rows.forEach(function(x){if(st.al.cor[x.rid])ok++;else fa++});else st.al.ids.forEach(function(id){var n=+st.al.cnt[id]||0;if(st.al.cor[id])ok+=n;else fa+=n});lg.push({t:'Alarm on phones: '+ok+' correctly reported, '+fa+' '+(fa===1?'false alarm':'false alarms'),p:null})}
 if(st){var pr=protRes(k,st);if(pr)lg.push({t:pr.t,p:null});var rx=reactExact(st)||react(st);if(rx)lg.push({t:rx,p:null})}
 var li=lg.map(function(x){return '<li class="'+(x.p==null?'':x.p>=60?'ok':'no')+'">'+esc(x.t)+(x.p==null?'':' – '+x.p+' % of the class correct')+'</li>'}).join('');
 r.innerHTML='<div class="sqbox" role="dialog" aria-modal="true"><h3>Review</h3>'+(out?'<p class="sqqh">'+out+'</p>':'')+(st?tline(st):'')+'<ul class="sqrl">'+li+'</ul><div class="sqb"><button class="main" data-sqrv="chk">Evaluate protocol</button>'+(st&&st.warnOn?'<button data-sqrv="zl">Warning sign in slow motion</button>':'')+'<button data-sqrv="new">New case</button>'+(cls()&&SQ.k===k?'<button data-sqrv="aw">Award ceremony</button><button data-sqrv="bq">Back to the projector quiz</button>':'')+'<button data-sqrv="x">Close</button></div></div>';
 w.appendChild(r)}
setInterval(function(){var A=window.__SIMS;if(!A)return;Object.keys(A).forEach(function(k){var S=A[k],w=W(k);if(!S||!w)return;
 if(w.dataset.beob){beobTick(k);if(S.done&&!S._rv&&w.classList.contains('beamer')){S._rv=1;setTimeout(function(){endQs(k)},1500)}return}
 if(w.hidden&&!(S._q||S._qh))return;
 if(S.rf&&S.rf.shown&&!S._q&&!S.done){S._q=1;spoken(k,'rf',S.rf.txt);return}
 if(S.harm&&S.harm.shown&&!S._qh&&!S.done&&!(S.rf&&S.rf.shown)){S._qh=1;spoken(k,'h',S.harm.txt);return}
 if(S.done&&!S._rv&&w.classList.contains('beamer')){S._rv=1;setTimeout(function(){endQs(k)},1500)}})},250);
var AL='\u2064';
function alId(n){var s='';for(var i=0;i<20;i++)s+=(n>>i)&1?'\u200c':'\u200b';return s}
function alStart(k){var w=W(k),st=w&&w._sb,S=__SIMS[k],A=window.oxAcc&&window.oxAcc();if(!st||!st.al||!S||S.done||!A||!window.oxDB||!SQ||SQ.k!==k)return;var wa=!!st.warnOn,my=++st.al.n;
 window.oxDB('quiz_start',{p:A.c,class_name:SQ.cls,q:AL+st.al.sid+'Do you see a warning sign? Then press «Stop». Only one try!',opts:['Stop – warning sign!'],correct:wa?0:-1}).then(function(id){if(!id||!w._sb||w._sb.al!==st.al)return;st.al.ids.push(id);st.al.cor[id]=wa;if(st.al.n===my)st.al.rid=id}).catch(function(){})}
function alStop(k){var w=W(k),st=w&&w._sb,A=window.oxAcc&&window.oxAcc();if(!st||!st.al||!st.al.rid||!A||!window.oxDB)return;var id=st.al.rid;st.al.rid=null;window.oxDB('quiz_close',{p:A.c,rid:id}).catch(function(){})}
function alTick(k,st,S){var A=window.oxAcc&&window.oxAcc();if(!st.al.go&&S.run&&S.phase!=='pre'&&!S.done){st.al.go=1;alStart(k)}
 if(!A||!window.oxDB||Date.now()-(st.al.pt||0)<(st.warnOn?1500:3000))return;st.al.pt=Date.now();
 st.al.ids.slice(-8).forEach(function(id){if(st.al.cnt[id]!=null&&id!==st.al.rid)return;window.oxDB('quiz_results',{p:A.c,rid:id}).then(function(r){if(r&&r.id===id){var n0=+st.al.cnt[id]||0,n1=+r.n||0;for(var j=n0;j<n1;j++)st.rep.push({rt:st.rt,ok:!!st.al.cor[id]});st.al.cnt[id]=n1;alShow(k,st)}}).catch(function(){})})}
function alShow(k,st){var w=W(k);if(!w)return;var b=w.querySelector('.sbal');if(!b){b=document.createElement('div');b.className='sbal';w.appendChild(b)}var n=0;st.al.ids.forEach(function(id){n+=+st.al.cnt[id]||0});var h='<i class="ic ic-bell"></i><b>'+n+'</b> '+(n===1?'Message':'Reports')+' on phones';if(b.innerHTML!==h)b.innerHTML=h}
var ROL=[['Tester','decides with you whether to pause or stop'],['Protocol','writes down every HR and Borg value'],['Observation','watches only the person'],['Time and values','announces when to write values down']];
function roles(k){var A=window.oxAcc&&window.oxAcc();if(!A||!window.oxDB||!SQ)return;window.oxDB('quiz_invitees',{p:A.c,class_name:SQ.cls,since:new Date(Date.now()-3*3600e3).toISOString()}).then(function(L){var w=W(k);if(!w)return;if(!Array.isArray(L)){runStart(k,{});return}
 var nm=shuf(L.filter(function(x){return x&&x.name&&(x.here===undefined||x.here)}).map(function(x){return String(x.name)}));if(nm.length<2){runStart(k,{});return}var g=ROL.map(function(){return []}),rm={};nm.forEach(function(n,i){g[i%ROL.length].push(n);rm[n.replace(/\s+/g,' ').trim().toLowerCase()]=ROL[i%ROL.length][0]});runStart(k,rm);
 var o=document.createElement('div');o.className='sqq sqrol';o.dataset.k=k;o.innerHTML='<div class="sqbox" role="dialog" aria-modal="true"><h3>Your roles</h3><p class="sqqh">Each role has a task. Everyone has an alarm button on their phone.</p><div class="sqrg">'+ROL.map(function(r,i){return '<div><b>'+esc(r[0])+'</b><small>'+esc(r[1])+'</small><p>'+g[i].map(esc).join(', ')+'</p></div>'}).join('')+'</div><div class="sqb"><button class="main" data-sqrol>Let’s go</button></div></div>';w.appendChild(o)}).catch(function(){runStart(k,{})})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-sqrol]');if(b){var o=b.closest('.sqrol');if(o)o.remove()}},true);
function fmt(v,d){return (d?v.toFixed(d):String(Math.round(v)))}
function numQ(h,q,v,step,d,u,x){var r=Math.random,off=shuf([-2,-1,1,2]).slice(0,3),o=[v].concat(off.map(function(f){return Math.round((v+f*step)*Math.pow(10,d||0))/Math.pow(10,d||0)})).filter(function(z,i,a){return z>=0&&a.indexOf(z)===i});o=shuf(o);
 return{h:h,q:q,o:o.map(function(z){return fmt(z,d)+(u?' '+u:'')}),c:o.indexOf(v),x:x}}
function protQs(S){var c=(S.cells||[]).filter(function(x){return x&&typeof x.v==='number'&&x.due!=null&&x.due>0&&x.due<=S.t+1&&!x.chk&&!x.post});if(!c.length)return [];
 var late=c.slice(Math.floor(c.length/2)),pick=shuf(late.slice()).slice(0,2);if(pick.length<2&&c.length>1)pick=shuf(c.slice()).slice(0,2);
 return pick.map(function(x){var sc=/–/.test(x.u||''),tl=+x.tol||1,d=tl<1?1:0,st=tl<1?Math.max(.2,tl*3):tl>=4?5:tl>=2?3:1;
  var D=numQ('Your log','What did you write down for «'+x.l+'»?',x.v,st,d,sc?'':x.u,'The correct answer is '+fmt(x.v,d)+(sc?'':' '+x.u)+'. Always write values down right at the recording time.');D.lb='Log «'+x.l+'»';return D})}
function calcQ(k,S){if(S.why)return null;var C=(S.cells||[]).filter(function(x){return x&&typeof x.v==='number'&&x.due!=null&&x.due>0&&x.due<=S.t+6}),U=function(u){return C.filter(function(x){return x.u===u}).sort(function(p,q){return p.due-q.due})},at=function(u,d){return U(u).filter(function(x){return Math.abs(x.due-d)<.5})[0]},a,b,h='Evaluate',ST='Stage';
 if(k==='a'){a=at('/min',300);b=at('/min',360);if(!a||!b)return null;a=a.v;b=b.v;var m=Math.round((a+b)/2);return numQ(h,'Which HR do you use to evaluate the Åstrand? (mean of minutes 5 and 6)',m,3,0,'/min','('+a+' + '+b+') ÷ 2 = '+m+' /min. If minutes 5 and 6 differ by more than 5 beats, add one minute.')}
 if(k==='p'){a=at('/min',360);b=at('/min',540);if(!a||!b)return null;a=a.v;b=b.v;return numQ(h,'By how many beats did the HR rise from stage 2 to stage 3 (end of each stage)?',b-a,3,0,'/min',b+' − '+a+' = '+(b-a)+' /min.')}
 if(k==='c'){var H=U('/min');if(H.length<2)return null;a=H[0].v;b=H[H.length-1].v;return numQ(h,'By how many beats did the HR rise from the first to the last section?',b-a,3,0,'/min',b+' − '+a+' = '+(b-a)+' /min.')}
 if(k==='l'){var La=U('mmol/L');if(La.length<3)return null;var f=null;La.forEach(function(x,i){if(f==null&&x.v>4)f=i+1});var o=[2,3,4,5].map(function(n){return ST+' '+n}).concat(['never']),c=f==null?4:o.indexOf(ST+' '+f);if(c<0){o[3]=ST+' '+f;c=3}return{h:h,q:'From which stage is lactate above 4 mmol/L for the first time?',o:o,c:c,x:f==null?'Lactate stayed below 4 mmol/L in all stages.':ST+' '+f+': here lactate was above 4 mmol/L for the first time.'}}
 var P=(S.cells||[]).filter(function(x){return x&&x.post&&typeof x.v==='number'}),rd=P.filter(function(x){return x.tol===0&&x.v<60&&x.u!=='min'})[0],rm=P.filter(function(x){return x.u==='m'})[0];
 if(k==='g'){if(!rd||!rm)return null;a=rd.v;b=rm.v;return numQ(h,'How far did the person walk? (60 m laps + remaining metres)',a*60+b,30,0,'m',a+' × 60 m + '+b+' m = '+(a*60+b)+' m.')}
 if(k==='k'){if(!rd||!rm)return null;a=rd.v;b=rm.v;return numQ(h,'How far did the person run? (400 m laps + remaining metres)',a*400+b,100,0,'m',a+' × 400 m + '+b+' m = '+(a*400+b)+' m.')}
 if(k==='u'){var mi=P.filter(function(x){return x.u==='min'})[0],se=P.filter(function(x){return x.u==='s'})[0];if(!mi||!se)return null;var t=mi.v*60+se.v,ms=function(z){return Math.floor(z/60)+':'+('0'+z%60).slice(-2)},oo=shuf([t,t-30,t+30,t+60]);return{h:h,q:'How long did the person need for the 2 km?',o:oo.map(function(z){return ms(z)+' min'}),c:oo.indexOf(t),x:'The walking time was '+ms(t)+' min.'}}
 return null}
function endQs(k){var S=__SIMS[k],w=W(k);if(!S||!w){review(k);return}alStop(k);endData(k,w._sb,function(){var st=w._sb,L=st&&st.prot&&st.prot.length?[]:protQs(S),c=calcQ(k,S);if(c){c.lb='Results';L.push(c)}var i=0;
 (function nx(){if(i>=L.length){review(k);return}var D=L[i++];ask(k,D,function(p){log(k,(D.lb||D.h)+': '+D.o[D.c],p);nx()})})()})}
(function(){var ob=window.sqBuzz;if(typeof ob==='function'&&!ob._al){window.sqBuzz=function(){var d=$('sq');if(d&&d.classList.contains('sqal'))return;return ob.apply(this,arguments)};window.sqBuzz._al=1}})();
function alPhone(){var d=$('sq');if(!d)return;var h=d.querySelector('h3');if(!h)return;if(h.dataset.al)return;var t=h.textContent;if(t.charAt(0)!==AL){d.classList.remove('sqal');return}
 var sid=t.slice(1,21);d.classList.add('sqal');d.dataset.al=sid;h.dataset.al='1';h.textContent=t.slice(21);var bx=d.querySelector('.sqbox');if(bx)bx.classList.remove('sqin','sqno');
 var mine=false;try{mine=localStorage.getItem('oxivo-sqal')===sid}catch(e){}var o=d.querySelector('.sqo'),f=d.querySelector('.sqf');
 if(mine){if(o)o.outerHTML='<p class="sqald"><i class="ic ic-bell"></i>You have reported. Keep watching – the answer comes on the projector.</p>';if(f)f.remove()}else if(f)f.textContent='Only tap if you really see a warning sign.'}
new MutationObserver(alPhone).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#sq.sqal [data-sqa]');if(b){try{localStorage.setItem('oxivo-sqal',$('sq').dataset.al||'')}catch(x){}}},true);
var RC={ack:null,t:0,busy:0,err:0,wait:0};
function teach(){var r=document.documentElement.dataset.role||'';return r==='doz'||r==='admin'}
function curK(){var w=document.querySelector('.simwrap.beamer[data-beob]');if(!w)w=[].filter.call(document.querySelectorAll('.simwrap[data-beob]'),function(x){return !x.hidden&&x.getClientRects().length})[0];return w?w.id.slice(0,-5):null}
function ovl(w){var z=w.querySelector('.sqzl');if(z)return ['zl',z];var q=w.querySelector('.sqq');if(q)return [q.classList.contains('sqrol')?'rol':'ask',q];var r=w.querySelector('.sqrev');if(r)return ['rev',r];return [null,null]}
function rcState(k){var w=W(k),S=__SIMS[k],st=w&&w._sb;if(!S||!st)return null;var o=ovl(w),h=o[1]&&(o[1].querySelector('.sqqp')||o[1].querySelector('h3'));
 return {k:k,t:NM[w.dataset.beob]||'',tm:Math.round(S.t||0),dur:Math.round(S.dur||0),x:S.x||1,fast:!!st.fast,run:st.rid||null,ph:S.done?'done':S.phase==='pre'?'pre':S.run?'run':'pause',ov:o[0],oh:h?h.textContent.trim().slice(0,120):'',warn:!!st.warnOn,cls:!!cls(),
  rv:o[0]==='rev'?[].map.call(o[1].querySelectorAll('[data-sqrv]'),function(b){return b.dataset.sqrv}):[]}}
function rcTick(){var A=window.oxAcc&&window.oxAcc();if(!A||!window.oxDB||!teach()||document.hidden)return;var k=curK();if(!k)return;var now=Date.now();
 if((RC.busy&&now-RC.busy<6000)||now-RC.t<1000||now<RC.wait)return;var s=rcState(k);if(!s)return;RC.t=now;RC.busy=now;
 window.oxDB('sim_sync',{p:A.c,state:s,ack:RC.ack}).then(function(r){RC.busy=0;RC.err=0;if(!r)return;var sq=+r.seq||0;if(RC.ack==null||sq<RC.ack){RC.ack=sq;return}(r.cmds||[]).forEach(function(c){if(c&&+c.n>RC.ack){RC.ack=+c.n;try{rcDo(curK(),String(c.c))}catch(e){}}})})
 .catch(function(){RC.busy=0;RC.err++;RC.wait=Date.now()+Math.min(60000,1000*Math.pow(2,RC.err))})}
function rcDo(k,c){if(!k)return;var w=W(k),S=__SIMS[k],st=w&&w._sb;if(!w||!S||!st)return;var o=ovl(w),tog=function(){var g=$(k+'-go2'),sp=$(k+'-sp'),b=g&&!g.hidden?g:sp;if(b)b.click()};
 if(c==='q'){if(!o[0])beobAsk(k);return}
 if(c==='ok'){if(o[1]){var b=o[1].querySelector('.sqb button:not([hidden]):not([disabled])');if(b)b.click()}else if(S.phase==='pre'||(!S.run&&!S.done))tog();return}
 if(c==='pz'){if(!o[0]&&!S.done)tog();return}
 if(/^x[136]$/.test(c)){st.fast=false;tempo(k,+c.slice(1));return}
 if(c==='ff'){st.fast=true;return}
 if(c==='zx'){var z=w.querySelector('.sqzl');if(z)z.remove();return}
 if(c==='ab'){if(!o[0]&&!S.done){var a=document.querySelector('[data-abort="'+k+'"]');if(a)a.click()}return}
 var m={zl:'zl',neu:'new',aw:'aw',chk:'chk',rx:'x'}[c];if(m){var b2=w.querySelector('.sqrev [data-sqrv="'+m+'"]');if(b2)b2.click()}}
var RV={t:0,busy:0,s:null};
function rvOpen(){var o=$('simrc');if(!o){o=document.createElement('div');o.id='simrc';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o)}
 o.innerHTML='<div class="rcw"><div class="rch"><b>Remote control</b><button type="button" class="rcx" data-rc="close" aria-label="Close">×</button></div>'+
 '<div class="rcs"><p class="rct">Connecting …</p><p class="rcm"></p><div class="rcbar"><i></i></div><p class="rcw2" hidden></p><p class="rcq" hidden></p></div>'+
 '<button type="button" class="rcbig" data-rc="q">Pause and ask</button>'+
 '<button type="button" class="rcok" data-rc="ok">Continue</button>'+
 '<div class="rclab">Speed</div><div class="rcseg"><button type="button" data-rc="x1">1×</button><button type="button" data-rc="x3">3×</button><button type="button" data-rc="x6">6×</button><button type="button" data-rc="ff">Auto</button></div>'+
 '<div class="rcrow rcrun"><button type="button" data-rc="pz">Pause</button><button type="button" data-rc="ab">Stop test</button></div>'+
 '<div class="rcrow rcrev" hidden><button type="button" data-rc="zl">Slow motion</button><button type="button" data-rc="new">New case</button><button type="button" data-rc="aw">Award ceremony</button><button type="button" data-rc="rx">Close</button></div>'+
 '<p class="rchint">Open the test simulation on the projector on your computer with the same login. This phone then controls it.</p></div>';
 o.hidden=false;document.documentElement.classList.add('rcon');RV.s=null;RV.t=0;rvRender(null);rvTick()}
function rvClose(){var o=$('simrc');if(o)o.remove();document.documentElement.classList.remove('rcon')}
function mmss(s){s=Math.max(0,Math.round(+s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function rvRender(r){var o=$('simrc');if(!o)return;var s=r&&r.state,ok=!!(s&&s.k&&+r.age<8),q=function(x){return o.querySelector(x)},set=function(e,t){if(e&&e.textContent!==t)e.textContent=t};
 o.classList.toggle('rcoff',!ok);set(q('.rct'),ok?s.t:'No simulation on the projector');
 set(q('.rcm'),ok?mmss(s.tm)+' of '+mmss(s.dur)+' · '+(s.ph==='run'?'running':s.ph==='pause'?'paused':s.ph==='done'?'ended':'ready')+(s.ph==='run'?' · '+s.x+'×':''):'Open the test simulation and the projector view on your computer.');
 var bi=q('.rcbar i');if(bi){var p=ok&&s.dur?Math.min(100,Math.round(s.tm/s.dur*100)):0;if(bi.style.width!==p+'%')bi.style.width=p+'%'}
 var w2=q('.rcw2'),wn=ok&&s.warn&&s.ph!=='done';if(w2.hidden===wn)w2.hidden=!wn;set(w2,'Only for you: the warning sign has appeared.');
 var qq=q('.rcq'),hv=ok&&!!s.ov&&!!s.oh;if(qq.hidden===hv)qq.hidden=!hv;set(qq,hv?'On the projector: «'+s.oh+'»':'');
 var okb=q('[data-rc=ok]');set(okb,!ok?'Continue':s.ov==='rev'?'Evaluate protocol':s.ov?'Continue':s.ph==='pre'?'Start test':s.ph==='pause'?'Continue':'Continue');
 [].forEach.call(o.querySelectorAll('[data-rc]:not([data-rc=close])'),function(b){var c=b.dataset.rc,d=!ok||(c==='q'&&(s.ph!=='run'||!!s.ov))||(c==='ok'&&s.ph==='run'&&!s.ov)||((c==='pz'||c==='ab')&&(!!s.ov||s.ph==='done'||s.ph==='pre'))||(s.ov==='rev'&&/^(zl|neu|aw|rx)$/.test(c)&&(s.rv||[]).indexOf(c==='rx'?'x':c)<0)||(/^(x1|x3|x6|ff)$/.test(c)&&(s.ph==='done'));if(b.disabled!==d)b.disabled=d;
  var on=ok&&(c==='ff'?s.fast:/^x[136]$/.test(c)?!s.fast&&s.x===+c.slice(1):false);if(b.classList.contains('on')!==on)b.classList.toggle('on',on)});
 var pz=q('[data-rc=pz]');set(pz,ok&&s.ph==='pause'?'Continue':'Pause');
 var rv=q('.rcrev'),rn=q('.rcrun'),isr=ok&&s.ov==='rev';if(rv.hidden===isr)rv.hidden=!isr;if(rn.hidden===!isr)rn.hidden=isr}
function rvTick(){var o=$('simrc'),A=window.oxAcc&&window.oxAcc();if(!o||!A||!window.oxDB||document.hidden)return;var now=Date.now();if((RV.busy&&now-RV.busy<6000)||now-RV.t<1200)return;RV.t=now;RV.busy=now;
 window.oxDB('sim_state',{p:A.c}).then(function(r){RV.busy=0;RV.s=r;rvRender(r)}).catch(function(){RV.busy=0;rvRender(null)})}
function rvSend(c){var A=window.oxAcc&&window.oxAcc();if(!A||!window.oxDB)return;if(window.oxHap)try{oxHap('sel')}catch(e){}
 if(c==='ab'){var b=document.querySelector('#simrc [data-rc=ab]');if(b&&!b.classList.contains('sure')){b.classList.add('sure');b.textContent='Really abort?';setTimeout(function(){if(b.isConnected){b.classList.remove('sure');b.textContent='Stop test'}},3500);return}}
 window.oxDB('sim_cmd',{p:A.c,cmd:c}).then(function(n){if(n===-1){var m=document.querySelector('#simrc .rcm');if(m)m.textContent='The projector is not connected.'}RV.t=0;setTimeout(rvTick,500)}).catch(function(){})}
document.addEventListener('click',function(e){var t=e.target;var b=t.closest&&t.closest('#simrc [data-rc]');if(b){e.preventDefault();if(b.dataset.rc==='close')rvClose();else if(!b.disabled)rvSend(b.dataset.rc);return}
 var o=t.closest&&t.closest('[data-simrc]');if(o){e.preventDefault();e.stopPropagation();rvOpen()}},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('simrc')){e.preventDefault();e.stopImmediatePropagation();rvClose()}},true);
function rvTile(){var g=document.querySelector('#nvpg[data-k=unt] .nvutw');if(!g||g.querySelector('[data-simrc]'))return;var s=g.querySelector('[data-nvfn="bqStart"]');if(!s)return;var c=s.cloneNode(true);c.removeAttribute('data-nvfn');c.setAttribute('data-simrc','');
 var b=c.querySelector('b'),x=c.querySelector('.nvutx'),a=c.querySelector('.nvuta');if(b)b.textContent='Remote control (phone)';if(x)x.textContent='Control the test simulation on the projector with your phone: pause and ask, speed, next, slow motion.';if(a&&a.firstChild&&a.firstChild.nodeType===3)a.firstChild.textContent='Open';s.after(c)}
var PR={t:0,busy:0,r:null,seen:0,sv:{}};
function stName(){return (typeof spName==='function'&&spName())||(typeof rkName==='function'&&rkName())||''}
function prTick(){var A=window.oxAcc&&window.oxAcc();if(!A||!window.oxDB||(document.documentElement.dataset.role||'')!=='stud'||document.hidden)return;var now=Date.now(),sq=!!$('sq');if(sq)PR.seen=now;
 if(!sq&&!(PR.r&&now-PR.seen<180000))return;if((PR.busy&&now-PR.busy<8000)||now-PR.t<4000)return;var nm=stName();if(nm.length<2)return;PR.t=now;PR.busy=now;
 window.oxDB('sim_run_cur',{p:A.c,student:nm}).then(function(r){PR.busy=0;if(!r||!r.id||!Array.isArray(r.cells)){PR.r=null;prHide();return}PR.r=r;prShow(r)}).catch(function(){PR.busy=0})}
function prHide(){var d=$('sqpr');if(d)d.remove();document.documentElement.classList.remove('sqpron')}
function roleTx(n){for(var i=0;i<ROL.length;i++)if(ROL[i][0]===n)return ROL[i][1];return ''}
function prShow(r){var d=$('sqpr'),cells=r.cells.filter(function(c){return c&&c.l!=null});if(!cells.length&&!r.role){prHide();return}
 if(!d||d.dataset.id!==r.id){if(!d){d=document.createElement('div');d.id='sqpr';document.body.appendChild(d)}d.dataset.id=r.id;d.className='open';
  d.innerHTML='<button type="button" class="prh" data-prt aria-expanded="true"><b>Your log</b><span class="prc"></span><i class="prv"></i></button><div class="prb">'+(r.role?'<p class="prrole">Your role: <b>'+esc(r.role)+'</b>'+(roleTx(r.role)?' – '+esc(roleTx(r.role)):'')+'</p>':'')+
  (cells.length?'<p class="prtip">Write down each value at its logging time – as shown on the projector.</p><div class="prl">'+cells.map(function(c){return '<label class="prrow" data-due="'+(+c.due)+'"><span>'+esc(c.l)+'</span><input inputmode="decimal" autocomplete="off" data-prc="'+(+c.i)+'" aria-label="'+esc(c.l)+'"><small>'+esc(/–/.test(c.u||'')?'':c.u||'')+'</small><i class="prok" aria-hidden="true"></i></label>'}).join('')+'</div>':'')+'<p class="prend" hidden>Log closed – the evaluation follows on the projector.</p></div>'}
 var mine=r.mine||{},n=0,tm=r.tm,nowSet=false;
 [].forEach.call(d.querySelectorAll('.prrow'),function(l){var inp=l.querySelector('input'),i=inp.dataset.prc,v=mine[i];if(v!=null&&inp.value===''&&document.activeElement!==inp&&!PR.sv[r.id+':'+i])inp.value=String(v);
  var has=inp.value.trim()!=='';if(has)n++;if(l.classList.contains('done')!==(v!=null))l.classList.toggle('done',v!=null);
  var due=+l.dataset.due,now=tm!=null&&!nowSet&&!has&&due>=tm-20&&due<=tm+25;if(now)nowSet=true;if(l.classList.contains('now')!==now)l.classList.toggle('now',now);if(inp.disabled!==!r.open)inp.disabled=!r.open});
 var c=d.querySelector('.prc'),ct=n+' of '+cells.length;if(c&&c.textContent!==ct)c.textContent=cells.length?ct:'';var e=d.querySelector('.prend');if(e&&e.hidden===!r.open)e.hidden=!!r.open;
 document.documentElement.classList.add('sqpron');var h=d.offsetHeight;document.documentElement.style.setProperty('--sqprh',h+'px')}
function prSave(inp){var r=PR.r,A=window.oxAcc&&window.oxAcc();if(!r||!A||!window.oxDB)return;var raw=inp.value.trim().replace(',','.'),v=raw===''?null:+raw,l=inp.closest('.prrow'),key=r.id+':'+inp.dataset.prc;
 if(raw!==''&&!isFinite(v)){l.classList.add('bad');return}l.classList.remove('bad');PR.sv[key]=1;
 window.oxDB('sim_prot_put',{p:A.c,student:stName(),rid:r.id,cell:+inp.dataset.prc,val:v}).then(function(x){delete PR.sv[key];if(x&&x.ok){l.classList.toggle('done',v!=null);if(PR.r&&PR.r.id===r.id){r.mine=r.mine||{};if(v==null)delete r.mine[inp.dataset.prc];else r.mine[inp.dataset.prc]=v;prShow(r)}if(v!=null&&window.oxHap)try{oxHap('ok')}catch(e){}}else if(x&&x.err==='closed'){PR.t=0}}).catch(function(){delete PR.sv[key]})}
document.addEventListener('input',function(e){var i=e.target;if(!i.matches||!i.matches('#sqpr input[data-prc]'))return;clearTimeout(i._t);i._t=setTimeout(function(){prSave(i)},700)},true);
document.addEventListener('change',function(e){var i=e.target;if(!i.matches||!i.matches('#sqpr input[data-prc]'))return;clearTimeout(i._t);prSave(i)},true);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#sqpr [data-prt]');if(!b)return;var d=$('sqpr'),op=!d.classList.contains('open');d.classList.toggle('open',op);b.setAttribute('aria-expanded',op);document.documentElement.style.setProperty('--sqprh',d.offsetHeight+'px')},true);
function runStart(k,map){var w=W(k),S=__SIMS[k],st=w&&w._sb,A=window.oxAcc&&window.oxAcc();if(!st||!S||!A||!window.oxDB||!SQ||!SQ.cls||st.rid!==undefined)return;st.rid=null;
 var cells=(S.cells||[]).map(function(c,i){return c&&typeof c.v==='number'&&!c.chk&&!c.opt&&c.due!=null?{i:i,l:String(c.l||''),u:String(c.u||''),due:+c.due}:null}).filter(Boolean).sort(function(a,b){return a.due-b.due}).slice(0,60);
 window.oxDB('sim_run_start',{p:A.c,class_name:SQ.cls,test:NM[w.dataset.beob]||'',cells:cells,roles:map||{}}).then(function(id){if(id&&w._sb===st)st.rid=id}).catch(function(){})}
function endData(k,st,done){var A=window.oxAcc&&window.oxAcc(),P=[],fin=false,end=function(){if(fin)return;fin=true;done()};if(!st||!A||!window.oxDB){end();return}
 if(st.rid){var rid=st.rid;P.push(window.oxDB('sim_prot_all',{p:A.c,rid:rid}).then(function(L){st.prot=Array.isArray(L)?L:null;window.oxDB('sim_run_close',{p:A.c,rid:rid}).catch(function(){})}).catch(function(){}))}
 if(st.al&&st.al.ids.length){var t0=Date.now();P.push(window.oxDB('quiz_times',{p:A.c,rids:st.al.ids.slice(-80)}).then(function(r){if(r&&Array.isArray(r.rows)){var sn=Date.parse(r.now);st.qt={off:isFinite(sn)?sn-(t0+Date.now())/2:0,rows:r.rows}}}).catch(function(){}))}
 if(!P.length){end();return}Promise.all(P).then(end,end);setTimeout(end,5000)}
function protRes(k,st){var S=__SIMS[k];if(!st||!st.rid&&!st.prot)return null;var L=st.prot;if(!L)return null;if(!L.length)return {t:'Log on phones: nobody entered any values.'};
 var C=S&&S.cells||[],due=function(c){return c&&typeof c.v==='number'&&c.due!=null&&c.due<=(S.t||0)+1&&!c.chk&&!c.opt},per={},tot=0,ok=0;
 var need=C.map(function(c,i){return due(c)?i:-1}).filter(function(i){return i>=0});if(!need.length)return null;
 L.forEach(function(x){var n=String(x.name||x.k);(per[n]=per[n]||{ok:0,map:{}}).map[x.cell]=+x.val});
 Object.keys(per).forEach(function(n){var p=per[n];need.forEach(function(i){var v=p.map[i],c=C[i];if(v!=null&&isFinite(v)&&Math.abs(v-c.v)<=(+c.tol||1)+1e-9)p.ok++});p.pc=Math.round(p.ok/need.length*100);tot+=need.length;ok+=p.ok});
 var nm=Object.keys(per),best=nm.sort(function(a,b){return per[b].pc-per[a].pc}).filter(function(n){return per[n].pc>=50}).slice(0,3);
 return {t:'Log on phones: '+nm.length+' '+(nm.length===1?'Person':'people')+', '+Math.round(ok/tot*100)+' % of the due values logged correctly.'+(best.length?' Most accurate: '+best.map(function(n){return n+' ('+per[n].pc+' %)'}).join(', ')+'.':''),p:Math.round(ok/tot*100),n:nm.length}}
function reactExact(st){if(!st||!st.qt||!st.al)return '';var W0=st.tl.filter(function(e){return WARN[e.n]&&e.w}).map(function(e){return e.w});if(!W0.length)return '';var first={};
 st.qt.rows.forEach(function(r){if(!st.al.cor[r.rid])return;var at=Date.parse(r.at)-st.qt.off,w0=null;W0.forEach(function(w){if(w<=at+500)w0=w});if(w0==null)return;var n=String(r.name||'');if(first[n]==null)first[n]=Math.max(0,(at-w0)/1000)});
 var nm=Object.keys(first);if(!nm.length)return '';nm.sort(function(a,b){return first[a]-first[b]});var av=nm.reduce(function(s,n){return s+first[n]},0)/nm.length;
 return 'Reaction time: fastest '+nm[0]+' after '+Math.max(1,Math.round(first[nm[0]]))+' s'+(nm.length>1?', on average '+Math.max(1,Math.round(av))+' s ('+nm.length+' reports)':'')+'.'}
setInterval(function(){try{rcTick();rvTick();rvTile();prTick()}catch(e){}},500);
})();/*<SIMQJS*/
;/*RANGKLJS>*/(function(){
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
  var rows=o.querySelectorAll('.lr');o._L.forEach(function(x,i){var r=rows[i],d=pos[key(x)]==null?0:pos[key(x)]-i;if(!r||!d||r.querySelector('.rktr'))return;
   var s=document.createElement('span');s.className='rktr '+(d>0?'up':'dn');s.innerHTML=(d>0?UP:DN)+Math.abs(d);s.setAttribute('aria-label',(d>0?'Places gained':'Places lost')+': '+Math.abs(d));r.querySelector('.p').appendChild(s)})}).catch(function(){})}
window.oxRkLad=function(O,L,me,sh){var h=O.ladder(L,me,sh);if(L.length<3)return h;
 var d=document.createElement('div');d.innerHTML=h;var r=[].slice.call(d.children),p=document.createElement('div');p.className='rkpod';
 r.slice(0,3).forEach(function(x,i){x.classList.add('pl'+(i+1));p.appendChild(x)});d.insertBefore(p,d.firstChild);return d.innerHTML};
window.oxRkDone=function(o){setTimeout(function(){trend(o)},60);
 if(!o.querySelector('.rkadm')||o.querySelector('[data-rkceremony]')||!(o._L&&o._L.length>2))return;
 var b=document.createElement('button');b.type='button';b.className='rkcer';b.setAttribute('data-rkceremony','');b.innerHTML=CUP+'<span>Show award ceremony</span>';var s=o.querySelector('.rkseg');if(s)s.after(b)};
function calm(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}}
function ceremony(L,title){var O=window.OXR;if(!O||!L||L.length<3)return;var old=$('rkcer');if(old)old.remove();
 var o=document.createElement('div');o.id='rkcer';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Award ceremony');
 o.innerHTML='<button type="button" class="rkcx" data-rkcx aria-label="Close">'+X+'</button><div class="rkch"><small>'+E(title||'')+'</small><h2>Award ceremony</h2></div><div class="rkcs">'+[1,0,2].map(function(i){var x=L[i],t=O.tierOf(x.pts||0);return '<div class="rkcp c'+(i+1)+'" data-c="'+(i+1)+'"><span class="rkcb">'+O.badge(t)+'</span><b>'+E(x.name)+'</b><small>'+E(O.T[t].n)+'</small><div class="rkcst"><i>'+(i+1)+'</i><em>'+O.fmt(x.pts||0)+'</em></div></div>'}).join('')+'</div><button type="button" class="rkcn" data-rkcn>Show 3rd place</button>';
 document.body.appendChild(o);var n=3,btn=o.querySelector('[data-rkcn]');
 function next(){if(n<1){o.remove();return}var c=o.querySelector('[data-c="'+n+'"]');c.classList.add('on');if(n===1&&!calm())conf(o);n--;btn.textContent=n===2?'Show 2nd place':n===1?'Show 1st place':'Done'}
 o._next=next;btn.addEventListener('click',next);btn.focus();
 o.addEventListener('click',function(e){if(e.target.closest('[data-rkcx]'))o.remove()})}
function conf(o){var C=['#f0c23b','#c3ccd6','#cd8a4f','#7fd6cd','#7fb0ff','#f0634f'],d=document.createElement('div');d.className='rkconf';d.setAttribute('aria-hidden','true');
 for(var i=0;i<60;i++){var s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.background=C[i%6];s.style.animationDelay=Math.random()*1.2+'s';s.style.animationDuration=2.4+Math.random()*1.8+'s';d.appendChild(s)}o.appendChild(d);setTimeout(function(){d.remove()},6000)}
function demoUp(){var O=window.OXR,go=function(){O=window.OXR;if(!O)return;var old=$('rkdem');if(old)old.remove();var o=document.createElement('div');o.id='rkdem';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Show rank-up');
  o.innerHTML='<div class="rkdb"><div class="rkdh"><div><small>For display only, points stay the same</small><h3>Show rank-up</h3></div><button type="button" class="rkcx" data-rkdx aria-label="Close">'+X+'</button></div><div class="rkdg">'+O.T.map(function(t,i){return i?'<button type="button" class="lr r'+i+'" data-rkdu="'+i+'"><span class="bd">'+O.badge(i)+'</span><b>'+E(t.n)+'</b></button>':''}).join('')+'</div></div>';
  document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-rkdx]')){o.remove();return}var b=e.target.closest('[data-rkdu]');if(!b)return;var i=+b.dataset.rkdu,T=O.T;Promise.resolve(O.up(i-1,i,T[i].p-60,T[i].p,'')).catch(function(){})})};
 try{rkLib().then(go)}catch(e){go()}}
window.oxRkShow={ceremony:ceremony,demo:demoUp};
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
 if(t.closest('[data-rkceremony]')){var o=t.closest('.rkadm');while(o&&!o._L)o=o.parentElement;if(o)ceremony(o._L.slice(0,3),o._k||'');return}
 if(t.closest('[data-rkdemo]'))demoUp()});
document.addEventListener('keydown',function(e){var c=$('rkcer'),d=$('rkdem');if(e.key==='Escape'){if(c){c.remove();e.stopImmediatePropagation()}else if(d&&!$('oxr-stage')){d.remove();e.stopImmediatePropagation()}}
 else if(c&&(e.key==='ArrowRight'||e.key==='PageDown')){e.preventDefault();c._next()}},true);
try{var R0=$('rkout');if(R0&&R0._L)window.oxRkDone(R0)}catch(e){}
})();/*<RANGKLJS*/
;/*KWJS>*/(function(){try{if(!document.getElementById("kwcss")){var st=document.createElement("style");st.id="kwcss";st.textContent=".kwseg{position:relative;display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));padding:4px;margin:0 0 12px;border-radius:999px;background:#fff;border:1px solid #e3e5e9;box-shadow:0 2px 10px rgb(44 46 51/.06);isolation:isolate}\n.kwseg button{all:unset;position:relative;z-index:1;min-height:40px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 10px;border-radius:999px;font-weight:700;font-size:14px;color:#5b5f66;cursor:pointer;transition:color .3s;-webkit-tap-highlight-color:transparent}\n.kwseg button.on{color:#fff}.kwseg button.on.c{color:#2a1e02}\n.kwseg button:focus-visible{outline:2px solid #16171a;outline-offset:2px}\n.kwpill{position:absolute;z-index:0;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/var(--n,2));border-radius:999px;background:#16171a;box-shadow:0 2px 8px rgb(0 0 0/.18);transform:translateX(calc(100% * var(--i,0)));transition:transform .32s cubic-bezier(.3,.7,.2,1),background .32s}\n.kwpill.c{background:linear-gradient(135deg,#d9b24a,#f1d98a 55%,#c9971a)}\nhtml[data-theme=dark] .kwseg{background:#1c1e22;border-color:#2f3238}html[data-theme=dark] .kwseg button{color:#aeb3bb}html[data-theme=dark] .kwseg button.on{color:#fff}html[data-theme=dark] .kwpill{background:#fff}html[data-theme=dark] .kwseg button.on:not(.c){color:#16171a}html[data-theme=dark] .kwseg button.on.c{color:#2a1e02}\n#kwdlg{position:fixed;inset:0;z-index:2147482000;background:rgb(22 23 26/.45);display:flex;align-items:center;justify-content:center;padding:16px}\n#kwdlg .kwbox{width:min(440px,100%);background:#fff;color:#16171a;border-radius:22px;padding:20px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px rgb(0 0 0/.25)}\n#kwdlg .kwh{font-size:19px}#kwdlg p{margin:0;font-size:14px;line-height:1.4;color:#3f434a}\n#kwdlg .kwls{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}\n#kwdlg .kwls li{display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:center;padding:10px 12px;border-radius:12px;background:#f4f4f2}\n#kwdlg .kwls small{grid-column:1;font-size:12px;color:#5b5f66;overflow-wrap:anywhere}#kwdlg .kwls b{grid-column:1}\n#kwdlg .kwls em,#kwdlg .kwls button{grid-column:2;grid-row:1/span 2;font-style:normal;font-size:13px;font-weight:700}\n#kwdlg .kwls button{min-height:40px;padding:0 12px;border-radius:10px;border:1px solid #d5d8dd;background:#fff;cursor:pointer}\n#kwdlg .kwin{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700}\n#kwdlg .kwin input{min-height:46px;border-radius:12px;border:1px solid #d5d8dd;padding:0 12px;font:600 16px 'DM Sans',system-ui,sans-serif;text-transform:uppercase}\n#kwdlg .kwerr{min-height:18px;color:#b3243f;font-size:13px}\n#kwdlg .kwbtn{display:flex;gap:8px}#kwdlg .kwbtn button{flex:1;min-height:48px;border-radius:14px;border:1px solid #d5d8dd;background:#fff;font:700 15px 'DM Sans',system-ui,sans-serif;cursor:pointer;color:#16171a}\n#kwdlg .kwbtn .kwok{background:#16171a;color:#fff;border-color:#16171a}\n@media (prefers-reduced-motion:reduce){.kwpill,#kwov,#kwov .kwlab,.kwseg button{transition:none}}\n.kwtoast{position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483001;max-width:min(420px,92vw);padding:12px 16px;border-radius:14px;background:#16171a;color:#fff;font:600 14px/1.35 'DM Sans',system-ui,sans-serif;box-shadow:0 10px 30px rgb(0 0 0/.25)}\n#kwov{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;opacity:0;transition:opacity .18s ease;pointer-events:none;background:#fff}\n#kwov.on{opacity:1;pointer-events:auto}#kwov.in{transition:opacity .28s ease}\n#kwov .kwc{display:flex;flex-direction:column;align-items:center;gap:16px;transform:translateY(6px) scale(.97);opacity:0;transition:transform .3s cubic-bezier(.2,.8,.3,1),opacity .22s}\n#kwov.on .kwc,#kwov.back .kwc{transform:none;opacity:1}\n#kwov .kwlogo{width:88px;height:88px;display:block;border-radius:50%}\n#kwov .kwlab{font:800 30px/1.15 'DM Sans',system-ui,sans-serif;letter-spacing:.01em;color:#16171a}\n#kwov .kwlab.gold{background:linear-gradient(90deg,#a87e14,#e0bd5a 45%,#a87e14);-webkit-background-clip:text;background-clip:text;color:transparent}\n#kwov .kwlab.blue{color:#1f4f9c}\nhtml[data-theme=dark] #kwov .kwlab{color:#fff}html[data-theme=dark] #kwov .kwlab.blue{color:#8fb4ff}\n@media (prefers-reduced-motion:reduce){#kwov,#kwov .kwc{transition:none}}\n.kwseg{overflow:visible;z-index:6}.kwtip{position:absolute;z-index:3;left:50%;top:calc(100% + 10px);transform:translateX(-50%);width:max-content;max-width:min(300px,86vw);padding:10px 14px;border-radius:14px;background:#16171a;color:#fff;font:600 14px/1.35 'DM Sans',system-ui,sans-serif;text-align:center;box-shadow:0 10px 26px rgb(0 0 0/.22);animation:kwtipin .35s cubic-bezier(.2,.8,.3,1.2) both;cursor:pointer}\n.kwtip::before{content:'';position:absolute;left:50%;top:-6px;width:12px;height:12px;margin-left:-6px;background:#16171a;transform:rotate(45deg);border-radius:2px}\n.kwtip.out{opacity:0;transform:translateX(-50%) translateY(-4px);transition:opacity .25s,transform .25s}\n@keyframes kwtipin{from{opacity:0;transform:translateX(-50%) translateY(6px)}to{opacity:1;transform:translateX(-50%)}}\n@media (prefers-reduced-motion:reduce){.kwtip{animation:none}}\n#kwsh{position:fixed;inset:0;z-index:2147482500;background:rgb(22 23 26/0);display:flex;align-items:flex-end;justify-content:center;transition:background .22s}\n#kwsh.on{background:rgb(22 23 26/.4)}\n#kwsh .kwshb{width:min(480px,100%);background:#fff;color:#16171a;border-radius:24px 24px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;transform:translateY(100%);transition:transform .28s cubic-bezier(.2,.8,.3,1)}\n#kwsh.on .kwshb{transform:none}\n@media (min-width:760px){#kwsh{align-items:center}#kwsh .kwshb{border-radius:22px;transform:translateY(12px) scale(.98);opacity:0;transition:transform .25s,opacity .2s}#kwsh.on .kwshb{transform:none;opacity:1}}\n#kwsh .kwh{font-size:18px;margin:0 4px 4px}\n#kwsh .kwsr{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:12px;min-height:60px;padding:10px 14px;border-radius:16px;border:1px solid #e3e5e9;cursor:pointer;-webkit-tap-highlight-color:transparent}\n#kwsh .kwsr:focus-visible{outline:2px solid #16171a;outline-offset:2px}\n#kwsh .kwsr.on{background:#f4f4f2;cursor:default}\n#kwsh .kwsd{width:12px;height:12px;border-radius:50%;background:#16171a;flex:none}#kwsh .kwsr.c .kwsd{background:linear-gradient(135deg,#b8891a,#f1d98a)}#kwsh .kwsr.s .kwsd{background:#1f4f9c}\n#kwsh .kwst{display:flex;flex-direction:column;flex:1;min-width:0}#kwsh .kwst b{font-size:16px}#kwsh .kwst small{font-size:12.5px;color:#5b5f66;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#kwsh em{font-style:normal;font-size:12.5px;font-weight:700;color:#5b5f66}\nhtml[data-theme=dark] #kwsh .kwshb{background:#1c1e22;color:#fff}html[data-theme=dark] #kwsh .kwsr{border-color:#2f3238}html[data-theme=dark] #kwsh .kwsr.on{background:#26292e}html[data-theme=dark] #kwsh .kwst small,html[data-theme=dark] #kwsh em{color:#aeb3bb}\n@media (prefers-reduced-motion:reduce){#kwsh,#kwsh .kwshb{transition:none}}";document.head.appendChild(st)}}catch(e){}})();/* kw 2112 */
(function(){
KL='oxivo-konten',GO='oxivo-kwgo',H=document.documentElement;
var RN={stud:'Students',coach:'Trainer',doz:'Lecturers',admin:'Admin',all:'Full view'};
function T(s){return s}
function E(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ls(){try{var a=JSON.parse(localStorage.getItem(KL)||'[]');return Array.isArray(a)?a.filter(function(x){return x&&x.c}):[]}catch(e){return []}}
function save(a){try{localStorage.setItem(KL,JSON.stringify(a.slice(0,3)))}catch(e){}}
function up(c){return String(c||'').trim().toUpperCase()}
function cur(){var A=window.oxAcc&&oxAcc();if(!A||!A.c)return null;var o=window.oxKwCur&&oxKwCur()||{};return {c:up(A.c),r:A.s||'all',l:A.l||'',own:o.own||''}}
function on(){var a=ls();if(a.length<2)return false;return !!(window.OXKWALL||a.some(function(x){return x.r==='admin'}))}
function sync(){var c=cur();if(!c)return ls();var a=ls(),i=a.findIndex(function(x){return up(x.c)===c.c});if(i<0)return a;a[i].r=c.r;if(c.l)a[i].l=c.l;if(c.own&&!/~$/.test(c.own))a[i].own=c.own;save(a);return a}
function lab(x){return T(RN[x.r]||x.l||x.c)}
function lay(bg,l,r,inn){H.style.setProperty('--kwbg',bg);H.style.setProperty('--kwlab',JSON.stringify(String(l||'')));H.style.setProperty('--kwcol',r==='coach'?'#b0841a':r==='stud'?'#1f4f9c':(H.getAttribute('data-theme')==='dark'?'#fff':'#16171a'));try{H.style.setProperty('--kwimg',window.__KWIMG[r==='coach'?'c':r==='stud'?'s':'k'])}catch(e){}
 if(inn){H.classList.add('kwpre','kwout');requestAnimationFrame(function(){requestAnimationFrame(function(){H.classList.remove('kwout')})})}else H.classList.add('kwpre')}
function shared(){try{return localStorage.getItem('oxivo-shared')==='1'}catch(e){return false}}
function go(c){var a=sync(),me=cur(),t=a.find(function(x){return up(x.c)===up(c)});if(!t||!me||up(t.c)===me.c||!window.oxKwSwap)return;
 var own=t.own||window.oxKwId(t.c)+(t.r==='stud'?'~':'');if(t.r==='stud'&&shared())own=window.oxKwId(t.c)+'~';
 var dk=H.getAttribute('data-theme')==='dark',bg=dk?'#121417':'#ffffff';
 var np=document.getElementById('nvpg'),pgk=np&&!np.hidden?np.dataset.k||'':'';try{sessionStorage.setItem(GO,JSON.stringify({r:t.r,l:lab(t),bg:bg,pg:pgk,t:Date.now()}))}catch(e){}
 lay(bg,lab(t),t.r,1);
 H.classList.add('kwbusy');
 var fail=function(m){H.classList.add('kwout');setTimeout(function(){H.classList.remove('kwpre','kwout')},260);H.classList.remove('kwbusy');try{sessionStorage.removeItem(GO)}catch(e){}window.__kwFail=m;toast(m)};
 var chk=new Promise(function(res){var done=0,fin=function(v){if(!done){done=1;res(v)}};setTimeout(function(){fin('to')},2500);try{window.oxDB('check_code',{p:up(t.c),count_use:false}).then(function(d){if(d){try{var m=JSON.parse(localStorage.getItem('oxivo-dbc')||'{}');m[up(t.c)]=d;localStorage.setItem('oxivo-dbc',JSON.stringify(m))}catch(e){}}fin(d?'ok':'bad')}).catch(function(){fin('net')})}catch(e){fin('net')}});
 var wait=new Promise(function(res){setTimeout(res,180)});
 Promise.all([chk,wait]).then(function(v){if(v[0]==='bad'){fail('This account is no longer valid.');return}
  var r=window.oxKwSwap({c:t.c,own:own});if(r===false){fail(v[0]==='ok'?'Switching didn’t work. Please try again.':'No connection.');return}
  try{localStorage.setItem('oxivo-kwlast',up(t.c))}catch(e){}location.reload()})}
function toast(m){var d=document.createElement('div');d.className='kwtoast';d.setAttribute('role','status');d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove()},3200)}
window.oxKwGo=go;
function hap(){try{if(window.oxHap){oxHap('sel');return}var P=window.Capacitor&&Capacitor.Plugins,o=P&&P.OxHaptic,h=P&&P.Haptics;if(o){o.select();return}if(h){h.selectionChanged?h.selectionChanged():h.impact({style:'LIGHT'});return}if(navigator.vibrate&&!/iP(hone|ad|od)/.test(navigator.userAgent))navigator.vibrate(8)}catch(e){}}
function sheet(){if(!on()||document.getElementById('kwsh'))return;var a=sync(),me=cur();if(!me)return;hap();
 var d=document.createElement('div');d.id='kwsh';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Switch account');
 d.innerHTML='<div class="kwshb"><b class="kwh">Switch account</b>'+a.map(function(x){var act=up(x.c)===me.c;return '<button type="button" class="kwsr'+(act?' on':'')+(x.r==='coach'?' c':x.r==='stud'?' s':'')+'"'+(act?' aria-current="true"':' data-kwgo="'+E(up(x.c))+'"')+'><span class="kwsd"></span><span class="kwst"><b>'+E(lab(x))+'</b><small>'+E(x.l||'')+'</small></span>'+(act?'<em>active</em>':'')+'</button>'}).join('')+'</div>';
 document.body.appendChild(d);requestAnimationFrame(function(){d.classList.add('on')})}
function shx(){var d=document.getElementById('kwsh');if(d){d.classList.remove('on');setTimeout(function(){d.remove()},220)}}
(function(){var tm=0,fired=0,sx=0,sy=0;
 document.addEventListener('pointerdown',function(e){var b=e.target&&e.target.closest&&e.target.closest('#uemeh,.oxtme');if(!b||!on())return;fired=0;sx=e.clientX;sy=e.clientY;clearTimeout(tm);tm=setTimeout(function(){fired=1;sheet()},480)},true);
 document.addEventListener('pointermove',function(e){if(tm&&(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10)){clearTimeout(tm);tm=0}},true);
 ['pointerup','pointercancel'].forEach(function(n){document.addEventListener(n,function(){clearTimeout(tm);tm=0},true)});
 document.addEventListener('click',function(e){if(fired&&e.target&&e.target.closest&&e.target.closest('#uemeh,.oxtme')){fired=0;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()}},true);
 document.addEventListener('contextmenu',function(e){if(e.target&&e.target.closest&&e.target.closest('#uemeh,.oxtme')&&on())e.preventDefault()},true)})();
window.oxKwSheet=sheet;

(function(){var g=null;try{g=JSON.parse(sessionStorage.getItem(GO)||'null')}catch(e){}if(!g)return;try{sessionStorage.removeItem(GO)}catch(e){}
 if(Date.now()-(g.t||0)>15000){H.classList.remove('kwpre');return}lay(g.bg||'#fff',g.l,g.r,0);var t0=Date.now();
  var shown=0,fade=function(w){window.__kwFade=[w,Date.now()-t0];H.classList.add('kwout');setTimeout(function(){H.classList.remove('kwpre','kwout')},320)};
  (function wait(){var el=Date.now()-t0,gate=document.querySelector('#oxgate:not([hidden])');
   if(el>3200){fade('zeit');return}
   if(document.readyState==='complete'&&el>300&&window.oxNav2&&document.querySelector('.nvdock,#nvdock,nav')){
    if(gate){fade('gate');return}
    if(g.pg&&!shown){shown=1;try{window.oxNav2.go(g.pg)}catch(e){}setTimeout(wait,380);return}
    var main=document.getElementById('nvpg');if((!g.pg||(main&&!main.hidden&&main.dataset.k===g.pg))){fade('ok');return}}
   setTimeout(wait,60)})()})();
function seg(){var p=document.getElementById('nvpg');if(!p||p.hidden||p.dataset.k!=='prof')return;var old=p.querySelector('.kwseg');if(!on()){if(old)old.remove();return}if(old)return;
 var a=sync(),me=cur();if(!me)return;var hd=p.querySelector('.nvdark');if(!hd)return;
 var b=a.map(function(x){var act=up(x.c)===me.c;return '<button type="button" role="tab" aria-selected="'+act+'" class="'+(act?'on ':'')+(x.r==='coach'?'c':'')+'" data-kwgo="'+E(up(x.c))+'">'+E(lab(x))+'</button>'}).join('');
 var i=a.findIndex(function(x){return up(x.c)===me.c});
 var d=document.createElement('div');d.className='kwseg';d.setAttribute('role','tablist');d.setAttribute('aria-label',T('Switch account'));d.style.setProperty('--n',a.length);d.style.setProperty('--i',Math.max(0,i));
 d.innerHTML='<i class="kwpill'+(me.r==='coach'?' c':'')+'"></i>'+b;hd.parentNode.insertBefore(d,hd);tip(d)}
function tip(d){try{if(localStorage.getItem('oxivo-kwtip'))return;localStorage.setItem('oxivo-kwtip','1')}catch(e){return}var t=document.createElement('div');t.className='kwtip';t.setAttribute('role','status');t.textContent='Switch between your accounts here with one tap.';d.appendChild(t);var x=function(){t.classList.add('out');setTimeout(function(){t.remove()},300)};setTimeout(x,6000);t.addEventListener('click',x)}
function adm(){var p=document.getElementById('nvpg');if(!p||p.hidden||p.dataset.k!=='prof'||p.querySelector('.kwadd'))return;var me=cur();if(!me||me.r!=='admin'&&!ls().some(function(x){return x.r==='admin'}))return;
 var g=p.querySelector('.nvadmg .nvl');if(!g)return;
 g.insertAdjacentHTML('beforeend','<button type="button" class="nvr kwadd" data-kwadd><span class="nvic blk"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10M7 7l3-3M7 7l3 3M17 17H7M17 17l-3-3M17 17l-3 3"/></svg></span><span class="nvt"><b>'+E(T('Test account switching'))+'</b><small>'+E(T('Link a second account on this device'))+'</small></span></button>')}
function dlg(){if(document.getElementById('kwdlg'))return;var a=sync(),me=cur();var d=document.createElement('div');d.id='kwdlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 var rows=a.map(function(x){return '<li><b>'+E(lab(x))+'</b><small>'+E(x.l||'')+' · <code>'+E(up(x.c))+'</code></small>'+(me&&up(x.c)===me.c?'<em>'+E(T('active'))+'</em>':'<button type="button" data-kwdel="'+E(up(x.c))+'">'+E(T('Remove'))+'</button>')+'</li>'}).join('');
 d.innerHTML='<div class="kwbox"><b class="kwh">'+E(T('Test account switching'))+'</b><p>'+E(T('Link a second account. Then switch at the top of your profile with one tap – no new sign-in.'))+'</p>'+(rows?'<ul class="kwls">'+rows+'</ul>':'')+
 '<label class="kwin">'+E(T('Access code'))+'<input id="kwcode" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="z. B. TR-ABC123"></label><p class="kwerr" id="kwerr" aria-live="polite"></p><div class="kwbtn"><button type="button" data-kwx>'+E(T('Close'))+'</button><button type="button" class="kwok" data-kwsave>'+E(T('Link'))+'</button></div></div>';
 document.body.appendChild(d);setTimeout(function(){try{d.querySelector('#kwcode').focus()}catch(e){}},60)}
function add(){var i=document.getElementById('kwcode'),er=document.getElementById('kwerr'),c=up(i&&i.value);if(!c){if(er)er.textContent=T('Please enter a code.');return}
 var me=cur();if(!me)return;if(c===me.c){if(er)er.textContent=T('This is your active account.');return}if(window.oxIsB&&oxIsB(c)){if(er)er.textContent=T('Basic codes cannot be linked.');return}
 if(er)er.textContent=T('Checking code …');
 window.oxDB('check_code',{p:c,count_use:false}).then(function(d){if(!d){if(er)er.textContent=T('Code invalid or expired.');return}
  try{var m=JSON.parse(localStorage.getItem('oxivo-dbc')||'{}');m[c]=d;localStorage.setItem('oxivo-dbc',JSON.stringify(m))}catch(e){}
  var r=d.role;if((!r||r==='all')&&(d.class||/^klasse\b/i.test(d.label||'')))r='stud';
  var a=ls();if(!a.some(function(x){return up(x.c)===me.c}))a.unshift({c:me.c,r:me.r,l:me.l,own:me.own&&!/~$/.test(me.own)?me.own:''});
  a=a.filter(function(x){return up(x.c)!==c});a.push({c:c,r:r||'all',l:d.label||'',own:''});save(a);
  var x=document.getElementById('kwdlg');if(x)x.remove();var p=document.getElementById('nvpg');if(p){var s=p.querySelector('.kwseg');if(s)s.remove()}seg()}).catch(function(){if(er)er.textContent=T('No connection.')})}
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var b;
 if(t.id==='kwsh'){shx();return}if((b=t.closest('[data-kwgo]'))){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();hap();if(b.classList.contains('on'))return;var s=b.closest('.kwseg');if(s){var i=[].indexOf.call(s.querySelectorAll('[data-kwgo]'),b);s.style.setProperty('--i',i);var pl=s.querySelector('.kwpill');if(pl)pl.classList.toggle('c',b.classList.contains('c'));s.querySelectorAll('[data-kwgo]').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)})}
  setTimeout(function(){go(b.dataset.kwgo)},180);return}
 if(t.closest('[data-kwadd]')){e.preventDefault();e.stopPropagation();dlg();return}
 if(t.closest('[data-kwx]')||t.id==='kwdlg'){var d=document.getElementById('kwdlg');if(d)d.remove();return}
 if(t.closest('[data-kwsave]')){add();return}
 if((b=t.closest('[data-kwdel]'))){var c=b.dataset.kwdel,a=ls().filter(function(x){return up(x.c)!==c});save(a.length>1?a:[]);var d2=document.getElementById('kwdlg');if(d2)d2.remove();dlg();var p=document.getElementById('nvpg'),s2=p&&p.querySelector('.kwseg');if(s2)s2.remove();seg();return}},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var d=document.getElementById('kwdlg');if(d)d.remove();shx()}if(e.key==='Enter'&&e.target&&e.target.id==='kwcode')add()});
var q=0;function tick(){q=0;try{sync();seg();adm()}catch(e){}}
try{new MutationObserver(function(){if(!q){q=1;requestAnimationFrame(tick)}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','data-k']})}catch(e){}
setTimeout(tick,500);
})();/*<KWJS*/
;/*D2212JS>*/(function(){
 const H=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!document.getElementById('d2css')){const st=document.createElement('style');st.id='d2css';st.textContent="html body #nvpg .nvgrid .nvdark.mecard{background:linear-gradient(135deg,var(--mC,#2a2c31) 0%,var(--mB,#45484f) 36%,color-mix(in srgb,var(--mA,#c9ccd2) 55%,var(--mB,#45484f)) 52%,var(--mB,#45484f) 68%,var(--mC,#2a2c31) 100%)!important;color:var(--mT,#fff)!important;border:0!important;box-shadow:0 12px 30px color-mix(in srgb,var(--mC,#000) 32%,transparent),inset 0 1px 0 rgb(255 255 255/.35)!important;padding:20px 54px 20px 20px!important;gap:16px!important;overflow:hidden;isolation:isolate}html body #nvpg .nvgrid .nvdark.mecard::before{content:\"\";position:absolute;inset:0;z-index:-1;background:radial-gradient(120% 90% at 0% 0%,rgb(255 255 255/.28),transparent 55%);pointer-events:none}html body #nvpg .nvdark.mecard .nvav2{width:76px!important;height:76px!important;flex:none;font-size:25px!important;color:var(--mC,#16171a)!important;background:#fff!important;border:0!important;box-shadow:0 0 0 3px var(--d2pc,rgb(255 255 255/.5)),0 6px 16px rgb(0 0 0/.22)}html body #nvpg .nvdark.mecard .nvav2::after{content:\"\";position:absolute;inset:-7px;border-radius:50%;background:conic-gradient(var(--mT,#fff) var(--d2p,0%),color-mix(in srgb,var(--mT,#fff) 22%,transparent) 0);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3.5px),#000 calc(100% - 3px));mask:radial-gradient(farthest-side,transparent calc(100% - 3.5px),#000 calc(100% - 3px));pointer-events:none}html body #nvpg .nvdark.mecard .nvav2[style*=\"url(\"]{color:transparent!important}html body #nvpg .nvdark.mecard b{font-size:23px!important;letter-spacing:-.01em;line-height:1.15;color:inherit!important}html body #nvpg .nvdark.mecard small{display:inline-flex!important;align-items:center;gap:6px;margin-top:5px;padding:3px 10px 3px 8px;border-radius:999px;background:color-mix(in srgb,var(--mT,#fff) 14%,transparent);font-size:12.5px!important;font-weight:700;opacity:1!important;color:inherit!important;letter-spacing:.02em}html body #nvpg .nvdark.mecard small::before{content:\"\";width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.75}html body #nvpg .nvdark.mecard .meprog{color:inherit;opacity:.92;max-width:240px;margin-top:10px;font-size:12.5px;background:linear-gradient(currentColor,currentColor) 0 100%/var(--p,0%) 3px no-repeat,linear-gradient(color-mix(in srgb,currentColor 25%,transparent),color-mix(in srgb,currentColor 25%,transparent)) 0 100%/100% 3px no-repeat}html body #nvpg .nvdark.mecard .mechev{width:34px!important;height:34px!important;margin-top:-17px!important;right:14px!important;opacity:1!important;display:grid;place-items:center;border-radius:50%;background:color-mix(in srgb,var(--mT,#fff) 16%,transparent)}html body #nvpg .nvdark.mecard .mechev svg{width:18px;height:18px}html body #nvpg .nvdark.mecard .mecam{box-shadow:0 0 0 2px #fff}@media(min-width:900px){html body #nvpg .nvgrid .nvdark.mecard{padding:24px 60px 24px 24px!important}html body #nvpg .nvdark.mecard .nvav2{width:88px!important;height:88px!important;font-size:28px!important}}html.d2ekg body #st2#st2 .ueband .uetile{filter:drop-shadow(0 12px 26px rgba(0,0,0,.32))}html.d2ekg #st2 .ueband .uetile::after{content:\"\";position:absolute;inset:-5px;border-radius:50%;box-shadow:0 0 0 2px rgb(255 255 255/.85),0 0 26px 6px var(--mA,rgb(255 255 255/.6));opacity:0;pointer-events:none}html.d2ekg #st2 .ueband.d2beat .uetile::after{animation:d2ring .7s ease-out}@keyframes d2ring{0%{opacity:.9;transform:scale(.96)}100%{opacity:0;transform:scale(1.28)}}#st2 .d2ekgs{display:block;overflow:visible}#st2 .d2ekgs .d2bl{fill:none;stroke:currentColor;stroke-opacity:.45;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}#st2 .d2ekgs .d2sw,#st2 .d2ekgs .d2sh{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:90 910}#st2 .d2ekgs .d2sh{stroke-opacity:.95;stroke-width:2}#st2 .d2ekgs .d2sw{stroke-opacity:.28;stroke-width:6}#st2 .ue-b .d2ekgs .d2bl{stroke:var(--mB,#888);stroke-opacity:.7;stroke-width:2.2}#st2 .ue-b .d2ekgs .d2sh,#st2 .ue-b .d2ekgs .d2sw{stroke:var(--mB,#888)}@media(prefers-reduced-motion:reduce){#st2 .d2ekgs .d2sh,#st2 .d2ekgs .d2sw{display:none}}html.kraft-on .pccat{display:grid!important;grid-template-columns:1fr 1fr;gap:4px;width:100%;max-width:440px;margin:0 0 16px!important;padding:4px!important;border-radius:16px!important;background:var(--card,#fff)!important;border:1px solid var(--line,#dcdcd8)!important;box-shadow:0 2px 10px rgb(0 0 0/.05);order:-1;box-sizing:border-box}html.kraft-on .pccat button{display:flex!important;align-items:center;justify-content:center;gap:8px;min-height:48px!important;padding:0 12px!important;border-radius:12px!important;font-size:15px!important;font-weight:800!important;color:var(--ink,#16171a)!important;background:none!important;touch-action:manipulation;-webkit-tap-highlight-color:transparent;cursor:pointer}html.kraft-on .pccat button svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}html.kraft-on .pccat button.on{background:var(--ink,#16171a)!important;color:var(--bg,#fff)!important;box-shadow:0 4px 12px rgb(0 0 0/.18)!important}html[data-theme=dark].kraft-on .pccat button.on{background:#fff!important;color:#141414!important}html.kraft-on #v-wahl .thead,html.kraft-on #v-kwahl .krtop{display:flex!important;flex-wrap:wrap;align-items:center;column-gap:12px}@media(min-width:900px){html.kraft-on .pccat{width:auto;min-width:320px;margin:0 0 16px!important}}";document.head.appendChild(st)}
 
 function prof(){const c=document.querySelector('#nvpg .nvdark.mecard');if(!c)return;const pg=c.querySelector('.meprog');const p=pg?(pg.style.getPropertyValue('--p')||'0%'):'100%';if(c.style.getPropertyValue('--d2p')!==p)c.style.setProperty('--d2p',p)}
 
 const BEAT=[[0,0],[6,-5],[12,0],[20,0],[23,5],[28,-58],[34,20],[38,-4],[42,0],[54,0],[62,-8],[70,0]],T=3600;
 let A=[],sig='';
 function path(w,y,g0,g1,s){const bw=70*s,cx=(g0+g1)/2,pts=[[0,y]];const L=[],R=[];
  const AMP=[1,.6,.38],GAP=[0,58,80];let lx=g0-14*s-bw;for(let k=0;k<3;k++){if(k)lx-=bw+GAP[k]*s;if(lx<10)break;L.unshift({x:lx,a:AMP[k]})}
  L.forEach(b=>{BEAT.forEach(([x,dy])=>pts.push([b.x+x*s,y+dy*s*b.a]))});
  pts.push([cx,y]);
  L.slice().reverse().forEach(b=>{const bx=2*cx-(b.x+bw);BEAT.forEach(([x,dy])=>pts.push([bx+x*s,y+dy*s*b.a*.85]))});
  pts.push([w,y]);return 'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}
 function draw(){const b=document.querySelector('#st2 .ueband'),t=b&&b.querySelector('.uetile'),k=b&&b.querySelector('.uebk');if(!b||!t||!k||!b.clientWidth)return;
  H.classList.add('d2ekg');
  const br=b.getBoundingClientRect(),tr=t.getBoundingClientRect(),w=b.clientWidth,cy=tr.top-br.top+tr.height/2,y=Math.max(70,Math.round(cy)),g0=tr.left-br.left,g1=g0+tr.width,big=w>700;
  const sg=[w,Math.round(cy),Math.round(g0),Math.round(tr.width)].join(',');if(sg===sig&&k.querySelector('.d2ekgs'))return;sig=sg;
  const s=big?1.15:.9,d=path(w,y,g0,g1,s);
  k.innerHTML='<svg class="d2ekgs" width="'+w+'" height="'+(y*2)+'" viewBox="0 0 '+w+' '+(y*2)+'" aria-hidden="true"><path class="d2bl" d="'+d+'"/><path class="d2sw" pathLength="1000" d="'+d+'"/><path class="d2sh" pathLength="1000" d="'+d+'"/></svg>';k.style.top=(cy-y)+'px';k.dataset.d2='1';
  A.forEach(a=>{try{a.cancel()}catch(e){}});A=[];clearInterval(draw.iv);if(RM)return;
  const p=k.querySelector('.d2sh'),L=p.getTotalLength();let lo=0,hi=L;for(let i=0;i<22;i++){const m=(lo+hi)/2;if(p.getPointAtLength(m).x<(g0+g1)/2)lo=m;else hi=m}
  const f=lo/L,hit=((f*1000-45)/1000+1)%1;
  k.querySelectorAll('.d2sh,.d2sw').forEach(q=>{try{A.push(q.animate([{strokeDashoffset:1000},{strokeDashoffset:0}],{duration:T,iterations:Infinity}))}catch(e){}});
  const kf=[{transform:'scale(1)',offset:0}];const o=(v)=>Math.min(.999,Math.max(.001,v));
  const a0=o(hit-.02),a1=o(hit+.03),a2=o(hit+.08),a3=o(hit+.13),a4=o(hit+.19);
  if(a4>a0){kf.push({transform:'scale(1)',offset:a0},{transform:'scale(1.12)',offset:a1},{transform:'scale(.98)',offset:a2},{transform:'scale(1.05)',offset:a3},{transform:'scale(1)',offset:a4})}
  kf.push({transform:'scale(1)',offset:1});
  try{A.push(t.animate(kf,{duration:T,iterations:Infinity}))}catch(e){}
  const st=(A[0]&&A[0].startTime)||performance.now();const ring=()=>{b.classList.remove('d2beat');void b.offsetWidth;b.classList.add('d2beat')};
  const first=((hit*T)-((performance.now()-st)%T)+T)%T;setTimeout(()=>{ring();draw.iv=setInterval(()=>{if(document.hidden||!b.isConnected){clearInterval(draw.iv);return}ring()},T)},first)}
 let q=0;function tick(){if(q)return;q=setTimeout(()=>{q=0;const k=document.querySelector('#st2 .ueband .uebk');if(k&&!k.querySelector('.d2ekgs')){sig='';draw()}if(document.querySelector('#nvpg .nvdark.mecard'))prof();if(document.querySelector('.pccat [data-cat]:not([data-d2]),.pccat [data-cat].on[aria-pressed="false"],.pccat [data-cat]:not(.on)[aria-pressed="true"]'))cat()},80)}
 new MutationObserver(tick).observe(document.body,{childList:true,subtree:true});addEventListener('resize',()=>{sig='';tick()});document.addEventListener('visibilitychange',()=>{if(!document.hidden){sig='';tick()}});
 
 const IC={kraft:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>'},IA='<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>';
 function cat(){document.querySelectorAll('.pccat [data-cat]').forEach(b=>{if(b.dataset.d2)return;b.dataset.d2='1';b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true">'+(IC[b.dataset.cat]||IA)+'</svg>');b.setAttribute('aria-pressed',String(b.classList.contains('on')))});
  document.querySelectorAll('.pccat [data-cat]').forEach(b=>{const on=b.classList.contains('on');if(b.getAttribute('aria-pressed')!==String(on))b.setAttribute('aria-pressed',String(on))})}
 
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.pccat [data-cat]');if(!b)return;setTimeout(prof,0);requestAnimationFrame(()=>{const n=document.querySelector('nav#nav');if(n)n.scrollLeft=0;try{scrollTo({top:0})}catch(x){}cat()})});
 tick()})();/*<D2212JS*/