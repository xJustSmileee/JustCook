// Zutaten: id|Name|Gruppe|0 = vegan, 1 = vegetarisch, 2 = Fleisch/Fisch
const ZUTATEN_ROH = `
salz|Salz|Grundzutaten|0
pfeffer|Pfeffer|Grundzutaten|0
oel|Öl|Grundzutaten|0
olivenoel|Olivenöl|Grundzutaten|0
essig|Essig|Grundzutaten|0
bruehe|Gemüsebrühe|Grundzutaten|0
tomatenmark|Tomatenmark|Grundzutaten|0
senf|Senf|Grundzutaten|0
ketchup|Ketchup|Grundzutaten|0
mayo|Mayonnaise|Grundzutaten|1
sojasosse|Sojasoße|Grundzutaten|0
mehl|Mehl|Backen|0
zucker|Zucker|Backen|0
brauner|Brauner Zucker|Backen|0
puderzucker|Puderzucker|Backen|0
vanillezucker|Vanillezucker|Backen|0
backpulver|Backpulver|Backen|0
natron|Natron|Backen|0
trockenhefe|Trockenhefe|Backen|0
staerke|Speisestärke|Backen|0
kakao|Backkakao|Backen|0
schoki|Zartbitterschokolade|Backen|0
puddingpulver|Vanillepuddingpulver|Backen|0
mandeln|Gemahlene Mandeln|Backen|0
nuesse|Nüsse|Backen|0
mandelnganz|Ganze Mandeln|Backen|0
haselnuesse|Ganze Haselnüsse|Backen|0
rosinen|Rosinen|Backen|0
griess|Weichweizengrieß|Backen|0
ei|Eier|Kühlschrank|1
milch|Milch|Kühlschrank|1
butter|Butter|Kühlschrank|1
margarine|Margarine (vegan)|Kühlschrank|0
hafermilch|Pflanzenmilch|Kühlschrank|0
buttermilch|Buttermilch|Kühlschrank|1
sahne|Sahne|Kühlschrank|1
schmand|Schmand|Kühlschrank|1
joghurt|Naturjoghurt|Kühlschrank|1
quark|Magerquark|Kühlschrank|1
skyr|Skyr|Kühlschrank|1
frischkaese|Frischkäse|Kühlschrank|1
reibekaese|Geriebener Käse|Kühlschrank|1
mozzarella|Mozzarella|Kühlschrank|1
feta|Feta|Kühlschrank|1
parmesan|Parmesan (oder veg. Hartkäse)|Kühlschrank|1
pesto|Basilikum-Pesto|Kühlschrank|1
tofu|Räuchertofu|Kühlschrank|0
kartoffel|Kartoffeln|Gemüse|0
zwiebel|Zwiebeln|Gemüse|0
knoblauch|Knoblauch|Gemüse|0
tomate|Tomaten|Gemüse|0
paprika|Paprika|Gemüse|0
karotte|Karotten|Gemüse|0
gurke|Salatgurke|Gemüse|0
zucchini|Zucchini|Gemüse|0
champignons|Champignons|Gemüse|0
spinat|Spinat|Gemüse|0
brokkoli|Brokkoli|Gemüse|0
kuerbis|Hokkaido-Kürbis|Gemüse|0
lauch|Lauch|Gemüse|0
salat|Blattsalat|Gemüse|0
ingwer|Ingwer|Gemüse|0
erbsen|Erbsen (TK)|Gemüse|0
banane|Bananen|Obst|0
apfel|Äpfel|Obst|0
zitrone|Zitronen|Obst|0
beeren|Beeren|Obst|0
heidelbeeren|Heidelbeeren|Obst|0
nudeln|Nudeln|Vorratsschrank|0
spaghetti|Spaghetti|Vorratsschrank|0
lasagneplatten|Lasagneplatten|Vorratsschrank|0
reis|Reis|Vorratsschrank|0
milchreis|Milchreis|Vorratsschrank|0
risottoreis|Risottoreis|Vorratsschrank|0
haferflocken|Haferflocken|Vorratsschrank|0
linsen|Rote Linsen|Vorratsschrank|0
kichererbsen|Kichererbsen (Dose)|Vorratsschrank|0
kidneybohnen|Kidneybohnen (Dose)|Vorratsschrank|0
mais|Mais (Dose)|Vorratsschrank|0
passata|Passierte Tomaten|Vorratsschrank|0
dosentomaten|Gehackte Tomaten (Dose)|Vorratsschrank|0
kokosmilch|Kokosmilch|Vorratsschrank|0
thunfisch|Thunfisch (Dose)|Vorratsschrank|2
oliven|Oliven|Vorratsschrank|0
apfelmus|Apfelmus|Vorratsschrank|0
erdnussbutter|Erdnussbutter|Vorratsschrank|0
honig|Honig|Vorratsschrank|1
ahornsirup|Ahornsirup|Vorratsschrank|0
proteinpulver|Proteinpulver (Vanille)|Vorratsschrank|1
sprudel|Sprudelwasser|Vorratsschrank|0
toast|Toastbrot|Brot & Teig|0
broetchen|Burger-Brötchen|Brot & Teig|0
altbrot|Altes Brötchen|Brot & Teig|0
paniermehl|Paniermehl|Brot & Teig|0
tortillas|Weizen-Tortillas|Brot & Teig|0
hack|Hackfleisch|Fleisch & Fisch|2
haehnchen|Hähnchenbrust|Fleisch & Fisch|2
schnitzel|Schweineschnitzel|Fleisch & Fisch|2
schinken|Kochschinken|Fleisch & Fisch|2
speck|Speckwürfel|Fleisch & Fisch|2
zimt|Zimt|Gewürze|0
paprikapulver|Paprikapulver|Gewürze|0
curry|Currypulver|Gewürze|0
kreuzkuemmel|Kreuzkümmel|Gewürze|0
muskat|Muskatnuss|Gewürze|0
oregano|Oregano|Gewürze|0
basilikum|Basilikum|Gewürze|0
petersilie|Petersilie|Gewürze|0
schnittlauch|Schnittlauch|Gewürze|0
chili|Chiliflocken|Gewürze|0
`;

// Zutaten aus Milch, für den Filter „Ohne Milchprodukte“ (Proteinpulver ist meistens aus Molke)
const MILCHIG = new Set(['milch', 'butter', 'buttermilch', 'sahne', 'schmand', 'joghurt', 'quark', 'skyr', 'frischkaese', 'reibekaese', 'mozzarella', 'feta', 'parmesan', 'pesto', 'proteinpulver']);

// Was man stattdessen nehmen kann (gleiche Menge)
const ERSATZ = {
  milch:['hafermilch'], hafermilch:['milch'], butter:['margarine'], margarine:['butter'],
  quark:['skyr'], skyr:['quark'], ahornsirup:['honig'], honig:['ahornsirup'],
  passata:['dosentomaten'], dosentomaten:['passata'], brauner:['zucker'], vanillezucker:['zucker'],
  nudeln:['spaghetti'], spaghetti:['nudeln'], oel:['olivenoel'], olivenoel:['oel'],
  schinken:['speck'], speck:['schinken'], beeren:['heidelbeeren'], heidelbeeren:['beeren'],
  nuesse:['haselnuesse', 'mandelnganz'], sahne:['schmand'], schmand:['sahne']
};

// @Gericht: id|Name|k = kochen, b = backen|Zeichen
// #Rezept:  id|Name|Minuten|Menge|Einheit|Kurztext
// *Zutaten: id Menge Einheit; … („?“ davor = nur wenn man mag)
// Danach eine Zeile pro Schritt
const REZEPTE_ROH = `
@pancakes|Pancakes|kb|🥞
#pc-klassisch|Klassische Pancakes|20|8|Stück|Die amerikanischen, außen goldbraun, innen weich
*mehl 200 g;backpulver 2 TL;zucker 2 EL;salz 1 Prise;ei 2;milch 200 ml;butter 30 g;?ahornsirup
Mehl, Backpulver, Zucker und Salz in einer Schüssel mischen.
Butter schmelzen. Mit Eiern und Milch verquirlen und nur kurz unter das Mehl rühren. Kleine Klümpchen sind gut.
Teig 5 Minuten stehen lassen.
Pfanne mit wenig Butter auf mittlere Hitze bringen. Pro Pancake eine kleine Kelle Teig hineingeben.
Wenden, sobald oben Bläschen aufgehen. Nach etwa 1 Minute sind sie fertig.
#pc-buttermilch|Buttermilch-Pancakes|20|8|Stück|Besonders dick und fluffig
*mehl 220 g;backpulver 1 TL;natron 0.5 TL;zucker 2 EL;salz 1 Prise;ei 1;buttermilch 300 ml;butter 30 g;?heidelbeeren 100 g
Mehl, Backpulver, Natron, Zucker und Salz mischen.
Butter schmelzen und mit Ei und Buttermilch verrühren.
Beides kurz zusammenrühren, der Teig darf dick sein. Nicht lange stehen lassen.
In wenig Butter bei mittlerer Hitze backen. Wenn du magst, Heidelbeeren auf den rohen Teig in der Pfanne streuen.
Wenden, sobald sich Bläschen zeigen, und fertig backen.
#pc-banane|Bananen-Pancakes ohne Mehl|10|6|Stück|Nur 2 Zutaten, ohne Zucker
*banane 1;ei 2;?zimt 1 Prise;?beeren 1 Handvoll
Die reife Banane mit einer Gabel ganz fein zerdrücken.
Eier dazugeben und gut verquirlen. Mit Zimt würzen, wenn du magst.
Kleine Kleckse in eine leicht gefettete Pfanne geben. Klein lassen, sonst reißen sie beim Wenden.
Bei niedriger bis mittlerer Hitze 2 Minuten backen, vorsichtig wenden und 1 Minute weiterbacken.
#pc-vegan|Vegane Pancakes|20|8|Stück|Ohne Ei und ohne Milch
*mehl 200 g;backpulver 1 EL;zucker 2 EL;salz 1 Prise;hafermilch 250 ml;oel 2 EL;essig 1 EL;?ahornsirup
Pflanzenmilch mit Essig verrühren und 5 Minuten stehen lassen.
Mehl, Backpulver, Zucker und Salz mischen.
Pflanzenmilch und Öl dazugeben und nur kurz verrühren.
Pfanne leicht ölen und die Pancakes bei mittlerer Hitze backen. Wenden, wenn oben Bläschen aufgehen.
#pc-sprudel|Sprudel-Pancakes ohne Milch|20|8|Stück|Fluffig, ganz ohne Milch und Pflanzenmilch
*mehl 200 g;backpulver 2 TL;zucker 2 EL;salz 1 Prise;ei 2;sprudel 180 ml;oel 2 EL;?ahornsirup
Mehl, Backpulver, Zucker und Salz in einer Schüssel mischen.
Eier und Öl verquirlen und dazugeben.
Sprudelwasser zuletzt dazugießen und nur kurz unterrühren, damit die Bläschen im Teig bleiben. Kleine Klümpchen sind gut.
Den Teig gleich verwenden. Pro Pancake eine kleine Kelle in eine leicht geölte Pfanne geben und bei mittlerer Hitze backen.
Wenden, sobald oben Bläschen aufgehen. Nach etwa 1 Minute sind sie fertig.
#pc-hafer|Haferflocken-Pancakes|15|6|Stück|Ohne Mehl, machen lange satt
*haferflocken 100 g;banane 1;ei 2;milch 80 ml;backpulver 1 TL;?zimt 0.5 TL
Haferflocken im Mixer zu Mehl mahlen.
Alle anderen Zutaten dazugeben und glatt mixen.
10 Minuten quellen lassen, wenn du Zeit hast.
In einer leicht gefetteten Pfanne bei mittlerer Hitze von jeder Seite etwa 2 Minuten backen.
#pc-quark|Quark-Pancakes|15|6|Stück|Saftig und mit viel Eiweiß
*quark 250 g;ei 2;mehl 80 g;backpulver 1 TL;zucker 1 EL;?beeren 1 Handvoll
Quark, Eier und Zucker glatt rühren.
Mehl und Backpulver mischen und unterrühren. Der Teig ist recht dick.
Kleine Häufchen in eine gefettete Pfanne setzen und etwas flach drücken.
Bei mittlerer bis niedriger Hitze pro Seite etwa 3 Minuten backen.
#pc-protein|Protein-Pancakes|15|6|Stück|Mit Proteinpulver
*proteinpulver 30 g;haferflocken 50 g;ei 2;skyr 100 g;milch 50 ml;backpulver 1 TL
Haferflocken fein mahlen.
Mit allen anderen Zutaten zu einem dicken Teig mixen. Ist er zu fest, etwas mehr Milch nehmen.
Bei niedriger bis mittlerer Hitze backen, denn Proteinpulver wird schnell dunkel. Pro Seite etwa 2 Minuten.
#pc-schoko|Schoko-Pancakes|20|8|Stück|Mit Kakao und Schokostückchen
*mehl 170 g;kakao 30 g;backpulver 2 TL;zucker 3 EL;ei 2;milch 230 ml;butter 30 g;?schoki 50 g
Mehl, Kakao, Backpulver und Zucker mischen.
Butter schmelzen, mit Eiern und Milch verquirlen und unterrühren.
Schokolade hacken und unterheben, wenn du magst.
Bei mittlerer bis niedriger Hitze backen. Weil der Teig dunkel ist, auf die Bläschen achten und nicht auf die Farbe.
#pc-herzhaft|Herzhafte Käse-Pancakes|20|8|Stück|Mit Käse und Schinken statt Sirup
*mehl 200 g;backpulver 2 TL;salz 0.5 TL;ei 2;milch 220 ml;reibekaese 100 g;schinken 80 g;?schnittlauch 1 EL
Schinken klein würfeln.
Mehl, Backpulver und Salz mischen. Eier und Milch unterrühren.
Käse, Schinken und Schnittlauch unterheben.
In etwas Öl bei mittlerer Hitze pro Seite etwa 2 bis 3 Minuten goldbraun backen.

@pfannkuchen|Pfannkuchen & Crêpes|kb|🫓
#pf-klassisch|Klassische Pfannkuchen|25|6|Stück|Dünn und groß, wie bei Oma
*mehl 250 g;ei 3;milch 500 ml;salz 1 Prise;butter 20 g;?apfelmus
Mehl und Salz mit der Hälfte der Milch glatt rühren.
Eier und restliche Milch unterrühren. Teig 15 Minuten ruhen lassen.
Etwas Butter in der Pfanne erhitzen, eine Kelle Teig hineingeben und die Pfanne schwenken.
Von beiden Seiten goldbraun backen.
#pf-crepes|Crêpes|30|10|Stück|Hauchdünn
*mehl 200 g;ei 3;milch 450 ml;butter 40 g;zucker 1 EL;salz 1 Prise
Butter schmelzen. Alle Zutaten zu einem glatten, sehr flüssigen Teig verrühren.
Mindestens 15 Minuten ruhen lassen.
Pfanne dünn einfetten. Wenig Teig hineingeben und sofort durch Schwenken verteilen.
Etwa 1 Minute backen, wenden und noch 30 Sekunden backen.
#pf-vegan|Vegane Pfannkuchen mit Sprudel|20|5|Stück|Ohne Ei und Milch
*mehl 250 g;hafermilch 300 ml;sprudel 200 ml;salz 1 Prise;zucker 1 EL;oel 2 EL
Mehl, Zucker und Salz mit der Pflanzenmilch glatt rühren.
Sprudelwasser zuletzt vorsichtig unterrühren.
In heißem Öl dünne Pfannkuchen backen. Erst wenden, wenn die Oberseite ganz trocken aussieht.
#pf-spinat|Pfannkuchen mit Spinat und Feta|35|4|Stück|Herzhaft gefüllt
*mehl 150 g;ei 2;milch 300 ml;salz 1 Prise;spinat 300 g;feta 150 g;knoblauch 1 Zehe;oel 2 EL
Mehl, Eier, Milch und Salz verrühren und kurz ruhen lassen.
Knoblauch hacken und in etwas Öl anbraten. Spinat dazugeben, bis er zusammenfällt. Flüssigkeit abgießen.
Feta zum Spinat bröseln.
Vier Pfannkuchen im restlichen Öl backen, füllen und einrollen.
#pf-kaiser|Kaiserschmarrn|30|2|Portionen|Süß, luftig und zerrupft
*ei 4;mehl 130 g;milch 200 ml;zucker 2 EL;salz 1 Prise;butter 40 g;?rosinen 40 g;?puderzucker 1 EL;?apfelmus
Eier trennen. Eiweiß mit Salz steif schlagen.
Eigelb, Zucker, Milch und Mehl glatt rühren. Eischnee vorsichtig unterheben.
Butter in einer großen Pfanne schmelzen, Teig hineingeben und Rosinen darüberstreuen.
Mit Deckel bei mittlerer bis niedriger Hitze etwa 5 Minuten stocken lassen. Vierteln, wenden und fertig backen.
In Stücke reißen, kurz weiterbraten und mit Puderzucker bestäuben.

@waffeln|Waffeln|b|🧇
#wa-klassisch|Klassische Waffeln|30|8|Stück|Weich und buttrig
*butter 125 g;zucker 100 g;vanillezucker 1 Päckchen;ei 3;mehl 250 g;backpulver 1 TL;milch 200 ml;?puderzucker
Weiche Butter mit Zucker und Vanillezucker cremig rühren.
Eier einzeln unterrühren.
Mehl und Backpulver mischen und abwechselnd mit der Milch unterrühren.
Waffeleisen vorheizen, leicht einfetten und die Waffeln goldbraun backen.
#wa-vegan|Vegane Waffeln|25|6|Stück|Ohne Ei und Milch
*mehl 250 g;backpulver 2 TL;zucker 60 g;salz 1 Prise;hafermilch 330 ml;oel 5 EL
Mehl, Backpulver, Zucker und Salz mischen.
Pflanzenmilch und Öl dazugeben und kurz verrühren.
Waffeleisen gut einfetten und die Waffeln etwas länger backen, bis kaum noch Dampf aufsteigt.
#wa-hafer|Hafer-Bananen-Waffeln|20|4|Stück|Ohne Zucker und Mehl
*haferflocken 150 g;banane 2;ei 2;milch 150 ml;backpulver 1 TL
Alles im Mixer glatt mixen.
10 Minuten quellen lassen.
Waffeleisen gut einfetten und die Waffeln goldbraun backen. Nicht zu früh öffnen.
#wa-herzhaft|Kartoffel-Käse-Waffeln|35|6|Stück|Herzhaft und knusprig
*kartoffel 500 g;zwiebel 1;ei 2;mehl 80 g;reibekaese 80 g;salz 1 TL;pfeffer 1 Prise;?schmand
Kartoffeln schälen und fein reiben. In einem Tuch kräftig ausdrücken.
Zwiebel fein reiben und mit Eiern, Mehl, Käse, Salz und Pfeffer unter die Kartoffeln mischen.
Waffeleisen gut einfetten, Masse flach verteilen und 5 bis 7 Minuten knusprig backen.

@muffins|Muffins|b|🧁
#mu-schoko|Schoko-Muffins|35|12|Stück|Saftig mit Schokostücken
*mehl 250 g;kakao 40 g;backpulver 2 TL;zucker 150 g;ei 2;milch 250 ml;oel 100 ml;schoki 100 g
Ofen auf 180 °C Ober-/Unterhitze vorheizen. Muffinblech mit Förmchen auslegen.
Mehl, Kakao, Backpulver und Zucker mischen. Schokolade hacken.
Eier, Milch und Öl verquirlen und kurz unterrühren. Schokolade unterheben.
In die Förmchen füllen und 20 bis 25 Minuten backen.
#mu-blau|Heidelbeer-Muffins|35|12|Stück|Fruchtig und locker
*mehl 280 g;backpulver 2 TL;zucker 120 g;ei 2;joghurt 200 g;oel 100 ml;milch 50 ml;heidelbeeren 200 g
Ofen auf 180 °C Ober-/Unterhitze vorheizen.
Mehl, Backpulver und Zucker mischen.
Eier, Joghurt, Öl und Milch verrühren und kurz mit dem Mehl vermengen.
Heidelbeeren unterheben. In Förmchen füllen und etwa 25 Minuten backen.
#mu-banane|Vegane Bananen-Muffins|35|12|Stück|Für überreife Bananen
*banane 3;mehl 250 g;backpulver 2 TL;natron 0.5 TL;zucker 80 g;hafermilch 100 ml;oel 80 ml;?nuesse 60 g
Ofen auf 180 °C Ober-/Unterhitze vorheizen.
Bananen fein zerdrücken. Pflanzenmilch und Öl unterrühren.
Mehl, Backpulver, Natron und Zucker mischen und kurz unterheben.
In Förmchen füllen und 20 bis 25 Minuten backen.
#mu-herzhaft|Pizza-Muffins|35|12|Stück|Herzhaft, gut zum Mitnehmen
*mehl 250 g;backpulver 1 Päckchen;salz 1 TL;ei 2;milch 200 ml;oel 80 ml;paprika 1;reibekaese 120 g;?schinken 80 g;oregano 1 TL
Ofen auf 180 °C Ober-/Unterhitze vorheizen.
Paprika und Schinken klein würfeln.
Mehl, Backpulver, Salz und Oregano mischen. Eier, Milch und Öl kurz unterrühren.
Paprika, Käse und Schinken unterheben. In Förmchen füllen und etwa 25 Minuten backen.

@kekse|Kekse & Plätzchen|b|🍪
#ke-choc|Chocolate-Chip-Cookies|30|16|Stück|Außen knusprig, innen weich
*butter 125 g;brauner 100 g;zucker 50 g;ei 1;mehl 200 g;natron 0.5 TL;salz 1 Prise;schoki 150 g
Weiche Butter mit beiden Zuckersorten cremig rühren. Ei unterrühren.
Mehl, Natron und Salz mischen und kurz unterrühren. Gehackte Schokolade unterheben.
Teig 30 Minuten kühlen. Das macht die Cookies dicker, geht aber auch ohne.
Ofen auf 180 °C Ober-/Unterhitze vorheizen. Kugeln mit viel Abstand aufs Blech setzen.
10 bis 12 Minuten backen. Sie sind noch weich und werden beim Abkühlen fest.
#ke-butter|Butterplätzchen|60|40|Stück|Zum Ausstechen
*mehl 300 g;butter 200 g;zucker 100 g;vanillezucker 1 Päckchen;ei 1;salz 1 Prise;?puderzucker 100 g
Alle Zutaten rasch zu einem glatten Teig kneten. 30 Minuten in den Kühlschrank legen.
Ofen auf 180 °C Ober-/Unterhitze vorheizen.
Teig auf etwas Mehl etwa 4 mm dick ausrollen und ausstechen.
8 bis 10 Minuten backen, bis die Ränder leicht golden sind. Abgekühlt verzieren.
#ke-karamell|Karamell-Butterplätzchen|60|50|Stück|Weihnachtskekse mit braunem Zucker, Teig über Nacht kühlen
*mehl 300 g;butter 200 g;brauner 80 g;zucker 40 g;vanillezucker 1 Päckchen;ei 1;zimt 1 TL;salz 1 Prise;?puderzucker 150 g;?schoki
Mehl, beide Zuckersorten, Vanillezucker, Zimt und Salz mischen. Feiner brauner Zucker klappt am besten.
Kalte Butter in kleine Würfel schneiden, mit dem Ei dazugeben und zügig zu einem glatten Teig verkneten.
Teig zu einer 2 bis 3 cm dicken Platte formen, einwickeln und über Nacht in den Kühlschrank legen.
Am nächsten Tag 15 bis 20 Minuten bei Zimmertemperatur liegen lassen. Bröckelt er beim Ausrollen, noch etwas warten und kein Wasser dazugeben.
Portionsweise auf wenig Mehl 4 bis 5 mm dick ausrollen und ausstechen. Auf ein Blech mit Backpapier legen und noch einmal 15 Minuten kalt stellen.
Ofen auf 175 °C Ober-/Unterhitze oder 155 °C Umluft vorheizen. 9 bis 12 Minuten backen, bis die Ränder leicht goldbraun sind.
Ganz abkühlen lassen und nach Lust verzieren, zum Beispiel mit Zuckerguss oder geschmolzener Schokolade.
#ke-hafer|Hafer-Bananen-Kekse|25|12|Stück|Aus 2 Zutaten, ohne Zucker und vegan
*banane 2;haferflocken 150 g;?rosinen 40 g;?schoki 40 g;?zimt 0.5 TL
Ofen auf 180 °C Ober-/Unterhitze vorheizen.
Reife Bananen zerdrücken und mit den Haferflocken mischen. Nach Wunsch Rosinen, Schokolade oder Zimt dazugeben.
Kleine Häufchen aufs Backblech setzen und flach drücken.
12 bis 15 Minuten backen.
#ke-erdnuss|Erdnussbutter-Kekse ohne Mehl|20|14|Stück|Nur 3 Zutaten
*erdnussbutter 250 g;zucker 120 g;ei 1;?salz 1 Prise
Ofen auf 180 °C Ober-/Unterhitze vorheizen.
Alles gut verrühren.
Kugeln formen, aufs Blech setzen und mit einer Gabel flach drücken.
Etwa 10 Minuten backen und ganz auskühlen lassen, sonst zerbrechen sie.

@gebrannt|Gebrannte Nüsse|kb|🌰
#gn-mandel|Gebrannte Mandeln|20|4|Portionen|Wie vom Weihnachtsmarkt
*mandelnganz 200 g;zucker 150 g;vanillezucker 1 Päckchen;zimt 1 TL;wasser 100 ml;?salz 1 Prise
Ein Backblech mit Backpapier auslegen. Die Mandeln behalten ihre braune Haut.
Wasser, Zucker, Vanillezucker und Zimt in einer großen beschichteten Pfanne aufkochen.
Mandeln dazugeben und bei mittlerer bis hoher Hitze ständig rühren, bis das Wasser verkocht ist und der Zucker trocken und krümelig wird.
Hitze etwas kleiner stellen und weiterrühren, bis der Zucker wieder schmilzt und die Mandeln glänzen. Vorsicht, der Zucker ist sehr heiß!
Sofort aufs Backpapier geben und mit zwei Gabeln auseinanderziehen.
Ganz abkühlen lassen, erst dann werden sie knackig.
#gn-hasel|Gebrannte Haselnüsse|25|4|Portionen|Knackig und schön nussig
*haselnuesse 200 g;zucker 150 g;vanillezucker 1 Päckchen;zimt 1 TL;wasser 100 ml;?salz 1 Prise
Haselnüsse in einer Pfanne ohne Fett 5 Minuten bei mittlerer Hitze rösten. In einem Küchentuch aneinanderreiben, damit sich lose Haut löst.
Ein Backblech mit Backpapier auslegen.
Wasser, Zucker, Vanillezucker und Zimt in einer großen beschichteten Pfanne aufkochen.
Haselnüsse dazugeben und bei mittlerer bis hoher Hitze ständig rühren, bis das Wasser verkocht ist und der Zucker trocken und krümelig wird.
Hitze etwas kleiner stellen und weiterrühren, bis der Zucker wieder schmilzt und die Nüsse glänzen. Vorsicht, der Zucker ist sehr heiß!
Sofort aufs Backpapier geben, mit zwei Gabeln trennen und ganz abkühlen lassen.
#gn-braun|Gebrannte Nüsse mit braunem Zucker|20|4|Portionen|Kräftig karamellig, mit deinen Lieblingsnüssen
*nuesse 200 g;brauner 130 g;vanillezucker 1 Päckchen;zimt 1 TL;wasser 80 ml;?salz 1 Prise
Ein Backblech mit Backpapier auslegen. Es passen Mandeln, Haselnüsse, Walnüsse, Cashews oder eine Mischung, am besten ungesalzen.
Wasser, braunen Zucker, Vanillezucker, Zimt und Salz in einer großen beschichteten Pfanne aufkochen.
Nüsse dazugeben und bei mittlerer Hitze ständig rühren, bis das Wasser verkocht ist und der Zucker krümelig an den Nüssen klebt.
Bei etwas kleinerer Hitze weiterrühren, bis der Zucker wieder schmilzt und glänzt. Brauner Zucker ist von Anfang an dunkel, achte deshalb auf den Geruch: Riecht es bitter, sofort vom Herd nehmen.
Sofort aufs Backpapier geben und mit zwei Gabeln trennen. Vorsicht, der Zucker ist sehr heiß!
Ganz abkühlen lassen, erst dann werden sie knackig.

@kuchen|Kuchen|b|🍰
#ku-marmor|Marmorkuchen|75|12|Stücke|Der Klassiker
*butter 250 g;zucker 200 g;vanillezucker 1 Päckchen;ei 4;mehl 400 g;backpulver 1 Päckchen;milch 150 ml;kakao 30 g
Ofen auf 180 °C Ober-/Unterhitze vorheizen. Kastenform oder Gugelhupfform einfetten.
Weiche Butter mit Zucker und Vanillezucker cremig rühren. Eier einzeln unterrühren.
Mehl und Backpulver mischen und abwechselnd mit 120 ml Milch unterrühren.
Zwei Drittel des Teigs in die Form geben. In den Rest Kakao und die übrige Milch rühren.
Dunklen Teig daraufgeben und mit einer Gabel durchziehen.
50 bis 60 Minuten backen. Mit einem Holzstäbchen prüfen, ob noch Teig kleben bleibt.
#ku-apfel|Versunkener Apfelkuchen|65|12|Stücke|Saftig und einfach
*apfel 4;butter 125 g;zucker 125 g;ei 3;mehl 200 g;backpulver 2 TL;milch 3 EL;?zimt 1 TL
Ofen auf 180 °C Ober-/Unterhitze vorheizen. Springform (26 cm) einfetten.
Äpfel schälen, vierteln, entkernen und oben mehrfach einschneiden.
Weiche Butter und Zucker cremig rühren, Eier unterrühren. Mehl, Backpulver und Milch dazugeben.
Teig in die Form streichen und die Äpfel daraufsetzen. Mit Zimt bestreuen.
40 bis 45 Minuten backen.
#ku-zitrone|Zitronenkuchen|60|12|Stücke|Frisch, mit Zuckerguss
*butter 200 g;zucker 180 g;ei 4;mehl 250 g;backpulver 2 TL;zitrone 2;puderzucker 150 g
Ofen auf 175 °C Ober-/Unterhitze vorheizen. Kastenform einfetten.
Schale von einer Bio-Zitrone abreiben, beide auspressen.
Butter und Zucker cremig rühren, Eier einzeln unterrühren. Schale und 4 EL Saft dazugeben.
Mehl und Backpulver kurz unterrühren. 45 bis 50 Minuten backen.
Puderzucker mit etwa 3 EL Saft verrühren und auf dem abgekühlten Kuchen verteilen.
#ku-brownies|Brownies|40|16|Stücke|Weich und sehr schokoladig
*schoki 200 g;butter 150 g;zucker 180 g;ei 3;mehl 100 g;kakao 20 g;salz 1 Prise;?nuesse 80 g
Ofen auf 180 °C Ober-/Unterhitze vorheizen. Eine Form (etwa 20 × 25 cm) mit Backpapier auslegen.
Schokolade und Butter vorsichtig schmelzen und etwas abkühlen lassen.
Zucker und Eier unterrühren. Mehl, Kakao und Salz kurz unterheben, Nüsse nach Wunsch dazugeben.
20 bis 25 Minuten backen. Innen sollen sie noch feucht sein.
#ku-kaese|Käsekuchen ohne Boden|75|12|Stücke|Cremig und schnell gerührt
*quark 1000 g;ei 4;zucker 180 g;butter 100 g;puddingpulver 1 Päckchen;griess 3 EL;zitrone 0.5;?vanillezucker 1 Päckchen
Ofen auf 170 °C Ober-/Unterhitze vorheizen. Springform einfetten.
Weiche Butter, Zucker und Eier cremig rühren. Zitrone auspressen.
Quark, Puddingpulver, Grieß und Zitronensaft unterrühren.
In die Form füllen und etwa 60 Minuten backen.
Im ausgeschalteten Ofen bei leicht geöffneter Tür auskühlen lassen, damit er nicht einfällt.
#ku-tasse|Tassenkuchen aus der Mikrowelle|5|1|Tasse|Wenn es schnell gehen muss
*mehl 4 EL;zucker 2 EL;kakao 1 EL;backpulver 0.25 TL;milch 4 EL;oel 2 EL;?schoki 20 g
Alles in einer großen Tasse glatt rühren. Sie darf höchstens halb voll sein.
Schokolade in die Mitte drücken, wenn du magst.
Bei 700 Watt 60 bis 90 Sekunden in die Mikrowelle stellen. Vorsicht, sehr heiß!
#ku-karotte|Karottenkuchen|65|12|Stücke|Saftig mit Nüssen
*karotte 300 g;zucker 170 g;ei 4;oel 150 ml;mehl 220 g;mandeln 100 g;backpulver 1 Päckchen;zimt 1 TL;?frischkaese 200 g;?puderzucker 60 g
Ofen auf 180 °C Ober-/Unterhitze vorheizen. Form einfetten. Karotten fein raspeln.
Eier und Zucker schaumig schlagen, Öl unterrühren.
Mehl, Mandeln, Backpulver und Zimt mischen und kurz unterrühren. Karotten unterheben.
45 bis 50 Minuten backen. Nach dem Auskühlen mit Frischkäse und Puderzucker bestreichen, wenn du magst.

@brot|Brot & Brötchen|b|🍞
#br-topf|Brot ohne Kneten|60|1|Brot|Rührt sich abends in 5 Minuten, wartet dann über Nacht
*mehl 500 g;trockenhefe 0.5 TL;salz 2 TL;wasser 370 ml
Mehl, Hefe und Salz mischen. Lauwarmes Wasser mit einem Löffel unterrühren, bis kein Mehl mehr zu sehen ist.
Abgedeckt 12 bis 18 Stunden bei Zimmertemperatur stehen lassen.
Ofen mit einem ofenfesten Topf samt Deckel auf 230 °C vorheizen.
Teig auf Mehl kurz falten und zu einer Kugel formen. Auf Backpapier in den heißen Topf heben.
30 Minuten mit Deckel und 15 Minuten ohne Deckel backen.
#br-quark|Schnelle Quarkbrötchen|30|8|Stück|Ohne Hefe, ohne Wartezeit
*quark 250 g;ei 1;mehl 250 g;backpulver 1 Päckchen;salz 1 TL;?zucker 1 EL
Ofen auf 180 °C Ober-/Unterhitze vorheizen.
Quark, Ei und Salz verrühren. Mehl und Backpulver dazugeben und verkneten.
Mit feuchten Händen 8 Brötchen formen und aufs Blech setzen.
Etwa 20 Minuten goldbraun backen.
#br-fladen|Fladenbrot aus der Pfanne|25|6|Stück|Mit Joghurt, ganz ohne Ofen
*mehl 250 g;backpulver 2 TL;salz 1 TL;joghurt 250 g;?oel 1 EL
Alles zu einem weichen Teig verkneten. Klebt er, etwas mehr Mehl nehmen.
In 6 Stücke teilen und dünn ausrollen.
In einer heißen Pfanne ohne Fett pro Seite 2 bis 3 Minuten backen, bis braune Flecken kommen.
#br-banane|Bananenbrot|65|10|Scheiben|Saftig, für sehr reife Bananen
*banane 3;butter 80 g;zucker 100 g;ei 2;mehl 220 g;backpulver 2 TL;salz 1 Prise;?nuesse 80 g;?zimt 1 TL
Ofen auf 180 °C Ober-/Unterhitze vorheizen. Kastenform einfetten.
Bananen zerdrücken. Butter schmelzen und mit Zucker und Eiern unterrühren.
Mehl, Backpulver, Salz und Zimt kurz unterheben, Nüsse nach Wunsch dazugeben.
50 bis 55 Minuten backen. Wird es oben zu dunkel, mit Backpapier abdecken.

@pizza|Pizza|kb|🍕
#pi-hefe|Pizza Margherita|100|2|Pizzen|Mit selbst gemachtem Hefeteig
*mehl 400 g;trockenhefe 1 TL;salz 2 TL;wasser 250 ml;olivenoel 2 EL;passata 200 g;mozzarella 250 g;oregano 1 TL;?basilikum
Mehl, Hefe und Salz mischen. Lauwarmes Wasser und Öl dazugeben und 8 Minuten kneten.
Abgedeckt an einem warmen Ort etwa 60 Minuten gehen lassen.
Ofen mit Blech auf 250 °C vorheizen.
Teig teilen und dünn ausziehen. Mit gewürzter Tomate bestreichen und mit Mozzarella belegen.
Nacheinander 8 bis 12 Minuten backen. Mit Basilikum servieren.
#pi-quark|Blitz-Pizza mit Quark-Öl-Teig|40|1|Blech|Ohne Hefe und Wartezeit
*quark 200 g;oel 80 ml;milch 80 ml;mehl 400 g;backpulver 1 Päckchen;salz 1 TL;passata 200 g;reibekaese 200 g;oregano 1 TL;?schinken 100 g;?champignons 100 g
Ofen auf 200 °C Ober-/Unterhitze vorheizen.
Quark, Öl, Milch und Salz verrühren. Mehl und Backpulver unterkneten.
Teig auf einem Blech mit Backpapier ausrollen.
Mit gewürzter Tomate bestreichen, belegen und mit Käse bestreuen.
20 bis 25 Minuten backen.
#pi-tortilla|Tortilla-Pizza|12|2|Stück|Hauchdünn und in Minuten fertig
*tortillas 2;passata 6 EL;reibekaese 100 g;oregano 1 TL;?schinken 50 g;?mais
Ofen auf 200 °C Ober-/Unterhitze vorheizen.
Tortillas auf ein Blech legen und mit gewürzter Tomate bestreichen.
Nach Lust belegen, Käse darüberstreuen.
6 bis 8 Minuten backen, bis der Rand knusprig ist.
#pi-toast|Pizza-Toast|15|4|Scheiben|Für den kleinen Hunger
*toast 4 Scheiben;tomatenmark 2 EL;tomate 2;reibekaese 100 g;oregano 1 TL;olivenoel 1 EL
Ofen auf 200 °C Ober-/Unterhitze vorheizen.
Tomatenmark mit Öl und Oregano verrühren und auf den Toast streichen.
Tomaten in Scheiben darauflegen und mit Käse bestreuen.
8 bis 10 Minuten überbacken.

@nudeln|Nudelgerichte|k|🍝
#nu-tomate|Nudeln mit Tomatensoße|25|3|Portionen|Einfach und immer gut
*nudeln 300 g;passata 500 g;zwiebel 1;knoblauch 2 Zehen;olivenoel 2 EL;salz 1 TL;zucker 1 Prise;?basilikum;?parmesan
Zwiebel und Knoblauch fein hacken und in Öl glasig braten.
Tomaten dazugeben, mit Salz, Pfeffer und Zucker würzen und 15 Minuten köcheln lassen.
Nudeln in Salzwasser nach Packung kochen.
Mit der Soße mischen und mit Basilikum oder Käse servieren.
#nu-carbonara|Spaghetti Carbonara|25|3|Portionen|Cremig ganz ohne Sahne
*spaghetti 300 g;speck 150 g;ei 3;parmesan 80 g;pfeffer 1 TL
Spaghetti in Salzwasser bissfest kochen. Eine Tasse Kochwasser aufheben.
Speck in einer großen Pfanne knusprig braten.
Eier, geriebenen Käse und viel Pfeffer verquirlen.
Pfanne vom Herd nehmen. Nudeln hineingeben, dann die Eier und etwas Kochwasser zügig unterrühren, damit eine cremige Soße entsteht.
Sofort essen.
#nu-bolo|Spaghetti Bolognese|50|4|Portionen|Kräftige Hackfleischsoße
*spaghetti 400 g;hack 400 g;zwiebel 1;karotte 1;knoblauch 2 Zehen;tomatenmark 2 EL;dosentomaten 2 Dosen;oel 2 EL;oregano 1 TL;?parmesan
Zwiebel, Karotte und Knoblauch fein würfeln.
Hackfleisch in Öl kräftig anbraten, bis es braun und ganz durch ist. Gemüse mitbraten.
Tomatenmark kurz mitrösten. Tomaten und Oregano dazugeben, mit Salz und Pfeffer würzen.
Mindestens 30 Minuten leise köcheln lassen.
Spaghetti kochen und mit der Soße servieren.
#nu-linsen|Linsen-Bolognese|35|4|Portionen|Die vegane Variante
*spaghetti 400 g;linsen 200 g;zwiebel 1;karotte 1;knoblauch 2 Zehen;tomatenmark 2 EL;dosentomaten 2 Dosen;bruehe 200 ml;oel 2 EL;oregano 1 TL
Zwiebel, Karotte und Knoblauch fein würfeln und in Öl anbraten.
Tomatenmark kurz mitrösten.
Linsen, Tomaten, Brühe und Oregano dazugeben und 15 bis 20 Minuten köcheln lassen.
Mit Salz und Pfeffer abschmecken. Mit gekochten Spaghetti servieren.
#nu-aglio|Spaghetti Aglio e Olio|15|2|Portionen|Knoblauch, Öl und etwas Chili
*spaghetti 250 g;knoblauch 4 Zehen;olivenoel 5 EL;chili 0.5 TL;?petersilie;?parmesan
Spaghetti in Salzwasser bissfest kochen. Eine Tasse Kochwasser aufheben.
Knoblauch in dünne Scheiben schneiden und im Öl bei niedriger Hitze goldgelb werden lassen. Dunkel wird er bitter.
Chili dazugeben. Nudeln und etwas Kochwasser unterschwenken.
Mit Petersilie bestreuen.
#nu-schinken|Schinken-Sahne-Nudeln|20|3|Portionen|Cremig und schnell
*nudeln 300 g;schinken 150 g;sahne 200 ml;zwiebel 1;butter 1 EL;?erbsen 100 g;?muskat 1 Prise;?parmesan
Nudeln in Salzwasser kochen.
Zwiebel fein würfeln und mit dem Schinken in Butter anbraten.
Sahne und Erbsen dazugeben und 5 Minuten köcheln lassen. Mit Salz, Pfeffer und Muskat würzen.
Nudeln unterheben.
#nu-pesto|Pesto-Nudeln|15|2|Portionen|Wenn es ganz schnell gehen soll
*nudeln 250 g;pesto 4 EL;?tomate 2;?parmesan
Nudeln in Salzwasser kochen. Etwas Kochwasser aufheben.
Pesto mit 3 EL Kochwasser verrühren und die Nudeln darin schwenken. Pesto nicht mitkochen.
Tomatenstücke unterheben, wenn du magst.
#nu-thunfisch|Thunfisch-Nudeln|25|3|Portionen|Aus dem Vorratsschrank
*nudeln 300 g;thunfisch 1 Dose;dosentomaten 1 Dose;zwiebel 1;knoblauch 1 Zehe;olivenoel 2 EL;?oliven;?chili 1 Prise
Zwiebel und Knoblauch hacken und in Öl anbraten.
Tomaten dazugeben und 10 Minuten köcheln lassen.
Thunfisch abtropfen lassen und in der Soße erwärmen. Mit Salz und Pfeffer würzen.
Mit gekochten Nudeln mischen.

@auflauf|Aufläufe|kb|🥘
#au-nudel|Nudelauflauf|50|4|Portionen|Mit Schinken und Käse
*nudeln 350 g;schinken 150 g;sahne 200 ml;milch 150 ml;ei 2;reibekaese 200 g;?erbsen 150 g;?muskat 1 Prise
Ofen auf 180 °C Ober-/Unterhitze vorheizen. Nudeln 2 Minuten kürzer als angegeben kochen.
Schinken würfeln und mit Nudeln und Erbsen in eine Auflaufform geben.
Sahne, Milch, Eier und die Hälfte vom Käse verquirlen und würzen. Darübergießen.
Restlichen Käse darüberstreuen und etwa 30 Minuten backen.
#au-gratin|Kartoffelgratin|75|4|Portionen|Cremig mit goldener Kruste
*kartoffel 1000 g;sahne 300 ml;milch 150 ml;knoblauch 1 Zehe;reibekaese 120 g;salz 1 TL;muskat 1 Prise
Ofen auf 180 °C Ober-/Unterhitze vorheizen.
Kartoffeln schälen und in sehr dünne Scheiben schneiden. In eine Form schichten.
Sahne, Milch, gepressten Knoblauch, Salz, Pfeffer und Muskat aufkochen und darübergießen.
Käse darüberstreuen und 50 bis 60 Minuten backen, bis die Kartoffeln weich sind.
#au-lasagne|Lasagne|90|6|Portionen|Mit Hackfleisch und Béchamel
*lasagneplatten 250 g;hack 500 g;zwiebel 1;knoblauch 2 Zehen;passata 700 g;tomatenmark 2 EL;oel 2 EL;butter 40 g;mehl 40 g;milch 500 ml;reibekaese 200 g;oregano 2 TL
Zwiebel und Knoblauch hacken. Mit dem Hackfleisch in Öl anbraten, bis es ganz durch ist.
Tomatenmark, passierte Tomaten und Oregano dazugeben, würzen und 20 Minuten köcheln lassen.
Butter schmelzen, Mehl einrühren und nach und nach die Milch unterrühren. 5 Minuten köcheln, mit Salz und Pfeffer würzen.
Ofen auf 180 °C Ober-/Unterhitze vorheizen. Hacksoße, Platten und weiße Soße abwechselnd schichten.
Mit weißer Soße und Käse abschließen. 40 bis 45 Minuten backen und 10 Minuten ruhen lassen.
#au-gemuese|Gemüseauflauf mit Feta|50|3|Portionen|Bunt und ohne Fleisch
*zucchini 2;paprika 2;kartoffel 500 g;feta 200 g;dosentomaten 1 Dose;olivenoel 3 EL;knoblauch 2 Zehen;oregano 1 TL
Ofen auf 200 °C Ober-/Unterhitze vorheizen.
Kartoffeln in dünne Scheiben schneiden und 8 Minuten vorkochen. Restliches Gemüse würfeln.
Alles mit Tomaten, Öl, Knoblauch, Oregano, Salz und Pfeffer in einer Form mischen.
Feta darüberbröseln und etwa 30 Minuten backen.

@eier|Eiergerichte|k|🍳
#ei-ruehr|Rührei|8|2|Portionen|Schön cremig
*ei 5;milch 3 EL;butter 1 EL;salz 1 Prise;?schnittlauch
Eier mit Milch, Salz und Pfeffer verquirlen.
Butter in der Pfanne bei niedriger bis mittlerer Hitze schmelzen.
Eier hineingeben und langsam mit einem Schaber vom Rand zur Mitte schieben.
Vom Herd nehmen, solange sie noch leicht glänzen.
#ei-omelett|Käse-Omelett|10|1|Portion|Mit allem, was weg muss
*ei 3;reibekaese 40 g;butter 1 EL;salz 1 Prise;?champignons 50 g;?paprika 0.5;?schinken 30 g
Gemüse oder Schinken klein schneiden und kurz anbraten, dann herausnehmen.
Eier mit Salz und Pfeffer verquirlen. In Butter bei mittlerer Hitze stocken lassen.
Käse und Füllung auf eine Hälfte geben, zuklappen und 1 Minute weiterbraten.
#ei-shak|Shakshuka|30|2|Portionen|Eier in würziger Tomatensoße
*ei 4;dosentomaten 1 Dose;paprika 1;zwiebel 1;knoblauch 2 Zehen;olivenoel 2 EL;kreuzkuemmel 1 TL;paprikapulver 1 TL;?feta;?petersilie
Zwiebel und Paprika würfeln und in Öl weich braten. Knoblauch und Gewürze kurz mitbraten.
Tomaten dazugeben, salzen und 10 Minuten einkochen lassen.
Vier Mulden in die Soße drücken und je ein Ei hineinschlagen.
Mit Deckel 5 bis 8 Minuten garen, bis das Eiweiß fest ist.
#ei-tofu|Veganes Rührei aus Tofu|12|2|Portionen|Herzhaft und ohne Ei
*tofu 200 g;zwiebel 1;oel 2 EL;hafermilch 3 EL;curry 0.5 TL;?schnittlauch;?tomate 1
Tofu mit einer Gabel grob zerbröseln. Zwiebel fein würfeln.
Beides in Öl 5 Minuten anbraten.
Currypulver für die Farbe und Pflanzenmilch dazugeben. Kurz weiterbraten und mit Salz und Pfeffer würzen.

@kartoffeln|Kartoffelgerichte|k|🥔
#ka-brat|Bratkartoffeln|40|3|Portionen|Knusprig mit Zwiebeln
*kartoffel 800 g;zwiebel 1;oel 4 EL;salz 1 TL;?speck 100 g;?paprikapulver 1 TL
Kartoffeln mit Schale etwa 20 Minuten kochen, abkühlen lassen und pellen. Vom Vortag klappt es am besten.
In Scheiben schneiden und in heißem Öl nebeneinander braten. Wenig wenden.
Nach 10 Minuten Zwiebelwürfel und Speck dazugeben und mitbraten.
Mit Salz, Pfeffer und Paprika würzen.
#ka-puffer|Kartoffelpuffer|35|12|Stück|Mit Apfelmus oder herzhaft
*kartoffel 1000 g;zwiebel 1;ei 2;mehl 3 EL;salz 1 TL;oel 6 EL;?apfelmus
Kartoffeln schälen, fein reiben und in einem Tuch gut ausdrücken.
Zwiebel reiben. Mit Eiern, Mehl und Salz unter die Kartoffeln mischen.
Öl in der Pfanne erhitzen. Kleine Häufchen hineingeben und flach drücken.
Von jeder Seite 3 bis 4 Minuten goldbraun braten. Auf Küchenpapier abtropfen lassen.
#ka-pueree|Kartoffelpüree|30|4|Portionen|Die weiche Beilage
*kartoffel 1000 g;milch 200 ml;butter 50 g;salz 1 TL;?muskat 1 Prise
Kartoffeln schälen, würfeln und in Salzwasser 20 Minuten weich kochen.
Milch und Butter erwärmen.
Kartoffeln abgießen und stampfen. Milch nach und nach unterrühren.
Mit Salz und Muskat abschmecken. Kein Mixer, sonst wird es klebrig.
#ka-ecken|Kartoffelecken aus dem Ofen|45|3|Portionen|Knusprig und ohne Fritteuse
*kartoffel 1000 g;oel 4 EL;paprikapulver 2 TL;salz 1 TL;?ketchup;?knoblauch 1 Zehe
Ofen auf 200 °C Umluft vorheizen.
Kartoffeln waschen und mit Schale in Spalten schneiden. Gut abtrocknen.
Mit Öl und Gewürzen mischen und nebeneinander aufs Blech legen.
30 bis 35 Minuten backen und einmal wenden.
#ka-quark|Pellkartoffeln mit Quark|30|2|Portionen|Leicht und günstig
*kartoffel 600 g;quark 250 g;milch 3 EL;salz 0.5 TL;?schnittlauch 2 EL;?zwiebel 0.5
Kartoffeln mit Schale etwa 20 bis 25 Minuten kochen.
Quark mit Milch cremig rühren. Mit Schnittlauch, Zwiebel, Salz und Pfeffer würzen.
Zusammen servieren.

@suppen|Suppen & Eintöpfe|k|🍲
#su-kartoffel|Kartoffelsuppe|40|4|Portionen|Sämig und wärmend
*kartoffel 800 g;karotte 2;zwiebel 1;bruehe 1000 ml;oel 1 EL;?lauch 1;?sahne 100 ml;?muskat 1 Prise
Gemüse schälen und würfeln. Zwiebel in Öl anbraten.
Restliches Gemüse und Brühe dazugeben und 20 Minuten weich kochen.
Ganz oder zur Hälfte pürieren. Sahne einrühren, wenn du magst.
Mit Salz, Pfeffer und Muskat abschmecken.
#su-tomate|Tomatensuppe|25|3|Portionen|Schnell aus der Dose
*dosentomaten 2 Dosen;zwiebel 1;knoblauch 1 Zehe;bruehe 300 ml;olivenoel 2 EL;zucker 1 TL;?sahne 80 ml;?basilikum
Zwiebel und Knoblauch hacken und in Öl anbraten.
Tomaten, Brühe und Zucker dazugeben und 15 Minuten köcheln lassen.
Pürieren und mit Salz und Pfeffer abschmecken. Nach Wunsch Sahne einrühren.
#su-linsen|Rote-Linsen-Suppe|30|4|Portionen|Mit Kokosmilch und Curry
*linsen 250 g;kokosmilch 1 Dose;zwiebel 1;karotte 2;knoblauch 1 Zehe;bruehe 800 ml;curry 1 EL;oel 1 EL;?ingwer 1 Stück;?zitrone 0.5
Zwiebel, Karotten, Knoblauch und Ingwer klein schneiden und in Öl anbraten.
Curry kurz mitrösten. Linsen waschen und mit der Brühe dazugeben.
15 Minuten köcheln lassen, bis die Linsen weich sind. Kokosmilch einrühren.
Nach Wunsch pürieren und mit Salz und Zitronensaft abschmecken.
#su-kuerbis|Kürbissuppe|35|4|Portionen|Hokkaido braucht kein Schälen
*kuerbis 1;kartoffel 200 g;zwiebel 1;bruehe 800 ml;oel 2 EL;?kokosmilch 200 ml;?ingwer 1 Stück
Kürbis waschen, entkernen und mit Schale würfeln. Kartoffeln schälen und würfeln.
Zwiebel in Öl anbraten, Gemüse und Ingwer kurz mitbraten.
Brühe dazugeben und 20 Minuten weich kochen.
Fein pürieren, nach Wunsch Kokosmilch einrühren und abschmecken.
#su-huhn|Hähnchen-Nudelsuppe|40|4|Portionen|Tut bei Erkältung gut
*haehnchen 400 g;karotte 3;lauch 1;zwiebel 1;bruehe 1500 ml;nudeln 150 g;?petersilie
Gemüse putzen und klein schneiden. Mit der Brühe aufkochen.
Hähnchen im Ganzen hineinlegen und 20 Minuten leise köcheln lassen, bis es innen nicht mehr rosa ist.
Fleisch herausnehmen und zerzupfen. Nudeln in der Suppe gar kochen.
Fleisch zurückgeben und mit Salz, Pfeffer und Petersilie abschmecken.
#su-chili|Chili con Carne|50|4|Portionen|Herzhaft und leicht scharf
*hack 500 g;kidneybohnen 1 Dose;mais 1 Dose;dosentomaten 2 Dosen;zwiebel 1;knoblauch 2 Zehen;paprika 1;tomatenmark 2 EL;oel 2 EL;kreuzkuemmel 1 TL;chili 0.5 TL
Zwiebel, Knoblauch und Paprika würfeln.
Hackfleisch in Öl anbraten, bis es braun und ganz durch ist. Gemüse mitbraten.
Tomatenmark und Gewürze kurz mitrösten. Tomaten dazugeben und 25 Minuten köcheln lassen.
Bohnen und Mais abtropfen lassen und 10 Minuten mitkochen. Mit Salz abschmecken.
#su-sin|Chili sin Carne|40|4|Portionen|Vegan mit Bohnen und Linsen
*kidneybohnen 2 Dosen;mais 1 Dose;linsen 100 g;dosentomaten 2 Dosen;zwiebel 1;knoblauch 2 Zehen;paprika 1;bruehe 200 ml;oel 2 EL;kreuzkuemmel 1 TL;chili 0.5 TL;?schoki 10 g
Zwiebel, Knoblauch und Paprika würfeln und in Öl anbraten. Gewürze kurz mitrösten.
Linsen, Tomaten und Brühe dazugeben und 15 Minuten köcheln lassen.
Bohnen und Mais abtropfen lassen und 10 Minuten mitkochen.
Mit Salz und etwas Zartbitterschokolade abrunden.

@reis|Reisgerichte|k|🍚
#re-gebraten|Gebratener Reis mit Ei|20|2|Portionen|Am besten mit Reis vom Vortag
*reis 200 g;ei 2;karotte 1;erbsen 100 g;sojasosse 3 EL;oel 3 EL;?knoblauch 1 Zehe;?ingwer
Reis kochen und abkühlen lassen. Reste vom Vortag nach dem Kochen schnell kühlen und beim Braten richtig heiß machen.
Karotte klein würfeln und in Öl anbraten. Erbsen und Knoblauch dazugeben.
Gemüse zur Seite schieben, Eier hineinschlagen und stocken lassen.
Reis dazugeben, kräftig braten und mit Sojasoße würzen.
#re-kicher|Kichererbsen-Curry|30|3|Portionen|Vegan und cremig
*reis 250 g;kichererbsen 1 Dose;kokosmilch 1 Dose;dosentomaten 1 Dose;zwiebel 1;knoblauch 2 Zehen;curry 1.5 EL;oel 2 EL;?spinat 150 g;?ingwer
Reis nach Packung kochen.
Zwiebel, Knoblauch und Ingwer hacken und in Öl anbraten. Curry kurz mitrösten.
Tomaten und Kokosmilch dazugeben und 10 Minuten köcheln lassen.
Abgetropfte Kichererbsen und Spinat dazugeben, 5 Minuten weiterkochen und salzen.
#re-huhn|Hähnchen-Curry|35|3|Portionen|Mild mit Kokosmilch
*reis 250 g;haehnchen 400 g;kokosmilch 1 Dose;paprika 1;zwiebel 1;curry 1.5 EL;oel 2 EL;?erbsen 100 g;?zitrone 0.5
Reis kochen. Hähnchen und Gemüse in Stücke schneiden.
Hähnchen in Öl rundum anbraten. Zwiebel und Paprika mitbraten.
Curry kurz mitrösten, Kokosmilch und Erbsen dazugeben.
10 Minuten köcheln lassen, bis das Fleisch innen nicht mehr rosa ist. Mit Salz und Zitrone abschmecken.
#re-risotto|Champignon-Risotto|40|3|Portionen|Cremig durch Rühren
*risottoreis 250 g;champignons 250 g;zwiebel 1;bruehe 900 ml;parmesan 60 g;butter 40 g;olivenoel 2 EL
Brühe heiß machen. Pilze in Scheiben schneiden, braten und beiseitestellen.
Zwiebel fein würfeln und in Öl glasig braten. Reis 2 Minuten mitbraten.
Immer wieder eine Kelle Brühe dazugeben und rühren, bis der Reis nach etwa 20 Minuten bissfest ist.
Butter, Käse und Pilze unterrühren. Mit Pfeffer abschmecken.
#re-milchreis|Milchreis|40|3|Portionen|Süß, warm oder kalt
*milchreis 200 g;milch 1000 ml;zucker 3 EL;salz 1 Prise;?vanillezucker 1 Päckchen;?zimt;?apfelmus
Milch mit Zucker, Vanillezucker und Salz aufkochen.
Reis einrühren und bei ganz niedriger Hitze 30 bis 35 Minuten quellen lassen. Oft umrühren, damit nichts anbrennt.
Mit Zimt oder Apfelmus servieren.

@pfanne|Aus der Pfanne|k|🥩
#pa-frika|Frikadellen|30|8|Stück|Saftig mit Senf
*hack 500 g;altbrot 1;zwiebel 1;ei 1;senf 1 EL;salz 1 TL;oel 3 EL;?petersilie
Brötchen in Wasser einweichen und gut ausdrücken. Zwiebel fein würfeln.
Alles bis auf das Öl gut verkneten und kräftig pfeffern.
8 flache Frikadellen formen.
In Öl bei mittlerer Hitze pro Seite 5 bis 6 Minuten braten, bis sie innen nicht mehr rosa sind.
#pa-schnitzel|Paniertes Schnitzel|25|2|Portionen|Mit goldener Kruste
*schnitzel 2;ei 1;mehl 4 EL;paniermehl 80 g;oel 150 ml;salz 1 TL;?zitrone 1
Fleisch flach klopfen, salzen und pfeffern.
Nacheinander in Mehl, verquirltem Ei und Paniermehl wenden. Panade nur leicht andrücken.
Öl etwa einen Zentimeter hoch in der Pfanne erhitzen.
Schnitzel pro Seite 3 bis 4 Minuten goldbraun braten. Mit Zitrone servieren.
#pa-huhn|Hähnchen-Gemüse-Pfanne|25|2|Portionen|Schnell und leicht
*haehnchen 300 g;paprika 1;zucchini 1;zwiebel 1;sojasosse 3 EL;oel 2 EL;?knoblauch 1 Zehe;?honig 1 TL;?reis 150 g
Fleisch und Gemüse in Streifen schneiden.
Hähnchen in Öl rundum braten, bis es innen nicht mehr rosa ist. Herausnehmen.
Gemüse 5 Minuten kräftig anbraten.
Fleisch zurückgeben und mit Sojasoße und Honig würzen. Dazu passt Reis.
#pa-geschn|Rahmgeschnetzeltes|30|3|Portionen|Mit Champignons
*haehnchen 400 g;champignons 250 g;zwiebel 1;sahne 200 ml;bruehe 100 ml;oel 2 EL;?staerke 1 TL;?petersilie
Fleisch in Streifen schneiden und in Öl portionsweise anbraten. Herausnehmen.
Zwiebel und Pilze braten, bis die Flüssigkeit verdampft ist.
Brühe und Sahne dazugeben und 5 Minuten köcheln lassen. Zum Binden Stärke mit etwas kaltem Wasser anrühren.
Fleisch zurückgeben und fertig garen, bis es innen nicht mehr rosa ist. Würzen.
#pa-gemuese|Bunte Gemüsepfanne mit Tofu|25|2|Portionen|Vegan und knackig
*tofu 200 g;brokkoli 200 g;karotte 1;paprika 1;sojasosse 3 EL;oel 2 EL;?ingwer;?reis 150 g
Tofu würfeln und in Öl knusprig braten. Herausnehmen.
Gemüse klein schneiden. Karotte und Brokkoli 5 Minuten braten, dann Paprika dazugeben.
Einen Schuss Wasser angießen und mit Deckel 3 Minuten dünsten.
Tofu und Sojasoße unterheben.

@burger|Burger & Wraps|k|🍔
#bu-klassisch|Klassischer Burger|25|4|Stück|Selbst gemacht am besten
*hack 500 g;broetchen 4;salat 4 Blätter;tomate 1;zwiebel 1;ketchup 4 EL;salz 1 TL;oel 1 EL;?gurke;?reibekaese 80 g;?senf
Hackfleisch mit Salz und Pfeffer würzen und 4 flache Scheiben formen, etwas größer als die Brötchen.
In heißem Öl pro Seite etwa 4 Minuten braten, bis sie innen nicht mehr rosa sind. Käse zum Schluss darauf schmelzen lassen.
Brötchen aufschneiden und kurz anrösten.
Mit Soße, Salat, Tomate, Zwiebel und Fleisch belegen.
#bu-bohne|Kidneybohnen-Burger|30|4|Stück|Ohne Fleisch
*kidneybohnen 1 Dose;haferflocken 60 g;zwiebel 1;broetchen 4;salat 4 Blätter;tomate 1;ketchup 4 EL;paprikapulver 1 TL;oel 3 EL
Bohnen abspülen, gut abtropfen lassen und zerdrücken.
Zwiebel fein würfeln. Mit Haferflocken, Paprika, Salz und Pfeffer unter die Bohnen kneten. 10 Minuten quellen lassen.
4 Scheiben formen und in Öl pro Seite 4 bis 5 Minuten braten.
Brötchen anrösten und belegen.
#bu-wrap|Hähnchen-Wraps|25|4|Stück|Mit Joghurtsoße
*tortillas 4;haehnchen 300 g;salat 0.5;tomate 2;joghurt 150 g;oel 1 EL;paprikapulver 1 TL;?gurke 0.5;?mais;?knoblauch 1 Zehe
Hähnchen in Streifen schneiden, würzen und in Öl braten, bis es innen nicht mehr rosa ist.
Joghurt mit Knoblauch, Salz und Pfeffer verrühren.
Gemüse klein schneiden. Tortillas kurz erwärmen.
Bestreichen, belegen und fest einrollen.
#bu-quesa|Quesadillas|15|2|Portionen|Knusprig mit geschmolzenem Käse
*tortillas 4;reibekaese 150 g;?paprika 1;?mais;?kidneybohnen;?schinken 60 g
Füllung klein schneiden.
Eine Tortilla in die trockene Pfanne legen. Käse und Füllung verteilen, zweite Tortilla darauflegen.
Bei mittlerer Hitze pro Seite 2 bis 3 Minuten braten, bis der Käse schmilzt.
In Stücke schneiden.

@salate|Salate|k|🥗
#sa-nudel|Nudelsalat|30|4|Portionen|Für Grillen und Picknick
*nudeln 400 g;mayo 4 EL;joghurt 150 g;erbsen 150 g;gurke 0.5;?schinken 150 g;?mais 1 Dose;essig 1 EL
Nudeln kochen, kalt abspülen und abtropfen lassen. Erbsen die letzten 3 Minuten mitkochen.
Gurke und Schinken würfeln.
Mayonnaise, Joghurt, Essig, Salz und Pfeffer verrühren.
Alles mischen und mindestens 30 Minuten im Kühlschrank ziehen lassen.
#sa-kartoffel|Kartoffelsalat mit Brühe|50|4|Portionen|Süddeutsch, ohne Mayonnaise
*kartoffel 1000 g;zwiebel 1;bruehe 250 ml;essig 4 EL;oel 4 EL;senf 1 EL;?gurke 0.5;?schnittlauch
Kartoffeln mit Schale 20 bis 25 Minuten kochen, pellen und noch warm in Scheiben schneiden.
Zwiebel fein würfeln und mit der Brühe aufkochen. Essig, Senf, Salz und Pfeffer einrühren.
Heiß über die Kartoffeln gießen und 20 Minuten ziehen lassen.
Öl und nach Wunsch Gurke und Schnittlauch unterheben.
#sa-griech|Griechischer Salat|15|2|Portionen|Frisch mit Feta
*gurke 1;tomate 4;paprika 1;zwiebel 0.5;feta 200 g;olivenoel 4 EL;essig 1 EL;?oliven;?oregano 1 TL
Gemüse in grobe Stücke und Zwiebel in dünne Ringe schneiden.
Öl, Essig, Oregano, Salz und Pfeffer verrühren und darübergeben.
Mit Feta und Oliven servieren.
#sa-gurke|Gurkensalat|10|3|Portionen|Mit Joghurt oder Schmand
*gurke 1;joghurt 150 g;essig 1 EL;zucker 1 TL;salz 0.5 TL;?schnittlauch 1 EL
Gurke in dünne Scheiben hobeln. Mit Salz mischen, 5 Minuten stehen lassen und Wasser abgießen.
Joghurt, Essig, Zucker und Pfeffer verrühren.
Mit Gurke und Schnittlauch mischen.
#sa-kicher|Kichererbsen-Salat|15|2|Portionen|Vegan und sättigend
*kichererbsen 1 Dose;gurke 0.5;tomate 2;paprika 1;zitrone 1;olivenoel 3 EL;?petersilie;?kreuzkuemmel 0.5 TL
Kichererbsen abspülen und abtropfen lassen. Gemüse klein würfeln.
Zitrone auspressen. Mit Öl, Kreuzkümmel, Salz und Pfeffer verrühren.
Alles mischen und kurz ziehen lassen.

@fruehstueck|Frühstück|k|🥣
#fr-porridge|Porridge|10|1|Portion|Warm und cremig
*haferflocken 50 g;milch 250 ml;salz 1 Prise;?banane 1;?beeren;?honig 1 TL;?zimt
Haferflocken, Milch und Salz aufkochen.
Bei niedriger Hitze unter Rühren 3 bis 5 Minuten quellen lassen.
Mit Obst, Honig oder Zimt servieren.
#fr-overnight|Overnight Oats|5|1|Portion|Abends rühren, morgens essen
*haferflocken 50 g;milch 120 ml;joghurt 80 g;?beeren;?honig 1 TL;?nuesse
Haferflocken, Milch und Joghurt in einem Glas verrühren.
Über Nacht in den Kühlschrank stellen.
Morgens umrühren und mit Obst und Nüssen belegen.
#fr-french|French Toast|15|2|Portionen|Rettet altes Toastbrot
*toast 6 Scheiben;ei 2;milch 150 ml;butter 1 EL;?zimt 0.5 TL;?zucker 1 EL;?ahornsirup
Eier, Milch, Zimt und Zucker in einem tiefen Teller verquirlen.
Toast kurz von beiden Seiten eintauchen.
In Butter bei mittlerer Hitze pro Seite 2 bis 3 Minuten goldbraun braten.
#fr-arme|Herzhafter Käsetoast|10|2|Stück|Außen knusprig, innen geschmolzen
*toast 4 Scheiben;reibekaese 80 g;butter 1 EL;?schinken 2 Scheiben;?tomate 1
Zwei Scheiben mit Käse und nach Wunsch mit Schinken und Tomate belegen. Die anderen darauflegen.
Außen dünn mit Butter bestreichen.
In der Pfanne bei niedriger bis mittlerer Hitze pro Seite etwa 3 Minuten goldbraun braten.
`;

const ZUTATEN = {}; // id -> {id,n,g,v}
ZUTATEN_ROH.trim().split('\n').forEach(z => { const [id, n, g, v] = z.split('|'); ZUTATEN[id] = {id, n, g, v: +v}; });
ZUTATEN.wasser = {id: 'wasser', n: 'Wasser', g: '', v: 0};

const GERICHTE = {}; // id -> {id,n,k,z}
const REZEPTE = [];
(() => {
  let g = null, r = null;
  for (const z of REZEPTE_ROH.split('\n')) {
    if (!z.trim()) continue;
    const c = z[0], t = z.slice(1);
    if (c === '@') { const [id, n, k, e] = t.split('|'); g = GERICHTE[id] = {id, n, k, z: e}; }
    else if (c === '#') {
      const [id, n, min, por, einh, txt] = t.split('|');
      REZEPTE.push(r = {id, n, min: +min, por: +por, einh, txt, g: g.id, k: g.k, ing: [], st: []});
    } else if (c === '*') r.ing = t.split(';').map(s => {
      const o = s[0] === '?', p = s.replace('?', '').split(' ');
      return {i: p[0], m: p[1] ? +p[1] : 0, e: p.slice(2).join(' '), o};
    });
    else r.st.push(z.trim());
  }
})();
// Salz, Pfeffer und Bratfett aus den Schritten auch in der Zutatenliste zeigen
REZEPTE.forEach(r => {
  const s = r.st.join(' '), hat = i => r.ing.some(x => x.i === i);
  if (!hat('oel') && !hat('olivenoel') && /\bÖl\b|(^|\s)Öl/.test(s)) r.ing.push({i: 'oel', m: 0, e: '', o: true});
  if (!hat('salz') && /Salz|salzen/.test(s)) r.ing.push({i: 'salz', m: 0, e: '', o: true});
  if (!hat('pfeffer') && /Pfeffer|pfeffern/.test(s)) r.ing.push({i: 'pfeffer', m: 0, e: '', o: true});
});
