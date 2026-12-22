/* Oxivo Live-Test Sprachsteuerung + Puls – erzeugt von tools/kunde/apply_lvst.py */
(()=>{if(document.getElementById("lvstcss"))return;const st=document.createElement("style");st.id="lvstcss";st.textContent="html body :is(#lv#lv,#krov#krov) .lvstb{display:grid!important;gap:6px!important;margin:4px 0 0!important;grid-column:1/-1!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm{color:#141414!important;font:inherit!important;display:flex!important;align-items:center!important;gap:12px!important;width:100%!important;min-height:44px!important;padding:4px 12px!important;border-radius:14px!important;border:1px solid #d9d9d9!important;background:#fff!important;text-align:left!important;box-shadow:0 1px 3px rgba(0,0,0,.06)!important;cursor:pointer!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm svg{flex:0 0 auto!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm span{display:flex!important;flex-direction:column!important;flex:1!important;min-width:0!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm b{font-weight:700!important;letter-spacing:0!important;color:inherit!important;font-size:15px!important;line-height:1.2!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm small{text-transform:none!important;letter-spacing:0!important;font-weight:500!important;color:inherit!important;font-size:12.5px!important;opacity:.7!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm .lvsts{width:42px!important;height:24px!important;border-radius:12px!important;background:#cfcfcf!important;position:relative!important;flex:0 0 auto!important;transition:background .2s!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm .lvsts::after{content:''!important;position:absolute!important;top:3px!important;left:3px!important;width:18px!important;height:18px!important;border-radius:9px!important;background:#fff!important;box-shadow:0 1px 2px rgba(0,0,0,.25)!important;transition:transform .2s!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm.on .lvsts{background:#1f9d55!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm.on .lvsts::after{transform:translateX(18px)!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm.on svg{color:#1f9d55!important;animation:lvstp 1.6s ease-in-out infinite!important}html body :is(#lv#lv,#krov#krov) .lvstb .lvstm.self{border-color:#141414!important;box-shadow:0 0 0 2px rgba(20,20,20,.12)!important}@keyframes lvstp{50%{opacity:.45}}html body :is(#lv#lv,#krov#krov) .lvstn{color:inherit!important;margin:0!important;font-size:13px!important;line-height:1.35!important;opacity:.85!important;overflow-wrap:anywhere!important}html[data-theme=dark] body :is(#lv#lv,#krov#krov) .lvstb .lvstm{color:#f2f2f2!important;background:#1c1c1e!important;border-color:#333!important}html[data-theme=dark] body :is(#lv#lv,#krov#krov) .lvstb .lvstm .lvsts{background:#555!important}html[data-theme=dark] body :is(#lv#lv,#krov#krov) .lvstb .lvstm.on .lvsts{background:#1f9d55!important}html[data-theme=dark] body :is(#lv#lv,#krov#krov) .lvstb .lvstm.self{border-color:#eee!important}[data-btc] .lvstq{font-style:normal;font-size:12px;font-weight:600;margin-left:6px;padding-left:16px;position:relative;opacity:.85}[data-btc] .lvstq::before{content:'';position:absolute;left:4px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:4px;background:#1f9d55}[data-btc] .lvstq[data-q=mid]::before{background:#e0a100}[data-btc] .lvstq[data-q=lo]::before{background:#c0392b}@media (prefers-reduced-motion:reduce){html body :is(#lv#lv,#krov#krov) .lvstb .lvstm.on svg{animation:none!important}}html body #lv#lv .lvnav .lvstsm{flex:0 0 52px!important;width:52px!important;min-width:52px!important;padding:0!important;display:flex!important;align-items:center!important;justify-content:center!important;border-radius:14px!important}html body #lv#lv .lvnav .lvstsm[aria-pressed=true]{color:#1f9d55!important;border-color:#1f9d55!important}#lvstfx{position:fixed;left:50%;top:42%;transform:translate(-50%,-50%) scale(.92);z-index:100000;pointer-events:none;opacity:0;transition:opacity .18s,transform .18s;padding:22px 34px;border-radius:22px;background:#fff;color:#141414;box-shadow:0 12px 40px rgba(0,0,0,.28);border:2px solid #1f9d55;text-align:center;max-width:88vw}#lvstfx.on{opacity:1;transform:translate(-50%,-50%) scale(1)}#lvstfx b{display:block;font-size:44px;line-height:1.1;font-weight:800;white-space:nowrap}#lvstfx.no{border-color:#c0392b}html[data-theme=dark] #lvstfx{background:#1c1c1e;color:#f2f2f2}@media (prefers-reduced-motion:reduce){#lvstfx{transition:none}}";document.head.appendChild(st)})();
(()=>{if(window.__oxLvSt)return;window.__oxLvSt=1;
 const $=s=>document.querySelector(s),LG=(document.documentElement.lang||'de').slice(0,2);
 const TT={
  de:{askG:'Wie hoch ist dein Puls am Ende?',askL:'Wie hoch ist das Laktat?',askR:'Wie viele Restmeter?',askA:'Wie stark ist die Atemnot? Sag eine Zahl von 0 bis 10.',askF:'Wie müde sind die Beine? Sag eine Zahl von 0 bis 10.',askR1:'Puls nach einer Minute?',askR3:'Puls nach drei Minuten?',askS:'Borg?',lak:'Laktat',rest:'Restmeter',atem:'Atemnot',beine:'Beine',last:'Last',erh:'Erholung',rep:'Wiederholungen',rir:'Reserve',kg:'kg',take:'Übernommen',start:'Start',stop:'Stopp',sh:'Sprache',mic:'Sprachsteuerung',on:'an',off:'aus',hint:'Sag zum Beispiel «Borg 13», «Puls 140», «Pause», «Weiter», «Nächste Stufe», «Runde», «Laktat 2,4», «Restmeter 120».',hintK:'Sag zum Beispiel «Start», «Stopp», «Plus», eine Zahl, «Last 60», «Übernehmen».',self:'Du testest dich selbst – mit der Sprachsteuerung bleiben die Hände frei.',listen:'Hört zu …',heard:'Gehört',set:'eingetragen',no:'Dieses Gerät kann hier nicht zuhören. Am iPhone in der Oxivo-App oder in Safari, am Android-Handy in Chrome geht es.',deny:'Mikrofon ist nicht erlaubt. In den Einstellungen des Geräts das Mikrofon für Oxivo erlauben.',priv:'Die Erkennung läuft über den Sprachdienst deines Geräts (Apple oder Google). Oxivo speichert keine Aufnahmen.',askB:'Wie anstrengend war die Stufe? Sag eine Zahl von 6 bis 20.',askB1:'Wie anstrengend war es? Sag eine Zahl von 6 bis 20.',askC:'Sag eine Zahl von 0 bis 10.',askH:'Wie hoch ist dein Puls?',pause:'Pause',go:'Weiter',next:'Nächste Stufe',lap:'Runde',borg:'Borg',puls:'Puls',bad:'Nicht verstanden – bitte nochmals.',range:'Ausserhalb des Bereichs',auto:'verbinde automatisch …',nf:'nicht gefunden – «Puls verbinden» tippen.',jump:'Unplausibler Pulswert verworfen – Gurt anfeuchten und richtig anlegen.',jumpW:'Unplausibler Pulswert verworfen – Apple Watch enger am Handgelenk tragen.'},
  en:{askG:'What is your heart rate at the end?',askL:'What is the lactate value?',askR:'How many metres remaining?',askA:'How strong is the breathlessness? Say a number from 0 to 10.',askF:'How tired are the legs? Say a number from 0 to 10.',askR1:'Heart rate after one minute?',askR3:'Heart rate after three minutes?',askS:'Borg?',lak:'Lactate',rest:'Remaining metres',atem:'Breathlessness',beine:'Legs',last:'Load',erh:'Recovery',rep:'Repetitions',rir:'Reserve',kg:'kg',take:'Taken over',start:'Start',stop:'Stop',sh:'Voice',mic:'Voice control',on:'on',off:'off',hint:'Say for example “Borg 13”, “pulse 140”, “pause”, “continue”, “next stage”, “lap”, “lactate 2.4”, “remaining 120”.',hintK:'Say for example “start”, “stop”, “plus”, a number, “load 60”, “take over”.',self:'You are testing yourself – voice control keeps your hands free.',listen:'Listening …',heard:'Heard',set:'entered',no:'This device cannot listen here. It works in the Oxivo iPhone app or Safari, and in Chrome on Android.',deny:'The microphone is not allowed. Allow the microphone for Oxivo in your device settings.',priv:'Recognition uses your device’s speech service (Apple or Google). Oxivo stores no recordings.',askB:'How hard was this stage? Say a number from 6 to 20.',askB1:'How hard was it? Say a number from 6 to 20.',askC:'Say a number from 0 to 10.',askH:'What is your heart rate?',pause:'Pause',go:'Continue',next:'Next stage',lap:'Lap',borg:'Borg',puls:'Pulse',bad:'Not understood – please say it again.',range:'Out of range',auto:'connecting automatically …',nf:'not found – tap “Connect heart rate”.',jump:'Implausible heart rate discarded – moisten the strap and put it on properly.',jumpW:'Implausible heart rate discarded – wear the Apple Watch more snugly on your wrist.'},
  fr:{askG:'Quel est ton pouls à la fin ?',askL:'Quelle est la valeur de lactate ?',askR:'Combien de mètres restants ?',askA:'Quel essoufflement ? Dis un nombre de 0 à 10.',askF:'Quelle fatigue dans les jambes ? Dis un nombre de 0 à 10.',askR1:'Pouls après une minute ?',askR3:'Pouls après trois minutes ?',askS:'Borg ?',lak:'Lactate',rest:'Mètres restants',atem:'Essoufflement',beine:'Jambes',last:'Charge',erh:'Récupération',rep:'Répétitions',rir:'Réserve',kg:'kg',take:'Repris',start:'Départ',stop:'Stop',sh:'Voix',mic:'Commande vocale',on:'activée',off:'désactivée',hint:'Dis par exemple « Borg 13 », « pouls 140 », « pause », « continuer », « palier suivant », « tour », « lactate 2,4 », « restant 120 ».',hintK:'Dis par exemple « départ », « stop », « plus », un nombre, « charge 60 », « valider ».',self:'Tu te testes toi-même – la commande vocale te laisse les mains libres.',listen:'J’écoute …',heard:'Entendu',set:'saisi',no:'Cet appareil ne peut pas écouter ici. Cela fonctionne dans l’app Oxivo sur iPhone ou dans Safari, et dans Chrome sur Android.',deny:'Le micro n’est pas autorisé. Autorise le micro pour Oxivo dans les réglages de l’appareil.',priv:'La reconnaissance passe par le service vocal de ton appareil (Apple ou Google). Oxivo n’enregistre rien.',askB:'Quel effort pour ce palier ? Dis un nombre de 6 à 20.',askB1:'Quel effort ? Dis un nombre de 6 à 20.',askC:'Dis un nombre de 0 à 10.',askH:'Quel est ton pouls ?',pause:'Pause',go:'Continuer',next:'Palier suivant',lap:'Tour',borg:'Borg',puls:'Pouls',bad:'Pas compris – répète, s’il te plaît.',range:'Hors plage',auto:'connexion automatique …',nf:'introuvable – touche « Connecter le pouls ».',jump:'Valeur de pouls invraisemblable ignorée – humidifie la ceinture et place-la bien.',jumpW:'Valeur de pouls invraisemblable ignorée – serre davantage l’Apple Watch au poignet.'}}[LG==='en'||LG==='fr'?LG:'de'];
 const SRL=LG==='fr'?'fr-CH':LG==='en'?'en-GB':'de-CH';
 const LVo=()=>{try{return window.oxLV?window.oxLV():null}catch(e){return null}},BTo=()=>{try{return window.oxBT?window.oxBT():null}catch(e){return null}};
 const open=()=>{const o=$('#lv');return !!(o&&!o.hidden)};
 const ui=()=>{try{window.oxBtUI&&window.oxBtUI()}catch(e){}};
 const lsG=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},lsS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

 /* ---------- Puls: Ausreisser-Filter (Wert >25 Schläge Sprung innert 4 s wird verworfen, ausser er bestätigt sich 3×) ---------- */
 const OF={o:[]};
 window.oxHrOk=function(hr){const B=BTo();if(!B)return true;const p=B.hist[B.hist.length-1],n=performance.now();
  if(!p||n-p[0]>4000||Math.abs(hr-p[1])<=25){OF.o=[];return true}
  OF.o.push(hr);if(OF.o.length>=3&&Math.max(...OF.o)-Math.min(...OF.o)<=12){OF.o=[];return true}
  B.warn=B.dev&&B.dev.oxWatch&&TT.jumpW?TT.jumpW:TT.jump;ui();return false};/*MT2212W*/

 /* ---------- Puls: beim Öffnen des Live-Tests automatisch mit dem letzten Gerät verbinden (iPhone-App) ---------- */
 const native=()=>{try{return !!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())}catch(e){return false}};
 let autoDone=0;
 async function autoBt(){const B=BTo();if(!B||B.ch||!native()||autoDone)return;const last=lsG('oxivo-btlast',null);if(!last||!last.deviceId)return;
  const btn=$('#lv [data-btc]');if(!btn)return;autoDone=1;
  window.__oxBtAuto=1;btn.click();B.st=(last.name||'')+' – '+TT.auto;ui();
  const w=ms=>new Promise(r=>setTimeout(r,ms)),lim=last.deviceId==='apple-watch'?48000:16000;let t=0;
  while(t<lim&&!B.ch&&!/nicht|not|Kein|No |pas|introuv|erlaubt|allowed|ausgeschaltet|off/i.test(B.st||'')){await w(400);t+=400;if(t>1500)window.__oxBtAuto=0}
  window.__oxBtAuto=0;if(!B.ch){B.st=(last.name||'')+' '+TT.nf;ui()}}

 /* ---------- Gerätezeile: Name · Akku · Signal ---------- */
 setInterval(()=>{if(!open())return;const B=BTo(),b=$('#lv [data-btc]');if(!B||!b)return;let z=b.querySelector('.lvstq');
  if(!B.ch){if(z)z.remove();return}
  const age=B.last?performance.now()-B.last:9e9,q=age<3000?'ok':age<8000?'mid':'lo';
  if(!z){z=document.createElement('em');z.className='lvstq';b.appendChild(z)}
  const t=(B.bat!=null?B.bat+' %':'');if(z.dataset.q!==q||z.textContent!==t){z.dataset.q=q;z.textContent=t}},1000);

 /* ---------- Sprachsteuerung (Ausdauer-Live-Test #lv und Kraft «Test mit Person» #krov) ---------- */
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const V={on:false,rec:null,busy:false,ask:null,stage:-1,wasRun:false,msg:'',heard:'',err:'',endT:0,rh:{}};
 const NUM={de:{null:0,eins:1,ein:1,eine:1,zwei:2,zwo:2,drei:3,vier:4,'fünf':5,fuenf:5,sechs:6,sieben:7,acht:8,neun:9,zehn:10,elf:11,'zwölf':12,zwoelf:12,dreizehn:13,vierzehn:14,'fünfzehn':15,sechzehn:16,siebzehn:17,achtzehn:18,neunzehn:19,zwanzig:20},
  en:{zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20},
  fr:{'zéro':0,zero:0,un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,'dix-sept':17,'dix-huit':18,'dix-neuf':19,vingt:20}};
 function num(t){t=String(t).replace(/(\d+)\s*(komma|punkt|point|virgule)\s*(\d+)/g,'$1.$3');const m=t.match(/\d+(?:[.,]\d+)?/);if(m)return parseFloat(m[0].replace(',','.'));const W=Object.assign({},NUM.de,NUM.en,NUM.fr);
  const w=t.replace(/[^a-zäöüéèàçâêîôû\- ]/g,' ').split(/\s+/);for(let i=w.length-1;i>=0;i--){if(W[w[i]]!=null)return W[w[i]]}return NaN}
 const RX={pause:/\b(pause|stopp?|halt|anhalten|arr[eê]te?r?)\b/,go:/\b(weiter|start|starten|los|fortsetzen|go|continue|resume|continuer|reprendre|d[ée]part|d[ée]marrer?)\b/,
  next:/\b(n[äa]chste|naechste|next|suivant)\b/,lap:/\b(runde|lap|tour)\b/,borg:/\b(borg|anstrengung|rpe|effort)\b/,puls:/\b(puls|herzfrequenz|hf|pulse|heart|pouls|fr[ée]quence)\b/,
  la:/\b(laktat|lactate?|lactat)\b/,rest:/\b(rest|restmeter|meter|metres?|meters|m[eè]tres?|restant)\b/,cr:/\b(atemnot|atem|breath\w*|essouffl\w*|souffle)\b/,fa:/\b(beine?|m[üu]digkeit|legs?|jambes?|fatigue)\b/,
  aw:/\b(last|watt|watts|charge|puissance|kilo|kg|load|weight|poids)\b/,erh:/\b(erholung|recovery|r[ée]cup[ée]ration)\b/,m1:/\b(eine[rn]?|einer|1|one|une?)\s*(minute|min)\b/,m3:/\b(drei|3|three|trois)\s*(minuten|minutes?|min)\b/,
  plus:/\b(plus|mehr|noch eine|one more|encore)\b/,minus:/\b(minus|weniger|zur[üu]ck|less|moins)\b/,rep:/\b(wiederholung\w*|reps?|repetitions?|r[ée]p[ée]titions?)\b/,rir:/\b(rir|reserve|r[ée]serve)\b/,
  take:/\b([üu]bernehmen|fertig|speichern|take over|done|save|valider|terminer|termin[ée])\b/,fail:/\b(nicht geschafft|failed|rat[ée])\b/};
 /* Feld-Arten: Zeile (data-lc) oder feste ID, Bereich, Frage, Bezeichnung */
 const K={hf:{lc:'hf',id:'lv-ghf',r:[30,230],q:'askH',l:'puls'},bo:{lc:'bo',id:'lv-bo1',r:[6,20],q:'askB',l:'borg'},la:{lc:'la',r:[0,30],q:'askL',l:'lak'},
  rest:{id:'lv-rest',r:[0,3000],q:'askR',l:'rest'},cr:{id:'lv-cr1',r:[0,10],q:'askA',l:'atem'},fa:{id:'lv-fa1',r:[0,10],q:'askF',l:'beine'},
  ghf:{id:'lv-ghf',r:[30,230],q:'askG',l:'puls'},rh1:{id:'lv-rh1',r:[30,230],q:'askR1',l:'erh'},rh3:{id:'lv-rh3',r:[30,230],q:'askR3',l:'erh'},aw:{id:'lv-aw',r:[10,600],l:'last'}};
 const ctx=()=>{const k=$('#krov');if(k&&!k.hidden)return 'kr';return open()?'lv':''};
 const vis=e=>!!(e&&e.offsetParent!==null);
 function rowIn(lc,i){const L=LVo();if(!L||!L.rows)return null;const k=i!=null?i:Math.max(0,L.stage);return $(`#lv input[data-lr="${k}"][data-lc="${lc}"]`)}
 function field(kind,i){const d=K[kind];if(!d)return null;if(d.lc){const r=rowIn(d.lc,i);if(r)return r}return d.id?$('#lv #'+d.id):null}
 function put(el,v){const L=LVo();el.value=el.type==='number'?String(v):String(v).replace('.',',');el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));
  try{if(el.dataset.lr!=null&&L.rows&&L.rows[+el.dataset.lr])L.rows[+el.dataset.lr][el.dataset.lc]=el.value;else if(el.id){L[el.id.replace('lv-','')]=el.value}}catch(e){}
  el.classList.add('btf');setTimeout(()=>el.classList.remove('btf'),1500)}
 function fill(kind,v,i){const el=field(kind,i),d=K[kind];if(!el){note(TT.bad);flash('?',false);return false}
  if(kind==='hf'||kind==='ghf'||kind==='rh1'||kind==='rh3'||kind==='rest'||kind==='aw')v=Math.round(v);
  if(!(v>=d.r[0]&&v<=d.r[1])){note(TT.range+': '+v);flash(String(v),false);say(TT.bad);return false}
  put(el,v);const lb=TT[d.l]+' '+String(v).replace('.',',');note(lb+' '+TT.set);flash(lb);try{if(typeof lvBorgClose==='function')lvBorgClose()}catch(e){}return true}
 function click(s,root){const b=$((root||'#lv')+' '+s);if(b&&!b.disabled&&vis(b)){b.click();return true}return false}
 function cmd(raw){const t=String(raw||'').toLowerCase().trim();if(!t)return;V.heard=raw;paint();if(ctx()==='kr')return cmdKr(t);const L=LVo();if(!L)return;
  const n=num(t),A=V.ask&&Date.now()-V.ask.t<25000?V.ask:null,ai=k=>A&&A.k===k?A.i:null;
  const solo=t.replace(/[.,!?]/g,' ').split(/\s+/).filter(Boolean).length<=2;
  if(isFinite(n)){let k=null;
   if(RX.la.test(t))k='la';else if(RX.cr.test(t))k='cr';else if(RX.fa.test(t))k='fa';else if(RX.rest.test(t)&&!RX.puls.test(t))k='rest';
   else if(RX.erh.test(t)||(RX.puls.test(t)&&(RX.m1.test(t)||RX.m3.test(t))))k=RX.m3.test(t)?'rh3':RX.m1.test(t)?'rh1':(field('rh1')&&!field('rh1').value?'rh1':'rh3');
   else if(RX.borg.test(t))k=field('bo')?'bo':(field('cr')?'cr':'bo');else if(RX.puls.test(t))k='hf';else if(RX.aw.test(t)&&vis(field('aw')))k='aw';
   const mine=k&&A&&(A.k===k||(A.k==='ghf'&&k==='hf'));
   if(k&&!mine){fill(k,n,ai(k));return}
   if(A){const ok=fill(A.k,n,A.i);if(ok){V.ask=null;setTimeout(next,600)}else V.ask=Object.assign({},A,{t:Date.now()});return}}
  if(solo&&RX.pause.test(t)){if(L.run){click('[data-lvrun]');flash(TT.pause)}note(TT.pause);return}
  if(solo&&RX.next.test(t)){if(click('[data-lvnext]')){note(TT.next);flash(TT.next)}return}
  if(solo&&RX.lap.test(t)){if(click('[data-lvlap="1"]')||click('[data-lvlap]')){note(TT.lap);flash(TT.lap)}return}
  if(solo&&RX.go.test(t)){if(!L.run){click('[data-lvrun]');flash(TT.go)}note(TT.go);return}
  const bg=$('#lvbg'),bt=V.bgIn;
  if(isFinite(n)&&bg&&!bg.hidden&&bt&&bt.isConnected){const cr=bt.id==='lv-cr1'||bt.id==='lv-fa1';if(cr?(n>=0&&n<=10):(n>=6&&n<=20)){put(bt,n);note(TT.borg+' '+n+' '+TT.set);flash(TT.borg+' '+n);try{lvBorgClose()}catch(e){}}else say(TT.bad);return}
  if(t.length>2)note(TT.bad)}
 /* Kraft «Test mit Person»: Start/Stopp, Zählen (Zahl = Anzahl), Last/Wiederholungen/RIR, Handkraft und Sprünge (Zahl = nächstes leeres Feld), RPE, Übernehmen */
 function cmdKr(t){const R='#krov',n=num(t),solo=t.replace(/[.,!?]/g,' ').split(/\s+/).filter(Boolean).length<=2,b=s=>$(R+' '+s);
  const go=b('[data-lgo]'),cnt=b('[data-lcnt]'),tap=b('[data-ltap]');
  const setIn=(el,v,lb)=>{el.value=String(v).replace('.',',');el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));flash(lb+' '+String(v).replace('.',','));note(lb+' '+v+' '+TT.set)};
  const step=(k,v)=>{const sv=b(`[data-lsv="${k}"]`),up=b(`[data-lst="${k}"]:not([data-d^="-"])`),dn=b(`[data-lst="${k}"][data-d^="-"]`);if(!sv||!up||!dn)return false;
   for(let g=0;g<200;g++){const c=parseFloat(String(sv.textContent).replace(',','.'));const st=Math.abs(parseFloat(up.dataset.d))||1;if(!isFinite(c)||Math.abs(c-v)<st/2)break;(c<v?up:dn).click()}flash((k==='w'?TT.last:TT.rep)+' '+String(sv.textContent));note((k==='w'?TT.last:TT.rep)+' '+sv.textContent+' '+TT.set);return true};
  if(solo&&RX.take.test(t)){if(click('[data-lend]',R)){flash(TT.take);note(TT.take)}return}
  if(RX.fail.test(t)){if(click('[data-lno]',R))flash('✗');return}
  if(isFinite(n)){
   if(RX.rir.test(t)){const x=b(`[data-lrir="${Math.min(3,Math.round(n))}"]`);if(x){x.click();flash(TT.rir+' '+Math.round(n));note(TT.rir+' '+n+' '+TT.set)}return}
   if(RX.rep.test(t)&&step('r',Math.round(n)))return;
   if(RX.aw.test(t)){if(step('w',n))return;const w=b('[data-lw]');if(w){setIn(w,n,TT.last);return}}
   if(RX.borg.test(t)||/\brpe\b/.test(t)){const x=b(`[data-lok="${n}"]`);if(x){x.click();flash('RPE '+String(n).replace('.',','));return}}
   if(cnt&&tap){const c=parseInt(cnt.textContent,10)||0,to=Math.round(n);if(to>=0&&to<=300&&Math.abs(to-c)<=60){const mi=b('[data-lmin]');for(let g=0;g<60&&(parseInt(cnt.textContent,10)||0)!==to;g++){const cc=parseInt(cnt.textContent,10)||0;const btn=cc<to?tap:mi;if(!btn||btn.disabled)break;btn.click()}flash(String(cnt.textContent));note(TT.rep+' '+cnt.textContent)}return}
   const e=[...document.querySelectorAll(R+' input[data-lh],'+R+' input[data-la]')].find(x=>vis(x)&&!x.value);if(e){setIn(e,n,e.matches('[data-la]')?'cm':TT.kg);return}
   const x=b(`[data-lok="${n}"]`);if(x){x.click();flash('RPE '+String(n).replace('.',','));return}
   const w=b('[data-lw]');if(w&&!w.value){setIn(w,n,TT.last);return}}
  if(solo&&RX.plus.test(t)&&tap&&!tap.disabled){tap.click();flash(String(cnt?cnt.textContent:'+1'));return}
  if(solo&&RX.minus.test(t)){if(click('[data-lmin]',R))flash(String(cnt?cnt.textContent:'−1'));return}
  const ps=[...document.querySelectorAll(R+' [data-lps]')].filter(vis);
  const runK=()=>!!(go&&(go.dataset.on||go.dataset.cd||(tap&&!tap.disabled)));
  if(solo&&RX.pause.test(t)){if(go&&go.dataset.on){go.click();flash(TT.stop)}else{const p=ps.find(x=>/stopp|stop|arr/i.test(x.textContent));if(p){p.click();flash(TT.stop)}}return}
  if(solo&&RX.go.test(t)){if(go&&!runK()){go.click();flash(TT.start)}else if(!go){const p=ps.find(x=>!/stopp|stop|arr|\d/i.test(x.textContent));if(p){p.click();flash(TT.start)}}return}
  if(t.length>2)note(TT.bad)}
 function say(t,then){if(!window.speechSynthesis){then&&then();return}try{V.busy=true;stopRec();const u=new SpeechSynthesisUtterance(t);u.lang=SRL;u.rate=1;
  u.onend=u.onerror=()=>{V.busy=false;startRec();then&&then()};speechSynthesis.cancel();speechSynthesis.speak(u);setTimeout(()=>{if(V.busy){V.busy=false;startRec()}},7000)}catch(e){V.busy=false;startRec()}}
 function startRec(){if(!V.on||V.busy||V.rec||!SR||!ctx())return;try{const r=new SR();r.lang=SRL;r.continuous=true;r.interimResults=false;r.maxAlternatives=1;
  r.onresult=ev=>{for(let i=ev.resultIndex;i<ev.results.length;i++){if(ev.results[i].isFinal)cmd(ev.results[i][0].transcript)}};
  r.onerror=ev=>{const e=ev&&ev.error||'';if(e==='not-allowed'||e==='service-not-allowed'){V.err=TT.deny;V.on=false;lsS('oxivo-lvmic',false);paint()}};
  r.onend=()=>{V.rec=null;if(V.on&&!V.busy&&ctx())setTimeout(startRec,300)};V.rec=r;r.start();V.err=''}catch(e){V.rec=null}}
 function stopRec(){const r=V.rec;V.rec=null;if(r){try{r.onend=null;r.abort()}catch(e){}}}
 function note(t){V.msg=t;paint()}
 let FXT=0;function flash(t,ok){let o=document.getElementById('lvstfx');if(!o){o=document.createElement('div');o.id='lvstfx';o.setAttribute('role','status');o.setAttribute('aria-live','polite');document.body.appendChild(o)}
  o.className=ok===false?'no':'ok';o.innerHTML='<b></b>';o.firstChild.textContent=t+(ok===false?'':' ✓');o.classList.add('on');clearTimeout(FXT);FXT=setTimeout(()=>o.classList.remove('on'),1700);
  try{if(ok!==false&&window.lvBeep)lvBeep(1200)}catch(e){}try{if(navigator.vibrate)navigator.vibrate(ok===false?[40,60,40]:30)}catch(e){}}
 /* Fragen pro Test: nach jeder Stufe bzw. am Testende, was im Protokoll fehlt */
 const Q=[];function next(){if(V.ask)return;const a=Q.shift();if(!a)return;const el=field(a.k,a.i);if(!el||el.value){next();return}
  V.ask={k:a.k,i:a.i,t:Date.now()};say(TT[a.q||K[a.k].q])}
 const strap=()=>{const B=BTo();return !!(B&&B.ch)};
 function plan(i){const L=LVo();if(!L)return;Q.length=0;V.ask=null;const id=L.id,ns=!strap();
  if(rowIn('hf',i)&&ns)Q.push({k:'hf',i});
  if(rowIn('bo',i)&&(id!=='astrand'||i===2||i===5))Q.push({k:'bo',i,q:id==='conconi'?'askS':(L.rows?'askB':'askB1')});
  if(rowIn('la',i))Q.push({k:'la',i});next()}
 function planEnd(){const L=LVo();if(!L)return;Q.length=0;V.ask=null;const ns=!strap();
  if(L.rows&&L.rows.length){const i=L.rows.length-1,ends=typeof lvStageEnds==='function'?lvStageEnds():null;let s=Math.max(0,L.stage);if(ends){s=ends.findIndex(e=>L.t<e);if(s<0)s=L.rows.length-1}plan(s)}
  else{if(vis(field('rest')))Q.push({k:'rest'});if(ns&&field('ghf'))Q.push({k:'ghf'});if(field('cr'))Q.push({k:'cr'});if(field('fa'))Q.push({k:'fa'});if(field('bo')&&L.id!=='gehtest')Q.push({k:'bo',q:'askB1'});next()}
  V.endT=Date.now();V.rh={}}
 setInterval(()=>{const c=ctx();if(!c){if(V.rec)stopRec();V.stage=-1;V.wasRun=false;autoDone=0;V.endT=0;return}
  inject();if(c==='kr'){if(V.on&&!V.rec&&!V.busy)startRec();return}const L=LVo();if(!L)return;
  if(V.on){if(L.rows&&L.run&&V.stage>=0&&L.stage>V.stage)plan(V.stage);
   const rb=$('#lv [data-lvrun]');
   if(V.wasRun&&!L.run&&L.t>0){const ends=(typeof lvStageEnds==='function'&&L.rows&&L.rows.length)?lvStageEnds():null;const nr=!(L.rows&&L.rows.length),done=(!nr&&ends&&L.t>=ends[ends.length-1]-1)||(nr&&rb&&rb.disabled);if(done)planEnd()}
   /* Erholungspuls nach 1 und 3 min (ohne Gurt; mit Gurt füllt die App selbst) */
   if(V.endT&&!strap()&&!V.ask&&!Q.length&&!V.busy){const dt=(Date.now()-V.endT)/1000;[['rh1',60],['rh3',180]].forEach(([k,s])=>{const el=field(k);if(!V.rh[k]&&dt>=s&&el&&!el.value&&vis(el)){V.rh[k]=1;Q.push({k});next()}})}}
  if(L.run)V.stage=L.stage;V.wasRun=L.run;
  if(V.on&&!V.rec&&!V.busy)startRec()},500);
 function self(){const L=LVo();try{const me=lsG('oxivo-me',null);let p='';if(ctx()==='kr'){const pi=$('#krov [data-kovp]');p=pi?pi.value:((($('#krov .krovh small')||{}).textContent||'').split('·')[1]||'')}else p=L&&L.P&&L.P.p||($('#lv-p')&&$('#lv-p').value)||'';
  return !!(me&&me.n&&p&&String(me.n).trim().toLowerCase()===String(p).trim().toLowerCase())}catch(e){return false}}
 const MIC='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
 function tileEl(){const w=document.createElement('div');w.className='lvstb';w.innerHTML=`<button type="button" class="lvstm" data-lvmic aria-pressed="false">${MIC}<span><b>${TT.mic}</b><small></small></span><i class="lvsts"></i></button><p class="lvstn" hidden></p>`;return w}
 function inject(){if(ctx()==='kr'){const h=$('#krov .krovh'),st=$('#krov .krovst');if(!h||!st)return;let w=$('#krov .lvstb');if(!w){w=tileEl();st.after(w)}paint();return}
  const ck=$('#lv .lvclock');if(!ck)return;const nf=$('#lv .lvnav'),big=V.on||self()||!!V.err||!nf;
  let w=$('#lv .lvstb'),sm=$('#lv .lvstsm');
  if(big){if(sm)sm.remove();if(!w)w=tileEl();
   if(w.previousElementSibling!==ck)ck.after(w);const od=getComputedStyle(ck).order;if(w.style.order!==od)w.style.order=od}
  else{if(w)w.remove();if(!sm){sm=document.createElement('button');sm.type='button';sm.className='lvstsm';sm.setAttribute('data-lvmic','');sm.innerHTML=MIC;sm.setAttribute('aria-label',TT.mic);sm.title=TT.mic;nf.insertBefore(sm,nf.firstChild)}}
  paint()}
 function paint(){const sb=$('#lv .lvstsm');if(sb)sb.setAttribute('aria-pressed',V.on?'true':'false');const kr=ctx()==='kr',w=$(kr?'#krov .lvstb':'#lv .lvstb');if(!w)return;const b=w.querySelector('[data-lvmic]'),sm=b.querySelector('small'),n=w.querySelector('.lvstn');
  b.setAttribute('aria-pressed',V.on?'true':'false');b.classList.toggle('on',V.on);b.classList.toggle('self',!V.on&&self());
  const s=V.on?(V.rec?TT.listen:TT.on):TT.off;if(sm.textContent!==s)sm.textContent=s;
  const t=V.err||(V.on?((V.heard?TT.heard+': «'+V.heard+'»'+(V.msg?' → '+V.msg:''):(kr?TT.hintK:TT.hint))):(self()?TT.self:''));
  n.hidden=!t;if(n.textContent!==t)n.textContent=t}
 document.addEventListener('click',e=>{if(!e.target.closest('[data-lvmic]'))return;
  if(!SR){V.err=TT.no;V.on=false;inject();return}
  V.on=!V.on;V.err='';V.heard='';V.msg='';lsS('oxivo-lvmic',V.on);
  if(V.on){if(!lsG('oxivo-lvmic-info',0)){lsS('oxivo-lvmic-info',1);try{window.oxToast&&oxToast(TT.priv,TT.mic)}catch(x){}}startRec()}else{stopRec();V.ask=null;Q.length=0}inject()});
 /* Beim Öffnen (Live-Test oder Kraft-Messung): gespeicherte Wahl übernehmen, Gerät verbinden */
 let last='';const onCtx=()=>{const c=ctx();if(c===last)return;last=c;if(c){V.on=!!SR&&lsG('oxivo-lvmic',false);V.heard='';V.msg='';inject();if(c==='lv')setTimeout(autoBt,600)}else{stopRec();V.ask=null;Q.length=0}};
 new MutationObserver(onCtx).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 const lv=$('#lv');if(lv)new MutationObserver(onCtx).observe(lv,{attributes:true,attributeFilter:['hidden']});
 setInterval(onCtx,1000);onCtx();
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#lv [data-lc="bo"],#lv #lv-bo1,#lv #lv-cr1,#lv #lv-fa1');if(t)V.bgIn=t},true);
 window.oxLvVoice={cmd,state:()=>V,num,plan,planEnd};
})();
