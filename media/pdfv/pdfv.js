/* PDF-Vorschau (19.12.2026, Chat 4 · Darstellung, Andrin 11:04 «PDF-Vorschau bevor man es herunterlädt oder ausdruckt, für alle PDFs»)
   window.oxPdfView(blob, name) zeigt jede PDF der App zuerst an (alle Seiten, PDF.js), mit Herunterladen/Teilen, Drucken, Schliessen.
   Aufgerufen vom Haken PDFVJS in index.html (fängt jeden PDF-Download ab). Nutzt das bestehende Vorschau-Fenster #pvov (gleiches Aussehen wie «Testbericht»). */
(function(){
var L=(document.documentElement.lang||'de').slice(0,2);if(!/^(en|fr)$/.test(L))L='de';
var T={de:{pv:'Vorschau',dl:'Herunterladen',sh:'Teilen',pr:'Drucken',x:'Schliessen',ld:'Lade Vorschau …',pg:'Seite',of:'von',err:'Die Vorschau konnte nicht angezeigt werden. Du kannst die Datei trotzdem herunterladen.',note:'Prüfe die PDF – dann herunterladen oder drucken.',prep:'Bereite vor …'},
 en:{pv:'Preview',dl:'Download',sh:'Share',pr:'Print',x:'Close',ld:'Loading preview …',pg:'Page',of:'of',err:'The preview could not be shown. You can still download the file.',note:'Check the PDF – then download or print it.',prep:'Preparing …'},
 fr:{pv:'Aperçu',dl:'Télécharger',sh:'Partager',pr:'Imprimer',x:'Fermer',ld:'Chargement de l’aperçu …',pg:'Page',of:'sur',err:'L’aperçu n’a pas pu s’afficher. Tu peux quand même télécharger le fichier.',note:'Vérifie le PDF – puis télécharge-le ou imprime-le.',prep:'Préparation …'}}[L];
var BASE=(function(){var s=document.currentScript&&document.currentScript.src||'';return s?s.replace(/[^\/]*$/,''):'media/pdfv/'})();
var PJ=null;
function lib(){if(PJ)return PJ;PJ=new Promise(function(ok,no){if(window.pdfjsLib){ok(window.pdfjsLib);return}var s=document.createElement('script');s.src=BASE+'pdf.min.js';s.onload=function(){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=BASE+'pdf.worker.min.js';ok(window.pdfjsLib)}catch(e){no(e)}};s.onerror=function(e){PJ=null;no(e)};document.head.appendChild(s)});return PJ}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function css(){if(document.getElementById('pdvcss'))return;var st=document.createElement('style');st.id='pdvcss';st.textContent=
 '#pvov.pdv .pvw{display:flex;flex-direction:column;align-items:center;gap:14px;padding:14px 10px 24px}'+
 '#pvov.pdv .pdvpg{position:relative;background:#fff;box-shadow:0 6px 24px rgb(0 0 0/.18);max-width:100%}'+
 '#pvov.pdv .pdvpg canvas{display:block;width:100%;height:auto}'+
 '#pvov.pdv .pdvpg span{position:absolute;right:8px;bottom:6px;font:700 11px "DM Sans",Arial,sans-serif;color:#fff;background:rgb(0 0 0/.55);padding:2px 8px;border-radius:999px}'+
 '#pvov.pdv .pvb .lvx2{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card,#fff);color:var(--ink);font:700 14px "DM Sans",Arial,sans-serif;cursor:pointer}'+
 '#pvov.pdv .pdverr{max-width:420px;text-align:center;color:var(--sub);font-weight:700;padding:40px 16px}'+
 '@media(max-width:560px){#pvov.pdv .pvb .lvx2 span,#pvov.pdv .pvb .main span{display:none}#pvov.pdv .pvb .lvx2,#pvov.pdv .pvb .main{padding:8px 12px}}';
 document.head.appendChild(st)}
var CUR=null;
function close(){var o=document.getElementById('pvov');if(o)o.remove();document.documentElement.classList.remove('pvon');if(CUR&&CUR.u)setTimeout(function(u){return function(){URL.revokeObjectURL(u)}}(CUR.u),60000);CUR=null}
function save(){if(!CUR)return;var b=CUR.b,n=CUR.n;if(window.oxNatSave){window.oxNatSave(b,n);return}
 var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;a.setAttribute('data-pdvok','');document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},8000)}
function share(){if(!CUR)return;try{var f=new File([CUR.b],CUR.n,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:CUR.n}).catch(function(){});return}}catch(e){}save()}
function imgs(){/* alle Seiten als Bilder in 2-facher Auflösung für den Druck */
 var P=CUR&&CUR.doc;if(!P)return Promise.reject();var out=[],i=0;
 function nx(){i++;if(i>P.numPages)return Promise.resolve(out);return P.getPage(i).then(function(pg){var v=pg.getViewport({scale:2}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;return pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise.then(function(){out.push({u:c.toDataURL('image/jpeg',.92),w:v.width/2,h:v.height/2});return nx()})})}
 return nx()}
function printIt(btn){if(!CUR)return;var sp=btn&&btn.querySelector('span'),old=sp&&sp.textContent;if(btn)btn.disabled=true;if(sp)sp.textContent=T.prep;
 imgs().then(function(L){var h='<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+esc(CUR.n)+'</title><style>@page{margin:0}html,body{margin:0;padding:0;background:#fff}img{display:block;width:100%;height:auto;page-break-after:always;break-after:page}img:last-child{page-break-after:auto;break-after:auto}</style></head><body>'+L.map(function(p){return '<img src="'+p.u+'" alt="">'}).join('')+'</body></html>';
  if(btn)btn.disabled=false;if(sp)sp.textContent=old;
  setTimeout(function(){try{window.focus();var k=document.querySelector('#pvov [data-pdvsave]');if(k)k.focus()}catch(e){}},800);
  if(window.oxNatPrint){window.oxNatPrint(h,CUR.n);return}
  var f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);var d=f.contentWindow.document;d.open();d.write(h);d.close();
  var go=function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){var w=window.open(CUR&&CUR.u||'','_blank');if(w)try{w.print()}catch(x){}}setTimeout(function(){f.remove()},60000)};
  var im=d.images,n=im.length;if(!n){go();return}var k=0;for(var j=0;j<n;j++){if(im[j].complete){if(++k>=n)setTimeout(go,50)}else im[j].onload=im[j].onerror=function(){if(++k>=n)setTimeout(go,50)}}
 }).catch(function(){if(btn)btn.disabled=false;if(sp)sp.textContent=old;var w=window.open(CUR&&CUR.u||'','_blank');if(!w)save()})}
function render(doc,box){var W=Math.min(860,(box.clientWidth||360)-20),dpr=Math.min(2,window.devicePixelRatio||1),n=doc.numPages,i=0;
 function one(){i++;if(i>n||!CUR||CUR.doc!==doc)return;doc.getPage(i).then(function(pg){var v0=pg.getViewport({scale:1}),k=W/v0.width,v=pg.getViewport({scale:k*dpr}),c=document.createElement('canvas'),d=document.createElement('div');c.width=v.width;c.height=v.height;d.className='pdvpg';d.style.width=W+'px';d.appendChild(c);var s=document.createElement('span');s.textContent=T.pg+' '+i+' '+T.of+' '+n;d.appendChild(s);box.appendChild(d);return pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise}).then(one,one)}
 one()}
window.oxPdfView=function(blob,name){css();name=String(name||'Oxivo.pdf');if(!/\.pdf$/i.test(name))name+='.pdf';
 var old=document.getElementById('pvov');if(old)old.remove();
 var o=document.createElement('div');o.id='pvov';o.className='pdv';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',T.pv+' '+name);
 var sh=!!(navigator.canShare&&window.File)&&!window.oxNatSave&&(function(){try{return navigator.canShare({files:[new File([''],'x.pdf',{type:'application/pdf'})]})}catch(e){return false}})();
 o.innerHTML='<div class="pvh"><div class="pvt"><small>'+T.pv+'</small><b>'+esc(name.replace(/\.pdf$/i,'').replace(/[_]+/g,' '))+'</b></div><div class="pvb">'+
  '<button type="button" class="lvx2" data-pdvprint><i class="ic ic-print"></i><span>'+T.pr+'</span></button>'+
  '<button type="button" class="main" data-pdvsave><i class="ic ic-save"></i><span>'+(window.oxNatSave||sh?T.sh:T.dl)+'</span></button>'+
  '<button type="button" class="lvx" data-pdvx aria-label="'+T.x+'"><i class="ic ic-close"></i></button></div></div>'+
  '<div class="pvw" id="pvw" tabindex="-1"><p class="pvl" id="pvl">'+T.ld+'</p></div><p class="pvn">'+T.note+'</p>';
 document.body.appendChild(o);document.documentElement.classList.add('pvon');
 CUR={b:blob,n:name,u:URL.createObjectURL(blob),doc:null};var me=CUR;
 o.addEventListener('click',function(e){if(e.target.closest('[data-pdvx]'))close();else if(e.target.closest('[data-pdvsave]'))(sh?share:save)();else{var b=e.target.closest('[data-pdvprint]');if(b)printIt(b)}});
 try{o.querySelector('[data-pdvsave]').focus()}catch(e){}
 var box=document.getElementById('pvw');
 lib().then(function(P){return blob.arrayBuffer().then(function(ab){return P.getDocument({data:new Uint8Array(ab),isEvalSupported:false}).promise})}).then(function(doc){if(CUR!==me)return;CUR.doc=doc;o.setAttribute('data-n',doc.numPages);var l=document.getElementById('pvl');if(l)l.remove();render(doc,box)})
 .catch(function(){if(CUR!==me)return;var l=document.getElementById('pvl');if(l)l.remove();var p=document.createElement('p');p.className='pdverr';p.textContent=T.err;box.appendChild(p)})};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&CUR&&document.getElementById('pvov')){e.stopPropagation();close()}},true);
})();
