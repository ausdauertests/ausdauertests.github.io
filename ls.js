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
'Wie oft sind Sie müde?':['How often do you feel tired?','À quelle fréquence êtes-vous fatigué·e ?'],
'Wie oft sind Sie körperlich erschöpft?':['How often are you physically exhausted?','À quelle fréquence êtes-vous physiquement épuisé·e ?'],
'Wie oft sind Sie emotional erschöpft?':['How often are you emotionally exhausted?','À quelle fréquence êtes-vous émotionnellement épuisé·e ?'],
'Wie oft denken Sie: «Ich kann nicht mehr»?':['How often do you think: «I can’t take it anymore»?','À quelle fréquence pensez-vous : «Je n’en peux plus» ?'],
'Wie oft fühlen Sie sich ausgelaugt?':['How often do you feel worn out?','À quelle fréquence vous sentez-vous vidé·e ?'],
'Wie oft fühlen Sie sich schwach und anfällig für Krankheiten?':['How often do you feel weak and susceptible to illness?','À quelle fréquence vous sentez-vous faible et vulnérable aux maladies ?'],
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
 "Bereich":["Area", "Domaine"]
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
const save=o=>{try{localStorage.setItem(K,JSON.stringify(o));return true}catch(e){toast(T('Speichern nicht möglich (Speicher voll?)'));return false}};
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
 return L.filter(c=>c&&c.n).map(c=>{let age=num(c.age);if(ok(age)&&c.ad){age=Math.round(age+Math.max(0,Math.floor((Date.now()-new Date(c.ad).getTime())/31557600000)))}if(c.bd&&window.oxAgeAt){const b=num(window.oxAgeAt(c.bd));if(ok(b))age=b}return {id:'k:'+(c.id||c.n.toLowerCase()),n:c.n,sex:c.sex,age:ok(age)?age:'',cm:c.cm,kg:c.kg}})}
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
 {s:'1 · Gesundheit und Medizinisches',d:'Damit Tests und Training für dich sicher sind.'},
 {k:'sex',t:'sel',l:'Geschlecht',o:[['w','Frau'],['m','Mann'],['d','divers']]},N('jg','Jahrgang',4,{min:1920,max:2015}),
 Y('herz','Hat Ihnen ein Arzt Bluthochdruck oder eine Herzkrankheit festgestellt?'),Y('diab','Diabetes, Lungen- oder Gelenkerkrankung?'),Y('brust','Brustschmerz, Schwindel oder Ohnmacht bei Belastung?'),
 Y('preg','Schwanger, kürzlich operiert oder verletzt?'),Y('arzt','Ärztliche Einschränkung für Sport?'),Y('med','Regelmässig Medikamente?'),TX('medt','Welche Medikamente (Name, Dosis)'),TX('sup','Supplemente (z. B. Protein, Vitamin D, Magnesium)'),
 N('bps','Blutdruck oben (mmHg)',3,{min:70,max:250,pair:'bpd'}),N('bpd','Blutdruck unten (mmHg)',3,{min:40,max:150,half:1}),N('rhr','Ruhepuls (/min)',3,{min:30,max:120}),N('cm','Grösse (cm)',3,{min:100,max:230}),N('kg','Gewicht (kg)',4,{min:30,max:250,sep:{3:','}}),N('waist','Taille (cm)',3,{min:40,max:200}),
 {s:'2 · Bewegung',d:'Zeigt, wie nahe du an den Bewegungsempfehlungen bist.'},{k:'steps',t:'sel',l:'Schritte pro Tag (ungefähr)',o:[['1','unter 5000'],['2','5000–8000'],['3','8000–12000'],['4','über 12000']]},N('mod','Moderat (min/Woche)',3,{min:0,max:3000}),N('int','Intensiv (min/Woche)',3,{min:0,max:2000}),N('kraft','Krafttraining (×/Woche)',1,{min:0,max:14}),N('sit','Sitzen (h/Tag)',2,{min:0,max:20}),
 {s:'3 · Ernährung (Portionen pro Tag)',d:'Grob schätzen reicht – genauer wird es im Ernährungsprotokoll.'},...PYR.map(g=>N('p_'+g.k,g.s,g.dg,{sep:g.sep,min:0,max:g.k==='dr'?8:20})),
 {s:'Essgewohnheiten',pg:2,d:'Wie und wo du isst – hilft, Empfehlungen alltagstauglich zu machen.'},{k:'form',t:'sel',l:'Ernährungsform',o:[['gem','gemischt'],['veg','vegetarisch'],['vgn','vegan'],['and','andere']]},TX('all','Allergien / Unverträglichkeiten'),{k:'meals',t:'sel',l:'Mahlzeiten pro Tag',o:[['1','1'],['2','2'],['3','3'],['4','4 oder mehr']]},Y('regz','Isst du ungefähr zu regelmässigen Zeiten?'),{k:'emo',t:'sel',l:'Essen bei Stress oder Emotionen',o:[['n','nein'],['j','ja'],['b','möchte ich besprechen']]},{k:'koch',t:'sel',l:'Kochst du selbst?',o:[['j','ja'],['t','teilweise'],['n','nein']]},{k:'ausw',t:'sel',l:'Auswärts essen',o:[['s','selten'],['1','1–2× pro Woche'],['3','3–5× pro Woche'],['t','täglich']]},{k:'verd',t:'sel',l:'Verdauung',o:[['r','regelmässig'],['u','unregelmässig'],['b','Beschwerden']]},
 {s:'4 · Schlaf',pg:2,d:'Schlaf ist die Basis für Erholung und Trainingsfortschritt.'},N('sh','Schlaf pro Nacht (h)',2,{min:2,max:14,sep:{1:','}}),S10('sq','Schlafqualität (0 = sehr schlecht, 10 = sehr gut)'),S10('se','Erholt beim Aufwachen'),
 {s:'5 · Stress und Erholung',d:'Hohe Belastung bremst die Erholung.'},S10('stv','Stress im Alltag (0 = keiner, 10 = sehr hoch)'),S10('erh','Erholung (0 = keine, 10 = sehr gut)'),
 {s:'6 · Wohlbefinden',d:'Wie es dir im Moment geht.'},S10('mood','Stimmung'),S10('nrg','Energie im Alltag'),
 {s:'7 · Genussmittel',d:'Ehrliche Angaben helfen, passende Schritte zu finden.'},Y('smoke','Rauchen'),N('cig','Zigaretten pro Tag',2,{min:0,max:80}),N('alkd','Alkohol (Tage/Woche)',1,{min:0,max:7}),N('alkg','Gläser pro Trinktag',2,{min:0,max:30}),N('caf','Kaffee/Energy pro Tag',2,{min:0,max:20}),
 {s:'8 · Ziele',pg:3,d:'Konkret und messbar, jeweils mit Datum.'},{k:'z1',t:'goal',l:'Kurzfristig (bis 4 Wochen)'},{k:'z2',t:'goal',l:'Mittelfristig (bis zum Retest, 8–12 Wochen)'},{k:'z3',t:'goal',l:'Langfristig (6–12 Monate)'},TX('motw','Was motiviert dich dabei?'),{k:'bereit',t:'sel',l:'Bereitschaft zur Veränderung',o:[['4','sehr hoch'],['3','hoch'],['2','mittel'],['1','gering']]},
 {s:'9 · Alltag und Begleitung',d:'Was im Alltag hilft oder bremst – und wie wir zusammenarbeiten.'},S10('mot','Motivation'),N('zeit','Zeit für Bewegung (h/Woche)',2,{min:0,max:40}),TX('job','Beruf / Alltag, Arbeitszeiten (Schicht?)'),TX('hue','Grösste Hürde'),TX('erw','Was erwartest du von der Begleitung?'),{k:'chk',t:'sel',l:'Check-in gewünscht',o:[['w','wöchentlich'],['2','alle 2 Wochen'],['m','monatlich']]},
 {k:'cons',t:'cons',l:'Einverstanden, dass diese Gesundheitsangaben im Kundenprofil gespeichert werden (Unterschrift auf dem Papier bzw. mündlich bestätigt).'}];
const MEALS=['Frühstück','Znüni','Mittagessen','Zvieri','Abendessen','Später / Snacks','Getränke über den Tag'];
const A1=['Arbeit / Ausbildung','Zeitdruck','Familie, Beziehung','Finanzen','Gesundheit','Training / Wettkampf'];
const A2=['Ich will alles perfekt machen.','Ich kann schlecht Nein sagen.','Ich mache alles lieber selbst.','Ich mache mir viele Sorgen, was schiefgehen könnte.','Ich traue mir zu wenig zu.'];
const A3=['Körper (Verspannung, Herzklopfen, Schlaf)','Gedanken (Grübeln, Konzentration)','Gefühle (gereizt, niedergeschlagen)','Verhalten (mehr essen, weniger Bewegung, Rückzug)'];
const CBI=['Wie oft sind Sie müde?','Wie oft sind Sie körperlich erschöpft?','Wie oft sind Sie emotional erschöpft?','Wie oft denken Sie: «Ich kann nicht mehr»?','Wie oft fühlen Sie sich ausgelaugt?','Wie oft fühlen Sie sich schwach und anfällig für Krankheiten?'];
const CBIO=[['immer',100],['oft',75],['manchmal',50],['selten',25],['nie',0]];
const PROT={ls:{c:'LS1',n:'Lebensstil-Fragebogen',p:3},ep:{c:'EP1',n:'Ernährungsprotokoll',p:3},sp:{c:'SP1',n:'Schlafprotokoll',p:1},st:{c:'ST1',n:'Stressprotokoll',p:2}};

/* ---------- Auswertung ---------- */
const AMP=['g','y','r'],AMPT={g:'im Richtwert',y:'Verbesserung möglich',r:'Schwerpunkt'};
const worse=(a,b)=>AMP[Math.max(AMP.indexOf(a),AMP.indexOf(b))];
function pyrOk(g,v){if(!ok(v))return null;if(g.min!=null&&v<g.min)return false;if(g.max!=null&&v>g.max)return false;return true}
function lsEval(A){const R=[],n=k=>num(A[k]),yes=k=>A[k]==='j';
 const age=ok(n('jg'))?new Date().getFullYear()-n('jg'):NaN;
 // Gesundheit
 {const bs=n('bps'),bd=n('bpd'),rf=[];let a=null;
  if(['herz','diab','brust','preg','arzt','med'].some(k=>A[k])||ok(bs))a='g';
  if(yes('diab'))rf.push(T('Diabetes/Lunge/Gelenk')),a=worse(a,'y');if(yes('preg'))rf.push(T('schwanger/OP/Verletzung')),a=worse(a,'y');if(yes('med'))rf.push(T('Medikamente')+(A.medt?': '+A.medt:'')),a=worse(a,'y');
  if(ok(bs)&&ok(bd)){if(bs>=140||bd>=90)a=worse(a,'r');else if(bs>=120||bd>=70)a=worse(a,'y')}
  if(yes('herz'))rf.push(T('Bluthochdruck/Herz')),a=worse(a,'r');if(yes('brust'))rf.push(T('Beschwerden bei Belastung')),a=worse(a,'r');if(yes('arzt'))rf.push(T('ärztliche Einschränkung')),a=worse(a,'r');
  R.push({k:'ges',l:T('Gesundheit'),a,v:[ok(bs)?T('Blutdruck {0}/{1} mmHg',f(bs),f(bd)):'',ok(n('rhr'))?T('Ruhepuls {0}',f(n('rhr'))):'',rf.join(', ')].filter(Boolean).join(' · ')||'–',
   rw:T('Blutdruck unter 120/70 normal, 120–139/70–89 erhöht, ab 140/90 Bluthochdruck (ESC 2024, Einzelmessung)'),
   n:a==='r'?T('Vor intensivem Training oder Belastungstest ärztlich abklären.'):a==='y'?T('Beim Training berücksichtigen, Blutdruck bei der nächsten Messung wiederholen.'):'–'})}
 // Körper
 {const cm=n('cm'),kg=n('kg'),w=n('waist'),bmi=kg/((cm/100)**2);let a=null,v=[];
  if(ok(bmi)){v.push('BMI '+f(bmi,1));a=bmi<18.5||bmi>=30?'r':bmi>=25?'y':'g'}
  if(ok(w)&&(A.sex==='m'||A.sex==='w')){v.push(T('Taille {0} cm',f(w)));const [y1,r1]=A.sex==='m'?[94,102]:[80,88];a=worse(a||'g',w>=r1?'r':w>=y1?'y':'g')}
  R.push({k:'kor',l:T('Körper'),a,v:v.join(' · ')||'–',rw:T('BMI 18,5–24,9 (WHO 2000); Taille Männer unter 94, Frauen unter 80 cm (WHO 2008)')+(ok(age)&&age>65?T(' – über 65 J. nur grob'):''),n:a==='r'||a==='y'?T('Ernährungsprotokoll und Ernährungsrechner; Verlauf mit Taille statt nur Gewicht.'):T('halten')})}
 // Bewegung
 {const m=n('mod'),i=n('int'),kr=n('kraft');let a=null,v=[],eq=NaN;
  if(ok(m)||ok(i)){eq=(ok(m)?m:0)+2*(ok(i)?i:0);v.push(T('{0} min/Woche (moderat + 2 × intensiv)',f(eq)));a=eq>=150?'g':eq>=75?'y':'r'}
  if(ok(kr)){v.push(T('Kraft {0}×/Woche',f(kr)));if(kr<2)a=worse(a||'g','y')}
  if(ok(n('sit')))v.push(T('Sitzen {0} h/Tag',f(n('sit'))));
  R.push({k:'bew',l:T('Bewegung'),a,v:v.join(' · ')||'–',rw:T('150–300 min moderat oder 75–150 min intensiv pro Woche, Kraft an 2 Tagen (WHO 2020); Grenze 75 min für «Schwerpunkt»: Praxisregel'),
   n:a==='r'?T('Klein starten: 3× 20–30 min zügig gehen; Ausdauertest als Ausgangswert (z. B. UKK-Walkingtest).'):a==='y'?(ok(eq)&&eq<150?T('Bewegungszeit schrittweise auf 150 min steigern'):T('Krafttraining an 2 Tagen pro Woche'))+(ok(n('sit'))&&n('sit')>=8?T('; langes Sitzen unterbrechen'):''):T('halten')})}
 // Ernährung
 {const r=PYR.map(g=>({g,v:num(A['p_'+g.k]),o:pyrOk(g,num(A['p_'+g.k]))})).filter(x=>x.o!==null),hit=r.filter(x=>x.o).length;let a=null;
  if(r.length>=5)a=hit>=6?'g':hit>=4?'y':'r';
  const miss=r.filter(x=>!x.o).map(x=>T(x.g.s));
  R.push({k:'ern',l:T('Ernährung'),a,v:r.length?T('{0} von {1} Gruppen im Richtwert',hit,r.length)+(miss.length?T(' · offen: ')+miss.slice(0,3).join(', '):''):'–',rw:T('Lebensmittelpyramide BLV/SGE; Einteilung 6–7 / 4–5 / 0–3 Gruppen: Praxisregel'),
   n:a==='r'||a==='y'?T('Ernährungsprotokoll 3 Tage; danach höchstens 3 Schritte.'):T('halten')})}
 // Schlaf
 {const h=n('sh'),q=n('sq');let a=null;if(ok(h))a=h>=7?'g':h>=6?'y':'r';if(ok(q)&&q<=4)a=worse(a||'g','y');
  R.push({k:'sch',l:T('Schlaf'),a,v:[ok(h)?T('{0} h pro Nacht',f(h,1)):'',ok(q)?T('Qualität {0}/10',f(q)):''].filter(Boolean).join(' · ')||'–',rw:T('7 h und mehr (Watson et al. 2015); unter 6 h und Qualität bis 4: Praxisregel'),n:a==='r'||a==='y'?T('Schlafprotokoll 7–14 Tage.'):T('halten')})}
 // Stress
 {const s=n('stv'),e=n('erh');let a=null;if(ok(s))a=s>=7?'r':s>=5?'y':'g';if(ok(e)&&e<=3)a=worse(a||'g','y');
  R.push({k:'str',l:T('Stress'),a,v:[ok(s)?T('Stress {0}/10',f(s)):'',ok(e)?T('Erholung {0}/10',f(e)):''].filter(Boolean).join(' · ')||'–',rw:T('Praxisregel: bis 4 / 5–6 / ab 7; Erholung bis 3 mindestens gelb'),n:a==='r'||a==='y'?T('Stressprotokoll (Stress-Ampel und Burnout-Test).'):T('halten')})}
 // Wohlbefinden
 {const m=n('mood'),g=n('nrg'),v=[m,g].filter(ok),x=v.length?v.reduce((s,y)=>s+y,0)/v.length:NaN;let a=null;if(ok(x))a=x>=6?'g':x>=4?'y':'r';
  R.push({k:'wob',l:T('Wohlbefinden'),a,v:[ok(m)?T('Stimmung {0}/10',f(m)):'',ok(g)?T('Energie {0}/10',f(g)):''].filter(Boolean).join(' · ')||'–',rw:T('Praxisregel: Mittel ab 6 / 4–5,9 / unter 4'),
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
 if(bad('str')||bad('wob'))out.push([T('Stressprotokoll'),T('Stress-Ampel und Burnout-Test (CBI)')+((num(A.int)>=75||num(A.kraft)>=3)?T(', dazu Teil C (Ruhepuls/HRV)'):'')]);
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
const CSS=`#lsov{position:fixed;inset:0;z-index:9050;background:var(--bg,#fff);color:var(--ink,#141414);overflow:auto;font:15px/1.45 inherit}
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
#lsov .lb{min-height:46px;padding:0 18px;border-radius:12px;border:0;background:var(--ink,#141414);color:var(--bg,#fff);font-weight:700;cursor:pointer}#lsov .lb.s{background:none;color:inherit;border:1px solid var(--line,#ccc)}#lsov .lb.sm{min-height:40px;padding:0 12px;font-size:13px}
#lsov .lrow{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0}
#lsov .lbox{border-radius:14px;padding:12px 14px;margin:0 0 12px;border:1px solid var(--line,#ddd)}
#lsov .lplan{display:grid;gap:8px;margin:6px 0 10px}
.lcil{margin:4px 0 12px;padding-left:18px;font-size:14px;line-height:1.6}
.lyn{display:inline-flex;gap:4px;flex-wrap:wrap}.lyn button{border:1px solid var(--bd,#ccc);background:transparent;border-radius:999px;padding:4px 10px;font:inherit;font-size:13px;color:inherit;cursor:pointer}.lyn button[aria-pressed="true"]{background:var(--ac,#2f855a);color:#fff;border-color:transparent}#lsov .lplan label{display:flex;flex-direction:row;align-items:center;gap:8px;text-align:left}#lsov .lplan input{flex:1}#lsov .lwhy{margin:-2px 0 8px;font-style:italic}#lsov .lintro{margin:0 0 10px}#lsov .lbody .lcmp{border:1px solid var(--line,#ddd);padding:10px 12px}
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
#lsov fieldset.lfs{border:0;background:var(--card,#f4f4f2);border-radius:18px;padding:4px 16px 14px;margin:0 0 14px;position:relative}
#lsov fieldset.lfs>legend{float:left;width:100%;display:flex;align-items:center;gap:10px;padding:14px 0 10px;margin:0 0 4px;border-bottom:1px solid var(--line,#e3e3e3);font-size:16px}
#lsov fieldset.lfs>legend+*{clear:both}
#lsov .lsn{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--ink,#141414);color:var(--bg,#fff);font-size:13px;font-weight:800}
#lsov .lst{flex:1;min-width:0}
#lsov .lsp{flex:none;font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--bg,#fff);color:var(--sub,#666);font-variant-numeric:tabular-nums}
#lsov .lsp:empty{display:none}
#lsov .lsp.full{background:#2f855a;color:#fff}
#lsov .lsp.full::before{content:'✓ '}
#lsov fieldset.lfs .lq{display:block;padding:12px 0;border-bottom:1px solid var(--line,#e3e3e3)}
#lsov fieldset.lfs .lq:last-child{border-bottom:0}
#lsov fieldset.lfs .lq>span:first-child{display:block;font-weight:600;font-size:15px;margin:0 0 8px;padding-left:24px;position:relative}
#lsov fieldset.lfs .lq>span:first-child::before{content:'';position:absolute;left:0;top:3px;width:14px;height:14px;border-radius:50%;border:1.5px solid var(--line,#ccc);box-sizing:border-box}
#lsov fieldset.lfs .lq.done>span:first-child::before{border:0;background:#2f855a url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3.5 7.2l2.3 2.3 4.7-4.9' fill='none' stroke='%23fff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/14px no-repeat}
#lsov fieldset.lfs .lyn{display:flex;gap:0;flex-wrap:nowrap;background:var(--bg,#fff);border:1px solid var(--line,#ddd);border-radius:12px;padding:3px;max-width:420px}
#lsov fieldset.lfs .lyn button{flex:1 1 0;min-width:0;min-height:42px;border:0;border-radius:9px;background:none;font-weight:600;font-size:14.5px;transition:background .15s,color .15s}
#lsov fieldset.lfs .lyn button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff)}
#lsov fieldset.lfs .lsc{max-width:520px;gap:4px}
#lsov fieldset.lfs .lsc button{min-height:40px;border-radius:10px;background:var(--bg,#fff);font-weight:600;border-color:var(--line,#ddd)}
#lsov fieldset.lfs .lsc button[aria-pressed=true]{background:var(--ink,#141414);color:var(--bg,#fff);border-color:var(--ink,#141414);transform:scale(1.06)}
#lsov fieldset.lfs .lg{padding:12px 0 4px;gap:12px}
#lsov fieldset.lfs label{font-size:13px;font-weight:600;color:var(--sub,#555)}
#lsov fieldset.lfs input{background:var(--bg,#fff);border-color:var(--line,#ddd);min-height:46px;font-size:16px;font-weight:600;color:var(--ink,#141414)}
#lsov fieldset.lfs input.done:not(.bad){border-color:#2f855a}
#lsov input:focus,#lsov select:focus,#lsov textarea:focus{outline:none;border-color:var(--ink,#141414);box-shadow:0 0 0 3px color-mix(in srgb,var(--ink,#141414) 14%,transparent)}
#lsov .lprog{position:sticky;top:64px;z-index:2;display:flex;align-items:center;gap:12px;background:var(--bg,#fff);padding:8px 0 10px;margin:0 0 6px}
#lsov .lprog i{flex:1;height:8px;border-radius:99px;background:var(--card,#eee);overflow:hidden}
#lsov .lprog b{display:block;height:100%;border-radius:99px;background:var(--ink,#141414);transition:width .3s}
#lsov .lprog.full b{background:#2f855a}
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
#lsov .lnav button.part em{background:color-mix(in srgb,#d69e2e 30%,var(--card,#eee))}
#lsov .lnav button.full em{background:#2f855a;color:#fff}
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
.lamr.g{border-left-color:#2f9e5a}.lamr.y{border-left-color:#e8b21f}.lamr.r{border-left-color:#d64545}.lamr .amp{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;vertical-align:0}.lamr .amp.g{background:#2f9e5a}.lamr .amp.y{background:#e8b21f}.lamr .amp.r{background:#d64545}
.lres{display:flex;align-items:center;gap:10px;justify-content:space-between;font-size:14px}
.lprev{display:block;margin-top:3px;font-size:12px;font-weight:500;color:var(--muted,#8a8984)}.lq>span .lprev{margin-top:2px}
.lbadm{display:block;margin-top:4px;font-size:13px;font-weight:600;color:#c0392b}.lbadm[hidden]{display:none}
.lkmb{display:flex;align-items:center;gap:10px;margin:10px 0 4px}.lkmb small{font-size:12.5px;color:var(--muted,#74736f);line-height:1.35}.lkmb .lb{flex:none}
#lsov.lkm .ltabs,#lsov.lkm .lhead,#lsov.lkm .lbody>fieldset:not(.lfs),#lsov.lkm .lamp,#lsov.lkm .lres,#lsov.lkm .lprev{display:none!important}
#lsov.lkm{font-size:18px}#lsov.lkm fieldset.lfs .lq>span,#lsov.lkm fieldset.lfs label{font-size:18px;line-height:1.4}#lsov.lkm fieldset.lfs legend .lst{font-size:22px}
#lsov.lkm fieldset.lfs .lyn button{min-height:56px;font-size:18px}#lsov.lkm fieldset.lfs .lsc button{min-height:52px;font-size:18px}#lsov.lkm fieldset.lfs input{font-size:20px;min-height:52px}
#lsov.lkm .lkmb{justify-content:flex-end}#lsov.lkm .lkmb small{display:none}
.lfin{padding:6px 0 20px}.lfinh{display:flex;align-items:center;gap:12px;margin:6px 0 10px}.lfinh b{display:block;font-size:20px}.lfinh small{color:var(--muted,#74736f)}.lfok{width:44px;height:44px;border-radius:50%;background:#2f9e5a;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;flex:none}
.lsum2{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0 0 12px;font-size:15px}.lsum2 b{font-size:18px;margin-right:3px}.lsum2 .amp,.lfgrid .amp{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:5px}.amp.g{background:#2f9e5a}.amp.y{background:#e8b21f}.amp.r{background:#d64545}.amp.n{background:#cfcfcf}
.lfgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px}.lfgrid .lamr small{font-size:13px}.lfgrid .lamr .lnx{color:inherit;margin-top:4px}
.lfnext{display:grid;gap:8px}.lfn{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#e2e0db)}.lfn b{display:block}.lfn small{color:var(--muted,#74736f);font-size:13px}.lfn .lb{min-height:44px;flex:none}
.lfact{margin-top:16px}.lfact .lb{min-height:48px}.lfact .lb:first-child{flex:1 1 200px}`;

let ST={pid:'',tab:'kunde',ed:null};
function D0(){return load()}
function P0(){const D=load();return ST.pid?D.c[ST.pid]:null}

function ynH(k,v,opts){opts=opts||[['j','Ja'],['n','Nein']];return `<span class="lyn" data-yn="${k}">${opts.map(([x,l])=>`<button type="button" data-v="${x}" aria-pressed="${String(v)===String(x)}">${E(T(l))}</button>`).join('')}</span>`}
function scH(k,v){return `<span class="lsc" data-yn="${k}">${Array.from({length:11},(_,i)=>`<button type="button" data-v="${i}" aria-pressed="${String(v)===String(i)}">${i}</button>`).join('')}</span>`}
function bad(it,v){const x=num(v);return v!==''&&v!=null&&ok(x)&&((it.min!=null&&x<it.min)||(it.max!=null&&x>it.max))}
function prevH(it){const P=ST.prevA;if(!P||ST.kind!=='ls')return '';const v=P[it.k];if(v==null||v==='')return '';let t=String(v);if(it.t==='yn'||it.t==='sel'){const o=it.o||[['j','Ja'],['n','Nein']],m=o.find(x=>String(x[0])===String(v));t=m?T(m[1]):t}return `<small class="lprev">${T('letztes Mal: {0}',E(t))}</small>`}
function fieldH(it,A){const v=A[it.k];
 if(it.t==='yn')return `<div class="lq" data-lq><span>${E(T(it.l))}${prevH(it)}</span>${ynH(it.k,v)}</div>`;
 if(it.t==='sc'){const tl=T(it.l),m=/^(.*?)\s*\(0\s*=\s*([^,]+),\s*10\s*=\s*([^)]+)\)$/.exec(tl);return `<div class="lq lqs" data-lq><span>${E(m?m[1]:tl)}${prevH(it)}</span>${scH(it.k,v)}${m?`<div class="lscl"><small>0 · ${E(m[2])}</small><small>10 · ${E(m[3])}</small></div>`:''}</div>`}
 if(it.t==='sel')return `<div class="lq" data-lq><span>${E(T(it.l))}${prevH(it)}</span>${ynH(it.k,v,it.o)}</div>`;
 if(it.t==='txt')return `<label style="margin:8px 0">${E(T(it.l))}<input data-k="${it.k}" value="${E(v||'')}"></label>`;
 if(it.t==='goal')return `<div class="lg" style="grid-template-columns:3fr 1fr;margin:6px 0"><label>${E(T(it.l))}<input data-k="${it.k}" value="${E(A[it.k]||'')}"></label><label>${T('bis')}<input type="date" data-k="${it.k}d" value="${E(A[it.k+'d']||'')}"></label></div>`;
 if(it.t==='cons')return `<div class="lq"><span>${E(T(it.l))}</span>${ynH('cons',v,[['j','Ja']])}</div>`;
 const tl=T(it.l),um=/^(.*?)\s*\(([^()=]{1,16})\)$/.exec(tl);return `<label>${E(um?um[1]:tl)}<span class="lun"><input data-k="${it.k}" type="text" inputmode="decimal" value="${E(v??'')}" class="${bad(it,v)?'bad':''}" ${it.min!=null?`data-min="${it.min}" data-max="${it.max}"`:''}>${um?`<i>${E(um[2])}</i>`:''}</span>${prevH(it)}${it.min!=null&&bad(it,v)?`<small class="lbadm">${T('Bitte prüfen – möglich sind {0} bis {1}.',f(it.min),f(it.max))}</small>`:''}</label>`}
function lsProg(){const ov=$('#lsov');if(!ov||ST.tab!=='ed')return;const fs=$$('.lbody fieldset.lfs',ov);if(!fs.length)return;let N=0,D=0;
 fs.forEach(f=>{let n=0,d=0;$$('[data-lq]',f).forEach(q=>{n++;const on=!!q.querySelector('[aria-pressed=true]');q.classList.toggle('done',on);if(on)d++});
  $$('input[data-k]',f).forEach(i=>{if(i.type==='date'||i.closest('[data-lq]'))return;n++;const on=String(i.value).trim()!=='';i.classList.toggle('done',on);if(on)d++});
  const c=f.querySelector('[data-lsp]');if(c){c.textContent=n?d+'/'+n:'';c.classList.toggle('full',n>0&&d===n)}N+=n;D+=d});
 let b=$('.lprog',ov);if(!b){b=document.createElement('div');b.className='lprog';b.innerHTML='<div class="lpr"><i><b></b></i><span></span></div><nav class="lnav" aria-label="'+E(T('Abschnitte'))+'">'+fs.map((f,i)=>{const n=f.querySelector('.lsn'),t=f.querySelector('.lst');f.id=f.id||'lfs'+i;return '<button type="button" data-lgo="'+f.id+'">'+(n?'<em>'+n.textContent+'</em>':'')+'<span>'+E(t?t.textContent:'')+'</span></button>'}).join('')+'</nav>';fs[0].parentNode.insertBefore(b,fs[0])}
 fs.forEach((f,i)=>{const c=f.querySelector('[data-lsp]'),g=b.querySelector('[data-lgo="'+f.id+'"]');if(g&&c){g.classList.toggle('full',c.classList.contains('full'));g.classList.toggle('part',!!c.textContent&&!c.classList.contains('full')&&!/^0\//.test(c.textContent))}});
 if(!ov._lnav){ov._lnav=1;ov.addEventListener('scroll',()=>{const pr=$('.lprog',ov);if(!pr||ST.tab!=='ed'||wizOn())return;const top=pr.getBoundingClientRect().bottom+10;let cur=null;$$('.lbody fieldset.lfs',ov).forEach(f=>{if(f.getBoundingClientRect().top<=top+40)cur=f});$$('.lnav button',pr).forEach(g=>{const on=!!cur&&g.dataset.lgo===cur.id;if(on&&!g.classList.contains('cur')){g.classList.add('cur');try{g.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}else if(!on)g.classList.remove('cur')})},{passive:true})}
 $('b',b).style.width=(N?Math.round(D/N*100):0)+'%';$('span',b).textContent=T('{0} von {1} beantwortet',D,N);b.classList.toggle('full',N>0&&D===N);
 if(wizOn()){const st=Math.max(0,Math.min(fs.length-1,ST.step||0)),R=lsEval(ST.ed.A);ST.step=st;
  fs.forEach((f,i)=>{f.classList.toggle('on',i===st);let a=f.querySelector('[data-lamp]');if(!a&&(SECR[i]||[]).length){a=document.createElement('div');a.className='lamp';a.dataset.lamp='';f.appendChild(a)}
   if(a){const rows=(SECR[i]||[]).map(k=>R.find(x=>x.k===k)).filter(x=>x&&x.a);a.innerHTML=rows.length?rows.map(x=>`<div class="lamr ${x.a}"><span class="amp ${x.a}"></span><b>${E(x.l)}: ${E(T(AMPT[x.a]))}</b>${x.n&&x.n!=='–'?`<small>${E(x.n)}</small>`:''}</div>`).join(''):'';a.hidden=!rows.length}});
  $$('.lnav button',b).forEach(g=>g.classList.toggle('cur',g.dataset.lgo===fs[st].id));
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
 let o=`<fieldset><legend>${T('Person')}</legend><div class="lg"><label>${T('Aus der Kundenkartei')}<select data-pick><option value="">${T('– wählen –')}</option>${K.map(k=>`<option value="${E(k.id)}"${k.id===ST.pid?' selected':''}>${E(k.n)}</option>`).join('')}${Object.entries(D.c).filter(([id])=>id.startsWith('f:')).map(([id,p])=>`<option value="${E(id)}"${id===ST.pid?' selected':''}>${E(T('{0} (nur Lebensstil)',p.n))}</option>`).join('')}</select></label><label>${T('Oder neu (Name)')}<input data-newn placeholder="${T('z. B. M. Muster')}"></label></div><div class="lrow"><button type="button" class="lb s sm" data-newp>${T('Neu anlegen')}</button></div></fieldset>`;
 if(!P)return o+`<p class="lsub">${T('Person wählen. Die Kunden-Nr. kommt auf die Papier-Protokolle, damit ein hochgeladenes Blatt der richtigen Person zugeordnet wird.')}</p>`+vVorl(true);
 const last=k=>P[k].slice().sort((a,b)=>b.d.localeCompare(a.d))[0],lsl=last('ls'),R=lsl?lsEval(lsl.A):null;
 o+=`<div class="lbox"><b style="font-size:17px">${E(P.n)}</b> · ${T('Kunden-Nr.')} <span class="knr">${P.nr}</span>${R?`<div style="margin-top:8px">${R.map(x=>`<span style="display:inline-flex;align-items:center;margin:2px 10px 2px 0;font-size:13px"><i class="amp ${x.a||'n'}"></i>${E(x.l)}</span>`).join('')}</div><p class="lsub" style="margin:6px 0 0">${T('Stand Lebensstil {0}',dch(lsl.d))}</p>`:''}</div>`;
 o+=`<div class="lcards">${Object.entries(PROT).map(([k,p])=>{const l=last(k);return `<div class="lcard"><b>${E(T(p.n))}</b><span class="lsub">${l?T('Zuletzt {0} · {1}×',dch(l.d),P[k].length):T('noch nicht erfasst')}</span><div class="lrow" style="margin:4px 0 0"><button type="button" class="lb sm" data-new="${k}" data-src="app">${T('In der App')}</button><button type="button" class="lb s sm" data-new="${k}" data-src="pap">${T('Papier abtippen')}</button></div></div>`}).join('')}</div>`;
 const all=[];Object.keys(PROT).forEach(k=>P[k].forEach(r=>all.push([k,r])));all.sort((a,b)=>b[1].d.localeCompare(a[1].d));
 o+=`<h3>${T('Alle Einträge')}</h3>${all.length?`<div class="tw"><table><thead><tr><th>${T('Datum')}</th><th>${T('Protokoll')}</th><th>${T('Quelle')}</th><th></th></tr></thead><tbody>${all.map(([k,r])=>`<tr><td>${dch(r.d)}</td><td>${E(T(PROT[k].n))}</td><td>${r.src==='pap'?T('Papier')+((r.img||[]).length?T(' · {0} Foto',r.img.length):''):T('App')}</td><td style="white-space:nowrap"><button type="button" class="lb s sm" data-open="${k}:${r.id}">${T('Ansehen')}</button></td></tr>`).join('')}</tbody></table></div>`:`<p class="lsub">${T('Noch keine Einträge.')}</p>`}`;
 o+=ciListH(P);
 o+=`<div class="lrow"><button type="button" class="lb s" data-lci>${T('Kurzer Check-in')}</button><button type="button" class="lb s" data-lkb>${T('Kundenblatt (1 Seite)')}</button><button type="button" class="lb s" data-go="ber">${T('Lebensstil-Bericht')}</button><button type="button" class="lb s" data-go="vorl">${T('Papier-Vorlagen drucken')}</button><button type="button" class="lb s" data-ernrech>${T('Ernährungsrechner')}</button></div>`;
 return o}

function wzTop(ov){const f=$('.lbody fieldset.lfs.on',ov);if(!f){ov.scrollTop=0;return}ov.scrollTop+=f.getBoundingClientRect().top-ov.getBoundingClientRect().top-140}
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
function ciOpen(){const P=P0(),ov=$('#lsov');if(!P||!ov)return;const r=ciLast(P),pl=(r&&r.plan||[]).filter(Boolean);const sc=(k,l)=>`<div class="lq"><span>${E(T(l))}</span><input type="number" inputmode="numeric" min="0" max="10" data-cis="${k}" placeholder="0–10"></div>`;
 const b=$('.lbody',ov);b.innerHTML=`<h3>${T('Kurzer Check-in')}</h3><p class="lsub">${T('2 Minuten: Wie läuft es mit den vereinbarten Schritten?')}</p>${pl.length?pl.map((x,i)=>`<div class="lq" data-cik="${i}"><span>${E(x)}</span><span class="lyn">${[['j','umgesetzt'],['t','teilweise'],['n','nicht']].map(([v,l])=>`<button type="button" data-civ="${v}" aria-pressed="false">${E(T(l))}</button>`).join('')}</span></div>`).join(''):`<p class="lsub">${T('Noch keine Schritte vereinbart – zuerst den Lebensstil-Fragebogen auswerten.')}</p>`}${sc('sh','Schlaf (Stunden pro Nacht)')}${sc('stv','Stress im Alltag (0 = keiner, 10 = sehr hoch)')}${sc('nrg','Energie im Alltag (0–10)')}${sc('mood','Stimmung (0–10)')}<label class="lsub">${T('Notiz')}<textarea data-cin rows="2"></textarea></label><div class="lrow"><button type="button" class="lb s" data-lcisave>${T('Check-in speichern')}</button><button type="button" class="lb" data-go="kunde">${T('Abbrechen')}</button></div>`;ov.scrollTop=0}
function ciSave(){const D=load(),P=D.c[ST.pid],ov=$('#lsov');if(!P||!ov)return;const r=ciLast(P),c={d:today(),pl:(r&&r.plan||[]).filter(Boolean).map((x,i)=>{const b=$(`[data-cik="${i}"] [aria-pressed="true"]`,ov);return b?b.dataset.civ:''}),n:($('[data-cin]',ov)||{}).value||''};$$('[data-cis]',ov).forEach(i=>{if(i.value!=='')c[i.dataset.cis]=num(i.value)});P.ci=(P.ci||[]).concat([c]);P.u=today();if(save(D)){try{window.synSoon&&window.synSoon()}catch(e){}toast(T('Check-in gespeichert'));ST.tab='kunde';render()}}
function ciListH(P){const L=(P.ci||[]).slice().sort((a,b)=>b.d.localeCompare(a.d)).slice(0,5);if(!L.length)return '';const ic={j:'✓',t:'~',n:'✗'};return `<h3>${T('Check-ins')}</h3><ul class="lcil">${L.map(c=>`<li><b>${dch(c.d)}</b> · ${c.pl.map(x=>ic[x]||'–').join(' ')}${c.sh!=null?' · '+T('Schlaf {0} h',String(c.sh).replace('.',',')):''}${c.stv!=null?' · '+T('Stress {0}',c.stv):''}${c.nrg!=null?' · '+T('Energie {0}',c.nrg):''}${c.n?' · '+E(c.n):''}</li>`).join('')}</ul>`}
function lsPlanDef(R){return R.filter(x=>x.a==='r').concat(R.filter(x=>x.a==='y')).slice(0,3).map(x=>x.l+': '+x.n)}
function addW(d,w){const t=new Date(d+'T12:00:00');t.setDate(t.getDate()+w*7);return t.toISOString().slice(0,10)}
function lsCmpH(P,r,R){const pv=P.ls.filter(x=>x.d<r.d).sort((a,b)=>b.d.localeCompare(a.d))[0];if(!pv)return '';const Q=lsEval(pv.A),up=[],dn=[];R.forEach((x,i)=>{const a=x.a,b=Q[i]&&Q[i].a;if(!a||!b||a===b)return;(AR[a]<AR[b]?up:dn).push(x.l)});
 return `<div class="lbox lcmp"><b>${T('Seit dem letzten Fragebogen ({0})',dch(pv.d))}</b><br>${up.length?`<span class="amp g"></span>${T('besser: {0}',E(up.join(', ')))}<br>`:''}${dn.length?`<span class="amp r"></span>${T('schlechter: {0}',E(dn.join(', ')))}<br>`:''}${!up.length&&!dn.length?T('Alle Bereiche unverändert.'):''}</div>`}
function lsPlanH(r,R){const pl=(r.plan&&r.plan.length?r.plan:lsPlanDef(R)),rt=r.rt||addW(r.d,8);
 return `<h3>${T('Die 3 wichtigsten Schritte')}</h3><p class="lsub">${T('Vorschlag aus der Ampel – im Gespräch anpassen und speichern.')}</p><div class="lplan">${[0,1,2].map(i=>`<label>${i+1}.<input data-lpl="${i}" value="${E(pl[i]||'')}" placeholder="${T('Schritt')}"></label>`).join('')}<label>${T('Retest am')}<input type="date" data-lrt value="${E(rt)}"></label></div><div class="lrow"><button type="button" class="lb s" data-lplsave="${r.id}">${T('Schritte und Retest speichern')}</button>${window.oxCalAdd?`<button type="button" class="lb" data-lcal>${T('Retest in den Kalender')}</button>`:''}</div>`}
function ampTd(a){return `<span class="amp ${a||'n'}"></span>${a?T(AMPT[a]):T('keine Angabe')}`}
function vShow(kind,r){const P=P0();let o=`<div class="lbox">${T('{0} vom {1} · {2} · {3} ({4})','<b>'+E(T(PROT[kind].n))+'</b>',dch(r.d),r.src==='pap'?T('Papier abgetippt'):T('in der App'),E(P.n),P.nr)}</div>`;
 if(kind==='ls'){const R=lsEval(r.A);o+=`<div class="tw"><table class="rt"><thead><tr><th>${T('Bereich')}</th><th>${T('Ergebnis')}</th><th>${T('Ampel')}</th><th>${T('Nächster Schritt')}</th></tr></thead><tbody>${R.map(x=>`<tr><td><b>${E(x.l)}</b></td><td>${E(x.v)}<div class="lsub">${E(x.rw)}</div></td><td style="white-space:nowrap">${ampTd(x.a)}</td><td>${E(x.n)}</td></tr>`).join('')}</tbody></table></div>`;
  o+=lsCmpH(P,r,R)+lsPlanH(r,R);const V=vertief(R,r.A);o+=`<h3>${T('Empfohlene Vertiefung')}</h3>${V.length?'<ul>'+V.map(v=>`<li><b>${E(v[0])}</b> – ${E(v[1])}</li>`).join('')+'</ul>':`<p>${T('Keine – beim nächsten Kontakt Lebensstil kurz wiederholen.')}</p>`}`;
  if(num(r.A.mood)<=2)o+=`<div class="lbox" style="border-color:#c0392b"><b>${T('Stimmung sehr tief angegeben.')}</b> ${T('Im Gespräch nachfragen. Bei Bedarf Hausarzt/Hausärztin; rund um die Uhr: Die Dargebotene Hand, Telefon 143.')}</div>`}
 if(kind==='ep'){const e=epEval(r);o+=e?`<div class="tw"><table><thead><tr><th>${T('Gruppe')}</th>${(r.days||[]).map((_,i)=>`<th>${T('Tag {0}',i+1)}</th>`).join('')}<th>${T('Mittel')}</th><th>${T('Empfehlung')}</th><th>${T('Ampel')}</th></tr></thead><tbody>${e.rows.map(x=>`<tr><td>${E(T(x.g.s))}</td>${(r.days||[]).map(d=>`<td>${f(num(d['p_'+x.g.k]),1)}</td>`).join('')}<td><b>${f(x.m,1)}</b></td><td>${E(T(x.g.t))}</td><td style="white-space:nowrap">${ampTd(x.a)}</td></tr>`).join('')}</tbody></table></div>
<h3>${T('Die nächsten Schritte (höchstens 3)')}</h3>${e.prio.length?'<ol>'+e.prio.map(x=>`<li>${T('{0}: im Mittel {1}, Empfehlung {2}.','<b>'+E(T(x.g.s))+'</b>',f(x.m,1),E(T(x.g.t)))}</li>`).join('')+'</ol>':`<p>${T('Alle Gruppen im Richtwert.')}</p>`}<p class="lsub">${T('Ampel: grün = Empfehlung erreicht, gelb = bis 1 Portion (Getränke 0,5 l) daneben, rot = mehr (Praxisregel). Energie und Protein: Ernährungsrechner.')}</p>`:`<p>${T('Keine Portionen eingetragen.')}</p>`}
 if(kind==='sp'){const e=spEval(r);o+=e?`<div class="lbox"><span class="amp ${e.a}"></span><b>${T('{0} h Schlaf im Mittel',f(e.m,1))}</b> ${T('({0} Nächte, kürzeste {1} h, längste {2} h) · Qualität im Mittel {3}/10 · Bettzeit ± {4} min',e.n,f(e.min,1),f(e.max,1),f(e.q,1),f(e.sd))}<div class="lsub">${T('Richtwert 7 h und mehr (Watson et al. 2015); unter 6 h rot: Praxisregel. Schlafdauer geschätzt.')}</div></div>${e.pat.length?`<h3>${T('Auffälligkeiten')}</h3><ul>`+e.pat.map(x=>`<li>${E(x)}</li>`).join('')+'</ul>':''}<p class="lsub">${T('Bei starkem Schnarchen mit Atempausen oder dauernder Tagesmüdigkeit: ärztlich abklären.')}</p>`:`<p>${T('Mindestens eine Nacht mit «ins Bett» und «aufgestanden» eintragen.')}</p>`}
 if(kind==='st'){const prev=P.st.filter(x=>x.d<r.d).sort((a,b)=>b.d.localeCompare(a.d))[0],e=stEval(r,prev);
  o+=`<div class="tw"><table><thead><tr><th>${T('Teil')}</th><th>${T('Ergebnis')}</th></tr></thead><tbody>${e.ar.map(x=>`<tr><td>${E(x[0])}</td><td>${ok(x[1])?T('{0} von 3',f(x[1],1)):'–'}${e.top&&e.top[0]===x[0]?T(' · <b>stärkster Bereich</b>'):''}</td></tr>`).join('')}
<tr><td>${T('Burnout (CBI)')}</td><td>${ok(e.cbi)?`<span class="amp ${e.a}"></span><b>${T('{0} von 100',f(e.cbi))}</b>${e.cbi>=50?T(' · hoch (ab 50)'):''}${ok(e.pc)?T(' · vorher {0} ({1})',f(e.pc),T(e.cbi<e.pc?'besser':e.cbi>e.pc?'schlechter':'gleich')):''}`:T('mindestens 3 Antworten nötig')}</td></tr>
${e.rhr?`<tr><td>${T('Ruhepuls')}</td><td>${T('Mittel {0} ± {1}, zuletzt {2}',f(e.rhr.m),f(e.rhr.sd,1),f(e.rhr.last))}${e.rhr.out?T(' · <b>ausserhalb ± 1 SD</b>'):''}</td></tr>`:''}${e.hrv?`<tr><td>${T('HRV')}</td><td>${T('Mittel {0} ± {1} ms, zuletzt {2}',f(e.hrv.m),f(e.hrv.sd,1),f(e.hrv.last))}${e.hrv.out?T(' · <b>ausserhalb ± 1 SD</b>'):''}</td></tr>`:''}</tbody></table></div>
<h3>${T('Empfehlungen')}</h3><ul><li><b>${T('Belastungen:')}</b> ${T('Was kann ich selbst verändern?')}</li><li><b>${T('Eigener Druck:')}</b> ${T('andere Sicht, Grenzen setzen.')}</li><li><b>${T('Erholung:')}</b> ${T('Pausen, Bewegung, Schlaf, Training anpassen.')}</li></ul>${e.top?`<p>${T('Schwerpunkt im Gespräch: {0}.','<b>'+E(e.top[0])+'</b>')}</p>`:''}
<p class="lsub">${T('CBI: Mittelwert der Antworten (immer 100 … nie 0), Kristensen et al. 2005; «hoch» ab 50 wie in der PUMA-Studie (Borritz et al. 2006). Wichtig ist der Verlauf. Ruhepuls/HRV immer mit dem eigenen Mittel und dem Fragebogen zusammen deuten (Buchheit 2014); ± 1 SD: Praxisregel.')}</p>${ok(e.cbi)&&e.cbi>=50?`<div class="lbox" style="border-color:#c0392b">${T('Bei anhaltender Erschöpfung oder Niedergeschlagenheit: Hinweis auf Hausarzt/Hausärztin oder Fachperson.')}</div>`:''}`}
 if(r.src==='pap')o+=`<h3>${T('Beleg')}</h3><div class="thumbs" data-thumbs>${(r.img||[]).map(id=>`<button type="button" data-img="${id}" aria-label="${T('Foto ansehen')}">…</button>`).join('')||`<span class="lsub">${T('Kein Foto angehängt.')}</span>`}</div>`;
 o+=`<div class="lrow"><button type="button" class="lb" data-edit="${kind}:${r.id}">${T('Bearbeiten')}</button><button type="button" class="lb s" data-go="kunde">${T('Zurück')}</button>${kind==='ls'?`<button type="button" class="lb s" data-go="ber">${T('Bericht drucken')}</button>`:''}</div>`;
 return o}

function vFin(r){const R=lsEval(r.A),V=vertief(R,r.A),cnt=k=>R.filter(x=>x.a===k).length,PK=[[/Schlaf|sleep|sommeil/i,'sp'],[/Stress/i,'st'],[/Ernährung|nutrition|alimentaire/i,'ep']];
 return `<div class="lfin"><div class="lfinh"><span class="lfok">✓</span><div><b>${T('Lebensstil-Check abgeschlossen')}</b><small>${E((P0()||{}).n||'')} · ${dch(r.d)}</small></div></div>
<p class="lsum2">${AMP.map(k=>`<span><span class="amp ${k}"></span><b>${cnt(k)}</b> ${E(T(AMPT[k]))}</span>`).join('')}</p>
<div class="lfgrid">${R.map(x=>`<div class="lamr ${x.a||'n'}"><span class="amp ${x.a||'n'}"></span><b>${E(x.l)}</b><small>${E(x.v)}</small>${x.a&&x.a!=='g'&&x.n&&x.n!=='–'?`<small class="lnx">${E(x.n)}</small>`:''}</div>`).join('')}</div>
<h3>${T('Nächste Schritte')}</h3>${V.length?`<div class="lfnext">${V.map(v=>{const pk=(PK.find(q=>q[0].test(v[0]))||[])[1];return `<div class="lfn"><div><b>${E(v[0])}</b><small>${E(v[1])}</small></div>${pk?`<button type="button" class="lb s sm" data-new="${pk}" data-src="app">${T('Starten')}</button>`:''}</div>`}).join('')}</div>`:`<p>${T('Keine Vertiefung nötig – alles im Richtwert oder ohne Angabe.')}</p>`}
<div class="lrow lfact"><button type="button" class="lb" data-print="ber">${T('Bericht drucken')}</button><button type="button" class="lb s" data-open="ls:${r.id}">${T('Ganze Auswertung')}</button><button type="button" class="lb s" data-go="kunde">${T('Zur Übersicht')}</button></div></div>`}
function vBer(){const P=P0();if(!P)return `<p>${T('Zuerst eine Person wählen.')}</p>`;const L=P.ls.slice().sort((a,b)=>a.d.localeCompare(b.d)),r=L[L.length-1];
 if(!r)return `<p>${T('Für {0} gibt es noch keinen Lebensstil-Fragebogen.',E(P.n))}</p><button type="button" class="lb" data-new="ls" data-src="app">${T('Jetzt erfassen')}</button>`;
 return berHTML(P,r,L)+`<div class="lrow"><button type="button" class="lb" data-print="ber">${T('Drucken / PDF')}</button><button type="button" class="lb s" data-go="kunde">${T('Zurück')}</button></div>`}
function berHTML(P,r,L){const R=lsEval(r.A),V=vertief(R,r.A),A=r.A;
 const hist=L.length>1?`<h3>${T('Verlauf')}</h3><div class="tw"><table><thead><tr><th>${T('Bereich')}</th>${L.slice(-5).map(x=>`<th>${dch(x.d)}</th>`).join('')}</tr></thead><tbody>${R.map((x,i)=>`<tr><td>${E(x.l)}</td>${L.slice(-5).map(y=>`<td><span class="amp ${lsEval(y.A)[i].a||'n'}"></span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
 const ex=[['ep','Ernährung'],['sp','Schlaf'],['st','Stress']].map(([k,l])=>{const x=P[k].slice().sort((a,b)=>b.d.localeCompare(a.d))[0];if(!x)return '';
  if(k==='ep'){const e=epEval(x);return e?`<li><b>${T('Ernährungsprotokoll {0}:',dch(x.d))}</b> ${T('{0} von {1} Gruppen im Richtwert{2}',e.rows.filter(y=>y.a==='g').length,e.rows.filter(y=>y.a).length,e.prio.length?T('; Schritte: ')+e.prio.map(y=>E(T(y.g.s))).join(', '):'')}</li>`:''}
  if(k==='sp'){const e=spEval(x);return e?`<li><b>${T('Schlafprotokoll {0}:',dch(x.d))}</b> <span class="amp ${e.a}"></span>${T('{0} h im Mittel über {1} Nächte, Qualität {2}/10',f(e.m,1),e.n,f(e.q,1))}</li>`:''}
  const e=stEval(x,null);return `<li><b>${T('Stressprotokoll {0}:',dch(x.d))}</b> ${ok(e.cbi)?`<span class="amp ${e.a}"></span>CBI ${f(e.cbi)}/100`:''}${e.top?T(' · stärkster Bereich: ')+E(e.top[0]):''}</li>`}).join('');
 return `<div class="ber"><div class="lbox"><b style="font-size:18px">${T('Lebensstil-Profil')}</b><br>${E(P.n)} · ${T('Kunden-Nr.')} ${P.nr} · ${dch(r.d)}${ok(num(A.jg))?T(' · {0} Jahre',new Date().getFullYear()-num(A.jg)):''}</div>
<div class="tw"><table class="rt"><thead><tr><th>${T('Bereich')}</th><th>${T('Ergebnis')}</th><th>${T('Richtwert')}</th><th>${T('Ampel')}</th><th>${T('Nächster Schritt')}</th></tr></thead><tbody>${R.map(x=>`<tr><td><b>${E(x.l)}</b></td><td>${E(x.v)}</td><td class="lsub">${E(x.rw)}</td><td style="white-space:nowrap">${ampTd(x.a)}</td><td>${E(x.n)}</td></tr>`).join('')}</tbody></table></div>
<h3>${T('Ziele')}</h3><ul>${[['z1','Kurzfristig'],['z2','Mittelfristig'],['z3','Langfristig']].map(([k,l])=>`<li><b>${T(l)}${A[k+'d']?T(' · bis {0}',dch(A[k+'d'])):''}:</b> ${E(A[k]||'–')}</li>`).join('')}</ul>
${(r.plan&&r.plan.filter(Boolean).length)?`<h3>${T('Vereinbarte Schritte')}</h3><ol>${r.plan.filter(Boolean).map(x=>`<li>${E(x)}</li>`).join('')}</ol>${r.rt?`<p><b>${T('Retest am {0}',dch(r.rt))}</b></p>`:''}`:''}
<h3>${T('Empfohlene Vertiefung')}</h3>${V.length?'<ul>'+V.map(v=>`<li><b>${E(v[0])}</b> – ${E(v[1])}</li>`).join('')+'</ul>':`<p>${T('Keine.')}</p>`}
${ex?`<h3>${T('Vertiefte Protokolle')}</h3><ul>`+ex+'</ul>':''}${hist}
<p class="lsub">${T('Oxivo gibt Empfehlungen für gesunde Erwachsene, keine medizinische Diagnose. Grundlagen: ESC 2024 (Blutdruck), WHO 2000/2008 (BMI, Taille), WHO 2020 (Bewegung), BLV/SGE (Lebensmittelpyramide), Watson et al. 2015 (Schlaf), EKSN 2026 und BAG (Alkohol). «Praxisregel» = Einteilung von Oxivo.')}</p></div>`}

/* ---------- Papier-Vorlagen (gleiche Listen wie die Eingabe) ---------- */
const PCSS=`.kbt{width:100%;border-collapse:collapse;margin:4mm 0}.kbt td,.kbt th{border:1px solid #ccc;padding:2.5mm;vertical-align:top;text-align:left;font-size:10pt}.kbs{font-size:11pt;line-height:1.6}.kbr{font-size:11pt;margin-top:4mm}.amp{display:inline-block;width:12px;height:12px;border-radius:50%;vertical-align:-1px;margin-right:5px}.amp.g{background:#2f855a}.amp.y{background:#d69e2e}.amp.r{background:#c0392b}@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:"DM Sans",system-ui,sans-serif;color:#141414;font-size:10pt;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:13mm 15mm 14mm;position:relative;page-break-after:always;overflow:hidden}.page:last-child{page-break-after:auto}
.reg{position:absolute;width:5mm;height:5mm;background:#141414}.tl{top:6mm;left:6mm}.tr{top:6mm;right:6mm}.bl{bottom:6mm;left:6mm}.br{bottom:6mm;right:6mm}
.hd{display:flex;gap:4mm;align-items:flex-start;border-bottom:2px solid #141414;padding-bottom:3mm;margin-bottom:3mm}.hd .t{flex:1}.kick{font-size:7.5pt;letter-spacing:.12em;color:#6b6b67;font-weight:700}
.hd h1{margin:1mm 0 0;font-size:17pt}.qrw{text-align:center;font-size:6.5pt;color:#555;font-weight:700}.qrw svg{width:19mm;height:19mm;display:block}
.who{display:flex;gap:4mm;align-items:flex-end;margin:0 0 2mm}.lab{font-size:7pt;color:#666;margin-bottom:1mm;display:block}.line{border-bottom:1px solid #141414;height:7mm;font-size:11pt;padding:1mm 1mm 0}
.dg{display:inline-flex}.dg i{width:5.2mm;height:7mm;border:1px solid #141414;margin-right:-1px;display:inline-block;font-style:normal;text-align:center;line-height:7mm;font-size:11pt}.dg i.sep{border:0;width:3mm;font-weight:700}
h2{font-size:9.5pt;letter-spacing:.06em;text-transform:uppercase;margin:2.6mm 0 1.2mm;padding:1.2mm 2mm;background:#141414;color:#fff;border-radius:1.5mm}.pwhy{margin:0 0 1.2mm;font-size:8.5pt;color:#55554f;font-style:italic}
.r{display:flex;align-items:center;gap:3mm;padding:1.1mm 0;border-bottom:1px solid #e2e0db;font-size:9.2pt}.r>span:first-child{flex:1}
.yn{display:inline-flex;gap:3mm;font-size:8.5pt}.yn b{display:inline-flex;align-items:center;gap:1.2mm;font-weight:400}.bx{width:4.2mm;height:4.2mm;border:1.2px solid #141414;display:inline-block}
.sc{display:inline-flex;gap:1.4mm}.sc b{width:5.4mm;height:5.4mm;border:1.1px solid #141414;border-radius:50%;font-size:6.5pt;display:inline-flex;align-items:center;justify-content:center;font-weight:400;color:#444}
.grid{display:grid;gap:2.2mm 5mm;margin:1.5mm 0;grid-template-columns:repeat(4,1fr)}
table{width:100%;border-collapse:collapse;font-size:8.6pt}th{font-size:7pt;text-transform:uppercase;letter-spacing:.04em;color:#555;text-align:left;padding:1.2mm;border-bottom:1.5px solid #141414}td{border-bottom:1px solid #bbb;border-right:1px solid #e2e0db;padding:1mm 1.5mm;vertical-align:top}td:last-child{border-right:0}
.ft{position:absolute;left:15mm;right:15mm;bottom:9mm;display:flex;justify-content:space-between;gap:6mm;font-size:7pt;color:#666;border-top:1px solid #ccc;padding-top:1.5mm}.tip{font-size:7.8pt;color:#555;margin:1mm 0}
.sig{display:grid;grid-template-columns:2fr 1fr;gap:6mm;margin-top:2mm}
.ber table{font-size:9pt}.ber td,.ber th{padding:1.6mm}.amp{display:inline-block;width:3.4mm;height:3.4mm;border-radius:50%;vertical-align:-.5mm;margin-right:1.5mm;border:1px solid rgba(0,0,0,.3)}.amp.g{background:#2f855a}.amp.y{background:#d69e2e}.amp.r{background:#c0392b}.lsub{font-size:7.5pt;color:#555}.lbox{border:1px solid #ccc;border-radius:2mm;padding:3mm;margin-bottom:3mm}h3{font-size:11pt;margin:4mm 0 1.5mm}`;
const LSCSS='.amp{display:inline-block;width:3.2mm;height:3.2mm;border-radius:50%;vertical-align:-.5mm;margin-right:1.5mm}.amp.g{background:#2f9e5a}.amp.y{background:#e8b21f}.amp.r{background:#d64545}.amp.n{background:#cfcfcf}.lsum{display:flex;gap:6mm;margin:1mm 0 2.5mm;font-size:9pt}.lsum b{font-size:11pt;margin-right:.8mm}.ber h3{font-size:7.5pt;letter-spacing:1.5pt;text-transform:uppercase;color:#666;margin:3.2mm 0 1.2mm;padding-bottom:1.2mm;border-bottom:.4pt solid #cfcfcf}.ber ul{margin:0}.ber .rt td,.ber .rt th{font-size:7.9pt;padding:1mm 1.4mm;line-height:1.25}.ber .rt td:nth-child(3){font-size:7.3pt;color:#555}.ber .rt td:nth-child(4){white-space:nowrap}.ber ul{padding-left:4mm}.ber li{margin:.3mm 0;font-size:8.3pt}.ber h3+ul:not(:last-child){columns:1}.rt tr:has(.amp.g) td:first-child{box-shadow:inset .9mm 0 #2f9e5a}.rt tr:has(.amp.y) td:first-child{box-shadow:inset .9mm 0 #e8b21f}.rt tr:has(.amp.r) td:first-child{box-shadow:inset .9mm 0 #d64545}.rt tr:has(.amp.r) td{background:#fcf1f0}.rt td:first-child{padding-left:2.8mm}.lsub{font-size:7.5pt;color:#555}.ber>.lsub:last-child{margin-top:2.5mm}';
const LOGO='<svg width="22" height="22" viewBox="0 0 512 512" style="vertical-align:-3px;margin-right:6px"><rect x="7" y="7" width="498" height="498" rx="100" fill="#fff" stroke="#141414" stroke-width="14"/><circle cx="256" cy="256" r="159" fill="#141414"/><polyline points="97,266 184,266 215,210 251,333 292,159 323,266 415,266" fill="none" stroke="#fff" stroke-width="33" stroke-linejoin="round" stroke-linecap="round"/></svg>';
function qr(t){try{const q=window.qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:3,margin:1,scalable:true})}catch(e){return ''}}
function dgH(n,sep,val){val=String(val==null?'':val);let o='',j=0;for(let k=0;k<n;k++){if(sep&&sep[k])o+=`<i class="sep">${sep[k]===','?DS():sep[k]}</i>`;o+=`<i>${E(val[j++]||'')}</i>`}return `<span class="dg">${o}</span>`}
const pyn=o=>`<span class="yn">${o.map(x=>`<b><i class="bx"></i>${E(T(x))}</b>`).join('')}</span>`;
const psc='<span class="sc">'+Array.from({length:11},(_,i)=>`<b>${i}</b>`).join('')+'</span>';
const prow=(q,c)=>`<div class="r"><span>${q}</span>${c}</div>`;
function ppage(code,pn,pt,kick,title,body,P,hint){const nr=P?String(P.nr):'';
 return `<div class="page"><i class="reg tl"></i><i class="reg tr"></i><i class="reg bl"></i><i class="reg br"></i><div class="hd"><div class="t"><div class="kick">${kick}</div><h1>${LOGO}${title}</h1></div><div class="qrw">${qr(`oxivo:${code}:v1:${pn}/${pt}${nr?':K'+nr:''}`)}${code} · v1 · ${T('S. {0}/{1}',pn,pt)}</div></div>
<div class="who"><div style="flex:2"><span class="lab">${T('Name')}</span><div class="line">${P?E(P.n):''}</div></div><div><span class="lab">${T('Kunden-Nr.')}</span>${dgH(6,null,nr)}</div><div><span class="lab">${T('Datum')}</span>${dgH(6,{2:'.',4:'.'})}</div></div>${body}
<div class="ft"><span>${T(hint||'Mit Kugelschreiber, Zahlen in die Kästchen, je ein Kreuz. Danach in Oxivo: Kunde › Papier abtippen, Foto anhängen.')}</span><span style="white-space:nowrap">oxivo · ${code} v1 · ${T('Seite {0}/{1}',pn,pt)}</span></div></div>`}
function paperLS(){const pages=[[],[],[]];let pg=0,grid=[];const out=[];
 const push=h=>pages[pg].push(h),flush=()=>{if(grid.length){push(`<div class="grid">${grid.join('')}</div>`);grid=[]}};
 push(`<p class="pwhy" style="margin:0 0 2mm">${T('Bitte so genau beantworten, wie es geht. Es gibt keine richtigen oder falschen Antworten.')}</p>`);
 LS1.forEach(it=>{if(it.s){flush();if(it.pg)pg=it.pg-1;push(`<h2>${E(T(it.s))}</h2>${it.d?`<p class="pwhy">${E(T(it.d))}</p>`:''}`);return}
  if(it.t==='num'){grid.push(`<div><span class="lab">${E(T(it.l))}</span>${dgH(it.dg,it.sep)}</div>`);return}flush();
  if(it.t==='yn')push(prow(E(T(it.l)),pyn(['ja','nein'])));else if(it.t==='sc')push(prow(E(T(it.l)),psc));else if(it.t==='sel')push(prow(E(T(it.l)),pyn(it.o.map(x=>x[1]))));
  else if(it.t==='txt')push(`<div style="margin:1.5mm 0"><span class="lab">${E(T(it.l))}</span><div class="line"></div></div>`);
  else if(it.t==='goal')push(`<div class="grid" style="grid-template-columns:3fr 1fr;align-items:end"><div><span class="lab">${E(T(it.l))}</span><div class="line"></div></div><div><span class="lab">${T('bis Datum')}</span>${dgH(6,{2:'.',4:'.'})}</div></div>`);
  else if(it.t==='cons')push(`<div class="sig"><div class="r" style="border:0"><span><i class="bx"></i> ${T('Ich bin einverstanden, dass diese Gesundheitsangaben in meinem Kundenprofil gespeichert werden.')}</span></div><div><span class="lab">${T('Unterschrift')}</span><div class="line"></div></div></div>`)});
 flush();return pages.map(p=>p.join(''))}
function paperEP(n){const rows=MEALS.map(m=>`<tr><td style="width:27mm;height:19mm"><b>${E(T(m))}</b></td><td style="width:15mm"></td><td></td><td style="width:30mm"></td></tr>`).join('');
 return (n===1?`<p class="pwhy">${T('Warum: Zeigt, was und wie viel du wirklich isst – die Grundlage für die Auswertung und den Ernährungsrechner.')}</p>`:'')+prow(T('Tag {0}',n),pyn(['Werktag','Wochenende']))+`<table><tr><th>${T('Mahlzeit')}</th><th>${T('Uhrzeit')}</th><th>${T('Was genau (Lebensmittel, Zubereitung, Marke)')}</th><th>${T('Menge (Portion oder g)')}</th></tr>${rows}</table><p class="tip">${T('Direkt nach dem Essen eintragen. Auch kleine Dinge und alle Getränke aufschreiben.')}</p>`}
function paperSP(){const t=dgH(4,{2:':'});return `<p class="pwhy">${T('Warum: Zeigt deinen Schlafrhythmus über 2 Wochen – einzelne schlechte Nächte fallen so weniger ins Gewicht.')}</p><p class="tip">${T('Jeden Morgen eintragen. Zeiten als hh:mm. Letzte Spalte: K = Koffein nach 14 Uhr, A = Alkohol, T = Training am Abend.')}</p><table><tr><th>${T('Nacht')}</th><th>${T('Datum')}</th><th>${T('Ins Bett')}</th><th>${T('Eingeschlafen nach (min)')}</th><th>${T('Nachts wach (×)')}</th><th>${T('Aufgestanden')}</th><th>${T('Qualität 0–10')}</th><th>${T('K / A / T')}</th></tr>${Array.from({length:14},(_,i)=>`<tr><td style="height:12.2mm">${i+1}</td><td>${dgH(4,{2:'.'})}</td><td>${t}</td><td>${dgH(3)}</td><td>${dgH(2)}</td><td>${t}</td><td>${dgH(2)}</td><td>${pyn(['K','A','T'])}</td></tr>`).join('')}</table>`}
function paperST(){const s03=L=>L.map(x=>prow(E(T(x)),pyn(['0','1','2','3']))).join('');
 return [`<p class="pwhy">${T('Warum: Zeigt, was dich belastet, wie du reagierst und wie gut du dich erholst.')}</p><p class="tip">${T('0 = gar nicht, 1 = etwas, 2 = deutlich, 3 = stark. Gilt für die letzten 4 Wochen.')}</p><h2>${T('A1 · Belastungen – was setzt mich unter Druck?')}</h2>${s03(A1)}<h2>${T('A2 · Eigener Druck – wie setze ich mich selbst unter Druck?')}</h2>${s03(A2)}<h2>${T('A3 · Reaktionen – woran merke ich Stress?')}</h2>${s03(A3)}`,
 `<h2>${T('B · Burnout-Test (CBI, persönliches Burnout)')}</h2><p class="tip">${T('Je ein Kreuz pro Zeile.')}</p>${CBI.map(q=>prow(E(T(q)),pyn(CBIO.map(x=>x[0])))).join('')}<h2>${T('C · Erholung: 7 Morgen, 5 Minuten liegend, gleiche Zeit (Pulsgurt)')}</h2><table><tr><th>${T('Tag {0}','').trim()}</th><th>${T('Datum')}</th><th>${T('Ruhepuls (/min)')}</th><th>${T('HRV (ms)')}</th><th>${T('Schlaf (h)')}</th><th>${T('Erholt 0–10')}</th></tr>${Array.from({length:7},(_,i)=>`<tr><td style="height:11mm">${i+1}</td><td>${dgH(4,{2:'.'})}</td><td>${dgH(3)}</td><td>${dgH(3)}</td><td>${dgH(2,{1:','})}</td><td>${dgH(2)}</td></tr>`).join('')}</table><p class="tip">${T('Auswertung macht Oxivo nach dem Abtippen: CBI-Wert (0–100), stärkster Ampel-Bereich, Ruhepuls und HRV gegenüber dem eigenen Mittel.')}</p>`]}
function paperHTML(sel,P){let H='';
 if(sel.ls){const p=paperLS();H+=p.map((pp,i)=>ppage('LS1',i+1,3,T('LEBENSSTIL · ZUM AUSFÜLLEN VON HAND'),T('Lebensstil-Fragebogen'),pp,P)).join('')}
 if(sel.ep)for(let n=1;n<=3;n++)H+=ppage('EP1',n,3,T('ERNÄHRUNGSPROTOKOLL · 3 TAGE (2 WERKTAGE, 1 WOCHENENDTAG)'),T('Ernährungsprotokoll'),paperEP(n),P);
 if(sel.sp)H+=ppage('SP1',1,1,T('SCHLAFPROTOKOLL · 14 NÄCHTE'),T('Schlafprotokoll'),paperSP(),P);
 if(sel.st){const p=paperST();H+=ppage('ST1',1,2,T('STRESSPROTOKOLL · TEIL A'),T('Stressprotokoll'),p[0],P)+ppage('ST1',2,2,T('STRESSPROTOKOLL · TEIL B UND C'),T('Stressprotokoll'),p[1],P,'CBI nach Kristensen et al. 2005, eigene Übersetzung, nicht validiert. Danach in Oxivo: Kunde › Papier abtippen.')}
 return H}
function kbHTML(P,r){const R=lsEval(r.A),AT={g:'gut',y:'achten',r:'handeln'},pl=(r.plan||[]).filter(Boolean);
 return `<div class="page"><div class="hd"><div class="t"><div class="kick">${T('MEIN LEBENSSTIL · KURZ ERKLÄRT')}</div><h1>${LOGO}${E(P.n)}</h1></div><div class="qrw">${T('Stand {0}',dch(r.d))}</div></div>
<p class="pwhy">${T('Grün = passt, gelb = darauf achten, rot = hier lohnt sich etwas zu ändern. Die Einteilung beruht auf deinen Angaben im Fragebogen.')}</p>
<table class="kbt"><tr><th style="width:34mm">${T('Bereich')}</th><th style="width:22mm">${T('Ampel')}</th><th>${T('Was heisst das für mich?')}</th></tr>${R.filter(x=>x.a).map(x=>`<tr><td><b>${E(x.l)}</b><br><small>${E(x.v)}</small></td><td><i class="amp ${x.a}"></i>${E(T(AT[x.a]))}</td><td>${E(x.n&&x.n!=='–'?x.n:T('Weiter so.'))}</td></tr>`).join('')}</table>
<h2>${T('Meine 3 Schritte')}</h2>${pl.length?`<ol class="kbs">${pl.map(x=>`<li>${E(x)}</li>`).join('')}</ol>`:`<p class="tip">${T('Die Schritte vereinbaren wir im nächsten Gespräch.')}</p>`}
${r.rt?`<p class="kbr"><b>${T('Nächste Überprüfung')}:</b> ${dch(r.rt)}</p>`:''}
<div class="ft"><span>${T('Fragen? Sprich deinen Coach an.')}</span><span>oxivo</span></div></div>`}
function printDoc(body,title){let fr=$('#lsprint');if(fr)fr.remove();fr=document.createElement('iframe');fr.id='lsprint';fr.setAttribute('aria-hidden','true');fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(fr);
 const d=fr.contentDocument;d.open();d.write(`<!doctype html><html lang="${LG()}"><head><meta charset="utf-8"><title>${E(title)}</title><style>@font-face{font-family:"DM Sans";src:url(${location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'')}dmsans-latin.woff2) format("woff2")}${PCSS}</style></head><body>${body}</body></html>`);d.close();
 const go=()=>{try{fr.contentWindow.focus();fr.contentWindow.print()}catch(e){toast(T('Drucken nicht möglich'))}};try{Promise.race([d.fonts.ready,new Promise(r=>setTimeout(r,1500))]).then(()=>setTimeout(go,150))}catch(e){setTimeout(go,400)}}
function vVorl(embed){const P=P0();return `${embed?`<h3>${T('Papier-Vorlagen')}</h3>`:''}<fieldset><legend>${T('Papier-Vorlagen drucken')}</legend><p class="lsub" style="margin:0 0 8px">${P?T('Mit Name und Kunden-Nr. von <b>{0}</b> ({1}) vorausgefüllt – der QR-Code enthält Protokoll, Seite und Kunden-Nr.',E(P.n),P.nr):T('Leer, ohne Name (Person oben wählen für vorausgefüllte Blätter).')} ${T('Die Blätter haben dieselbe Reihenfolge wie die Eingabe in der App.')}</p>
<div class="chk" style="margin-bottom:10px">${Object.entries(PROT).map(([k,p])=>`<label><input type="checkbox" data-vs="${k}" checked>${E(T('{0} ({1} S.)',T(p.n),p.p))}</label>`).join('')}</div>
<div class="lrow"><button type="button" class="lb" data-print="vorl">${T('Drucken / als PDF speichern')}</button></div></fieldset>`}

/* ---------- Ablauf ---------- */
function newRec(kind,src){const r={id:uid(),d:today(),src,img:[],A:{},isnew:1};const P=P0();
 if(kind==='ls'){const k=kunden().find(x=>x.id===ST.pid);if(k){if(k.sex)r.A.sex=k.sex;if(k.cm)r.A.cm=k.cm;if(k.kg)r.A.kg=k.kg;if(ok(num(k.age)))r.A.jg=String(new Date().getFullYear()-num(k.age))}
  const last=P&&P.ls.slice().sort((a,b)=>b.d.localeCompare(a.d))[0];if(last){['sex','jg','cm','z1','z1d','z2','z2d','z3','z3d','all','medt'].forEach(x=>{if(last.A[x]!=null&&r.A[x]==null)r.A[x]=last.A[x]})}}
 if(kind==='ep')r.days=[{},{},{}];if(kind==='sp')r.nights=Array.from({length:7},()=>({}));if(kind==='st')r.hr=[];return r}
function setPrev(){const P=P0();ST.prevA=null;if(ST.kind==='ls'&&P&&ST.ed){const L=P.ls.filter(x=>x.id!==ST.ed.id).sort((a,b)=>b.d.localeCompare(a.d));if(L[0])ST.prevA=L[0].A}}
function edit(kind,rec){ST.kind=kind;ST.ed=JSON.parse(JSON.stringify(rec));ST.tab='ed';setPrev();render()}
function saveEd(){const D=load(),P=D.c[ST.pid];if(!P)return;const r=ST.ed;delete r.isnew;
 if(ST.kind==='ls'&&r.A.cons!=='j'&&r.src==='app'){r.isnew=1;toast(T('Bitte die Einwilligung bestätigen (Abschnitt 9).'));return}
 /* 15.12.: unmögliche Werte nicht auswerten (vorher nur rot markiert, z. B. Jahrgang 2 → 2024 Jahre, BMI 4444) */
 if(ST.kind==='ls'){const B=LS1.filter(it=>it.min!=null&&bad(it,r.A[it.k]));if(B.length){toast(T('Bitte prüfen: {0} liegt ausserhalb des möglichen Bereichs.',B.map(it=>T(it.l)).join(', ')));const el=$('#lsov [data-k="'+B[0].k+'"]');if(el&&wizOn()){r.isnew=1;const fs=$$('#lsov .lbody fieldset.lfs');ST.step=Math.max(0,fs.indexOf(el.closest('fieldset.lfs')));lsProg()}if(el){el.classList.add('bad');el.scrollIntoView({block:'center'});el.focus()}return}}
 if(ST.kind==='sp'){const bn=(r.nights||[]).find(x=>{const q=num(x.q),l=num(x.lat),w=num(x.wake);return (ok(q)&&(q<0||q>10))||(ok(l)&&(l<0||l>300))||(ok(w)&&(w<0||w>30))});if(bn){toast(T('Bitte prüfen: Qualität 0–10, Einschlafdauer bis 300 min, Wachphasen bis 30.'));return}}
 const L=P[ST.kind],i=L.findIndex(x=>x.id===r.id);if(i>=0)L[i]=r;else L.push(r);P.u=today();if(!save(D))return;if(ST.kind==='ls')dDel();ST.resumed=0;ST.km=0;toast(T('Gespeichert (nur auf diesem Gerät)'));ST.show=[ST.kind,r.id];ST.tab=(ST.kind==='ls'&&r.src==='app')?'fin':'show';render()}
function render(){const ov=$('#lsov');if(!ov)return;const b=$('.lbody',ov);let h='';
 if(ST.tab==='kunde')h=vKunde();else if(ST.tab==='ber')h=vBer();else if(ST.tab==='vorl')h=vVorl();
 else if(ST.tab==='ed')h=({ls:vLs,ep:vEp,sp:vSp,st:vSt})[ST.kind]();
 else if(ST.tab==='fin'){const P=P0(),r=P&&P.ls.find(x=>x.id===ST.show[1]);h=r?vFin(r):vKunde()}
 else if(ST.tab==='show'){const P=P0(),r=P&&P[ST.show[0]].find(x=>x.id===ST.show[1]);h=r?vShow(ST.show[0],r):vKunde()}
 b.innerHTML=h;$$('.ltabs button',ov).forEach(x=>x.setAttribute('aria-pressed',x.dataset.go===ST.tab||(x.dataset.go==='kunde'&&/^(ed|show)$/.test(ST.tab))));
 const P=P0();$('.lhd h2',ov).textContent=T('Lebensstil')+(P?' · '+P.n:'');ov.classList.toggle('lkm',!!ST.km&&(ST.tab==='ed'&&ST.kind==='ls'&&ST.ed&&ST.ed.src==='app'));ov.scrollTop=0;thumbs();lsProg()}
async function thumbs(){for(const b of $$('#lsov [data-img]')){const v=await imgGet(b.dataset.img);if(!v){b.textContent=T('fehlt');continue}b.innerHTML=v.t==='pdf'?'<span>PDF</span>':`<img alt="" src="${v.d}">`}}
async function showImg(id){const v=await imgGet(id);if(!v)return;const o=document.createElement('div');o.id='lsimg';o.innerHTML=(v.t==='pdf'?`<iframe src="${v.d}" title="PDF"></iframe>`:`<img alt="${T('Beleg')}" src="${v.d}">`)+`<button type="button" aria-label="${T('Schliessen')}">×</button>`;o.addEventListener('click',e=>{if(e.target===o||e.target.closest('button'))o.remove()});document.body.appendChild(o)}
function setByPath(t){const r=ST.ed;if(!r)return;
 if(t.dataset.k){r.A[t.dataset.k]=t.value;if(t.dataset.min!=null){const it=LS1.find(x=>x.k===t.dataset.k),bb=!!(it&&bad(it,t.value));t.classList.toggle('bad',bb);const lb=t.closest('label');let h=lb&&lb.querySelector('.lbadm');if(bb&&lb&&!h){h=document.createElement('small');h.className='lbadm';lb.appendChild(h)}if(h){h.hidden=!bb;h.textContent=T('Bitte prüfen – möglich sind {0} bis {1}.',f(it.min),f(it.max))}}}
 else if(t.dataset.day!=null){r.days[+t.dataset.day][t.dataset.dk]=t.value}
 else if(t.dataset.nt!=null){r.nights[+t.dataset.nt][t.dataset.nk]=t.type==='checkbox'?t.checked:t.value}
 else if(t.dataset.hr!=null){r.hr[+t.dataset.hr][t.dataset.hk]=t.value}
 else if(t.matches('[data-rd]'))r.d=t.value||today()}
function open(){
 if(!$('#lscss')){const s=document.createElement('style');s.id='lscss';s.textContent=CSS;document.head.appendChild(s)}
 let ov=$('#lsov');if(ov&&ov.dataset.lg!==LG()){ov.remove();ov=null}if(!ov){ov=document.createElement('div');ov.id='lsov';ov.dataset.lg=LG();ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',T('Lebensstil'));
  ov.innerHTML=`<div class="lw"><div class="lhd"><h2>${T('Lebensstil')}</h2><span class="lpill">${T('VORSCHAU · NUR ADMIN')}</span><button type="button" class="lx" aria-label="${T('Schliessen')}" data-x>×</button></div>
<div class="ltabs"><button type="button" data-go="kunde">${T('Kunde und Protokolle')}</button><button type="button" data-go="ber">${T('Bericht')}</button><button type="button" data-go="vorl">${T('Papier-Vorlagen')}</button><button type="button" data-ernrech>${T('Ernährungsrechner')}</button></div><div class="lbody"></div></div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click',async e=>{const t=e.target;
   if(t.closest('[data-x]')){close();return}
   if(t.closest('[data-lkm]')){ST.km=!ST.km;render();ov.scrollTop=0;return}
   if(t.closest('[data-wzn]')){ST.step=(ST.step||0)+1;lsProg();dSave();wzTop(ov);return}
   if(t.closest('[data-wzb]')){ST.step=Math.max(0,(ST.step||0)-1);lsProg();dSave();wzTop(ov);return}
   if(t.closest('[data-lsfresh]')){dDel();ST.resumed=0;ST.step=0;edit('ls',newRec('ls','app'));return}
   const lg=t.closest('[data-lgo]');if(lg&&wizOn()){const fs=$$('#lsov .lbody fieldset.lfs');ST.step=Math.max(0,fs.findIndex(x=>x.id===lg.dataset.lgo));lsProg();dSave();wzTop(ov);return}if(lg){const f=document.getElementById(lg.dataset.lgo);if(f){const ov2=$('#lsov'),pr=$('.lprog',ov2),y=f.getBoundingClientRect().top-ov2.getBoundingClientRect().top+ov2.scrollTop-((pr&&pr.offsetHeight)||0)-70;ov2.scrollTo({top:y,behavior:'smooth'})}return}
   if(t.closest('[data-ernrech]')){loadErn();return}
   if(t.closest('[data-lcal]')){const P=P0(),d=($('[data-lrt]',ov)||{}).value;if(P&&d&&window.oxCalAdd){window.oxCalAdd(T('Lebensstil-Retest {0}',P.n),d);toast(T('Im Kalender eingetragen'))}return}
   if(t.closest('[data-lkb]')){const P=P0(),r=P&&ciLast(P);if(!r){toast(T('Zuerst den Lebensstil-Fragebogen erfassen.'));return}printDoc(kbHTML(P,r),T('Kundenblatt {0}',P.n));return}
   const ci=t.closest('[data-lci]');if(ci){ciOpen();return}
   const cs=t.closest('[data-lcisave]');if(cs){ciSave();return}
   const cv=t.closest('[data-civ]');if(cv){const g=cv.closest('[data-cik]');$$('[data-civ]',g).forEach(b=>b.setAttribute('aria-pressed',String(b===cv)));return}
   const ps=t.closest('[data-lplsave]');if(ps){const D=load(),P=D.c[ST.pid],r=P&&P.ls.find(x=>x.id===ps.dataset.lplsave);if(r){r.plan=$$('[data-lpl]',ov).map(i=>i.value.trim());r.rt=($('[data-lrt]',ov)||{}).value||'';P.u=today();if(save(D)){try{window.synSoon&&window.synSoon()}catch(e){}toast(T('Schritte und Retest gespeichert'))}}return}
   const g=t.closest('[data-go]');if(g){ST.tab=g.dataset.go;render();return}
   const y=t.closest('[data-yn] button');if(y&&ST.ed){const k=y.parentNode.dataset.yn,v=y.dataset.v,on=y.getAttribute('aria-pressed')!=='true';
    if(/^dtyp\d+$/.test(k))ST.ed.days[+k.slice(4)].typ=on?v:'';else ST.ed.A[k]=on?v:'';$$('button',y.parentNode).forEach(x=>x.setAttribute('aria-pressed',on&&x===y));lsProg();dSave();
    if(on&&wizOn()){const q=y.closest('[data-lq]'),f=q&&q.closest('fieldset.lfs');if(f){const Q=$$('[data-lq]',f),nx=Q.slice(Q.indexOf(q)+1).find(z=>!z.classList.contains('done'));if(nx)setTimeout(()=>{try{nx.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}},180);else{const n=$('[data-wzn]',ov);if(n)setTimeout(()=>{try{n.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}},180)}}}return}
   const sr=t.closest('[data-src] button');if(sr&&ST.ed){ST.ed.src=sr.dataset.v;render();return}
   const nw=t.closest('[data-new]');if(nw){if(!P0())return;ST.step=0;ST.resumed=0;if(nw.dataset.new==='ls'&&nw.dataset.src==='app'){const d=dGet();if(d){ST.resumed=d.t;ST.step=d.step||0;ST.kind='ls';ST.ed=d.ed;ST.tab='ed';setPrev();render();return}}edit(nw.dataset.new,newRec(nw.dataset.new,nw.dataset.src));return}
   const op=t.closest('[data-open]');if(op){ST.show=op.dataset.open.split(':');ST.tab='show';render();return}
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
   const pr=t.closest('[data-print]');if(pr){if(pr.dataset.print==='ber'){const P=P0(),L=P.ls.slice().sort((a,b)=>a.d.localeCompare(b.d));if(typeof aDoc==='function'&&typeof pvOpen==='function'){const r=L[L.length-1],R=lsEval(r.A),sum='<p class="lsum">'+AMP.map(k=>`<span><span class="amp ${k}"></span><b>${R.filter(x=>x.a===k).length}</b> ${E(T(AMPT[k]))}</span>`).join('')+'</p>';
     pvOpen(aDoc({area:T('Lebensstil'),kind:T('Lebensstil · Ergebnisbericht'),title:T('Lebensstil-Profil'),who:P.n,meta:T('Kunden-Nr.')+' '+P.nr+' · '+dch(r.d),body:sum+berHTML(P,r,L).replace(/<div class="lbox">[\s\S]*?<\/div>\n?/,''),css:LSCSS,fl:T('Lebensstil-Bericht {0}',P.n),fr:T('Erstellt mit Oxivo · keine medizinische Diagnose'),sig:1}),T('Lebensstil-Profil'));return}
    printDoc(`<div class="page" style="height:auto;min-height:297mm"><div class="hd"><div class="t"><div class="kick">${T('LEBENSSTIL · ERGEBNISBERICHT')}</div><h1>${LOGO}${T('Lebensstil-Profil')}</h1></div></div>${berHTML(P,L[L.length-1],L)}</div>`,T('Lebensstil-Bericht {0}',P.n))}
    else{const sel={};$$('[data-vs]',ov).forEach(c=>sel[c.dataset.vs]=c.checked);if(!Object.values(sel).some(Boolean)){toast(T('Mindestens ein Protokoll wählen'));return}printDoc(paperHTML(sel,P0()),T('Oxivo Protokolle'))}return}});
  ov.addEventListener('input',e=>{setByPath(e.target);lsProg();dSave()});
  ov.addEventListener('change',async e=>{const t=e.target;setByPath(t);
   if(t.matches('[data-pick]')){const id=t.value;if(!id){ST.pid='';render();return}const D=load();if(!D.c[id]){const k=kunden().find(x=>x.id===id);ensure(D,id,k?k.n:id);save(D)}ST.pid=id;render();return}
   if(t.matches('[data-file]')&&ST.ed){for(const file of [...t.files]){try{const v=await shrink(file),id='i'+uid();await imgPut(id,v);ST.ed.img=(ST.ed.img||[]).concat([id])}catch(er){toast(String(er))}}render()}});
  if(!window.__lsKey){window.__lsKey=1;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#lsov')&&!$('#lsov').hidden){if($('#lsimg'))$('#lsimg').remove();else close()}})}}
 ov.hidden=false;document.documentElement.classList.add('ernon');render()}
function close(){const ov=$('#lsov');if(ov)ov.hidden=true;document.documentElement.classList.remove('ernon')}
function loadErn(){const go=()=>{close();window.oxErn&&window.oxErn.open()};if(window.oxErn){go();return}const s=document.createElement('script');s.src='ern.js?v=2';s.onload=go;document.head.appendChild(s)}
/* ---------- Kundenprofil: Lebensstil-Karte (Haken window.oxLsProf am Ende von profOpen, nur Admin) ---------- */
function openFor(pid,n){const D=load();ensure(D,pid,n);save(D);ST={pid,tab:'kunde',ed:null};open()}
function prof(ov,name){if(!ov||!ov.isConnected||ov.dataset.name!==name)return;const box=$('.lvbox',ov);if(!box)return;const old=$('.prls',box);if(old)old.remove();
 const nk=String(name||'').trim().toLowerCase();if(!nk)return;const k=kunden().find(x=>x.n.trim().toLowerCase()===nk),pid=k?k.id:null;if(!pid)return;
 const P=load().c[pid],L=P?P.ls.slice().sort((a,b)=>b.d.localeCompare(a.d)):[],r=L[0],R=r?lsEval(r.A):null,cnt=P?['ep','sp','st'].reduce((s,x)=>s+(P[x]||[]).length,0):0;
 const el=document.createElement('div');el.className='prls';el.style.cssText='border:1px solid var(--line,#ddd);border-radius:14px;padding:12px 14px;margin:14px 0';
 el.innerHTML=`<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="flex:1;min-width:0">${T('Lebensstil')}</b><span style="font-size:11px;font-weight:700;letter-spacing:.04em;opacity:.6">${T('VORSCHAU · NUR ADMIN')}</span></div>`+
  (R?`<div style="margin:8px 0 0;display:flex;flex-wrap:wrap;gap:4px 12px;font-size:13px">${R.map(x=>`<span style="display:inline-flex;align-items:center;gap:5px"><i style="display:inline-block;width:11px;height:11px;border-radius:50%;border:1px solid rgba(0,0,0,.25);background:${({g:'#2f855a',y:'#d69e2e',r:'#c0392b'})[x.a]||'transparent'}"></i>${E(x.l)}</span>`).join('')}</div><p style="margin:6px 0 0;font-size:12.5px;opacity:.75">${T('Stand Lebensstil {0}',dch(r.d))}${cnt?' · '+T('Vertiefte Protokolle')+': '+cnt:''}</p>`
   :`<p style="margin:6px 0 0;font-size:13px;opacity:.75">${T('Für {0} gibt es noch keinen Lebensstil-Fragebogen.',E(k.n))}</p>`)+
  `<div style="margin-top:10px"><button type="button" class="main" data-lsprof style="min-height:40px">${R?T('Lebensstil öffnen'):T('Jetzt erfassen')}</button></div>`;
 el.querySelector('[data-lsprof]').addEventListener('click',()=>openFor(pid,k.n));
 const ft=$('.prfoot',box);if(ft)box.insertBefore(el,ft);else box.appendChild(el)}
window.oxLsProf=prof;
function lsSum(n){const D=load(),q=String(n||'').trim().toLowerCase();const P=Object.values(D.c).find(c=>String(c.n||'').trim().toLowerCase()===q);if(!P||!P.ls||!P.ls.length)return null;const r=P.ls.slice().sort((a,b)=>b.d.localeCompare(a.d))[0],R=lsEval(r.A);return {d:r.d,dch:dch(r.d),rows:R.map(x=>({l:x.l,a:x.a})),plan:(r.plan||[]).filter(Boolean),rt:r.rt||'',rtch:dch(r.rt||''),pid:Object.keys(D.c).find(k=>D.c[k]===P)}}
window.oxLs={openFor,open,close,lsEval,epEval,spEval,stEval,paperHTML,LS1,PYR,T,lsSum};
})();
