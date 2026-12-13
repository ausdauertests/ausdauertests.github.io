/* Oxivo Ernährung – Admin-Vorschau (Etappe 1). Wird nur für Admin geladen (Navigation → «Ernährung»).
   Fachliche Grundlagen siehe Konzept-Doc «Oxivo Ernährung – Konzept und Umsetzung».
   Zahlen nur aus zitierten Quellen: Mifflin et al. 1990 (REE), D-A-CH PAL-Tabelle, EFSA 2012 (Protein 0,83 g/kg),
   Jäger et al. 2017 (ISSN, 1,4–2,0 bzw. 2,3–3,1 g/kg), Morton et al. 2018 (1,6 g/kg), Helms et al. 2014 (0,5–1 %/Woche),
   BLV/SGE Lebensmittelpyramide (Erwachsene 18–65 J.), Morgan et al. 1999 (SCOFF), Mountjoy et al. 2023 (REDs), Kyle et al. 2004 (BIA). */
(function(){
if(window.oxErn)return;
const K='oxivo-ern-v1';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f=(x,d=0)=>Number.isFinite(x)?x.toFixed(d).replace('.',','):'–';
const num=v=>{const x=parseFloat(String(v||'').replace(',','.'));return Number.isFinite(x)?x:NaN};
const today=()=>new Date().toISOString().slice(0,10);
const load=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')}catch(e){return {}}};
const save=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};

/* ---------- Fachliche Tabellen ---------- */
const PAL=[ // D-A-CH Referenzwerte (Energiebedarf): TEE = Grundumsatz × PAL
 {v:1.2,l:'1,2 – ausschliesslich sitzend oder liegend',x:'z. B. gebrechliche, immobile Personen'},
 {v:1.45,l:'1,4–1,5 – fast nur sitzend, kaum anstrengende Freizeit',x:'z. B. Büro, Feinmechanik'},
 {v:1.65,l:'1,6–1,7 – sitzend, zeitweise gehend/stehend',x:'z. B. Labor, Studium, Fahrer/in, Fliessband'},
 {v:1.85,l:'1,8–1,9 – überwiegend gehend/stehend',x:'z. B. Verkauf, Service, Handwerk'},
 {v:2.2,l:'2,0–2,4 – körperlich anstrengende Arbeit',x:'z. B. Bau, Landwirtschaft, Forst, Leistungssport'}];
const ZIELE={ges:'Gesundheit / Alltag',ab:'Gewicht reduzieren',mu:'Muskelaufbau',la:'Leistung Ausdauer',lk:'Leistung Kraft'};
const PYR=[ // BLV/SGE: Empfehlung pro Tag (Erwachsene 18–65 J.)
 {k:'gf',l:'Gemüse und Früchte',u:'Portionen/Tag (à 120 g)',min:5,t:'5 Portionen, davon 3 Gemüse und 2 Früchte'},
 {k:'gk',l:'Getreide, Kartoffeln, Hülsenfrüchte als Beilage',u:'Portionen/Tag',min:3,t:'3 Portionen, mindestens die Hälfte Vollkorn'},
 {k:'mi',l:'Milch und Milchprodukte',u:'Portionen/Tag (2 dl Milch, 150–200 g Joghurt, 30 g Käse)',min:2,max:3,t:'2–3 Portionen'},
 {k:'pr',l:'Proteinlieferant (Hülsenfrüchte, Tofu, Eier, Fleisch, Fisch)',u:'Portionen/Tag',min:1,t:'1 Portion, abwechseln; Fleisch höchstens 2–3× pro Woche'},
 {k:'nu',l:'Nüsse, Samen',u:'Handvoll/Tag (15–30 g)',min:1,t:'1 kleine Handvoll'},
 {k:'su',l:'Süsses, süsse Getränke, salzige Snacks',u:'Portionen/Tag',max:1,t:'0–1 Portion'},
 {k:'dr',l:'Ungesüsste Getränke',u:'Liter/Tag',min:1,max:2,t:'1–2 Liter'}];
const SCOFF=['Erbrichst du, weil du dich unangenehm voll fühlst?','Machst du dir Sorgen, die Kontrolle darüber verloren zu haben, wie viel du isst?','Hast du in den letzten 3 Monaten mehr als 6 kg abgenommen?','Findest du dich zu dick, während andere sagen, du seist zu dünn?','Würdest du sagen, dass Essen dein Leben bestimmt?'];

/* ---------- Regel-Kern ---------- */
function calc(A){
 const R={warn:[],stop:[],steps:[],prio:[]};
 const sex=A.sex,age=num(A.age),cm=num(A.cm),kg=num(A.kg),ffm=num(A.ffm);
 const bmi=kg/((cm/100)**2);R.bmi=bmi;
 const sc=SCOFF.reduce((s,_,i)=>s+(A['sc'+i]==='j'?1:0),0);R.scoff=sc;
 if(Number.isFinite(age)&&age<18)R.stop.push('Unter 18 Jahren: Die Empfehlungen gelten für Erwachsene. Bitte Kinderarzt/-ärztin oder Ernährungsberatung beiziehen.');
 if(A.preg==='j')R.stop.push('Schwangerschaft/Stillzeit: keine Empfehlung zum Abnehmen. Ärztliche bzw. Hebammen-Begleitung.');
 if(A.dis==='j')R.stop.push('Krankheit mit Ernährungsvorgabe: zuerst ärztlich bzw. mit der Ernährungsberatung abklären.');
 if(sc>=2)R.stop.push(`SCOFF ${sc} von 5 mit «Ja»: Hinweis auf ein mögliches Essstörungs-Risiko (Morgan et al. 1999). Keine Empfehlung zum Abnehmen, freundlich eine ärztliche Abklärung empfehlen.`);
 if(A.amen==='j')R.stop.push('Ausgebliebene Periode bei Training: mögliches Warnzeichen für zu tiefe Energieverfügbarkeit (REDs, Mountjoy et al. 2023). Keine Empfehlung zum Abnehmen, ärztlich abklären.');
 if(Number.isFinite(bmi)&&bmi<18.5)R.stop.push(`BMI ${f(bmi,1)} (unter 18,5): keine Empfehlung zum Abnehmen.`);
 if(sc===1)R.warn.push('SCOFF 1 von 5 mit «Ja»: beim nächsten Check-in nachfragen.');
 if(A.med==='j')R.warn.push('Medikamente mit Einfluss auf Appetit oder Gewicht: Verlauf vorsichtig deuten.');
 if((A.all||'').trim())R.warn.push('Allergien/Unverträglichkeiten: '+(A.all||'').trim()+' – bei den Lebensmitteln berücksichtigen.');
 if(Number.isFinite(age)&&age>65)R.warn.push('Über 65 Jahre: Die Schweizer Empfehlungen für Erwachsene gelten für 18–65 Jahre.');
 R.lvl=R.stop.length?2:R.warn.length?1:0;
 // Energie
 if(sex&&Number.isFinite(age)&&Number.isFinite(cm)&&Number.isFinite(kg)){
  R.ree=10*kg+6.25*cm-5*age+(sex==='m'?5:-161);
  R.steps.push(`Ruheumsatz (Mifflin et al. 1990): 10 × ${f(kg,1)} + 6,25 × ${f(cm,0)} − 5 × ${f(age,0)} ${sex==='m'?'+ 5':'− 161'} = ${f(R.ree,0)} kcal/Tag`);
  if(Number.isFinite(ffm)&&A.biast==='j'){R.reeF=19.7*ffm+413;R.steps.push(`Mit BIA (fettfreie Masse ${f(ffm,1)} kg): 19,7 × ${f(ffm,1)} + 413 = ${f(R.reeF,0)} kcal/Tag (Mifflin et al. 1990)`)}
  const p=num(A.pal);if(Number.isFinite(p)){R.pal=p;R.tee=R.ree*p;R.steps.push(`Energiebedarf (Schätzung): ${f(R.ree,0)} × PAL ${f(p,2)} = ${f(R.tee,0)} kcal/Tag (D-A-CH)`)}
 }
 // Gewichtsziel
 if(A.ziel==='ab'&&Number.isFinite(kg)){R.rate=[kg*.005,kg*.01];R.steps.push(`Abnahme-Tempo 0,5–1 % pro Woche (Helms et al. 2014): ${f(R.rate[0],2)}–${f(R.rate[1],2)} kg/Woche`)}
 // Protein
 if(Number.isFinite(kg)){
  let lo,hi,src;
  if(A.ziel==='ges'){lo=hi=.83;src='EFSA 2012, Referenzwert Erwachsene'}
  else if(A.ziel==='ab'&&A.rt==='j'){lo=2.3;hi=3.1;src='Jäger et al. 2017, krafttrainiert im Energiedefizit'}
  else if(A.ziel==='ab'){lo=1.4;hi=2.0;src='Jäger et al. 2017, trainierende Personen'}
  else{lo=1.4;hi=2.0;src='Jäger et al. 2017, trainierende Personen'}
  R.prot={lo,hi,src,g:[lo*kg,hi*kg],meal:.25*kg};
  R.steps.push(lo===hi?`Protein: ${f(lo,2)} g/kg × ${f(kg,1)} kg = ${f(lo*kg,0)} g/Tag (${src})`:`Protein: ${f(lo,1)}–${f(hi,1)} g/kg × ${f(kg,1)} kg = ${f(lo*kg,0)}–${f(hi*kg,0)} g/Tag (${src})`);
  if(A.ziel!=='ges'){R.steps.push(`Pro Mahlzeit: 0,25 g/kg × ${f(kg,1)} = ${f(.25*kg,0)} g bzw. 20–40 g, alle 3–4 Stunden (Jäger et al. 2017)`)}
  if(A.ziel==='mu')R.steps.push('Im Mittel kein weiterer Zuwachs an fettfreier Masse über ca. 1,6 g/kg/Tag (Morton et al. 2018) – Startwert 1,6 g/kg.');
 }
 // Lebensmittelgruppen
 PYR.forEach(g=>{const v=num(A['p_'+g.k]);if(!Number.isFinite(v))return;let gap=0;
  if(g.min!=null&&v<g.min)gap=(g.min-v)/g.min;else if(g.max!=null&&v>g.max)gap=(v-g.max)/Math.max(g.max,1);
  if(gap>0)R.prio.push({g,v,gap})});
 R.prio.sort((a,b)=>b.gap-a.gap);R.prio=R.prio.slice(0,3);
 return R}

/* ---------- Check-in-Regeln (Praxisregeln, keine Normwerte) ---------- */
function checkEval(rec){
 const C=(rec.ci||[]).slice().sort((a,b)=>a.d.localeCompare(b.d));if(C.length<2)return null;
 const a=C.at(-2),b=C.at(-1),wk=(Date.parse(b.d)-Date.parse(a.d))/6048e5;if(!(wk>0))return null;
 const pct=(b.kg-a.kg)/a.kg*100/wk,z=rec.A.ziel,o={pct,wk,msg:''};
 if(b.ok!=null&&b.ok<=4)o.msg='Umsetzung tief: weniger Ziele, einfachere Schritte wählen.';
 else if(z==='ab'){if(pct<-1)o.msg='Abnahme schneller als 1 % pro Woche: Energiezufuhr erhöhen, Protein prüfen, nach Befinden fragen.';else if(pct<=-.5)o.msg='Im Zielbereich (0,5–1 % pro Woche): Plan halten, nächste Gewohnheit dazunehmen.';else o.msg='Unter dem Zielbereich: zuerst Umsetzung klären; erst wenn umgesetzt, Energie leicht anpassen.'}
 else if(z==='mu'){o.msg=pct>0?'Gewicht steigt: mit Kraftwerten und fettfreier Masse vergleichen.':'Gewicht stabil oder sinkend: Energie- und Proteinzufuhr prüfen.'}
 else o.msg=Math.abs(pct)<.5?'Gewicht stabil.':'Gewicht verändert sich: Ursache im Gespräch klären.';
 return o}

/* ---------- Oberfläche ---------- */
const CSS=`#ernov{position:fixed;inset:0;z-index:9000;background:var(--bg,#fff);color:var(--ink,#141414);overflow:auto;font:15px/1.45 inherit}
#ernov .ewrap{max-width:860px;margin:0 auto;padding:16px 16px 120px}
#ernov .ehd{display:flex;align-items:center;gap:10px;position:sticky;top:0;background:var(--bg,#fff);padding:10px 0;z-index:2;border-bottom:1px solid var(--line,#ddd)}
#ernov .ehd h2{margin:0;font-size:20px;flex:1}#ernov .ex{min-width:44px;min-height:44px;border:0;background:none;font-size:26px;color:inherit;cursor:pointer}
#ernov .epill{font-size:11px;font-weight:700;letter-spacing:.04em;padding:3px 8px;border-radius:99px;border:1px solid currentColor;opacity:.7}
#ernov .etabs{display:flex;gap:6px;margin:12px 0;flex-wrap:wrap}#ernov .etabs button{min-height:40px;padding:0 14px;border-radius:99px;border:1px solid var(--line,#ccc);background:none;color:inherit;font-weight:600;cursor:pointer}
#ernov .etabs button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff);border-color:var(--ink,#141414)}
#ernov fieldset{border:1px solid var(--line,#ddd);border-radius:14px;padding:12px 14px;margin:0 0 14px}#ernov legend{font-weight:700;padding:0 6px}
#ernov .eg{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
#ernov label{display:flex;flex-direction:column;gap:4px;font-size:13px}#ernov label.erow{flex-direction:row;align-items:center;gap:8px;font-size:14px}
#ernov input,#ernov select,#ernov textarea{font:inherit;padding:9px 10px;border:1px solid var(--line,#ccc);border-radius:10px;background:var(--bg,#fff);color:inherit;min-height:42px}
#ernov .eyn{display:flex;gap:6px}#ernov .eyn button{min-width:56px;min-height:38px;border-radius:10px;border:1px solid var(--line,#ccc);background:none;color:inherit;cursor:pointer}
#ernov .eyn button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff)}
#ernov .eq{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:6px 0;border-bottom:1px dashed var(--line,#e3e3e3)}#ernov .eq span{flex:1}
#ernov .ebtn{min-height:46px;padding:0 18px;border-radius:12px;border:0;background:var(--ink,#141414);color:var(--bg,#fff);font-weight:700;cursor:pointer}
#ernov .ebtn.sec{background:none;color:inherit;border:1px solid var(--line,#ccc)}
#ernov .ebox{border-radius:14px;padding:12px 14px;margin:0 0 12px;border:1px solid var(--line,#ddd)}
#ernov .ebox.r{border-color:#c0392b;background:color-mix(in srgb,#c0392b 8%,transparent)}#ernov .ebox.y{border-color:#b7791f;background:color-mix(in srgb,#d69e2e 10%,transparent)}#ernov .ebox.g{border-color:#2f855a;background:color-mix(in srgb,#2f855a 8%,transparent)}
#ernov .ebig{font-size:26px;font-weight:800;margin:4px 0}#ernov .esub{font-size:12.5px;opacity:.75}
#ernov table{width:100%;border-collapse:collapse;font-size:14px}#ernov td,#ernov th{text-align:left;padding:7px 6px;border-bottom:1px solid var(--line,#e5e5e5);vertical-align:top}
#ernov .ekpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin:0 0 12px}
#ernov ol.erw{padding-left:20px;font-size:13.5px}#ernov .esrc{font-size:12px;opacity:.75}
#ernov .ebar{height:10px;border-radius:6px;background:var(--line,#e5e5e5);position:relative;overflow:hidden}#ernov .ebar i{position:absolute;inset:0 auto 0 0;background:var(--ink,#141414)}
@media(max-width:560px){#ernov .ehd h2{font-size:17px}}`;

let ST={pid:'',A:{},tab:'frage'};
function people(){try{return (window.kdAll?window.kdAll():[]).map(c=>({id:c.id||c.n,n:c.n,sex:c.sex,cm:c.cm,kg:c.kg,age:window.kdAge?window.kdAge(c):c.age}))}catch(e){return []}}
function rec(){const D=load();return D[ST.pid]||null}
function yn(k,v){return `<span class="eyn" data-yn="${k}"><button type="button" data-v="j" aria-pressed="${v==='j'}">Ja</button><button type="button" data-v="n" aria-pressed="${v==='n'}">Nein</button></span>`}
function inp(k,l,ph,t='text',x=''){return `<label>${E(l)}<input data-k="${k}" type="${t}" inputmode="${t==='text'?'text':'decimal'}" value="${E(ST.A[k]??'')}" placeholder="${E(ph||'')}" ${x}></label>`}

function vFrage(){const A=ST.A,P=people();
 return `<fieldset><legend>Person</legend><div class="eg"><label>Aus der Kundenkartei<select data-pick><option value="">– frei erfassen –</option>${P.map(p=>`<option value="${E(p.id)}"${p.id===ST.pid?' selected':''}>${E(p.n)}</option>`).join('')}</select></label>${inp('name','Name / Kürzel','z. B. M. Muster')}</div></fieldset>
<fieldset><legend>1 · Risiko-Check</legend>
<div class="eq"><span>Schwanger oder stillend?</span>${yn('preg',A.preg)}</div>
<div class="eq"><span>Krankheit mit Ernährungsvorgabe (z. B. Diabetes, Niere, Darm)?</span>${yn('dis',A.dis)}</div>
<div class="eq"><span>Medikamente, die Appetit oder Gewicht beeinflussen?</span>${yn('med',A.med)}</div>
<div class="eq"><span>Nur Frauen mit Training: Periode in den letzten 3 Monaten ausgeblieben (ohne Schwangerschaft/hormonelle Verhütung)?</span>${yn('amen',A.amen)}</div>
<div class="eg">${inp('all','Allergien / Unverträglichkeiten','z. B. Laktose, Nüsse')}</div>
<p class="esub" style="margin:12px 0 4px"><b>SCOFF</b> – sinngemäss nach Morgan et al. 1999 (keine validierte deutsche Fassung)</p>
${SCOFF.map((q,i)=>`<div class="eq"><span>${E(q)}</span>${yn('sc'+i,A['sc'+i])}</div>`).join('')}</fieldset>
<fieldset><legend>2 · Ziel</legend><div class="eg"><label>Ziel<select data-k="ziel">${Object.entries(ZIELE).map(([k,v])=>`<option value="${k}"${A.ziel===k?' selected':''}>${v}</option>`).join('')}</select></label></div>
<div class="eq"><span>Regelmässiges Krafttraining (mindestens einige Monate)?</span>${yn('rt',A.rt)}</div></fieldset>
<fieldset><legend>3 · Körper</legend><div class="eg"><label>Geschlecht<select data-k="sex"><option value="">–</option><option value="w"${A.sex==='w'?' selected':''}>Frau</option><option value="m"${A.sex==='m'?' selected':''}>Mann</option></select></label>${inp('age','Alter (Jahre)','','number')}${inp('cm','Grösse (cm)','','number')}${inp('kg','Gewicht (kg)','','number')}${inp('waist','Taille (cm, optional)','','number')}</div>
<p class="esub" style="margin:12px 0 6px"><b>BIA (optional)</b> – Werte vom Ausdruck abtippen. Automatisches Auslesen per Upload folgt.</p>
<div class="eg">${inp('ffm','Fettfreie Masse (kg)','','number')}${inp('fat','Körperfett (%)','','number')}${inp('smm','Skelettmuskelmasse (kg)','','number')}${inp('biadev','Gerät','z. B. InBody 570')}</div>
<div class="eq"><span>Standardisiert gemessen (gleiche Tageszeit, nüchtern, kein Training davor)?</span>${yn('biast',A.biast)}</div></fieldset>
<fieldset><legend>4 · Alltag und Training</legend><label>Aktivität im Alltag (PAL, D-A-CH)<select data-k="pal"><option value="">–</option>${PAL.map(p=>`<option value="${p.v}"${String(A.pal)===String(p.v)?' selected':''}>${p.l}</option>`).join('')}</select></label>
<p class="esub">${PAL.map(p=>E(p.l.split(' – ')[0]+': '+p.x)).join(' · ')}. Sport in der Freizeit hebt den PAL – bei Unsicherheit die höhere Stufe wählen und über die Check-ins anpassen.</p>
<div class="eg">${inp('tdays','Trainingstage pro Woche','','number')}</div></fieldset>
<fieldset><legend>5 · Essmuster (übliche Menge)</legend>${PYR.map(g=>`<div class="eq"><span>${E(g.l)}<br><small class="esub">${E(g.u)} · Empfehlung: ${E(g.t)}</small></span><input data-k="p_${g.k}" type="number" inputmode="decimal" step="0.5" min="0" style="width:90px" value="${E(A['p_'+g.k]??'')}"></div>`).join('')}
<div class="eg" style="margin-top:8px"><label>Ernährungsform<select data-k="form">${['gemischt','vegetarisch','vegan','andere'].map(x=>`<option${A.form===x?' selected':''}>${x}</option>`).join('')}</select></label>${inp('alk','Alkohol (Tage pro Woche)','','number')}</div></fieldset>
<fieldset><legend>6 · Gewohnheiten und Hürden</legend><div class="eg">${inp('cook','Zeit zum Kochen pro Tag (min)','','number')}${inp('out','Mahlzeiten ausser Haus pro Woche','','number')}${inp('sleep','Schlaf (Stunden)','','number')}${inp('motiv','Motivation (1–10)','','number')}</div>
<label style="margin-top:8px">Notizen<textarea data-k="note" rows="2">${E(A.note||'')}</textarea></label></fieldset>
<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="ebtn" data-go="erg">Auswerten</button><button type="button" class="ebtn sec" data-save>Speichern</button></div>`}

function vErg(){const A=ST.A,R=calc(A);
 const lv=['g','y','r'][R.lvl],lt=['Empfehlung möglich','Empfehlung mit Vorsicht','Keine Empfehlung zum Abnehmen – Fachperson'][R.lvl];
 let o=`<div class="ebox ${lv}"><b>Risiko-Check: ${lt}</b>${R.stop.concat(R.warn).length?'<ul>'+R.stop.concat(R.warn).map(x=>`<li>${E(x)}</li>`).join('')+'</ul>':'<p style="margin:4px 0 0">Keine Warnzeichen angegeben.</p>'}</div>`;
 if(R.lvl<2){o+=`<div class="ekpi">${R.tee?`<div class="ebox"><div class="esub">Energiebedarf (Schätzung)</div><div class="ebig">${f(R.tee,0)} kcal/Tag</div><div class="esub">Ruheumsatz ${f(R.ree,0)} × PAL ${f(R.pal,2)}${R.reeF?` · mit BIA: Ruheumsatz ${f(R.reeF,0)}`:''}</div></div>`:''}
  ${R.prot?`<div class="ebox"><div class="esub">Protein pro Tag</div><div class="ebig">${R.prot.lo===R.prot.hi?f(R.prot.g[0],0):f(R.prot.g[0],0)+'–'+f(R.prot.g[1],0)} g</div><div class="esub">${R.prot.lo===R.prot.hi?f(R.prot.lo,2):f(R.prot.lo,1)+'–'+f(R.prot.hi,1)} g/kg · ${E(R.prot.src)}</div></div>`:''}
  ${R.rate?`<div class="ebox"><div class="esub">Ziel-Tempo Abnahme</div><div class="ebig">${f(R.rate[0],1)}–${f(R.rate[1],1)} kg/Woche</div><div class="esub">0,5–1 % pro Woche (Helms et al. 2014). Energiezufuhr über die Check-ins steuern.</div></div>`:''}</div>`}
 else o+=`<div class="ebox"><b>Allgemeine Empfehlung</b><p style="margin:4px 0 0">Ausgewogen essen nach der Schweizer Lebensmittelpyramide. Keine Kalorien- oder Abnahmeziele. Abklärung bei einer Fachperson empfehlen.</p></div>`;
 o+=`<h3>Die nächsten Schritte (höchstens 3)</h3>`;
 if(R.prio.length)o+=`<ol>${R.prio.map(p=>`<li><b>${E(p.g.l)}:</b> heute ${f(p.v,1)} ${E(p.g.u.split(' (')[0])}, Empfehlung ${E(p.g.t)}.</li>`).join('')}</ol>`;
 else o+=`<p>Im Essmuster sind keine Lücken zur Lebensmittelpyramide angegeben${PYR.some(g=>Number.isFinite(num(A['p_'+g.k])))?'':' (Modul 5 noch leer)'}.</p>`;
 if(R.prot&&R.lvl<2&&A.ziel!=='ges')o+=`<p>Protein über den Tag verteilen: ${f(Math.max(20,Math.min(40,R.prot.meal)),0)} g pro Mahlzeit, alle 3–4 Stunden.</p>`;
 o+=`<p class="esub">Persönlich formulierte Empfehlung mit Claude (Zahlen fest vorgegeben) folgt in Etappe 2.</p>`;
 o+=`<h3>Rechenweg</h3><ol class="erw">${R.steps.map(s=>`<li>${E(s)}</li>`).join('')||'<li>Angaben in Modul 3 fehlen.</li>'}</ol>`;
 o+=`<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="ebtn" data-save>Speichern</button><button type="button" class="ebtn sec" data-go="verl">Verlauf und Check-in</button></div>`;
 return o}

function chart(C){if(C.length<2)return '';const W=600,H=160,xs=C.map(c=>Date.parse(c.d)),ys=C.map(c=>c.kg),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys)-1,y1=Math.max(...ys)+1;
 const X=x=>30+(x-x0)/((x1-x0)||1)*(W-50),Y=y=>H-24-(y-y0)/((y1-y0)||1)*(H-44);
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Gewichtsverlauf"><path d="M${C.map(c=>X(Date.parse(c.d))+' '+Y(c.kg)).join(' L')}" fill="none" stroke="currentColor" stroke-width="2.5"/>${C.map(c=>`<circle cx="${X(Date.parse(c.d))}" cy="${Y(c.kg)}" r="4.5" fill="currentColor"/><text x="${X(Date.parse(c.d))}" y="${Y(c.kg)-10}" text-anchor="middle" font-size="12" fill="currentColor">${f(c.kg,1)}</text>`).join('')}<text x="30" y="${H-6}" font-size="11" fill="currentColor" opacity=".7">${E(C[0].d)}</text><text x="${W-20}" y="${H-6}" text-anchor="end" font-size="11" fill="currentColor" opacity=".7">${E(C.at(-1).d)}</text></svg>`}
function vVerl(){const r=rec();
 if(!r)return `<p>Zuerst den Fragebogen ausfüllen und speichern.</p><button type="button" class="ebtn" data-go="frage">Zum Fragebogen</button>`;
 const C=(r.ci||[]).slice().sort((a,b)=>a.d.localeCompare(b.d)),ev=checkEval(r);
 return `<div class="ebox"><b>${E(r.A.name||r.n||'Person')}</b> · Ziel: ${E(ZIELE[r.A.ziel]||'')} · Ausgangswert ${f(num(r.A.kg),1)} kg am ${E(r.d)}</div>
<fieldset><legend>Check-in (alle 2–4 Wochen)</legend><div class="eg"><label>Datum<input type="date" data-ci="d" value="${today()}"></label><label>Gewicht (kg)<input data-ci="kg" type="number" inputmode="decimal"></label><label>Taille (cm)<input data-ci="waist" type="number" inputmode="decimal"></label><label>Umsetzung (1–10)<input data-ci="ok" type="number" min="1" max="10"></label><label>Befinden (1–10)<input data-ci="bf" type="number" min="1" max="10"></label><label>Fettfreie Masse BIA (kg)<input data-ci="ffm" type="number" inputmode="decimal"></label></div>
<div class="eq"><span>Neue Warnzeichen (z. B. SCOFF, Periode ausgeblieben, Krankheit)?</span>${yn('ciw','')}</div>
<button type="button" class="ebtn" data-ciadd style="margin-top:10px">Check-in speichern</button></fieldset>
${ev?`<div class="ebox ${r.ciw?'r':''}"><b>Auswertung letzter Check-in</b><p style="margin:4px 0 0">${f(ev.pct,2)} % Gewicht pro Woche über ${f(ev.wk,1)} Wochen. ${E(r.ciw?'Neue Warnzeichen: Defizit stoppen, Hinweis auf Fachperson.':ev.msg)}</p><p class="esub">${r.A.ziel==='ab'?'Praxisregel nach Zielbereich 0,5–1 % pro Woche (Helms et al. 2014), keine Normwerte.':'Praxisregel, keine Normwerte.'}</p></div>`:''}
${chart(C)}
<table><thead><tr><th>Datum</th><th>Gewicht</th><th>Taille</th><th>Umsetzung</th><th>Befinden</th><th>FFM</th><th></th></tr></thead><tbody>${C.map((c,i)=>`<tr><td>${E(c.d)}</td><td>${f(c.kg,1)}</td><td>${f(c.waist,0)}</td><td>${f(c.ok,0)}</td><td>${f(c.bf,0)}</td><td>${f(c.ffm,1)}</td><td><button type="button" class="ebtn sec" style="min-height:34px;padding:0 10px" data-cidel="${E(c.d)}">×</button></td></tr>`).join('')}</tbody></table>
<p class="esub">Retest BIA alle 8–12 Wochen, standardisiert (gleiches Gerät, gleiche Tageszeit, nüchtern). Verlauf bei BMI 16–34 und normalem Wasserhaushalt (Kyle et al. 2004).</p>`}

function vQuel(){return `<h3>Grundlagen</h3><ul>
<li>Mifflin MD et al. (1990). Am J Clin Nutr 51:241–247. doi:10.1093/ajcn/51.2.241</li>
<li>D-A-CH Referenzwerte: PAL-Tabelle für den Energiebedarf (Gesamtumsatz = Grundumsatz × PAL)</li>
<li>EFSA (2012). Dietary Reference Values for protein. EFSA Journal 10(2):2557. doi:10.2903/j.efsa.2012.2557</li>
<li>Jäger R et al. (2017). ISSN Position Stand: protein and exercise. J Int Soc Sports Nutr 14:20. doi:10.1186/s12970-017-0177-8</li>
<li>Morton RW et al. (2018). Br J Sports Med 52:376–384. doi:10.1136/bjsports-2017-097608</li>
<li>Helms ER et al. (2014). J Int Soc Sports Nutr 11:20. doi:10.1186/1550-2783-11-20</li>
<li>BLV/SGE: Schweizer Ernährungsempfehlungen für Erwachsene (Lebensmittelpyramide)</li>
<li>Morgan JF et al. (1999). The SCOFF questionnaire. BMJ 319:1467. doi:10.1136/bmj.319.7223.1467</li>
<li>Mountjoy M et al. (2023). IOC consensus statement REDs. Br J Sports Med 57:1073–1097. doi:10.1136/bjsports-2023-106994</li>
<li>Kyle UG et al. (2004). BIA part II (ESPEN). Clin Nutr 23:1430–1453. doi:10.1016/j.clnu.2004.09.012</li></ul>
<p class="esub">Oxivo gibt Ernährungsempfehlungen für gesunde Erwachsene im Training, keine Ernährungstherapie. Vorschau nur für Admin, Daten nur auf diesem Gerät.</p>`}

function render(){const ov=$('#ernov');if(!ov)return;const b=$('.ebody',ov);
 b.innerHTML=ST.tab==='frage'?vFrage():ST.tab==='erg'?vErg():ST.tab==='verl'?vVerl():vQuel();
 $$('.etabs button',ov).forEach(x=>x.setAttribute('aria-pressed',x.dataset.go===ST.tab));ov.scrollTop=0}
function persist(){const D=load(),id=ST.pid||('frei-'+(ST.A.name||'person').toLowerCase().replace(/\s+/g,'-'));ST.pid=id;const r=D[id]||{ci:[]};r.A=Object.assign({},ST.A);r.n=ST.A.name||r.n;r.d=r.d||today();r.u=today();r.R=calc(ST.A);
 if(!r.ci.length&&Number.isFinite(num(ST.A.kg)))r.ci.push({d:r.d,kg:num(ST.A.kg),waist:num(ST.A.waist),ffm:num(ST.A.ffm)});D[id]=r;save(D);toast('Gespeichert (nur auf diesem Gerät)')}
function toast(t){try{window.oxToast?window.oxToast(t):alert(t)}catch(e){}}

function open(){
 if(!document.getElementById('erncss')){const s=document.createElement('style');s.id='erncss';s.textContent=CSS;document.head.appendChild(s)}
 let ov=$('#ernov');if(!ov){ov=document.createElement('div');ov.id='ernov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Ernährung');
  ov.innerHTML=`<div class="ewrap"><div class="ehd"><h2>Ernährung</h2><span class="epill">VORSCHAU · NUR ADMIN</span><button type="button" class="ex" aria-label="Schliessen" data-x>×</button></div>
<div class="etabs" role="tablist"><button type="button" data-go="frage">1 · Fragebogen</button><button type="button" data-go="erg">2 · Auswertung</button><button type="button" data-go="verl">3 · Verlauf</button><button type="button" data-go="quel">Grundlagen</button></div><div class="ebody"></div></div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{const t=e.target;
   if(t.closest('[data-x]')){close();return}
   const g=t.closest('[data-go]');if(g){ST.tab=g.dataset.go;render();return}
   const y=t.closest('[data-yn] button');if(y){const k=y.parentNode.dataset.yn,v=y.dataset.v;if(k==='ciw'){ST.ciw=v}else ST.A[k]=v;$$('button',y.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===y));return}
   if(t.closest('[data-save]')){persist();return}
   if(t.closest('[data-ciadd]')){const D=load(),r=D[ST.pid];if(!r)return;const c={};$$('[data-ci]',ov).forEach(i=>{c[i.dataset.ci]=i.dataset.ci==='d'?i.value:num(i.value)});if(!c.d||!Number.isFinite(c.kg)){toast('Datum und Gewicht eintragen');return}r.ci=(r.ci||[]).filter(x=>x.d!==c.d).concat([c]);r.ciw=ST.ciw==='j';D[ST.pid]=r;save(D);ST.ciw='';render();return}
   const dl=t.closest('[data-cidel]');if(dl){const D=load(),r=D[ST.pid];if(!r)return;if(!dl.dataset.sure){dl.dataset.sure=1;dl.textContent='Wirklich?';return}r.ci=(r.ci||[]).filter(x=>x.d!==dl.dataset.cidel);save(D);render();return}});
  ov.addEventListener('input',e=>{const k=e.target.dataset.k;if(k)ST.A[k]=e.target.value});
  ov.addEventListener('change',e=>{const k=e.target.dataset.k;if(k)ST.A[k]=e.target.value;
   if(e.target.matches('[data-pick]')){const id=e.target.value;ST.pid=id;const D=load();if(D[id])ST.A=Object.assign({},D[id].A);else{const p=people().find(x=>x.id===id);ST.A={};if(p){ST.A.name=p.n;if(p.sex)ST.A.sex=p.sex;if(p.cm)ST.A.cm=p.cm;if(p.kg)ST.A.kg=p.kg;if(p.age)ST.A.age=p.age}}render()}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#ernov')&&!$('#ernov').hidden)close()})}
 ov.hidden=false;document.documentElement.classList.add('ernon');render()}
function close(){const ov=$('#ernov');if(ov)ov.hidden=true;document.documentElement.classList.remove('ernon')}
window.oxErn={open,close,calc,checkEval};
})();
