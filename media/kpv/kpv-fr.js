/* Oxivo Kundenprofil-Überblick (fr) – generiert von tools/kunde/apply_kpv.py aus kpv.js/kpv.css */
(function(){if(document.getElementById("kpv-css"))return;var s=document.createElement("style");s.id="kpv-css";s.textContent="#prof .kpv{margin:14px 0 6px}\n#prof .kpvh{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--ktsub,#5a5d63);margin:18px 2px 8px}\n#prof .kpv .kpvh{margin-top:0}\n#prof .kpvg{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}\n#prof .kpvt{all:unset;box-sizing:border-box;display:grid;grid-template-columns:auto minmax(0,1fr) auto;column-gap:12px;align-items:center;cursor:pointer;\n background:var(--ktbg,#fff);border:1px solid var(--ktbd,#cfd1d5);border-radius:18px;padding:14px 14px 12px;box-shadow:var(--ktsh,0 8px 20px rgb(0 0 0/.08));color:var(--ktink,#16171a);min-height:0;text-align:left}\n#prof .kpvt:focus-visible{outline:3px solid var(--mA,#2563eb);outline-offset:2px}\n#prof .kpvt:active{transform:scale(.99)}\n#prof .kpvi{align-self:start;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--ktmet,#fff);box-shadow:var(--ktring,0 0 0 1px rgb(0 0 0/.14));color:var(--ktic,#16171a)}\n#prof .kpvb{display:flex;flex-direction:column;gap:2px;min-width:0}\n#prof .kpvb small{font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--ktsub,#5a5d63)}\n#prof .kpvb b{font-size:22px;line-height:1.2;font-weight:800;overflow-wrap:break-word}\n#prof .kpvb b.kpv0{font-size:15px;font-weight:700;line-height:1.35}\n#prof .kpvb em{font-style:normal;font-size:13px;line-height:1.35;color:var(--ktsub,#5a5d63);overflow-wrap:break-word}\n#prof .kpvrt{font-size:12.5px;font-weight:700;line-height:1.3;margin-top:2px;color:var(--ktsub,#5a5d63)}\n#prof .kpvrt.due{color:#b42318}\nhtml[data-theme=dark] #prof .kpvrt.due{color:#ff8a7a}\n#prof .kpva{display:inline-flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;font-weight:700;color:var(--ktsub,#5a5d63);text-align:center;max-width:76px;line-height:1.2}\n#prof .kpva svg{width:22px;height:22px;color:var(--ktink,#16171a)}\n#prof .kpvamp{display:flex;flex-wrap:wrap;gap:10px;font-size:18px!important}\n#prof .kpvamp span{display:inline-flex;align-items:center;gap:5px}\n#prof .kpvamp .amp{display:inline-block;width:13px;height:13px;border-radius:50%;border:1px solid rgb(0 0 0/.2)}\n#prof .kpvamp .amp.g{background:#2e8b57}#prof .kpvamp .amp.y{background:#e8962b}#prof .kpvamp .amp.r{background:#c0392b}\n@media(max-width:520px){#prof .kpvg{grid-template-columns:minmax(0,1fr);gap:8px}#prof .kpvt{padding:12px}#prof .kpvb b{font-size:20px}#prof .kpvi{width:36px;height:36px}}\n@media(prefers-reduced-motion:reduce){#prof .kpvt:active{transform:none}}\n#prof .kpvtr{display:inline-block;margin-left:8px;font-size:12.5px;font-weight:800;padding:2px 7px;border-radius:999px;vertical-align:middle;white-space:nowrap}\n#prof .kpvtr.up{background:#e3f4e9;color:#166534}#prof .kpvtr.dn{background:#fde8e6;color:#9f1d12}\nhtml[data-theme=dark] #prof .kpvtr.up{background:#123c24;color:#9be3b5}html[data-theme=dark] #prof .kpvtr.dn{background:#4a1712;color:#ffb3a8}\n#prof .kpve{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;margin:0 0 10px}\n#prof .kpve>span{display:flex;flex-direction:column;gap:1px;padding:9px 11px;border-radius:14px;background:var(--ktrow,#f6f6f7);border:1px solid var(--ktrbd,#e2e2e2)}\n#prof .kpve small{font-size:11.5px;font-weight:700;color:var(--ktsub,#5a5d63);text-transform:uppercase;letter-spacing:.04em}\n#prof .kpve b{font-size:16px;font-weight:800;color:var(--ktink,#16171a);overflow-wrap:break-word}\n#prof .kpvm{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;margin-top:10px}\n#prof .kpvc{background:var(--ktbg,#fff);border:1px solid var(--ktbd,#cfd1d5);border-radius:18px;padding:12px 14px;box-shadow:var(--ktsh,0 8px 20px rgb(0 0 0/.08));min-width:0}\n#prof .kpvc3{grid-column:1/-1}\n#prof .kpvs{margin:0 0 8px;font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--ktsub,#5a5d63)}\n#prof .kpvn{margin:0;font-size:13.5px;color:var(--ktsub,#5a5d63)}\n#prof .kpvl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}\n#prof .kpvl li{display:grid;grid-template-columns:26px minmax(0,1fr) auto auto;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--ktrbd,#e8e8ea);font-size:14px}\n#prof .kpvl li:first-child{border-top:0}\n#prof .kpvl i{display:grid;place-items:center;color:var(--ktsub,#5a5d63)}#prof .kpvl i svg{width:17px;height:17px}\n#prof .kpvl span{overflow-wrap:break-word;min-width:0}\n#prof .kpvl b{font-weight:800;white-space:nowrap}\n#prof .kpvl em{font-style:normal;font-size:12.5px;color:var(--ktsub,#5a5d63);white-space:nowrap}\n#prof .kpvl li.due b{color:#b42318}html[data-theme=dark] #prof .kpvl li.due b{color:#ff8a7a}\n#prof .kpvz{list-style:none;margin:0 0 8px;padding:0;display:flex;flex-direction:column;gap:7px;font-size:14px;line-height:1.4}\n#prof .kpvz b{display:block;font-size:12px;font-weight:800;color:var(--ktsub,#5a5d63)}\n#prof .kpvp{margin:0;padding-left:20px;font-size:14px;line-height:1.45}\n@media(max-width:520px){#prof .kpve{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}#prof .kpve>span{padding:8px 9px}#prof .kpve b{font-size:15px}#prof .kpvm{grid-template-columns:minmax(0,1fr)}#prof .kpvl li{grid-template-columns:22px minmax(0,1fr) auto;row-gap:0}#prof .kpvl li em{grid-column:2/4;justify-self:start}}\n\n#prof .kpvhh{display:flex;align-items:center;justify-content:space-between;gap:8px}\n#prof .kpved,#prof .kpvlk{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:800;letter-spacing:0;text-transform:none;color:var(--ktink,#16171a);padding:6px 11px;border-radius:999px;border:1px solid var(--ktbd,#cfd1d5);background:var(--ktbg,#fff)}\n#prof .kpvlk{padding:3px 9px;font-size:12.5px;margin-left:8px;vertical-align:middle}\n#prof .kpved:focus-visible,#prof .kpvlk:focus-visible,#prof .kpve>button:focus-visible,#prof .kpvst>button:focus-visible{outline:3px solid var(--mA,#2563eb);outline-offset:2px}\n#prof .kpve>button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:1px;padding:9px 11px;border-radius:14px;background:var(--ktrow,#f6f6f7);border:1px solid var(--ktrbd,#e2e2e2);min-width:0}\n#prof .kpve>button:active{transform:scale(.98)}\n#prof .kpve>button.kpve0{border-style:dashed;background:transparent}\n#prof .kpve>button.kpve0 b{font-size:14px;color:var(--ktsub,#5a5d63)}\n#prof .kpve .kpvtr{margin-left:6px;font-size:11.5px;padding:1px 6px}\n#prof .kpvtr.nt{background:var(--ktrow,#eef0f3);color:var(--ktink,#16171a)}\n#prof .kpvl li.kpvst{display:block;padding:0}\n#prof .kpvst>button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:grid;grid-template-columns:26px minmax(0,1fr) auto 18px;align-items:center;gap:8px;padding:8px 0}\n#prof .kpvst .kpvgo{display:grid;place-items:center;color:var(--ktsub,#5a5d63)}#prof .kpvst .kpvgo svg{width:16px;height:16px}\n#prof .kpvst.due b{color:#b42318}html[data-theme=dark] #prof .kpvst.due b{color:#ff8a7a}\n#prof .kpvx{display:flex;flex-direction:column;gap:3px;margin-top:6px;padding-top:12px;border-top:1px solid var(--ktrbd,#e2e2e2)}\n#prof .kpvx b{font-size:15px}#prof .kpvx small{font-size:13px;line-height:1.4;color:var(--ktsub,#5a5d63)}\n#prof .kpvbp{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px}\n#prof .kpvbp i{font-style:normal;font-weight:800;color:var(--ktsub,#5a5d63)}\n#prof .kpvbp input{min-width:0}\n@media(max-width:520px){#prof .kpve>button{padding:8px 9px}#prof .kpvst>button{grid-template-columns:22px minmax(0,1fr) auto 16px}}\n#prof .prsd .grid .kpvx{grid-column:1/-1}\n#prof .kpve .kpvtr.nt{background:transparent;padding-left:0;color:var(--ktsub,#5a5d63)}";document.head.appendChild(s)})();
(function(){
 if(typeof window.profOpen!=='function')return;
 const H=document.documentElement,$=i=>document.getElementById(i);
 const esc=window.esc||(t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]));
 const SV=p=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 const IC={a:SV('<path d="M3 12h4l2-6 4 12 2-6h6"/>'),k:SV('<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>'),l:SV('<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/>'),go:SV('<path d="M9 6l6 6-6 6"/>')};
 const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const dch=d=>{if(!d||!/^\d{4}-\d\d-\d\d/.test(d))return '';const p=d.slice(0,10).split('-');return p[2]+'.'+p[1]+'.'+p[0]};
 const plus=(d,n)=>{const x=new Date(d.slice(0,10)+'T12:00:00');if(isNaN(x))return '';x.setDate(x.getDate()+n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
 const kOn=()=>{try{return typeof window.oxKraft==='function'&&window.oxKraft()}catch(e){return false}};
 const nk=n=>String(n||'').trim().toLowerCase();
 function krName(id){const t=(window.KRT||[]).find(x=>x.id===id);return t?t.n:id}
 function ausd(name){let L=[];try{L=msAll().filter(m=>nk(m.p||'–')===nk(name)).sort((a,b)=>(a.d||'').localeCompare(b.d||'')||(a.c||0)-(b.c||0))}catch(e){}const z=L[L.length-1],pv=z?L.slice(0,-1).reverse().find(m=>m.snap&&z.snap&&m.snap.title===z.snap.title):null;
  let rt='';try{rt=z&&typeof retestOf==='function'?retestOf(z)||'':''}catch(e){}return {n:L.length,z,pv,rt,L}}
 function kraft(name){let L=[];try{L=JSON.parse(localStorage.getItem('oxivo-kraft-ms')||'[]').filter(m=>m&&nk(m.p)===nk(name)&&/^\d{4}-\d\d-\d\d/.test(m.d||''))}catch(e){}
  L.sort((a,b)=>a.d.localeCompare(b.d));const z=L[L.length-1],k=new Set(L.map(m=>m.k)).size,pv=z?L.slice(0,-1).reverse().find(m=>m.k===z.k):null;return {n:L.length,k,z,pv,rt:z?plus(z.d,56):'',L}}
 function lsRaw(name){try{const D=JSON.parse(localStorage.getItem('oxivo-ls-v1')||'{}');const P=Object.values(D.c||{}).find(c=>nk(c.n)===nk(name));if(!P||!P.ls||!P.ls.length)return null;return P.ls.slice().sort((a,b)=>(b.d||'').localeCompare(a.d||''))}catch(e){return null}}
 function num(v){const x=parseFloat(String(v==null?'':v).replace(',','.'));return isFinite(x)?x:null}
 function val(b){const x=String(b||'').match(/-?[\d']+(?:[.,]\d+)?/);return x?num(x[0].replace(/'/g,'')):null}
 function trend(a,b,lowGood){if(a==null||b==null||!b||a===b)return '';const p=Math.round((a-b)/Math.abs(b)*100);if(!p)return '';const up=lowGood==='n'?null:lowGood?p<0:p>0;return `<span class="kpvtr ${up==null?'nt':up?'up':'dn'}">${p>0?'▲':'▼'} ${p>0?'+':''}${p} %</span>`}
 const card=name=>{try{return kdAll().find(x=>nk(x.n)===nk(name))||null}catch(e){return null}};
 const bpOf=a=>{const s1=num(a.bps),d1=num(a.bpd),s2=num(a.bps2),d2=num(a.bpd2);if(!s1||!d1)return null;return s2&&d2?[Math.round((s1+s2)/2),Math.round((d1+d2)/2)]:[s1,d1]};
 
 function series(name,f,on){const S=[],C=card(name)||{},R=on?(lsRaw(name)||[]):[];
  R.forEach(r=>{const a=r.A||{},b=f==='bp'?bpOf(a):null,v=f==='bp'?(b?b[0]:null):num(a[f==='rhf'?'rhr':f]);if(v!=null)S.push({d:r.d||'',v,t:b?b.join('/'):'',o:0})});
  (C.hx||[]).forEach(h=>{const v=f==='bp'?num(h.bps):num(h[f]);if(v!=null)S.push({d:h.d||'',v,t:f==='bp'?num(h.bps)+'/'+num(h.bpd):'',o:1})});
  const cv=f==='bp'?num(C.bps):num(C[f]);if(cv!=null&&(f!=='bp'||num(C.bpd)))S.push({d:((f==='bp'||f==='waist')?C.vu:C.u)||'',v:cv,t:f==='bp'?cv+'/'+num(C.bpd):'',o:2});
  S.sort((x,y)=>x.d.localeCompare(y.d)||x.o-y.o);return S}
 function newest(name,f,on){const S=series(name,f,on);if(!S.length)return null;const z=S[S.length-1],p=S.filter(x=>x.d<z.d).pop();return {v:z.v,t:z.t||String(z.v),p:p?p.v:null,d:z.d}}
 
 function goals(name,on){const C=card(name)||{},R=on?lsRaw(name):null,r=R&&R[0];if(C.z&&(!r||(C.z.u||'')>=(r.d||'')))return C.z;return r?(r.A||{}):{}}
 
 function sync(name){try{const R=lsRaw(name),r=R&&R[0];if(!r||!r.d)return;const K=kdAll(),c=K.find(x=>nk(x.n)===nk(name));if(!c||(c.u||'')>=r.d)return;const a=r.A||{};let ch=0;
  const set=(k,v)=>{if(v!=null&&String(c[k]||'')!==String(v)){c[k]=String(v);ch=1}};set('cm',num(a.cm));set('kg',num(a.kg));set('rhf',num(a.rhr));
  if((c.vu||'')<r.d){set('waist',num(a.waist));const b=bpOf(a);if(b){set('bps',b[0]);set('bpd',b[1])}}
  if(ch){c.u=r.d;kdPut(K)}}catch(e){}}
 function ls(name){try{return window.oxLs&&window.oxLs.lsSum?window.oxLs.lsSum(name):null}catch(e){return null}}
 function due(rt){if(!rt)return '';const t=today();return `<span class="kpvrt${rt<=t?' due':''}">${rt<=t?'retest à faire':'Retest'} ${esc(dch(rt))}</span>`}
 function tile(kind,title,body,act,go){const g=go?' data-kpvgo="'+go+'"':'';return `<button type="button" class="kpvt kpv-${kind}" data-kpv="${kind}"${g}><span class="kpvi">${IC[kind]}</span><span class="kpvb"><small>${title}</small>${body}</span><span class="kpva">${act}${IC.go}</span></button>`}
 function build(ov,name){const box=ov.querySelector('.lvbox');if(!box||box.querySelector('.kpv'))return;const meta=box.querySelector('.prmeta');if(!meta)return;
  const A=ausd(name),on=kOn(),T=[];
  T.push(A.n?tile('a','Endurance',`<b>${esc(A.z.snap.big)}${A.pv?trend(val(A.z.snap.big),val(A.pv.snap.big),/zeit|time|temps|min\b/i.test(A.z.snap.title)&&!/ml\/kg/.test(A.z.snap.big)):''}</b><em>${esc(A.z.snap.title)} · ${esc(dch(A.z.d))}</em>${due(A.rt)}`,A.n===1?'1 Test':A.n+' Tests','sec'):tile('a','Endurance','<b class="kpv0">Pas encore de test d’endurance</b>','Lancer le test','new'));
  if(on){const K=kraft(name),S=ls(name);
   T.push(K.n?tile('k','Force',`<b>${esc(K.z.big)}${K.pv?trend(val(K.z.big),val(K.pv.big),/ s$|sek|sec/i.test(K.z.big)&&/up|tug|gang/i.test(K.z.k)):''}</b><em>${esc(krName(K.z.k))} · ${esc(dch(K.z.d))}</em>${due(K.rt)}`,K.k===1?'1 Test':K.k+' Tests','sec'):tile('k','Force','<b class="kpv0">Pas encore de test de force</b>','Choisir le test','new'));
   if(S){const c={g:0,y:0,r:0};(S.rows||[]).forEach(x=>{if(c[x.a]!=null)c[x.a]++});
    T.push(tile('l','Mode de vie',`<b class="kpvamp">${['g','y','r'].filter(a=>c[a]).map(a=>`<span><i class="amp ${a}"></i>${c[a]}</span>`).join('')||'–'}</b><em>Bilan du ${esc(S.dch)}</em>${due(S.rt)}`,'Ouvrir','ls'))}
   else T.push(tile('l','Mode de vie','<b class="kpv0">Pas encore de bilan mode de vie</b>','Saisir maintenant','ls'))}
  meta.insertAdjacentHTML('afterend',`<div class="kpv"><h3 class="kpvh kpvhh"><span>Vue d’ensemble</span><button type="button" class="kpved" data-kpvedit=""><i class="ic ic-pen"></i>Modifier</button></h3>${eck(name,A,on)}<div class="kpvg">${T.join('')}</div>${more(name,A,on)}</div>`);
  const first=box.querySelector('.prgh')||box.querySelector('.prb');if(first&&!box.querySelector('.kpvsa'))first.insertAdjacentHTML('beforebegin','<h3 class="kpvh kpvsa" id="kpv-a">Endurance</h3>');
  sel(box)}
 function eck(name,A,on){const E=[],ch=(l,v,tr,k)=>E.push(k!=null?`<button type="button" data-kpvedit="${k}"><small>${l}</small><b>${esc(v)}${tr||''}</b></button>`:`<span><small>${l}</small><b>${esc(v)}${tr||''}</b></span>`),
  miss=(l,k)=>E.push(`<button type="button" class="kpve0" data-kpvedit="${k}"><small>${l}</small><b>+ compléter</b></button>`);
  const kg=newest(name,'kg',on),cm=newest(name,'cm',on),w=newest(name,'waist',on),hr=newest(name,'rhf',on),bp=newest(name,'bp',on);
  if(kg)ch('Poids',String(kg.v).replace('.',',')+' kg',trend(kg.v,kg.p,'n'),'kg');else miss('Poids','kg');
  if(kg&&cm&&cm.v>90)ch('BMI',(kg.v/((cm.v/100)**2)).toFixed(1).replace('.',','),'', 'cm');else if(!cm)miss('Tour de taille (cm)','cm');
  if(w)ch('Tour de taille',String(w.v).replace('.',',')+' cm',trend(w.v,w.p,true),'waist');else miss('Tour de taille','waist');
  if(hr)ch('Pouls au repos',hr.v+' /min',trend(hr.v,hr.p,true),'rhf');else miss('Pouls au repos','rhf');
  if(bp)ch('Tension',bp.t,trend(bp.v,bp.p,true),'bp');else miss('Tension','bp');
  let vo=null;try{const v=(A.L||[]).map(m=>({m,v:msVo(m)})).filter(x=>x.v!=null).pop();vo=v&&v.v}catch(e){}if(vo!=null)ch('VO₂max',String(vo).replace('.',',')+' ml/kg/min');
  const R=on?lsRaw(name):null,all=[...(A.L||[]).map(m=>m.d),...(on?kraft(name).L.map(m=>m.d):[]),...(R?R.map(r=>r.d):[])].filter(Boolean).sort();
  if(all.length)ch('Client depuis',dch(all[0]));
  return `<div class="kpve">${E.join('')}</div>`}
 function more(name,A,on){const t=today(),N=[];
  if(A.rt)N.push([A.rt,'a',A.z.snap.title,'a:'+A.z.t]);
  let K=null,R=null;if(on){K=kraft(name);if(K.rt)N.push([K.rt,'k',krName(K.z.k),'k:'+K.z.k]);R=lsRaw(name);const S=ls(name);if(S&&S.rt)N.push([S.rt,'l','Bilan mode de vie','l:'])}
  N.sort((x,y)=>x[0].localeCompare(y[0]));
  const a=goals(name,on),G=[['z1','À court terme'],['z2','À moyen terme'],['z3','À long terme']].filter(([k])=>a[k]).map(([k,l])=>`<li><b>${l}${a[k+'d']?' · '+esc(dch(a[k+'d'])):''}</b>${esc(a[k])}</li>`),P=((R&&R[0]&&R[0].plan)||[]).filter(Boolean);
  const nx=N.length?`<ul class="kpvl">${N.map(([d,k,n,st])=>`<li class="kpvst${d<=t?' due':''}"><button type="button" data-kpvst="${esc(st)}" title="Lancer le test"><i>${IC[k]}</i><span>${esc(n)}</span><b>${d<=t?'à faire · ':''}${esc(dch(d))}</b><span class="kpvgo">${IC.go}</span></button></li>`).join('')}</ul>`:'<p class="kpvn">Aucun retest prévu pour l’instant.</p>';
  const gl=G.length||P.length?`${G.length?`<ul class="kpvz">${G.join('')}</ul>`:''}${P.length?`<p class="kpvs">Prochaines étapes</p><ol class="kpvp">${P.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}`:'<p class="kpvn">Pas encore d’objectifs. <button type="button" class="kpvlk" data-kpvedit="z">Saisir des objectifs</button></p>';
  const H=[...(A.L||[]).map(m=>({d:m.d,k:'a',n:m.snap.title,v:m.snap.big})),...(K?K.L.map(m=>({d:m.d,k:'k',n:krName(m.k),v:m.big})):[]),...(R?R.map(r=>({d:r.d,k:'l',n:'Bilan mode de vie',v:''})):[])].sort((x,y)=>(y.d||'').localeCompare(x.d||'')).slice(0,6);
  const vl=H.length>1?`<div class="kpvc kpvc3"><p class="kpvs">Dernières entrées</p><ul class="kpvl">${H.map(x=>`<li><i>${IC[x.k]}</i><span>${esc(x.n)}</span><b>${esc(x.v||'✓')}</b><em>${esc(dch(x.d))}</em></li>`).join('')}</ul></div>`:'';
  return `<div class="kpvm"><div class="kpvc"><p class="kpvs">Rendez-vous & retests</p>${nx}</div>${on?`<div class="kpvc"><p class="kpvs">Objectifs<button type="button" class="kpvlk" data-kpvedit="z">Modifier</button></p>${gl}</div>`:''}${vl}</div>`}
 function sel(box){const s=box.querySelector('#prof-t');if(!s||s.dataset.kpv)return;s.dataset.kpv='1';const cur=s.value;
  const a=[...s.options].map(o=>`<option value="${esc(o.value)}">${esc(o.textContent)}</option>`).join('');let h=`<optgroup label="Endurance">${a}</optgroup>`;
  if(kOn()){h+=`<optgroup label="Force">${(window.KRT||[]).map(t=>`<option value="${esc(t.id)}">${esc(t.n)}</option>`).join('')}</optgroup><optgroup label="Mode de vie"><option value="ls">Bilan mode de vie</option></optgroup>`}
  s.innerHTML=h;s.value=cur}
 function lsLoad(cb){if(window.oxLs&&window.oxLs.openFor){cb();return}const sc=document.createElement('script');sc.src='ls.js?v=2';sc.onload=cb;document.head.appendChild(sc)}
 function startK(name,id){try{localStorage.setItem('oxivo-kr-person',name)}catch(e){}try{profClose()}catch(e){}location.hash=id;
  setTimeout(()=>{const i=document.querySelector('#v-'+id+' [data-kp]');if(i&&i.value!==name){i.value=name;i.dispatchEvent(new Event('input',{bubbles:true}))}},500)}
 function startLs(name){let pid=null;try{const D=JSON.parse(localStorage.getItem('oxivo-ls-v1')||'{}'),e0=Object.entries(D.c||{}).find(([k,p])=>p&&nk(p.n)===nk(name));if(e0)pid=e0[0];else{const c=card(name);if(c)pid='k:'+(c.id||nk(c.n))}}catch(e){}
  lsLoad(()=>{try{profClose()}catch(e){}if(pid&&window.oxLs.openFor)window.oxLs.openFor(pid,name);else if(window.oxLs.open)window.oxLs.open()})}
 
 function startA(name,id){const C=card(name)||{};let L=[];try{L=msAll().filter(m=>nk(m.p||'–')===nk(name)).sort((a,c)=>(c.d||'').localeCompare(a.d||''))}catch(e){}
  const fm=k=>{for(const m of L){const x=Object.keys(m.v||{}).find(y=>y.endsWith('-'+k)&&m.v[y]!=='');if(x)return m.v[x]}return ''};
  let age='';try{age=C.bd?oxAgeAt(C.bd):(C.n&&typeof kdAge==='function'?kdAge(C):'')}catch(e){}
  const P={p:name,sex:C.sex||fm('sex'),age:age||fm('age'),cm:C.cm||fm('cm'),kg:C.kg||fm('kg')};if(C.bd)P.bd=C.bd;if(L[0]&&L[0].tl)P.tl=L[0].tl;Object.keys(P).forEach(k=>{if(P[k]==null||P[k]==='')delete P[k]});
  try{profClose()}catch(e){}location.hash=id;setTimeout(()=>{const LV=window.oxLV&&window.oxLV();if(!LV||typeof lvOpen!=='function')return;LV.keep=1;LV.P=P;LV.R=C.rhf?{rhf:String(C.rhf)}:null;lvOpen(id)},150)}
 function startSt(name,st){const k=st.slice(0,1),id=st.slice(2);if(k==='l')startLs(name);else if(k==='k')startK(name,id);else if(id)startA(name,id)}
 
 const FOC={kg:'pe-kg',cm:'pe-cm',rhf:'pe-rhf',waist:'kpe-waist',bp:'kpe-bps',z:'kpe-z1'};let FK=null,PEND=null;
 function edInject(ov,name){const g=ov.querySelector('.prsd .grid');if(!g||g.querySelector('.kpvx'))return;const on=kOn(),w=newest(name,'waist',on),bp=newest(name,'bp',on),Z=goals(name,on),
  bpv=bp?bp.t.split('/'):['',''],iv=(id,v,a)=>`<input id="${id}" value="${esc(v==null?'':String(v))}"${a||''}>`;
  const zh=on?[['z1','Objectif à court terme'],['z2','Objectif à moyen terme'],['z3','Objectif à long terme']].map(([k,l])=>`<label>${l}${iv('kpe-'+k,Z[k]||'',' maxlength="140"')}</label><label>d’ici ${iv('kpe-'+k+'d',Z[k+'d']||'',' type="date"')}</label>`).join(''):'';
  const lw='Tour de taille en cm';
  const hh=on?`Mesures et objectifs`:'Mesures';
  const hn=on?'Les modifications valent dès maintenant pour les prochains tests : endurance, force et bilan mode de vie.':'Les modifications valent dès maintenant pour les prochains tests.';
  const h=`<div class="w kpvx"><b>${hh}</b><small>${hn}</small></div>
<label>${lw}${iv('kpe-waist',w?String(w.v):'',' inputmode="decimal"')}</label><label>Tension (mmHg)<span class="kpvbp">${iv('kpe-bps',bpv[0],' inputmode="numeric" placeholder="120" aria-label="Tension haute (systolique)"')}<i>/</i>${iv('kpe-bpd',bpv[1]||'',' inputmode="numeric" placeholder="80" aria-label="Tension basse (diastolique)"')}</span></label>${zh}`;
  const cb=g.querySelector('.kdcbox');if(cb)cb.insertAdjacentHTML('beforebegin',h);else g.insertAdjacentHTML('beforeend',h);
  if(FK){const f=$(FOC[FK]);FK=null;if(f)setTimeout(()=>{f.scrollIntoView({block:'center'});try{f.focus({preventScroll:true})}catch(e){}},80)}}
 
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#prof [data-profsave]');if(!b||!$('kpe-waist'))return;const ov=$('prof'),g=id=>{const x=$(id);return x?x.value.trim():''},fb=$('pe-fb');
  const err=m=>{e.stopImmediatePropagation();e.preventDefault();if(fb){fb.className='fb no';fb.textContent=m}};
  const w=g('kpe-waist'),bs=g('kpe-bps'),bd=g('kpe-bpd');
  if(w&&!(num(w)>=40&&num(w)<=200))return err('Indique le tour de taille en cm (40–200).');
  if((bs||bd)&&!(num(bs)>=70&&num(bs)<=260&&num(bd)>=40&&num(bd)<=160&&num(bs)>num(bd)))return err('Indique la tension avec deux nombres, p. ex. 128 / 82.');
  const old=ov.dataset.name||'',nn=g('pe-n')||old;if(nn.length<2)return;try{if(typeof oxBdPart==='function'&&oxBdPart('pe-bd'))return}catch(x){}
  const df=id=>{const x=$(id);return x?String(x.defaultValue).trim()!==x.value.trim():false},Z={};let zc=0;['z1','z1d','z2','z2d','z3','z3d'].forEach(k=>{if($('kpe-'+k)){Z[k]=g('kpe-'+k);if(df('kpe-'+k))zc=1}});
  PEND={nn,v:{kg:g('pe-kg'),cm:g('pe-cm'),rhf:g('pe-rhf'),waist:w,bps:bs,bpd:bd},c:{kg:df('pe-kg'),cm:df('pe-cm'),rhf:df('pe-rhf'),waist:df('kpe-waist'),bp:df('kpe-bps')||df('kpe-bpd')},Z:zc?Z:null}},true);
 function applyPend(name){const P=PEND;if(!P||nk(P.nn)!==nk(name))return;PEND=null;try{const K=kdAll(),c=K.find(x=>nk(x.n)===nk(name));if(!c)return;const t=today(),h={};
  ['kg','cm','rhf'].forEach(k=>{if(P.c[k]&&num(P.v[k])!=null)h[k]=String(num(P.v[k]))});
  if(P.c.waist){if(num(P.v.waist)!=null){c.waist=String(num(P.v.waist));h.waist=c.waist}else delete c.waist}
  if(P.c.bp){if(num(P.v.bps)&&num(P.v.bpd)){c.bps=String(num(P.v.bps));c.bpd=String(num(P.v.bpd));h.bps=c.bps;h.bpd=c.bpd}else{delete c.bps;delete c.bpd}}
  if(P.c.waist||P.c.bp||P.c.rhf)c.vu=t;
  if(Object.keys(h).length){const X=(c.hx||[]).filter(x=>x&&x.d);const o=X.find(x=>x.d===t);if(o)Object.assign(o,h);else X.push(Object.assign({d:t},h));c.hx=X.slice(-60)}
  if(P.Z)c.z=Object.assign({},P.Z,{u:t});c.u=t;kdPut(K)}catch(e){}}
 document.addEventListener('click',e=>{const ov=$('prof'),name=ov&&ov.dataset.name;if(!name)return;
  const n=e.target.closest('#prof [data-profnew]');if(n){const v=($('prof-t')||{}).value||'';if(/^k_/.test(v)){e.stopImmediatePropagation();e.preventDefault();startK(name,v);return}if(v==='ls'){e.stopImmediatePropagation();e.preventDefault();startLs(name);return}if(v){e.stopImmediatePropagation();e.preventDefault();startA(name,v)}return}
  const ed=e.target.closest('#prof [data-kpvedit]');if(ed){e.preventDefault();FK=ed.dataset.kpvedit||null;profOpen(name,true);return}
  const st=e.target.closest('#prof [data-kpvst]');if(st){e.preventDefault();startSt(name,st.dataset.kpvst);return}
  const t=e.target.closest('#prof [data-kpv]');if(!t)return;const k=t.dataset.kpv,go=t.dataset.kpvgo;
  if(k==='l'){startLs(name);return}
  if(go==='new'){const s=$('prof-t');if(s){if(k==='k'){const f=(window.KRT||[])[0];if(f)s.value=f.id}s.focus();s.scrollIntoView({block:'center',behavior:'smooth'})}return}
  const tg=k==='a'?$('kpv-a'):ov.querySelector('.krprof');if(tg)tg.scrollIntoView({block:'start',behavior:'smooth'})},true);
 
 let busy=0;
 function hook(){if(busy)return;const ov=$('prof');if(!ov||ov.hidden)return;const box=ov.querySelector('.lvbox'),name=ov.dataset.name||'';if(!box)return;busy=1;
  try{if(ov.querySelector('#pe-n')){if(!ov.querySelector('.kpvx'))edInject(ov,name)}
   else if(name&&ov.querySelector('.prmeta')&&!ov.querySelector('.kpv')){applyPend(name);sync(name);build(ov,name);
    if(kOn()&&!window.oxLs&&!window.__kpvLs){window.__kpvLs=1;lsLoad(()=>{const o=$('prof');if(o&&!o.hidden&&o.dataset.name===name){const k=o.querySelector('.kpv');if(k)k.remove();busy=1;try{build(o,name)}finally{busy=0}}})}}}
  catch(e){}finally{busy=0}}
 new MutationObserver(hook).observe(document.documentElement,{childList:true,subtree:true});
 try{const po=window.profOpen;window.profOpen=function(name,edit){try{if(name&&!edit){applyPend(name);sync(name)}}catch(e){}return po.apply(this,arguments)}}catch(e){}
 
 let VO=typeof window.oxLsVitals==='function'?window.oxLsVitals:null,VS='';
 const vit=function(name){let L=null;try{L=VO?VO(name):null}catch(e){}VS='';const C=card(name);if(C&&C.vu&&(!L||C.vu>(L.d||''))&&(Date.now()-new Date(C.vu+'T12:00:00').getTime())<=31*864e5){const bs=num(C.bps),bd=num(C.bpd),hr=num(C.rhf);if(bs||hr){VS=C.vu;return {d:C.vu,bs,bd,hr}}}return L};
 try{Object.defineProperty(window,'oxLsVitals',{configurable:true,get(){return vit},set(f){if(f!==vit)VO=f}})}catch(e){}
 new MutationObserver(()=>{if(!VS)return;document.querySelectorAll('[data-kovvit]:not([data-kpv])').forEach(p=>{p.dataset.kpv='1';const t1='Tension et pouls au repos repris du profil client du';const t2='– mesurer à nouveau aujourd’hui si besoin.';p.textContent=t1+' '+dch(VS)+' '+t2})}).observe(document.documentElement,{childList:true,subtree:true});
})();
