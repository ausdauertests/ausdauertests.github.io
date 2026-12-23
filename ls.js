/* Oxivo Lebensstil – Admin-Vorschau. Sprachen DE/EN/FR: Texte über T() und L10 (unten), Zahlen mit Punkt (EN) bzw. Komma. Wird nur für Admin geladen (Navigation → «Ernährung»).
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
/* ---------- Sprache: DE-Text → [EN, FR]. {0}, {1} … = Platzhalter ---------- */
const L10={
'Details':['Details','Détails'],
'Deine Schritte – Stand {0}':['Your steps – as of {0}','Tes étapes – état au {0}'],
'noch nicht':['not yet','pas encore'],
'Dein Verlauf':['Your progress','Ton évolution'],
'Stress (PSS-4)':['Stress (PSS-4)','Stress (PSS-4)'],
'Wohlbefinden (WHO-5)':['Well-being (WHO-5)','Bien-être (WHO-5)'],
'Ziel':['Goal','Objectif'],
'4 · Essgewohnheiten':['4 · Eating habits','4 · Habitudes alimentaires'],
'5 · Schlaf':['5 · Sleep','5 · Sommeil'],
'6 · Stress und Erholung':['6 · Stress and recovery','6 · Stress et récupération'],
'7 · Wohlbefinden':['7 · Well-being','7 · Bien-être'],
'8 · Genussmittel':['8 · Stimulants','8 · Stimulants'],
'9 · Ziele':['9 · Goals','9 · Objectifs'],
'10 · Alltag und Begleitung':['10 · Daily life and coaching','10 · Quotidien et accompagnement'],
'Kunde':['Client','Client'],
'Rechner':['Calculator','Calcul'],
'Moderate Bewegung (h/Woche)':['Moderate activity (h/week)','Activité modérée (h/semaine)'],
'Intensive Bewegung (h/Woche)':['Vigorous activity (h/week)','Activité intense (h/semaine)'],
'{0} h/Woche (moderat + 2 × intensiv)':['{0} h/week (moderate + 2 × vigorous)','{0} h/semaine (modérée + 2 × intense)'],
'Auf 2,5 Stunden Bewegung pro Woche kommen':['Reach 2.5 hours of activity per week','Atteindre 2,5 heures d’activité par semaine'],
'Bewegungszeit schrittweise auf 2,5 Stunden pro Woche steigern':['Gradually increase activity time to 2.5 hours per week','Augmenter progressivement le temps d’activité à 2,5 heures par semaine'],
'Geburtsdatum':['Date of birth','Date de naissance'],
'{0} Jahre':['{0} years','{0} ans'],
'{0} Wochen':['{0} weeks','{0} semaines'],'{0} Monate':['{0} months','{0} mois'],'Dein Lebensstil auf einen Blick':['Your lifestyle at a glance','Ton mode de vie en un coup d’œil'],'Je näher an der Mitte, desto besser.':['The closer to the centre, the better.','Plus c’est proche du centre, mieux c’est.'],
'Bitte das Geburtsdatum prüfen.':['Please check the date of birth.','Merci de vérifier la date de naissance.'],
' (Mittel aus 2)':[' (mean of 2)',' (moyenne de 2)'],
'0 = nie · 1 = fast nie · 2 = manchmal · 3 = ziemlich oft · 4 = sehr oft':['0 = never · 1 = almost never · 2 = sometimes · 3 = fairly often · 4 = very often','0 = jamais · 1 = presque jamais · 2 = parfois · 3 = assez souvent · 4 = très souvent'],
'1 Portion = 120 g, etwa eine Handvoll · Richtwert 5 (3 Gemüse, 2 Früchte)':['1 portion = 120 g, about a handful · guideline 5 (3 vegetables, 2 fruit)','1 portion = 120 g, environ une poignée · repère 5 (3 légumes, 2 fruits)'],
'1 Portion = 2 dl Milch, 150–200 g Joghurt oder 30 g Käse · Richtwert 2–3':['1 portion = 2 dl milk, 150–200 g yoghurt or 30 g cheese · guideline 2–3','1 portion = 2 dl de lait, 150–200 g de yogourt ou 30 g de fromage · repère 2–3'],
'1 Portion = 75–125 g Brot oder 180–300 g Kartoffeln · Richtwert 3, gerne Vollkorn':['1 portion = 75–125 g bread or 180–300 g potatoes · guideline 3, preferably wholegrain','1 portion = 75–125 g de pain ou 180–300 g de pommes de terre · repère 3, de préférence complet'],
'1 kleine Handvoll = 20–30 g · Richtwert 1':['1 small handful = 20–30 g · guideline 1','1 petite poignée = 20–30 g · repère 1'],
'150–300 min moderat oder 75–150 min intensiv pro Woche, Kraft an 2 Tagen, ab 65 J. Gleichgewicht an 3 Tagen (WHO 2020); Grenze 75 min für «Schwerpunkt»: Praxisregel':['150–300 min moderate or 75–150 min vigorous per week, strength on 2 days, from 65 balance on 3 days (WHO 2020); 75 min limit for «focus»: practice rule','150–300 min modéré ou 75–150 min intense par semaine, force 2 jours, dès 65 ans équilibre 3 jours (OMS 2020) ; limite de 75 min pour « priorité » : règle pratique'],
'5 = die ganze Zeit · 4 = meistens · 3 = etwas mehr als die Hälfte der Zeit · 2 = etwas weniger als die Hälfte · 1 = ab und zu · 0 = zu keinem Zeitpunkt':['5 = all of the time · 4 = most of the time · 3 = more than half of the time · 2 = less than half of the time · 1 = some of the time · 0 = at no time','5 = tout le temps · 4 = la plupart du temps · 3 = plus de la moitié du temps · 2 = moins de la moitié du temps · 1 = de temps en temps · 0 = jamais'],
'Alkoholfreie Tage würden dir guttun.':['Alcohol-free days would do you good.','Des jours sans alcool te feraient du bien.'],
'Alle drei Ziele sind schon ausgefüllt.':['All three goals are already filled in.','Les trois objectifs sont déjà remplis.'],
'Allergien oder Unverträglichkeiten':['Allergies or intolerances','Allergies ou intolérances'],
'Auf 150 min Bewegung pro Woche kommen':['Reach 150 min of activity per week','Atteindre 150 min d’activité par semaine'],
'Bei der Ernährung gibt es mehrere Ansatzpunkte – ein Ernährungsprotokoll hilft.':['There are several starting points in your diet – a food diary helps.','Il y a plusieurs leviers dans ton alimentation – un journal alimentaire aide.'],
'Bericht für die Kundin oder den Kunden':['Report for the client','Rapport pour la cliente ou le client'],
'Bewegungsapparat':['musculoskeletal','appareil locomoteur'],
'Bist du schwanger oder wurdest du in den letzten 3 Monaten operiert?':['Are you pregnant or have you had surgery in the last 3 months?','Es-tu enceinte ou as-tu été opéré·e au cours des 3 derniers mois ?'],
'Bitte lass das vor intensivem Training ärztlich abklären.':['Please have this checked by a doctor before intensive training.','Fais vérifier cela par un médecin avant un entraînement intense.'],
'Blutdruck (Mittel)':['Blood pressure (mean)','Tension (moyenne)'],
'Blutdruck diastolisch (mmHg)':['Blood pressure diastolic (mmHg)','Tension diastolique (mmHg)'],
'Blutdruck diastolisch, 2. Messung (mmHg)':['Blood pressure diastolic, 2nd reading (mmHg)','Tension diastolique, 2e mesure (mmHg)'],
'Blutdruck systolisch (mmHg)':['Blood pressure systolic (mmHg)','Tension systolique (mmHg)'],
'Blutdruck systolisch, 2. Messung (mmHg)':['Blood pressure systolic, 2nd reading (mmHg)','Tension systolique, 2e mesure (mmHg)'],
'Blutdruck unter 120/70 normal, 120–139/70–89 erhöht, ab 140/90 Bluthochdruck (ESC 2024; Mittel aus 2 Messungen, ein Termin ersetzt keine Diagnose). Ruhepuls über 100: abklären.':['Blood pressure below 120/70 normal, 120–139/70–89 elevated, from 140/90 hypertension (ESC 2024; mean of 2 readings, one appointment is not a diagnosis). Resting heart rate above 100: get checked.','Tension inférieure à 120/70 normale, 120–139/70–89 élevée, dès 140/90 hypertension (ESC 2024 ; moyenne de 2 mesures, un rendez-vous ne remplace pas un diagnostic). Pouls au repos supérieur à 100 : faire vérifier.'],
'Blutdruck ärztlich abklären lassen':['Have blood pressure checked by a doctor','Faire contrôler la tension par un médecin'],
'Brustschmerz':['chest pain','douleur thoracique'],
'Dein Lebensstil-Check':['Your lifestyle check','Ton bilan mode de vie'],
'Dein Schlaf ist etwas knapp oder unruhig.':['Your sleep is a little short or restless.','Ton sommeil est un peu court ou agité.'],
'Dein Stress ist hoch – wir schauen gemeinsam genauer hin.':['Your stress is high – let’s look at it more closely together.','Ton stress est élevé – regardons cela de plus près ensemble.'],
'Dein Stress ist im Rahmen.':['Your stress is within a normal range.','Ton stress reste dans la norme.'],
'Dein Wohlbefinden ist etwas gedämpft.':['Your well-being is somewhat low.','Ton bien-être est un peu bas.'],
'Dein Wohlbefinden ist tief – sprich mit uns oder einer Fachperson darüber.':['Your well-being is low – talk to us or a professional about it.','Ton bien-être est bas – parles-en avec nous ou avec un·e spécialiste.'],
'Deine Gesundheitsangaben sprechen nicht gegen Training.':['Your health information does not speak against training.','Tes informations de santé ne s’opposent pas à l’entraînement.'],
'Deine Ziele':['Your goals','Tes objectifs'],
'Diese Auswertung ersetzt keine ärztliche Abklärung. Grundlagen: Schweizer und internationale Empfehlungen (u. a. WHO, SGE/BLV, ESC).':['This evaluation does not replace a medical check-up. Basis: Swiss and international recommendations (incl. WHO, SGE/BLV, ESC).','Cette évaluation ne remplace pas un examen médical. Bases : recommandations suisses et internationales (notamment OMS, SSN/OSAV, ESC).'],
'Du bewegst dich genug – weiter so.':['You are active enough – keep it up.','Tu bouges suffisamment – continue ainsi.'],
'Du bist zurzeit eher gestresst – plane Erholung fest ein.':['You are rather stressed at the moment – schedule recovery time.','Tu es plutôt stressé·e en ce moment – planifie des moments de récupération.'],
'Du fühlst dich insgesamt wohl.':['Overall you feel good.','Dans l’ensemble, tu te sens bien.'],
'Du isst weitgehend nach den Schweizer Empfehlungen.':['You largely eat according to the Swiss recommendations.','Tu manges en grande partie selon les recommandations suisses.'],
'Du schläfst genug.':['You sleep enough.','Tu dors suffisamment.'],
'Ein Rauchstopp ist der grösste Gewinn für deine Gesundheit.':['Quitting smoking is the biggest gain for your health.','Arrêter de fumer est le plus grand gain pour ta santé.'],
'Einige Lebensmittelgruppen kommen zu kurz oder zu häufig vor.':['Some food groups are eaten too little or too often.','Certains groupes d’aliments sont trop peu ou trop souvent consommés.'],
'Einwilligung digital unterschrieben am {0}':['Consent signed digitally on {0}','Consentement signé numériquement le {0}'],
'Erholt beim Aufwachen (0 = gar nicht, 10 = völlig)':['Rested on waking (0 = not at all, 10 = completely)','Reposé·e au réveil (0 = pas du tout, 10 = complètement)'],
'Erholung im Alltag (0 = keine, 10 = sehr gut)':['Recovery in daily life (0 = none, 10 = very good)','Récupération au quotidien (0 = aucune, 10 = très bonne)'],
'Etwas mehr Bewegung oder Krafttraining lohnt sich.':['A little more activity or strength training is worthwhile.','Un peu plus d’activité ou de renforcement en vaut la peine.'],
'Fachbericht drucken':['Print professional report','Imprimer le rapport professionnel'],
'Fleisch, Wurst (Portionen pro Woche)':['Meat, sausage (portions per week)','Viande, charcuterie (portions par semaine)'],
'Fragen angelehnt an den PAR-Q+ (2024). Ein Ja heisst nicht «kein Training», sondern «zuerst genauer anschauen».':['Questions based on the PAR-Q+ (2024). A yes does not mean «no training» but «take a closer look first».','Questions inspirées du PAR-Q+ (2024). Un oui ne signifie pas « pas d’entraînement », mais « d’abord regarder de plus près ».'],
'Gewicht oder Taillenumfang liegen deutlich ausserhalb des Richtwerts – ein lohnendes Ziel.':['Weight or waist circumference are clearly outside the guideline – a worthwhile goal.','Le poids ou le tour de taille sont nettement hors du repère – un objectif qui en vaut la peine.'],
'Gewicht oder Taillenumfang liegen leicht über dem Richtwert.':['Weight or waist circumference are slightly above the guideline.','Le poids ou le tour de taille dépassent légèrement le repère.'],
'Gewicht und Taillenumfang liegen im empfohlenen Bereich.':['Weight and waist circumference are in the recommended range.','Le poids et le tour de taille sont dans la zone recommandée.'],
'Gleichgewicht an 3 Tagen pro Woche üben':['Practise balance on 3 days per week','Travailler l’équilibre 3 jours par semaine'],
'Gleichgewicht {0}×/Woche':['Balance {0}×/week','Équilibre {0}×/semaine'],
'Gleichgewichtstraining (Tage/Woche)':['Balance training (days/week)','Entraînement de l’équilibre (jours/semaine)'],
'Hallo {0}, hier ist deine Auswertung vom {1}. Grün heisst: passt. Gelb: hier lohnt sich etwas. Rot: hier setzen wir an.':['Hi {0}, here is your evaluation from {1}. Green means: fine. Yellow: worth working on. Red: this is where we start.','Bonjour {0}, voici ton évaluation du {1}. Vert : ça va. Jaune : ça vaut la peine d’agir. Rouge : c’est là que nous commençons.'],
'Hast du Schmerzen in der Brust – in Ruhe, im Alltag oder bei Bewegung?':['Do you have chest pain – at rest, in daily life or during activity?','As-tu des douleurs dans la poitrine – au repos, au quotidien ou en bougeant ?'],
'Hast du ein Problem mit Knochen, Gelenken, Muskeln, Bändern oder Sehnen, das durch mehr Bewegung schlimmer werden könnte?':['Do you have a problem with bones, joints, muscles, ligaments or tendons that could get worse with more activity?','As-tu un problème d’os, d’articulations, de muscles, de ligaments ou de tendons qui pourrait s’aggraver avec plus d’activité ?'],
'Hast du eine andere chronische Erkrankung (z. B. Diabetes, Asthma, Krebs, Osteoporose)?':['Do you have another chronic condition (e.g. diabetes, asthma, cancer, osteoporosis)?','As-tu une autre maladie chronique (p. ex. diabète, asthme, cancer, ostéoporose) ?'],
'Hat dir eine Ärztin oder ein Arzt gesagt, dass du dich nur unter medizinischer Aufsicht bewegen sollst?':['Has a doctor told you to be physically active only under medical supervision?','Un médecin t’a-t-il dit de ne faire de l’activité physique que sous surveillance médicale ?'],
'Hat dir eine Ärztin oder ein Arzt gesagt, dass du eine Herzerkrankung oder Bluthochdruck hast?':['Has a doctor told you that you have a heart condition or high blood pressure?','Un médecin t’a-t-il dit que tu as une maladie cardiaque ou de l’hypertension ?'],
'Heute nicht belasten – Blutdruck ab 180/110 zuerst ärztlich abklären.':['No exercise today – blood pressure from 180/110 must first be checked by a doctor.','Pas d’effort aujourd’hui – une tension dès 180/110 doit d’abord être vérifiée par un médecin.'],
'Hülsenfrüchte, Tofu, Eier, Fleisch, Fisch · Richtwert 1 Portion':['Pulses, tofu, eggs, meat, fish · guideline 1 portion','Légumineuses, tofu, œufs, viande, poisson · repère 1 portion'],
'Ich bin einverstanden, dass meine Gesundheitsangaben im Kundenprofil gespeichert werden.':['I agree that my health information is stored in my client profile.','J’accepte que mes informations de santé soient enregistrées dans mon profil client.'],
'In den Kalender':['Add to calendar','Ajouter au calendrier'],
'In den letzten zwei Wochen …':['Over the last two weeks …','Au cours des deux dernières semaines …'],
'Intensive Bewegung (min/Woche)':['Vigorous activity (min/week)','Activité intense (min/semaine)'],
'Jede Nacht mindestens 7 Stunden schlafen':['Sleep at least 7 hours every night','Dormir au moins 7 heures chaque nuit'],
'Jeden Tag etwas Schönes einplanen':['Plan something enjoyable every day','Prévoir quelque chose d’agréable chaque jour'],
'Jetzt':['Now','Maintenant'],
'Kaffee oder Energy-Drinks pro Tag':['Coffee or energy drinks per day','Café ou boissons énergisantes par jour'],
'Kalender ist hier nicht verfügbar.':['Calendar is not available here.','Le calendrier n’est pas disponible ici.'],
'Kein Rauchen und wenig Alkohol – gut so.':['No smoking and little alcohol – well done.','Pas de tabac et peu d’alcool – très bien.'],
'Keine Angabe.':['Not stated.','Non renseigné.'],
'Krafttraining (Tage/Woche)':['Strength training (days/week)','Renforcement musculaire (jours/semaine)'],
'Lebensstil · deine Auswertung':['Lifestyle · your evaluation','Mode de vie · ton évaluation'],
'Lebensstil-Check {0}':['Lifestyle check {0}','Bilan mode de vie {0}'],
'Mehr Bewegung ist dein wichtigster Hebel – wir starten in kleinen Schritten.':['More activity is your most important lever – we start with small steps.','Bouger davantage est ton levier principal – nous commençons par petits pas.'],
'Moderate Bewegung (min/Woche)':['Moderate activity (min/week)','Activité modérée (min/semaine)'],
'Motivation (0 = keine, 10 = sehr hoch)':['Motivation (0 = none, 10 = very high)','Motivation (0 = aucune, 10 = très élevée)'],
'Nimmst du regelmässig verschriebene Medikamente?':['Do you regularly take prescribed medication?','Prends-tu régulièrement des médicaments prescrits ?'],
'Noch keine Ziele festgelegt.':['No goals set yet.','Aucun objectif fixé pour l’instant.'],
'Nächster Check':['Next check','Prochain bilan'],
'Oxivo gibt Empfehlungen für gesunde Erwachsene, keine medizinische Diagnose. Grundlagen: PAR-Q+ 2024 (Gesundheitsfragen), ESC 2024 (Blutdruck), WHO 2000/2008 (BMI, Taille), WHO 2020 (Bewegung), SGE/BLV 2024 (Lebensmittelpyramide), Watson et al. 2015 (Schlaf), PSS-4 (Cohen et al. 1983), WHO-5 (Topp et al. 2015), EKSN 2026 und BAG (Alkohol). «Praxisregel» = Einteilung von Oxivo.':['Oxivo gives recommendations for healthy adults, not a medical diagnosis. Basis: PAR-Q+ 2024 (health questions), ESC 2024 (blood pressure), WHO 2000/2008 (BMI, waist), WHO 2020 (activity), SGE/BLV 2024 (food pyramid), Watson et al. 2015 (sleep), PSS-4 (Cohen et al. 1983), WHO-5 (Topp et al. 2015), EKSN 2026 and FOPH (alcohol). «Practice rule» = Oxivo classification.','Oxivo donne des recommandations pour des adultes en bonne santé, pas de diagnostic médical. Bases : PAR-Q+ 2024 (questions de santé), ESC 2024 (tension), OMS 2000/2008 (IMC, taille), OMS 2020 (activité), SSN/OSAV 2024 (pyramide alimentaire), Watson et al. 2015 (sommeil), PSS-4 (Cohen et al. 1983), WHO-5 (Topp et al. 2015), EKSN 2026 et OFSP (alcool). « Règle pratique » = classement Oxivo.'],
'Oxivo: Lebensstil-Check wiederholen':['Oxivo: repeat lifestyle check','Oxivo : refaire le bilan mode de vie'],
'PSS-4 (Cohen et al. 1983), 0–16, höher = mehr Stress; Einteilung 0–5 / 6–8 / ab 9: Praxisregel; Erholung bis 3 mindestens gelb':['PSS-4 (Cohen et al. 1983), 0–16, higher = more stress; classification 0–5 / 6–8 / 9+: practice rule; recovery up to 3 at least yellow','PSS-4 (Cohen et al. 1983), 0–16, plus élevé = plus de stress ; classement 0–5 / 6–8 / dès 9 : règle pratique ; récupération jusqu’à 3 au moins jaune'],
'PSS-4 {0}/16':['PSS-4 {0}/16','PSS-4 {0}/16'],
'Rauchst du (Zigaretten, E-Zigarette, Snus, Shisha)?':['Do you smoke (cigarettes, e-cigarette, snus, shisha)?','Fumes-tu (cigarettes, cigarette électronique, snus, chicha) ?'],
'Retest':['Retest','Retest'],
'Retest (in 8–12 Wochen)':['Retest (in 8–12 weeks)','Retest (dans 8–12 semaines)'],
'Retest Lebensstil – {0}':['Lifestyle retest – {0}','Retest mode de vie – {0}'],
'Richtwert höchstens 1 Portion':['Guideline at most 1 portion','Repère au maximum 1 portion'],
'Ruhepuls über 100':['resting heart rate above 100','pouls au repos supérieur à 100'],
'Schweizer Lebensmittelpyramide 2024 (SGE/BLV), Fleisch höchstens 2–3 Portionen pro Woche; Einteilung 6+ / 4–5 / 0–3 Gruppen: Praxisregel':['Swiss food pyramid 2024 (SGE/BLV), meat at most 2–3 portions per week; classification 6+ / 4–5 / 0–3 groups: practice rule','Pyramide alimentaire suisse 2024 (SSN/OSAV), viande au maximum 2–3 portions par semaine ; classement 6+ / 4–5 / 0–3 groupes : règle pratique'],
'Schwindel/Bewusstlosigkeit':['dizziness/loss of consciousness','vertiges/perte de connaissance'],
'Taillenumfang (cm)':['Waist circumference (cm)','Tour de taille (cm)'],
'Taillenumfang um 3 cm senken':['Reduce waist circumference by 3 cm','Réduire le tour de taille de 3 cm'],
'Täglich 5 Portionen Gemüse und Früchte':['5 portions of vegetables and fruit daily','5 portions de légumes et fruits par jour'],
'Unterschrift mit dem Finger':['Sign with your finger','Signature avec le doigt'],
'Verlierst du wegen Schwindel das Gleichgewicht oder warst du in den letzten 12 Monaten bewusstlos?':['Do you lose your balance because of dizziness or have you lost consciousness in the last 12 months?','Perds-tu l’équilibre à cause de vertiges ou as-tu perdu connaissance au cours des 12 derniers mois ?'],
'Vorher':['Before','Avant'],
'Vorschläge aus der Auswertung – antippen zum Übernehmen:':['Suggestions from the evaluation – tap to use:','Propositions issues de l’évaluation – touche pour reprendre :'],
'WHO-5 (Topp et al. 2015): über 50 gut, bis 50 im Gespräch nachfragen, bis 28 Hinweis auf eine Depression – Fachperson empfehlen':['WHO-5 (Topp et al. 2015): above 50 good, up to 50 follow up in conversation, up to 28 sign of depression – recommend a professional','WHO-5 (Topp et al. 2015) : au-dessus de 50 bon, jusqu’à 50 en parler, jusqu’à 28 signe de dépression – recommander un·e spécialiste'],
'WHO-5 {0}/100':['WHO-5 {0}/100','WHO-5 {0}/100'],
'Was das heisst':['What it means','Ce que cela signifie'],
'Was ist deine grösste Hürde?':['What is your biggest obstacle?','Quel est ton plus grand obstacle ?'],
'Wasser, ungesüsster Tee · Richtwert 1–2 Liter':['Water, unsweetened tea · guideline 1–2 litres','Eau, thé non sucré · repère 1–2 litres'],
'Welche Medikamente (Name, Dosis)?':['Which medication (name, dose)?','Quels médicaments (nom, dose) ?'],
'Weniger Alkohol pro Anlass schützt deine Gesundheit.':['Less alcohol per occasion protects your health.','Moins d’alcool par occasion protège ta santé.'],
'Wie oft hattest du im letzten Monat …':['In the last month, how often have you …','Au cours du dernier mois, combien de fois as-tu …'],
'Wir berücksichtigen deine Angaben im Training und messen den Blutdruck nochmals.':['We take your information into account in training and measure your blood pressure again.','Nous tenons compte de tes informations à l’entraînement et mesurons à nouveau ta tension.'],
'Wohlbefinden sehr tief angegeben.':['Very low well-being reported.','Bien-être indiqué comme très bas.'],
'Zu wenig Schlaf bremst Erholung und Fortschritt – ein Schlafprotokoll hilft.':['Too little sleep slows recovery and progress – a sleep diary helps.','Trop peu de sommeil freine la récupération et les progrès – un journal du sommeil aide.'],
'Zuerst ein Datum wählen.':['Choose a date first.','Choisis d’abord une date.'],
'Zwei alkoholfreie Tage mehr pro Woche':['Two more alcohol-free days per week','Deux jours sans alcool de plus par semaine'],
'Zwei feste Erholungszeiten pro Woche':['Two fixed recovery times per week','Deux moments de récupération fixes par semaine'],
'ab und zu':['some of the time','de temps en temps'],
'chronische Erkrankung':['chronic condition','maladie chronique'],
'dann sehen wir, was sich verändert hat.':['then we will see what has changed.','nous verrons alors ce qui a changé.'],
'die ganze Zeit':['all of the time','tout le temps'],
'etwas mehr als die Hälfte der Zeit':['more than half of the time','plus de la moitié du temps'],
'etwas weniger als die Hälfte der Zeit':['less than half of the time','moins de la moitié du temps'],
'fast nie':['almost never','presque jamais'],
'meistens':['most of the time','la plupart du temps'],
'nur unter ärztlicher Aufsicht':['only under medical supervision','uniquement sous surveillance médicale'],
'schwanger/Operation':['pregnant/surgery','enceinte/opération'],
'sehr oft':['very often','très souvent'],
'ziemlich oft':['fairly often','assez souvent'],
'zu keinem Zeitpunkt':['at no time','jamais'],
'Öle und Fette (Esslöffel)':['Oils and fats (tablespoons)','Huiles et matières grasses (cuillères à soupe)'],
'… Zuversicht, deine persönlichen Probleme bewältigen zu können?':['… felt confident about your ability to handle your personal problems?','… été confiant·e dans ta capacité à gérer tes problèmes personnels ?'],
'… das Gefühl, dass sich die Dinge zu deinen Gunsten entwickeln?':['… felt that things were going your way?','… eu le sentiment que les choses allaient comme tu le voulais ?'],
'… das Gefühl, dass sich die Schwierigkeiten so häufen, dass du sie nicht mehr bewältigen kannst?':['… felt difficulties were piling up so high that you could not overcome them?','… eu le sentiment que les difficultés s’accumulaient au point de ne plus pouvoir les surmonter ?'],
'… das Gefühl, wichtige Dinge in deinem Leben nicht beeinflussen zu können?':['… felt that you were unable to control the important things in your life?','… eu le sentiment de ne pas pouvoir contrôler les choses importantes de ta vie ?'],
'… habe ich mich beim Aufwachen frisch und ausgeruht gefühlt.':['… I woke up feeling fresh and rested.','… je me suis réveillé·e frais/fraîche et reposé·e.'],
'… habe ich mich energisch und aktiv gefühlt.':['… I have felt active and vigorous.','… je me suis senti·e actif/active et énergique.'],
'… habe ich mich ruhig und entspannt gefühlt.':['… I have felt calm and relaxed.','… je me suis senti·e calme et tranquille.'],
'… war ich froh und guter Laune.':['… I have felt cheerful and in good spirits.','… je me suis senti·e bien et de bonne humeur.'],
'… war mein Alltag voller Dinge, die mich interessieren.':['… my daily life has been filled with things that interest me.','… ma vie quotidienne a été remplie de choses intéressantes.'],
'Wie oft bist du müde?':['How often are you tired?','À quelle fréquence es-tu fatigué·e ?'],
'Wie oft bist du körperlich erschöpft?':['How often are you physically exhausted?','À quelle fréquence es-tu épuisé·e physiquement ?'],
'Wie oft bist du emotional erschöpft?':['How often are you emotionally exhausted?','À quelle fréquence es-tu épuisé·e émotionnellement ?'],
'Wie oft denkst du: «Ich kann nicht mehr»?':['How often do you think: «I can’t take it anymore»?','À quelle fréquence penses-tu : « Je n’en peux plus » ?'],
'Wie oft fühlst du dich ausgelaugt?':['How often do you feel worn out?','À quelle fréquence te sens-tu vidé·e ?'],
'Wie oft fühlst du dich schwach und anfällig für Krankheiten?':['How often do you feel weak and susceptible to illness?','À quelle fréquence te sens-tu faible et sensible aux maladies ?'],
'Blutdruck':['Blood pressure','Tension artérielle'],
'Taille zu Grösse':['Waist-to-height','Tour de taille / taille'],
"Essgewohnheiten":["Eating habits","Habitudes alimentaires"],
"Wie und wo du isst – hilft, Empfehlungen alltagstauglich zu machen.":["How and where you eat – helps to make recommendations practical.","Comment et où tu manges – aide à rendre les recommandations applicables au quotidien."],
"Bitte so genau beantworten, wie es geht. Es gibt keine richtigen oder falschen Antworten.":["Please answer as precisely as you can. There are no right or wrong answers.", "Merci de répondre aussi précisément que possible. Il n’y a pas de bonnes ou de mauvaises réponses."],
"Damit Tests und Training für dich sicher sind.":["So that tests and training are safe for you.", "Pour que les tests et l’entraînement soient sûrs pour toi."],
"Supplemente (z. B. Protein, Vitamin D, Magnesium)":["Supplements (e.g. protein, vitamin D, magnesium)", "Compléments (p. ex. protéines, vitamine D, magnésium)"],
"Zeigt, wie nahe du an den Bewegungsempfehlungen bist.":["Shows how close you are to the activity guidelines.", "Montre à quel point tu es proche des recommandations d’activité."],
"Schritte pro Tag (ungefähr)":["Steps per day (approx.)", "Pas par jour (env.)"],
"unter 5000":["under 5,000", "moins de 5000"],
"5000–8000":["5,000–8,000", "5000–8000"],
"8000–12000":["8,000–12,000", "8000–12000"],
"über 12000":["over 12,000", "plus de 12000"],
"Grob schätzen reicht – genauer wird es im Ernährungsprotokoll.":["A rough estimate is enough – the food diary gives more detail.", "Une estimation suffit – le journal alimentaire est plus précis."],
"Mahlzeiten pro Tag":["Meals per day", "Repas par jour"],
"4 oder mehr":["4 or more", "4 ou plus"],
"Isst du ungefähr zu regelmässigen Zeiten?":["Do you eat at roughly regular times?", "Manges-tu à des heures à peu près régulières ?"],
"Essen bei Stress oder Emotionen":["Eating when stressed or emotional", "Manger sous l’effet du stress ou des émotions"],
"möchte ich besprechen":["I’d like to discuss it", "j’aimerais en parler"],
"Kochst du selbst?":["Do you cook yourself?", "Cuisines-tu toi-même ?"],
"teilweise":["partly", "en partie"],
"Auswärts essen":["Eating out", "Manger à l’extérieur"],
"1–2× pro Woche":["1–2× per week", "1–2× par semaine"],
"3–5× pro Woche":["3–5× per week", "3–5× par semaine"],
"täglich":["daily", "tous les jours"],
"Verdauung":["Digestion", "Digestion"],
"regelmässig":["regular", "régulière"],
"unregelmässig":["irregular", "irrégulière"],
"Beschwerden":["complaints", "troubles"],
"Schlaf ist die Basis für Erholung und Trainingsfortschritt.":["Sleep is the basis for recovery and training progress.", "Le sommeil est la base de la récupération et des progrès."],
"Hohe Belastung bremst die Erholung.":["High stress slows recovery.", "Un stress élevé freine la récupération."],
"Wie es dir im Moment geht.":["How you are feeling right now.", "Comment tu te sens en ce moment."],
"Ehrliche Angaben helfen, passende Schritte zu finden.":["Honest answers help to find suitable steps.", "Des réponses honnêtes aident à trouver les bonnes étapes."],
"Konkret und messbar, jeweils mit Datum.":["Concrete and measurable, each with a date.", "Concrets et mesurables, chacun avec une date."],
"Was motiviert dich dabei?":["What motivates you?", "Qu’est-ce qui te motive ?"],
"Bereitschaft zur Veränderung":["Readiness to change", "Disposition au changement"],
"sehr hoch":["very high", "très élevée"],
"hoch":["high", "élevée"],
"mittel":["medium", "moyenne"],
"gering":["low", "faible"],
"9 · Alltag und Begleitung":["9 · Daily life and coaching", "9 · Quotidien et accompagnement"],
"Was im Alltag hilft oder bremst – und wie wir zusammenarbeiten.":["What helps or holds you back in daily life – and how we work together.", "Ce qui aide ou freine au quotidien – et comment nous travaillons ensemble."],
"Beruf / Alltag, Arbeitszeiten (Schicht?)":["Job / daily routine, working hours (shifts?)", "Profession / quotidien, horaires (travail posté ?)"],
"Was erwartest du von der Begleitung?":["What do you expect from the coaching?", "Qu’attends-tu de l’accompagnement ?"],
"Check-in gewünscht":["Preferred check-in", "Suivi souhaité"],
"wöchentlich":["weekly", "chaque semaine"],
"alle 2 Wochen":["every 2 weeks", "toutes les 2 semaines"],
"monatlich":["monthly", "chaque mois"],
"Seit dem letzten Fragebogen ({0})":["Since the last questionnaire ({0})", "Depuis le dernier questionnaire ({0})"],
"besser: {0}":["better: {0}", "mieux : {0}"],
"schlechter: {0}":["worse: {0}", "moins bien : {0}"],
"Alle Bereiche unverändert.":["All areas unchanged.", "Tous les domaines inchangés."],
"Die 3 wichtigsten Schritte":["The 3 most important steps", "Les 3 étapes les plus importantes"],
"Vorschlag aus der Ampel – im Gespräch anpassen und speichern.":["Suggested from the traffic light – adjust together and save.", "Proposition issue du feu – adapter ensemble puis enregistrer."],
"Schritt":["Step", "Étape"],
"Retest am":["Retest on", "Retest le"],
"Schritte und Retest speichern":["Save steps and retest", "Enregistrer étapes et retest"],
"Schritte und Retest gespeichert":["Steps and retest saved", "Étapes et retest enregistrés"],
"Vereinbarte Schritte":["Agreed steps", "Étapes convenues"],
"Retest am {0}":["Retest on {0}", "Retest le {0}"],
'Bitte prüfen – möglich sind {0} bis {1}.':['Please check – possible values are {0} to {1}.','Veuillez vérifier – valeurs possibles : {0} à {1}.'],'letztes Mal: {0}':['last time: {0}','la dernière fois : {0}'],'Lebensstil-Check abgeschlossen':['Lifestyle check completed','Bilan mode de vie terminé'],'Nächste Schritte':['Next steps','Prochaines étapes'],'Starten':['Start','Démarrer'],'Keine Vertiefung nötig – alles im Richtwert oder ohne Angabe.':['No further protocol needed – everything within the guideline or not stated.','Aucun approfondissement nécessaire – tout est dans la norme ou non renseigné.'],'Ganze Auswertung':['Full evaluation','Évaluation complète'],'Zur Übersicht':['To the overview','Vers l’aperçu'],'Kunden-Modus':['Client mode','Mode client'],'Kunden-Modus beenden':['End client mode','Quitter le mode client'],'Die Kundin oder der Kunde füllt selbst aus. Ampel erst am Schluss.':['The client fills it in themselves. Traffic lights only at the end.','La cliente ou le client remplit seul·e. Feux seulement à la fin.'],'Handy der Kundin oder dem Kunden geben: grosse Schrift, ohne Hinweise für Trainer/innen.':['Hand the phone to the client: large text, no notes for trainers.','Donner le téléphone à la cliente ou au client : grand texte, sans remarques pour l’entraîneur.'],
'Weiter':['Next','Suivant'],'Überspringen':['Skip','Passer'],'Neu beginnen':['Start over','Recommencer'],'Schritt {0} von {1}':['Step {0} of {1}','Étape {0} sur {1}'],'Angefangener Check vom {0} – hier geht es weiter.':['Check started on {0} – continue here.','Bilan commencé le {0} – reprenez ici.'],
'Speichern nicht möglich (Speicher voll?)':['Could not save (storage full?)','Enregistrement impossible (mémoire pleine ?)'],
'PDF grösser als 5 MB':['PDF larger than 5 MB','PDF de plus de 5 Mo'],
'Datei nicht lesbar':['File cannot be read','Fichier illisible'],
'Bild nicht lesbar':['Image cannot be read','Image illisible'],
'Gemüse und Früchte':['Vegetables and fruit','Légumes et fruits'],
'Gemüse, Früchte':['Vegetables, fruit','Légumes, fruits'],
'Portionen à 120 g':['portions of 120 g','portions de 120 g'],
'5 Portionen (3 Gemüse, 2 Früchte)':['5 portions (3 vegetables, 2 fruit)','5 portions (3 de légumes, 2 de fruits)'],
'Getreide, Kartoffeln, Hülsenfrüchte':['Grains, potatoes, pulses','Céréales, pommes de terre, légumineuses'],
'Getreide, Kartoffeln':['Grains, potatoes','Céréales, pommes de terre'],
'Portionen':['portions','portions'],
'3 Portionen, ½ Vollkorn':['3 portions, ½ wholegrain','3 portions, ½ complètes'],
'Milch und Milchprodukte':['Milk and dairy products','Lait et produits laitiers'],
'Milchprodukte':['Dairy products','Produits laitiers'],
'Portionen (2 dl Milch, 150–200 g Joghurt, 30 g Käse)':['portions (2 dl milk, 150–200 g yoghurt, 30 g cheese)','portions (2 dl de lait, 150–200 g de yogourt, 30 g de fromage)'],
'2–3 Portionen':['2–3 portions','2–3 portions'],
'Proteinlieferant (Hülsenfrüchte, Tofu, Eier, Fleisch, Fisch)':['Protein source (pulses, tofu, eggs, meat, fish)','Source de protéines (légumineuses, tofu, œufs, viande, poisson)'],
'Proteinlieferant':['Protein source','Source de protéines'],
'1 Portion':['1 portion','1 portion'],
'Nüsse, Samen':['Nuts, seeds','Noix, graines'],
'Nüsse (Handvoll)':['Nuts (handful)','Noix (poignée)'],
'Handvoll (15–30 g)':['handful (15–30 g)','poignée (15–30 g)'],
'1 kleine Handvoll':['1 small handful','1 petite poignée'],
'Süsses, süsse Getränke, salzige Snacks':['Sweets, sweet drinks, salty snacks','Sucreries, boissons sucrées, snacks salés'],
'Süsses, Snacks':['Sweets, snacks','Sucreries, snacks'],
'0–1 Portion':['0–1 portion','0–1 portion'],
'Ungesüsste Getränke':['Unsweetened drinks','Boissons non sucrées'],
'Getränke (Liter)':['Drinks (litres)','Boissons (litres)'],
'Liter':['litres','litres'],
'1–2 Liter':['1–2 litres','1–2 litres'],
'1 · Gesundheit und Medizinisches':['1 · Health and medical','1 · Santé et aspects médicaux'],
'Geschlecht':['Sex','Sexe'],'Frau':['Woman','Femme'],'Mann':['Man','Homme'],'divers':['diverse','divers'],
'Bitte prüfen: {0} liegt ausserhalb des möglichen Bereichs.':['Please check: {0} is outside the possible range.','Veuillez vérifier : {0} est hors de la plage possible.'],
'Bitte prüfen: Qualität 0–10, Einschlafdauer bis 300 min, Wachphasen bis 30.':['Please check: quality 0–10, time to fall asleep up to 300 min, wake-ups up to 30.','Veuillez vérifier : qualité 0–10, endormissement jusqu’à 300 min, réveils jusqu’à 30.'],
'Jahrgang':['Year of birth','Année de naissance'],
'Hat Ihnen ein Arzt Bluthochdruck oder eine Herzkrankheit festgestellt?':['Has a doctor diagnosed you with high blood pressure or a heart condition?','Un médecin vous a-t-il diagnostiqué une hypertension ou une maladie cardiaque ?'],
'Diabetes, Lungen- oder Gelenkerkrankung?':['Diabetes, lung or joint disease?','Diabète, maladie pulmonaire ou articulaire ?'],
'Brustschmerz, Schwindel oder Ohnmacht bei Belastung?':['Chest pain, dizziness or fainting during exertion?','Douleur thoracique, vertiges ou évanouissement à l’effort ?'],
'Schwanger, kürzlich operiert oder verletzt?':['Pregnant, recent surgery or injury?','Enceinte, opération ou blessure récente ?'],
'Ärztliche Einschränkung für Sport?':['Medical restriction for sport?','Restriction médicale pour le sport ?'],
'Regelmässig Medikamente?':['Regular medication?','Médicaments réguliers ?'],
'Welche Medikamente (Name, Dosis)':['Which medication (name, dose)','Quels médicaments (nom, dose)'],
'Blutdruck oben (mmHg)':['Blood pressure systolic (mmHg)','Tension systolique (mmHg)'],
'Blutdruck unten (mmHg)':['Blood pressure diastolic (mmHg)','Tension diastolique (mmHg)'],
'Ruhepuls (/min)':['Resting heart rate (/min)','Pouls au repos (/min)'],
'Grösse (cm)':['Height (cm)','Taille (cm)'],
'Gewicht (kg)':['Weight (kg)','Poids (kg)'],
'Taille (cm)':['Waist (cm)','Tour de taille (cm)'],
'2 · Bewegung':['2 · Physical activity','2 · Activité physique'],
'Moderat (min/Woche)':['Moderate (min/week)','Modérée (min/semaine)'],
'Intensiv (min/Woche)':['Vigorous (min/week)','Intense (min/semaine)'],
'Krafttraining (×/Woche)':['Strength training (×/week)','Renforcement (×/semaine)'],
'Sitzen (h/Tag)':['Sitting (h/day)','Position assise (h/jour)'],
'3 · Ernährung (Portionen pro Tag)':['3 · Nutrition (portions per day)','3 · Alimentation (portions par jour)'],
'Ernährungsform':['Diet','Type d’alimentation'],
'gemischt':['mixed','omnivore'],'vegetarisch':['vegetarian','végétarienne'],'vegan':['vegan','végane'],'andere':['other','autre'],
'Allergien / Unverträglichkeiten':['Allergies / intolerances','Allergies / intolérances'],
'4 · Schlaf':['4 · Sleep','4 · Sommeil'],
'Schlaf pro Nacht (h)':['Sleep per night (h)','Sommeil par nuit (h)'],
'Schlafqualität (0 = sehr schlecht, 10 = sehr gut)':['Sleep quality (0 = very poor, 10 = very good)','Qualité du sommeil (0 = très mauvaise, 10 = très bonne)'],
'Erholt beim Aufwachen':['Rested on waking','Reposé·e au réveil'],
'5 · Stress und Erholung':['5 · Stress and recovery','5 · Stress et récupération'],
'Stress im Alltag (0 = keiner, 10 = sehr hoch)':['Everyday stress (0 = none, 10 = very high)','Stress au quotidien (0 = aucun, 10 = très élevé)'],
'Erholung (0 = keine, 10 = sehr gut)':['Recovery (0 = none, 10 = very good)','Récupération (0 = aucune, 10 = très bonne)'],
'6 · Wohlbefinden':['6 · Well-being','6 · Bien-être'],
'Stimmung':['Mood','Humeur'],
'Energie im Alltag':['Everyday energy','Énergie au quotidien'],
'7 · Genussmittel':['7 · Tobacco, alcohol, caffeine','7 · Tabac, alcool, caféine'],
'Rauchen':['Smoking','Tabac'],
'Zigaretten pro Tag':['Cigarettes per day','Cigarettes par jour'],
'Alkohol (Tage/Woche)':['Alcohol (days/week)','Alcool (jours/semaine)'],
'Gläser pro Trinktag':['Drinks per drinking day','Verres par jour de consommation'],
'Kaffee/Energy pro Tag':['Coffee/energy drinks per day','Café/boissons énergisantes par jour'],
'8 · Ziele':['8 · Goals','8 · Objectifs'],
'Kurzfristig (bis 4 Wochen)':['Short term (up to 4 weeks)','Court terme (jusqu’à 4 semaines)'],
'Mittelfristig (bis zum Retest, 8–12 Wochen)':['Medium term (until the retest, 8–12 weeks)','Moyen terme (jusqu’au retest, 8–12 semaines)'],
'Langfristig (6–12 Monate)':['Long term (6–12 months)','Long terme (6–12 mois)'],
'9 · Rahmen':['9 · Circumstances','9 · Conditions'],
'Motivation':['Motivation','Motivation'],
'Zeit für Bewegung (h/Woche)':['Time for exercise (h/week)','Temps pour bouger (h/semaine)'],
'Grösste Hürde':['Biggest obstacle','Plus grand obstacle'],
'Einverstanden, dass diese Gesundheitsangaben im Kundenprofil gespeichert werden (Unterschrift auf dem Papier bzw. mündlich bestätigt).':['Agrees that this health information is stored in the client profile (signed on paper or confirmed verbally).','D’accord que ces données de santé soient enregistrées dans le profil client (signature sur papier ou confirmation orale).'],
'Frühstück':['Breakfast','Petit-déjeuner'],'Znüni':['Mid-morning snack','Collation du matin'],'Mittagessen':['Lunch','Dîner (midi)'],'Zvieri':['Afternoon snack','Goûter'],'Abendessen':['Dinner','Souper'],'Später / Snacks':['Later / snacks','Plus tard / snacks'],'Getränke über den Tag':['Drinks during the day','Boissons de la journée'],
'Arbeit / Ausbildung':['Work / training','Travail / formation'],'Zeitdruck':['Time pressure','Pression du temps'],'Familie, Beziehung':['Family, relationship','Famille, couple'],'Finanzen':['Finances','Finances'],'Gesundheit':['Health','Santé'],'Training / Wettkampf':['Training / competition','Entraînement / compétition'],
'Ich will alles perfekt machen.':['I want to do everything perfectly.','Je veux tout faire parfaitement.'],
'Ich kann schlecht Nein sagen.':['I find it hard to say no.','J’ai du mal à dire non.'],
'Ich mache alles lieber selbst.':['I prefer to do everything myself.','Je préfère tout faire moi-même.'],
'Ich mache mir viele Sorgen, was schiefgehen könnte.':['I worry a lot about what could go wrong.','Je m’inquiète beaucoup de ce qui pourrait mal tourner.'],
'Ich traue mir zu wenig zu.':['I don’t trust myself enough.','Je ne me fais pas assez confiance.'],
'Körper (Verspannung, Herzklopfen, Schlaf)':['Body (tension, palpitations, sleep)','Corps (tensions, palpitations, sommeil)'],
'Gedanken (Grübeln, Konzentration)':['Thoughts (brooding, concentration)','Pensées (ruminations, concentration)'],
'Gefühle (gereizt, niedergeschlagen)':['Feelings (irritable, low)','Émotions (irritable, abattu·e)'],
'Verhalten (mehr essen, weniger Bewegung, Rückzug)':['Behaviour (eating more, moving less, withdrawing)','Comportement (manger plus, bouger moins, repli)'],
'Wie oft bist du müde?':['How often do you feel tired?','À quelle fréquence êtes-vous fatigué·e ?'],
'Wie oft bist du körperlich erschöpft?':['How often are you physically exhausted?','À quelle fréquence êtes-vous physiquement épuisé·e ?'],
'Wie oft bist du emotional erschöpft?':['How often are you emotionally exhausted?','À quelle fréquence êtes-vous émotionnellement épuisé·e ?'],
'Wie oft denkst du: «Ich kann nicht mehr»?':['How often do you think: «I can’t take it anymore»?','À quelle fréquence pensez-vous : «Je n’en peux plus» ?'],
'Wie oft fühlst du dich ausgelaugt?':['How often do you feel worn out?','À quelle fréquence vous sentez-vous vidé·e ?'],
'Wie oft fühlst du dich schwach und anfällig für Krankheiten?':['How often do you feel weak and susceptible to illness?','À quelle fréquence vous sentez-vous faible et vulnérable aux maladies ?'],
'immer':['always','toujours'],'oft':['often','souvent'],'manchmal':['sometimes','parfois'],'selten':['seldom','rarement'],'nie':['never / almost never','jamais'],
'Lebensstil-Fragebogen':['Lifestyle questionnaire','Questionnaire mode de vie'],'Ernährungsprotokoll':['Food diary','Journal alimentaire'],'Schlafprotokoll':['Sleep diary','Journal du sommeil'],'Stressprotokoll':['Stress diary','Journal du stress'],
'im Richtwert':['within guideline','dans la norme'],'Verbesserung möglich':['room for improvement','amélioration possible'],'Schwerpunkt':['focus','priorité'],
'Diabetes/Lunge/Gelenk':['diabetes/lung/joint','diabète/poumons/articulations'],'schwanger/OP/Verletzung':['pregnant/surgery/injury','grossesse/opération/blessure'],'Medikamente':['medication','médicaments'],'Bluthochdruck/Herz':['high blood pressure/heart','hypertension/cœur'],'Beschwerden bei Belastung':['symptoms during exertion','symptômes à l’effort'],'ärztliche Einschränkung':['medical restriction','restriction médicale'],
'Blutdruck {0}/{1} mmHg':['Blood pressure {0}/{1} mmHg','Tension {0}/{1} mmHg'],
'Ruhepuls {0}':['Resting HR {0}','Pouls au repos {0}'],
'Blutdruck unter 120/70 normal, 120–139/70–89 erhöht, ab 140/90 Bluthochdruck (ESC 2024, Einzelmessung)':['Blood pressure below 120/70 normal, 120–139/70–89 elevated, from 140/90 hypertension (ESC 2024, single measurement)','Tension inférieure à 120/70 normale, 120–139/70–89 élevée, dès 140/90 hypertension (ESC 2024, mesure unique)'],
'Vor intensivem Training oder Belastungstest ärztlich abklären.':['Get medical clearance before intense training or an exercise test.','Faire un bilan médical avant un entraînement intense ou un test d’effort.'],
'Beim Training berücksichtigen, Blutdruck bei der nächsten Messung wiederholen.':['Take into account in training; repeat blood pressure at the next measurement.','En tenir compte à l’entraînement, mesurer à nouveau la tension la prochaine fois.'],
'Taille {0} cm':['Waist {0} cm','Tour de taille {0} cm'],
'Körper':['Body','Corps'],
'BMI 18,5–24,9 (WHO 2000); Taille Männer unter 94, Frauen unter 80 cm (WHO 2008)':['BMI 18.5–24.9 (WHO 2000); waist men below 94, women below 80 cm (WHO 2008)','IMC 18,5–24,9 (OMS 2000) ; tour de taille hommes moins de 94, femmes moins de 80 cm (OMS 2008)'],
' – über 65 J. nur grob':[' – over 65 years only a rough guide',' – au-delà de 65 ans seulement indicatif'],
'Ernährungsprotokoll und Ernährungsrechner; Verlauf mit Taille statt nur Gewicht.':['Food diary and nutrition calculator; track waist, not just weight.','Journal alimentaire et calculateur nutritionnel ; suivre le tour de taille, pas seulement le poids.'],
'halten':['maintain','maintenir'],
'{0} min/Woche (moderat + 2 × intensiv)':['{0} min/week (moderate + 2 × vigorous)','{0} min/semaine (modérée + 2 × intense)'],
'Kraft {0}×/Woche':['Strength {0}×/week','Renforcement {0}×/semaine'],
'Sitzen {0} h/Tag':['Sitting {0} h/day','Assis·e {0} h/jour'],
'Bewegung':['Physical activity','Activité physique'],
'150–300 min moderat oder 75–150 min intensiv pro Woche, Kraft an 2 Tagen (WHO 2020); Grenze 75 min für «Schwerpunkt»: Praxisregel':['150–300 min moderate or 75–150 min vigorous per week, strength on 2 days (WHO 2020); 75 min threshold for «focus»: practice rule','150–300 min d’activité modérée ou 75–150 min intense par semaine, renforcement 2 jours (OMS 2020) ; seuil de 75 min pour «priorité» : règle pratique'],
'Klein starten: 3× 20–30 min zügig gehen; Ausdauertest als Ausgangswert (z. B. UKK-Walkingtest).':['Start small: brisk walking 3× 20–30 min; endurance test as a baseline (e.g. UKK walk test).','Commencer petit : 3× 20–30 min de marche rapide ; test d’endurance comme point de départ (p. ex. test de marche UKK).'],
'Bewegungszeit schrittweise auf 150 min steigern':['Gradually increase activity time to 150 min','Augmenter progressivement le temps d’activité à 150 min'],
'Krafttraining an 2 Tagen pro Woche':['Strength training on 2 days per week','Renforcement 2 jours par semaine'],
'; langes Sitzen unterbrechen':['; break up long periods of sitting','; interrompre les longues périodes assises'],
'Ernährung':['Nutrition','Alimentation'],
'{0} von {1} Gruppen im Richtwert':['{0} of {1} groups within guideline','{0} groupes sur {1} dans la norme'],
' · offen: ':[' · open: ',' · à travailler : '],
'Lebensmittelpyramide BLV/SGE; Einteilung 6–7 / 4–5 / 0–3 Gruppen: Praxisregel':['Swiss food pyramid FSVO/SSN; grading 6–7 / 4–5 / 0–3 groups: practice rule','Pyramide alimentaire OSAV/SSN ; classement 6–7 / 4–5 / 0–3 groupes : règle pratique'],
'Ernährungsprotokoll 3 Tage; danach höchstens 3 Schritte.':['Food diary for 3 days; then at most 3 steps.','Journal alimentaire 3 jours ; ensuite 3 étapes au maximum.'],
'Schlaf':['Sleep','Sommeil'],
'{0} h pro Nacht':['{0} h per night','{0} h par nuit'],
'Qualität {0}/10':['Quality {0}/10','Qualité {0}/10'],
'7 h und mehr (Watson et al. 2015); unter 6 h und Qualität bis 4: Praxisregel':['7 h or more (Watson et al. 2015); below 6 h and quality up to 4: practice rule','7 h ou plus (Watson et al. 2015) ; moins de 6 h et qualité jusqu’à 4 : règle pratique'],
'Schlafprotokoll 7–14 Tage.':['Sleep diary for 7–14 days.','Journal du sommeil 7–14 jours.'],
'Stress':['Stress','Stress'],
'Stress {0}/10':['Stress {0}/10','Stress {0}/10'],
'Erholung {0}/10':['Recovery {0}/10','Récupération {0}/10'],
'Praxisregel: bis 4 / 5–6 / ab 7; Erholung bis 3 mindestens gelb':['Practice rule: up to 4 / 5–6 / from 7; recovery up to 3 at least yellow','Règle pratique : jusqu’à 4 / 5–6 / dès 7 ; récupération jusqu’à 3 au moins jaune'],
'Stressprotokoll (Stress-Ampel und Burnout-Test).':['Stress diary (stress traffic light and burnout test).','Journal du stress (feu du stress et test de burnout).'],
'Wohlbefinden':['Well-being','Bien-être'],
'Stimmung {0}/10':['Mood {0}/10','Humeur {0}/10'],
'Energie {0}/10':['Energy {0}/10','Énergie {0}/10'],
'Praxisregel: Mittel ab 6 / 4–5,9 / unter 4':['Practice rule: mean from 6 / 4–5.9 / below 4','Règle pratique : moyenne dès 6 / 4–5,9 / moins de 4'],
'Im Gespräch nachfragen; bei anhaltender Niedergeschlagenheit Hausarzt/Hausärztin oder Fachperson. Stressprotokoll.':['Ask about it in conversation; if low mood persists, GP or specialist. Stress diary.','En parler lors de l’entretien ; si l’abattement persiste, médecin de famille ou spécialiste. Journal du stress.'],
'Im Verlauf beobachten.':['Monitor over time.','Observer l’évolution.'],
'raucht':['smokes','fume'],' ({0}/Tag)':[' ({0}/day)',' ({0}/jour)'],'rauchfrei':['non-smoker','non-fumeur·euse'],'kein Alkohol':['no alcohol','pas d’alcool'],
'Alkohol {0} Tage/Woche':['Alcohol {0} days/week','Alcool {0} jours/semaine'],
', {0} Gläser':[', {0} drinks',', {0} verres'],
'Kaffee/Energy {0}/Tag':['Coffee/energy {0}/day','Café/énergisant {0}/jour'],
'Genussmittel':['Tobacco, alcohol, caffeine','Tabac, alcool, caféine'],
'Rauchfrei; Alkohol: weniger ist besser (EKSN 2026); Rauschtrinken ab 4 (Frauen) / 5 (Männer) Gläsern (BAG); Grenze gelb: Praxisregel':['Smoke-free; alcohol: less is better (EKSN 2026); binge drinking from 4 (women) / 5 (men) drinks (FOPH); yellow threshold: practice rule','Sans tabac ; alcool : moins, c’est mieux (CFANT 2026) ; consommation ponctuelle excessive dès 4 (femmes) / 5 (hommes) verres (OFSP) ; seuil jaune : règle pratique'],
'Rauchstopp ansprechen (Rauchstopplinie 0848 000 181).':['Raise quitting smoking (Swiss quitline 0848 000 181).','Aborder l’arrêt du tabac (ligne stop-tabac 0848 000 181).'],
'Rauschtrinken ansprechen.':['Raise binge drinking.','Aborder la consommation excessive.'],
'Alkoholfreie Tage einbauen.':['Build in alcohol-free days.','Prévoir des jours sans alcool.'],
'Ärztliche Abklärung':['Medical check-up','Bilan médical'],
'vor intensivem Training oder Belastungstest':['before intense training or an exercise test','avant un entraînement intense ou un test d’effort'],
'7–14 Tage, jeden Morgen eintragen':['7–14 days, fill in every morning','7–14 jours, remplir chaque matin'],
'Stress-Ampel und Burnout-Test (CBI)':['Stress traffic light and burnout test (CBI)','Feu du stress et test de burnout (CBI)'],
', dazu Teil C (Ruhepuls/HRV)':[', plus part C (resting HR/HRV)',', avec la partie C (pouls au repos/VFC)'],
'3 Tage (2 Werktage, 1 Wochenendtag), danach Ernährungsrechner':['3 days (2 weekdays, 1 weekend day), then nutrition calculator','3 jours (2 jours de semaine, 1 jour de week-end), puis calculateur nutritionnel'],
'Ausdauertest':['Endurance test','Test d’endurance'],
'als Ausgangswert, z. B. UKK-Walkingtest':['as a baseline, e.g. UKK walk test','comme point de départ, p. ex. test de marche UKK'],
'Koffein nach 14 Uhr':['Caffeine after 2 pm','Caféine après 14 h'],'Alkohol':['Alcohol','Alcool'],'Training am Abend':['Evening training','Entraînement le soir'],
'{0}: Qualität im Mittel {1} Punkte ({2} Nächte)':['{0}: quality on average {1} points ({2} nights)','{0} : qualité en moyenne {1} points ({2} nuits)'],
'Bettzeit schwankt um ± {0} min – regelmässige Zeiten helfen.':['Bedtime varies by ± {0} min – regular times help.','L’heure du coucher varie de ± {0} min – des horaires réguliers aident.'],
'Belastungen':['Stressors','Contraintes'],'Eigener Druck':['Self-imposed pressure','Pression personnelle'],'Reaktionen':['Reactions','Réactions'],
'Ja':['Yes','Oui'],'Nein':['No','Non'],'ja':['yes','oui'],'nein':['no','non'],
'bis':['by','d’ici'],
'Erfassung':['Entry','Saisie'],'Datum':['Date','Date'],
'In der App ausgefüllt':['Filled in in the app','Rempli dans l’app'],'Papier abgetippt':['Typed from paper','Recopié du papier'],
'Werte vom Papier Zeile für Zeile übertragen (gleiche Reihenfolge wie auf dem Blatt). Foto oder Scan als Beleg anhängen.':['Transfer the values from the paper line by line (same order as on the sheet). Attach a photo or scan as a record.','Reporter les valeurs du papier ligne par ligne (même ordre que sur la feuille). Joindre une photo ou un scan comme justificatif.'],
'Foto/Scan anhängen':['Attach photo/scan','Joindre photo/scan'],'Foto ansehen':['View photo','Voir la photo'],
'Kunden-Nr.':['Client no.','N° client'],
'Speichern und auswerten':['Save and evaluate','Enregistrer et évaluer'],'Abbrechen':['Cancel','Annuler'],'Löschen':['Delete','Supprimer'],'Wirklich löschen?':['Really delete?','Vraiment supprimer ?'],
'Person':['Person','Personne'],'Aus der Kundenkartei':['From client list','Depuis la liste des clients'],'– wählen –':['– choose –','– choisir –'],'Oder neu (Name)':['Or new (name)','Ou nouveau (nom)'],'z. B. M. Muster':['e.g. M. Smith','p. ex. M. Exemple'],'Neu anlegen':['Create','Créer'],
'{0} (nur Lebensstil)':['{0} (lifestyle only)','{0} (mode de vie seulement)'],
'Person wählen. Die Kunden-Nr. kommt auf die Papier-Protokolle, damit ein hochgeladenes Blatt der richtigen Person zugeordnet wird.':['Choose a person. The client number is printed on the paper diaries so that an uploaded sheet is assigned to the right person.','Choisis une personne. Le n° client figure sur les journaux papier afin qu’une feuille téléversée soit attribuée à la bonne personne.'],
'Stand Lebensstil {0}':['Lifestyle as of {0}','Mode de vie au {0}'],
'Zuletzt {0} · {1}×':['Last {0} · {1}×','Dernière fois {0} · {1}×'],'noch nicht erfasst':['not recorded yet','pas encore saisi'],
'In der App':['In the app','Dans l’app'],'Papier abtippen':['Type from paper','Recopier le papier'],
'Alle Einträge':['All entries','Toutes les entrées'],'Protokoll':['Diary','Journal'],'Quelle':['Source','Source'],'Papier':['Paper','Papier'],'App':['App','App'],'Ansehen':['View','Voir'],' · {0} Foto':[' · {0} photo',' · {0} photo'],
'Noch keine Einträge.':['No entries yet.','Pas encore d’entrées.'],
'Für {0} · Nr. {1}':['For {0} · No. {1}','Pour {0} · n° {1}'],'Leer · Person wählen':['Blank · choose a person','Vierge · choisir une personne'],
'Ausfüllen, Foto hochladen – der QR-Code ordnet das Blatt zu.':['Fill in, upload a photo – the QR code assigns the sheet.','Remplir, téléverser une photo – le code QR attribue la feuille.'],
'Alle':['All','Tous'],'Keine':['None','Aucun'],'{0} Seiten':['{0} pages','{0} pages'],'1 Seite':['1 page','1 page'],
'{0} Blätter drucken · {1} Seiten':['Print {0} sheets · {1} pages','Imprimer {0} feuilles · {1} pages'],'1 Blatt drucken · {0} Seiten':['Print 1 sheet · {0} pages','Imprimer 1 feuille · {0} pages'],'1 Blatt drucken · 1 Seite':['Print 1 sheet · 1 page','Imprimer 1 feuille · 1 page'],'Blatt wählen':['Choose a sheet','Choisir une feuille'],
'Gedrückt halten = Vorschau':['Press and hold = preview','Appui long = aperçu'],
'Bewegung, Ernährung, Schlaf, Stress':['Activity, nutrition, sleep, stress','Activité, alimentation, sommeil, stress'],
'3 Tage alles notieren, was gegessen wird':['Note everything eaten for 3 days','Noter tout ce qui est mangé pendant 3 jours'],
'7 Nächte: Schlaf und Erholung':['7 nights: sleep and recovery','7 nuits : sommeil et récupération'],
'Belastung und Erholung im Alltag':['Strain and recovery in daily life','Charge et récupération au quotidien'],
'Lebensstil-Bericht':['Lifestyle report','Rapport mode de vie'],'Papier-Vorlagen drucken':['Print paper templates','Imprimer les modèles papier'],'Ernährungsrechner':['Nutrition calculator','Calculateur nutritionnel'],
'Portionen pro Tag zählen':['Count portions per day','Compter les portions par jour'],
'Mahlzeiten auf dem Blatt durchgehen und pro Gruppe die Portionen zählen.':['Go through the meals on the sheet and count the portions per group.','Parcourir les repas sur la feuille et compter les portions par groupe.'],
'Pro Tag die Portionen je Gruppe eintragen.':['Enter the portions per group for each day.','Saisir les portions par groupe pour chaque jour.'],
'Portionen nach BLV/SGE: {0}.':['Portions according to FSVO/SSN: {0}.','Portions selon OSAV/SSN : {0}.'],
'Tag {0}':['Day {0}','Jour {0}'],'{0} von {1} beantwortet':['{0} of {1} answered','{0} sur {1} renseignés'],'Abschnitte':['Sections','Sections'],'Werktag':['Weekday','Jour de semaine'],'Wochenende':['Weekend','Week-end'],'Tag entfernen':['Remove day','Supprimer le jour'],
'Notiz (z. B. auffällige Mahlzeiten)':['Note (e.g. notable meals)','Remarque (p. ex. repas particuliers)'],'Tag hinzufügen':['Add day','Ajouter un jour'],
'Nächte':['Nights','Nuits'],
'K = Koffein nach 14 Uhr, A = Alkohol, T = Training am Abend. Schlafdauer = Aufstehen − ins Bett − Einschlafdauer (Schätzung, Wachzeiten in der Nacht sind nicht abgezogen).':['C = caffeine after 2 pm, A = alcohol, T = evening training. Sleep time = got up − went to bed − time to fall asleep (estimate, time awake at night is not subtracted).','C = caféine après 14 h, A = alcool, E = entraînement le soir. Durée du sommeil = lever − coucher − temps d’endormissement (estimation, les réveils nocturnes ne sont pas déduits).'],
'Nacht {0}':['Night {0}','Nuit {0}'],'Ins Bett':['To bed','Coucher'],'Eingeschlafen nach (min)':['Fell asleep after (min)','Endormi·e après (min)'],'Nachts wach (×)':['Awake at night (×)','Réveils nocturnes (×)'],'Aufgestanden':['Got up','Lever'],'Qualität 0–10':['Quality 0–10','Qualité 0–10'],
'Nacht entfernen':['Remove night','Supprimer la nuit'],'Nacht hinzufügen':['Add night','Ajouter une nuit'],
'K':['C','C'],'A':['A','A'],'T':['T','E'],
'Teil A: 0 = gar nicht, 1 = etwas, 2 = deutlich, 3 = stark (letzte 4 Wochen). Stress-Ampel nach dem Modell von Kaluza, eigene Aussagen.':['Part A: 0 = not at all, 1 = somewhat, 2 = clearly, 3 = strongly (last 4 weeks). Stress traffic light based on Kaluza’s model, own statements.','Partie A : 0 = pas du tout, 1 = un peu, 2 = nettement, 3 = fortement (4 dernières semaines). Feu du stress selon le modèle de Kaluza, énoncés propres.'],
'A1 · Belastungen':['A1 · Stressors','A1 · Contraintes'],'A2 · Eigener Druck':['A2 · Self-imposed pressure','A2 · Pression personnelle'],'A3 · Reaktionen':['A3 · Reactions','A3 · Réactions'],
'B · Burnout-Test (CBI, persönliches Burnout)':['B · Burnout test (CBI, personal burnout)','B · Test de burnout (CBI, burnout personnel)'],
'Kristensen et al. 2005 (frei verwendbar), eigene Übersetzung, nicht validiert.':['Kristensen et al. 2005 (free to use), English wording of the publication.','Kristensen et al. 2005 (libre d’utilisation), traduction propre, non validée.'],
'C · Erholung (optional, 7 Morgen, 5 min liegend)':['C · Recovery (optional, 7 mornings, 5 min lying down)','C · Récupération (facultatif, 7 matins, 5 min couché·e)'],
'Ruhepuls':['Resting HR','Pouls au repos'],'HRV (ms)':['HRV (ms)','VFC (ms)'],'Schlaf (h)':['Sleep (h)','Sommeil (h)'],'Erholt 0–10':['Rested 0–10','Reposé·e 0–10'],
'keine Angabe':['no data','pas de données'],
'{0} vom {1} · {2} · {3} ({4})':['{0} of {1} · {2} · {3} ({4})','{0} du {1} · {2} · {3} ({4})'],'in der App':['in the app','dans l’app'],
'Bereich':['Area','Domaine'],'Ergebnis':['Result','Résultat'],'Ampel':['Traffic light','Feu'],'Nächster Schritt':['Next step','Prochaine étape'],
'Empfohlene Vertiefung':['Recommended follow-up','Approfondissement recommandé'],'Keine – beim nächsten Kontakt Lebensstil kurz wiederholen.':['None – briefly repeat the lifestyle check at the next contact.','Aucun – répéter brièvement le mode de vie au prochain contact.'],
'Stimmung sehr tief angegeben.':['Very low mood reported.','Humeur très basse indiquée.'],
'Im Gespräch nachfragen. Bei Bedarf Hausarzt/Hausärztin; rund um die Uhr: Die Dargebotene Hand, Telefon 143.':['Ask about it in conversation. If needed, GP; around the clock in Switzerland: Die Dargebotene Hand, phone 143.','En parler lors de l’entretien. Si besoin, médecin de famille ; 24 h sur 24 : La Main Tendue, tél. 143.'],
'Gruppe':['Group','Groupe'],'Mittel':['Mean','Moyenne'],'Empfehlung':['Recommendation','Recommandation'],
'Die nächsten Schritte (höchstens 3)':['Next steps (at most 3)','Prochaines étapes (3 au maximum)'],
'{0}: im Mittel {1}, Empfehlung {2}.':['{0}: mean {1}, recommendation {2}.','{0} : en moyenne {1}, recommandation {2}.'],
'Alle Gruppen im Richtwert.':['All groups within guideline.','Tous les groupes dans la norme.'],
'Ampel: grün = Empfehlung erreicht, gelb = bis 1 Portion (Getränke 0,5 l) daneben, rot = mehr (Praxisregel). Energie und Protein: Ernährungsrechner.':['Traffic light: green = recommendation met, yellow = off by up to 1 portion (drinks 0.5 l), red = more (practice rule). Energy and protein: nutrition calculator.','Feu : vert = recommandation atteinte, jaune = écart jusqu’à 1 portion (boissons 0,5 l), rouge = davantage (règle pratique). Énergie et protéines : calculateur nutritionnel.'],
'Keine Portionen eingetragen.':['No portions entered.','Aucune portion saisie.'],
'{0} h Schlaf im Mittel':['{0} h sleep on average','{0} h de sommeil en moyenne'],
'({0} Nächte, kürzeste {1} h, längste {2} h) · Qualität im Mittel {3}/10 · Bettzeit ± {4} min':['({0} nights, shortest {1} h, longest {2} h) · quality on average {3}/10 · bedtime ± {4} min','({0} nuits, la plus courte {1} h, la plus longue {2} h) · qualité en moyenne {3}/10 · coucher ± {4} min'],
'Richtwert 7 h und mehr (Watson et al. 2015); unter 6 h rot: Praxisregel. Schlafdauer geschätzt.':['Guideline 7 h or more (Watson et al. 2015); below 6 h red: practice rule. Sleep time estimated.','Valeur de référence 7 h ou plus (Watson et al. 2015) ; moins de 6 h rouge : règle pratique. Durée du sommeil estimée.'],
'Auffälligkeiten':['Notable patterns','Particularités'],
'Bei starkem Schnarchen mit Atempausen oder dauernder Tagesmüdigkeit: ärztlich abklären.':['With heavy snoring with breathing pauses or constant daytime sleepiness: get a medical check.','En cas de ronflements forts avec pauses respiratoires ou de fatigue diurne permanente : consulter un médecin.'],
'Mindestens eine Nacht mit «ins Bett» und «aufgestanden» eintragen.':['Enter at least one night with «to bed» and «got up».','Saisir au moins une nuit avec «coucher» et «lever».'],
'Teil':['Part','Partie'],'{0} von 3':['{0} of 3','{0} sur 3'],' · <b>stärkster Bereich</b>':[' · <b>strongest area</b>',' · <b>domaine le plus marqué</b>'],
'Burnout (CBI)':['Burnout (CBI)','Burnout (CBI)'],'{0} von 100':['{0} of 100','{0} sur 100'],' · hoch (ab 50)':[' · high (from 50)',' · élevé (dès 50)'],
' · vorher {0} ({1})':[' · before {0} ({1})',' · avant {0} ({1})'],'besser':['better','mieux'],'schlechter':['worse','moins bien'],'gleich':['same','pareil'],
'mindestens 3 Antworten nötig':['at least 3 answers needed','au moins 3 réponses nécessaires'],
'Mittel {0} ± {1}, zuletzt {2}':['Mean {0} ± {1}, latest {2}','Moyenne {0} ± {1}, dernière {2}'],
'Mittel {0} ± {1} ms, zuletzt {2}':['Mean {0} ± {1} ms, latest {2}','Moyenne {0} ± {1} ms, dernière {2}'],
' · <b>ausserhalb ± 1 SD</b>':[' · <b>outside ± 1 SD</b>',' · <b>hors ± 1 ET</b>'],'HRV':['HRV','VFC'],
'Empfehlungen':['Recommendations','Recommandations'],'Belastungen:':['Stressors:','Contraintes :'],'Was kann ich selbst verändern?':['What can I change myself?','Que puis-je changer moi-même ?'],
'Eigener Druck:':['Self-imposed pressure:','Pression personnelle :'],'andere Sicht, Grenzen setzen.':['different perspective, setting limits.','autre regard, poser des limites.'],
'Erholung:':['Recovery:','Récupération :'],'Pausen, Bewegung, Schlaf, Training anpassen.':['breaks, exercise, sleep, adjust training.','pauses, activité physique, sommeil, adapter l’entraînement.'],
'Schwerpunkt im Gespräch: {0}.':['Focus for the conversation: {0}.','Priorité pour l’entretien : {0}.'],
'CBI: Mittelwert der Antworten (immer 100 … nie 0), Kristensen et al. 2005; «hoch» ab 50 wie in der PUMA-Studie (Borritz et al. 2006). Wichtig ist der Verlauf. Ruhepuls/HRV immer mit dem eigenen Mittel und dem Fragebogen zusammen deuten (Buchheit 2014); ± 1 SD: Praxisregel.':['CBI: mean of the answers (always 100 … never 0), Kristensen et al. 2005; «high» from 50 as in the PUMA study (Borritz et al. 2006). The trend matters most. Always interpret resting HR/HRV together with your own mean and the questionnaire (Buchheit 2014); ± 1 SD: practice rule.','CBI : moyenne des réponses (toujours 100 … jamais 0), Kristensen et al. 2005 ; «élevé» dès 50 comme dans l’étude PUMA (Borritz et al. 2006). L’évolution est essentielle. Toujours interpréter pouls au repos/VFC avec sa propre moyenne et le questionnaire (Buchheit 2014) ; ± 1 ET : règle pratique.'],
'Bei anhaltender Erschöpfung oder Niedergeschlagenheit: Hinweis auf Hausarzt/Hausärztin oder Fachperson.':['With persistent exhaustion or low mood: refer to a GP or specialist.','En cas d’épuisement ou d’abattement persistant : orienter vers le médecin de famille ou un·e spécialiste.'],
'Beleg':['Record','Justificatif'],'Kein Foto angehängt.':['No photo attached.','Aucune photo jointe.'],'fehlt':['missing','manquant'],
'Bearbeiten':['Edit','Modifier'],'Zurück':['Back','Retour'],'Bericht drucken':['Print report','Imprimer le rapport'],
'Zuerst eine Person wählen.':['Choose a person first.','Choisis d’abord une personne.'],
'Für {0} gibt es noch keinen Lebensstil-Fragebogen.':['There is no lifestyle questionnaire for {0} yet.','Il n’y a pas encore de questionnaire mode de vie pour {0}.'],
'Jetzt erfassen':['Record now','Saisir maintenant'],'Drucken / PDF':['Print / PDF','Imprimer / PDF'],'Verlauf':['Trend','Évolution'],
'Ernährungsprotokoll {0}:':['Food diary {0}:','Journal alimentaire {0} :'],'{0} von {1} Gruppen im Richtwert{2}':['{0} of {1} groups within guideline{2}','{0} groupes sur {1} dans la norme{2}'],'; Schritte: ':['; steps: ','; étapes : '],
'Schlafprotokoll {0}:':['Sleep diary {0}:','Journal du sommeil {0} :'],'{0} h im Mittel über {1} Nächte, Qualität {2}/10':['{0} h on average over {1} nights, quality {2}/10','{0} h en moyenne sur {1} nuits, qualité {2}/10'],
'Stressprotokoll {0}:':['Stress diary {0}:','Journal du stress {0} :'],' · stärkster Bereich: ':[' · strongest area: ',' · domaine le plus marqué : '],
'Lebensstil-Profil':['Lifestyle profile','Profil mode de vie'],' · {0} Jahre':[' · {0} years',' · {0} ans'],'Richtwert':['Guideline','Valeur de référence'],
'Ziele':['Goals','Objectifs'],'Kurzfristig':['Short term','Court terme'],'Mittelfristig':['Medium term','Moyen terme'],'Langfristig':['Long term','Long terme'],' · bis {0}':[' · by {0}',' · d’ici le {0}'],
'Keine.':['None.','Aucun.'],'Vertiefte Protokolle':['Detailed diaries','Journaux approfondis'],
'Oxivo gibt Empfehlungen für gesunde Erwachsene, keine medizinische Diagnose. Grundlagen: ESC 2024 (Blutdruck), WHO 2000/2008 (BMI, Taille), WHO 2020 (Bewegung), BLV/SGE (Lebensmittelpyramide), Watson et al. 2015 (Schlaf), EKSN 2026 und BAG (Alkohol). «Praxisregel» = Einteilung von Oxivo.':['Oxivo gives recommendations for healthy adults, not a medical diagnosis. Basis: ESC 2024 (blood pressure), WHO 2000/2008 (BMI, waist), WHO 2020 (physical activity), FSVO/SSN (food pyramid), Watson et al. 2015 (sleep), EKSN 2026 and FOPH (alcohol). «Practice rule» = grading by Oxivo.','Oxivo donne des recommandations pour des adultes en bonne santé, pas de diagnostic médical. Bases : ESC 2024 (tension), OMS 2000/2008 (IMC, tour de taille), OMS 2020 (activité physique), OSAV/SSN (pyramide alimentaire), Watson et al. 2015 (sommeil), CFANT 2026 et OFSP (alcool). «Règle pratique» = classement d’Oxivo.'],
'Name':['Name','Nom'],'S. {0}/{1}':['p. {0}/{1}','p. {0}/{1}'],'Seite {0}/{1}':['page {0}/{1}','page {0}/{1}'],
'Mit Kugelschreiber, Zahlen in die Kästchen, je ein Kreuz. Danach in Oxivo: Kunde › Papier abtippen, Foto anhängen.':['Use a ballpoint pen, numbers in the boxes, one cross each. Then in Oxivo: client › type from paper, attach photo.','Au stylo à bille, chiffres dans les cases, une croix par ligne. Ensuite dans Oxivo : client › recopier le papier, joindre une photo.'],
'bis Datum':['by date','d’ici le'],
'Ich bin einverstanden, dass diese Gesundheitsangaben in meinem Kundenprofil gespeichert werden.':['I agree that this health information is stored in my client profile.','J’accepte que ces données de santé soient enregistrées dans mon profil client.'],
'Unterschrift':['Signature','Signature'],'Mahlzeit':['Meal','Repas'],'Uhrzeit':['Time','Heure'],
'Was genau (Lebensmittel, Zubereitung, Marke)':['What exactly (food, preparation, brand)','Quoi exactement (aliment, préparation, marque)'],
'Menge (Portion oder g)':['Amount (portion or g)','Quantité (portion ou g)'],
'Direkt nach dem Essen eintragen. Auch kleine Dinge und alle Getränke aufschreiben.':['Fill in straight after eating. Write down small things and all drinks too.','Remplir juste après le repas. Noter aussi les petites choses et toutes les boissons.'],
'Jeden Morgen eintragen. Zeiten als hh:mm. Letzte Spalte: K = Koffein nach 14 Uhr, A = Alkohol, T = Training am Abend.':['Fill in every morning. Times as hh:mm. Last column: C = caffeine after 2 pm, A = alcohol, T = evening training.','Remplir chaque matin. Heures au format hh:mm. Dernière colonne : C = caféine après 14 h, A = alcool, E = entraînement le soir.'],
'Nacht':['Night','Nuit'],'K / A / T':['C / A / T','C / A / E'],
'0 = gar nicht, 1 = etwas, 2 = deutlich, 3 = stark. Gilt für die letzten 4 Wochen.':['0 = not at all, 1 = somewhat, 2 = clearly, 3 = strongly. Applies to the last 4 weeks.','0 = pas du tout, 1 = un peu, 2 = nettement, 3 = fortement. Pour les 4 dernières semaines.'],
'A1 · Belastungen – was setzt mich unter Druck?':['A1 · Stressors – what puts me under pressure?','A1 · Contraintes – qu’est-ce qui me met sous pression ?'],
'A2 · Eigener Druck – wie setze ich mich selbst unter Druck?':['A2 · Self-imposed pressure – how do I put myself under pressure?','A2 · Pression personnelle – comment est-ce que je me mets sous pression ?'],
'A3 · Reaktionen – woran merke ich Stress?':['A3 · Reactions – how do I notice stress?','A3 · Réactions – à quoi je remarque le stress ?'],
'Je ein Kreuz pro Zeile.':['One cross per line.','Une croix par ligne.'],
'C · Erholung: 7 Morgen, 5 Minuten liegend, gleiche Zeit (Pulsgurt)':['C · Recovery: 7 mornings, 5 minutes lying down, same time (chest strap)','C · Récupération : 7 matins, 5 minutes couché·e, même heure (ceinture cardio)'],
'Auswertung macht Oxivo nach dem Abtippen: CBI-Wert (0–100), stärkster Ampel-Bereich, Ruhepuls und HRV gegenüber dem eigenen Mittel.':['Oxivo evaluates after typing in: CBI score (0–100), strongest traffic-light area, resting HR and HRV compared with your own mean.','Oxivo évalue après la saisie : score CBI (0–100), domaine du feu le plus marqué, pouls au repos et VFC par rapport à sa propre moyenne.'],
'LEBENSSTIL · ZUM AUSFÜLLEN VON HAND':['LIFESTYLE · TO FILL IN BY HAND','MODE DE VIE · À REMPLIR À LA MAIN'],
'ERNÄHRUNGSPROTOKOLL · 3 TAGE (2 WERKTAGE, 1 WOCHENENDTAG)':['FOOD DIARY · 3 DAYS (2 WEEKDAYS, 1 WEEKEND DAY)','JOURNAL ALIMENTAIRE · 3 JOURS (2 JOURS DE SEMAINE, 1 JOUR DE WEEK-END)'],
'SCHLAFPROTOKOLL · 14 NÄCHTE':['SLEEP DIARY · 14 NIGHTS','JOURNAL DU SOMMEIL · 14 NUITS'],
'STRESSPROTOKOLL · TEIL A':['STRESS DIARY · PART A','JOURNAL DU STRESS · PARTIE A'],'STRESSPROTOKOLL · TEIL B UND C':['STRESS DIARY · PARTS B AND C','JOURNAL DU STRESS · PARTIES B ET C'],
'CBI nach Kristensen et al. 2005, eigene Übersetzung, nicht validiert. Danach in Oxivo: Kunde › Papier abtippen.':['CBI after Kristensen et al. 2005, English wording of the publication. Then in Oxivo: client › type from paper.','CBI d’après Kristensen et al. 2005, traduction propre, non validée. Ensuite dans Oxivo : client › recopier le papier.'],
'Drucken nicht möglich':['Printing not possible','Impression impossible'],
'Papier-Vorlagen':['Paper templates','Modèles papier'],
'Mit Name und Kunden-Nr. von <b>{0}</b> ({1}) vorausgefüllt – der QR-Code enthält Protokoll, Seite und Kunden-Nr.':['Pre-filled with name and client no. of <b>{0}</b> ({1}) – the QR code contains diary, page and client no.','Prérempli avec le nom et le n° client de <b>{0}</b> ({1}) – le code QR contient le journal, la page et le n° client.'],
'Leer, ohne Name (Person oben wählen für vorausgefüllte Blätter).':['Blank, without name (choose a person above for pre-filled sheets).','Vierge, sans nom (choisir une personne ci-dessus pour des feuilles préremplies).'],
'Die Blätter haben dieselbe Reihenfolge wie die Eingabe in der App.':['The sheets follow the same order as the input in the app.','Les feuilles suivent le même ordre que la saisie dans l’app.'],
'{0} ({1} S.)':['{0} ({1} p.)','{0} ({1} p.)'],
'Drucken / als PDF speichern':['Print / save as PDF','Imprimer / enregistrer en PDF'],
'Bitte die Einwilligung bestätigen (Abschnitt 9).':['Please confirm consent (section 9).','Merci de confirmer le consentement (section 9).'],
'Gespeichert (nur auf diesem Gerät)':['Saved (on this device only)','Enregistré (sur cet appareil uniquement)'],
'Name eingeben':['Enter a name','Saisir un nom'],'Mindestens ein Protokoll wählen':['Choose at least one diary','Choisir au moins un journal'],
'Lebensstil':['Lifestyle','Mode de vie'],'Lebensstil öffnen':['Open lifestyle','Ouvrir le mode de vie'],'VORSCHAU · NUR ADMIN':['PREVIEW · ADMIN ONLY','APERÇU · ADMIN SEULEMENT'],'Schliessen':['Close','Fermer'],
'Kunde und Protokolle':['Client and diaries','Client et journaux'],'Bericht':['Report','Rapport'],
'LEBENSSTIL · ERGEBNISBERICHT':['LIFESTYLE · RESULTS REPORT','MODE DE VIE · RAPPORT DE RÉSULTATS'],
'Lebensstil-Bericht {0}':['Lifestyle report {0}','Rapport mode de vie {0}'],'Lebensstil · Ergebnisbericht':['Lifestyle · results report','Mode de vie · rapport de résultats'],'Erstellt mit Oxivo · keine medizinische Diagnose':['Created with Oxivo · not a medical diagnosis','Créé avec Oxivo · pas un diagnostic médical'],'Oxivo Protokolle':['Oxivo diaries','Journaux Oxivo'],
 "Kurzer Check-in":["Quick check-in", "Bref point de suivi"],
 "Kundenblatt (1 Seite)":["Client sheet (1 page)", "Fiche client (1 page)"],
 "2 Minuten: Wie läuft es mit den vereinbarten Schritten?":["2 minutes: how are the agreed steps going?", "2 minutes : où en sont les étapes convenues ?"],
 "Noch keine Schritte vereinbart – zuerst den Lebensstil-Fragebogen auswerten.":["No steps agreed yet – evaluate the lifestyle questionnaire first.", "Aucune étape convenue – évaluez d’abord le questionnaire mode de vie."],
 "Notiz":["Note", "Note"],
 "Check-in speichern":["Save check-in", "Enregistrer le point"],
 "Check-in gespeichert":["Check-in saved", "Point enregistré"],
 "Check-ins":["Check-ins", "Points de suivi"],
 "Schlaf {0} h":["Sleep {0} h", "Sommeil {0} h"],
 "Stress {0}":["Stress {0}", "Stress {0}"],
 "Energie {0}":["Energy {0}", "Énergie {0}"],
 "Retest in den Kalender":["Add retest to calendar", "Ajouter le retest au calendrier"],
 "Warum: Zeigt, was und wie viel du wirklich isst – die Grundlage für die Auswertung und den Ernährungsrechner.":["Why: shows what and how much you really eat – the basis for the evaluation and the nutrition calculator.", "Pourquoi : montre ce que tu manges vraiment et en quelle quantité – la base de l’évaluation et du calculateur nutritionnel."],
 "Warum: Zeigt deinen Schlafrhythmus über 2 Wochen – einzelne schlechte Nächte fallen so weniger ins Gewicht.":["Why: shows your sleep rhythm over 2 weeks – single bad nights count less.", "Pourquoi : montre ton rythme de sommeil sur 2 semaines – les mauvaises nuits isolées pèsent moins."],
 "Warum: Zeigt, was dich belastet, wie du reagierst und wie gut du dich erholst.":["Why: shows what puts you under strain, how you react and how well you recover.", "Pourquoi : montre ce qui te pèse, comment tu réagis et comment tu récupères."],
 "MEIN LEBENSSTIL · KURZ ERKLÄRT":["MY LIFESTYLE · IN BRIEF", "MON MODE DE VIE · EN BREF"],
 "Stand {0}":["As of {0}", "État au {0}"],
 "Grün = passt, gelb = darauf achten, rot = hier lohnt sich etwas zu ändern. Die Einteilung beruht auf deinen Angaben im Fragebogen.":["Green = fine, yellow = watch this, red = worth changing something here. The rating is based on your answers in the questionnaire.", "Vert = ça va, jaune = à surveiller, rouge = ça vaut la peine de changer quelque chose. Le classement repose sur tes réponses au questionnaire."],
 "Was heisst das für mich?":["What does this mean for me?", "Qu’est-ce que cela signifie pour moi ?"],
 "Weiter so.":["Keep it up.", "Continue ainsi."],
 "Meine 3 Schritte":["My 3 steps", "Mes 3 étapes"],
 "Die Schritte vereinbaren wir im nächsten Gespräch.":["We will agree on the steps in the next meeting.", "Nous conviendrons des étapes lors du prochain entretien."],
 "Nächste Überprüfung":["Next review", "Prochain contrôle"],
 "Fragen? Sprich deinen Coach an.":["Questions? Ask your coach.", "Des questions ? Parle à ton coach."],
 "Lebensstil-Retest {0}":["Lifestyle retest {0}", "Retest mode de vie {0}"],
 "Im Kalender eingetragen":["Added to calendar", "Ajouté au calendrier"],
 "Zuerst den Lebensstil-Fragebogen erfassen.":["Record the lifestyle questionnaire first.", "Saisis d’abord le questionnaire mode de vie."],
 "Kundenblatt {0}":["Client sheet {0}", "Fiche client {0}"],
 "Schlaf (Stunden pro Nacht)":["Sleep (hours per night)", "Sommeil (heures par nuit)"],
 "Stress im Alltag (0 = keiner, 10 = sehr hoch)":["Everyday stress (0 = none, 10 = very high)", "Stress au quotidien (0 = aucun, 10 = très élevé)"],
 "Energie im Alltag (0–10)":["Everyday energy (0–10)", "Énergie au quotidien (0–10)"],
 "Stimmung (0–10)":["Mood (0–10)", "Humeur (0–10)"],
 "umgesetzt":["done", "réalisé"],
 "nicht":["not done", "pas réalisé"],
 "gut":["good", "bien"],
 "achten":["watch", "à surveiller"],
 "handeln":["act", "agir"],
 "Ampel":["Traffic light", "Feu"],
 "Bereich":["Area", "Domaine"],
'1 Glas = 3 dl Bier, 1 dl Wein oder 2 cl Schnaps':['1 glass = 3 dl beer, 1 dl wine or 2 cl spirits','1 verre = 3 dl de bière, 1 dl de vin ou 2 cl d’eau-de-vie'],
'1 Portion = 100–120 g · Richtwert höchstens 2–3 pro Woche':['1 portion = 100–120 g · guideline at most 2–3 per week','1 portion = 100–120 g · repère : 2–3 par semaine au maximum'],
'1–2 min nach der 1. Messung, gleicher Arm':['1–2 min after the 1st reading, same arm','1–2 min après la 1re mesure, même bras'],
'Arbeit, Auto und Freizeit zusammen':['work, car and leisure combined','travail, voiture et loisirs ensemble'],
'Oxivo rechnet mit dem Mittelwert':['Oxivo uses the average','Oxivo utilise la moyenne'],
'mit allen grossen Muskelgruppen':['with all major muscle groups','avec tous les grands groupes musculaires'],
'morgens oder nach 5 min Sitzen, 60 s zählen':['in the morning or after 5 min sitting, count for 60 s','le matin ou après 5 min assis, compter 60 s'],
'morgens, leichte Kleidung':['in the morning, light clothing','le matin, vêtements légers'],
'mässig anstrengend, z. B. zügig gehen, Velo fahren – Sprechen geht, Singen nicht':['moderately hard, e.g. brisk walking, cycling – you can talk but not sing','modérément intense, p. ex. marche rapide, vélo – on peut parler, mais pas chanter'],
'oberer Wert · 1. Messung nach 5 min ruhig sitzen':['upper value · 1st reading after 5 min sitting quietly','valeur haute · 1re mesure après 5 min assis au calme'],
'pflanzliche Öle bevorzugen · Richtwert 2 Esslöffel':['prefer plant oils · guideline 2 tablespoons','privilégier les huiles végétales · repère : 2 cuillères à soupe'],
'sehr anstrengend, z. B. Joggen, Spinning – nur noch kurze Sätze möglich':['very hard, e.g. jogging, spinning – only short sentences possible','très intense, p. ex. jogging, spinning – seules de courtes phrases sont possibles'],
'stehend, ausgeatmet, Mitte zwischen unterster Rippe und Beckenkamm':['standing, after breathing out, midway between lowest rib and iliac crest','debout, après expiration, à mi-chemin entre la dernière côte et la crête iliaque'],
'unterer Wert · 1. Messung':['lower value · 1st reading','valeur basse · 1re mesure'],
'z. B. Einbeinstand, Tai-Chi – empfohlen ab 65 Jahren':['e.g. standing on one leg, tai chi – recommended from age 65','p. ex. équilibre sur une jambe, tai-chi – recommandé dès 65 ans'],
};
const LG=()=>{try{return window.oxLang?window.oxLang():'de'}catch(e){return 'de'}};
const T=(s,...a)=>{const l=LG();let r=l==='de'?s:((L10[s]||[])[l==='en'?0:1]);if(r==null)r=s;return a.length?r.replace(/\{(\d)\}/g,(_,i)=>a[i]):r};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>{const x=parseFloat(String(v==null?'':v).replace(',','.'));return Number.isFinite(x)?x:NaN};
const ok=x=>Number.isFinite(x);
const f=(x,d=0)=>ok(x)?(LG()==='en'?x.toFixed(d):x.toFixed(d).replace('.',',')):'–';
const DS=()=>LG()==='en'?'.':',';
const today=()=>new Date().toISOString().slice(0,10);
const dch=d=>d?String(d).slice(8,10)+'.'+String(d).slice(5,7)+'.'+String(d).slice(0,4):'';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const load=()=>{try{const o=JSON.parse(localStorage.getItem(K)||'{}');o.c=o.c||{};o.nx=o.nx||100001;return o}catch(e){return {c:{},nx:100001}}};
const save=o=>{try{localStorage.setItem(K,JSON.stringify(o));lssUpd(o);return true}catch(e){toast(T('Speichern nicht möglich (Speicher voll?)'));return false}};

/* 19.12. (Chat 11): Kurz-Zusammenfassung pro Person für die Kunden-App (oxivo-lss): nur Ampel je Bereich (ohne Gesundheit/Körper), «Meine 3 Schritte», Retest – keine Antworten, keine Messwerte. */
function lssUpd(o){try{const M={};Object.values((o||load()).c||{}).forEach(c=>{if(!c||!c.n||!c.ls||!c.ls.length)return;const r=c.ls.slice().sort((x,y)=>String(y.d).localeCompare(String(x.d)))[0];let R=[];try{R=lsEval(r.A||{})}catch(e){}const a={};R.forEach(x=>{if(x&&x.k&&/^[gyr]$/.test(x.a||'')&&x.k!=='ges'&&x.k!=='kor')a[x.k]=x.a});
 M[String(c.n).trim().toLowerCase().slice(0,70)]={p:String(c.n).trim(),d:String(r.d||'').slice(0,10),a,plan:(r.plan||[]).filter(Boolean).map(t=>String(t).slice(0,200)).slice(0,5),rt:String(r.rt||(r.A&&r.A.rt)||'').slice(0,10)}});
 const j=JSON.stringify(M);if(localStorage.getItem('oxivo-lss')!==j){localStorage.setItem('oxivo-lss',j);try{window.synSoon&&window.synSoon()}catch(e){}}}catch(e){}}
function toast(t){try{window.oxToast?window.oxToast(t):alert(t)}catch(e){}}

/* ---------- Fotos (IndexedDB) ---------- */
let DBP=null;
function idb(){if(DBP)return DBP;DBP=new Promise((res,rej)=>{try{const q=indexedDB.open('oxivo-ls:'+(localStorage.getItem('oxivo-owner')||'x'),1);q.onupgradeneeded=()=>q.result.createObjectStore('img');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});return DBP}
async function imgPut(id,v){const db=await idb();return new Promise((res,rej)=>{const t=db.transaction('img','readwrite');t.objectStore('img').put(v,id);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
async function imgGet(id){const db=await idb();return new Promise(res=>{const q=db.transaction('img').objectStore('img').get(id);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}
async function imgDel(id){try{const db=await idb();db.transaction('img','readwrite').objectStore('img').delete(id)}catch(e){}}
function shrink(file){return new Promise((res,rej)=>{if(file.type==='application/pdf'){if(file.size>5e6){rej(T('PDF grösser als 5 MB'));return}const r=new FileReader();r.onload=()=>res({t:'pdf',d:r.result,n:file.name});r.onerror=()=>rej(T('Datei nicht lesbar'));r.readAsDataURL(file);return}
 const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const m=1800,s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res({t:'img',d:c.toDataURL('image/jpeg',.78),n:file.name})};im.onerror=()=>{URL.revokeObjectURL(u);rej(T('Bild nicht lesbar'))};im.src=u})}

/* ---------- Kundenkartei (nur lesen) ---------- */
function kunden(){let L=[];try{L=JSON.parse(localStorage.getItem('oxivo-kunden-v1')||'[]')}catch(e){}
 return L.filter(c=>c&&c.n).map(c=>{let age=num(c.age);if(ok(age)&&c.ad){age=Math.round(age+Math.max(0,Math.floor((Date.now()-new Date(c.ad).getTime())/31557600000)))}if(c.bd&&window.oxAgeAt){const b=num(window.oxAgeAt(c.bd));if(ok(b))age=b}return {id:'k:'+(c.id||c.n.toLowerCase()),n:c.n,sex:c.sex,age:ok(age)?age:'',bd:c.bd,cm:c.cm,kg:c.kg,rhf:c.rhf,z:c.z}})}
function addD(d,n){const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)}
function person(D,pid){return D.c[pid]}
function ensure(D,pid,n){if(!D.c[pid])D.c[pid]={n,nr:D.nx++,ls:[],ep:[],sp:[],st:[]};const P=D.c[pid];['ls','ep','sp','st'].forEach(k=>P[k]=P[k]||[]);if(n)P.n=n;return P}

/* ---------- Inhalte: eine Liste für App UND Papier ---------- */
const PYR=[ // BLV/SGE, Erwachsene 18–65 J.
 {k:'gf',h:'1 Portion = 120 g, etwa eine Handvoll · Richtwert 5 (3 Gemüse, 2 Früchte)',l:'Gemüse und Früchte',s:'Gemüse, Früchte',u:'Portionen à 120 g',min:5,t:'5 Portionen (3 Gemüse, 2 Früchte)',dg:2},
 {k:'gk',h:'1 Portion = 75–125 g Brot oder 180–300 g Kartoffeln · Richtwert 3, gerne Vollkorn',l:'Getreide, Kartoffeln, Hülsenfrüchte',s:'Getreide, Kartoffeln',u:'Portionen',min:3,t:'3 Portionen, ½ Vollkorn',dg:2},
 {k:'mi',h:'1 Portion = 2 dl Milch, 150–200 g Joghurt oder 30 g Käse · Richtwert 2–3',l:'Milch und Milchprodukte',s:'Milchprodukte',u:'Portionen (2 dl Milch, 150–200 g Joghurt, 30 g Käse)',min:2,max:3,t:'2–3 Portionen',dg:2},
 {k:'pr',h:'Hülsenfrüchte, Tofu, Eier, Fleisch, Fisch · Richtwert 1 Portion',l:'Proteinlieferant (Hülsenfrüchte, Tofu, Eier, Fleisch, Fisch)',s:'Proteinlieferant',u:'Portionen',min:1,t:'1 Portion',dg:2},
 {k:'nu',h:'1 kleine Handvoll = 20–30 g · Richtwert 1',l:'Nüsse, Samen',s:'Nüsse (Handvoll)',u:'Handvoll (15–30 g)',min:1,t:'1 kleine Handvoll',dg:1},
 {k:'su',h:'Richtwert höchstens 1 Portion',l:'Süsses, süsse Getränke, salzige Snacks',s:'Süsses, Snacks',u:'Portionen',max:1,t:'0–1 Portion',dg:2},
 {k:'dr',h:'Wasser, ungesüsster Tee · Richtwert 1–2 Liter',l:'Ungesüsste Getränke',s:'Getränke (Liter)',u:'Liter',min:1,max:2,t:'1–2 Liter',dg:2,sep:{1:','}}];
const Y=(k,l)=>({k,t:'yn',l}),N=(k,l,dg,o={})=>Object.assign({k,t:'num',l,dg},o),S10=(k,l)=>({k,t:'sc',l}),TX=(k,l)=>({k,t:'txt',l});
const PSSO=[['0','nie'],['1','fast nie'],['2','manchmal'],['3','ziemlich oft'],['4','sehr oft']],WHOO=[['5','die ganze Zeit'],['4','meistens'],['3','etwas mehr als die Hälfte der Zeit'],['2','etwas weniger als die Hälfte der Zeit'],['1','ab und zu'],['0','zu keinem Zeitpunkt']];
const LK=(k,l,o)=>({k,t:'lk',l,o}),INF=(l,p)=>({t:'info',l,p}),H=(it,h)=>Object.assign(it,{h});
const LS1=[
 {s:'1 · Gesundheit und Medizinisches',d:'Damit Tests und Training für dich sicher sind.'},
 {k:'sex',t:'sel',l:'Geschlecht',o:[['w','Frau'],['m','Mann']]},{k:'gd',t:'bd',l:'Geburtsdatum'},
 INF('Fragen angelehnt an den PAR-Q+ (2024). Ein Ja heisst nicht «kein Training», sondern «zuerst genauer anschauen».'),
 Y('herz','Hat dir eine Ärztin oder ein Arzt gesagt, dass du eine Herzerkrankung oder Bluthochdruck hast?'),
 Y('brust','Hast du Schmerzen in der Brust – in Ruhe, im Alltag oder bei Bewegung?'),
 Y('schw','Verlierst du wegen Schwindel das Gleichgewicht oder warst du in den letzten 12 Monaten bewusstlos?'),
 Y('diab','Hast du eine andere chronische Erkrankung (z. B. Diabetes, Asthma, Krebs, Osteoporose)?'),
 Y('med','Nimmst du regelmässig verschriebene Medikamente?'),TX('medt','Welche Medikamente (Name, Dosis)?'),TX('sup','Supplemente (z. B. Protein, Vitamin D, Magnesium)'),
 Y('gel','Hast du ein Problem mit Knochen, Gelenken, Muskeln, Bändern oder Sehnen, das durch mehr Bewegung schlimmer werden könnte?'),
 Y('arzt','Hat dir eine Ärztin oder ein Arzt gesagt, dass du dich nur unter medizinischer Aufsicht bewegen sollst?'),
 Y('preg','Bist du schwanger oder wurdest du in den letzten 3 Monaten operiert?'),
 H(N('bps','Blutdruck systolisch (mmHg)',3,{min:70,max:250,pair:'bpd'}),'oberer Wert · 1. Messung nach 5 min ruhig sitzen'),H(N('bpd','Blutdruck diastolisch (mmHg)',3,{min:40,max:150,half:1}),'unterer Wert · 1. Messung'),
 H(N('bps2','Blutdruck systolisch, 2. Messung (mmHg)',3,{min:70,max:250}),'1–2 min nach der 1. Messung, gleicher Arm'),H(N('bpd2','Blutdruck diastolisch, 2. Messung (mmHg)',3,{min:40,max:150}),'Oxivo rechnet mit dem Mittelwert'),
 H(N('rhr','Ruhepuls (/min)',3,{min:30,max:150}),'morgens oder nach 5 min Sitzen, 60 s zählen'),N('cm','Grösse (cm)',3,{min:100,max:230}),H(N('kg','Gewicht (kg)',4,{min:30,max:250,sep:{3:','}}),'morgens, leichte Kleidung'),
 H(N('waist','Taillenumfang (cm)',3,{min:40,max:200}),'stehend, ausgeatmet, Mitte zwischen unterster Rippe und Beckenkamm'),
 {s:'2 · Bewegung',d:'Zeigt, wie nahe du an den Bewegungsempfehlungen bist.'},{k:'steps',t:'sel',l:'Schritte pro Tag (ungefähr)',o:[['1','unter 5000'],['2','5000–8000'],['3','8000–12000'],['4','über 12000']]},H(N('modh','Moderate Bewegung (h/Woche)',3,{sep:{2:','},ch:['0','0,5','1','1,5','2','2,5','3','4','5'],min:0,max:50}),'mässig anstrengend, z. B. zügig gehen, Velo fahren – Sprechen geht, Singen nicht'),
 H(N('inth','Intensive Bewegung (h/Woche)',3,{sep:{2:','},ch:['0','0,5','1','1,5','2','2,5','3'],min:0,max:35}),'sehr anstrengend, z. B. Joggen, Spinning – nur noch kurze Sätze möglich'),
 H(N('kraft','Krafttraining (Tage/Woche)',1,{ch:[0,1,2,3,4,5],min:0,max:7}),'mit allen grossen Muskelgruppen'),H(N('gg','Gleichgewichtstraining (Tage/Woche)',1,{ch:[0,1,2,3,4,5],min:0,max:7}),'z. B. Einbeinstand, Tai-Chi – empfohlen ab 65 Jahren'),
 H(N('sit','Sitzen (h/Tag)',2,{ch:[4,6,8,10,12],min:0,max:20}),'Arbeit, Auto und Freizeit zusammen'),
 {s:'3 · Ernährung (Portionen pro Tag)',pg:2,d:'Grob schätzen reicht – genauer wird es im Ernährungsprotokoll.'},...PYR.map(g=>H(N('p_'+g.k,g.s,g.dg,{sep:g.sep,min:0,max:g.k==='dr'?8:20,ch:g.k==='dr'?['0,5',1,'1,5',2,'2,5']:g.k==='nu'||g.k==='su'||g.k==='pr'?[0,1,2,3]:[0,1,2,3,4,5,6]}),g.h)),
 H(N('fl','Fleisch, Wurst (Portionen pro Woche)',2,{ch:[0,1,2,3,5,7],min:0,max:21}),'1 Portion = 100–120 g · Richtwert höchstens 2–3 pro Woche'),H(N('oel','Öle und Fette (Esslöffel)',1,{ch:[1,2,3],min:0,max:9}),'pflanzliche Öle bevorzugen · Richtwert 2 Esslöffel'),
 {k:'form',t:'sel',l:'Ernährungsform',o:[['gem','gemischt'],['veg','vegetarisch'],['vgn','vegan'],['and','andere']]},TX('all','Allergien oder Unverträglichkeiten'),
 {s:'4 · Essgewohnheiten',d:'Wie und wo du isst – hilft, Empfehlungen alltagstauglich zu machen.'},{k:'meals',t:'sel',l:'Mahlzeiten pro Tag',o:[['1','1'],['2','2'],['3','3'],['4','4 oder mehr']]},Y('regz','Isst du ungefähr zu regelmässigen Zeiten?'),{k:'emo',t:'sel',l:'Essen bei Stress oder Emotionen',o:[['n','nein'],['j','ja'],['b','möchte ich besprechen']]},{k:'koch',t:'sel',l:'Kochst du selbst?',o:[['j','ja'],['t','teilweise'],['n','nein']]},{k:'ausw',t:'sel',l:'Auswärts essen',o:[['s','selten'],['1','1–2× pro Woche'],['3','3–5× pro Woche'],['t','täglich']]},{k:'verd',t:'sel',l:'Verdauung',o:[['r','regelmässig'],['u','unregelmässig'],['b','Beschwerden']]},
 {s:'5 · Schlaf',d:'Schlaf ist die Basis für Erholung und Trainingsfortschritt.'},N('sh','Schlaf pro Nacht (h)',2,{ch:[5,6,7,8,9],min:2,max:14,sep:{1:','}}),S10('sq','Schlafqualität (0 = sehr schlecht, 10 = sehr gut)'),S10('se','Erholt beim Aufwachen (0 = gar nicht, 10 = völlig)'),
 {s:'6 · Stress und Erholung',d:'Hohe Belastung bremst die Erholung.'},INF('Wie oft hattest du im letzten Monat …','0 = nie · 1 = fast nie · 2 = manchmal · 3 = ziemlich oft · 4 = sehr oft'),
 LK('pss1','… das Gefühl, wichtige Dinge in deinem Leben nicht beeinflussen zu können?',PSSO),LK('pss2','… Zuversicht, deine persönlichen Probleme bewältigen zu können?',PSSO),
 LK('pss3','… das Gefühl, dass sich die Dinge zu deinen Gunsten entwickeln?',PSSO),LK('pss4','… das Gefühl, dass sich die Schwierigkeiten so häufen, dass du sie nicht mehr bewältigen kannst?',PSSO),
 S10('erh','Erholung im Alltag (0 = keine, 10 = sehr gut)'),
 {s:'7 · Wohlbefinden',pg:3,d:'Wie es dir im Moment geht.'},INF('In den letzten zwei Wochen …','5 = die ganze Zeit · 4 = meistens · 3 = etwas mehr als die Hälfte der Zeit · 2 = etwas weniger als die Hälfte · 1 = ab und zu · 0 = zu keinem Zeitpunkt'),
 LK('w1','… war ich froh und guter Laune.',WHOO),LK('w2','… habe ich mich ruhig und entspannt gefühlt.',WHOO),LK('w3','… habe ich mich energisch und aktiv gefühlt.',WHOO),
 LK('w4','… habe ich mich beim Aufwachen frisch und ausgeruht gefühlt.',WHOO),LK('w5','… war mein Alltag voller Dinge, die mich interessieren.',WHOO),
 {s:'8 · Genussmittel',d:'Ehrliche Angaben helfen, passende Schritte zu finden.'},Y('smoke','Rauchst du (Zigaretten, E-Zigarette, Snus, Shisha)?'),N('cig','Zigaretten pro Tag',2,{ch:[0,5,10,15,20],min:0,max:80}),
 H(N('alkd','Alkohol (Tage/Woche)',1,{ch:[0,1,2,3,4,5,6,7],min:0,max:7}),'1 Glas = 3 dl Bier, 1 dl Wein oder 2 cl Schnaps'),N('alkg','Gläser pro Trinktag',2,{ch:[1,2,3,4,5],min:0,max:30}),N('caf','Kaffee oder Energy-Drinks pro Tag',2,{ch:[0,1,2,3,4],min:0,max:20}),
 {s:'9 · Ziele',d:'Konkret und messbar, jeweils mit Datum.'},{k:'z1',t:'goal',l:'Kurzfristig (bis 4 Wochen)'},{k:'z2',t:'goal',l:'Mittelfristig (bis zum Retest, 8–12 Wochen)'},{k:'z3',t:'goal',l:'Langfristig (6–12 Monate)'},TX('motw','Was motiviert dich dabei?'),{k:'bereit',t:'sel',l:'Bereitschaft zur Veränderung',o:[['4','sehr hoch'],['3','hoch'],['2','mittel'],['1','gering']]},
 {s:'10 · Alltag und Begleitung',d:'Was im Alltag hilft oder bremst – und wie wir zusammenarbeiten.'},S10('mot','Motivation (0 = keine, 10 = sehr hoch)'),TX('job','Beruf / Alltag, Arbeitszeiten (Schicht?)'),TX('hue','Was ist deine grösste Hürde?'),TX('erw','Was erwartest du von der Begleitung?'),{k:'chk',t:'sel',l:'Check-in gewünscht',o:[['w','wöchentlich'],['2','alle 2 Wochen'],['m','monatlich']]},N('zeit','Zeit für Bewegung (h/Woche)',2,{ch:[1,2,3,5,7],min:0,max:40}),{k:'rt',t:'date',l:'Retest (in 8–12 Wochen)'},
 {k:'cons',t:'cons',l:'Ich bin einverstanden, dass meine Gesundheitsangaben im Kundenprofil gespeichert werden.'}];
const MEALS=['Frühstück','Znüni','Mittagessen','Zvieri','Abendessen','Später / Snacks','Getränke über den Tag'];
const A1=['Arbeit / Ausbildung','Zeitdruck','Familie, Beziehung','Finanzen','Gesundheit','Training / Wettkampf'];
const A2=['Ich will alles perfekt machen.','Ich kann schlecht Nein sagen.','Ich mache alles lieber selbst.','Ich mache mir viele Sorgen, was schiefgehen könnte.','Ich traue mir zu wenig zu.'];
const A3=['Körper (Verspannung, Herzklopfen, Schlaf)','Gedanken (Grübeln, Konzentration)','Gefühle (gereizt, niedergeschlagen)','Verhalten (mehr essen, weniger Bewegung, Rückzug)'];
const CBI=['Wie oft bist du müde?','Wie oft bist du körperlich erschöpft?','Wie oft bist du emotional erschöpft?','Wie oft denkst du: «Ich kann nicht mehr»?','Wie oft fühlst du dich ausgelaugt?','Wie oft fühlst du dich schwach und anfällig für Krankheiten?'];
const CBIO=[['immer',100],['oft',75],['manchmal',50],['selten',25],['nie',0]];
const PROT={ls:{c:'LS1',n:'Lebensstil-Fragebogen',p:3},ep:{c:'EP1',n:'Ernährungsprotokoll',p:3},sp:{c:'SP1',n:'Schlafprotokoll',p:1},st:{c:'ST1',n:'Stressprotokoll',p:2}};

/* ---------- Auswertung ---------- */
const AMP=['g','y','r'],AMPT={g:'im Richtwert',y:'Verbesserung möglich',r:'Schwerpunkt'};
const worse=(a,b)=>AMP[Math.max(AMP.indexOf(a),AMP.indexOf(b))];
function pyrOk(g,v){if(!ok(v))return null;if(g.min!=null&&v<g.min)return false;if(g.max!=null&&v>g.max)return false;return true}
function lsPSS(A){const v=['pss1','pss2','pss3','pss4'].map(k=>num(A[k]));return v.every(ok)?v[0]+(4-v[1])+(4-v[2])+v[3]:NaN}
function lsWHO(A){const v=['w1','w2','w3','w4','w5'].map(k=>num(A[k]));return v.every(ok)?v.reduce((a,b)=>a+b,0)*4:NaN}
function lsAge(A){if(A.gd){const b=new Date(A.gd+'T12:00:00'),n=new Date();if(isNaN(b))return NaN;let a=n.getFullYear()-b.getFullYear();if(n.getMonth()<b.getMonth()||(n.getMonth()===b.getMonth()&&n.getDate()<b.getDate()))a--;return a}const j=num(A.jg);return ok(j)?new Date().getFullYear()-j:NaN}
function lsBP(A){const P=[[num(A.bps),num(A.bpd)],[num(A.bps2),num(A.bpd2)]].filter(x=>ok(x[0])&&ok(x[1]));return P.length?{s:Math.round(P.reduce((a,x)=>a+x[0],0)/P.length),d:Math.round(P.reduce((a,x)=>a+x[1],0)/P.length),n:P.length}:{s:NaN,d:NaN,n:0}}
function lsEval(A){const R=[],n=k=>num(A[k]),yes=k=>A[k]==='j';
 const age=lsAge(A);
 // Gesundheit
 {const bp=lsBP(A),bs=bp.s,bd=bp.d,hr=n('rhr'),rf=[];let a=null,stop=false;
  if(['herz','diab','brust','schw','gel','preg','arzt','med'].some(k=>A[k])||ok(bs))a='g';
  if(yes('diab'))rf.push(T('chronische Erkrankung')),a=worse(a,'y');if(yes('gel'))rf.push(T('Bewegungsapparat')),a=worse(a,'y');if(yes('preg'))rf.push(T('schwanger/Operation')),a=worse(a,'y');if(yes('med'))rf.push(T('Medikamente')+(A.medt?': '+A.medt:'')),a=worse(a,'y');
  if(ok(bs)&&ok(bd)){if(bs>=180||bd>=110){a='r';stop=true}else if(bs>=140||bd>=90)a=worse(a,'r');else if(bs>=120||bd>=70)a=worse(a,'y')}
  if(ok(hr)&&hr>100)rf.push(T('Ruhepuls über 100')),a=worse(a,'r');
  if(yes('herz'))rf.push(T('Bluthochdruck/Herz')),a=worse(a,'r');if(yes('brust'))rf.push(T('Brustschmerz')),a=worse(a,'r');if(yes('schw'))rf.push(T('Schwindel/Bewusstlosigkeit')),a=worse(a,'r');if(yes('arzt'))rf.push(T('nur unter ärztlicher Aufsicht')),a=worse(a,'r');
  R.push({k:'ges',l:T('Gesundheit'),a,v:[ok(bs)?T('Blutdruck {0}/{1} mmHg',f(bs),f(bd))+(bp.n>1?T(' (Mittel aus 2)'):''):'',ok(hr)?T('Ruhepuls {0}',f(hr)):'',rf.join(', ')].filter(Boolean).join(' · ')||'–',
   rw:T('Blutdruck unter 120/70 normal, 120–139/70–89 erhöht, ab 140/90 Bluthochdruck (ESC 2024; Mittel aus 2 Messungen, ein Termin ersetzt keine Diagnose). Ruhepuls über 100: abklären.'),
   n:stop?T('Heute nicht belasten – Blutdruck ab 180/110 zuerst ärztlich abklären.'):a==='r'?T('Vor intensivem Training oder Belastungstest ärztlich abklären.'):a==='y'?T('Beim Training berücksichtigen, Blutdruck bei der nächsten Messung wiederholen.'):'–'})}
 // Körper
 {const cm=n('cm'),kg=n('kg'),w=n('waist'),bmi=kg/((cm/100)**2);let a=null,v=[];
  if(ok(bmi)){v.push('BMI '+f(bmi,1));a=bmi<18.5||bmi>=30?'r':bmi>=25?'y':'g'}
  if(ok(w)&&(A.sex==='m'||A.sex==='w')){v.push(T('Taille {0} cm',f(w)));const [y1,r1]=A.sex==='m'?[94,102]:[80,88];a=worse(a||'g',w>=r1?'r':w>=y1?'y':'g')}
  R.push({k:'kor',l:T('Körper'),a,v:v.join(' · ')||'–',rw:T('BMI 18,5–24,9 (WHO 2000); Taille Männer unter 94, Frauen unter 80 cm (WHO 2008)')+(ok(age)&&age>65?T(' – über 65 J. nur grob'):''),n:a==='r'||a==='y'?T('Ernährungsprotokoll und Ernährungsrechner; Verlauf mit Taille statt nur Gewicht.'):T('halten')})}
 // Bewegung
 {const m=lsMin(A,'mod'),i=lsMin(A,'int'),kr=n('kraft');let a=null,v=[],eq=NaN;
  if(ok(m)||ok(i)){eq=(ok(m)?m:0)+2*(ok(i)?i:0);v.push(T('{0} h/Woche (moderat + 2 × intensiv)',String(Math.round(eq/6)/10).replace('.',',')));a=eq>=150?'g':eq>=75?'y':'r'}
  if(ok(kr)){v.push(T('Kraft {0}×/Woche',f(kr)));if(kr<2)a=worse(a||'g','y')}
  if(ok(age)&&age>=65&&ok(n('gg'))){v.push(T('Gleichgewicht {0}×/Woche',f(n('gg'))));if(n('gg')<3)a=worse(a||'g','y')}
  if(ok(n('sit')))v.push(T('Sitzen {0} h/Tag',f(n('sit'))));
  R.push({k:'bew',l:T('Bewegung'),a,v:v.join(' · ')||'–',rw:T('150–300 min moderat oder 75–150 min intensiv pro Woche, Kraft an 2 Tagen, ab 65 J. Gleichgewicht an 3 Tagen (WHO 2020); Grenze 75 min für «Schwerpunkt»: Praxisregel'),
   n:a==='r'?T('Klein starten: 3× 20–30 min zügig gehen; Ausdauertest als Ausgangswert (z. B. UKK-Walkingtest).'):a==='y'?(ok(eq)&&eq<150?T('Bewegungszeit schrittweise auf 2,5 Stunden pro Woche steigern'):ok(kr)&&kr<2?T('Krafttraining an 2 Tagen pro Woche'):T('Gleichgewicht an 3 Tagen pro Woche üben'))+(ok(n('sit'))&&n('sit')>=8?T('; langes Sitzen unterbrechen'):''):T('halten')})}
 // Ernährung
 {const r=PYR.map(g=>({g,v:num(A['p_'+g.k]),o:pyrOk(g,num(A['p_'+g.k]))})).filter(x=>x.o!==null);if(ok(n('fl')))r.push({g:{s:'Fleisch (pro Woche)'},v:n('fl'),o:n('fl')<=3});const hit=r.filter(x=>x.o).length;let a=null;
  if(r.length>=5)a=hit>=6?'g':hit>=4?'y':'r';
  const miss=r.filter(x=>!x.o).map(x=>T(x.g.s));
  R.push({k:'ern',l:T('Ernährung'),a,v:r.length?T('{0} von {1} Gruppen im Richtwert',hit,r.length)+(miss.length?T(' · offen: ')+miss.slice(0,3).join(', '):''):'–',rw:T('Schweizer Lebensmittelpyramide 2024 (SGE/BLV), Fleisch höchstens 2–3 Portionen pro Woche; Einteilung 6+ / 4–5 / 0–3 Gruppen: Praxisregel'),
   n:a==='r'||a==='y'?T('Ernährungsprotokoll 3 Tage; danach höchstens 3 Schritte.'):T('halten')})}
 // Schlaf
 {const h=n('sh'),q=n('sq');let a=null;if(ok(h))a=h>=7?'g':h>=6?'y':'r';if(ok(q)&&q<=4)a=worse(a||'g','y');
  R.push({k:'sch',l:T('Schlaf'),a,v:[ok(h)?T('{0} h pro Nacht',f(h,1)):'',ok(q)?T('Qualität {0}/10',f(q)):''].filter(Boolean).join(' · ')||'–',rw:T('7 h und mehr (Watson et al. 2015); unter 6 h und Qualität bis 4: Praxisregel'),n:a==='r'||a==='y'?T('Schlafprotokoll 7–14 Tage.'):T('halten')})}
 // Stress
 {const ps=lsPSS(A),s=n('stv'),e=n('erh');let a=null;if(ok(ps))a=ps>=9?'r':ps>=6?'y':'g';else if(ok(s))a=s>=7?'r':s>=5?'y':'g';if(ok(e)&&e<=3)a=worse(a||'g','y');
  R.push({k:'str',l:T('Stress'),a,v:[ok(ps)?T('PSS-4 {0}/16',f(ps)):ok(s)?T('Stress {0}/10',f(s)):'',ok(e)?T('Erholung {0}/10',f(e)):''].filter(Boolean).join(' · ')||'–',rw:ok(ps)?T('PSS-4 (Cohen et al. 1983), 0–16, höher = mehr Stress; Einteilung 0–5 / 6–8 / ab 9: Praxisregel; Erholung bis 3 mindestens gelb'):T('Praxisregel: bis 4 / 5–6 / ab 7; Erholung bis 3 mindestens gelb'),n:a==='r'||a==='y'?T('Stressprotokoll (Stress-Ampel und Burnout-Test).'):T('halten')})}
 // Wohlbefinden
 {const w=lsWHO(A),m=n('mood'),g=n('nrg'),v=[m,g].filter(ok),x=v.length?v.reduce((s,y)=>s+y,0)/v.length:NaN;let a=null;if(ok(w))a=w>50?'g':w>28?'y':'r';else if(ok(x))a=x>=6?'g':x>=4?'y':'r';
  R.push({k:'wob',l:T('Wohlbefinden'),a,v:ok(w)?T('WHO-5 {0}/100',f(w)):[ok(m)?T('Stimmung {0}/10',f(m)):'',ok(g)?T('Energie {0}/10',f(g)):''].filter(Boolean).join(' · ')||'–',rw:ok(w)?T('WHO-5 (Topp et al. 2015): über 50 gut, bis 50 im Gespräch nachfragen, bis 28 Hinweis auf eine Depression – Fachperson empfehlen'):T('Praxisregel: Mittel ab 6 / 4–5,9 / unter 4'),
   n:a==='r'?T('Im Gespräch nachfragen; bei anhaltender Niedergeschlagenheit Hausarzt/Hausärztin oder Fachperson. Stressprotokoll.'):a==='y'?T('Im Verlauf beobachten.'):'–'})}
 // Genussmittel
 {const d=n('alkd'),g=n('alkg');let a=null,v=[];if(A.smoke){a=A.smoke==='j'?'r':'g';v.push(A.smoke==='j'?T('raucht')+(ok(n('cig'))?T(' ({0}/Tag)',f(n('cig'))):''):T('rauchfrei'))}
  if(ok(d)){v.push(d===0?T('kein Alkohol'):T('Alkohol {0} Tage/Woche',f(d))+(ok(g)?T(', {0} Gläser',f(g)):''));a=worse(a||'g',d>=3||(ok(g)&&g>2)?'y':'g');if(ok(g)&&g>=(A.sex==='m'?5:4))a='r'}
  if(ok(n('caf')))v.push(T('Kaffee/Energy {0}/Tag',f(n('caf'))));
  R.push({k:'gen',l:T('Genussmittel'),a,v:v.join(' · ')||'–',rw:T('Rauchfrei; Alkohol: weniger ist besser (EKSN 2026); Rauschtrinken ab 4 (Frauen) / 5 (Männer) Gläsern (BAG); Grenze gelb: Praxisregel'),
   n:a==='r'?(A.smoke==='j'?T('Rauchstopp ansprechen (Rauchstopplinie 0848 000 181).'):T('Rauschtrinken ansprechen.')):a==='y'?T('Alkoholfreie Tage einbauen.'):'–'})}
 return R}
function vertief(R,A){const g=k=>(R.find(x=>x.k===k)||{}).a,bad=k=>g(k)==='y'||g(k)==='r',out=[];
 if(g('ges')==='r')out.push([T('Ärztliche Abklärung'),T('vor intensivem Training oder Belastungstest')]);
 if(bad('sch'))out.push([T('Schlafprotokoll'),T('7–14 Tage, jeden Morgen eintragen')]);
 if(bad('str')||bad('wob'))out.push([T('Stressprotokoll'),T('Stress-Ampel und Burnout-Test (CBI)')+((lsMin(A,'int')>=75||num(A.kraft)>=3)?T(', dazu Teil C (Ruhepuls/HRV)'):'')]);
 if(bad('ern')||bad('kor'))out.push([T('Ernährungsprotokoll'),T('3 Tage (2 Werktage, 1 Wochenendtag), danach Ernährungsrechner')]);
 if(bad('bew'))out.push([T('Ausdauertest'),T('als Ausgangswert, z. B. UKK-Walkingtest')]);
 return out}
function epEval(r){const days=(r.days||[]).filter(d=>PYR.some(g=>ok(num(d['p_'+g.k]))));if(!days.length)return null;
 const rows=PYR.map(g=>{const v=days.map(d=>num(d['p_'+g.k])).filter(ok),m=v.length?v.reduce((s,x)=>s+x,0)/v.length:NaN;let a=null;
  if(ok(m)){const lo=g.min!=null?g.min-m:0,hi=g.max!=null?m-g.max:0,gap=Math.max(lo,hi,0),tol=g.k==='dr'?.5:1;a=gap<=0?'g':gap<=tol?'y':'r';return {g,m,a,gap:g.min?gap/g.min:gap}}return {g,m,a,gap:0}});
 const prio=rows.filter(x=>x.a&&x.a!=='g').sort((a,b)=>b.gap-a.gap).slice(0,3);return {n:days.length,rows,prio}}
const tm=s=>{const m=/^(\d{1,2}):(\d{2})$/.exec(String(s||''));return m?(+m[1])*60+(+m[2]):NaN};
function spEval(r){const N=(r.nights||[]).map(x=>{const b=tm(x.bed),u=tm(x.up);if(!ok(b)||!ok(u))return null;let tib=u-b;if(tib<=0)tib+=1440;const lat=num(x.lat),sl=tib-(ok(lat)?lat:0);return Object.assign({},x,{tib,sl,bm:b<720?b+1440:b})}).filter(Boolean);
 if(!N.length)return null;const avg=a=>a.reduce((s,x)=>s+x,0)/a.length,sl=N.map(x=>x.sl/60),bm=N.map(x=>x.bm),mb=avg(bm),sd=Math.sqrt(avg(bm.map(x=>(x-mb)**2))),q=N.map(x=>num(x.q)).filter(ok);
 const m=avg(sl),a=m>=7?'g':m>=6?'y':'r',pat=[];
 [['k',T('Koffein nach 14 Uhr')],['a',T('Alkohol')],['t',T('Training am Abend')]].forEach(([k,l])=>{const w=N.filter(x=>x[k]&&ok(num(x.q))),wo=N.filter(x=>!x[k]&&ok(num(x.q)));if(w.length>=2&&wo.length>=2){const d=avg(w.map(x=>num(x.q)))-avg(wo.map(x=>num(x.q)));if(Math.abs(d)>=1)pat.push(T('{0}: Qualität im Mittel {1} Punkte ({2} Nächte)',l,(d<0?'':'+')+f(d,1),w.length))}});
 if(sd>=60)pat.push(T('Bettzeit schwankt um ± {0} min – regelmässige Zeiten helfen.',f(sd)));
 return {n:N.length,m,min:Math.min(...sl),max:Math.max(...sl),sd,q:q.length?avg(q):NaN,a,pat}}
function stEval(r,prev){const A=r.A||{},mean=(p,L)=>{const v=L.map((_,i)=>num(A[p+i])).filter(ok);return v.length?v.reduce((s,x)=>s+x,0)/v.length:NaN};
 const ar=[[T('Belastungen'),mean('a1_',A1)],[T('Eigener Druck'),mean('a2_',A2)],[T('Reaktionen'),mean('a3_',A3)]],top=ar.filter(x=>ok(x[1])).sort((a,b)=>b[1]-a[1])[0];
 const cv=CBI.map((_,i)=>num(A['cbi'+i])).filter(ok),cbi=cv.length>=3?cv.reduce((s,x)=>s+x,0)/cv.length:NaN;
 let pc=NaN;if(prev){const pv=CBI.map((_,i)=>num((prev.A||{})['cbi'+i])).filter(ok);if(pv.length>=3)pc=pv.reduce((s,x)=>s+x,0)/pv.length}
 const C=(r.hr||[]).filter(x=>ok(num(x.rhr))||ok(num(x.hrv))),hs=k=>{const v=C.map(x=>num(x[k])).filter(ok);if(v.length<3)return null;const m=v.reduce((s,x)=>s+x,0)/v.length,sd=Math.sqrt(v.reduce((s,x)=>s+(x-m)**2,0)/v.length),last=v[v.length-1];return {m,sd,last,out:sd>0&&Math.abs(last-m)>sd}};
 return {ar,top,cbi,pc,a:ok(cbi)?(cbi>=50?'r':'g'):null,rhr:hs('rhr'),hrv:hs('hrv')}}

/* ---------- Oberfläche ---------- */
const CSS=`#lsov,#ernov{--ink:var(--t,#2c2e33)}#lsov{position:fixed;inset:0;z-index:9050;background:var(--bg,#fff);color:var(--ink,#141414);overflow:auto;font:15px/1.45 inherit}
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
#lsov input.bad{border-color:#e35d52;background:rgba(192,57,43,.08);background:color-mix(in srgb,#e35d52 8%,transparent)}
#lsov .lq{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:7px 0;border-bottom:1px dashed var(--line,#e3e3e3);flex-wrap:wrap}#lsov .lq>span{flex:1 1 220px}
#lsov .lyn{display:flex;gap:6px;flex-wrap:wrap}#lsov .lyn button{min-width:48px;min-height:38px;padding:0 10px;border-radius:10px;border:1px solid var(--line,#ccc);background:none;color:inherit;cursor:pointer}
#lsov .lyn button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff);border-color:var(--ink,#141414)}
#lsov .lsc{display:grid;grid-template-columns:repeat(11,1fr);gap:3px;flex:1 1 300px;max-width:440px}#lsov .lsc button{min-width:0;min-height:36px;padding:0;border-radius:8px;border:1px solid var(--line,#ccc);background:none;color:inherit;font-size:13px;cursor:pointer}
#lsov .lsc button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff)}
#lsov .lb{min-height:46px;padding:0 18px;border-radius:12px;border:0;background:var(--ink,#141414);color:var(--bg,#fff);font-weight:700;cursor:pointer}#lsov .lb.s{background:none;color:inherit;border:1px solid var(--line,#ccc)}#lsov .lb.sm{min-height:40px;padding:0 12px;font-size:13px}
#lsov .lrow{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0}
#lsov .lrow:has(>[data-lci]){display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}#lsov .lrow:has(>[data-lci])>.lb{min-height:58px;border-radius:16px;background:var(--ktbg,var(--card,#fff));border:1px solid var(--ktbd,var(--line,#e3e2de));box-shadow:0 3px 10px rgba(58,61,67,.06);white-space:normal;line-height:1.25;padding:8px 12px}
@media(min-width:1280px){#lsov .lw{max-width:1080px}}
#lsov .lw .lcards{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
@media(max-width:599px){#lsov .lg:has(.lnewr){grid-template-columns:1fr!important;display:grid}#lsov .lnewr{display:flex;gap:8px}#lsov .lnewr input{flex:1;min-width:0}}
#lsov .lbox{border-radius:14px;padding:12px 14px;margin:0 0 12px;border:1px solid var(--line,#ddd)}
#lsov .lplan{display:grid;gap:8px;margin:6px 0 10px}
.lcil{margin:4px 0 12px;padding-left:18px;font-size:14px;line-height:1.6}
.lyn{display:inline-flex;gap:4px;flex-wrap:wrap}.lyn button{border:1px solid var(--bd,#ccc);background:transparent;border-radius:999px;padding:4px 10px;font:inherit;font-size:13px;color:inherit;cursor:pointer}.lyn button[aria-pressed="true"]{background:var(--ac,#5fb85a);color:#fff;border-color:transparent}#lsov .lplan label{display:flex;flex-direction:row;align-items:center;gap:8px;text-align:left}#lsov .lplan input{flex:1}#lsov .lwhy{margin:-2px 0 8px;font-style:italic}#lsov .lintro{margin:0 0 10px}#lsov .lbody .lcmp{border:1px solid var(--line,#ddd);padding:10px 12px}
#lsov .lsub{font-size:12.5px;opacity:.75}
#lsov .lsrc{display:inline-flex;border:1px solid var(--line,#ccc);border-radius:99px;overflow:hidden}#lsov .lsrc button{min-height:38px;padding:0 14px;border:0;background:none;color:inherit;font-weight:600;cursor:pointer}#lsov .lsrc button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff)}
#lsov table{width:100%;border-collapse:collapse;font-size:14px}#lsov td,#lsov th{text-align:left;padding:7px 6px;border-bottom:1px solid var(--line,#e5e5e5);vertical-align:top}#lsov th{font-size:12px;opacity:.7;font-weight:700}
#lsov .tw{overflow-x:auto}
#lsov .amp{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:-2px;margin-right:6px;border:1px solid rgba(0,0,0,.25)}#lsov .amp.g{background:#5fb85a}#lsov .amp.y{background:#e9a943}#lsov .amp.r{background:#e35d52}#lsov .amp.n{background:none}
#lsov .lcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;margin:0 0 14px}#lsov .lcard{border:1px solid var(--line,#ddd);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:6px}#lsov .lcard b{font-size:15px}
#lsov .thumbs{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#lsov .thumbs button{width:84px;height:110px;border:1px solid var(--line,#ccc);border-radius:10px;overflow:hidden;padding:0;background:var(--line,#eee);cursor:pointer;position:relative;color:inherit;font-size:12px}#lsov .thumbs img{width:100%;height:100%;object-fit:cover}
#lsov .knr{font-variant-numeric:tabular-nums;letter-spacing:.08em;font-weight:800}
#lsov .day{border-top:2px solid var(--ink,#141414);margin-top:12px;padding-top:8px}
#lsov .nt{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px;align-items:end;padding:8px 0;border-bottom:1px dashed var(--line,#e3e3e3)}
#lsov .lvgo{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:52px;margin:6px 0 14px;padding:0 16px;border:1px solid var(--line,#e3e3e3);border-radius:16px;background:var(--card,#f4f4f2);color:var(--ink,#141414);font:inherit;font-weight:700;font-size:15px;cursor:pointer}#lsov .lvgo span{font-size:22px;opacity:.5}
#lsov .lvorl .lvh{margin:2px 0 10px}#lsov .lvtop{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 6px}
#lsov .lvpil{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:999px;border:1px dashed var(--line,#cfcfcf);background:transparent;color:var(--ink,#141414);font:inherit;font-size:14px;font-weight:600;cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#lsov .lvpil.on{border-style:solid;background:var(--card,#f4f4f2)}#lsov .lvpil span{opacity:.5}
#lsov .lvall{margin-left:auto;display:inline-flex;gap:4px}#lsov .lvall button{min-height:44px;padding:0 12px;border:0;background:transparent;color:var(--ink,#141414);font:inherit;font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#lsov .lvs{margin:0 0 12px;font-size:13px}
#lsov .lvg{display:grid;grid-template-columns:repeat(2,minmax(0px,1fr));gap:10px;margin:0 0 14px}@media(min-width:760px){#lsov .lvg{grid-template-columns:repeat(4,minmax(0px,1fr))}}
#lsov .lvt{color:var(--ink,#141414);font-size:14px;position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-height:150px;padding:14px;border:2px solid var(--line,#e3e3e3);border-radius:18px;background:var(--card,#f4f4f2);cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;transition:border-color .15s,background .15s}
#lsov .lvt input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
#lsov .lvt:has(input:checked){border-color:var(--ink,#141414);background:var(--bg,#fff)}#lsov .lvt:has(input:focus-visible){outline:3px solid var(--ink,#141414);outline-offset:2px}
#lsov .lvi{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;margin-bottom:4px}
#lsov .lvt b{font-size:15px;color:var(--ink,#141414);line-height:1.25;overflow-wrap:break-word;hyphens:auto}#lsov .lvd{font-size:13px;line-height:1.35;color:var(--mut,#666)}#lsov .lvp{margin-top:auto;font-size:12px;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--line,#e9e9e6)}
#lsov .lvok{position:absolute;top:10px;right:10px;width:24px;height:24px;border-radius:50%;border:2px solid var(--line,#cfcfcf);box-sizing:border-box}#lsov .lvt:has(input:checked) .lvok{border:0;background:var(--ink,#141414) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12l4 4 8-8'/%3E%3C/svg%3E") center/16px no-repeat}
#lsov .lvpr{width:100%;min-height:52px;font-size:16px}#lsov .lvpr:disabled{opacity:.4;cursor:default}
html.dark #lsov .lvt:has(input:checked) .lvok,html[data-theme=dark] #lsov .lvt:has(input:checked) .lvok{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12l4 4 8-8'/%3E%3C/svg%3E")}
#lsov .chk{display:flex;gap:10px;flex-wrap:wrap;font-size:13px}#lsov .chk label{flex-direction:row;align-items:center;gap:4px}#lsov .chk input{width:auto;min-height:0}
#lsov fieldset.lfs{border:0;background:var(--card,#f4f4f2);border-radius:18px;padding:4px 16px 14px;margin:0 0 14px;position:relative}
#lsov fieldset.lfs>legend{float:left;width:100%;display:flex;align-items:center;gap:10px;padding:14px 0 10px;margin:0 0 4px;border-bottom:1px solid var(--line,#e3e3e3);font-size:16px}
#lsov fieldset.lfs>legend+*{clear:both}
#lsov .lsn{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--ink,#141414);color:var(--bg,#fff);font-size:13px;font-weight:800}
#lsov .lst{flex:1;min-width:0}
#lsov .lsp{flex:none;font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--bg,#fff);color:var(--sub,#666);font-variant-numeric:tabular-nums}
#lsov .lsp:empty{display:none}
#lsov .lsp.full{background:#5fb85a;color:#fff}
#lsov .lsp.full::before{content:'✓ '}
#lsov fieldset.lfs .lq{display:block;padding:12px 0;border-bottom:1px solid var(--line,#e3e3e3)}
#lsov fieldset.lfs .lq:last-child{border-bottom:0}
#lsov fieldset.lfs .lq>span:first-child{display:block;font-weight:600;font-size:15px;margin:0 0 8px;padding-left:24px;position:relative}
#lsov fieldset.lfs .lq>span:first-child::before{content:'';position:absolute;left:0;top:3px;width:14px;height:14px;border-radius:50%;border:1.5px solid var(--line,#ccc);box-sizing:border-box}
#lsov fieldset.lfs .lq.done>span:first-child::before{border:0;background:#5fb85a url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3.5 7.2l2.3 2.3 4.7-4.9' fill='none' stroke='%23fff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/14px no-repeat}
#lsov fieldset.lfs .lyn{display:flex;gap:0;flex-wrap:nowrap;background:var(--bg,#fff);border:1px solid var(--line,#ddd);border-radius:12px;padding:3px;max-width:420px}
#lsov fieldset.lfs .lyn button{flex:1 1 0;min-width:0;min-height:42px;border:0;border-radius:9px;background:none;font-weight:600;font-size:14.5px;transition:background .15s,color .15s}
#lsov fieldset.lfs .lyn button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff)}
#lsov fieldset.lfs .lsc{max-width:520px;gap:4px}
#lsov fieldset.lfs .lsc button{min-height:40px;border-radius:10px;background:var(--bg,#fff);font-weight:600;border-color:var(--line,#ddd)}
#lsov fieldset.lfs .lsc button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff);border-color:var(--ink,#141414);transform:scale(1.06)}
#lsov fieldset.lfs .lg{padding:12px 0 4px;gap:12px}
#lsov fieldset.lfs label{font-size:13px;font-weight:600;color:var(--sub,#555)}
#lsov fieldset.lfs input{background:var(--bg,#fff);border-color:var(--line,#ddd);min-height:46px;font-size:16px;font-weight:600;color:var(--ink,#141414)}
#lsov fieldset.lfs input.done:not(.bad){border-color:#5fb85a}
#lsov input:focus,#lsov select:focus,#lsov textarea:focus{outline:none;border-color:var(--ink,#141414);box-shadow:0 0 0 3px rgba(20,20,20,.14);box-shadow:0 0 0 3px color-mix(in srgb,var(--ink,#141414) 14%,transparent)}
#lsov .lprog{position:sticky;top:64px;z-index:2;display:flex;align-items:center;gap:12px;background:var(--bg,#fff);padding:8px 0 10px;margin:0 0 6px}
#lsov .lprog i{flex:1;height:8px;border-radius:99px;background:var(--card,#eee);overflow:hidden}
#lsov .lprog b{display:block;height:100%;border-radius:99px;background:var(--ink,#141414);transition:width .3s}
#lsov .lprog.full b{background:#5fb85a}
#lsov .lpr>span{font-size:12.5px;font-weight:700;color:var(--sub,#666);white-space:nowrap;font-variant-numeric:tabular-nums}
#lsov .lbody fieldset:not(.lfs){border:0;background:var(--card,#f4f4f2);border-radius:18px;padding:4px 16px 14px}
#lsov .lbody fieldset:not(.lfs)>legend{float:left;width:100%;padding:14px 0 8px;font-size:16px;font-weight:700}
#lsov .lbody fieldset:not(.lfs)>legend+*{clear:both}
#lsov .lbody fieldset:not(.lfs) input,#lsov .lbody fieldset:not(.lfs) select,#lsov .lbody fieldset:not(.lfs) textarea{background:var(--bg,#fff)}
#lsov .lbody .lbox{background:none;border:0;padding:4px 2px 10px;font-size:15px}
@media(min-width:861px){#lsov fieldset.lfs .lq{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,360px);align-items:center;gap:20px}#lsov fieldset.lfs .lq.lqs{grid-template-columns:minmax(0,1fr) minmax(320px,440px)}#lsov fieldset.lfs .lq>span:first-child{margin:0}#lsov fieldset.lfs .lyn{max-width:none}}
#lsov .lhead{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;padding:14px 2px 6px!important}
#lsov .lhead small{flex-basis:100%;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--sub,#666)}
#lsov .lhead b{font-size:22px}
#lsov .lhead>span{font-size:13px;color:var(--sub,#666)}
#lsov .lprog{flex-direction:column;align-items:stretch;gap:8px}
#lsov .lpr{display:flex;align-items:center;gap:12px}
#lsov .lnav{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
#lsov .lnav::-webkit-scrollbar{display:none}
#lsov .lnav button{flex:none;display:flex;align-items:center;gap:6px;min-height:34px;padding:0 12px 0 5px;border-radius:99px;border:1px solid var(--line,#ddd);background:var(--bg,#fff);color:inherit;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
#lsov .lnav em{font-style:normal;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--card,#eee);font-size:12px;font-weight:800}
#lsov .lnav button.part em{background:#f1dcb4;background:color-mix(in srgb,#e9a943 30%,var(--card,#eee))}
#lsov .lnav button.full em{background:#5fb85a;color:#fff}
#lsov .lnav button.cur{border-color:var(--ink,#141414);background:var(--ink,#141414);color:var(--bg,#fff)}
#lsov .lnav button.cur em{background:var(--bg,#fff);color:var(--ink,#141414)}
#lsov .lun{position:relative;display:block}
#lsov .lun i{position:absolute;right:12px;top:50%;transform:translateY(-50%);font-style:normal;font-size:13px;font-weight:600;color:var(--sub,#777);pointer-events:none}
#lsov .lun input{padding-right:64px}
#lsov .lscl{display:flex;justify-content:space-between;max-width:520px;margin-top:5px;font-size:12px;color:var(--sub,#777)}
#lsov .lact{position:sticky;bottom:0;z-index:3;background:var(--bg,#fff);margin:8px -16px 0!important;padding:12px 16px calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--line,#e3e3e3);box-shadow:0 -6px 18px rgb(0 0 0/.06)}
#lsov .lact .lb:first-child{flex:1 1 220px}
@media(min-width:861px){#lsov fieldset.lfs .lg{grid-template-columns:repeat(auto-fill,minmax(200px,280px))}#lsov .lnav button span{display:inline}#lsov .lact{margin:8px 0 0!important;border-radius:16px;border:1px solid var(--line,#e3e3e3)}}
@media(max-width:860px){#lsov .lnav button span{display:none}#lsov .lnav button{padding:0 5px}#lsov .lnav button.cur span{display:inline;padding-right:6px}}
@media(max-width:600px){#lsov .lsrc{display:flex;width:100%}#lsov .lsrc button{flex:1;white-space:nowrap;font-size:13px;padding:0 8px}}
@media(max-width:600px){#lsov fieldset.lfs{padding:2px 14px 12px;border-radius:16px}#lsov fieldset.lfs .lyn{max-width:none}#lsov fieldset.lfs .lsc{grid-template-columns:repeat(11,1fr);max-width:none}#lsov fieldset.lfs .lsc button{min-height:38px;font-size:13px;border-radius:8px}#lsov .lprog{top:58px}}
#lsimg{position:fixed;inset:0;z-index:9100;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:16px}#lsimg img,#lsimg iframe{max-width:100%;max-height:100%;background:#fff}#lsimg iframe{width:100%;height:100%}#lsimg button{position:absolute;top:10px;right:10px;width:44px;height:44px;border-radius:50%;border:0;font-size:24px;cursor:pointer}
@media(max-width:600px){#lsov .lhd h2{font-size:17px}#lsov .lpill{display:none}#lsov table.rt thead{display:none}#lsov table.rt tr{display:block;border:1px solid var(--line,#ddd);border-radius:12px;padding:8px 10px;margin:0 0 8px}#lsov table.rt td{display:block;border:0;padding:2px 0}}
/* B 17.12.: Check Schritt für Schritt */
#lsov .lwiz fieldset.lfs{display:none}#lsov .lwiz fieldset.lfs.on{display:block;animation:lwzin .18s ease-out}@keyframes lwzin{from{opacity:.4;transform:translateY(6px)}to{opacity:1;transform:none}}
#lsov .lwiz:not(.last)~.lact{display:none}
#lsov .lwz{position:sticky;bottom:0;z-index:3;display:flex;align-items:center;gap:10px;margin:14px -4px 0;padding:10px 4px calc(env(safe-area-inset-bottom,0px) + 10px);background:var(--bg,#fff);border-top:1px solid var(--line,#e2e0db)}
.lwz span{flex:1;text-align:center;font-size:13px;font-weight:600;color:var(--muted,#74736f)}#lsov .lwz .lb{min-height:48px;min-width:110px}.lwz .lb:disabled{opacity:.35}.lwz [hidden]{display:none}
#lsov.lwizon fieldset.lfs .lyn button{min-height:48px;font-size:16px}#lsov.lwizon fieldset.lfs .lsc{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}#lsov.lwizon fieldset.lfs .lsc button{min-height:44px;min-width:0;font-size:16px}
#lsov.lwizon .lq{scroll-margin:120px}#lsov.lwizon .lq.done>span{opacity:.75}
.lamp{display:grid;gap:6px;margin-top:14px}.lamp[hidden]{display:none}.lamr{padding:10px 12px;border-radius:12px;background:var(--card,#f6f5f2);border-left:4px solid #cfcfcf;font-size:14px;line-height:1.35}.lamr small{display:block;margin-top:2px;color:var(--muted,#74736f);font-size:13px}
.lamr.g{border-left-color:#5fb85a}.lamr.y{border-left-color:#e9a943}.lamr.r{border-left-color:#e35d52}.lamr .amp{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;vertical-align:0}.lamr .amp.g{background:#5fb85a}.lamr .amp.y{background:#e9a943}.lamr .amp.r{background:#e35d52}
.lres{display:flex;align-items:center;gap:10px;justify-content:space-between;font-size:14px}
.lprev{display:block;margin-top:3px;font-size:12px;font-weight:500;color:var(--muted,#8a8984)}.lq>span .lprev{margin-top:2px}
#lsov .lprev{display:inline-block!important;width:auto!important;align-self:flex-start;justify-self:start;max-width:100%;margin:4px 0 2px;padding:2px 10px;border-radius:999px;background:var(--kb2,rgba(0,0,0,.05));border:0;box-shadow:none;color:var(--muted,#8a8984)}
.lbadm{display:block;margin-top:4px;font-size:13px;font-weight:600;color:#e35d52}.lbadm[hidden]{display:none}
.lkmb{display:flex;align-items:center;gap:10px;margin:10px 0 4px}.lkmb small{font-size:12.5px;color:var(--muted,#74736f);line-height:1.35}.lkmb .lb{flex:none}
#lsov.lkm .ltabs,#lsov.lkm .lhead,#lsov.lkm .lbody>fieldset:not(.lfs),#lsov.lkm .lamp,#lsov.lkm .lres,#lsov.lkm .lprev{display:none!important}
#lsov.lkm{font-size:18px}#lsov.lkm fieldset.lfs .lq>span,#lsov.lkm fieldset.lfs label{font-size:18px;line-height:1.4}#lsov.lkm fieldset.lfs legend .lst{font-size:22px}
#lsov.lkm fieldset.lfs .lyn button{min-height:56px;font-size:18px}#lsov.lkm fieldset.lfs .lsc button{min-height:52px;font-size:18px}#lsov.lkm fieldset.lfs input{font-size:20px;min-height:52px}
#lsov.lkm .lkmb{justify-content:flex-end}#lsov.lkm .lkmb small{display:none}
.lfin{padding:6px 0 20px}.lfinh{display:flex;align-items:center;gap:12px;margin:6px 0 10px}.lfinh b{display:block;font-size:20px}.lfinh small{color:var(--muted,#74736f)}.lfok{width:44px;height:44px;border-radius:50%;background:#5fb85a;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;flex:none}
.lsum2{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0 0 12px;font-size:15px}.lsum2 b{font-size:18px;margin-right:3px}.lsum2 .amp,.lfgrid .amp{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:5px}.amp.g{background:#5fb85a}.amp.y{background:#e9a943}.amp.r{background:#e35d52}.amp.n{background:#cfcfcf}
.lfgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px}.lfgrid .lamr small{font-size:13px}.lfgrid .lamr .lnx{color:inherit;margin-top:4px}
.lfnext{display:grid;gap:8px}.lfn{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#e2e0db)}.lfn b{display:block}.lfn small{color:var(--muted,#74736f);font-size:13px}.lfn .lb{min-height:44px;flex:none}
.lfact{margin-top:16px}.lfact .lb{min-height:48px}.lfact .lb:first-child{flex:1 1 200px}
#lsov.lwizon .lnav{justify-content:flex-start;flex-wrap:nowrap}#lsov.lwizon .lnav>button:first-child{margin-left:auto}#lsov.lwizon .lnav>button:last-child{margin-right:auto}@media(max-width:600px){#lsov.lwizon .lnav button.cur span{display:none}#lsov.lwizon .lnav{gap:4px}#lsov.lwizon .lnav button{padding:0 4px}}#lsov.lwizon .lnav button span{display:none}#lsov.lwizon .lnav button{padding:0 5px;min-height:36px}#lsov.lwizon .lnav button.cur span{display:inline;padding-right:8px}
#lsov.lwizon .lnav button em{width:26px;height:26px}
#lsov.lwizon .lprog{box-shadow:0 8px 12px -10px rgba(0,0,0,.18)}
#lsov fieldset.lfs .lg{align-items:start}#lsov fieldset.lfs .lg>label{justify-content:flex-start}
@media(min-width:700px){#lsov.lwizon fieldset.lfs .lg{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}}
#lsov label[hidden]{display:none!important}
.lcalc{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 2px}.lcalc[hidden]{display:none}.lcalc span{flex:1 1 90px;max-width:170px;display:flex;flex-direction:column;padding:8px 12px;border-radius:12px;background:var(--bg,#fff);border:1px solid var(--line,#e2e0db);min-width:0}.lcalc small{font-size:11.5px;color:var(--muted,#74736f);text-transform:uppercase;letter-spacing:.04em}.lcalc b{font-size:20px;font-variant-numeric:tabular-nums}
.lnewr{display:flex;gap:8px;align-items:stretch}.lnewr input{flex:1;min-width:0}.lnewr .lb{flex:none;min-height:44px;white-space:nowrap}
.linfo{margin:12px 0 4px;padding:10px 12px;border-radius:12px;background:var(--bg,#fff);border:1px dashed var(--line,#d9d8d3);font-size:13.5px;line-height:1.45;color:inherit}
.lhint{display:block;font-size:12px;font-weight:500;line-height:1.35;color:var(--muted,#74736f)}
#lsov .lqk .lyn{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;width:100%}#lsov .lqk .lyn button{min-height:46px;font-size:14px;line-height:1.2;padding:6px 8px;white-space:normal}
#lsov .lqk{flex-direction:column;align-items:stretch!important}#lsov .lqk>span{margin-bottom:8px}
.lsig{display:grid;gap:6px;margin:10px 0 4px}.lsigl{font-size:13px;font-weight:600;color:var(--muted,#74736f)}.lsig canvas{width:100%;max-width:520px;aspect-ratio:10/3;height:auto;background:#fff;border:1.5px dashed var(--line,#bdbcb7);border-radius:12px;touch-action:none;cursor:crosshair}.lsig .lb{justify-self:start}
.lgsug{margin:6px 0 10px}.lgsug[hidden]{display:none}.lgsug small{display:block;font-size:12.5px;color:var(--muted,#74736f);margin-bottom:6px}.lgsug>div{display:flex;flex-wrap:wrap;gap:6px}.lgs{min-height:40px;padding:6px 12px;border-radius:999px;border:1px solid var(--line,#d9d8d3);background:var(--bg,#fff);color:inherit;font:inherit;font-size:13.5px;cursor:pointer}.lgs:disabled{opacity:.45}
.lrt{display:flex!important;align-items:flex-end;gap:10px;flex-wrap:wrap}.lrt label{flex:0 1 220px}.lrt .lb{min-height:44px}
.lchips{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}.lchips button{min-width:40px;min-height:36px;padding:4px 10px;border-radius:999px;border:1px solid var(--line,#d9d8d3);background:var(--bg,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;cursor:pointer}.lchips button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff);border-color:var(--ink,#141414)}
#lsov.lkm .lchips button{min-height:46px;min-width:52px;font-size:17px}
.lbd{display:flex!important;align-items:center;gap:12px;flex-wrap:wrap}.lbd label{flex:0 1 230px}.lage{font-size:15px;font-weight:700;padding-top:18px}
.lrt .lchips{margin:0 0 4px}
/* B 17.12. 14:40: Schrittleiste passt immer, erledigt = Haken */
#lsov .lprog,#lsov .lnav,#lsov .lpr{min-width:0;max-width:100%}
#lsov .lpr>span{flex:none}
#lsov.lwizon .lnav{scroll-behavior:smooth}
#lsov.lwizon .lnav button.full:not(.cur) em{font-size:0}#lsov.lwizon .lnav button.full:not(.cur) em::before{content:'✓';font-size:14px}
#lsov.lwizon .lnav button.cur{box-shadow:0 0 0 2px var(--bg,#fff),0 0 0 4px var(--ink,#141414)}
@media(max-width:600px){#lsov.lwizon .lnav{gap:3px;overflow:visible;justify-content:space-between}#lsov.lwizon .lnav>button:first-child,#lsov.lwizon .lnav>button:last-child{margin:0}#lsov.lwizon .lnav button{flex:1 1 0;min-width:0;max-width:40px;justify-content:center;padding:0;min-height:34px;border:0;background:transparent}#lsov.lwizon .lnav button.cur{background:transparent;box-shadow:none;color:inherit}#lsov.lwizon .lnav button em{width:30px;height:30px;flex:none}#lsov.lwizon .lnav button.cur em{background:var(--ink,#141414);color:var(--bg,#fff);box-shadow:0 0 0 2px var(--bg,#fff),0 0 0 4px var(--ink,#141414)}#lsov.lwizon .lnav button.cur span{display:none}}
#lsov .lstn{font-size:12.5px;font-weight:700;color:var(--sub,#666);margin:-2px 0 0}
#lsov .ltabs .lts{display:none}@media(max-width:600px){#lsov .ltabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;overflow:visible}#lsov .ltabs button{padding:0 4px;font-size:13.5px;min-width:0}#lsov .ltabs .ltl{display:none}#lsov .ltabs .lts{display:inline}}
/* B 17.12. 17:02: Kachel-Stil wie Live-Test/Übersicht (KTSW-Variablen), Text nie abgeschnitten */
#lsov{--kb:var(--ktbg,var(--card,#f4f4f2));--kbd:var(--ktbd,#e2e4e8);--ksh:var(--ktsh,none);--kr:var(--ktrow,#fff);--krb:var(--ktrbd,#e7e9ec);--ki:var(--ktink,#16171a);--ks:var(--ktsub,#6a6e75)}
#lsov fieldset.lfs,#lsov .lcard,#lsov .lfin,#lsov .lres{background:var(--kb);border:1px solid var(--kbd);box-shadow:var(--ksh);color:var(--ki);border-radius:20px}
#lsov fieldset.lfs{padding:4px 14px 14px}
#lsov fieldset.lfs>legend{border-bottom:0;padding:14px 2px 6px;font-size:17px;font-weight:800}
#lsov .lsn{background:var(--ktmet,#fff);color:var(--ktic,#16171a);box-shadow:var(--ktring,0 0 0 1px rgb(22 23 26/.14),0 2px 6px rgb(22 23 26/.1));border-radius:11px;width:32px;height:32px}
#lsov fieldset.lfs .lsp{color:var(--ks)}
#lsov fieldset.lfs>p,#lsov fieldset.lfs .lfd,#lsov fieldset.lfs legend+p{color:var(--ks)}
#lsov fieldset.lfs .lq{background:var(--kr);border:1px solid var(--krb);border-radius:15px;padding:12px;margin:8px 0 0}
#lsov fieldset.lfs .lq:last-child{border-bottom:1px solid var(--krb)}
#lsov fieldset.lfs .lg{gap:8px}
#lsov fieldset.lfs .lg>label{background:var(--kr);border:1px solid var(--krb);border-radius:15px;padding:10px 12px;color:var(--ki)}
#lsov fieldset.lfs .lg>label.lbd{background:none;border:0;padding:0}
#lsov fieldset.lfs .lyn{background:rgba(22,23,26,.07);background:color-mix(in srgb,var(--ki) 7%,transparent);border:0;border-radius:14px;padding:4px;gap:4px}
#lsov fieldset.lfs .lyn button{border-radius:11px;min-height:42px;color:var(--ki)}
#lsov fieldset.lfs .lyn button[aria-pressed=true]{background:#16171a;color:#fff;font-weight:800;box-shadow:0 1px 2px rgb(22 23 26/.08),0 3px 10px rgb(22 23 26/.12)}
#lsov fieldset.lfs .lsc button,#lsov .lchips button{background:var(--kr);border:1px solid var(--krb);color:var(--ki)}
#lsov fieldset.lfs .lsc button[aria-pressed=true],#lsov .lchips button[aria-pressed=true]{background:#16171a;border-color:#16171a;color:#fff}
html[data-theme=dark] #lsov fieldset.lfs .lyn button[aria-pressed=true],html[data-theme=dark] #lsov fieldset.lfs .lsc button[aria-pressed=true],html[data-theme=dark] #lsov .lchips button[aria-pressed=true]{background:#f4f4f2;border-color:#f4f4f2;color:#16171a}
#lsov .lamr{background:var(--kr);border:1px solid var(--krb);border-left-width:4px;border-radius:14px}
#lsov .lfn{background:var(--kr);border-color:var(--krb);border-radius:14px}
#lsov .lhint,#lsov .lscl,#lsov .lsub{color:var(--ks)}
/* nichts abschneiden: Umbruch statt Überlauf */
#lsov :is(label,.lq>span,legend .lst,.lamr,.lfn,.lcard,button,small,b){overflow-wrap:break-word;min-width:0}#lsov legend .lst{hyphens:auto;-webkit-hyphens:auto}#lsov fieldset.lfs .lg>.lbd{grid-column:1/-1}#lsov .lbdw>label{flex:1 1 100%!important}#lsov fieldset.lfs .lbdw .oxbd,#lsov fieldset.lfs .lbdw .oxbdb{display:block;width:100%}
#lsov .lbody>fieldset:not(.lfs){background:var(--kb);border:1px solid var(--kbd);box-shadow:var(--ksh);border-radius:20px;color:var(--ki)}
#lsov .ltabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;overflow:visible;padding:0}#lsov .ltabs button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:62px;padding:8px 4px;border-radius:14px;border:1px solid var(--krb,var(--line,#ddd));background:var(--bg,#fff);color:var(--ink,#141414);box-shadow:0 4px 12px rgb(58 61 67/.08);font-size:14px}#lsov .ltabs button[aria-pressed=true]{background:var(--bg,#fff);color:var(--ink,#141414);border-color:var(--ink,#141414);box-shadow:inset 0 0 0 1px var(--ink,#141414);font-weight:700}@media(max-width:600px){#lsov .ltabs{gap:6px}#lsov .ltabs button{font-size:12.5px;min-height:58px;padding:6px 2px}}
#lsov fieldset.lfs .lyn button,#lsov .ltabs button,#lsov .lact .lb,#lsov .lwiz .lb{white-space:normal;line-height:1.2;padding-top:4px;padding-bottom:4px}
#lsov fieldset.lfs label{font-size:13.5px}
#lsov .lscl{gap:8px}#lsov .lscl span{min-width:0}#lsov .lscl small{font-size:12.5px;line-height:1.3}#lsov .lscl small:last-child{text-align:right}
@media(max-width:380px){#lsov fieldset.lfs{padding:2px 10px 12px}#lsov fieldset.lfs .lq{padding:10px}#lsov fieldset.lfs .lsc{gap:2px}#lsov fieldset.lfs .lsc button{font-size:13px}#lsov .lchips button{min-width:36px;padding:4px 8px}}
/* B 17.12. 17:54: Abstände, Zeilenhöhe, Lesegrösse */
#lsov .lun input{padding-right:calc(var(--uw,3em) + 22px)}#lsov .lun i{font-size:13px;max-width:55%;white-space:nowrap}
#lsov :is(.lhint,.lprev,.lscl,.lsub){font-size:13px;line-height:1.4}
#lsov fieldset.lfs .lq>span:first-child{line-height:1.38;margin-bottom:10px}
#lsov fieldset.lfs label{line-height:1.35}
#lsov fieldset.lfs .lyn button,#lsov .lchips button,#lsov .lact .lb,#lsov .lwiz .lb{line-height:1.3}
#lsov fieldset.lfs .lq{margin-top:10px}#lsov fieldset.lfs .lg{gap:10px}
#lsov fieldset.lfs .lg>label .lun{margin-top:6px}
#lsov fieldset.lfs .lhint{margin-top:6px}
#lsov .lchips{gap:6px;margin-top:8px}
#lsov fieldset.lfs>legend+p,#lsov fieldset.lfs .lfd{line-height:1.4;margin:2px 2px 4px}
#lsov .lamr{line-height:1.4}#lsov .lamr small{display:block;margin-top:3px}
/* B 17.12. 18:22: Auswahl ab 3 Möglichkeiten als ganze Zeilen untereinander (Liste mit Radio-Punkt) */
#lsov fieldset.lfs .lqk .lyn{display:flex!important;flex-direction:column;gap:6px;background:none;padding:0;border-radius:0;max-width:none;width:100%}
#lsov fieldset.lfs .lqk .lyn button{flex:none;display:flex;align-items:center;gap:12px;width:100%;min-height:46px;padding:10px 14px;text-align:left;font-size:15px;font-weight:600;line-height:1.3;border-radius:13px;background:var(--kr,#fff);border:1px solid var(--krb,#e7e9ec);color:var(--ki,#16171a);box-shadow:none;transform:none}
#lsov fieldset.lfs .lqk .lyn button::before{content:'';flex:none;width:20px;height:20px;border-radius:50%;border:2px solid rgba(22,23,26,.3);border:2px solid color-mix(in srgb,var(--ki,#16171a) 30%,transparent);box-sizing:border-box}
#lsov fieldset.lfs .lqk .lyn button[aria-pressed=true]{background:#16171a;border-color:#16171a;color:#fff;font-weight:700;box-shadow:0 3px 10px rgb(22 23 26/.14)}
#lsov fieldset.lfs .lqk .lyn button[aria-pressed=true]::before{border:0;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.3l3 3 6-6.3' fill='none' stroke='%2316171a' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/20px no-repeat}
html[data-theme=dark] #lsov fieldset.lfs .lqk .lyn button{background:rgb(255 255 255/.04)}
html[data-theme=dark] #lsov fieldset.lfs .lqk .lyn button[aria-pressed=true]{background:#f4f4f2;border-color:#f4f4f2;color:#16171a}
html[data-theme=dark] #lsov fieldset.lfs .lqk .lyn button[aria-pressed=true]::before{background-color:#16171a;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.3l3 3 6-6.3' fill='none' stroke='%23f4f4f2' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
#lsov.lkm fieldset.lfs .lqk .lyn button{min-height:56px;font-size:18px}
@media(min-width:700px){#lsov fieldset.lfs .lqk .lyn{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}}
/* B 17.12. 20:30: Zahlenreihe oben – nichts überlappt (kein Ring nach aussen, feste Kreise mit Abstand) */
#lsov.lwizon .lnav button.cur{box-shadow:none}
#lsov.lwizon .lnav button em{box-shadow:none!important;outline:0}
#lsov.lwizon .lnav button.cur em{background:var(--ink,#16171a)!important;color:var(--bg,#fff)!important}
#lsov.lwizon .lnav button.full:not(.cur) em{background:#d7e8dd;background:color-mix(in srgb,#2e8b57 16%,var(--card,#eee));color:#1f6e43}
html[data-theme=dark] #lsov.lwizon .lnav button.full:not(.cur) em{color:#7fd6a2}
@media(max-width:600px){#lsov.lwizon .lnav{gap:0;justify-content:space-between;padding-left:2px;padding-right:2px}#lsov.lwizon .lnav button{flex:0 0 auto;width:auto;max-width:none;min-width:0;padding:0}#lsov.lwizon .lnav button em{width:min(28px,calc((100vw - 40px) / 10 - 5px));height:min(28px,calc((100vw - 40px) / 10 - 5px));font-size:12.5px}#lsov.lwizon .lnav button.cur em{box-shadow:none!important}}
#lsov .lpill{font-size:12px}
#lsov fieldset.lfs .lq.lqk{display:flex!important;flex-direction:column!important;align-items:stretch!important;grid-template-columns:none!important}#lsov fieldset.lfs .lq.lqk>span:first-child{max-width:none;width:auto}
#lsov .lqci{flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:8px!important;min-height:0!important;height:auto!important}#lsov .lqci>span:first-child{flex:0 0 auto!important}#lsov .lqci .lsc{display:flex;gap:4px;flex-wrap:nowrap;flex:0 0 auto;max-width:none}#lsov .lqci>.lsc,#lsov .lqci>.lchips{flex:0 0 auto}#lsov .lqci .lsc button{max-height:48px}#lsov .lqci .lsc button{flex:1 1 0;min-width:0;min-height:40px;border-radius:10px;border:1px solid var(--krb,#e7e9ec);background:var(--kr,#fff);color:inherit;font:inherit;font-weight:600}#lsov .lqci .lsc button[aria-pressed=true],#lsov .lqci .lchips button[aria-pressed=true]{background:#16171a;color:#fff;border-color:#16171a}html[data-theme=dark] #lsov .lqci .lsc button[aria-pressed=true],html[data-theme=dark] #lsov .lqci .lchips button[aria-pressed=true]{background:#f4f4f2;color:#16171a}
/*LSOPT> Chat 1, 19.12. (Andrin 00:47 «Lebensstil optimieren, keine Farben, zu grosse Abstände»): Lücke bei Auswahlfragen weg, Kopf kompakt, Farbe pro Abschnitt */
#lsov .lq.lqk{flex-wrap:nowrap}#lsov .lq.lqk>span{flex:none}
#lsov .lq,#lsov fieldset.lfs{scroll-margin-top:var(--lsh,140px)}
#lsov .lprog{padding:6px 0 8px!important;gap:6px!important;margin-bottom:4px!important}#lsov .lprog .lnav{padding-top:4px!important;padding-bottom:4px!important}
#lsov .lpr{display:flex;align-items:center;gap:10px}#lsov .lpr span{white-space:nowrap;font-size:12px;font-weight:700}
#lsov .lbody fieldset.lfs:nth-of-type(10n+1),#lsov .lnav button:nth-child(10n+1){--la:#2b6cb0}#lsov .lbody fieldset.lfs:nth-of-type(10n+2),#lsov .lnav button:nth-child(10n+2){--la:#2a7d4a}#lsov .lbody fieldset.lfs:nth-of-type(10n+3),#lsov .lnav button:nth-child(10n+3){--la:#c05621}#lsov .lbody fieldset.lfs:nth-of-type(10n+4),#lsov .lnav button:nth-child(10n+4){--la:#975a16}#lsov .lbody fieldset.lfs:nth-of-type(10n+5),#lsov .lnav button:nth-child(10n+5){--la:#4c51bf}#lsov .lbody fieldset.lfs:nth-of-type(10n+6),#lsov .lnav button:nth-child(10n+6){--la:#c53030}#lsov .lbody fieldset.lfs:nth-of-type(10n+7),#lsov .lnav button:nth-child(10n+7){--la:#b83280}#lsov .lbody fieldset.lfs:nth-of-type(10n+8),#lsov .lnav button:nth-child(10n+8){--la:#744210}#lsov .lbody fieldset.lfs:nth-of-type(10n+9),#lsov .lnav button:nth-child(10n+9){--la:#6b46c1}#lsov .lbody fieldset.lfs:nth-of-type(10n+10),#lsov .lnav button:nth-child(10n+10){--la:#0f766e}
#lsov .lprog b{background:var(--la,#141414)!important}#lsov .lprog.full b{background:#5fb85a!important}
#lsov .lbody fieldset.lfs{box-shadow:inset 0 4px 0 var(--la),var(--ktsh,0 1px 2px rgb(0 0 0/.05))}
#lsov fieldset.lfs .lsn{background:var(--la)!important;color:#fff!important;box-shadow:0 2px 6px transparent!important;box-shadow:0 2px 6px color-mix(in srgb,var(--la) 35%,transparent)!important}
#lsov fieldset.lfs legend .lst{color:var(--la)}
#lsov .lnav button em{background:var(--bg,#fff)!important;background:color-mix(in srgb,var(--la) 14%,var(--bg,#fff))!important;color:var(--la)!important}
#lsov .lnav button.part em{background:var(--bg,#fff)!important;background:color-mix(in srgb,var(--la) 34%,var(--bg,#fff))!important;color:var(--la)!important}
#lsov .lnav button.full em{background:var(--la)!important;color:#fff!important}
#lsov .lnav button.cur{background:var(--la)!important;border-color:var(--la)!important;color:#fff!important}#lsov .lnav button.cur em{background:#fff!important;color:var(--la)!important}
#lsov fieldset.lfs :is(.lyn,.lsc,.lchips) button[aria-pressed=true],#lsov fieldset.lfs .lqk .lyn button[aria-pressed=true]{background:var(--la)!important;border-color:var(--la)!important;color:#fff!important;box-shadow:0 3px 10px transparent!important;box-shadow:0 3px 10px color-mix(in srgb,var(--la) 30%,transparent)!important}
#lsov fieldset.lfs .lqk .lyn button[aria-pressed=true]::before{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.3l3 3 6-6.3' fill='none' stroke='%23333' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")!important;background-color:#fff!important}
#lsov fieldset.lfs .lq.done>span:first-child::before{background-color:var(--la)!important}
#lsov fieldset.lfs input[data-k].done{border-color:var(--la)!important;border-color:color-mix(in srgb,var(--la) 55%,transparent)!important}
#lsov .lg:has([data-newn]){grid-template-columns:minmax(0,1fr)!important}#lsov .lnewr{display:flex;gap:8px}#lsov .lnewr input{flex:1;min-width:0}
#lsov .lsum2{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0!important}
#lsov .lsum2 .ls2{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:10px 12px;border-radius:14px;font-size:12px;font-weight:600;line-height:1.25}
#lsov .lsum2 .ls2 b{font-size:26px;line-height:1.1;font-weight:800}#lsov .lsum2 .ls2 .amp{display:none}
#lsov .ls2.g{background:#e3f4ea;color:#1f6b40}#lsov .ls2.y{background:#fbf0d2;color:#7a5a06}#lsov .ls2.r{background:#fbe1e1;color:#9b2424}
#lsov .lfgrid .lamr,#lsov .lamp .lamr{border-left-width:5px!important;border-left-style:solid!important}
#lsov .lamr.g{border-left-color:#5fb85a!important;background:var(--kr,#fff)!important;background:color-mix(in srgb,#5fb85a 7%,var(--kr,#fff))!important}
#lsov .lamr.y{border-left-color:#e9a943!important;background:var(--kr,#fff)!important;background:color-mix(in srgb,#e9a943 10%,var(--kr,#fff))!important}
#lsov .lamr.r{border-left-color:#e35d52!important;background:var(--kr,#fff)!important;background:color-mix(in srgb,#e35d52 8%,var(--kr,#fff))!important}
#lsov .lamr .lnx{margin-top:6px!important;padding-top:6px;border-top:1px dashed rgba(127,127,127,.25);border-top:1px dashed color-mix(in srgb,var(--ki,#16171a) 18%,transparent);font-weight:600}
#lsov .lamr .lnx::before{content:'→ ';font-weight:800}
#lsov .lfok{background:#5fb85a!important;color:#fff!important}
#lsov table.rt tr:has(.amp.g){box-shadow:inset 5px 0 0 #5fb85a}#lsov table.rt tr:has(.amp.y){box-shadow:inset 5px 0 0 #e9a943;background:transparent;background:color-mix(in srgb,#e9a943 7%,transparent)}#lsov table.rt tr:has(.amp.r){box-shadow:inset 5px 0 0 #e35d52;background:transparent;background:color-mix(in srgb,#e35d52 7%,transparent)}
html[data-theme=dark] #lsov .ls2.g{background:#173a27;color:#9fe0b8}html[data-theme=dark] #lsov .ls2.y{background:#3d3210;color:#f3d77e}html[data-theme=dark] #lsov .ls2.r{background:#3f1a1a;color:#f3a6a6}
#lsov.lwizon:not(.lwz0) .lbody :is(.lhead,.lkmb,.lres,.lintro),#lsov.lwizon:not(.lwz0) .lbody fieldset:has(.lsrc){display:none!important}
#lsov.lwizon .lbody .lhead{display:none!important}
#lsov.lwizon .lbody fieldset:has(.lsrc){padding:10px 14px!important;margin:0 0 8px!important}#lsov.lwizon .lbody fieldset:has(.lsrc)>legend{display:none}
#lsov.lwizon .lbody fieldset:has(.lsrc) .lrow{gap:8px;flex-wrap:wrap}
#lsov.lwizon .lkmb{display:flex;align-items:center;gap:8px;margin:0 0 8px!important}#lsov.lwizon .lkmb small{display:none}
#lsov.lwizon .lintro{margin:0 0 6px!important;font-size:12.5px}
#lsov fieldset.lfs .lsc button:nth-child(1){--sc:#a52626}#lsov fieldset.lfs .lsc button:nth-child(2){--sc:#a54226}#lsov fieldset.lfs .lsc button:nth-child(3){--sc:#8c4f20}#lsov fieldset.lfs .lsc button:nth-child(4){--sc:#8c6620}#lsov fieldset.lfs .lsc button:nth-child(5){--sc:#8c7e20}#lsov fieldset.lfs .lsc button:nth-child(6){--sc:#838c20}#lsov fieldset.lfs .lsc button:nth-child(7){--sc:#6c8c20}#lsov fieldset.lfs .lsc button:nth-child(8){--sc:#548c20}#lsov fieldset.lfs .lsc button:nth-child(9){--sc:#48a526}#lsov fieldset.lfs .lsc button:nth-child(10){--sc:#2da526}#lsov fieldset.lfs .lsc button:nth-child(11){--sc:#26a53b}
#lsov fieldset.lfs .lsc button{background:var(--kr,#fff)!important;background:color-mix(in srgb,var(--sc) 11%,var(--kr,#fff))!important;border-color:rgba(127,127,127,.25)!important;border-color:color-mix(in srgb,var(--sc) 35%,transparent)!important;color:var(--sc)!important;font-weight:800}
#lsov fieldset.lfs .lsc button[aria-pressed=true]{background:var(--sc)!important;border-color:var(--sc)!important;color:#fff!important;box-shadow:0 3px 10px transparent!important;box-shadow:0 3px 10px color-mix(in srgb,var(--sc) 35%,transparent)!important;transform:scale(1.04)}
html[data-theme=dark] #lsov fieldset.lfs .lsc button:not([aria-pressed=true]){color:var(--sc)!important;color:color-mix(in srgb,var(--sc) 55%,#fff)!important}
#lsov .lgoal{margin:8px 0 12px;background:var(--kr,#fff);border:1px solid var(--krb,#e6e6e3);border-radius:18px;padding:12px 14px}#lsov .lgoal>label{display:flex}#lsov .lgdr{display:flex;align-items:flex-end;gap:6px;flex-wrap:wrap;margin-top:8px}#lsov .lgdd{flex:0 0 120px;min-width:0}#lsov .lgdd input{width:100%}#lsov .lgdq{display:flex;gap:5px;flex-wrap:wrap;padding-bottom:4px}#lsov .lgdq .lb{min-height:40px;padding:4px 9px;font-size:12.5px;white-space:nowrap}
#lsov .lwz .lb.lgo{animation:lsgo .75s ease}@keyframes lsgo{0%,100%{transform:none}50%{transform:scale(1.06);box-shadow:0 0 0 6px transparent;box-shadow:0 0 0 6px color-mix(in srgb,#5fb85a 30%,transparent)}}
@media (prefers-reduced-motion:reduce){#lsov .lwz .lb.lgo{animation:none}}
#lsov .lwheel{margin:10px auto 6px;max-width:440px;text-align:center}#lsov .lwheel svg{width:100%;height:auto;display:block;color:var(--ki,#16171a)}#lsov .lwheel figcaption{font-size:12px;color:var(--muted,#74736f);margin-top:2px}
#lsov .lwheel .lwa{transform-box:fill-box;transform-origin:center;animation:lswh .45s .35s cubic-bezier(.2,.8,.2,1.4) both}@keyframes lswh{from{transform:scale(0)}}#lsov .lwheel .lwpoly{stroke-dasharray:1400;animation:lswp .9s ease both}@keyframes lswp{from{stroke-dashoffset:1400;fill-opacity:0}}
@media (prefers-reduced-motion:reduce){#lsov .lwheel .lwa,#lsov .lwheel .lwpoly{animation:none}}
#lsov .lwheel figcaption{display:block}#lsov .lwheel figcaption .lwl{display:inline-block;margin:0 1px 6px;padding:4px 7px;border-radius:7px;font-size:11px;font-weight:700;color:#fff;background:#5fb85a}#lsov .lwheel figcaption .lwl.y{background:#e9a943}#lsov .lwheel figcaption .lwl.r{background:#e35d52}
/*LSRAD*/#lsov .amp.g{background:linear-gradient(180deg,#84cf76,#5fb85a)!important}#lsov .amp.y{background:linear-gradient(180deg,#f4c879,#e9a943)!important}#lsov .amp.r{background:linear-gradient(180deg,#ef8478,#e35d52)!important}#lsov .lwheel figcaption .lwl{background:linear-gradient(180deg,#84cf76,#5fb85a)!important;box-shadow:0 2px 6px rgba(95,184,90,.25)}#lsov .lwheel figcaption .lwl.y{background:linear-gradient(180deg,#f4c879,#e9a943)!important;box-shadow:0 2px 6px rgba(233,169,67,.25)}#lsov .lwheel figcaption .lwl.r{background:linear-gradient(180deg,#ef8478,#e35d52)!important;box-shadow:0 2px 6px rgba(227,93,82,.25)}
#lsov .lwheel figcaption .lwl,.lwheel figcaption .lwl{color:#1d1f22!important;font-size:12px;text-shadow:none}
body:has(#lsov:not([hidden])) .bdtoast{top:auto!important;bottom:calc(92px + env(safe-area-inset-bottom,0px))!important}
#lsov .lfin{padding:16px 14px 18px!important;border-radius:22px}
#lsov .lfinh{gap:10px!important;margin:0 0 12px!important}#lsov .lfinh>div{min-width:0;flex:1}
#lsov .lfok{width:30px!important;height:30px!important;font-size:16px!important;font-weight:800}
#lsov .lfinh b{font-size:17.5px!important;line-height:1.2}#lsov .lfinh small{display:block;margin-top:2px}
#lsov .lsum2{margin:0 0 6px!important}
#lsov .lwheel svg path{transition:opacity .2s}
html[data-theme=dark] #lsov .lwheel circle[r="26"],html[data-theme=dark] #lsov .lwheel circle[r="27"]{fill:#1d1e22}
/* Teil 6 (Andrin 08:26): Kacheln wie in der App (Metall: --ktbg/--ktbd/--ktsh) */
#lsov .lfin{background:none!important;border:0!important;box-shadow:none!important;padding:4px 0 18px!important}
#lsov .lfinh{background:var(--ktbg);border:1px solid var(--ktbd);border-radius:22px;box-shadow:var(--ktsh);padding:14px 16px!important;color:var(--ktink,inherit)}
#lsov .lsum2{gap:8px!important;margin:10px 0 10px!important}
#lsov .lsum2 .ls2{background:var(--ktbg)!important;border:1px solid var(--ktbd);border-radius:14px!important;min-height:58px;padding:8px 10px!important;color:var(--ktsub,#55585c)!important;font-size:11.5px!important;position:relative;box-shadow:0 4px 12px rgba(58,61,67,.08)}
#lsov .lsum2 .ls2 b{font-size:22px!important;color:var(--ktink,#16171a);display:flex;align-items:center;gap:6px}
#lsov .lsum2 .ls2 b::before{content:'';width:10px;height:10px;border-radius:50%;background:#5fb85a;box-shadow:0 0 0 3px transparent;box-shadow:0 0 0 3px color-mix(in srgb,#5fb85a 22%,transparent)}
#lsov .lsum2 .ls2.y b::before{background:#e9a943;box-shadow:0 0 0 3px transparent;box-shadow:0 0 0 3px color-mix(in srgb,#e9a943 22%,transparent)}#lsov .lsum2 .ls2.r b::before{background:#e35d52;box-shadow:0 0 0 3px transparent;box-shadow:0 0 0 3px color-mix(in srgb,#e35d52 22%,transparent)}
#lsov .lwheel{background:var(--ktbg);border:1px solid var(--ktbd);border-radius:22px;box-shadow:var(--ktsh);padding:12px 8px 10px;max-width:none!important;margin:0 0 12px!important}
#lsov .lwheel svg{max-width:400px;margin:0 auto;color:var(--ktink,#16171a)!important}
#lsov .lfgrid{gap:10px!important}
#lsov .lfgrid .lamr,#lsov .lamp .lamr{background:var(--ktbg)!important;border:1px solid var(--ktbd)!important;border-left:5px solid var(--ktbd)!important;border-radius:14px!important;box-shadow:0 4px 12px rgba(58,61,67,.08)!important;color:var(--ktink,inherit)}
#lsov .lamr.g{border-left-color:#5fb85a!important}#lsov .lamr.y{border-left-color:#e9a943!important}#lsov .lamr.r{border-left-color:#e35d52!important}
#lsov .lamr .lnx{border-top-color:var(--ktbd)!important}
#lsov .ber .lwheel{margin-top:8px!important}
#lsov .lfinh b{font-size:16.5px!important}
#lsov table.rt tr:has(.amp){background:var(--ktbg)!important;border:1px solid var(--ktbd)!important;border-radius:14px!important;box-shadow:0 4px 12px rgba(58,61,67,.08)!important;overflow:hidden}
#lsov table.rt tr:has(.amp.g){box-shadow:inset 5px 0 0 #5fb85a,0 4px 12px rgba(58,61,67,.08)!important}#lsov table.rt tr:has(.amp.y){box-shadow:inset 5px 0 0 #e9a943,0 4px 12px rgba(58,61,67,.08)!important}#lsov table.rt tr:has(.amp.r){box-shadow:inset 5px 0 0 #e35d52,0 4px 12px rgba(58,61,67,.08)!important}
#lsov .ber>.lbox:first-child,#lsov .ber .lbox.lbh{padding:12px 16px!important;background:var(--ktbg);border:1px solid var(--ktbd);border-radius:22px;box-shadow:var(--ktsh)}
/*<LSOPT*/`;

let ST={pid:'',tab:'kunde',ed:null};
function D0(){return load()}
function P0(){const D=load();return ST.pid?D.c[ST.pid]:null}

function ynH(k,v,opts){opts=opts||[['j','Ja'],['n','Nein']];return `<span class="lyn" data-yn="${k}">${opts.map(([x,l])=>`<button type="button" data-v="${x}" aria-pressed="${String(v)===String(x)}">${E(T(l))}</button>`).join('')}</span>`}
function scH(k,v){return `<span class="lsc" data-yn="${k}">${Array.from({length:11},(_,i)=>`<button type="button" data-v="${i}" aria-pressed="${String(v)===String(i)}">${i}</button>`).join('')}</span>`}
function bad(it,v){const x=num(v);return v!==''&&v!=null&&ok(x)&&((it.min!=null&&x<it.min)||(it.max!=null&&x>it.max))}
function prevH(it){const P=ST.prevA;if(!P||ST.kind!=='ls')return '';const v=P[it.k];if(v==null||v==='')return '';let t=String(v);if(it.t==='yn'||it.t==='sel'){const o=it.o||[['j','Ja'],['n','Nein']],m=o.find(x=>String(x[0])===String(v));t=m?T(m[1]):t}return `<small class="lprev">${T('letztes Mal: {0}',E(t))}</small>`}
function fieldH(it,A){const v=A[it.k];
 if(it.t==='info')return `<p class="linfo">${E(T(it.l))}</p>`;
 if(it.t==='lk')return `<div class="lq lqk" data-lq><span>${E(T(it.l))}${prevH(it)}</span>${ynH(it.k,v,it.o)}</div>`;
 if(it.t==='bd'){const a=lsAge(A);if(ST.ed&&ST.ed.src==='app'&&window.oxBdHTML)return `<div class="lg lbd lbdw"><label>${E(T(it.l))}${window.oxBdHTML('lsgd',v||'',{minAge:10}).replace('id="lsgd"','id="lsgd" data-k="gd"')}</label></div>`;return `<div class="lg lbd"><label>${E(T(it.l))}<input type="date" data-k="gd" max="${today()}" min="1920-01-01" value="${E(v||'')}" class="${v&&(!ok(a)||a<10||a>110)?'bad':''}"></label><span class="lage" data-lage>${ok(a)?T('{0} Jahre',a):''}</span></div>`}
 if(it.t==='date'){const cal=ST.ed&&ST.ed.src==='app';return `<div class="lg lrt"><label>${E(T(it.l))}<input type="date" data-k="${it.k}" value="${E(v||'')}"></label>${cal?`<span class="lchips">${[8,10,12].map(w=>`<button type="button" data-rtw="${w}">${T('{0} Wochen',w)}</button>`).join('')}</span><button type="button" class="lb s sm" data-rtcal>${T('In den Kalender')}</button>`:''}</div>`}
 if(it.t==='yn')return `<div class="lq" data-lq><span>${E(T(it.l))}${prevH(it)}</span>${ynH(it.k,v)}</div>`;
 if(it.t==='sc'){const tl=T(it.l),m=/^(.*?)\s*\(0\s*=\s*([^,]+),\s*10\s*=\s*([^)]+)\)$/.exec(tl);return `<div class="lq lqs" data-lq><span>${E(m?m[1]:tl)}${prevH(it)}</span>${scH(it.k,v)}${m?`<div class="lscl"><small>0 · ${E(m[2])}</small><small>10 · ${E(m[3])}</small></div>`:''}</div>`}
 if(it.t==='sel')return `<div class="lq${it.o.length>2?' lqk':''}" data-lq><span>${E(T(it.l))}${prevH(it)}</span>${ynH(it.k,v,it.o)}</div>`;
 if(it.t==='txt')return `<label style="margin:8px 0">${E(T(it.l))}<input data-k="${it.k}" value="${E(v||'')}"></label>`;
 if(it.t==='goal')return `<div class="lgoal"><label>${E(T(it.l))}<input data-k="${it.k}" value="${E(A[it.k]||'')}"></label><div class="lgdr"><label class="lgdd">${T('bis')}<input type="date" data-k="${it.k}d" value="${E(A[it.k+'d']||'')}"></label><span class="lgdq">${({z1:[[14,2,'w'],[28,4,'w']],z2:[[56,8,'w'],[84,12,'w']],z3:[[182,6,'m'],[365,12,'m']]}[it.k]||[[28,4,'w'],[91,3,'m'],[182,6,'m']]).map(([d,n,u])=>`<button type="button" class="lb s sm" data-gdq="${it.k}d:${d}">${T(u==='w'?'{0} Wochen':'{0} Monate',n)}</button>`).join('')}</span></div></div>`;
 if(it.t==='cons')return `<div class="lq"><span>${E(T(it.l))}</span>${ynH('cons',v,[['j','Ja']])}</div>${ST.ed&&ST.ed.src==='app'?`<div class="lsig"><span class="lsigl">${T('Unterschrift mit dem Finger')}</span><canvas data-sig width="600" height="180" aria-label="${T('Unterschrift')}"></canvas><button type="button" class="lb s sm" data-sigclr>${T('Löschen')}</button></div>`:''}`;
 const tl=T(it.l),um=/^(.*?)\s*\(([^()=]{1,16})\)$/.exec(tl);return `<label>${E(um?um[1]:tl)}<span class="lun"${um?` style="--uw:${String(um[2]).length*0.62}em"`:''}><input data-k="${it.k}" type="text" inputmode="decimal" enterkeyhint="next" value="${E(v??'')}" class="${bad(it,v)?'bad':''}" ${it.min!=null?`data-min="${it.min}" data-max="${it.max}"`:''}>${um?`<i>${E(um[2])}</i>`:''}</span>${it.ch&&ST.ed&&ST.ed.src==='app'?`<span class="lchips" data-chk="${it.k}">${it.ch.map(c=>`<button type="button" data-chv="${E(String(c))}" aria-pressed="${String(v)===String(c)}">${E(String(c))}</button>`).join('')}</span>`:''}${it.h?`<small class="lhint">${E(T(it.h))}</small>`:''}${prevH(it)}${it.min!=null&&bad(it,v)?`<small class="lbadm">${T('Bitte prüfen – möglich sind {0} bis {1}.',f(it.min),f(it.max))}</small>`:''}</label>`}
const LIF={medt:A=>A.med==='j',cig:A=>A.smoke==='j',alkg:A=>num(A.alkd)>0,gg:A=>{const a=lsAge(A);return ok(a)&&a>=65}};
const GSUG={ges:'Blutdruck ärztlich abklären lassen',kor:'Taillenumfang um 3 cm senken',bew:'Auf 2,5 Stunden Bewegung pro Woche kommen',ern:'Täglich 5 Portionen Gemüse und Früchte',sch:'Jede Nacht mindestens 7 Stunden schlafen',str:'Zwei feste Erholungszeiten pro Woche',wob:'Jeden Tag etwas Schönes einplanen',gen:'Zwei alkoholfreie Tage mehr pro Woche'};
function goalDates(A){[['z1',28],['z2',null],['z3',365]].forEach(([k,n])=>{if(A[k]&&!A[k+'d']){A[k+'d']=n==null?(A.rt||addD(today(),70)):addD(today(),n);const i=$('#lsov [data-k="'+k+'d"]');if(i)i.value=A[k+'d']}})}
function lsGoals(ov){goalDates(ST.ed.A);const f=$('[data-k="z1"]',ov),fs=f&&f.closest('fieldset.lfs');if(!fs)return;let c=$('[data-gsug]',fs);if(!c){c=document.createElement('div');c.className='lgsug';c.dataset.gsug='';fs.appendChild(c)}
 const A=ST.ed.A,R=lsEval(A),L=R.filter(x=>x.a==='y'||x.a==='r').map(x=>x.k==='gen'&&A.smoke==='j'?'Rauchstopp planen':x.k==='bew'&&num(A.kraft)<2&&lsEqMin(A)>=150?'Krafttraining an 2 Tagen pro Woche':GSUG[x.k]).filter(Boolean),have=['z1','z2','z3'].map(k=>A[k]||'');
 const h=L.length?`<small>${T('Vorschläge aus der Auswertung – antippen zum Übernehmen:')}</small><div>${L.map(t=>`<button type="button" class="lgs" data-gs="${E(T(t))}"${have.includes(T(t))?' disabled':''}>${E(T(t))}</button>`).join('')}</div>`:'';if(c.innerHTML!==h)c.innerHTML=h;c.hidden=!L.length}
function lsMin(A,k){const h=num(A[k+'h']);return ok(h)?h*60:num(A[k])}
function lsEqMin(A){const m=lsMin(A,'mod'),i=lsMin(A,'int');return (ok(m)?m:0)+2*(ok(i)?i:0)}
function lsSig(ov){const c=$('[data-sig]',ov);if(!c||c._on)return;c._on=1;const x=c.getContext('2d');x.lineWidth=3.2;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#141414';
 if(ST.ed.A.sig){const im=new Image();im.onload=()=>x.drawImage(im,0,0,c.width,c.height);im.src=ST.ed.A.sig}
 let d=false,last=null;const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.addEventListener('pointerdown',e=>{d=true;last=pt(e);try{c.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 c.addEventListener('pointermove',e=>{if(!d)return;const p=pt(e);x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(p[0],p[1]);x.stroke();last=p;e.preventDefault()});
 const up=()=>{if(!d)return;d=false;try{const t=document.createElement('canvas');t.width=300;t.height=90;t.getContext('2d').drawImage(c,0,0,300,90);ST.ed.A.sig=t.toDataURL('image/png');ST.ed.A.sigd=today();dSave()}catch(_){}};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);c.addEventListener('pointerleave',up)}
window.oxLsVitals=function(name){try{const n=String(name||'').trim().toLowerCase();if(!n)return null;const D=load();const P=Object.values(D.c).find(p=>(p.n||'').trim().toLowerCase()===n);if(!P||!P.ls||!P.ls.length)return null;const r=P.ls.slice().sort((a,b)=>b.d.localeCompare(a.d))[0];if((Date.now()-new Date(r.d).getTime())>31*864e5)return null;const B=lsBP(r.A);return {d:r.d,bs:B.s,bd:B.d,hr:num(r.A.rhr)}}catch(e){return null}};
function lsCond(ov){const A=ST.ed&&ST.ed.A;if(!A)return;const app=wizOn();Object.keys(LIF).forEach(k=>{const i=$('[data-k="'+k+'"]',ov),l=i&&i.closest('label');if(!l)return;const sh=!app||LIF[k](A);l.hidden=!sh;if(!sh&&A[k]){A[k]='';i.value=''}});
 if(!app)return;lsGoals(ov);lsSig(ov);const g=$('[data-k="waist"]',ov),lg=g&&g.closest('.lg');if(!lg)return;let c=$('[data-lcalc]',ov);if(!c){c=document.createElement('p');c.className='lcalc';c.dataset.lcalc='';lg.after(c)}
 const cm=num(A.cm),kg=num(A.kg),w=num(A.waist),bmi=cm>0&&kg>0?kg/Math.pow(cm/100,2):NaN,wh=cm>0&&w>0?w/cm:NaN,B=lsBP(A),bp=B.n>0;
 const parts=[];if(!isNaN(bmi))parts.push(`<span><small>BMI</small><b>${f(bmi,1)}</b></span>`);if(!isNaN(wh))parts.push(`<span><small>${T('Taille zu Grösse')}</small><b>${f(wh,2)}</b></span>`);if(bp)parts.push(`<span><small>${B.n>1?T('Blutdruck (Mittel)'):T('Blutdruck')}</small><b>${B.s}/${B.d}</b></span>`);
 c.innerHTML=parts.join('');c.hidden=!parts.length}
function lsProg(){const ov=$('#lsov');if(!ov||ST.tab!=='ed')return;const fs=$$('.lbody fieldset.lfs',ov);if(!fs.length)return;let N=0,D=0;lsCond(ov);
 fs.forEach(f=>{let n=0,d=0;$$('[data-lq]',f).forEach(q=>{n++;const on=!!q.querySelector('[aria-pressed=true]');q.classList.toggle('done',on);if(on)d++});
  $$('input[data-k]',f).forEach(i=>{if((i.type==='date'&&i.dataset.k!=='gd')||i.closest('[data-lq]')||i.closest('[hidden]'))return;n++;const on=String(i.value).trim()!=='';i.classList.toggle('done',on);if(on)d++});
  const c=f.querySelector('[data-lsp]');if(c){c.textContent=n?d+'/'+n:'';c.classList.toggle('full',n>0&&d===n)}N+=n;D+=d});
 let b=$('.lprog',ov);if(!b){b=document.createElement('div');b.className='lprog';b.innerHTML='<div class="lpr"><i><b></b></i><span></span></div><nav class="lnav" aria-label="'+E(T('Abschnitte'))+'">'+fs.map((f,i)=>{const n=f.querySelector('.lsn'),t=f.querySelector('.lst');f.id=f.id||'lfs'+i;return '<button type="button" data-lgo="'+f.id+'">'+(n?'<em>'+n.textContent+'</em>':'')+'<span>'+E(t?t.textContent:'')+'</span></button>'}).join('')+'</nav>';fs[0].parentNode.insertBefore(b,fs[0])}
 fs.forEach((f,i)=>{const c=f.querySelector('[data-lsp]'),g=b.querySelector('[data-lgo="'+f.id+'"]');if(g&&c){g.classList.toggle('full',c.classList.contains('full'));g.classList.toggle('part',!!c.textContent&&!c.classList.contains('full')&&!/^0\//.test(c.textContent))}});
 if(!ov._lnav){ov._lnav=1;ov.addEventListener('scroll',()=>{const pr=$('.lprog',ov);if(!pr||ST.tab!=='ed'||wizOn())return;const top=pr.getBoundingClientRect().bottom+10;let cur=null;$$('.lbody fieldset.lfs',ov).forEach(f=>{if(f.getBoundingClientRect().top<=top+40)cur=f});$$('.lnav button',pr).forEach(g=>{const on=!!cur&&g.dataset.lgo===cur.id;if(on&&!g.classList.contains('cur')){g.classList.add('cur');try{g.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}else if(!on)g.classList.remove('cur')})},{passive:true})}
 $('b',b).style.width=(N?Math.round(D/N*100):0)+'%';$('span',b).textContent=T('{0} von {1} beantwortet',D,N);b.classList.toggle('full',N>0&&D===N);
 ov.classList.toggle('lwz0',wizOn()&&!(ST.step>0));{const h=$('.lhd',ov);if(h){b.style.top=h.offsetHeight+'px';ov.style.setProperty('--lsh',(h.offsetHeight+b.offsetHeight+12)+'px')}}/*LSOPT: Kopf-Höhe statt fester 58/120 px (iPhone-Rand)*/
 if(wizOn()){const st=Math.max(0,Math.min(fs.length-1,ST.step||0)),R=lsEval(ST.ed.A);ST.step=st;
  fs.forEach((f,i)=>{f.classList.toggle('on',i===st);let a=f.querySelector('[data-lamp]');if(!a&&(SECR[i]||[]).length){a=document.createElement('div');a.className='lamp';a.dataset.lamp='';f.appendChild(a)}
   if(a){const rows=(SECR[i]||[]).map(k=>R.find(x=>x.k===k)).filter(x=>x&&x.a);a.innerHTML=rows.length?rows.map(x=>`<div class="lamr ${x.a}"><span class="amp ${x.a}"></span><b>${E(x.l)}: ${E(T(AMPT[x.a]))}</b>${x.v&&x.v!=='–'?`<small class="lamv">${E(x.v)}</small>`:''}${x.n&&x.n!=='–'?`<small>${E(x.n)}</small>`:''}</div>`).join(''):'';a.hidden=!rows.length}});
  $$('.lnav button',b).forEach(g=>g.classList.toggle('cur',g.dataset.lgo===fs[st].id));{const nv=$('.lnav',b),cg=nv&&$('button.cur',nv);if(nv&&cg&&nv.scrollWidth>nv.clientWidth)nv.scrollLeft=cg.offsetLeft-(nv.clientWidth-cg.offsetWidth)/2}
  const w=$('.lwiz',ov),last=st===fs.length-1,cf=fs[st].querySelector('[data-lsp]'),none=cf&&/^0\//.test(cf.textContent);if(w)w.classList.toggle('last',last);ov.classList.toggle('lwizon',true);
  const t=$('[data-wzt]',ov);if(t)t.textContent=T('Schritt {0} von {1}',st+1,fs.length);const bb=$('[data-wzb]',ov);if(bb)bb.disabled=st===0;const nn=$('[data-wzn]',ov);if(nn){nn.hidden=last;nn.textContent=none?T('Überspringen'):T('Weiter')}
 }else ov.classList.remove('lwizon')}
function formH(L,A){let o=L===LS1?`<p class="lsub lintro">${T('Bitte so genau beantworten, wie es geht. Es gibt keine richtigen oder falschen Antworten.')}</p>`:'',grid=[];const flush=()=>{if(grid.length){o+=`<div class="lg">${grid.join('')}</div>`;grid=[]}};let open=false;
 L.forEach(it=>{if(it.s){flush();if(open)o+='</fieldset>';const lt=T(it.s),mm=/^(\d+)\s*·\s*(.*)$/.exec(lt);o+=`<fieldset class="lfs"><legend>${mm?`<span class="lsn">${mm[1]}</span><span class="lst">${E(mm[2])}</span>`:`<span class="lst">${E(lt)}</span>`}<span class="lsp" data-lsp></span></legend>${it.d?`<p class="lsub lwhy">${E(T(it.d))}</p>`:''}`;open=true;return}
  if(it.t==='num')grid.push(fieldH(it,A));else{flush();o+=fieldH(it,A)}});flush();if(open)o+='</fieldset>';return o}

function srcH(r){return `<fieldset><legend>${T('Erfassung')}</legend><div class="lrow"><span class="lsrc" data-src>${[['app','In der App ausgefüllt'],['pap','Papier abgetippt']].map(([k,l])=>`<button type="button" data-v="${k}" aria-pressed="${r.src===k}">${T(l)}</button>`).join('')}</span><label style="flex-direction:row;align-items:center;gap:8px">${T('Datum')}<input type="date" data-rd value="${E(r.d)}" style="width:auto"></label></div>
${r.src==='pap'?`<p class="lsub" style="margin:4px 0 8px">${T('Werte vom Papier Zeile für Zeile übertragen (gleiche Reihenfolge wie auf dem Blatt). Foto oder Scan als Beleg anhängen.')}</p><div class="thumbs" data-thumbs>${(r.img||[]).map(id=>`<button type="button" data-img="${id}" aria-label="${T('Foto ansehen')}">…</button>`).join('')}</div><label class="lb s sm" style="display:inline-flex;align-items:center;cursor:pointer;width:auto">${T('Foto/Scan anhängen')}<input type="file" accept="image/*,application/pdf" multiple data-file style="display:none"></label>`:''}</fieldset>`}
function edH(kind,body){const r=ST.ed;return `<div class="lbox lhead"><small>${E(T(PROT[kind].n))}</small><b>${E((P0()||{}).n||'')}</b><span>${T('Kunden-Nr.')} <span class="knr">${(P0()||{}).nr||''}</span></span></div>${srcH(r)}${body}
<div class="lrow lact"><button type="button" class="lb" data-esave>${T('Speichern und auswerten')}</button><button type="button" class="lb s" data-ecancel>${T('Abbrechen')}</button>${r.id&&!r.isnew?`<button type="button" class="lb s" data-edel>${T('Löschen')}</button>`:''}</div>`}

function vKunde(){const D=load(),K=kunden(),P=P0();
 let o=`<fieldset><legend>${T('Person')}</legend><div class="lg"><label>${T('Aus der Kundenkartei')}<select data-pick><option value="">${T('– wählen –')}</option>${K.map(k=>`<option value="${E(k.id)}"${k.id===ST.pid?' selected':''}>${E(k.n)}</option>`).join('')}${Object.entries(D.c).filter(([id])=>id.startsWith('f:')).map(([id,p])=>`<option value="${E(id)}"${id===ST.pid?' selected':''}>${E(T('{0} (nur Lebensstil)',p.n))}</option>`).join('')}</select></label><label>${T('Oder neu (Name)')}<span class="lnewr"><input data-newn placeholder="${T('z. B. M. Muster')}" enterkeyhint="done"><button type="button" class="lb sm" data-newp>${T('Neu anlegen')}</button></span></label></div></fieldset>`;
 if(!P)return o+`<p class="lsub">${T('Person wählen. Die Kunden-Nr. kommt auf die Papier-Protokolle, damit ein hochgeladenes Blatt der richtigen Person zugeordnet wird.')}</p>`+`<button type="button" class="lvgo" data-go="vorl">${T('Papier-Vorlagen drucken')}<span aria-hidden="true">›</span></button>`;
 const last=k=>P[k].slice().sort((a,b)=>b.d.localeCompare(a.d))[0],lsl=last('ls'),R=lsl?lsEval(lsl.A):null;
 o+=`<div class="lbox"><b style="font-size:17px">${E(P.n)}</b> · ${T('Kunden-Nr.')} <span class="knr">${P.nr}</span>${R?`<div style="margin-top:8px">${R.map(x=>`<span style="display:inline-flex;align-items:center;margin:2px 10px 2px 0;font-size:13px"><i class="amp ${x.a||'n'}"></i>${E(x.l)}</span>`).join('')}</div><p class="lsub" style="margin:6px 0 0">${T('Stand Lebensstil {0}',dch(lsl.d))}</p>`:''}</div>`;
 o+=`<div class="lcards">${Object.entries(PROT).map(([k,p])=>{const l=last(k);return `<div class="lcard"><b>${E(T(p.n))}</b><span class="lsub">${l?T('Zuletzt {0} · {1}×',dch(l.d),P[k].length):T('noch nicht erfasst')}</span><div class="lrow" style="margin:4px 0 0"><button type="button" class="lb sm" data-new="${k}" data-src="app">${T('In der App')}</button><button type="button" class="lb s sm" data-new="${k}" data-src="pap">${T('Papier abtippen')}</button></div></div>`}).join('')}</div>`;
 const all=[];Object.keys(PROT).forEach(k=>P[k].forEach(r=>all.push([k,r])));all.sort((a,b)=>b[1].d.localeCompare(a[1].d));
 o+=`<h3>${T('Alle Einträge')}</h3>${all.length?`<div class="tw"><table><thead><tr><th>${T('Datum')}</th><th>${T('Protokoll')}</th><th>${T('Quelle')}</th><th></th></tr></thead><tbody>${all.map(([k,r])=>`<tr><td>${dch(r.d)}</td><td>${E(T(PROT[k].n))}</td><td>${r.src==='pap'?T('Papier')+((r.img||[]).length?T(' · {0} Foto',r.img.length):''):T('App')}</td><td style="white-space:nowrap"><button type="button" class="lb s sm" data-open="${k}:${r.id}">${T('Ansehen')}</button></td></tr>`).join('')}</tbody></table></div>`:`<p class="lsub">${T('Noch keine Einträge.')}</p>`}`;
 o+=ciListH(P);
 o+=`<div class="lrow"><button type="button" class="lb s" data-lci>${T('Kurzer Check-in')}</button><button type="button" class="lb s" data-lkb>${T('Kundenblatt (1 Seite)')}</button></div>`;
 return o}

function wzTop(ov){const f=$('.lbody fieldset.lfs.on',ov);if(!f){ov.scrollTop=0;return}const pr=$('.lprog',ov),off=pr?pr.getBoundingClientRect().bottom-ov.getBoundingClientRect().top+12:140;ov.scrollTop+=f.getBoundingClientRect().top-ov.getBoundingClientRect().top-off}
function wizOn(){return ST.tab==='ed'&&ST.kind==='ls'&&ST.ed&&ST.ed.src==='app'}
function dKey(){return 'oxivo-lsd:'+(localStorage.getItem('oxivo-owner')||'x')+':'+ST.pid}
function dSave(){try{if(wizOn()&&ST.ed.isnew)localStorage.setItem(dKey(),JSON.stringify({ed:ST.ed,step:ST.step||0,t:Date.now()}))}catch(e){}}
function dGet(){try{const d=JSON.parse(localStorage.getItem(dKey())||'null');return d&&Date.now()-d.t<14*864e5&&d.ed&&d.ed.isnew?d:null}catch(e){return null}}
function dDel(){try{localStorage.removeItem(dKey())}catch(e){}}
const SECR=[['ges','kor'],['bew'],['ern'],[],['sch'],['str'],['wob'],['gen'],[],[]];
function vLs(){const r=ST.ed;if(r.src!=='app')return edH('ls',formH(LS1,r.A));ST.step=ST.step||0;
 return edH('ls',(ST.resumed?`<div class="lbox lres"><span>${T('Angefangener Check vom {0} – hier geht es weiter.',dch(new Date(ST.resumed).toISOString().slice(0,10)))}</span><button type="button" class="lb s sm" data-lsfresh>${T('Neu beginnen')}</button></div>`:'')+`<div class="lkmb"><button type="button" class="lb s sm" data-lkm aria-pressed="${!!ST.km}">${ST.km?T('Kunden-Modus beenden'):T('Kunden-Modus')}</button><small>${ST.km?T('Die Kundin oder der Kunde füllt selbst aus. Ampel erst am Schluss.'):T('Handy der Kundin oder dem Kunden geben: grosse Schrift, ohne Hinweise für Trainer/innen.')}</small></div>`+'<div class="lwiz">'+formH(LS1,r.A)+`<div class="lwz" data-lwz><button type="button" class="lb s" data-wzb>${T('Zurück')}</button><span data-wzt></span><button type="button" class="lb" data-wzn>${T('Weiter')}</button></div></div>`)}
function vEp(){const r=ST.ed;r.days=r.days||[{}];
 const body=`<fieldset><legend>${T('Portionen pro Tag zählen')}</legend><p class="lsub" style="margin:0 0 6px">${r.src==='pap'?T('Mahlzeiten auf dem Blatt durchgehen und pro Gruppe die Portionen zählen.'):T('Pro Tag die Portionen je Gruppe eintragen.')} ${T('Portionen nach BLV/SGE: {0}.',PYR.map(g=>E(T(g.s)+': '+T(g.u))).join(' · '))}</p>
${r.days.map((d,i)=>`<div class="day"><div class="lrow" style="margin:0 0 6px"><b>${T('Tag {0}',i+1)}</b><input type="date" data-day="${i}" data-dk="date" value="${E(d.date||'')}" style="width:auto">${ynH('dtyp'+i,d.typ,[['w','Werktag'],['e','Wochenende']])}${r.days.length>1?`<button type="button" class="lb s sm" data-dayx="${i}">${T('Tag entfernen')}</button>`:''}</div>
<div class="lg">${PYR.map(g=>`<label>${E(T(g.s))}<input data-day="${i}" data-dk="p_${g.k}" inputmode="decimal" value="${E(d['p_'+g.k]??'')}"></label>`).join('')}</div><label style="margin-top:6px">${T('Notiz (z. B. auffällige Mahlzeiten)')}<input data-day="${i}" data-dk="note" value="${E(d.note||'')}"></label></div>`).join('')}
${r.days.length<7?`<div class="lrow"><button type="button" class="lb s sm" data-dayadd>${T('Tag hinzufügen')}</button></div>`:''}</fieldset>`;
 return edH('ep',body)}
function vSp(){const r=ST.ed;r.nights=r.nights||[{}];
 const body=`<fieldset><legend>${T('Nächte')}</legend><p class="lsub" style="margin:0 0 6px">${T('K = Koffein nach 14 Uhr, A = Alkohol, T = Training am Abend. Schlafdauer = Aufstehen − ins Bett − Einschlafdauer (Schätzung, Wachzeiten in der Nacht sind nicht abgezogen).')}</p>
${r.nights.map((x,i)=>`<div class="nt"><b style="align-self:center">${T('Nacht {0}',i+1)}</b><label>${T('Datum')}<input type="date" data-nt="${i}" data-nk="d" value="${E(x.d||'')}"></label><label>${T('Ins Bett')}<input type="time" data-nt="${i}" data-nk="bed" value="${E(x.bed||'')}"></label><label>${T('Eingeschlafen nach (min)')}<input data-nt="${i}" data-nk="lat" inputmode="numeric" value="${E(x.lat??'')}"></label><label>${T('Nachts wach (×)')}<input data-nt="${i}" data-nk="wake" inputmode="numeric" value="${E(x.wake??'')}"></label><label>${T('Aufgestanden')}<input type="time" data-nt="${i}" data-nk="up" value="${E(x.up||'')}"></label><label>${T('Qualität 0–10')}<input data-nt="${i}" data-nk="q" inputmode="numeric" value="${E(x.q??'')}"></label><span class="chk">${['k','a','t'].map(k=>`<label><input type="checkbox" data-nt="${i}" data-nk="${k}"${x[k]?' checked':''}>${T(k.toUpperCase())}</label>`).join('')}${r.nights.length>1?`<button type="button" class="lb s sm" data-ntx="${i}" aria-label="${T('Nacht entfernen')}">×</button>`:''}</span></div>`).join('')}
${r.nights.length<14?`<div class="lrow"><button type="button" class="lb s sm" data-ntadd>${T('Nacht hinzufügen')}</button></div>`:''}</fieldset>`;
 return edH('sp',body)}
function vSt(){const r=ST.ed,A=r.A;r.hr=r.hr||[];
 const a03=(p,L)=>L.map((q,i)=>`<div class="lq"><span>${E(T(q))}</span>${ynH(p+i,A[p+i],[['0','0'],['1','1'],['2','2'],['3','3']])}</div>`).join('');
 const body=`<p class="lsub">${T('Teil A: 0 = gar nicht, 1 = etwas, 2 = deutlich, 3 = stark (letzte 4 Wochen). Stress-Ampel nach dem Modell von Kaluza, eigene Aussagen.')}</p>
<fieldset><legend>${T('A1 · Belastungen')}</legend>${a03('a1_',A1)}</fieldset><fieldset><legend>${T('A2 · Eigener Druck')}</legend>${a03('a2_',A2)}</fieldset><fieldset><legend>${T('A3 · Reaktionen')}</legend>${a03('a3_',A3)}</fieldset>
<fieldset><legend>${T('B · Burnout-Test (CBI, persönliches Burnout)')}</legend>${CBI.map((q,i)=>`<div class="lq"><span>${E(T(q))}</span>${ynH('cbi'+i,A['cbi'+i],CBIO.map(([l,v])=>[String(v),l]))}</div>`).join('')}<p class="lsub">${T('Kristensen et al. 2005 (frei verwendbar), eigene Übersetzung, nicht validiert.')}</p></fieldset>
<fieldset><legend>${T('C · Erholung (optional, 7 Morgen, 5 min liegend)')}</legend>${r.hr.map((x,i)=>`<div class="nt"><b style="align-self:center">${T('Tag {0}',i+1)}</b><label>${T('Datum')}<input type="date" data-hr="${i}" data-hk="d" value="${E(x.d||'')}"></label><label>${T('Ruhepuls (/min)')}<input data-hr="${i}" data-hk="rhr" inputmode="numeric" value="${E(x.rhr??'')}"></label><label>${T('HRV (ms)')}<input data-hr="${i}" data-hk="hrv" inputmode="numeric" value="${E(x.hrv??'')}"></label><label>${T('Schlaf (h)')}<input data-hr="${i}" data-hk="sh" inputmode="decimal" value="${E(x.sh??'')}"></label><label>${T('Erholt 0–10')}<input data-hr="${i}" data-hk="er" inputmode="numeric" value="${E(x.er??'')}"></label></div>`).join('')}
${r.hr.length<7?`<div class="lrow"><button type="button" class="lb s sm" data-hradd>${T('Tag hinzufügen')}</button></div>`:''}</fieldset>`;
 return edH('st',body)}

const AR={g:0,y:1,r:2};
function ciLast(P){const L=(P&&P.ls||[]).slice().sort((a,b)=>b.d.localeCompare(a.d));return L[0]||null}
function ciOpen(){const P=P0(),ov=$('#lsov');if(!P||!ov)return;const r=ciLast(P),pl=(r&&r.plan||[]).filter(Boolean);const sc=(k,l)=>k==='sh'?`<div class="lq lqci"><span>${E(T(l))}</span><span class="lchips" data-cig="${k}">${['5','5,5','6','6,5','7','7,5','8','8,5','9'].map(v=>`<button type="button" data-cisv="${v}" aria-pressed="false">${v}</button>`).join('')}</span></div>`:`<div class="lq lqci"><span>${E(T(l))}</span><span class="lsc" data-cig="${k}">${[0,1,2,3,4,5,6,7,8,9,10].map(v=>`<button type="button" data-cisv="${v}" aria-pressed="false">${v}</button>`).join('')}</span></div>`;
 const b=$('.lbody',ov);b.innerHTML=`<h3>${T('Kurzer Check-in')}</h3><p class="lsub">${T('2 Minuten: Wie läuft es mit den vereinbarten Schritten?')}</p>${pl.length?pl.map((x,i)=>`<div class="lq" data-cik="${i}"><span>${E(x)}</span><span class="lyn">${[['j','umgesetzt'],['t','teilweise'],['n','nicht']].map(([v,l])=>`<button type="button" data-civ="${v}" aria-pressed="false">${E(T(l))}</button>`).join('')}</span></div>`).join(''):`<p class="lsub">${T('Noch keine Schritte vereinbart – zuerst den Lebensstil-Fragebogen auswerten.')}</p>`}${sc('sh','Schlaf (Stunden pro Nacht)')}${sc('stv','Stress im Alltag (0 = keiner, 10 = sehr hoch)')}${sc('nrg','Energie im Alltag (0–10)')}${sc('mood','Stimmung (0–10)')}<label class="lsub">${T('Notiz')}<textarea data-cin rows="2"></textarea></label><div class="lrow"><button type="button" class="lb" data-lcisave>${T('Check-in speichern')}</button><button type="button" class="lb s" data-go="kunde">${T('Abbrechen')}</button></div>`;ov.scrollTop=0}
function ciSave(){const D=load(),P=D.c[ST.pid],ov=$('#lsov');if(!P||!ov)return;const r=ciLast(P),c={d:today(),pl:(r&&r.plan||[]).filter(Boolean).map((x,i)=>{const b=$(`[data-cik="${i}"] [aria-pressed="true"]`,ov);return b?b.dataset.civ:''}),n:($('[data-cin]',ov)||{}).value||''};$$('[data-cig]',ov).forEach(g=>{const b=$('[aria-pressed="true"]',g);if(b)c[g.dataset.cig]=num(b.dataset.cisv)});P.ci=(P.ci||[]).concat([c]);P.u=today();if(save(D)){try{window.synSoon&&window.synSoon()}catch(e){}toast(T('Check-in gespeichert'));ST.tab='kunde';render()}}
function ciListH(P){const L=(P.ci||[]).slice().sort((a,b)=>b.d.localeCompare(a.d)).slice(0,5);if(!L.length)return '';const ic={j:'✓',t:'~',n:'✗'};return `<h3>${T('Check-ins')}</h3><ul class="lcil">${L.map(c=>`<li><b>${dch(c.d)}</b> · ${c.pl.map(x=>ic[x]||'–').join(' ')}${c.sh!=null?' · '+T('Schlaf {0} h',String(c.sh).replace('.',',')):''}${c.stv!=null?' · '+T('Stress {0}',c.stv):''}${c.nrg!=null?' · '+T('Energie {0}',c.nrg):''}${c.n?' · '+E(c.n):''}</li>`).join('')}</ul>`}
function lsPlanDef(R){return R.filter(x=>x.a==='r').concat(R.filter(x=>x.a==='y')).slice(0,3).map(x=>x.l+': '+x.n)}
function addW(d,w){const t=new Date(d+'T12:00:00');t.setDate(t.getDate()+w*7);return t.toISOString().slice(0,10)}
function lsCmpH(P,r,R){const pv=P.ls.filter(x=>x.d<r.d).sort((a,b)=>b.d.localeCompare(a.d))[0];if(!pv)return '';const Q=lsEval(pv.A),up=[],dn=[];R.forEach((x,i)=>{const a=x.a,b=Q[i]&&Q[i].a;if(!a||!b||a===b)return;(AR[a]<AR[b]?up:dn).push(x.l)});
 return `<div class="lbox lcmp"><b>${T('Seit dem letzten Fragebogen ({0})',dch(pv.d))}</b><br>${up.length?`<span class="amp g"></span>${T('besser: {0}',E(up.join(', ')))}<br>`:''}${dn.length?`<span class="amp r"></span>${T('schlechter: {0}',E(dn.join(', ')))}<br>`:''}${!up.length&&!dn.length?T('Alle Bereiche unverändert.'):''}</div>`}
/*ERG3 23.12. Chat 1: Ergebnis in drei Reitern (Ergebnis | Nächste Schritte | Details), gleich wie bei Ausdauer und Kraft */
function lsErg(r,fin){const P=P0(),R=lsEval(r.A),V=vertief(R,r.A),cnt=k=>R.filter(x=>x.a===k).length,PK=[[/Schlaf|sleep|sommeil/i,'sp'],[/Stress/i,'st'],[/Ernährung|nutrition|alimentaire/i,'ep']],s=ST.lgt||'e',tb=(k,l)=>`<button type="button" role="tab" data-lgt="${k}" aria-selected="${s===k}">${E(l)}</button>`;
 return `<div class="lfin lgp" data-egs="${s}"><div class="egt" role="tablist">${tb('e',T('Ergebnis'))}${tb('p',T('Nächste Schritte'))}${tb('d',T('Details'))}</div>
<div class="lfinh"><span class="lfok">✓</span><div><b>${fin?T('Lebensstil-Check abgeschlossen'):T('Lebensstil')}</b><small>${E((P||{}).n||'')} · ${dch(r.d)}</small></div></div>
${num(r.A.mood)<=2||lsWHO(r.A)<=28?`<div class="lbox lgw"><b>${T('Wohlbefinden sehr tief angegeben.')}</b> ${T('Im Gespräch nachfragen. Bei Bedarf Hausarzt/Hausärztin; rund um die Uhr: Die Dargebotene Hand, Telefon 143.')}</div>`:''}
<div data-eg="e"><p class="lsum2">${AMP.map(k=>`<span class="ls2 ${k}"><span class="amp ${k}"></span><b>${cnt(k)}</b> ${E(T(AMPT[k]))}</span>`).join('')}</p>${lsCmpH(P,r,R)}${lsWheel(R)}
<div class="lfgrid">${R.slice().sort((x,y)=>"rygn".indexOf(x.a||"n")-"rygn".indexOf(y.a||"n")).map(x=>`<div class="lamr ${x.a||'n'}"><span class="amp ${x.a||'n'}"></span><b>${E(x.l)}</b><small>${E(x.v)}</small>${x.a&&x.a!=='g'&&x.n&&x.n!=='–'?`<small class="lnx">${E(x.n)}</small>`:''}</div>`).join('')}</div></div>
<div data-eg="p">${lsPlanH(r,R)}<h3>${T('Empfohlene Vertiefung')}</h3>${V.length?`<div class="lfnext">${V.map(v=>{const pk=(PK.find(q=>q[0].test(v[0]))||[])[1];return `<div class="lfn"><div><b>${E(v[0])}</b><small>${E(v[1])}</small></div>${pk?`<button type="button" class="lb s sm" data-new="${pk}" data-src="app">${T('Starten')}</button>`:''}</div>`}).join('')}</div>`:`<p>${T('Keine Vertiefung nötig – alles im Richtwert oder ohne Angabe.')}</p>`}</div>
<div data-eg="d"><div class="lbox">${T('{0} vom {1} · {2} · {3} ({4})','<b>'+E(T(PROT.ls.n))+'</b>',dch(r.d),r.src==='pap'?T('Papier abgetippt'):T('in der App'),E(P.n),P.nr)}</div><div class="tw"><table class="rt"><thead><tr><th>${T('Bereich')}</th><th>${T('Ergebnis')}</th><th>${T('Ampel')}</th><th>${T('Nächster Schritt')}</th></tr></thead><tbody>${R.map(x=>`<tr><td><b>${E(x.l)}</b></td><td>${E(x.v)}<div class="lsub">${E(x.rw)}</div></td><td style="white-space:nowrap">${ampTd(x.a)}</td><td>${E(x.n)}</td></tr>`).join('')}</tbody></table></div>${r.src==='pap'?`<h3>${T('Beleg')}</h3><div class="thumbs" data-thumbs>${(r.img||[]).map(id=>`<button type="button" data-img="${id}" aria-label="${T('Foto ansehen')}">…</button>`).join('')||`<span class="lsub">${T('Kein Foto angehängt.')}</span>`}</div>`:''}
<div class="lrow lfact"><button type="button" class="lb s" data-print="ber">${T('Fachbericht drucken')}</button><button type="button" class="lb s" data-edit="ls:${r.id}">${T('Bearbeiten')}</button></div></div>
<div class="lrow lfact"><button type="button" class="lb" data-print="kb">${T('Bericht für die Kundin oder den Kunden')}</button><button type="button" class="lb s" data-go="kunde">${T('Zur Übersicht')}</button></div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#lsov [data-lgt]');if(!b)return;ST.lgt=b.dataset.lgt;const g=b.closest('.lgp');g.dataset.egs=ST.lgt;$$('[data-lgt]',g).forEach(x=>x.setAttribute('aria-selected',String(x===b)))});
function lsPlanH(r,R){const pl=(r.plan&&r.plan.length?r.plan:lsPlanDef(R)),rt=r.rt||(r.A&&r.A.rt)||addW(r.d,8);
 return `<h3>${T('Die 3 wichtigsten Schritte')}</h3><p class="lsub">${T('Vorschlag aus der Ampel – im Gespräch anpassen und speichern.')}</p><div class="lplan">${[0,1,2].map(i=>`<label>${i+1}.<input data-lpl="${i}" value="${E(pl[i]||'')}" placeholder="${T('Schritt')}"></label>`).join('')}<label>${T('Retest am')}<input type="date" data-lrt value="${E(rt)}"></label></div><div class="lrow"><button type="button" class="lb s" data-lplsave="${r.id}">${T('Schritte und Retest speichern')}</button>${window.oxCalAdd?`<button type="button" class="lb" data-lcal>${T('Retest in den Kalender')}</button>`:''}</div>`}
function ampTd(a){return `<span class="amp ${a||'n'}"></span>${a?T(AMPT[a]):T('keine Angabe')}`}
function vShow(kind,r){if(kind==='ls')return lsErg(r,0);const P=P0();let o=`<div class="lbox">${T('{0} vom {1} · {2} · {3} ({4})','<b>'+E(T(PROT[kind].n))+'</b>',dch(r.d),r.src==='pap'?T('Papier abgetippt'):T('in der App'),E(P.n),P.nr)}</div>`;
 if(kind==='ep'){const e=epEval(r);o+=e?`<div class="tw"><table><thead><tr><th>${T('Gruppe')}</th>${(r.days||[]).map((_,i)=>`<th>${T('Tag {0}',i+1)}</th>`).join('')}<th>${T('Mittel')}</th><th>${T('Empfehlung')}</th><th>${T('Ampel')}</th></tr></thead><tbody>${e.rows.map(x=>`<tr><td>${E(T(x.g.s))}</td>${(r.days||[]).map(d=>`<td>${f(num(d['p_'+x.g.k]),1)}</td>`).join('')}<td><b>${f(x.m,1)}</b></td><td>${E(T(x.g.t))}</td><td style="white-space:nowrap">${ampTd(x.a)}</td></tr>`).join('')}</tbody></table></div>
<h3>${T('Die nächsten Schritte (höchstens 3)')}</h3>${e.prio.length?'<ol>'+e.prio.map(x=>`<li>${T('{0}: im Mittel {1}, Empfehlung {2}.','<b>'+E(T(x.g.s))+'</b>',f(x.m,1),E(T(x.g.t)))}</li>`).join('')+'</ol>':`<p>${T('Alle Gruppen im Richtwert.')}</p>`}<p class="lsub">${T('Ampel: grün = Empfehlung erreicht, gelb = bis 1 Portion (Getränke 0,5 l) daneben, rot = mehr (Praxisregel). Energie und Protein: Ernährungsrechner.')}</p>`:`<p>${T('Keine Portionen eingetragen.')}</p>`}
 if(kind==='sp'){const e=spEval(r);o+=e?`<div class="lbox"><span class="amp ${e.a}"></span><b>${T('{0} h Schlaf im Mittel',f(e.m,1))}</b> ${T('({0} Nächte, kürzeste {1} h, längste {2} h) · Qualität im Mittel {3}/10 · Bettzeit ± {4} min',e.n,f(e.min,1),f(e.max,1),f(e.q,1),f(e.sd))}<div class="lsub">${T('Richtwert 7 h und mehr (Watson et al. 2015); unter 6 h rot: Praxisregel. Schlafdauer geschätzt.')}</div></div>${e.pat.length?`<h3>${T('Auffälligkeiten')}</h3><ul>`+e.pat.map(x=>`<li>${E(x)}</li>`).join('')+'</ul>':''}<p class="lsub">${T('Bei starkem Schnarchen mit Atempausen oder dauernder Tagesmüdigkeit: ärztlich abklären.')}</p>`:`<p>${T('Mindestens eine Nacht mit «ins Bett» und «aufgestanden» eintragen.')}</p>`}
 if(kind==='st'){const prev=P.st.filter(x=>x.d<r.d).sort((a,b)=>b.d.localeCompare(a.d))[0],e=stEval(r,prev);
  o+=`<div class="tw"><table><thead><tr><th>${T('Teil')}</th><th>${T('Ergebnis')}</th></tr></thead><tbody>${e.ar.map(x=>`<tr><td>${E(x[0])}</td><td>${ok(x[1])?T('{0} von 3',f(x[1],1)):'–'}${e.top&&e.top[0]===x[0]?T(' · <b>stärkster Bereich</b>'):''}</td></tr>`).join('')}
<tr><td>${T('Burnout (CBI)')}</td><td>${ok(e.cbi)?`<span class="amp ${e.a}"></span><b>${T('{0} von 100',f(e.cbi))}</b>${e.cbi>=50?T(' · hoch (ab 50)'):''}${ok(e.pc)?T(' · vorher {0} ({1})',f(e.pc),T(e.cbi<e.pc?'besser':e.cbi>e.pc?'schlechter':'gleich')):''}`:T('mindestens 3 Antworten nötig')}</td></tr>
${e.rhr?`<tr><td>${T('Ruhepuls')}</td><td>${T('Mittel {0} ± {1}, zuletzt {2}',f(e.rhr.m),f(e.rhr.sd,1),f(e.rhr.last))}${e.rhr.out?T(' · <b>ausserhalb ± 1 SD</b>'):''}</td></tr>`:''}${e.hrv?`<tr><td>${T('HRV')}</td><td>${T('Mittel {0} ± {1} ms, zuletzt {2}',f(e.hrv.m),f(e.hrv.sd,1),f(e.hrv.last))}${e.hrv.out?T(' · <b>ausserhalb ± 1 SD</b>'):''}</td></tr>`:''}</tbody></table></div>
<h3>${T('Empfehlungen')}</h3><ul><li><b>${T('Belastungen:')}</b> ${T('Was kann ich selbst verändern?')}</li><li><b>${T('Eigener Druck:')}</b> ${T('andere Sicht, Grenzen setzen.')}</li><li><b>${T('Erholung:')}</b> ${T('Pausen, Bewegung, Schlaf, Training anpassen.')}</li></ul>${e.top?`<p>${T('Schwerpunkt im Gespräch: {0}.','<b>'+E(e.top[0])+'</b>')}</p>`:''}
<p class="lsub">${T('CBI: Mittelwert der Antworten (immer 100 … nie 0), Kristensen et al. 2005; «hoch» ab 50 wie in der PUMA-Studie (Borritz et al. 2006). Wichtig ist der Verlauf. Ruhepuls/HRV immer mit dem eigenen Mittel und dem Fragebogen zusammen deuten (Buchheit 2014); ± 1 SD: Praxisregel.')}</p>${ok(e.cbi)&&e.cbi>=50?`<div class="lbox" style="border-color:#e35d52">${T('Bei anhaltender Erschöpfung oder Niedergeschlagenheit: Hinweis auf Hausarzt/Hausärztin oder Fachperson.')}</div>`:''}`}
 if(r.src==='pap')o+=`<h3>${T('Beleg')}</h3><div class="thumbs" data-thumbs>${(r.img||[]).map(id=>`<button type="button" data-img="${id}" aria-label="${T('Foto ansehen')}">…</button>`).join('')||`<span class="lsub">${T('Kein Foto angehängt.')}</span>`}</div>`;
 o+=`<div class="lrow"><button type="button" class="lb" data-edit="${kind}:${r.id}">${T('Bearbeiten')}</button><button type="button" class="lb s" data-go="kunde">${T('Zurück')}</button>${kind==='ls'?`<button type="button" class="lb s" data-go="ber">${T('Bericht drucken')}</button>`:''}</div>`;
 return o}

lsWheel.n=0;function lsWheel(R){/*LSOPT: Lebensstil-Zielscheibe (Andrin 08:21, Vorbild Biody) – Ringe grün/gelb/rot, Punkt je Bereich, verbunden*/const n=R.length;if(!n)return '';
 /*LSRAD 19.12. Andrin: Farben wie die Menü-Symbole (weicher Verlauf hell→satt, gleich in der ganzen App)*/const Z=[[16,48,'#b3e6a6','#86d277'],[48,76,'#f8d998','#f0bb68'],[76,100,'#f39a8f','#ea6c60']],RP={g:32,y:62,r:88},P=(r,a)=>[r*Math.cos(a),r*Math.sin(a)],F=v=>v.toFixed(1),GI='lwg'+(++lsWheel.n);let o='<defs>'+Z.map(([a,b,l,d],k)=>`<radialGradient id="${GI}${k}" gradientUnits="userSpaceOnUse" cx="0" cy="-14" r="${b+8}"><stop offset="${F(a/(b+8))}" stop-color="${l}"/><stop offset="1" stop-color="${d}"/></radialGradient>`).join('')+'</defs>';
 Z.map((z,k)=>[z,k]).reverse().forEach(([[a,b],k])=>{o+=`<circle r="${b}" fill="url(#${GI}${k})"/>`});o+=`<circle r="16" fill="#fff"/>`;
 const ang=i=>-Math.PI/2+(i+.5)*2*Math.PI/n;
 for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n,[x1,y1]=P(16,a),[x2,y2]=P(100,a);o+=`<line x1="${F(x1)}" y1="${F(y1)}" x2="${F(x2)}" y2="${F(y2)}" stroke="#fff" stroke-width="1.4" opacity=".75"/>`}
 [48,76].forEach(r=>{o+=`<circle r="${r}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".7"/>`});
 const pts=R.map((x,i)=>x.a?P(RP[x.a],ang(i)):null);const pp=pts.filter(Boolean);
 if(pp.length>1)o+=`<polygon class="lwpoly" points="${pp.map(([x,y])=>F(x)+','+F(y)).join(' ')}" fill="rgba(30,30,35,.10)" stroke="#2b2c31" stroke-width="2.2" stroke-linejoin="round"/>`;
 R.forEach((x,i)=>{const am=ang(i),[lx,ly]=P(110,am);if(pts[i])o+=`<circle class="lwa ${x.a}" cx="${F(pts[i][0])}" cy="${F(pts[i][1])}" r="5.2" fill="#2b2c31" stroke="#fff" stroke-width="1.6"/>`;
  o+=`<text x="${F(lx)}" y="${F(ly+(ly<-60?-2:ly>60?11:4.5))}" text-anchor="${Math.abs(lx)<12?'middle':lx>0?'start':'end'}" font-size="12.5" font-weight="700" fill="currentColor"${x.a?'':' opacity=".5"'}>${E(x.l)}</text>`});
 return `<figure class="lwheel"><svg viewBox="-210 -128 420 260" role="img" aria-label="${E(T('Dein Lebensstil auf einen Blick'))}">${o}</svg><figcaption><span class="lwl g">${E(T('im Richtwert'))}</span><span class="lwl y">${E(T('Verbesserung möglich'))}</span><span class="lwl r">${E(T('Schwerpunkt'))}</span><br>${E(T('Je näher an der Mitte, desto besser.'))}</figcaption></figure>`}
function vFin(r){return lsErg(r,1)}
function vBer(){const P=P0();if(!P)return `<p>${T('Zuerst eine Person wählen.')}</p>`;const L=P.ls.slice().sort((a,b)=>a.d.localeCompare(b.d)),r=L[L.length-1];
 if(!r)return `<p>${T('Für {0} gibt es noch keinen Lebensstil-Fragebogen.',E(P.n))}</p><button type="button" class="lb" data-new="ls" data-src="app">${T('Jetzt erfassen')}</button>`;
 return berHTML(P,r,L)+`<div class="lrow"><button type="button" class="lb" data-print="ber">${T('Drucken / PDF')}</button><button type="button" class="lb s" data-print="kb">${T('Bericht für die Kundin oder den Kunden')}</button><button type="button" class="lb s" data-go="kunde">${T('Zurück')}</button></div>`}
function berHTML(P,r,L){const R=lsEval(r.A),V=vertief(R,r.A),A=r.A;
 const hist=L.length>1?`<h3>${T('Verlauf')}</h3><div class="tw"><table><thead><tr><th>${T('Bereich')}</th>${L.slice(-5).map(x=>`<th>${dch(x.d)}</th>`).join('')}</tr></thead><tbody>${R.map((x,i)=>`<tr><td>${E(x.l)}</td>${L.slice(-5).map(y=>`<td><span class="amp ${lsEval(y.A)[i].a||'n'}"></span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
 const ex=[['ep','Ernährung'],['sp','Schlaf'],['st','Stress']].map(([k,l])=>{const x=P[k].slice().sort((a,b)=>b.d.localeCompare(a.d))[0];if(!x)return '';
  if(k==='ep'){const e=epEval(x);return e?`<li><b>${T('Ernährungsprotokoll {0}:',dch(x.d))}</b> ${T('{0} von {1} Gruppen im Richtwert{2}',e.rows.filter(y=>y.a==='g').length,e.rows.filter(y=>y.a).length,e.prio.length?T('; Schritte: ')+e.prio.map(y=>E(T(y.g.s))).join(', '):'')}</li>`:''}
  if(k==='sp'){const e=spEval(x);return e?`<li><b>${T('Schlafprotokoll {0}:',dch(x.d))}</b> <span class="amp ${e.a}"></span>${T('{0} h im Mittel über {1} Nächte, Qualität {2}/10',f(e.m,1),e.n,f(e.q,1))}</li>`:''}
  const e=stEval(x,null);return `<li><b>${T('Stressprotokoll {0}:',dch(x.d))}</b> ${ok(e.cbi)?`<span class="amp ${e.a}"></span>CBI ${f(e.cbi)}/100`:''}${e.top?T(' · stärkster Bereich: ')+E(e.top[0]):''}</li>`}).join('');
 return `<div class="ber"><div class="lbox"><b style="font-size:18px">${T('Lebensstil-Profil')}</b><br>${E(P.n)} · ${T('Kunden-Nr.')} ${P.nr} · ${dch(r.d)}${ok(lsAge(A))?T(' · {0} Jahre',lsAge(A)):''}</div>${lsWheel(R)}
<div class="tw"><table class="rt"><thead><tr><th>${T('Bereich')}</th><th>${T('Ergebnis')}</th><th>${T('Richtwert')}</th><th>${T('Ampel')}</th><th>${T('Nächster Schritt')}</th></tr></thead><tbody>${R.map(x=>`<tr><td><b>${E(x.l)}</b></td><td>${E(x.v)}</td><td class="lsub">${E(x.rw)}</td><td style="white-space:nowrap">${ampTd(x.a)}</td><td>${E(x.n)}</td></tr>`).join('')}</tbody></table></div>
<h3>${T('Ziele')}</h3><ul>${[['z1','Kurzfristig'],['z2','Mittelfristig'],['z3','Langfristig']].map(([k,l])=>`<li><b>${T(l)}${A[k+'d']?T(' · bis {0}',dch(A[k+'d'])):''}:</b> ${E(A[k]||'–')}</li>`).join('')}${A.rt&&!r.rt?`<li><b>${T('Retest')}:</b> ${dch(A.rt)}</li>`:''}</ul>
${(r.plan&&r.plan.filter(Boolean).length)?`<h3>${T('Vereinbarte Schritte')}</h3><ol>${r.plan.filter(Boolean).map(x=>`<li>${E(x)}</li>`).join('')}</ol>${r.rt?`<p><b>${T('Retest am {0}',dch(r.rt))}</b></p>`:''}`:''}
<h3>${T('Empfohlene Vertiefung')}</h3>${V.length?'<ul>'+V.map(v=>`<li><b>${E(v[0])}</b> – ${E(v[1])}</li>`).join('')+'</ul>':`<p>${T('Keine.')}</p>`}
${ex?`<h3>${T('Vertiefte Protokolle')}</h3><ul>`+ex+'</ul>':''}${hist}
${A.sig?`<div class="lsigp"><img alt="" src="${A.sig}"><span class="lsub">${T('Einwilligung digital unterschrieben am {0}',dch(A.sigd||r.d))}</span></div>`:''}<p class="lsub">${T('Oxivo gibt Empfehlungen für gesunde Erwachsene, keine medizinische Diagnose. Grundlagen: PAR-Q+ 2024 (Gesundheitsfragen), ESC 2024 (Blutdruck), WHO 2000/2008 (BMI, Taille), WHO 2020 (Bewegung), SGE/BLV 2024 (Lebensmittelpyramide), Watson et al. 2015 (Schlaf), PSS-4 (Cohen et al. 1983), WHO-5 (Topp et al. 2015), EKSN 2026 und BAG (Alkohol). «Praxisregel» = Einteilung von Oxivo.')}</p></div>`}
const KBT={ges:{g:'Deine Gesundheitsangaben sprechen nicht gegen Training.',y:'Wir berücksichtigen deine Angaben im Training und messen den Blutdruck nochmals.',r:'Bitte lass das vor intensivem Training ärztlich abklären.'},
 kor:{g:'Gewicht und Taillenumfang liegen im empfohlenen Bereich.',y:'Gewicht oder Taillenumfang liegen leicht über dem Richtwert.',r:'Gewicht oder Taillenumfang liegen deutlich ausserhalb des Richtwerts – ein lohnendes Ziel.'},
 bew:{g:'Du bewegst dich genug – weiter so.',y:'Etwas mehr Bewegung oder Krafttraining lohnt sich.',r:'Mehr Bewegung ist dein wichtigster Hebel – wir starten in kleinen Schritten.'},
 ern:{g:'Du isst weitgehend nach den Schweizer Empfehlungen.',y:'Einige Lebensmittelgruppen kommen zu kurz oder zu häufig vor.',r:'Bei der Ernährung gibt es mehrere Ansatzpunkte – ein Ernährungsprotokoll hilft.'},
 sch:{g:'Du schläfst genug.',y:'Dein Schlaf ist etwas knapp oder unruhig.',r:'Zu wenig Schlaf bremst Erholung und Fortschritt – ein Schlafprotokoll hilft.'},
 str:{g:'Dein Stress ist im Rahmen.',y:'Du bist zurzeit eher gestresst – plane Erholung fest ein.',r:'Dein Stress ist hoch – wir schauen gemeinsam genauer hin.'},
 wob:{g:'Du fühlst dich insgesamt wohl.',y:'Dein Wohlbefinden ist etwas gedämpft.',r:'Dein Wohlbefinden ist tief – sprich mit uns oder einer Fachperson darüber.'},
 gen:{g:'Kein Rauchen und wenig Alkohol – gut so.',y:'Alkoholfreie Tage würden dir guttun.',r:'Weniger Alkohol pro Anlass schützt deine Gesundheit.',rs:'Ein Rauchstopp ist der grösste Gewinn für deine Gesundheit.'}};
function kbHTML(P,r,L){L=L||[r];const R=lsEval(r.A),A=r.A,pl=(r.plan||[]).filter(Boolean),rt=r.rt||A.rt,prev=L.filter(x=>x.id!==r.id&&x.d<=r.d).slice(-1)[0],RP=prev?lsEval(prev.A):null;
 const txt=x=>x.a?T(x.k==='gen'&&x.a==='r'&&A.smoke==='j'?KBT.gen.rs:KBT[x.k][x.a]):T('Keine Angabe.');
 return `<div class="ber kb"><p class="kbi">${T('Hallo {0}, hier ist deine Auswertung vom {1}. Grün heisst: passt. Gelb: hier lohnt sich etwas. Rot: hier setzen wir an.',E(String(P.n).split(' ')[0]),dch(r.d))}</p>
<table class="rt kbt"><thead><tr><th>${T('Bereich')}</th>${prev?`<th>${T('Vorher')} · ${dch(prev.d)}</th>`:''}<th>${T('Jetzt')}</th><th>${T('Was heisst das für mich?')}</th></tr></thead><tbody>${R.map((x,i)=>`<tr class="kb-${x.a||'n'}"><td><b>${E(x.l)}</b></td>${prev?`<td><span class="amp ${RP[i].a||'n'}"></span><small>${E(RP[i].v)}</small></td>`:''}<td><span class="amp ${x.a||'n'}"></span><small>${E(x.v)}</small></td><td>${E(txt(x))}</td></tr>`).join('')}</tbody></table>
<h3>${T('Deine Ziele')}</h3><ul>${[['z1','Kurzfristig'],['z2','Mittelfristig'],['z3','Langfristig']].filter(([k])=>A[k]).map(([k,l])=>`<li><b>${T(l)}${A[k+'d']?T(' · bis {0}',dch(A[k+'d'])):''}:</b> ${E(A[k])}</li>`).join('')||`<li>${T('Noch keine Ziele festgelegt.')}</li>`}</ul>
${lsTrendH(L)}${lsCiH(P,r)}<h3>${T('Meine 3 Schritte')}</h3>${pl.length?`<ol class="kbs">${pl.map(x=>`<li>${E(x)}</li>`).join('')}</ol>`:`<p class="lsub">${T('Die Schritte vereinbaren wir im nächsten Gespräch.')}</p>`}
${rt?`<p class="kbrt"><b>${T('Nächster Check')}:</b> ${dch(rt)} – ${T('dann sehen wir, was sich verändert hat.')}</p>`:''}
<p class="lsub">${T('Diese Auswertung ersetzt keine ärztliche Abklärung. Grundlagen: Schweizer und internationale Empfehlungen (u. a. WHO, SGE/BLV, ESC).')}</p></div>`}

/* ---------- Papier-Vorlagen (gleiche Listen wie die Eingabe) ---------- */
const PCSS=`.kbt{width:100%;border-collapse:collapse;margin:4mm 0}.kbt td,.kbt th{border:1px solid #ccc;padding:2.5mm;vertical-align:top;text-align:left;font-size:10pt}.kbs{font-size:11pt;line-height:1.6}.kbr{font-size:11pt;margin-top:4mm}.amp{display:inline-block;width:12px;height:12px;border-radius:50%;vertical-align:-1px;margin-right:5px}.amp.g{background:#5fb85a}.amp.y{background:#e9a943}.amp.r{background:#e35d52}@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:"DM Sans",system-ui,sans-serif;color:#141414;font-size:10pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:13mm 15mm 14mm;position:relative;page-break-after:always;overflow:hidden}.page:last-child{page-break-after:auto}
.reg{position:absolute;width:5mm;height:5mm;background:#141414}.tl{top:6mm;left:6mm}.tr{top:6mm;right:6mm}.bl{bottom:6mm;left:6mm}.br{bottom:6mm;right:6mm}
.hd{display:flex;gap:4mm;align-items:flex-start;border-bottom:2px solid #141414;padding-bottom:3mm;margin-bottom:3mm}.hd .t{flex:1}.kick{font-size:7.5pt;letter-spacing:.12em;color:#6b6b67;font-weight:700}
.hd h1{margin:1mm 0 0;font-size:17pt}.qrw{text-align:center;font-size:6.5pt;color:#555;font-weight:700}.qrw svg{width:19mm;height:19mm;display:block}.pfol .hd{padding-bottom:1.5mm;margin-bottom:2mm;align-items:center}.pfol .hd h1{font-size:12.5pt;margin:.5mm 0 0}.pfol .qrw svg{width:15mm;height:15mm}.pfol .hd .who{flex:1.3;margin:0 2mm 0 0;align-self:flex-end}.pfol .hd .t{flex:1}.tx2{display:grid;grid-template-columns:1fr 1fr;gap:0 6mm}.tx3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0 5mm}
.who{display:flex;gap:4mm;align-items:flex-end;margin:0 0 2mm}.lab{font-size:7pt;color:#666;margin-bottom:1mm;display:block}.line{border-bottom:1px solid #141414;height:7mm;font-size:11pt;padding:1mm 1mm 0}
.dg{display:inline-flex}.dg i{width:5.2mm;height:7mm;border:1px solid #141414;margin-right:-1px;display:inline-block;font-style:normal;text-align:center;line-height:7mm;font-size:11pt}.dg i.sep{border:0;width:3mm;font-weight:700}
h2{font-size:9.5pt;letter-spacing:.06em;text-transform:uppercase;margin:2.6mm 0 1.2mm;padding:1.2mm 2mm;background:#141414;color:#fff;border-radius:1.5mm}.pwhy{margin:0 0 1.2mm;font-size:8.5pt;color:#55554f;font-style:italic}
.r{display:flex;align-items:center;gap:3mm;padding:1.1mm 0;border-bottom:1px solid #e2e0db;font-size:9.2pt}.r>span:first-child{flex:1}
.yn{display:inline-flex;gap:3mm;font-size:8.5pt}.yn b{display:inline-flex;align-items:center;gap:1.2mm;font-weight:400}.bx{width:4.2mm;height:4.2mm;border:1.2px solid #141414;display:inline-block}
.sc{display:inline-flex;gap:1.4mm}.sc b{width:5.4mm;height:5.4mm;border:1.1px solid #141414;border-radius:50%;font-size:6.5pt;display:inline-flex;align-items:center;justify-content:center;font-weight:400;color:#444}
.grid{display:grid;gap:2.2mm 5mm;margin:1.5mm 0;grid-template-columns:repeat(4,1fr)}.grid.g5{grid-template-columns:repeat(5,1fr);gap:2mm 4mm}
table{width:100%;border-collapse:collapse;font-size:8.6pt}th{font-size:7pt;text-transform:uppercase;letter-spacing:.04em;color:#555;text-align:left;padding:1.2mm;border-bottom:1.5px solid #141414}td{border-bottom:1px solid #bbb;border-right:1px solid #e2e0db;padding:1mm 1.5mm;vertical-align:top}td:last-child{border-right:0}
.ft{position:absolute;left:15mm;right:15mm;bottom:9mm;display:flex;justify-content:space-between;gap:6mm;font-size:7pt;color:#666;border-top:1px solid #ccc;padding-top:1.5mm}.tip{font-size:7.8pt;color:#555;margin:1mm 0}
.sig{display:grid;grid-template-columns:2fr 1fr;gap:6mm;margin-top:2mm}
.ber table{font-size:9pt}.ber td,.ber th{padding:1.6mm}.amp{display:inline-block;width:3.4mm;height:3.4mm;border-radius:50%;vertical-align:-.5mm;margin-right:1.5mm;border:1px solid rgba(0,0,0,.3)}.amp.g{background:#5fb85a}.amp.y{background:#e9a943}.amp.r{background:#e35d52}.lsub{font-size:7.5pt;color:#555}.lbox{border:1px solid #ccc;border-radius:2mm;padding:3mm;margin-bottom:3mm}h3{font-size:11pt;margin:4mm 0 1.5mm}`;
const LSCSS='.amp{display:inline-block;width:3.2mm;height:3.2mm;border-radius:50%;vertical-align:-.5mm;margin-right:1.5mm}.amp.g{background:#5fb85a}.amp.y{background:#e9a943}.amp.r{background:#e35d52}.amp.n{background:#cfcfcf}.lsum{display:flex;gap:6mm;margin:1mm 0 2.5mm;font-size:9pt}.lsum b{font-size:11pt;margin-right:.8mm}.ber h3{font-size:7.5pt;letter-spacing:1.5pt;text-transform:uppercase;color:#666;margin:3.2mm 0 1.2mm;padding-bottom:1.2mm;border-bottom:.4pt solid #cfcfcf}.ber ul{margin:0}.ber .rt td,.ber .rt th{font-size:7.9pt;padding:1mm 1.4mm;line-height:1.25}.ber .rt td:nth-child(3){font-size:7.3pt;color:#555}.ber .rt td:nth-child(4){white-space:nowrap}.ber ul{padding-left:4mm}.ber li{margin:.3mm 0;font-size:8.3pt}.ber h3+ul:not(:last-child){columns:1}.rt tr:has(.amp.g) td:first-child{box-shadow:inset .9mm 0 #5fb85a}.rt tr:has(.amp.y) td:first-child{box-shadow:inset .9mm 0 #e9a943}.rt tr:has(.amp.r) td:first-child{box-shadow:inset .9mm 0 #e35d52}.rt tr:has(.amp.r) td{background:#fcf1f0}.rt td:first-child{padding-left:2.8mm}.lsub{font-size:7.5pt;color:#555}.ber>.lsub:last-child{margin-top:2.5mm}.lsigp{display:flex;align-items:flex-end;gap:4mm;margin:3mm 0 1mm}.lsigp img{height:16mm;border-bottom:.6pt solid #141414}';
const KBCSS='.kbci{list-style:none;padding:0;margin:1mm 0 3mm}.kbci li{padding:1.2mm 0;border-bottom:.2mm solid #e2e4e8;font-size:10.5pt}.kbci li b{display:inline-block;width:5mm}.kbci li span{color:#6a6e75;font-size:9.5pt}.kbtrg{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin:1mm 0 3mm}.kbtr{border:.3mm solid #e2e4e8;border-radius:3mm;padding:2mm 2.5mm;break-inside:avoid}.kbtrh{display:flex;justify-content:space-between;gap:2mm;font-size:9.5pt;align-items:baseline}.kbtrh span{font-weight:700;font-size:9pt;white-space:nowrap}.kbtr svg{width:100%;height:auto;display:block}.kbt tr td{background:none!important;box-shadow:none!important}.kbt tr.kb-g td:first-child{box-shadow:inset .9mm 0 #5fb85a!important}.kbt tr.kb-y td:first-child{box-shadow:inset .9mm 0 #e9a943!important}.kbt tr.kb-r td:first-child{box-shadow:inset .9mm 0 #e35d52!important}.kbt tr.kb-r td{background:#fcf1f0!important}.kbi{font-size:10.5pt;line-height:1.45;margin:0 0 3mm}.kbt td{font-size:9pt!important;padding:1.6mm 1.8mm!important}.kbt small{display:block;font-size:7.6pt;color:#555;margin-top:.5mm}.kbrt{font-size:10pt;margin:3mm 0;padding:2.5mm 3mm;border-radius:2mm;background:#f1f5ef}.kb h3{font-size:8pt}.kb li{font-size:9.5pt}';
const LOGO='<svg width="22" height="22" viewBox="0 0 512 512" style="vertical-align:-3px;margin-right:6px"><rect x="7" y="7" width="498" height="498" rx="100" fill="#fff" stroke="#141414" stroke-width="14"/><circle cx="256" cy="256" r="159" fill="#141414"/><polyline points="97,266 184,266 215,210 251,333 292,159 323,266 415,266" fill="none" stroke="#fff" stroke-width="33" stroke-linejoin="round" stroke-linecap="round"/></svg>';
function qr(t){try{const q=window.qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:3,margin:1,scalable:true})}catch(e){return ''}}
function dgH(n,sep,val){val=String(val==null?'':val);let o='',j=0;for(let k=0;k<n;k++){if(sep&&sep[k])o+=`<i class="sep">${sep[k]===','?DS():sep[k]}</i>`;o+=`<i>${E(val[j++]||'')}</i>`}return `<span class="dg">${o}</span>`}
const pyn=o=>`<span class="yn">${o.map(x=>`<b><i class="bx"></i>${E(T(x))}</b>`).join('')}</span>`;
const psc='<span class="sc">'+Array.from({length:11},(_,i)=>`<b>${i}</b>`).join('')+'</span>';
const prow=(q,c)=>`<div class="r"><span>${q}</span>${c}</div>`;
function ppage(code,pn,pt,kick,title,body,P,hint){const nr=P?String(P.nr):'',fol=code==='LS1'&&pn>1,WHO=`<div class="who"><div style="flex:2"><span class="lab">${T('Name')}</span><div class="line">${P?E(P.n):''}</div></div><div><span class="lab">${T('Kunden-Nr.')}</span>${dgH(6,null,nr)}</div>${fol?'':`<div><span class="lab">${T('Datum')}</span>${dgH(6,{2:'.',4:'.'})}</div>`}</div>`;
 return `<div class="page${code==='LS1'&&pn>1?' pfol':''}"><i class="reg tl"></i><i class="reg tr"></i><i class="reg bl"></i><i class="reg br"></i><div class="hd"><div class="t"><div class="kick">${kick}</div><h1>${LOGO}${title}</h1></div>${fol?WHO:''}<div class="qrw">${qr(`oxivo:${code}:v1:${pn}/${pt}${nr?':K'+nr:''}`)}${code} · v1 · ${T('S. {0}/{1}',pn,pt)}</div></div>
${fol?'':WHO}${body}
<div class="ft"><span>${T(hint||'Mit Kugelschreiber, Zahlen in die Kästchen, je ein Kreuz. Danach in Oxivo: Kunde › Papier abtippen, Foto anhängen.')}</span><span style="white-space:nowrap">oxivo · ${code} v1 · ${T('Seite {0}/{1}',pn,pt)}</span></div></div>`}
function paperLS(){const pages=[[],[],[],[]];let pg=0,grid=[];const out=[];
 const push=h=>pages[pg].push(h),flush=()=>{if(grid.length){push(`<div class="grid g5">${grid.join('')}</div>`);grid=[]}};
 push(`<p class="pwhy" style="margin:0 0 2mm">${T('Bitte so genau beantworten, wie es geht. Es gibt keine richtigen oder falschen Antworten.')}</p>`);
 LS1.forEach(it=>{if(it.s){flush();if(it.pg)pg=it.pg-1;push(`<h2>${E(T(it.s))}</h2>${it.d?`<p class="pwhy">${E(T(it.d))}</p>`:''}`);return}
  if(it.t==='info'){flush();push(`<p class="tip">${E(T(it.p||it.l))}</p>`);return}
  if(it.t==='lk'){flush();push(prow(E(T(it.l)),pyn(it.o.map(x=>x[0]))));return}
  if(it.t==='bd'){grid.push(`<div style="grid-column:span 2"><span class="lab">${E(T(it.l))}</span>${dgH(8,{2:'.',4:'.'})}</div>`);return}
  if(it.t==='date'){grid.push(`<div style="grid-column:span 2"><span class="lab">${E(T(it.l))}</span>${dgH(6,{2:'.',4:'.'})}</div>`);return}
  if(it.t==='num'){grid.push(`<div><span class="lab">${E(T(it.l))}</span>${dgH(it.dg,it.sep)}</div>`);return}flush();
  if(it.t==='yn')push(prow(E(T(it.l)),pyn(['ja','nein'])));else if(it.t==='sc')push(prow(E(T(it.l)),psc));else if(it.t==='sel')push(prow(E(T(it.l)),pyn(it.o.map(x=>x[1]))));
  else if(it.t==='txt'){const h=`<div style="margin:1.5mm 0"><span class="lab">${E(T(it.l))}</span><div class="line"></div></div>`,L=pages[pg],k=L.length-1;if(L[k]&&L[k].startsWith('<div class="txq">')){L[k]=`<div class="tx2">`+L[k].slice(17,-6)+h+`</div>`}else if(L[k]&&L[k].startsWith('<div class="tx2">')&&(L[k].match(/class="line"/g)||[]).length===2){L[k]=`<div class="tx3">`+L[k].slice(17,-6)+h+`</div>`}else push(`<div class="txq">`+h+`</div>`)}
  else if(it.t==='goal')push(`<div class="grid" style="grid-template-columns:3fr 1fr;align-items:end"><div><span class="lab">${E(T(it.l))}</span><div class="line"></div></div><div><span class="lab">${T('bis Datum')}</span>${dgH(6,{2:'.',4:'.'})}</div></div>`);
  else if(it.t==='cons')push(`<div class="sig"><div class="r" style="border:0"><span><i class="bx"></i> ${T('Ich bin einverstanden, dass diese Gesundheitsangaben in meinem Kundenprofil gespeichert werden.')}</span></div><div><span class="lab">${T('Unterschrift')}</span><div class="line"></div></div></div>`)});
 flush();return pages.filter(p=>p.length).map(p=>p.join(''))}
function paperEP(n){const rows=MEALS.map(m=>`<tr><td style="width:27mm;height:19mm"><b>${E(T(m))}</b></td><td style="width:15mm"></td><td></td><td style="width:30mm"></td></tr>`).join('');
 return (n===1?`<p class="pwhy">${T('Warum: Zeigt, was und wie viel du wirklich isst – die Grundlage für die Auswertung und den Ernährungsrechner.')}</p>`:'')+prow(T('Tag {0}',n),pyn(['Werktag','Wochenende']))+`<table><tr><th>${T('Mahlzeit')}</th><th>${T('Uhrzeit')}</th><th>${T('Was genau (Lebensmittel, Zubereitung, Marke)')}</th><th>${T('Menge (Portion oder g)')}</th></tr>${rows}</table><p class="tip">${T('Direkt nach dem Essen eintragen. Auch kleine Dinge und alle Getränke aufschreiben.')}</p>`}
function paperSP(){const t=dgH(4,{2:':'});return `<p class="pwhy">${T('Warum: Zeigt deinen Schlafrhythmus über 2 Wochen – einzelne schlechte Nächte fallen so weniger ins Gewicht.')}</p><p class="tip">${T('Jeden Morgen eintragen. Zeiten als hh:mm. Letzte Spalte: K = Koffein nach 14 Uhr, A = Alkohol, T = Training am Abend.')}</p><table><tr><th>${T('Nacht')}</th><th>${T('Datum')}</th><th>${T('Ins Bett')}</th><th>${T('Eingeschlafen nach (min)')}</th><th>${T('Nachts wach (×)')}</th><th>${T('Aufgestanden')}</th><th>${T('Qualität 0–10')}</th><th>${T('K / A / T')}</th></tr>${Array.from({length:14},(_,i)=>`<tr><td style="height:12.2mm">${i+1}</td><td>${dgH(4,{2:'.'})}</td><td>${t}</td><td>${dgH(3)}</td><td>${dgH(2)}</td><td>${t}</td><td>${dgH(2)}</td><td>${pyn(['K','A','T'])}</td></tr>`).join('')}</table>`}
function paperST(){const s03=L=>L.map(x=>prow(E(T(x)),pyn(['0','1','2','3']))).join('');
 return [`<p class="pwhy">${T('Warum: Zeigt, was dich belastet, wie du reagierst und wie gut du dich erholst.')}</p><p class="tip">${T('0 = gar nicht, 1 = etwas, 2 = deutlich, 3 = stark. Gilt für die letzten 4 Wochen.')}</p><h2>${T('A1 · Belastungen – was setzt mich unter Druck?')}</h2>${s03(A1)}<h2>${T('A2 · Eigener Druck – wie setze ich mich selbst unter Druck?')}</h2>${s03(A2)}<h2>${T('A3 · Reaktionen – woran merke ich Stress?')}</h2>${s03(A3)}`,
 `<h2>${T('B · Burnout-Test (CBI, persönliches Burnout)')}</h2><p class="tip">${T('Je ein Kreuz pro Zeile.')}</p>${CBI.map(q=>prow(E(T(q)),pyn(CBIO.map(x=>x[0])))).join('')}<h2>${T('C · Erholung: 7 Morgen, 5 Minuten liegend, gleiche Zeit (Pulsgurt)')}</h2><table><tr><th>${T('Tag {0}','').trim()}</th><th>${T('Datum')}</th><th>${T('Ruhepuls (/min)')}</th><th>${T('HRV (ms)')}</th><th>${T('Schlaf (h)')}</th><th>${T('Erholt 0–10')}</th></tr>${Array.from({length:7},(_,i)=>`<tr><td style="height:11mm">${i+1}</td><td>${dgH(4,{2:'.'})}</td><td>${dgH(3)}</td><td>${dgH(3)}</td><td>${dgH(2,{1:','})}</td><td>${dgH(2)}</td></tr>`).join('')}</table><p class="tip">${T('Auswertung macht Oxivo nach dem Abtippen: CBI-Wert (0–100), stärkster Ampel-Bereich, Ruhepuls und HRV gegenüber dem eigenen Mittel.')}</p>`]}
function paperHTML(sel,P){let H='';
 if(sel.ls){const p=paperLS();p.forEach((x,i)=>{H+=ppage('LS1',i+1,p.length,T('LEBENSSTIL · ZUM AUSFÜLLEN VON HAND'),T('Lebensstil-Fragebogen'),x,P)})}
 if(sel.ep)for(let n=1;n<=3;n++)H+=ppage('EP1',n,3,T('ERNÄHRUNGSPROTOKOLL · 3 TAGE (2 WERKTAGE, 1 WOCHENENDTAG)'),T('Ernährungsprotokoll'),paperEP(n),P);
 if(sel.sp)H+=ppage('SP1',1,1,T('SCHLAFPROTOKOLL · 14 NÄCHTE'),T('Schlafprotokoll'),paperSP(),P);
 if(sel.st){const p=paperST();H+=ppage('ST1',1,2,T('STRESSPROTOKOLL · TEIL A'),T('Stressprotokoll'),p[0],P)+ppage('ST1',2,2,T('STRESSPROTOKOLL · TEIL B UND C'),T('Stressprotokoll'),p[1],P,'CBI nach Kristensen et al. 2005, eigene Übersetzung, nicht validiert. Danach in Oxivo: Kunde › Papier abtippen.')}
 return H}
/* B 1712 trend: Verlauf über alle Checks im Kundenbericht (Andrin 17.12. 22:33, Punkt 4) */
function lsTrendH(L){L=(L||[]).filter(r=>r&&r.A&&r.d).slice().sort((a,b)=>a.d.localeCompare(b.d)).slice(-8);if(L.length<2)return '';
 const S=[{l:'Bewegung',u:'h/Woche',g:'up',v:A=>{const e=lsEqMin(A);return e>0?Math.round(e/6)/10:NaN},t:2.5,mx:8},
  {l:'Schlaf',u:'h',g:'band',v:A=>num(A.sh),t:7,mx:10},
  {l:'Stress (PSS-4)',u:'/16',g:'down',v:A=>{const x=lsPSS(A);return ok(x)?x:NaN},t:6,mx:16},
  {l:'Wohlbefinden (WHO-5)',u:'/100',g:'up',v:A=>{const x=lsWHO(A);return ok(x)?x:NaN},t:50,mx:100}];
 const W=300,H=118,x0=30,x1=W-12,y0=H-24,y1=12,n=L.length,X=i=>x0+(n<2?0:i*(x1-x0)/(n-1));
 const card=s=>{const V=L.map(r=>s.v(r.A));if(V.filter(ok).length<2)return '';const mx=Math.max(s.mx,...V.filter(ok)),Y=v=>y0-(v/mx)*(y0-y1);
  const pts=V.map((v,i)=>ok(v)?[X(i),Y(v),v]:null).filter(Boolean),last=pts[pts.length-1],first=pts[0],d=last[2]-first[2];
  const better=s.g==='down'?d<0:s.g==='band'?Math.abs(last[2]-7.5)<Math.abs(first[2]-7.5):d>0,flat=Math.abs(d)<(s.mx*0.03);
  const col=flat?'#6a6e75':better?'#5fb85a':'#e35d52';const fm=v=>String(v).replace('.',',');
  return `<div class="kbtr"><div class="kbtrh"><b>${E(T(s.l))}</b><span style="color:${col}">${flat?'=':better?'▲':'▼'} ${fm(first[2])} → ${fm(last[2])} ${E(s.u)}</span></div>
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(T(s.l))}"><line x1="${x0}" y1="${Y(s.t)}" x2="${x1}" y2="${Y(s.t)}" stroke="#9aa0a6" stroke-dasharray="4 4" stroke-width="1"/><text x="${x0+2}" y="${Y(s.t)-4}" font-size="11" fill="#6a6e75">${T('Ziel')} ${fm(s.t)}</text>
  <polyline fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round" points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}"/>
  ${pts.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" fill="#fff" stroke="${col}" stroke-width="2"/>`).join('')}
  ${L.map((r,i)=>`<text x="${X(i).toFixed(1)}" y="${H-6}" text-anchor="middle" font-size="11" fill="#6a6e75">${E(dch(r.d).slice(0,6))}</text>`).join('')}</svg></div>`};
 const c=S.map(card).join('');return c?`<h3>${T('Dein Verlauf')}</h3><div class="kbtrg">${c}</div>`:''}
/* B 1812 ci-report: Ergebnis des letzten Check-ins im Kundenbericht */
function lsCiH(P,r){const C=(P&&P.ci||[]).filter(c=>c&&c.d>=r.d).sort((a,b)=>b.d.localeCompare(a.d));const c=C[0],pl=(r.plan||[]).filter(Boolean);if(!c||!pl.length)return '';
 const W={j:['✓','umgesetzt','#5fb85a'],t:['~','teilweise','#b7791f'],n:['✗','noch nicht','#e35d52']};
 return `<h3>${T('Deine Schritte – Stand {0}',dch(c.d))}</h3><ul class="kbci">${pl.map((x,i)=>{const w=W[c.pl&&c.pl[i]];return `<li><b style="color:${w?w[2]:'#6a6e75'}">${w?w[0]:'–'}</b> ${E(x)}${w?` <span>· ${T(w[1])}</span>`:''}</li>`}).join('')}</ul>${c.n?`<p class="lsub">${E(c.n)}</p>`:''}`}
function kbOpen(){const P=P0(),L=P&&P.ls?P.ls.slice().sort((a,b)=>a.d.localeCompare(b.d)):[],r=L[L.length-1];if(!r){toast(T('Zuerst den Lebensstil-Fragebogen erfassen.'));return}
 if(typeof aDoc==='function'&&typeof pvOpen==='function')pvOpen(aDoc({area:T('Lebensstil'),kind:T('Lebensstil · deine Auswertung'),title:T('Dein Lebensstil-Check'),who:P.n,meta:dch(r.d),body:kbHTML(P,r,L),css:LSCSS+KBCSS,fl:T('Lebensstil-Check {0}',P.n),fr:T('Erstellt mit Oxivo · keine medizinische Diagnose')}),T('Dein Lebensstil-Check'));else printDoc(kbHTML(P,r,L),T('Kundenblatt {0}',P.n))}
function printDoc(body,title){/*LSOPT: über die Vorschau (pvOpen → oxNatPrint im iPhone), Iframe-Druck nur noch als Rückfall*/if(typeof pvOpen==='function'){pvOpen(`<!doctype html><html lang="${LG()}"><head><meta charset="utf-8"><title>${E(title)}</title><style>@font-face{font-family:"DM Sans";src:url(${location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'')}dmsans-latin.woff2) format("woff2")}${PCSS}</style></head><body>${body}</body></html>`,title);return}
 let fr=$('#lsprint');if(fr)fr.remove();fr=document.createElement('iframe');fr.id='lsprint';fr.setAttribute('aria-hidden','true');fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(fr);
 const d=fr.contentDocument;d.open();d.write(`<!doctype html><html lang="${LG()}"><head><meta charset="utf-8"><title>${E(title)}</title><style>@font-face{font-family:"DM Sans";src:url(${location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'')}dmsans-latin.woff2) format("woff2")}${PCSS}</style></head><body>${body}</body></html>`);d.close();
 const go=()=>{try{fr.contentWindow.focus();fr.contentWindow.print()}catch(e){toast(T('Drucken nicht möglich'))}};try{Promise.race([d.fonts.ready,new Promise(r=>setTimeout(r,1500))]).then(()=>setTimeout(go,150))}catch(e){setTimeout(go,400)}}
function vVorl(embed){const P=P0();if(!ST.vsel)ST.vsel={ls:1,ep:1,sp:1,st:1};
 const IC={ls:'<path d="M9 4h6v3H9z"/><path d="M8 5H6v15h12V5h-2"/><path d="M9 11h6M9 15h4"/>',ep:'<path d="M6 3v6a2 2 0 0 0 4 0V3M8 3v18M17 21V3c-2.2 1-3 3.5-3 7h3"/>',sp:'<path d="M20 15A8 8 0 1 1 9 4a7 7 0 0 0 11 11z"/>',st:'<path d="M3 12h4l2-5 4 10 2-5h6"/>'},
  DS={ls:'Bewegung, Ernährung, Schlaf, Stress',ep:'3 Tage alles notieren, was gegessen wird',sp:'7 Nächte: Schlaf und Erholung',st:'Belastung und Erholung im Alltag'};
 return `<div class="lvorl"><h3 class="lvh">${T('Papier-Vorlagen drucken')}</h3>
<div class="lvtop"><button type="button" class="lvpil${P?' on':''}" data-go="kunde">${P?E(T('Für {0} · Nr. {1}',P.n,P.nr)):E(T('Leer · Person wählen'))}<span aria-hidden="true">›</span></button><span class="lvall"><button type="button" data-vall="1">${T('Alle')}</button><button type="button" data-vall="0">${T('Keine')}</button></span></div>
<p class="lsub lvs">${T('Ausfüllen, Foto hochladen – der QR-Code ordnet das Blatt zu.')}</p>
<div class="lvg">${Object.entries(PROT).map(([k,p])=>`<label class="lvt" data-vt="${k}" title="${E(T('Gedrückt halten = Vorschau'))}"><input type="checkbox" data-vs="${k}"${ST.vsel[k]?' checked':''}><span class="lvok" aria-hidden="true"></span><svg class="lvi" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg><b>${E(T(p.n))}</b><span class="lvd">${E(T(DS[k]))}</span><span class="lvp">${p.p===1?T('1 Seite'):T('{0} Seiten',p.p)}</span></label>`).join('')}</div>
<button type="button" class="lb lvpr" data-print="vorl">${T('Drucken / als PDF speichern')}</button></div>`}
function vCount(){const ov=$('#lsov');if(!ov)return;const b=$('.lvpr',ov);if(!b)return;let n=0,pg=0;$$('[data-vs]',ov).forEach(c=>{ST.vsel=ST.vsel||{};ST.vsel[c.dataset.vs]=c.checked?1:0;if(c.checked){n++;pg+=PROT[c.dataset.vs].p}});
 b.disabled=!n;b.textContent=!n?T('Blatt wählen'):n===1?(pg===1?T('1 Blatt drucken · 1 Seite'):T('1 Blatt drucken · {0} Seiten',pg)):T('{0} Blätter drucken · {1} Seiten',n,pg)}

/* ---------- Ablauf ---------- */
function newRec(kind,src){const r={id:uid(),d:today(),src,img:[],A:{},isnew:1};const P=P0();
 if(kind==='ls'){r.A.rt=addD(today(),70);const k=kunden().find(x=>x.id===ST.pid)||(P&&kunden().find(x=>x.n.trim().toLowerCase()===String(P.n||'').trim().toLowerCase()));if(k){if(k.sex==='w'||k.sex==='m')r.A.sex=k.sex;if(k.cm)r.A.cm=k.cm;if(k.kg)r.A.kg=k.kg;if(k.rhf)r.A.rhr=k.rhf;if(k.bd){try{const iso=window.oxBdIso?window.oxBdIso(k.bd):k.bd;if(/^\d{4}-\d\d-\d\d$/.test(iso))r.A.gd=iso}catch(e){}}if(!r.A.gd&&ok(num(k.age)))r.A.jg=String(new Date().getFullYear()-num(k.age))}
  const last=P&&P.ls.slice().sort((a,b)=>b.d.localeCompare(a.d))[0];if(last){['sex','gd','jg','cm','z1','z1d','z2','z2d','z3','z3d','all','medt'].forEach(x=>{if(last.A[x]!=null&&r.A[x]==null&&!(x==='sex'&&last.A[x]==='d'))r.A[x]=last.A[x]})}/* Ziele aus dem Kundenprofil (kpv.js), wenn dort neuer bearbeitet */if(k&&k.z&&(!last||(k.z.u||'')>=last.d))['z1','z1d','z2','z2d','z3','z3d'].forEach(x=>{if(k.z[x])r.A[x]=k.z[x];else delete r.A[x]})}
 if(kind==='ep')r.days=[{},{},{}];if(kind==='sp')r.nights=Array.from({length:7},()=>({}));if(kind==='st')r.hr=[];return r}
function setPrev(){const P=P0();ST.prevA=null;if(ST.kind==='ls'&&P&&ST.ed){const L=P.ls.filter(x=>x.id!==ST.ed.id).sort((a,b)=>b.d.localeCompare(a.d));if(L[0])ST.prevA=L[0].A}}
function edit(kind,rec){ST.kind=kind;ST.ed=JSON.parse(JSON.stringify(rec));ST.tab='ed';setPrev();render()}
function saveEd(){const D=load(),P=D.c[ST.pid];if(!P)return;const r=ST.ed;delete r.isnew;
 if(ST.kind==='ls'&&r.A.cons!=='j'&&r.src==='app'){r.isnew=1;toast(T('Bitte die Einwilligung bestätigen (Abschnitt 9).'));return}
 /* 15.12.: unmögliche Werte nicht auswerten (vorher nur rot markiert, z. B. Jahrgang 2 → 2024 Jahre, BMI 4444) */
 if(ST.kind==='ls'&&r.A.gd){const a=lsAge(r.A);if(!ok(a)||a<10||a>110){r.isnew=1;toast(T('Bitte das Geburtsdatum prüfen.'));const el=$('#lsov [data-k="gd"]');if(el&&wizOn()){ST.step=0;lsProg()}if(el)try{el.scrollIntoView({block:'center'});el.focus()}catch(e){}return}}
 if(ST.kind==='ls'){const B=LS1.filter(it=>it.min!=null&&bad(it,r.A[it.k]));if(B.length){toast(T('Bitte prüfen: {0} liegt ausserhalb des möglichen Bereichs.',B.map(it=>T(it.l)).join(', ')));const el=$('#lsov [data-k="'+B[0].k+'"]');if(el&&wizOn()){r.isnew=1;const fs=$$('#lsov .lbody fieldset.lfs');ST.step=Math.max(0,fs.indexOf(el.closest('fieldset.lfs')));lsProg()}if(el){el.classList.add('bad');el.scrollIntoView({block:'center'});el.focus()}return}}
 if(ST.kind==='sp'){const bn=(r.nights||[]).find(x=>{const q=num(x.q),l=num(x.lat),w=num(x.wake);return (ok(q)&&(q<0||q>10))||(ok(l)&&(l<0||l>300))||(ok(w)&&(w<0||w>30))});if(bn){toast(T('Bitte prüfen: Qualität 0–10, Einschlafdauer bis 300 min, Wachphasen bis 30.'));return}}
 const L=P[ST.kind],i=L.findIndex(x=>x.id===r.id);if(i>=0)L[i]=r;else L.push(r);P.u=today();if(!save(D))return;if(ST.kind==='ls')dDel();ST.resumed=0;ST.km=0;toast(T('Gespeichert (nur auf diesem Gerät)'));ST.lgt='e';ST.show=[ST.kind,r.id];ST.tab=(ST.kind==='ls'&&r.src==='app')?'fin':'show';render()}
function render(){const ov=$('#lsov');if(!ov)return;const b=$('.lbody',ov);let h='';
 if(ST.tab==='kunde')h=vKunde();else if(ST.tab==='ber')h=vBer();else if(ST.tab==='vorl')h=vVorl();else if(ST.tab==='ern')h='<div class="lern"></div>';
 else if(ST.tab==='ed')h=({ls:vLs,ep:vEp,sp:vSp,st:vSt})[ST.kind]();
 else if(ST.tab==='fin'){const P=P0(),r=P&&P.ls.find(x=>x.id===ST.show[1]);h=r?vFin(r):vKunde()}
 else if(ST.tab==='show'){const P=P0(),r=P&&P[ST.show[0]].find(x=>x.id===ST.show[1]);h=r?vShow(ST.show[0],r):vKunde()}
 b.innerHTML=h;$$('.ltabs button',ov).forEach(x=>x.setAttribute('aria-pressed',x.dataset.go===ST.tab||(x.dataset.go==='kunde'&&/^(ed|show)$/.test(ST.tab))));
 if(ST.tab==='ern')ernMount($('.lern',b));const P=P0();$('.lhd h2',ov).textContent=T('Lebensstil')+(P?' · '+P.n:'');ov.classList.toggle('lkm',!!ST.km&&(ST.tab==='ed'&&ST.kind==='ls'&&ST.ed&&ST.ed.src==='app'));ov.scrollTop=0;thumbs();lsProg();vCount()}
async function thumbs(){for(const b of $$('#lsov [data-img]')){const v=await imgGet(b.dataset.img);if(!v){b.textContent=T('fehlt');continue}b.innerHTML=v.t==='pdf'?'<span>PDF</span>':`<img alt="" src="${v.d}">`}}
async function showImg(id){const v=await imgGet(id);if(!v)return;const o=document.createElement('div');o.id='lsimg';o.innerHTML=(v.t==='pdf'?`<iframe src="${v.d}" title="PDF"></iframe>`:`<img alt="${T('Beleg')}" src="${v.d}">`)+`<button type="button" aria-label="${T('Schliessen')}">×</button>`;o.addEventListener('click',e=>{if(e.target===o||e.target.closest('button'))o.remove()});document.body.appendChild(o)}
function setByPath(t){const r=ST.ed;if(!r)return;if(t.dataset.k==='gd'){r.A.gd=t.value;const a=lsAge(r.A);if(t.value)r.A.jg=t.value.slice(0,4);t.classList.toggle('bad',!!t.value&&(!ok(a)||a<10||a>110));const l=t.closest('.lbd'),g=l&&l.querySelector('[data-lage]');if(g)g.textContent=ok(a)?T('{0} Jahre',a):'';return}
 if(t.dataset.k){const lb=t.closest('label'),cc=lb&&lb.querySelector('[data-chk]');if(cc)$$('button',cc).forEach(b=>b.setAttribute('aria-pressed',String(String(t.value).trim()===b.dataset.chv)))}
 if(t.dataset.k){r.A[t.dataset.k]=t.value;if(t.dataset.min!=null){const it=LS1.find(x=>x.k===t.dataset.k),bb=!!(it&&bad(it,t.value));t.classList.toggle('bad',bb);const lb=t.closest('label');let h=lb&&lb.querySelector('.lbadm');if(bb&&lb&&!h){h=document.createElement('small');h.className='lbadm';lb.appendChild(h)}if(h){h.hidden=!bb;h.textContent=T('Bitte prüfen – möglich sind {0} bis {1}.',f(it.min),f(it.max))}}}
 else if(t.dataset.day!=null){r.days[+t.dataset.day][t.dataset.dk]=t.value}
 else if(t.dataset.nt!=null){r.nights[+t.dataset.nt][t.dataset.nk]=t.type==='checkbox'?t.checked:t.value}
 else if(t.dataset.hr!=null){r.hr[+t.dataset.hr][t.dataset.hk]=t.value}
 else if(t.matches('[data-rd]'))r.d=t.value||today()}
function open(){
 if(!$('#lscss')){const s=document.createElement('style');s.id='lscss';s.textContent=CSS;document.head.appendChild(s)}
 let ov=$('#lsov');if(ov&&ov.dataset.lg!==LG()){ov.remove();ov=null}if(!ov){ov=document.createElement('div');ov.id='lsov';ov.dataset.lg=LG();ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',T('Lebensstil'));
  ov.innerHTML=`<div class="lw"><div class="lhd"><h2>${T('Lebensstil')}</h2><span class="lpill">${T('VORSCHAU · NUR ADMIN')}</span><button type="button" class="lx" aria-label="${T('Schliessen')}" data-x>×</button></div>
<div class="ltabs">${[['data-go="kunde"','Kunde und Protokolle','Kunde','<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.6-3.8 3.4-6 7-6s6.400 2.200 7 6"/>'],['data-go="ber"','Bericht','Bericht','<path d="M6 3h9l4 4v14H6z"/><path d="M9.500 17v-3M12.500 17v-6M15.500 17v-4"/>'],['data-go="vorl"','Papier-Vorlagen','Papier','<path d="M7 8V3h10v5"/><path d="M7 17H4V8h16v9h-3"/><path d="M7 14h10v7H7z"/>'],['data-go="ern" data-ernrech','Ernährung','Ernährung','<path d="M12 8c-2-2-7-1.500-7 4 0 4.500 3 8.500 5 8.500 1 0 1.300-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8.500 0-5.500-5-6-7-4z"/><path d="M12 8c0-2.500 1-4 3-5"/>']].map(([a,l,k,s])=>`<button type="button" ${a} aria-label="${E(T(l))}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg><span class="ltl">${T(l)}</span><span class="lts" aria-hidden="true">${T(k)}</span></button>`).join('')}</div><div class="lbody"></div></div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',async e=>{const t=e.target;if(t.closest('#ernov'))return;
   if(t.closest('[data-x]')){close();return}
   const chb=t.closest('[data-chv]');if(chb){const lb=chb.closest('label'),i=lb&&lb.querySelector('input[data-k]');if(i){i.value=chb.dataset.chv;i.dispatchEvent(new Event('input',{bubbles:true}))}return}
   const gs=t.closest('[data-gs]');if(gs){const A=ST.ed.A,k=['z1','z2','z3'].find(k=>!A[k]);if(!k){toast(T('Alle drei Ziele sind schon ausgefüllt.'));return}A[k]=gs.dataset.gs;const i=$('[data-k="'+k+'"]',ov);if(i)i.value=A[k];lsProg();dSave();return}
   const rw=t.closest('[data-rtw]');if(rw){const i=$('[data-k="rt"]',ov);i.value=addD(today(),7*num(rw.dataset.rtw));i.dispatchEvent(new Event('input',{bubbles:true}));return}
   if(t.closest('[data-rtcal]')){const A=ST.ed.A,P=P0();if(!A.rt){toast(T('Zuerst ein Datum wählen.'));return}if(typeof window.icsDL==='function')window.icsDL(T('Retest Lebensstil – {0}',P?P.n:''),A.rt,T('Oxivo: Lebensstil-Check wiederholen'));else toast(T('Kalender ist hier nicht verfügbar.'));return}
   if(t.closest('[data-sigclr]')){const c=$('[data-sig]',ov);if(c)c.getContext('2d').clearRect(0,0,c.width,c.height);delete ST.ed.A.sig;delete ST.ed.A.sigd;dSave();return}
   if(t.closest('[data-lkm]')){ST.km=!ST.km;render();ov.scrollTop=0;return}
   if(t.closest('[data-wzn]')){ST.step=(ST.step||0)+1;lsProg();dSave();wzTop(ov);return}
   if(t.closest('[data-wzb]')){ST.step=Math.max(0,(ST.step||0)-1);lsProg();dSave();wzTop(ov);return}
   if(t.closest('[data-lsfresh]')){dDel();ST.resumed=0;ST.step=0;edit('ls',newRec('ls','app'));return}
   const lg=t.closest('[data-lgo]');if(lg&&wizOn()){const fs=$$('#lsov .lbody fieldset.lfs');ST.step=Math.max(0,fs.findIndex(x=>x.id===lg.dataset.lgo));lsProg();dSave();wzTop(ov);return}if(lg){const f=document.getElementById(lg.dataset.lgo);if(f){const ov2=$('#lsov'),pr=$('.lprog',ov2),y=f.getBoundingClientRect().top-ov2.getBoundingClientRect().top+ov2.scrollTop-((pr&&pr.offsetHeight)||0)-70;ov2.scrollTo({top:y,behavior:'smooth'})}return}
   if(t.closest('[data-ernrech]')){ST.tab='ern';render();return}
   if(t.closest('[data-lcal]')){const P=P0(),d=($('[data-lrt]',ov)||{}).value;if(P&&d&&window.oxCalAdd){window.oxCalAdd(T('Lebensstil-Retest {0}',P.n),d);toast(T('Im Kalender eingetragen'))}return}
   if(t.closest('[data-lkb]')){kbOpen();return}
   const ci=t.closest('[data-lci]');if(ci){ciOpen();return}
   const cs=t.closest('[data-lcisave]');if(cs){ciSave();return}
   const cg=t.closest('[data-cisv]');if(cg){const g=cg.closest('[data-cig]');const on=cg.getAttribute('aria-pressed')!=='true';$$('[data-cisv]',g).forEach(b=>b.setAttribute('aria-pressed',String(on&&b===cg)));return}
   const cv=t.closest('[data-civ]');if(cv){const g=cv.closest('[data-cik]');$$('[data-civ]',g).forEach(b=>b.setAttribute('aria-pressed',String(b===cv)));return}
   const ps=t.closest('[data-lplsave]');if(ps){const D=load(),P=D.c[ST.pid],r=P&&P.ls.find(x=>x.id===ps.dataset.lplsave);if(r){r.plan=$$('[data-lpl]',ov).map(i=>i.value.trim());r.rt=($('[data-lrt]',ov)||{}).value||'';P.u=today();if(save(D)){try{window.synSoon&&window.synSoon()}catch(e){}toast(T('Schritte und Retest gespeichert'))}}return}
   const va=t.closest('[data-vall]');if(va){$$('[data-vs]',ov).forEach(c=>c.checked=va.dataset.vall==='1');vCount();return}
   if(t.closest('.lvt')&&ST.vlp){ST.vlp=0;e.preventDefault();return}
   const g=t.closest('[data-go]');if(g){ST.tab=g.dataset.go;render();return}
   const gq=t.closest('[data-gdq]');if(gq){const [k,d]=gq.dataset.gdq.split(':'),i=$('[data-k="'+k+'"]',ov);if(i){i.value=addD(today(),+d);i.dispatchEvent(new Event('input',{bubbles:true}))}return}/*LSOPT*/
   const y=t.closest('[data-yn] button');if(y&&ST.ed){const k=y.parentNode.dataset.yn,v=y.dataset.v,on=y.getAttribute('aria-pressed')!=='true';
    if(/^dtyp\d+$/.test(k))ST.ed.days[+k.slice(4)].typ=on?v:'';else ST.ed.A[k]=on?v:'';$$('button',y.parentNode).forEach(x=>x.setAttribute('aria-pressed',on&&x===y));lsProg();dSave();
    if(on&&wizOn()){const q=y.closest('[data-lq]'),f=q&&q.closest('fieldset.lfs');if(f){const Q=$$('[data-lq]',f),nx=Q.slice(Q.indexOf(q)+1).find(z=>!z.classList.contains('done'));if(nx)setTimeout(()=>{try{nx.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}},180);else{const n=$('[data-wzn]',ov),c=f.querySelector('[data-lsp]'),st0=ST.step;if(n&&c&&c.classList.contains('full')&&!n.hidden&&!ST.km){n.classList.add('lgo');setTimeout(()=>{if(ST.step===st0&&wizOn()&&!n.hidden&&document.body.contains(n))n.click()},750)}else if(n)setTimeout(()=>{try{n.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}},180)}/*LSOPT: Abschnitt fertig → automatisch weiter*/}}return}
   const sr=t.closest('[data-src] button');if(sr&&ST.ed){ST.ed.src=sr.dataset.v;render();return}
   const nw=t.closest('[data-new]');if(nw){if(!P0())return;ST.step=0;ST.resumed=0;if(nw.dataset.new==='ls'&&nw.dataset.src==='app'){const d=dGet();if(d){ST.resumed=d.t;ST.step=d.step||0;ST.kind='ls';ST.ed=d.ed;ST.tab='ed';setPrev();render();return}}edit(nw.dataset.new,newRec(nw.dataset.new,nw.dataset.src));return}
   const op=t.closest('[data-open]');if(op){ST.lgt='e';ST.show=op.dataset.open.split(':');ST.tab='show';render();return}
   const ed=t.closest('[data-edit]');if(ed){const [k,id]=ed.dataset.edit.split(':'),r=P0()[k].find(x=>x.id===id);if(r)edit(k,r);return}
   if(t.closest('[data-esave]')){saveEd();return}
   if(t.closest('[data-ecancel]')){if(wizOn())dDel();ST.km=0;ST.ed=null;ST.resumed=0;ST.tab='kunde';render();return}
   const dl=t.closest('[data-edel]');if(dl){if(!dl.dataset.sure){dl.dataset.sure=1;dl.textContent=T('Wirklich löschen?');return}const D=load(),P=D.c[ST.pid];P[ST.kind]=P[ST.kind].filter(x=>x.id!==ST.ed.id);(ST.ed.img||[]).forEach(imgDel);save(D);ST.ed=null;ST.tab='kunde';render();return}
   if(t.closest('[data-dayadd]')){ST.ed.days.push({});render();return}
   const dx=t.closest('[data-dayx]');if(dx){ST.ed.days.splice(+dx.dataset.dayx,1);render();return}
   if(t.closest('[data-ntadd]')){ST.ed.nights.push({});render();return}
   const nx=t.closest('[data-ntx]');if(nx){ST.ed.nights.splice(+nx.dataset.ntx,1);render();return}
   if(t.closest('[data-hradd]')){ST.ed.hr.push({});render();return}
   const im=t.closest('[data-img]');if(im){showImg(im.dataset.img);return}
   if(t.closest('[data-newp]')){const n=($('[data-newn]',ov).value||'').trim();if(!n){toast(T('Name eingeben'));return}const D=load(),id='f:'+n.toLowerCase().replace(/\s+/g,'-')+'-'+uid().slice(-4);ensure(D,id,n);save(D);ST.pid=id;render();return}
   const pr=t.closest('[data-print]');if(pr&&pr.dataset.print==='kb'){kbOpen();return}
   if(pr){if(pr.dataset.print==='ber'){const P=P0(),L=P.ls.slice().sort((a,b)=>a.d.localeCompare(b.d));if(typeof aDoc==='function'&&typeof pvOpen==='function'){const r=L[L.length-1],R=lsEval(r.A),sum='<p class="lsum">'+AMP.map(k=>`<span><span class="amp ${k}"></span><b>${R.filter(x=>x.a===k).length}</b> ${E(T(AMPT[k]))}</span>`).join('')+'</p>';
     pvOpen(aDoc({area:T('Lebensstil'),kind:T('Lebensstil · Ergebnisbericht'),title:T('Lebensstil-Profil'),who:P.n,meta:T('Kunden-Nr.')+' '+P.nr+' · '+dch(r.d),body:sum+berHTML(P,r,L).replace(/<div class="lbox">[\s\S]*?<\/div>\n?/,'').replace(/<figure class="lwheel">[\s\S]*?<\/figure>/,''),css:LSCSS,fl:T('Lebensstil-Bericht {0}',P.n),fr:T('Erstellt mit Oxivo · keine medizinische Diagnose'),sig:1}),T('Lebensstil-Profil'));return}
    printDoc(`<div class="page" style="height:auto;min-height:297mm"><div class="hd"><div class="t"><div class="kick">${T('LEBENSSTIL · ERGEBNISBERICHT')}</div><h1>${LOGO}${T('Lebensstil-Profil')}</h1></div></div>${berHTML(P,L[L.length-1],L)}</div>`,T('Lebensstil-Bericht {0}',P.n))}
    else{const sel={};$$('[data-vs]',ov).forEach(c=>sel[c.dataset.vs]=c.checked);if(!Object.values(sel).some(Boolean)){toast(T('Mindestens ein Protokoll wählen'));return}printDoc(paperHTML(sel,P0()),T('Oxivo Protokolle'))}return}});
  {let sx=0,sy=0,ok_=false;ov.addEventListener('touchstart',e=>{const t=e.target;ok_=wizOn()&&e.touches.length===1&&!!t.closest('.lbody')&&!t.closest('input,textarea,select,canvas,.lchips,.lsc,.lyn,.oxwh,.lnav,button,[data-sig]');if(ok_){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
   ov.addEventListener('touchend',e=>{if(!ok_)return;ok_=false;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)<70||Math.abs(dx)<2*Math.abs(dy))return;const b=$(dx<0?'[data-wzn]':'[data-wzb]',ov);if(b&&!b.hidden&&!b.disabled)b.click()},{passive:true})}
  ov.addEventListener('input',e=>{if(e.target.closest('#ernov'))return;setByPath(e.target);lsProg();dSave()});ov.addEventListener('oxbd',e=>{setByPath(e.target);lsProg();dSave()});ov.addEventListener('keydown',e=>{if(e.key==='Enter'&&wizOn()&&e.target.matches&&e.target.matches('.lbody fieldset.lfs.on input[data-k]:not([type=hidden]):not([type=date])')){e.preventDefault();const f=e.target.closest('fieldset'),L=$$('input[data-k]:not([type=hidden]):not([type=date]),textarea[data-k]',f).filter(x=>x.getClientRects().length),i=L.indexOf(e.target);if(i>=0&&i<L.length-1){L[i+1].focus();try{L[i+1].select()}catch(x){}}else{const nn=$('[data-wzn]',ov);e.target.blur();if(nn&&!nn.hidden)nn.click()}return}if(e.key==='Enter'&&e.target.matches&&e.target.matches('[data-newn]')){e.preventDefault();const b=$('[data-newp]',ov);b&&b.click()}});
  ov.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-vs]'))vCount()});
  /*LSPAP: Vorlage gedrückt halten = Vorschau nur dieses Blattes*/{let tm=0;const stop=()=>{clearTimeout(tm);tm=0};ov.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('.lvt');if(!c)return;ST.vlp=0;stop();tm=setTimeout(()=>{tm=0;ST.vlp=1;const k=c.dataset.vt;try{window.oxHap&&oxHap('l')}catch(_){}printDoc(paperHTML({[k]:true},P0()),T(PROT[k].n))},550)});['pointerup','pointercancel','pointerleave','scroll'].forEach(x=>ov.addEventListener(x,stop,true));ov.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.lvt'))e.preventDefault()})}
  ov.addEventListener('change',async e=>{const t=e.target;if(t.closest('#ernov'))return;setByPath(t);
   if(t.matches('[data-pick]')){const id=t.value;if(!id){ST.pid='';render();return}const D=load();if(!D.c[id]){const k=kunden().find(x=>x.id===id);ensure(D,id,k?k.n:id);save(D)}ST.pid=id;render();return}
   if(t.matches('[data-file]')&&ST.ed){for(const file of [...t.files]){try{const v=await shrink(file),id='i'+uid();await imgPut(id,v);ST.ed.img=(ST.ed.img||[]).concat([id])}catch(er){toast(String(er))}}render()}});
  if(!window.__lsKey){window.__lsKey=1;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#lsov')&&!$('#lsov').hidden){if($('#lsimg'))$('#lsimg').remove();else close()}})}}
 ov.hidden=false;document.documentElement.classList.add('ernon');render()}
function close(){const ov=$('#lsov');if(ov)ov.hidden=true;document.documentElement.classList.remove('ernon')}
function ernMount(h){const P=P0(),go=()=>window.oxErn&&window.oxErn.mount&&window.oxErn.mount(h,ST.pid,P&&P.n);if(window.oxErn&&window.oxErn.mount){go();return}const s=document.createElement('script');s.src='ern.js?v=3';s.onload=go;document.head.appendChild(s)}
function loadErn(){const go=()=>{close();window.oxErn&&window.oxErn.open()};if(window.oxErn){go();return}const s=document.createElement('script');s.src='ern.js?v=3';s.onload=go;document.head.appendChild(s)}
/* ---------- Kundenprofil: Lebensstil-Karte (Haken window.oxLsProf am Ende von profOpen, nur Admin) ---------- */
function openFor(pid,n){const D=load();ensure(D,pid,n);save(D);ST={pid,tab:'kunde',ed:null};open()}
function prof(ov,name){if(!ov||!ov.isConnected||ov.dataset.name!==name)return;const box=$('.lvbox',ov);if(!box)return;const old=$('.prls',box);if(old)old.remove();
 const nk=String(name||'').trim().toLowerCase();if(!nk)return;const k=kunden().find(x=>x.n.trim().toLowerCase()===nk),pid=k?k.id:null;if(!pid)return;
 const P=load().c[pid],L=P?P.ls.slice().sort((a,b)=>b.d.localeCompare(a.d)):[],r=L[0],R=r?lsEval(r.A):null,cnt=P?['ep','sp','st'].reduce((s,x)=>s+(P[x]||[]).length,0):0;
 const el=document.createElement('div');el.className='prls';el.style.cssText='border:1px solid var(--line,#ddd);border-radius:14px;padding:12px 14px;margin:14px 0';
 el.innerHTML=`<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="flex:1;min-width:0">${T('Lebensstil')}</b><span style="font-size:11px;font-weight:700;letter-spacing:.04em;opacity:.6">${T('VORSCHAU · NUR ADMIN')}</span></div>`+
  (R?`<div style="margin:8px 0 0;display:flex;flex-wrap:wrap;gap:4px 12px;font-size:13px">${R.map(x=>`<span style="display:inline-flex;align-items:center;gap:5px"><i style="display:inline-block;width:11px;height:11px;border-radius:50%;border:1px solid rgba(0,0,0,.25);background:${({g:'#5fb85a',y:'#e9a943',r:'#e35d52'})[x.a]||'transparent'}"></i>${E(x.l)}</span>`).join('')}</div><p style="margin:6px 0 0;font-size:12.5px;opacity:.75">${T('Stand Lebensstil {0}',dch(r.d))}${cnt?' · '+T('Vertiefte Protokolle')+': '+cnt:''}</p>`
   :`<p style="margin:6px 0 0;font-size:13px;opacity:.75">${T('Für {0} gibt es noch keinen Lebensstil-Fragebogen.',E(k.n))}</p>`)+
  `<div style="margin-top:10px"><button type="button" class="main" data-lsprof style="min-height:40px">${R?T('Lebensstil öffnen'):T('Jetzt erfassen')}</button></div>`;
 el.querySelector('[data-lsprof]').addEventListener('click',()=>openFor(pid,k.n));
 const ft=$('.prfoot',box);if(ft)box.insertBefore(el,ft);else box.appendChild(el)}
window.oxLsProf=prof;
function lsSum(n){const D=load(),q=String(n||'').trim().toLowerCase();const P=Object.values(D.c).find(c=>String(c.n||'').trim().toLowerCase()===q);if(!P||!P.ls||!P.ls.length)return null;const r=P.ls.slice().sort((a,b)=>b.d.localeCompare(a.d))[0],R=lsEval(r.A);return {d:r.d,dch:dch(r.d),rows:R.map(x=>({l:x.l,a:x.a})),plan:(r.plan||[]).filter(Boolean),rt:r.rt||r.A.rt||'',rtch:dch(r.rt||r.A.rt||''),pid:Object.keys(D.c).find(k=>D.c[k]===P)}}
window.oxLs={openFor,open,close,lsEval,epEval,spEval,stEval,paperHTML,LS1,PYR,T,lsSum};setTimeout(()=>lssUpd(),0);
})();
