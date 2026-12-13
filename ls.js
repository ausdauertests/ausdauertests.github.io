/* Oxivo Lebensstil – Admin-Vorschau. Wird nur für Admin geladen (Navigation → «Ernährung»).
   Lebensstil-Fragebogen (LS1), Ernährungsprotokoll (EP1), Schlafprotokoll (SP1), Stressprotokoll (ST1):
   in der App ausfüllen ODER Papier-Protokoll abtippen (Foto als Beleg). Papier-Vorlagen werden aus denselben
   Listen erzeugt wie die Eingabemasken – Reihenfolge und Nummern sind identisch.
   Richtwerte: ESC 2024 (Blutdruck), WHO 2000/2008 (BMI, Taillenumfang), WHO 2020 Bull et al. (Bewegung),
   BLV/SGE Lebensmittelpyramide, Watson et al. 2015 (Schlaf), Kristensen et al. 2005 (CBI, Wertung 0–100; Schwelle 50
   wie in der PUMA-Studie, Borritz 2006), EKSN 2026 (Alkohol: «weniger ist besser»), BAG (Rauschtrinken 4/5 Gläser).
   Alles mit «Praxisregel» markiert ist eine Einteilung von Oxivo, kein Normwert.
   Daten nur auf diesem Gerät: localStorage oxivo-ls-v1 (kommt in die Cloud-Sicherung), Fotos in IndexedDB oxivo-ls:<Besitzer> (pro Code getrennt, nicht in der Cloud-Sicherung). */
(function(){
if(window.oxLs)return;
const K='oxivo-ls-v1';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>{const x=parseFloat(String(v==null?'':v).replace(',','.'));return Number.isFinite(x)?x:NaN};
const ok=x=>Number.isFinite(x);
const f=(x,d=0)=>ok(x)?x.toFixed(d).replace('.',','):'–';
const today=()=>new Date().toISOString().slice(0,10);
const dch=d=>d?String(d).slice(8,10)+'.'+String(d).slice(5,7)+'.'+String(d).slice(0,4):'';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const load=()=>{try{const o=JSON.parse(localStorage.getItem(K)||'{}');o.c=o.c||{};o.nx=o.nx||100001;return o}catch(e){return {c:{},nx:100001}}};
const save=o=>{try{localStorage.setItem(K,JSON.stringify(o));return true}catch(e){toast('Speichern nicht möglich (Speicher voll?)');return false}};
function toast(t){try{window.oxToast?window.oxToast(t):alert(t)}catch(e){}}

/* ---------- Fotos (IndexedDB) ---------- */
let DBP=null;
function idb(){if(DBP)return DBP;DBP=new Promise((res,rej)=>{try{const q=indexedDB.open('oxivo-ls:'+(localStorage.getItem('oxivo-owner')||'x'),1);q.onupgradeneeded=()=>q.result.createObjectStore('img');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});return DBP}
async function imgPut(id,v){const db=await idb();return new Promise((res,rej)=>{const t=db.transaction('img','readwrite');t.objectStore('img').put(v,id);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
async function imgGet(id){const db=await idb();return new Promise(res=>{const q=db.transaction('img').objectStore('img').get(id);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}
async function imgDel(id){try{const db=await idb();db.transaction('img','readwrite').objectStore('img').delete(id)}catch(e){}}
function shrink(file){return new Promise((res,rej)=>{if(file.type==='application/pdf'){if(file.size>5e6){rej('PDF grösser als 5 MB');return}const r=new FileReader();r.onload=()=>res({t:'pdf',d:r.result,n:file.name});r.onerror=()=>rej('Datei nicht lesbar');r.readAsDataURL(file);return}
 const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const m=1800,s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res({t:'img',d:c.toDataURL('image/jpeg',.78),n:file.name})};im.onerror=()=>{URL.revokeObjectURL(u);rej('Bild nicht lesbar')};im.src=u})}

/* ---------- Kundenkartei (nur lesen) ---------- */
function kunden(){let L=[];try{L=JSON.parse(localStorage.getItem('oxivo-kunden-v1')||'[]')}catch(e){}
 return L.filter(c=>c&&c.n).map(c=>{let age=num(c.age);if(ok(age)&&c.ad){age=Math.round(age+Math.max(0,Math.floor((Date.now()-new Date(c.ad).getTime())/31557600000)))}return {id:'k:'+(c.id||c.n.toLowerCase()),n:c.n,sex:c.sex,age:ok(age)?age:'',cm:c.cm,kg:c.kg}})}
function person(D,pid){return D.c[pid]}
function ensure(D,pid,n){if(!D.c[pid])D.c[pid]={n,nr:D.nx++,ls:[],ep:[],sp:[],st:[]};const P=D.c[pid];['ls','ep','sp','st'].forEach(k=>P[k]=P[k]||[]);if(n)P.n=n;return P}

/* ---------- Inhalte: eine Liste für App UND Papier ---------- */
const PYR=[ // BLV/SGE, Erwachsene 18–65 J.
 {k:'gf',l:'Gemüse und Früchte',s:'Gemüse, Früchte',u:'Portionen à 120 g',min:5,t:'5 Portionen (3 Gemüse, 2 Früchte)',dg:2},
 {k:'gk',l:'Getreide, Kartoffeln, Hülsenfrüchte',s:'Getreide, Kartoffeln',u:'Portionen',min:3,t:'3 Portionen, ½ Vollkorn',dg:2},
 {k:'mi',l:'Milch und Milchprodukte',s:'Milchprodukte',u:'Portionen (2 dl Milch, 150–200 g Joghurt, 30 g Käse)',min:2,max:3,t:'2–3 Portionen',dg:2},
 {k:'pr',l:'Proteinlieferant (Hülsenfrüchte, Tofu, Eier, Fleisch, Fisch)',s:'Proteinlieferant',u:'Portionen',min:1,t:'1 Portion',dg:2},
 {k:'nu',l:'Nüsse, Samen',s:'Nüsse (Handvoll)',u:'Handvoll (15–30 g)',min:1,t:'1 kleine Handvoll',dg:1},
 {k:'su',l:'Süsses, süsse Getränke, salzige Snacks',s:'Süsses, Snacks',u:'Portionen',max:1,t:'0–1 Portion',dg:2},
 {k:'dr',l:'Ungesüsste Getränke',s:'Getränke (Liter)',u:'Liter',min:1,max:2,t:'1–2 Liter',dg:2,sep:{1:','}}];
const Y=(k,l)=>({k,t:'yn',l}),N=(k,l,dg,o={})=>Object.assign({k,t:'num',l,dg},o),S10=(k,l)=>({k,t:'sc',l}),TX=(k,l)=>({k,t:'txt',l});
const LS1=[
 {s:'1 · Gesundheit und Medizinisches'},
 {k:'sex',t:'sel',l:'Geschlecht',o:[['w','Frau'],['m','Mann'],['d','divers']]},N('jg','Jahrgang',4,{min:1920,max:2015}),
 Y('herz','Hat Ihnen ein Arzt Bluthochdruck oder eine Herzkrankheit festgestellt?'),Y('diab','Diabetes, Lungen- oder Gelenkerkrankung?'),Y('brust','Brustschmerz, Schwindel oder Ohnmacht bei Belastung?'),
 Y('preg','Schwanger, kürzlich operiert oder verletzt?'),Y('arzt','Ärztliche Einschränkung für Sport?'),Y('med','Regelmässig Medikamente?'),TX('medt','Welche Medikamente (Name, Dosis)'),
 N('bps','Blutdruck oben (mmHg)',3,{min:70,max:250,pair:'bpd'}),N('bpd','Blutdruck unten (mmHg)',3,{min:40,max:150,half:1}),N('rhr','Ruhepuls (/min)',3,{min:30,max:120}),N('cm','Grösse (cm)',3,{min:100,max:230}),N('kg','Gewicht (kg)',4,{min:30,max:250,sep:{3:','}}),N('waist','Taille (cm)',3,{min:40,max:200}),
 {s:'2 · Bewegung'},N('mod','Moderat (min/Woche)',3,{min:0,max:3000}),N('int','Intensiv (min/Woche)',3,{min:0,max:2000}),N('kraft','Krafttraining (×/Woche)',1,{min:0,max:14}),N('sit','Sitzen (h/Tag)',2,{min:0,max:20}),
 {s:'3 · Ernährung (Portionen pro Tag)'},...PYR.map(g=>N('p_'+g.k,g.s,g.dg,{sep:g.sep,min:0,max:g.k==='dr'?8:20})),
 {k:'form',t:'sel',l:'Ernährungsform',o:[['gem','gemischt'],['veg','vegetarisch'],['vgn','vegan'],['and','andere']]},TX('all','Allergien / Unverträglichkeiten'),
 {s:'4 · Schlaf',pg:2},N('sh','Schlaf pro Nacht (h)',2,{min:2,max:14,sep:{1:','}}),S10('sq','Schlafqualität (0 = sehr schlecht, 10 = sehr gut)'),S10('se','Erholt beim Aufwachen'),
 {s:'5 · Stress und Erholung'},S10('stv','Stress im Alltag (0 = keiner, 10 = sehr hoch)'),S10('erh','Erholung (0 = keine, 10 = sehr gut)'),
 {s:'6 · Wohlbefinden'},S10('mood','Stimmung'),S10('nrg','Energie im Alltag'),
 {s:'7 · Genussmittel'},Y('smoke','Rauchen'),N('cig','Zigaretten pro Tag',2,{min:0,max:80}),N('alkd','Alkohol (Tage/Woche)',1,{min:0,max:7}),N('alkg','Gläser pro Trinktag',2,{min:0,max:30}),N('caf','Kaffee/Energy pro Tag',2,{min:0,max:20}),
 {s:'8 · Ziele'},{k:'z1',t:'goal',l:'Kurzfristig (bis 4 Wochen)'},{k:'z2',t:'goal',l:'Mittelfristig (bis zum Retest, 8–12 Wochen)'},{k:'z3',t:'goal',l:'Langfristig (6–12 Monate)'},
 {s:'9 · Rahmen'},S10('mot','Motivation'),N('zeit','Zeit für Bewegung (h/Woche)',2,{min:0,max:40}),TX('hue','Grösste Hürde'),
 {k:'cons',t:'cons',l:'Einverstanden, dass diese Gesundheitsangaben im Kundenprofil gespeichert werden (Unterschrift auf dem Papier bzw. mündlich bestätigt).'}];
const MEALS=['Frühstück','Znüni','Mittagessen','Zvieri','Abendessen','Später / Snacks','Getränke über den Tag'];
const A1=['Arbeit / Ausbildung','Zeitdruck','Familie, Beziehung','Finanzen','Gesundheit','Training / Wettkampf'];
const A2=['Ich will alles perfekt machen.','Ich kann schlecht Nein sagen.','Ich mache alles lieber selbst.','Ich mache mir viele Sorgen, was schiefgehen könnte.','Ich traue mir zu wenig zu.'];
const A3=['Körper (Verspannung, Herzklopfen, Schlaf)','Gedanken (Grübeln, Konzentration)','Gefühle (gereizt, niedergeschlagen)','Verhalten (mehr essen, weniger Bewegung, Rückzug)'];
const CBI=['Wie oft sind Sie müde?','Wie oft sind Sie körperlich erschöpft?','Wie oft sind Sie emotional erschöpft?','Wie oft denken Sie: «Ich kann nicht mehr»?','Wie oft fühlen Sie sich ausgelaugt?','Wie oft fühlen Sie sich schwach und anfällig für Krankheiten?'];
const CBIO=[['immer',100],['oft',75],['manchmal',50],['selten',25],['nie',0]];
const PROT={ls:{c:'LS1',n:'Lebensstil-Fragebogen',p:2},ep:{c:'EP1',n:'Ernährungsprotokoll',p:3},sp:{c:'SP1',n:'Schlafprotokoll',p:1},st:{c:'ST1',n:'Stressprotokoll',p:2}};

/* ---------- Auswertung ---------- */
const AMP=['g','y','r'],AMPT={g:'im Richtwert',y:'Verbesserung möglich',r:'Schwerpunkt'};
const worse=(a,b)=>AMP[Math.max(AMP.indexOf(a),AMP.indexOf(b))];
function pyrOk(g,v){if(!ok(v))return null;if(g.min!=null&&v<g.min)return false;if(g.max!=null&&v>g.max)return false;return true}
function lsEval(A){const R=[],n=k=>num(A[k]),yes=k=>A[k]==='j';
 const age=ok(n('jg'))?new Date().getFullYear()-n('jg'):NaN;
 // Gesundheit
 {const bs=n('bps'),bd=n('bpd'),rf=[];let a=null;
  if(['herz','diab','brust','preg','arzt','med'].some(k=>A[k])||ok(bs))a='g';
  if(yes('diab'))rf.push('Diabetes/Lunge/Gelenk'),a=worse(a,'y');if(yes('preg'))rf.push('schwanger/OP/Verletzung'),a=worse(a,'y');if(yes('med'))rf.push('Medikamente'+(A.medt?': '+A.medt:'')),a=worse(a,'y');
  if(ok(bs)&&ok(bd)){if(bs>=140||bd>=90)a=worse(a,'r');else if(bs>=120||bd>=70)a=worse(a,'y')}
  if(yes('herz'))rf.push('Bluthochdruck/Herz'),a=worse(a,'r');if(yes('brust'))rf.push('Beschwerden bei Belastung'),a=worse(a,'r');if(yes('arzt'))rf.push('ärztliche Einschränkung'),a=worse(a,'r');
  R.push({k:'ges',l:'Gesundheit',a,v:[ok(bs)?`Blutdruck ${f(bs)}/${f(bd)} mmHg`:'',ok(n('rhr'))?`Ruhepuls ${f(n('rhr'))}`:'',rf.join(', ')].filter(Boolean).join(' · ')||'–',
   rw:'Blutdruck unter 120/70 normal, 120–139/70–89 erhöht, ab 140/90 Bluthochdruck (ESC 2024, Einzelmessung)',
   n:a==='r'?'Vor intensivem Training oder Belastungstest ärztlich abklären.':a==='y'?'Beim Training berücksichtigen, Blutdruck bei der nächsten Messung wiederholen.':'–'})}
 // Körper
 {const cm=n('cm'),kg=n('kg'),w=n('waist'),bmi=kg/((cm/100)**2);let a=null,v=[];
  if(ok(bmi)){v.push('BMI '+f(bmi,1));a=bmi<18.5||bmi>=30?'r':bmi>=25?'y':'g'}
  if(ok(w)&&(A.sex==='m'||A.sex==='w')){v.push('Taille '+f(w)+' cm');const [y1,r1]=A.sex==='m'?[94,102]:[80,88];a=worse(a||'g',w>=r1?'r':w>=y1?'y':'g')}
  R.push({k:'kor',l:'Körper',a,v:v.join(' · ')||'–',rw:'BMI 18,5–24,9 (WHO 2000); Taille Männer unter 94, Frauen unter 80 cm (WHO 2008)'+(ok(age)&&age>65?' – über 65 J. nur grob':''),n:a==='r'||a==='y'?'Ernährungsprotokoll und Ernährungsrechner; Verlauf mit Taille statt nur Gewicht.':'halten'})}
 // Bewegung
 {const m=n('mod'),i=n('int'),kr=n('kraft');let a=null,v=[],eq=NaN;
  if(ok(m)||ok(i)){eq=(ok(m)?m:0)+2*(ok(i)?i:0);v.push(`${f(eq)} min/Woche (moderat + 2 × intensiv)`);a=eq>=150?'g':eq>=75?'y':'r'}
  if(ok(kr)){v.push(`Kraft ${f(kr)}×/Woche`);if(kr<2)a=worse(a||'g','y')}
  if(ok(n('sit')))v.push(`Sitzen ${f(n('sit'))} h/Tag`);
  R.push({k:'bew',l:'Bewegung',a,v:v.join(' · ')||'–',rw:'150–300 min moderat oder 75–150 min intensiv pro Woche, Kraft an 2 Tagen (WHO 2020); Grenze 75 min für «Schwerpunkt»: Praxisregel',
   n:a==='r'?'Klein starten: 3× 20–30 min zügig gehen; Ausdauertest als Ausgangswert (z. B. UKK-Walkingtest).':a==='y'?(ok(eq)&&eq<150?'Bewegungszeit schrittweise auf 150 min steigern':'Krafttraining an 2 Tagen pro Woche')+(ok(n('sit'))&&n('sit')>=8?'; langes Sitzen unterbrechen':''):'halten'})}
 // Ernährung
 {const r=PYR.map(g=>({g,v:num(A['p_'+g.k]),o:pyrOk(g,num(A['p_'+g.k]))})).filter(x=>x.o!==null),hit=r.filter(x=>x.o).length;let a=null;
  if(r.length>=5)a=hit>=6?'g':hit>=4?'y':'r';
  const miss=r.filter(x=>!x.o).map(x=>x.g.s);
  R.push({k:'ern',l:'Ernährung',a,v:r.length?`${hit} von ${r.length} Gruppen im Richtwert`+(miss.length?' · offen: '+miss.slice(0,3).join(', '):''):'–',rw:'Lebensmittelpyramide BLV/SGE; Einteilung 6–7 / 4–5 / 0–3 Gruppen: Praxisregel',
   n:a==='r'||a==='y'?'Ernährungsprotokoll 3 Tage; danach höchstens 3 Schritte.':'halten'})}
 // Schlaf
 {const h=n('sh'),q=n('sq');let a=null;if(ok(h))a=h>=7?'g':h>=6?'y':'r';if(ok(q)&&q<=4)a=worse(a||'g','y');
  R.push({k:'sch',l:'Schlaf',a,v:[ok(h)?f(h,1)+' h pro Nacht':'',ok(q)?'Qualität '+f(q)+'/10':''].filter(Boolean).join(' · ')||'–',rw:'7 h und mehr (Watson et al. 2015); unter 6 h und Qualität bis 4: Praxisregel',n:a==='r'||a==='y'?'Schlafprotokoll 7–14 Tage.':'halten'})}
 // Stress
 {const s=n('stv'),e=n('erh');let a=null;if(ok(s))a=s>=7?'r':s>=5?'y':'g';if(ok(e)&&e<=3)a=worse(a||'g','y');
  R.push({k:'str',l:'Stress',a,v:[ok(s)?'Stress '+f(s)+'/10':'',ok(e)?'Erholung '+f(e)+'/10':''].filter(Boolean).join(' · ')||'–',rw:'Praxisregel: bis 4 / 5–6 / ab 7; Erholung bis 3 mindestens gelb',n:a==='r'||a==='y'?'Stressprotokoll (Stress-Ampel und Burnout-Test).':'halten'})}
 // Wohlbefinden
 {const m=n('mood'),g=n('nrg'),v=[m,g].filter(ok),x=v.length?v.reduce((s,y)=>s+y,0)/v.length:NaN;let a=null;if(ok(x))a=x>=6?'g':x>=4?'y':'r';
  R.push({k:'wob',l:'Wohlbefinden',a,v:[ok(m)?'Stimmung '+f(m)+'/10':'',ok(g)?'Energie '+f(g)+'/10':''].filter(Boolean).join(' · ')||'–',rw:'Praxisregel: Mittel ab 6 / 4–5,9 / unter 4',
   n:a==='r'?'Im Gespräch nachfragen; bei anhaltender Niedergeschlagenheit Hausarzt/Hausärztin oder Fachperson. Stressprotokoll.':a==='y'?'Im Verlauf beobachten.':'–'})}
 // Genussmittel
 {const d=n('alkd'),g=n('alkg');let a=null,v=[];if(A.smoke){a=A.smoke==='j'?'r':'g';v.push(A.smoke==='j'?'raucht'+(ok(n('cig'))?' ('+f(n('cig'))+'/Tag)':''):'rauchfrei')}
  if(ok(d)){v.push(d===0?'kein Alkohol':`Alkohol ${f(d)} Tage/Woche`+(ok(g)?`, ${f(g)} Gläser`:''));a=worse(a||'g',d>=3||(ok(g)&&g>2)?'y':'g');if(ok(g)&&g>=(A.sex==='m'?5:4))a='r'}
  if(ok(n('caf')))v.push(`Kaffee/Energy ${f(n('caf'))}/Tag`);
  R.push({k:'gen',l:'Genussmittel',a,v:v.join(' · ')||'–',rw:'Rauchfrei; Alkohol: weniger ist besser (EKSN 2026); Rauschtrinken ab 4 (Frauen) / 5 (Männer) Gläsern (BAG); Grenze gelb: Praxisregel',
   n:a==='r'?(A.smoke==='j'?'Rauchstopp ansprechen (Rauchstopplinie 0848 000 181).':'Rauschtrinken ansprechen.'):a==='y'?'Alkoholfreie Tage einbauen.':'–'})}
 return R}
function vertief(R,A){const g=k=>(R.find(x=>x.k===k)||{}).a,bad=k=>g(k)==='y'||g(k)==='r',out=[];
 if(g('ges')==='r')out.push(['Ärztliche Abklärung','vor intensivem Training oder Belastungstest']);
 if(bad('sch'))out.push(['Schlafprotokoll','7–14 Tage, jeden Morgen eintragen']);
 if(bad('str')||bad('wob'))out.push(['Stressprotokoll','Stress-Ampel und Burnout-Test (CBI)'+((num(A.int)>=75||num(A.kraft)>=3)?', dazu Teil C (Ruhepuls/HRV)':'')]);
 if(bad('ern')||bad('kor'))out.push(['Ernährungsprotokoll','3 Tage (2 Werktage, 1 Wochenendtag), danach Ernährungsrechner']);
 if(bad('bew'))out.push(['Ausdauertest','als Ausgangswert, z. B. UKK-Walkingtest']);
 return out}
function epEval(r){const days=(r.days||[]).filter(d=>PYR.some(g=>ok(num(d['p_'+g.k]))));if(!days.length)return null;
 const rows=PYR.map(g=>{const v=days.map(d=>num(d['p_'+g.k])).filter(ok),m=v.length?v.reduce((s,x)=>s+x,0)/v.length:NaN;let a=null;
  if(ok(m)){const lo=g.min!=null?g.min-m:0,hi=g.max!=null?m-g.max:0,gap=Math.max(lo,hi,0),tol=g.k==='dr'?.5:1;a=gap<=0?'g':gap<=tol?'y':'r';return {g,m,a,gap:g.min?gap/g.min:gap}}return {g,m,a,gap:0}});
 const prio=rows.filter(x=>x.a&&x.a!=='g').sort((a,b)=>b.gap-a.gap).slice(0,3);return {n:days.length,rows,prio}}
const tm=s=>{const m=/^(\d{1,2}):(\d{2})$/.exec(String(s||''));return m?(+m[1])*60+(+m[2]):NaN};
function spEval(r){const N=(r.nights||[]).map(x=>{const b=tm(x.bed),u=tm(x.up);if(!ok(b)||!ok(u))return null;let tib=u-b;if(tib<=0)tib+=1440;const lat=num(x.lat),sl=tib-(ok(lat)?lat:0);return Object.assign({},x,{tib,sl,bm:b<720?b+1440:b})}).filter(Boolean);
 if(!N.length)return null;const avg=a=>a.reduce((s,x)=>s+x,0)/a.length,sl=N.map(x=>x.sl/60),bm=N.map(x=>x.bm),mb=avg(bm),sd=Math.sqrt(avg(bm.map(x=>(x-mb)**2))),q=N.map(x=>num(x.q)).filter(ok);
 const m=avg(sl),a=m>=7?'g':m>=6?'y':'r',pat=[];
 [['k','Koffein nach 14 Uhr'],['a','Alkohol'],['t','Training am Abend']].forEach(([k,l])=>{const w=N.filter(x=>x[k]&&ok(num(x.q))),wo=N.filter(x=>!x[k]&&ok(num(x.q)));if(w.length>=2&&wo.length>=2){const d=avg(w.map(x=>num(x.q)))-avg(wo.map(x=>num(x.q)));if(Math.abs(d)>=1)pat.push(`${l}: Qualität im Mittel ${d<0?'':'+'}${f(d,1)} Punkte (${w.length} Nächte)`)}});
 if(sd>=60)pat.push(`Bettzeit schwankt um ± ${f(sd)} min – regelmässige Zeiten helfen.`);
 return {n:N.length,m,min:Math.min(...sl),max:Math.max(...sl),sd,q:q.length?avg(q):NaN,a,pat}}
function stEval(r,prev){const A=r.A||{},mean=(p,L)=>{const v=L.map((_,i)=>num(A[p+i])).filter(ok);return v.length?v.reduce((s,x)=>s+x,0)/v.length:NaN};
 const ar=[['Belastungen',mean('a1_',A1)],['Eigener Druck',mean('a2_',A2)],['Reaktionen',mean('a3_',A3)]],top=ar.filter(x=>ok(x[1])).sort((a,b)=>b[1]-a[1])[0];
 const cv=CBI.map((_,i)=>num(A['cbi'+i])).filter(ok),cbi=cv.length>=3?cv.reduce((s,x)=>s+x,0)/cv.length:NaN;
 let pc=NaN;if(prev){const pv=CBI.map((_,i)=>num((prev.A||{})['cbi'+i])).filter(ok);if(pv.length>=3)pc=pv.reduce((s,x)=>s+x,0)/pv.length}
 const C=(r.hr||[]).filter(x=>ok(num(x.rhr))||ok(num(x.hrv))),hs=k=>{const v=C.map(x=>num(x[k])).filter(ok);if(v.length<3)return null;const m=v.reduce((s,x)=>s+x,0)/v.length,sd=Math.sqrt(v.reduce((s,x)=>s+(x-m)**2,0)/v.length),last=v[v.length-1];return {m,sd,last,out:sd>0&&Math.abs(last-m)>sd}};
 return {ar,top,cbi,pc,a:ok(cbi)?(cbi>=50?'r':'g'):null,rhr:hs('rhr'),hrv:hs('hrv')}}

/* ---------- Oberfläche ---------- */
const CSS=`#lsov{position:fixed;inset:0;z-index:9000;background:var(--bg,#fff);color:var(--ink,#141414);overflow:auto;font:15px/1.45 inherit}
#lsov .lw{max-width:900px;margin:0 auto;padding:0 16px 120px}
#lsov .lhd{display:flex;align-items:center;gap:10px;position:sticky;top:0;background:var(--bg,#fff);padding:10px 0;z-index:3;border-bottom:1px solid var(--line,#ddd)}
#lsov .lhd h2{margin:0;font-size:20px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#lsov .lx{min-width:44px;min-height:44px;border:0;background:none;font-size:26px;color:inherit;cursor:pointer}
#lsov .lpill{font-size:11px;font-weight:700;letter-spacing:.04em;padding:3px 8px;border-radius:99px;border:1px solid currentColor;opacity:.7;white-space:nowrap}
#lsov .ltabs{display:flex;gap:6px;margin:12px 0;overflow-x:auto;padding-bottom:2px}#lsov .ltabs button{flex:none;min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--line,#ccc);background:none;color:inherit;font-weight:600;cursor:pointer}
#lsov .ltabs button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff);border-color:var(--ink,#141414)}
#lsov fieldset{border:1px solid var(--line,#ddd);border-radius:14px;padding:12px 14px;margin:0 0 14px;min-width:0}#lsov legend{font-weight:700;padding:0 6px}
#lsov .lg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
#lsov label{display:flex;flex-direction:column;gap:4px;font-size:13px}
#lsov input,#lsov select,#lsov textarea{font:inherit;padding:8px 10px;border:1px solid var(--line,#ccc);border-radius:10px;background:var(--bg,#fff);color:inherit;min-height:42px;min-width:0;width:100%;box-sizing:border-box}
#lsov input.bad{border-color:#c0392b;background:color-mix(in srgb,#c0392b 8%,transparent)}
#lsov .lq{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:7px 0;border-bottom:1px dashed var(--line,#e3e3e3);flex-wrap:wrap}#lsov .lq>span{flex:1 1 220px}
#lsov .lyn{display:flex;gap:6px;flex-wrap:wrap}#lsov .lyn button{min-width:48px;min-height:38px;padding:0 10px;border-radius:10px;border:1px solid var(--line,#ccc);background:none;color:inherit;cursor:pointer}
#lsov .lyn button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff);border-color:var(--ink,#141414)}
#lsov .lsc{display:grid;grid-template-columns:repeat(11,1fr);gap:3px;flex:1 1 300px;max-width:440px}#lsov .lsc button{min-width:0;min-height:36px;padding:0;border-radius:8px;border:1px solid var(--line,#ccc);background:none;color:inherit;font-size:13px;cursor:pointer}
#lsov .lsc button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff)}
#lsov .lb{min-height:46px;padding:0 18px;border-radius:12px;border:0;background:var(--ink,#141414);color:var(--bg,#fff);font-weight:700;cursor:pointer}#lsov .lb.s{background:none;color:inherit;border:1px solid var(--line,#ccc)}#lsov .lb.sm{min-height:36px;padding:0 12px;font-size:13px}
#lsov .lrow{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0}
#lsov .lbox{border-radius:14px;padding:12px 14px;margin:0 0 12px;border:1px solid var(--line,#ddd)}
#lsov .lsub{font-size:12.5px;opacity:.75}
#lsov .lsrc{display:inline-flex;border:1px solid var(--line,#ccc);border-radius:99px;overflow:hidden}#lsov .lsrc button{min-height:38px;padding:0 14px;border:0;background:none;color:inherit;font-weight:600;cursor:pointer}#lsov .lsrc button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff)}
#lsov table{width:100%;border-collapse:collapse;font-size:14px}#lsov td,#lsov th{text-align:left;padding:7px 6px;border-bottom:1px solid var(--line,#e5e5e5);vertical-align:top}#lsov th{font-size:12px;opacity:.7;font-weight:700}
#lsov .tw{overflow-x:auto}
#lsov .amp{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:-2px;margin-right:6px;border:1px solid rgba(0,0,0,.25)}#lsov .amp.g{background:#2f855a}#lsov .amp.y{background:#d69e2e}#lsov .amp.r{background:#c0392b}#lsov .amp.n{background:none}
#lsov .lcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;margin:0 0 14px}#lsov .lcard{border:1px solid var(--line,#ddd);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:6px}#lsov .lcard b{font-size:15px}
#lsov .thumbs{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#lsov .thumbs button{width:84px;height:110px;border:1px solid var(--line,#ccc);border-radius:10px;overflow:hidden;padding:0;background:var(--line,#eee);cursor:pointer;position:relative;color:inherit;font-size:12px}#lsov .thumbs img{width:100%;height:100%;object-fit:cover}
#lsov .knr{font-variant-numeric:tabular-nums;letter-spacing:.08em;font-weight:800}
#lsov .day{border-top:2px solid var(--ink,#141414);margin-top:12px;padding-top:8px}
#lsov .nt{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px;align-items:end;padding:8px 0;border-bottom:1px dashed var(--line,#e3e3e3)}
#lsov .chk{display:flex;gap:10px;flex-wrap:wrap;font-size:13px}#lsov .chk label{flex-direction:row;align-items:center;gap:4px}#lsov .chk input{width:auto;min-height:0}
#lsimg{position:fixed;inset:0;z-index:9100;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:16px}#lsimg img,#lsimg iframe{max-width:100%;max-height:100%;background:#fff}#lsimg iframe{width:100%;height:100%}#lsimg button{position:absolute;top:10px;right:10px;width:44px;height:44px;border-radius:50%;border:0;font-size:24px;cursor:pointer}
@media(max-width:600px){#lsov .lhd h2{font-size:17px}#lsov .lpill{display:none}#lsov table.rt thead{display:none}#lsov table.rt tr{display:block;border:1px solid var(--line,#ddd);border-radius:12px;padding:8px 10px;margin:0 0 8px}#lsov table.rt td{display:block;border:0;padding:2px 0}}`;

let ST={pid:'',tab:'kunde',ed:null};
function D0(){return load()}
function P0(){const D=load();return ST.pid?D.c[ST.pid]:null}

function ynH(k,v,opts){opts=opts||[['j','Ja'],['n','Nein']];return `<span class="lyn" data-yn="${k}">${opts.map(([x,l])=>`<button type="button" data-v="${x}" aria-pressed="${String(v)===String(x)}">${E(l)}</button>`).join('')}</span>`}
function scH(k,v){return `<span class="lsc" data-yn="${k}">${Array.from({length:11},(_,i)=>`<button type="button" data-v="${i}" aria-pressed="${String(v)===String(i)}">${i}</button>`).join('')}</span>`}
function bad(it,v){const x=num(v);return v!==''&&v!=null&&ok(x)&&((it.min!=null&&x<it.min)||(it.max!=null&&x>it.max))}
function fieldH(it,A){const v=A[it.k];
 if(it.t==='yn')return `<div class="lq"><span>${E(it.l)}</span>${ynH(it.k,v)}</div>`;
 if(it.t==='sc')return `<div class="lq"><span>${E(it.l)}</span>${scH(it.k,v)}</div>`;
 if(it.t==='sel')return `<div class="lq"><span>${E(it.l)}</span>${ynH(it.k,v,it.o)}</div>`;
 if(it.t==='txt')return `<label style="margin:8px 0">${E(it.l)}<input data-k="${it.k}" value="${E(v||'')}"></label>`;
 if(it.t==='goal')return `<div class="lg" style="grid-template-columns:3fr 1fr;margin:6px 0"><label>${E(it.l)}<input data-k="${it.k}" value="${E(A[it.k]||'')}"></label><label>bis<input type="date" data-k="${it.k}d" value="${E(A[it.k+'d']||'')}"></label></div>`;
 if(it.t==='cons')return `<div class="lq"><span>${E(it.l)}</span>${ynH('cons',v,[['j','Ja']])}</div>`;
 return `<label>${E(it.l)}<input data-k="${it.k}" type="text" inputmode="decimal" value="${E(v??'')}" class="${bad(it,v)?'bad':''}" ${it.min!=null?`data-min="${it.min}" data-max="${it.max}"`:''}></label>`}
function formH(L,A){let o='',grid=[];const flush=()=>{if(grid.length){o+=`<div class="lg">${grid.join('')}</div>`;grid=[]}};let open=false;
 L.forEach(it=>{if(it.s){flush();if(open)o+='</fieldset>';o+=`<fieldset><legend>${E(it.s)}</legend>`;open=true;return}
  if(it.t==='num')grid.push(fieldH(it,A));else{flush();o+=fieldH(it,A)}});flush();if(open)o+='</fieldset>';return o}

function srcH(r){return `<fieldset><legend>Erfassung</legend><div class="lrow"><span class="lsrc" data-src>${[['app','In der App ausgefüllt'],['pap','Papier abgetippt']].map(([k,l])=>`<button type="button" data-v="${k}" aria-pressed="${r.src===k}">${l}</button>`).join('')}</span><label style="flex-direction:row;align-items:center;gap:8px">Datum<input type="date" data-rd value="${E(r.d)}" style="width:auto"></label></div>
${r.src==='pap'?`<p class="lsub" style="margin:4px 0 8px">Werte vom Papier Zeile für Zeile übertragen (gleiche Reihenfolge wie auf dem Blatt). Foto oder Scan als Beleg anhängen.</p><div class="thumbs" data-thumbs>${(r.img||[]).map(id=>`<button type="button" data-img="${id}" aria-label="Foto ansehen">…</button>`).join('')}</div><label class="lb s sm" style="display:inline-flex;align-items:center;cursor:pointer;width:auto">Foto/Scan anhängen<input type="file" accept="image/*,application/pdf" multiple data-file style="display:none"></label>`:''}</fieldset>`}
function edH(kind,body){const r=ST.ed;return `<div class="lbox"><b>${E(PROT[kind].n)}</b> · ${E((P0()||{}).n||'')} · Kunden-Nr. <span class="knr">${(P0()||{}).nr||''}</span></div>${srcH(r)}${body}
<div class="lrow"><button type="button" class="lb" data-esave>Speichern und auswerten</button><button type="button" class="lb s" data-ecancel>Abbrechen</button>${r.id&&!r.isnew?'<button type="button" class="lb s" data-edel>Löschen</button>':''}</div>`}

function vKunde(){const D=load(),K=kunden(),P=P0();
 let o=`<fieldset><legend>Person</legend><div class="lg"><label>Aus der Kundenkartei<select data-pick><option value="">– wählen –</option>${K.map(k=>`<option value="${E(k.id)}"${k.id===ST.pid?' selected':''}>${E(k.n)}</option>`).join('')}${Object.entries(D.c).filter(([id])=>id.startsWith('f:')).map(([id,p])=>`<option value="${E(id)}"${id===ST.pid?' selected':''}>${E(p.n)} (nur Lebensstil)</option>`).join('')}</select></label><label>Oder neu (Name)<input data-newn placeholder="z. B. M. Muster"></label></div><div class="lrow"><button type="button" class="lb s sm" data-newp>Neu anlegen</button></div></fieldset>`;
 if(!P)return o+`<p class="lsub">Person wählen. Die Kunden-Nr. kommt auf die Papier-Protokolle, damit ein hochgeladenes Blatt der richtigen Person zugeordnet wird.</p>`+vVorl(true);
 const last=k=>P[k].slice().sort((a,b)=>b.d.localeCompare(a.d))[0],lsl=last('ls'),R=lsl?lsEval(lsl.A):null;
 o+=`<div class="lbox"><b style="font-size:17px">${E(P.n)}</b> · Kunden-Nr. <span class="knr">${P.nr}</span>${R?`<div style="margin-top:8px">${R.map(x=>`<span style="display:inline-flex;align-items:center;margin:2px 10px 2px 0;font-size:13px"><i class="amp ${x.a||'n'}"></i>${E(x.l)}</span>`).join('')}</div><p class="lsub" style="margin:6px 0 0">Stand Lebensstil ${dch(lsl.d)}</p>`:''}</div>`;
 o+=`<div class="lcards">${Object.entries(PROT).map(([k,p])=>{const l=last(k);return `<div class="lcard"><b>${E(p.n)}</b><span class="lsub">${l?'Zuletzt '+dch(l.d)+' · '+P[k].length+'×':'noch nicht erfasst'}</span><div class="lrow" style="margin:4px 0 0"><button type="button" class="lb sm" data-new="${k}" data-src="app">In der App</button><button type="button" class="lb s sm" data-new="${k}" data-src="pap">Papier abtippen</button></div></div>`}).join('')}</div>`;
 const all=[];Object.keys(PROT).forEach(k=>P[k].forEach(r=>all.push([k,r])));all.sort((a,b)=>b[1].d.localeCompare(a[1].d));
 o+=`<h3>Alle Einträge</h3>${all.length?`<div class="tw"><table><thead><tr><th>Datum</th><th>Protokoll</th><th>Quelle</th><th></th></tr></thead><tbody>${all.map(([k,r])=>`<tr><td>${dch(r.d)}</td><td>${E(PROT[k].n)}</td><td>${r.src==='pap'?'Papier'+((r.img||[]).length?' · '+r.img.length+' Foto':''):'App'}</td><td style="white-space:nowrap"><button type="button" class="lb s sm" data-open="${k}:${r.id}">Ansehen</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="lsub">Noch keine Einträge.</p>'}`;
 o+=`<div class="lrow"><button type="button" class="lb s" data-go="ber">Lebensstil-Bericht</button><button type="button" class="lb s" data-go="vorl">Papier-Vorlagen drucken</button><button type="button" class="lb s" data-ernrech>Ernährungsrechner</button></div>`;
 return o}

function vLs(){const r=ST.ed;return edH('ls',formH(LS1,r.A))}
function vEp(){const r=ST.ed;r.days=r.days||[{}];
 const body=`<fieldset><legend>Portionen pro Tag zählen</legend><p class="lsub" style="margin:0 0 6px">${r.src==='pap'?'Mahlzeiten auf dem Blatt durchgehen und pro Gruppe die Portionen zählen.':'Pro Tag die Portionen je Gruppe eintragen.'} Portionen nach BLV/SGE: ${PYR.map(g=>E(g.s+': '+g.u)).join(' · ')}.</p>
${r.days.map((d,i)=>`<div class="day"><div class="lrow" style="margin:0 0 6px"><b>Tag ${i+1}</b><input type="date" data-day="${i}" data-dk="date" value="${E(d.date||'')}" style="width:auto">${ynH('dtyp'+i,d.typ,[['w','Werktag'],['e','Wochenende']])}${r.days.length>1?`<button type="button" class="lb s sm" data-dayx="${i}">Tag entfernen</button>`:''}</div>
<div class="lg">${PYR.map(g=>`<label>${E(g.s)}<input data-day="${i}" data-dk="p_${g.k}" inputmode="decimal" value="${E(d['p_'+g.k]??'')}"></label>`).join('')}</div><label style="margin-top:6px">Notiz (z. B. auffällige Mahlzeiten)<input data-day="${i}" data-dk="note" value="${E(d.note||'')}"></label></div>`).join('')}
${r.days.length<7?'<div class="lrow"><button type="button" class="lb s sm" data-dayadd>Tag hinzufügen</button></div>':''}</fieldset>`;
 return edH('ep',body)}
function vSp(){const r=ST.ed;r.nights=r.nights||[{}];
 const body=`<fieldset><legend>Nächte</legend><p class="lsub" style="margin:0 0 6px">K = Koffein nach 14 Uhr, A = Alkohol, T = Training am Abend. Schlafdauer = Aufstehen − ins Bett − Einschlafdauer (Schätzung, Wachzeiten in der Nacht sind nicht abgezogen).</p>
${r.nights.map((x,i)=>`<div class="nt"><b style="align-self:center">Nacht ${i+1}</b><label>Datum<input type="date" data-nt="${i}" data-nk="d" value="${E(x.d||'')}"></label><label>Ins Bett<input type="time" data-nt="${i}" data-nk="bed" value="${E(x.bed||'')}"></label><label>Eingeschlafen nach (min)<input data-nt="${i}" data-nk="lat" inputmode="numeric" value="${E(x.lat??'')}"></label><label>Nachts wach (×)<input data-nt="${i}" data-nk="wake" inputmode="numeric" value="${E(x.wake??'')}"></label><label>Aufgestanden<input type="time" data-nt="${i}" data-nk="up" value="${E(x.up||'')}"></label><label>Qualität 0–10<input data-nt="${i}" data-nk="q" inputmode="numeric" value="${E(x.q??'')}"></label><span class="chk">${['k','a','t'].map(k=>`<label><input type="checkbox" data-nt="${i}" data-nk="${k}"${x[k]?' checked':''}>${k.toUpperCase()}</label>`).join('')}${r.nights.length>1?`<button type="button" class="lb s sm" data-ntx="${i}" aria-label="Nacht entfernen">×</button>`:''}</span></div>`).join('')}
${r.nights.length<14?'<div class="lrow"><button type="button" class="lb s sm" data-ntadd>Nacht hinzufügen</button></div>':''}</fieldset>`;
 return edH('sp',body)}
function vSt(){const r=ST.ed,A=r.A;r.hr=r.hr||[];
 const a03=(p,L)=>L.map((q,i)=>`<div class="lq"><span>${E(q)}</span>${ynH(p+i,A[p+i],[['0','0'],['1','1'],['2','2'],['3','3']])}</div>`).join('');
 const body=`<p class="lsub">Teil A: 0 = gar nicht, 1 = etwas, 2 = deutlich, 3 = stark (letzte 4 Wochen). Stress-Ampel nach dem Modell von Kaluza, eigene Aussagen.</p>
<fieldset><legend>A1 · Belastungen</legend>${a03('a1_',A1)}</fieldset><fieldset><legend>A2 · Eigener Druck</legend>${a03('a2_',A2)}</fieldset><fieldset><legend>A3 · Reaktionen</legend>${a03('a3_',A3)}</fieldset>
<fieldset><legend>B · Burnout-Test (CBI, persönliches Burnout)</legend>${CBI.map((q,i)=>`<div class="lq"><span>${E(q)}</span>${ynH('cbi'+i,A['cbi'+i],CBIO.map(([l,v])=>[String(v),l]))}</div>`).join('')}<p class="lsub">Kristensen et al. 2005 (frei verwendbar), eigene Übersetzung, nicht validiert.</p></fieldset>
<fieldset><legend>C · Erholung (optional, 7 Morgen, 5 min liegend)</legend>${r.hr.map((x,i)=>`<div class="nt"><b style="align-self:center">Tag ${i+1}</b><label>Datum<input type="date" data-hr="${i}" data-hk="d" value="${E(x.d||'')}"></label><label>Ruhepuls (/min)<input data-hr="${i}" data-hk="rhr" inputmode="numeric" value="${E(x.rhr??'')}"></label><label>HRV (ms)<input data-hr="${i}" data-hk="hrv" inputmode="numeric" value="${E(x.hrv??'')}"></label><label>Schlaf (h)<input data-hr="${i}" data-hk="sh" inputmode="decimal" value="${E(x.sh??'')}"></label><label>Erholt 0–10<input data-hr="${i}" data-hk="er" inputmode="numeric" value="${E(x.er??'')}"></label></div>`).join('')}
${r.hr.length<7?'<div class="lrow"><button type="button" class="lb s sm" data-hradd>Tag hinzufügen</button></div>':''}</fieldset>`;
 return edH('st',body)}

function ampTd(a){return `<span class="amp ${a||'n'}"></span>${a?AMPT[a]:'keine Angabe'}`}
function vShow(kind,r){const P=P0();let o=`<div class="lbox"><b>${E(PROT[kind].n)}</b> vom ${dch(r.d)} · ${r.src==='pap'?'Papier abgetippt':'in der App'} · ${E(P.n)} (${P.nr})</div>`;
 if(kind==='ls'){const R=lsEval(r.A);o+=`<div class="tw"><table class="rt"><thead><tr><th>Bereich</th><th>Ergebnis</th><th>Ampel</th><th>Nächster Schritt</th></tr></thead><tbody>${R.map(x=>`<tr><td><b>${E(x.l)}</b></td><td>${E(x.v)}<div class="lsub">${E(x.rw)}</div></td><td style="white-space:nowrap">${ampTd(x.a)}</td><td>${E(x.n)}</td></tr>`).join('')}</tbody></table></div>`;
  const V=vertief(R,r.A);o+=`<h3>Empfohlene Vertiefung</h3>${V.length?'<ul>'+V.map(v=>`<li><b>${E(v[0])}</b> – ${E(v[1])}</li>`).join('')+'</ul>':'<p>Keine – beim nächsten Kontakt Lebensstil kurz wiederholen.</p>'}`;
  if(num(r.A.mood)<=2)o+=`<div class="lbox" style="border-color:#c0392b"><b>Stimmung sehr tief angegeben.</b> Im Gespräch nachfragen. Bei Bedarf Hausarzt/Hausärztin; rund um die Uhr: Die Dargebotene Hand, Telefon 143.</div>`}
 if(kind==='ep'){const e=epEval(r);o+=e?`<div class="tw"><table><thead><tr><th>Gruppe</th>${(r.days||[]).map((_,i)=>`<th>Tag ${i+1}</th>`).join('')}<th>Mittel</th><th>Empfehlung</th><th>Ampel</th></tr></thead><tbody>${e.rows.map(x=>`<tr><td>${E(x.g.s)}</td>${(r.days||[]).map(d=>`<td>${f(num(d['p_'+x.g.k]),1)}</td>`).join('')}<td><b>${f(x.m,1)}</b></td><td>${E(x.g.t)}</td><td style="white-space:nowrap">${ampTd(x.a)}</td></tr>`).join('')}</tbody></table></div>
<h3>Die nächsten Schritte (höchstens 3)</h3>${e.prio.length?'<ol>'+e.prio.map(x=>`<li><b>${E(x.g.s)}:</b> im Mittel ${f(x.m,1)}, Empfehlung ${E(x.g.t)}.</li>`).join('')+'</ol>':'<p>Alle Gruppen im Richtwert.</p>'}<p class="lsub">Ampel: grün = Empfehlung erreicht, gelb = bis 1 Portion (Getränke 0,5 l) daneben, rot = mehr (Praxisregel). Energie und Protein: Ernährungsrechner.</p>`:'<p>Keine Portionen eingetragen.</p>'}
 if(kind==='sp'){const e=spEval(r);o+=e?`<div class="lbox"><span class="amp ${e.a}"></span><b>${f(e.m,1)} h Schlaf im Mittel</b> (${e.n} Nächte, kürzeste ${f(e.min,1)} h, längste ${f(e.max,1)} h) · Qualität im Mittel ${f(e.q,1)}/10 · Bettzeit ± ${f(e.sd)} min<div class="lsub">Richtwert 7 h und mehr (Watson et al. 2015); unter 6 h rot: Praxisregel. Schlafdauer geschätzt.</div></div>${e.pat.length?'<h3>Auffälligkeiten</h3><ul>'+e.pat.map(x=>`<li>${E(x)}</li>`).join('')+'</ul>':''}<p class="lsub">Bei starkem Schnarchen mit Atempausen oder dauernder Tagesmüdigkeit: ärztlich abklären.</p>`:'<p>Mindestens eine Nacht mit «ins Bett» und «aufgestanden» eintragen.</p>'}
 if(kind==='st'){const prev=P.st.filter(x=>x.d<r.d).sort((a,b)=>b.d.localeCompare(a.d))[0],e=stEval(r,prev);
  o+=`<div class="tw"><table><thead><tr><th>Teil</th><th>Ergebnis</th></tr></thead><tbody>${e.ar.map(x=>`<tr><td>${E(x[0])}</td><td>${ok(x[1])?f(x[1],1)+' von 3':'–'}${e.top&&e.top[0]===x[0]?' · <b>stärkster Bereich</b>':''}</td></tr>`).join('')}
<tr><td>Burnout (CBI)</td><td>${ok(e.cbi)?`<span class="amp ${e.a}"></span><b>${f(e.cbi)} von 100</b>${e.cbi>=50?' · hoch (ab 50)':''}${ok(e.pc)?` · vorher ${f(e.pc)} (${e.cbi<e.pc?'besser':e.cbi>e.pc?'schlechter':'gleich'})`:''}`:'mindestens 3 Antworten nötig'}</td></tr>
${e.rhr?`<tr><td>Ruhepuls</td><td>Mittel ${f(e.rhr.m)} ± ${f(e.rhr.sd,1)}, zuletzt ${f(e.rhr.last)}${e.rhr.out?' · <b>ausserhalb ± 1 SD</b>':''}</td></tr>`:''}${e.hrv?`<tr><td>HRV</td><td>Mittel ${f(e.hrv.m)} ± ${f(e.hrv.sd,1)} ms, zuletzt ${f(e.hrv.last)}${e.hrv.out?' · <b>ausserhalb ± 1 SD</b>':''}</td></tr>`:''}</tbody></table></div>
<h3>Empfehlungen</h3><ul><li><b>Belastungen:</b> Was kann ich selbst verändern?</li><li><b>Eigener Druck:</b> andere Sicht, Grenzen setzen.</li><li><b>Erholung:</b> Pausen, Bewegung, Schlaf, Training anpassen.</li></ul>${e.top?`<p>Schwerpunkt im Gespräch: <b>${E(e.top[0])}</b>.</p>`:''}
<p class="lsub">CBI: Mittelwert der Antworten (immer 100 … nie 0), Kristensen et al. 2005; «hoch» ab 50 wie in der PUMA-Studie (Borritz et al. 2006). Wichtig ist der Verlauf. Ruhepuls/HRV immer mit dem eigenen Mittel und dem Fragebogen zusammen deuten (Buchheit 2014); ± 1 SD: Praxisregel.</p>${ok(e.cbi)&&e.cbi>=50?'<div class="lbox" style="border-color:#c0392b">Bei anhaltender Erschöpfung oder Niedergeschlagenheit: Hinweis auf Hausarzt/Hausärztin oder Fachperson.</div>':''}`}
 if(r.src==='pap')o+=`<h3>Beleg</h3><div class="thumbs" data-thumbs>${(r.img||[]).map(id=>`<button type="button" data-img="${id}" aria-label="Foto ansehen">…</button>`).join('')||'<span class="lsub">Kein Foto angehängt.</span>'}</div>`;
 o+=`<div class="lrow"><button type="button" class="lb" data-edit="${kind}:${r.id}">Bearbeiten</button><button type="button" class="lb s" data-go="kunde">Zurück</button>${kind==='ls'?'<button type="button" class="lb s" data-go="ber">Bericht drucken</button>':''}</div>`;
 return o}

function vBer(){const P=P0();if(!P)return '<p>Zuerst eine Person wählen.</p>';const L=P.ls.slice().sort((a,b)=>a.d.localeCompare(b.d)),r=L[L.length-1];
 if(!r)return `<p>Für ${E(P.n)} gibt es noch keinen Lebensstil-Fragebogen.</p><button type="button" class="lb" data-new="ls" data-src="app">Jetzt erfassen</button>`;
 return berHTML(P,r,L)+`<div class="lrow"><button type="button" class="lb" data-print="ber">Drucken / PDF</button><button type="button" class="lb s" data-go="kunde">Zurück</button></div>`}
function berHTML(P,r,L){const R=lsEval(r.A),V=vertief(R,r.A),A=r.A;
 const hist=L.length>1?`<h3>Verlauf</h3><div class="tw"><table><thead><tr><th>Bereich</th>${L.slice(-5).map(x=>`<th>${dch(x.d)}</th>`).join('')}</tr></thead><tbody>${R.map((x,i)=>`<tr><td>${E(x.l)}</td>${L.slice(-5).map(y=>`<td><span class="amp ${lsEval(y.A)[i].a||'n'}"></span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
 const ex=[['ep','Ernährung'],['sp','Schlaf'],['st','Stress']].map(([k,l])=>{const x=P[k].slice().sort((a,b)=>b.d.localeCompare(a.d))[0];if(!x)return '';
  if(k==='ep'){const e=epEval(x);return e?`<li><b>Ernährungsprotokoll ${dch(x.d)}:</b> ${e.rows.filter(y=>y.a==='g').length} von ${e.rows.filter(y=>y.a).length} Gruppen im Richtwert${e.prio.length?'; Schritte: '+e.prio.map(y=>E(y.g.s)).join(', '):''}</li>`:''}
  if(k==='sp'){const e=spEval(x);return e?`<li><b>Schlafprotokoll ${dch(x.d)}:</b> <span class="amp ${e.a}"></span>${f(e.m,1)} h im Mittel über ${e.n} Nächte, Qualität ${f(e.q,1)}/10</li>`:''}
  const e=stEval(x,null);return `<li><b>Stressprotokoll ${dch(x.d)}:</b> ${ok(e.cbi)?`<span class="amp ${e.a}"></span>CBI ${f(e.cbi)}/100`:''}${e.top?' · stärkster Bereich: '+E(e.top[0]):''}</li>`}).join('');
 return `<div class="ber"><div class="lbox"><b style="font-size:18px">Lebensstil-Profil</b><br>${E(P.n)} · Kunden-Nr. ${P.nr} · ${dch(r.d)}${ok(num(A.jg))?' · '+(new Date().getFullYear()-num(A.jg))+' Jahre':''}</div>
<div class="tw"><table class="rt"><thead><tr><th>Bereich</th><th>Ergebnis</th><th>Richtwert</th><th>Ampel</th><th>Nächster Schritt</th></tr></thead><tbody>${R.map(x=>`<tr><td><b>${E(x.l)}</b></td><td>${E(x.v)}</td><td class="lsub">${E(x.rw)}</td><td style="white-space:nowrap">${ampTd(x.a)}</td><td>${E(x.n)}</td></tr>`).join('')}</tbody></table></div>
<h3>Ziele</h3><ul>${[['z1','Kurzfristig'],['z2','Mittelfristig'],['z3','Langfristig']].map(([k,l])=>`<li><b>${l}${A[k+'d']?' · bis '+dch(A[k+'d']):''}:</b> ${E(A[k]||'–')}</li>`).join('')}</ul>
<h3>Empfohlene Vertiefung</h3>${V.length?'<ul>'+V.map(v=>`<li><b>${E(v[0])}</b> – ${E(v[1])}</li>`).join('')+'</ul>':'<p>Keine.</p>'}
${ex?'<h3>Vertiefte Protokolle</h3><ul>'+ex+'</ul>':''}${hist}
<p class="lsub">Oxivo gibt Empfehlungen für gesunde Erwachsene, keine medizinische Diagnose. Grundlagen: ESC 2024 (Blutdruck), WHO 2000/2008 (BMI, Taille), WHO 2020 (Bewegung), BLV/SGE (Lebensmittelpyramide), Watson et al. 2015 (Schlaf), EKSN 2026 und BAG (Alkohol). «Praxisregel» = Einteilung von Oxivo.</p></div>`}

/* ---------- Papier-Vorlagen (gleiche Listen wie die Eingabe) ---------- */
const PCSS=`@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:"DM Sans",system-ui,sans-serif;color:#141414;font-size:10pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:13mm 15mm 14mm;position:relative;page-break-after:always;overflow:hidden}.page:last-child{page-break-after:auto}
.reg{position:absolute;width:5mm;height:5mm;background:#141414}.tl{top:6mm;left:6mm}.tr{top:6mm;right:6mm}.bl{bottom:6mm;left:6mm}.br{bottom:6mm;right:6mm}
.hd{display:flex;gap:4mm;align-items:flex-start;border-bottom:2px solid #141414;padding-bottom:3mm;margin-bottom:3mm}.hd .t{flex:1}.kick{font-size:7.5pt;letter-spacing:.12em;color:#6b6b67;font-weight:700}
.hd h1{margin:1mm 0 0;font-size:17pt}.qrw{text-align:center;font-size:6.5pt;color:#555;font-weight:700}.qrw svg{width:19mm;height:19mm;display:block}
.who{display:flex;gap:4mm;align-items:flex-end;margin:0 0 2mm}.lab{font-size:7pt;color:#666;margin-bottom:1mm;display:block}.line{border-bottom:1px solid #141414;height:7mm;font-size:11pt;padding:1mm 1mm 0}
.dg{display:inline-flex}.dg i{width:5.2mm;height:7mm;border:1px solid #141414;margin-right:-1px;display:inline-block;font-style:normal;text-align:center;line-height:7mm;font-size:11pt}.dg i.sep{border:0;width:3mm;font-weight:700}
h2{font-size:9.5pt;letter-spacing:.06em;text-transform:uppercase;margin:2.6mm 0 1.2mm;padding:1.2mm 2mm;background:#141414;color:#fff;border-radius:1.5mm}
.r{display:flex;align-items:center;gap:3mm;padding:1.1mm 0;border-bottom:1px solid #e2e0db;font-size:9.2pt}.r>span:first-child{flex:1}
.yn{display:inline-flex;gap:3mm;font-size:8.5pt}.yn b{display:inline-flex;align-items:center;gap:1.2mm;font-weight:400}.bx{width:4.2mm;height:4.2mm;border:1.2px solid #141414;display:inline-block}
.sc{display:inline-flex;gap:1.4mm}.sc b{width:5.4mm;height:5.4mm;border:1.1px solid #141414;border-radius:50%;font-size:6.5pt;display:inline-flex;align-items:center;justify-content:center;font-weight:400;color:#444}
.grid{display:grid;gap:2.2mm 5mm;margin:1.5mm 0;grid-template-columns:repeat(4,1fr)}
table{width:100%;border-collapse:collapse;font-size:8.6pt}th{font-size:7pt;text-transform:uppercase;letter-spacing:.04em;color:#555;text-align:left;padding:1.2mm;border-bottom:1.5px solid #141414}td{border-bottom:1px solid #bbb;border-right:1px solid #e2e0db;padding:1mm 1.5mm;vertical-align:top}td:last-child{border-right:0}
.ft{position:absolute;left:15mm;right:15mm;bottom:9mm;display:flex;justify-content:space-between;gap:6mm;font-size:7pt;color:#666;border-top:1px solid #ccc;padding-top:1.5mm}.tip{font-size:7.8pt;color:#555;margin:1mm 0}
.sig{display:grid;grid-template-columns:2fr 1fr;gap:6mm;margin-top:2mm}
.ber table{font-size:9pt}.ber td,.ber th{padding:1.6mm}.amp{display:inline-block;width:3.4mm;height:3.4mm;border-radius:50%;vertical-align:-.5mm;margin-right:1.5mm;border:1px solid rgba(0,0,0,.3)}.amp.g{background:#2f855a}.amp.y{background:#d69e2e}.amp.r{background:#c0392b}.lsub{font-size:7.5pt;color:#555}.lbox{border:1px solid #ccc;border-radius:2mm;padding:3mm;margin-bottom:3mm}h3{font-size:11pt;margin:4mm 0 1.5mm}`;
const LOGO='<svg width="22" height="22" viewBox="0 0 512 512" style="vertical-align:-3px;margin-right:6px"><rect x="7" y="7" width="498" height="498" rx="100" fill="#fff" stroke="#141414" stroke-width="14"/><circle cx="256" cy="256" r="159" fill="#141414"/><polyline points="97,266 184,266 215,210 251,333 292,159 323,266 415,266" fill="none" stroke="#fff" stroke-width="33" stroke-linejoin="round" stroke-linecap="round"/></svg>';
function qr(t){try{const q=window.qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:3,margin:1,scalable:true})}catch(e){return ''}}
function dgH(n,sep,val){val=String(val==null?'':val);let o='',j=0;for(let k=0;k<n;k++){if(sep&&sep[k])o+=`<i class="sep">${sep[k]}</i>`;o+=`<i>${E(val[j++]||'')}</i>`}return `<span class="dg">${o}</span>`}
const pyn=o=>`<span class="yn">${o.map(x=>`<b><i class="bx"></i>${E(x)}</b>`).join('')}</span>`;
const psc='<span class="sc">'+Array.from({length:11},(_,i)=>`<b>${i}</b>`).join('')+'</span>';
const prow=(q,c)=>`<div class="r"><span>${q}</span>${c}</div>`;
function ppage(code,pn,pt,kick,title,body,P,hint){const nr=P?String(P.nr):'';
 return `<div class="page"><i class="reg tl"></i><i class="reg tr"></i><i class="reg bl"></i><i class="reg br"></i><div class="hd"><div class="t"><div class="kick">${kick}</div><h1>${LOGO}${title}</h1></div><div class="qrw">${qr(`oxivo:${code}:v1:${pn}/${pt}${nr?':K'+nr:''}`)}${code} · v1 · S. ${pn}/${pt}</div></div>
<div class="who"><div style="flex:2"><span class="lab">Name</span><div class="line">${P?E(P.n):''}</div></div><div><span class="lab">Kunden-Nr.</span>${dgH(6,null,nr)}</div><div><span class="lab">Datum</span>${dgH(6,{2:'.',4:'.'})}</div></div>${body}
<div class="ft"><span>${hint||'Mit Kugelschreiber, Zahlen in die Kästchen, je ein Kreuz. Danach in Oxivo: Kunde › Papier abtippen, Foto anhängen.'}</span><span style="white-space:nowrap">oxivo · ${code} v1 · Seite ${pn}/${pt}</span></div></div>`}
function paperLS(){const pages=[[],[]];let pg=0,grid=[];const out=[];
 const push=h=>pages[pg].push(h),flush=()=>{if(grid.length){push(`<div class="grid">${grid.join('')}</div>`);grid=[]}};
 LS1.forEach(it=>{if(it.s){flush();if(it.pg)pg=1;push(`<h2>${E(it.s)}</h2>`);return}
  if(it.t==='num'){grid.push(`<div><span class="lab">${E(it.l)}</span>${dgH(it.dg,it.sep)}</div>`);return}flush();
  if(it.t==='yn')push(prow(E(it.l),pyn(['ja','nein'])));else if(it.t==='sc')push(prow(E(it.l),psc));else if(it.t==='sel')push(prow(E(it.l),pyn(it.o.map(x=>x[1]))));
  else if(it.t==='txt')push(`<div style="margin:1.5mm 0"><span class="lab">${E(it.l)}</span><div class="line"></div></div>`);
  else if(it.t==='goal')push(`<div class="grid" style="grid-template-columns:3fr 1fr;align-items:end"><div><span class="lab">${E(it.l)}</span><div class="line"></div></div><div><span class="lab">bis Datum</span>${dgH(6,{2:'.',4:'.'})}</div></div>`);
  else if(it.t==='cons')push(`<div class="sig"><div class="r" style="border:0"><span><i class="bx"></i> Ich bin einverstanden, dass diese Gesundheitsangaben in meinem Kundenprofil gespeichert werden.</span></div><div><span class="lab">Unterschrift</span><div class="line"></div></div></div>`)});
 flush();return pages.map(p=>p.join(''))}
function paperEP(n){const rows=MEALS.map(m=>`<tr><td style="width:27mm;height:19mm"><b>${m}</b></td><td style="width:15mm"></td><td></td><td style="width:30mm"></td></tr>`).join('');
 return prow(`Tag ${n}`,pyn(['Werktag','Wochenende']))+`<table><tr><th>Mahlzeit</th><th>Uhrzeit</th><th>Was genau (Lebensmittel, Zubereitung, Marke)</th><th>Menge (Portion oder g)</th></tr>${rows}</table><p class="tip">Direkt nach dem Essen eintragen. Auch kleine Dinge und alle Getränke aufschreiben.</p>`}
function paperSP(){const t=dgH(4,{2:':'});return `<p class="tip">Jeden Morgen eintragen. Zeiten als hh:mm. Letzte Spalte: K = Koffein nach 14 Uhr, A = Alkohol, T = Training am Abend.</p><table><tr><th>Nacht</th><th>Datum</th><th>Ins Bett</th><th>Eingeschlafen nach (min)</th><th>Nachts wach (×)</th><th>Aufgestanden</th><th>Qualität 0–10</th><th>K / A / T</th></tr>${Array.from({length:14},(_,i)=>`<tr><td style="height:12.2mm">${i+1}</td><td>${dgH(4,{2:'.'})}</td><td>${t}</td><td>${dgH(3)}</td><td>${dgH(2)}</td><td>${t}</td><td>${dgH(2)}</td><td>${pyn(['K','A','T'])}</td></tr>`).join('')}</table>`}
function paperST(){const s03=L=>L.map(x=>prow(E(x),pyn(['0','1','2','3']))).join('');
 return [`<p class="tip">0 = gar nicht, 1 = etwas, 2 = deutlich, 3 = stark. Gilt für die letzten 4 Wochen.</p><h2>A1 · Belastungen – was setzt mich unter Druck?</h2>${s03(A1)}<h2>A2 · Eigener Druck – wie setze ich mich selbst unter Druck?</h2>${s03(A2)}<h2>A3 · Reaktionen – woran merke ich Stress?</h2>${s03(A3)}`,
 `<h2>B · Burnout-Test (CBI, persönliches Burnout)</h2><p class="tip">Je ein Kreuz pro Zeile.</p>${CBI.map(q=>prow(E(q),pyn(CBIO.map(x=>x[0])))).join('')}<h2>C · Erholung: 7 Morgen, 5 Minuten liegend, gleiche Zeit (Pulsgurt)</h2><table><tr><th>Tag</th><th>Datum</th><th>Ruhepuls (/min)</th><th>HRV (ms)</th><th>Schlaf (h)</th><th>Erholt 0–10</th></tr>${Array.from({length:7},(_,i)=>`<tr><td style="height:11mm">${i+1}</td><td>${dgH(4,{2:'.'})}</td><td>${dgH(3)}</td><td>${dgH(3)}</td><td>${dgH(2,{1:','})}</td><td>${dgH(2)}</td></tr>`).join('')}</table><p class="tip">Auswertung macht Oxivo nach dem Abtippen: CBI-Wert (0–100), stärkster Ampel-Bereich, Ruhepuls und HRV gegenüber dem eigenen Mittel.</p>`]}
function paperHTML(sel,P){let H='';
 if(sel.ls){const p=paperLS();H+=ppage('LS1',1,2,'LEBENSSTIL · ZUM AUSFÜLLEN VON HAND','Lebensstil-Fragebogen',p[0],P)+ppage('LS1',2,2,'LEBENSSTIL · ZUM AUSFÜLLEN VON HAND','Lebensstil-Fragebogen',p[1],P)}
 if(sel.ep)for(let n=1;n<=3;n++)H+=ppage('EP1',n,3,'ERNÄHRUNGSPROTOKOLL · 3 TAGE (2 WERKTAGE, 1 WOCHENENDTAG)','Ernährungsprotokoll',paperEP(n),P);
 if(sel.sp)H+=ppage('SP1',1,1,'SCHLAFPROTOKOLL · 14 NÄCHTE','Schlafprotokoll',paperSP(),P);
 if(sel.st){const p=paperST();H+=ppage('ST1',1,2,'STRESSPROTOKOLL · TEIL A','Stressprotokoll',p[0],P)+ppage('ST1',2,2,'STRESSPROTOKOLL · TEIL B UND C','Stressprotokoll',p[1],P,'CBI nach Kristensen et al. 2005, eigene Übersetzung, nicht validiert. Danach in Oxivo: Kunde › Papier abtippen.')}
 return H}
function printDoc(body,title){let fr=$('#lsprint');if(fr)fr.remove();fr=document.createElement('iframe');fr.id='lsprint';fr.setAttribute('aria-hidden','true');fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(fr);
 const d=fr.contentDocument;d.open();d.write(`<!doctype html><html lang="de"><head><meta charset="utf-8"><title>${E(title)}</title><style>@font-face{font-family:"DM Sans";src:url(${location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'')}dmsans-latin.woff2) format("woff2")}${PCSS}</style></head><body>${body}</body></html>`);d.close();
 const go=()=>{try{fr.contentWindow.focus();fr.contentWindow.print()}catch(e){toast('Drucken nicht möglich')}};try{Promise.race([d.fonts.ready,new Promise(r=>setTimeout(r,1500))]).then(()=>setTimeout(go,150))}catch(e){setTimeout(go,400)}}
function vVorl(embed){const P=P0();return `${embed?'<h3>Papier-Vorlagen</h3>':''}<fieldset><legend>Papier-Vorlagen drucken</legend><p class="lsub" style="margin:0 0 8px">${P?`Mit Name und Kunden-Nr. von <b>${E(P.n)}</b> (${P.nr}) vorausgefüllt – der QR-Code enthält Protokoll, Seite und Kunden-Nr.`:'Leer, ohne Name (Person oben wählen für vorausgefüllte Blätter).'} Die Blätter haben dieselbe Reihenfolge wie die Eingabe in der App.</p>
<div class="chk" style="margin-bottom:10px">${Object.entries(PROT).map(([k,p])=>`<label><input type="checkbox" data-vs="${k}" checked>${E(p.n)} (${p.p} S.)</label>`).join('')}</div>
<div class="lrow"><button type="button" class="lb" data-print="vorl">Drucken / als PDF speichern</button></div></fieldset>`}

/* ---------- Ablauf ---------- */
function newRec(kind,src){const r={id:uid(),d:today(),src,img:[],A:{},isnew:1};const P=P0();
 if(kind==='ls'){const k=kunden().find(x=>x.id===ST.pid);if(k){if(k.sex)r.A.sex=k.sex;if(k.cm)r.A.cm=k.cm;if(k.kg)r.A.kg=k.kg;if(ok(num(k.age)))r.A.jg=String(new Date().getFullYear()-num(k.age))}
  const last=P&&P.ls.slice().sort((a,b)=>b.d.localeCompare(a.d))[0];if(last){['sex','jg','cm','z1','z1d','z2','z2d','z3','z3d','all','medt'].forEach(x=>{if(last.A[x]!=null&&r.A[x]==null)r.A[x]=last.A[x]})}}
 if(kind==='ep')r.days=[{},{},{}];if(kind==='sp')r.nights=Array.from({length:7},()=>({}));if(kind==='st')r.hr=[];return r}
function edit(kind,rec){ST.kind=kind;ST.ed=JSON.parse(JSON.stringify(rec));ST.tab='ed';render()}
function saveEd(){const D=load(),P=D.c[ST.pid];if(!P)return;const r=ST.ed;delete r.isnew;
 if(ST.kind==='ls'&&r.A.cons!=='j'&&r.src==='app'){toast('Bitte die Einwilligung bestätigen (Abschnitt 9).');return}
 const L=P[ST.kind],i=L.findIndex(x=>x.id===r.id);if(i>=0)L[i]=r;else L.push(r);P.u=today();if(!save(D))return;toast('Gespeichert (nur auf diesem Gerät)');ST.show=[ST.kind,r.id];ST.tab='show';render()}
function render(){const ov=$('#lsov');if(!ov)return;const b=$('.lbody',ov);let h='';
 if(ST.tab==='kunde')h=vKunde();else if(ST.tab==='ber')h=vBer();else if(ST.tab==='vorl')h=vVorl();
 else if(ST.tab==='ed')h=({ls:vLs,ep:vEp,sp:vSp,st:vSt})[ST.kind]();
 else if(ST.tab==='show'){const P=P0(),r=P&&P[ST.show[0]].find(x=>x.id===ST.show[1]);h=r?vShow(ST.show[0],r):vKunde()}
 b.innerHTML=h;$$('.ltabs button',ov).forEach(x=>x.setAttribute('aria-pressed',x.dataset.go===ST.tab||(x.dataset.go==='kunde'&&/^(ed|show)$/.test(ST.tab))));
 const P=P0();$('.lhd h2',ov).textContent='Lebensstil'+(P?' · '+P.n:'');ov.scrollTop=0;thumbs()}
async function thumbs(){for(const b of $$('#lsov [data-img]')){const v=await imgGet(b.dataset.img);if(!v){b.textContent='fehlt';continue}b.innerHTML=v.t==='pdf'?'<span>PDF</span>':`<img alt="" src="${v.d}">`}}
async function showImg(id){const v=await imgGet(id);if(!v)return;const o=document.createElement('div');o.id='lsimg';o.innerHTML=(v.t==='pdf'?`<iframe src="${v.d}" title="PDF"></iframe>`:`<img alt="Beleg" src="${v.d}">`)+'<button type="button" aria-label="Schliessen">×</button>';o.addEventListener('click',e=>{if(e.target===o||e.target.closest('button'))o.remove()});document.body.appendChild(o)}
function setByPath(t){const r=ST.ed;if(!r)return;
 if(t.dataset.k){r.A[t.dataset.k]=t.value;if(t.dataset.min!=null){const it=LS1.find(x=>x.k===t.dataset.k);t.classList.toggle('bad',!!(it&&bad(it,t.value)))}}
 else if(t.dataset.day!=null){r.days[+t.dataset.day][t.dataset.dk]=t.value}
 else if(t.dataset.nt!=null){r.nights[+t.dataset.nt][t.dataset.nk]=t.type==='checkbox'?t.checked:t.value}
 else if(t.dataset.hr!=null){r.hr[+t.dataset.hr][t.dataset.hk]=t.value}
 else if(t.matches('[data-rd]'))r.d=t.value||today()}
function open(){
 if(!$('#lscss')){const s=document.createElement('style');s.id='lscss';s.textContent=CSS;document.head.appendChild(s)}
 let ov=$('#lsov');if(!ov){ov=document.createElement('div');ov.id='lsov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Lebensstil');
  ov.innerHTML=`<div class="lw"><div class="lhd"><h2>Lebensstil</h2><span class="lpill">VORSCHAU · NUR ADMIN</span><button type="button" class="lx" aria-label="Schliessen" data-x>×</button></div>
<div class="ltabs"><button type="button" data-go="kunde">Kunde und Protokolle</button><button type="button" data-go="ber">Bericht</button><button type="button" data-go="vorl">Papier-Vorlagen</button><button type="button" data-ernrech>Ernährungsrechner</button></div><div class="lbody"></div></div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',async e=>{const t=e.target;
   if(t.closest('[data-x]')){close();return}
   if(t.closest('[data-ernrech]')){loadErn();return}
   const g=t.closest('[data-go]');if(g){ST.tab=g.dataset.go;render();return}
   const y=t.closest('[data-yn] button');if(y&&ST.ed){const k=y.parentNode.dataset.yn,v=y.dataset.v,on=y.getAttribute('aria-pressed')!=='true';
    if(/^dtyp\d+$/.test(k))ST.ed.days[+k.slice(4)].typ=on?v:'';else ST.ed.A[k]=on?v:'';$$('button',y.parentNode).forEach(x=>x.setAttribute('aria-pressed',on&&x===y));return}
   const sr=t.closest('[data-src] button');if(sr&&ST.ed){ST.ed.src=sr.dataset.v;render();return}
   const nw=t.closest('[data-new]');if(nw){if(!P0())return;edit(nw.dataset.new,newRec(nw.dataset.new,nw.dataset.src));return}
   const op=t.closest('[data-open]');if(op){ST.show=op.dataset.open.split(':');ST.tab='show';render();return}
   const ed=t.closest('[data-edit]');if(ed){const [k,id]=ed.dataset.edit.split(':'),r=P0()[k].find(x=>x.id===id);if(r)edit(k,r);return}
   if(t.closest('[data-esave]')){saveEd();return}
   if(t.closest('[data-ecancel]')){ST.ed=null;ST.tab='kunde';render();return}
   const dl=t.closest('[data-edel]');if(dl){if(!dl.dataset.sure){dl.dataset.sure=1;dl.textContent='Wirklich löschen?';return}const D=load(),P=D.c[ST.pid];P[ST.kind]=P[ST.kind].filter(x=>x.id!==ST.ed.id);(ST.ed.img||[]).forEach(imgDel);save(D);ST.ed=null;ST.tab='kunde';render();return}
   if(t.closest('[data-dayadd]')){ST.ed.days.push({});render();return}
   const dx=t.closest('[data-dayx]');if(dx){ST.ed.days.splice(+dx.dataset.dayx,1);render();return}
   if(t.closest('[data-ntadd]')){ST.ed.nights.push({});render();return}
   const nx=t.closest('[data-ntx]');if(nx){ST.ed.nights.splice(+nx.dataset.ntx,1);render();return}
   if(t.closest('[data-hradd]')){ST.ed.hr.push({});render();return}
   const im=t.closest('[data-img]');if(im){showImg(im.dataset.img);return}
   if(t.closest('[data-newp]')){const n=($('[data-newn]',ov).value||'').trim();if(!n){toast('Name eingeben');return}const D=load(),id='f:'+n.toLowerCase().replace(/\s+/g,'-')+'-'+uid().slice(-4);ensure(D,id,n);save(D);ST.pid=id;render();return}
   const pr=t.closest('[data-print]');if(pr){if(pr.dataset.print==='ber'){const P=P0(),L=P.ls.slice().sort((a,b)=>a.d.localeCompare(b.d));printDoc(`<div class="page" style="height:auto;min-height:297mm"><div class="hd"><div class="t"><div class="kick">LEBENSSTIL · ERGEBNISBERICHT</div><h1>${LOGO}Lebensstil-Profil</h1></div></div>${berHTML(P,L[L.length-1],L)}</div>`,'Lebensstil-Bericht '+P.n)}
    else{const sel={};$$('[data-vs]',ov).forEach(c=>sel[c.dataset.vs]=c.checked);if(!Object.values(sel).some(Boolean)){toast('Mindestens ein Protokoll wählen');return}printDoc(paperHTML(sel,P0()),'Oxivo Protokolle')}return}});
  ov.addEventListener('input',e=>setByPath(e.target));
  ov.addEventListener('change',async e=>{const t=e.target;setByPath(t);
   if(t.matches('[data-pick]')){const id=t.value;if(!id){ST.pid='';render();return}const D=load();if(!D.c[id]){const k=kunden().find(x=>x.id===id);ensure(D,id,k?k.n:id);save(D)}ST.pid=id;render();return}
   if(t.matches('[data-file]')&&ST.ed){for(const file of [...t.files]){try{const v=await shrink(file),id='i'+uid();await imgPut(id,v);ST.ed.img=(ST.ed.img||[]).concat([id])}catch(er){toast(String(er))}}render()}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#lsov')&&!$('#lsov').hidden){if($('#lsimg'))$('#lsimg').remove();else close()}})}
 ov.hidden=false;document.documentElement.classList.add('ernon');render()}
function close(){const ov=$('#lsov');if(ov)ov.hidden=true;document.documentElement.classList.remove('ernon')}
function loadErn(){const go=()=>{close();window.oxErn&&window.oxErn.open()};if(window.oxErn){go();return}const s=document.createElement('script');s.src='ern.js?v=2';s.onload=go;document.head.appendChild(s)}
window.oxLs={open,close,lsEval,epEval,spEval,stEval,paperHTML,LS1,PYR};
})();
