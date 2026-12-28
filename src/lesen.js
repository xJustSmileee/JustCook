/* ---------- Rezept vom Foto lesen (läuft ganz auf dem Gerät, das Foto wird nirgends hochgeladen) ---------- */
const BRUCH = {'½': .5, '¼': .25, '¾': .75, '⅓': .33, '⅔': .67, '⅛': .125};
const EINHEITEN = {
  g: 'g gr gramm', kg: 'kg kilo kilogramm', ml: 'ml mi milliliter', cl: 'cl', l: 'l liter', EL: 'el esslöffel essl eßlöffel', TL: 'tl teelöffel teel', Prise: 'prise prisen', 'Stück': 'stück stk st stücke', Dose: 'dose dosen',
  'Päckchen': 'päckchen pck pckg pkt pk päck packung packungen paket pkg tütchen tüte beutel', Zehe: 'zehe zehen', Handvoll: 'handvoll', Bund: 'bund bd', Becher: 'becher', Tasse: 'tasse tassen', Scheibe: 'scheibe scheiben', 'Würfel': 'würfel', Msp: 'msp messerspitze', Glas: 'glas gläser', Zweig: 'zweig zweige stiel stiele', Blatt: 'blatt', Spritzer: 'spritzer', Schuss: 'schuss'
};
const EINHEIT = {}; for (const [k, w] of Object.entries(EINHEITEN)) w.split(' ').forEach(x => EINHEIT[x] = k);
// Andere Namen für bekannte Zutaten. Alles, was hier nicht eindeutig passt, bleibt so stehen, wie es im Rezept steht.
const AUCH = {
  mehl: 'weizenmehl|mehl type 405|mehl typ 405|weizenmehl type 405|weizenmehl typ 405', ei: 'ei|gi|fi|ci|hühnerei|hühnereier', brauner: 'feiner brauner zucker|brauner rohrzucker|rohrzucker|braunen zucker', zucker: 'weißer zucker|feiner zucker|kristallzucker', puderzucker: 'staubzucker', vanillezucker: 'vanillinzucker|bourbon-vanillezucker',
  staerke: 'stärke|maisstärke', kakao: 'kakao|kakaopulver', trockenhefe: 'trockenbackhefe', oel: 'sonnenblumenöl|rapsöl|pflanzenöl|neutrales öl|speiseöl', bruehe: 'brühe|gemüsebrühe pulver', mayo: 'mayo', sojasosse: 'sojasauce', butter: 'süßrahmbutter', sahne: 'schlagsahne|süße sahne|schlagobers', joghurt: 'joghurt|jogurt', quark: 'quark|speisequark', reibekaese: 'geriebener gouda|geriebener emmentaler|reibekäse|käse gerieben', parmesan: 'parmesan', margarine: 'margarine', hafermilch: 'hafermilch|sojadrink|haferdrink|mandelmilch|sojamilch',
  kartoffel: 'kartoffel', zwiebel: 'zwiebel', knoblauch: 'knoblauchzehe|knoblauchzehen', tomate: 'tomate', karotte: 'karotte|möhre|möhren', gurke: 'gurke', champignons: 'champignon', erbsen: 'erbsen|tk-erbsen', lauch: 'porree', banane: 'banane', apfel: 'apfel', zitrone: 'zitrone', reis: 'langkornreis', griess: 'grieß', haferflocken: 'zarte haferflocken|kernige haferflocken', linsen: 'linsen rot', kichererbsen: 'kichererbsen', kidneybohnen: 'kidneybohnen', mais: 'mais', dosentomaten: 'gehackte tomaten|stückige tomaten', passata: 'passata', thunfisch: 'thunfisch', schoki: 'zartbitterkuvertüre|zartbitter-schokolade', mandeln: 'mandeln gemahlen', haselnuesse: 'haselnüsse', mandelnganz: 'mandeln', toast: 'toast', hack: 'rinderhackfleisch|gemischtes hackfleisch|hackfleisch gemischt|rinderhack', haehnchen: 'hähnchenbrustfilet|hähnchenbrüste', schinken: 'schinken', speck: 'speck gewürfelt', muskat: 'muskat', sprudel: 'mineralwasser|sprudel|mineralwasser mit kohlensäure', kuerbis: 'hokkaido|hokkaidokürbis', paprikapulver: 'paprikapulver edelsüß|paprika edelsüß', curry: 'curry', chili: 'chili', wasser: 'warmes wasser|lauwarmes wasser|kaltes wasser'
};
const NAMEN = {};
Object.values(ZUTATEN).forEach(z => { NAMEN[z.n.toLowerCase()] = z.id; NAMEN[z.n.toLowerCase().replace(/\s*\(.*\)/, '')] = z.id; });
for (const [id, w] of Object.entries(AUCH)) w.split('|').forEach(x => NAMEN[x] = id);
const EGAL = /(^|\s)(weiche[rs]?|geschmolzene[rs]?|zerlassene[rs]?|rote[rn]?|gelbe[rn]?|grüne[rn]?|kalte[rs]?|zimmerwarme[rs]?|flüssige[rs]?|große[rsn]?|kleine[rsn]?|mittelgroße[rsn]?|frische[rsn]?|reife[rsn]?|etwas|gestrichene[rn]?|gehäufte[rn]?|bio|m|l)(?=\s|$)/gi;
const WUNSCH = /\(?\b(optional|nach wunsch|nach belieben|nach geschmack|wer mag|evtl\.?|eventuell)(?![a-zäöüß])\)?/i;

// Erklärungen hinter der Zutat: „Salz brauchst du statt Backpulver“ -> „Salz“, „Butter für die Form“ -> „Butter“
const ERKLAERT = /(?<=[a-zäöüß)]{2})(?:\s+(?:brauchst|braucht|brauchen|brauche|benötigst|benötigt|benötigen|nimmst|nimmt|nehmen|kannst|kann|können|ist|sind|wird|werden|sorgt|sorgen|macht|machen|gibt|geben|hilft|statt|anstatt|anstelle|damit|weil|wenn|falls|dient|für|zum|zur|als)(?![a-zäöüß]).*|\s+[–—-]\s.*|:\s.*)$/i;
const NICHT = /(brauchst|braucht|brauchen|benötigst|benötigt)[^.]*\b(nicht|kein)|nicht (nötig|notwendig)|^\W*(kein|keine|keinen|ohne)\s/i;
function zutatName(roh) {
  roh = roh.replace(ERKLAERT, '');
  const n = roh.replace(/\s+/g, ' ').replace(/^[\s.,;:•*·°_–—-]+|[\s.,;:•*·_–—-]+$/g, '').trim();
  const k = n.toLowerCase(), ohne = k.replace(/\s*\([^)]*\)?/g, '').replace(/\s*,.*$/, '').trim();
  for (const v of [k, k.replace(/,\s*/g, ' '), ohne, ohne.replace(EGAL, ' ').replace(/\s+/g, ' ').trim()]) if (Object.hasOwn(NAMEN, v)) return zut(NAMEN[v]).n;
  const e = D.zut.find(z => z.n.toLowerCase() === k); if (e) return e.n;
  return n.slice(0, 60);
}
const ZAHLWORT = '(?:\\d+\\s*[/⁄]\\s*\\d+|\\d+\\s+\\d\\s*[/⁄]\\s*\\d|\\d+(?:[.,]\\d+)?\\s*[½¼¾⅓⅔⅛]?|[½¼¾⅓⅔⅛])';
const MENGE = new RegExp(`^(?:ca\\.?|etwa|circa)?\\s*(${ZAHLWORT})(?:\\s*(?:-|–|—|bis)\\s*(${ZAHLWORT}))?\\s*`, 'i');
function wert(s) {
  s = s.trim(); let m;
  if ((m = s.match(/^(\d+)\s+(\d)\s*[/⁄]\s*(\d)$/))) return +m[1] + m[2] / m[3];
  if ((m = s.match(/^(\d+)\s*[/⁄]\s*(\d+)$/))) return +m[2] ? m[1] / m[2] : 0;
  const b = BRUCH[s.slice(-1)] || 0, z = b ? s.slice(0, -1) : s;
  return (z.trim() ? parseFloat(z.replace(/^(\d{1,3})\.(\d{3})$/, '$1$2').replace(',', '.')) : 0) + b;
}
const einheit = w => EINHEIT[w.toLowerCase().replace(/\.$/, '')] || '';
// Runde oder eckige Kästchen zum Abhaken liest die Erkennung als O, OO, (), ®) und Ähnliches
const KREIS = /^(?:(?:[O0oQGC©®¢e@]{1,2}|\([A-Z\s]{0,2}\)?|\[\s?\]?|[O0oQGC©®¢]?\s?\)|[□☐○◯◻])\s+)+(?=\S)/;
/** „200 g weiche Butter“ -> {n, m, e, o}, ohne Mengenangabe ist m = 0 */
function zutatZeile(roh) {
  let t = roh.replace(/^[\s•*+·°▪■□○●◦>»«_~|–—-]+(?=\S)/, '').replace(KREIS, '').trim(), o = false;
  if (WUNSCH.test(t)) { o = true; t = t.replace(WUNSCH, '').trim(); }
  // Typische Lesefehler: „200 9 Mehl“ = g, „2 EI Zucker“ = EL, „1 TI“ = TL
  t = t.replace(/^([1-9])([1-3])\s*\/\s*([2-8])(?=\s)/, '$1 $2/$3'); // „11/2“ ist fast immer 1 1/2
  t = t.replace(/^(\d{2,4})\s+[9q]\s+(?=[A-ZÄÖÜa-zäöü])/, '$1 g ').replace(/^([\d,½¼¾/ -]+)\s*E[I1l|]\s+(?=[A-ZÄÖÜa-zäöü])/, '$1 EL ').replace(/^([\d,½¼¾/ -]+)\s*(?:T[I1l|]|IL)\s+(?=[A-ZÄÖÜa-zäöü])/, '$1 TL ');
  t = t.replace(/^(\d)\s?[14I|]\s+(?=(?:\S+\s)?\S*(?:wasser|milch|brühe|fond|sahne|saft|wein)\b)/i, '$1 l '); // „1 l Brühe“ wird oft als „11“ gelesen
  t = t.replace(/^(\d{1,2})\s*[x×]\s*(\d+)(?=\s*(?:g|ml)\s)/i, (_, a, b) => a * b);
  let m = 0, e = '', r = t.match(MENGE);
  if (r) {
    m = wert(r[2] || r[1]); t = t.slice(r[0].length);
    const w = t.match(/^([A-Za-zÄÖÜäöüß]+\.?)(?=\s|$)/);
    if (w && einheit(w[1])) { e = einheit(w[1]); t = t.slice(w[0].length); }
  } else if ((r = t.match(new RegExp(`^(.*?[a-zäöüß)])[\\s:.…]+(${ZAHLWORT})\\s*([A-Za-zÄÖÜäöüß]+\\.?)?$`))) && (!r[3] || einheit(r[3]))) { m = wert(r[2]); e = r[3] ? einheit(r[3]) : ''; t = r[1]; }
  else { const w = t.match(/^(?:eine?|1)?\s*(Prise|Handvoll|Bund|Msp\.?|Messerspitze|Schuss|Spritzer)\s+/i); if (w) { m = 1; e = einheit(w[1]); t = t.slice(w[0].length); } }
  if (/^knoblauchzehen?\b/i.test(t.trim())) e = e || 'Zehe';
  if (/^(etwas|n\.\s?b\.)\s/i.test(t)) t = t.replace(/^\S+\s/, '');
  const n = zutatName(t.replace(/^(?:von|vom)\s/i, ''));
  return {n, m: isFinite(m) ? Math.round(m * 1000) / 1000 : 0, e: m ? e : '', o};
}
/** Mehrere Zutaten in einer Zeile trennen */
function zutatTeile(t) {
  const l = t.split(/[,;]\s+(?=(?:ca\.?\s*)?[\d½¼¾⅓⅔])|\s+[•·▪●]\s+/).flatMap(s => /^\W*[\d½¼¾⅓⅔]/.test(s) && !/[(]|\b(à|je|ca\.?|oder|bis)\s*\d/i.test(s) ? s.split(/(?<=[a-zäöüß]{2})\s+(?=[\d½¼¾⅓⅔]+(?:[.,/]\d+)?\s*(?:g|kg|ml|l|EL|TL|Prisen?|Pck\.?|Päckchen|Dosen?)\s+[A-ZÄÖÜa-zäöü])/) : [s]);
  return l.flatMap(s => { s = s.replace(KREIS, ''); const p = s.split(/\s*,\s*|\s+und\s+|\s*&\s*/); return p.length > 1 && !/\d/.test(s) && p.every(x => Object.hasOwn(NAMEN, zutatName(x).toLowerCase())) ? p : [s]; });
}
const K_ZUT = /^\W*(?:die\s+)?(zutaten(?:liste)?|du brauchst|das brauchst du|man nehme|einkaufsliste)\b/i;
const K_ZUB = /^\W*(?:die\s+)?(zubereitung(?!szeit)|anleitung|so geht['’]?s?|so wird['’]?s? gemacht|arbeitsschritte|zubereiten|schritte|schritt für schritt|und so geht)(?![a-zäöüß])/i;
const K_ENDE = /^\W*(nährwerte?|pro portion|pro stück|kalorien|kcal|energie|(?:(?:mein|unser|noch ein|extra)e?\s+)?tipps?(?![a-zäöüß])|guten appetit|varianten|leckere varianten|aufbewahrung|haltbarkeit|damit .*(?:gelingen|gelingt)|so (?:werden|wird) (?:sie|er|es) noch)/i;
const UNTER = /^(?:für\s+(?:den|die|das|dem)\s.*|(?:teig|belag|füllung|glasur|guss|deko|verzierung|außerdem|soße|sauce|creme|streusel|topping|boden)\s*:?|.*:)$/i;
const ZEITWORT = /(zeit|dauer|vorbereitung|gesamt|backen|kochen|arbeits|ruhe|min\b|minuten|std\b|stunden?)/i;
const minuten = t => { let s = 0; for (const m of t.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:(?:-|–|bis)\s*(\d+)\s*)?(h\b|std\.?|stunden?|min\.?|minuten?|')/gi)) s += (+m[2] || parseFloat(m[1].replace(',', '.'))) * (/^(h|st)/i.test(m[3]) ? 60 : 1); return Math.round(s); };
const PORT = /(\d+(?:[.,]\d+)?)\s*(?:(?:-|–|bis)\s*(\d+)\s*)?(portion(?:en)?|personen|pers\.?|stücke?|stk\.?|muffins|kekse|plätzchen|waffeln|pancakes|brötchen|gläser|kugeln|scheiben)(?![a-zäöüß])/i;

const nurM = t => { const r = t.trim().match(MENGE); if (!r) return false; const s = t.trim().slice(r[0].length).trim(); return !s || !!einheit(s); };
/** Alle Mengen in einer Zeile: „200 g 400 g 1 kg“ -> [{m, e, i}], i = Stelle im Text */
const MENGEN = new RegExp(`(?<![\\d.,/])(${ZAHLWORT})\\s*([A-Za-zÄÖÜäöüß]+)?\\.?`, 'g');
const STUECK = /^(portion(en)?|personen|pers|stücke?|stk|muffins|kekse|plätzchen|waffeln|pancakes|brötchen|gläser|kugeln|scheiben)$/i;
function mengenIn(t) {
  const l = []; for (const x of t.matchAll(MENGEN)) { const e = x[2] ? einheit(x[2]) || (STUECK.test(x[2]) ? x[2] : '') : ''; l.push({m: wert(x[1]), e, i: x.index, len: x[2] && !e ? x[1].length : x[0].length}); }
  return l;
}
const MENGE_VON = /^\W*(?:[Mm]?enge|n?ge)\s+(?:der|an|von)\s+(?:den\s+)?([A-ZÄÖÜ][a-zäöüß-]+)/;
/** Auswahl mehrerer Größen, z. B. Knöpfe „200 g | 400 g | 1 kg“ oder „50 Kekse | 100 Kekse“, oder die Kopfzeile einer Mengentabelle */
function groessen(t) {
  const l = mengenIn(t); if (l.length < 2 || !l.some(x => x.e) && !/portion|person/i.test(t)) return null;
  let rest = t; [...l].reverse().forEach(x => { rest = rest.slice(0, x.i) + ' ' + rest.slice(x.i + x.len); });
  const v = rest.match(MENGE_VON); rest = rest.replace(MENGE_VON, '').replace(/zutaten?|menge|portionen|personen|für|oder|bei/gi, '');
  if (rest.replace(/[^a-zäöüß]/gi, '').length > 3 || rest.split(/[^a-zäöüß]+/i).some(w => w && Object.hasOwn(NAMEN, w.toLowerCase()))) return null;
  for (let i = 1; i < l.length; i++) if (/[-–—x×(]|bis/i.test(t.slice(l[i - 1].i + l[i - 1].len, l[i].i))) return null; // „1-2 EL“ und „2 x 100 g“ sind eine einzige Menge
  const e = l[l.length - 1].e || l[0].e; return {l: l.map(x => ({m: x.m, e: x.e || e, i: x.i})), von: v ? v[1] : ''};
}
/** Zeile einer Mengentabelle: „Zucker 100 g 200 g 300 g“ -> Name und Mengen */
function tabZeile(t) {
  const l = mengenIn(t); if (l.length < 2) return null;
  const vor = t.slice(0, l[0].i).trim(), nach = t.slice(l[l.length - 1].i + l[l.length - 1].len).replace(/^[\s.]+/, '').trim();
  for (let i = 1; i < l.length; i++) if (!/^[\s.|]*$/.test(t.slice(l[i - 1].i + l[i - 1].len, l[i].i))) return null;
  if (!!/[a-zäöüß]{2}/i.test(vor) === !!/[a-zäöüß]{2}/i.test(nach)) return null;
  const n = /[a-zäöüß]{2}/i.test(vor) ? vor : nach, u = n.match(/\((g|kg|ml|l|EL|TL)\)/);
  return {n: n.replace(/\s*\((g|kg|ml|l|EL|TL)\)/, ''), l: l.map(x => ({m: x.m, e: x.e || (u ? u[1] : '')}))};
}
/** Sind zwei Zeilen (fast) gleich? */
function gleich(a, b) {
  const n = t => t.toLowerCase().replace(/[^a-zäöüß0-9]/g, ''); a = n(a); b = n(b);
  if (a === b) return a.length > 0; if (Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 3) return false;
  let v = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const u = [i]; for (let j = 1; j <= b.length; j++) u[j] = Math.min(v[j] + 1, u[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = u; }
  return v[b.length] <= Math.max(a.length, b.length) * .15;
}
const KOPFZEILE = /^\W*\d{1,2}:\d{2}(?!\s*(?:uhr|std|h\b|min))/i, EINGABE = /^\W*(chatgpt fragen|frag(e|en)? chatgpt|nachricht an chatgpt)/i;
/** Mehrere Bildschirmfotos hintereinander: doppelte Zeilen, wo sich die Bilder überlappen, nur einmal nehmen */
function seitenVerbinden(z) {
  let nr = [...new Set(z.map(l => l.s))]; if (nr.length < 2) return z;
  const start = nr.findIndex(n => z.some(l => l.s === n && K_ZUT.test(l.t))); if (start > 0) nr = [nr[start], ...nr.filter((_, i) => i !== start)]; // die Seite mit den Zutaten zuerst
  const kopf = z.filter(l => l.s === nr[0]).slice(0, 4).map(l => l.t);
  const se = nr.map((n, i) => z.filter(l => l.s === n).filter((l, k) => !(k < 3 && KOPFZEILE.test(l.t) && l.t.length < 30) && !EINGABE.test(l.t) && !(i && k < 4 && kopf.some(t => gleich(t, l.t)))));
  return se.reduce((a, b) => {
    let best = null; // letzte Zeilen von a = erste Zeilen von b, am Rand darf je bis zu 2 Zeilen angeschnitten sein
    for (let ea = 0; ea < 3; ea++) for (let sb = 0; sb < 3; sb++) for (let k = Math.min(a.length - ea, b.length - sb); k > 0; k--) {
      if (best && k <= best.k) break;
      let ok = true; for (let i = 0; i < k && ok; i++) ok = gleich(a[a.length - ea - k + i].t, b[sb + i].t);
      if (ok && (k > 1 || b[sb].t.length > 20)) best = {k, ea, sb};
    }
    return best ? a.slice(0, a.length - best.ea).concat(b.slice(best.sb + best.k)) : a.concat(b);
  });
}
/** Zeilen vom Foto (mit Lage und Schriftgröße) in ein Rezept aufteilen */
function zerlegen(z) {
  z = z.map(l => ({...l, t: l.t.replace(/[|¦]/g, ' ').replace(/[“”„]/g, '"').replace(/\s+/g, ' ').trim()})).filter(l => /[a-zäöü]{2}|\d/i.test(l.t) && (l.c == null || l.c > 35));
  // Steht die Menge in einer eigenen Spalte, gehört sie zum Namen rechts daneben
  // Mehrere Mengen nebeneinander (Knöpfe oder Tabelle) zu einer Zeile verbinden
  z.forEach(a => {
    if (a.weg || a.y1 == null || !nurM(a.t)) return;
    const my = (a.y0 + a.y1) / 2, reihe = z.filter(b => b.s === a.s && !b.weg && my > b.y0 && my < b.y1), m = reihe.filter(b => nurM(b.t)).sort((p, q) => p.x0 - q.x0);
    if (m.length < 2 || reihe.some(b => !nurM(b.t) && b.x0 > m[0].x0 && b.x0 < m[m.length - 1].x0)) return;
    const n = reihe.find(b => !nurM(b.t) && b.x1 <= m[0].x0 + 5), alle = n ? [n, ...m] : m, k = z[Math.min(...alle.map(b => z.indexOf(b)))];
    const neu = {...k, t: alle.map(b => b.t).join(' '), w: alle.flatMap(b => b.w || []), x0: alle[0].x0, x1: m[m.length - 1].x1};
    alle.forEach(b => b.weg = true); Object.assign(k, neu, {weg: false});
  });
  z = z.filter(l => !l.weg);
  z.forEach(a => {
    if (a.weg || a.y1 == null || !nurM(a.t)) return;
    const my = (a.y0 + a.y1) / 2, b = z.filter(b => b !== a && !b.weg && b.s === a.s && (b.x0 >= a.x1 - 5 || b.x1 <= a.x0 + 5) && my > b.y0 && my < b.y1 && !MENGE.test(b.t)).sort((p, q) => Math.abs(p.x0 - a.x1) - Math.abs(q.x0 - a.x1))[0];
    if (b) { b.t = a.t + ' ' + b.t; b.x0 = Math.min(a.x0, b.x0); b.y0 = Math.min(a.y0, b.y0); a.weg = true; }
  });
  z = z.filter(l => !l.weg);
  const r = {n: '', txt: '', g: '', k: 'k', min: 0, por: 0, einh: '', ing: [], st: []};
  // Statusleiste des Handys (Uhrzeit, Empfang, Akku) und Bedienelemente gehören nicht zum Rezept
  z = seitenVerbinden(z).filter((l, i, a) => !(a.findIndex(b => b.s === l.s) > i - 3 && /^\W*\d{1,2}:\d{2}(?!\s*(?:uhr|std|h\b|min))/i.test(l.t) && l.t.length < 30) && !/^\W*(chatgpt( fragen)?(\W+(sofort|auto|denken|thinking))?(\W+\S{1,2})*|frag(e|en)? chatgpt|nachricht( an chatgpt)?|sofort|neueste antwort|bearbeiten|teilen|drucken|speichern)\W*$/i.test(l.t));
  const alles = z.map(l => l.t).join('\n');
  // Portionsgrößen: die markierte zählt, sonst die erste
  let gr = null, wahl = 0;
  z = z.filter(l => {
    const q = groessen(l.t); if (!q) return true;
    if (gr) return false;
    gr = q;
    const w = (l.w || []).filter(w => /^\W*[\d½¼¾]/.test(w.t || '')).map(w => w.bg);
    if (w.length === q.l.length && w.every(x => x != null)) { // der gewählte Knopf hat einen anderen Hintergrund als die übrigen
      const med = [...w].sort((a, b) => a - b)[w.length > 2 ? w.length >> 1 : 0], ab = w.map(x => Math.abs(x - med)), mx = Math.max(...ab);
      if (w.length > 2 && mx > 8 && ab.filter(x => x > mx / 2).length === 1) wahl = ab.indexOf(mx);
    }
    if (K_ZUT.test(l.t)) { l.t = l.t.match(K_ZUT)[0]; return true; }
    return false;
  });
  let von = gr ? gr.von : '';
  z = z.filter(l => { const v = l.t.match(MENGE_VON); if (!v || mengenIn(l.t).length) return true; von = von || v[1]; return false; });
  // Mengentabelle: nur die passende Spalte behalten
  const tab = z.map(l => tabZeile(l.t)), viele = tab.filter(Boolean).length;
  if (viele && (gr || viele > 2)) z.forEach((l, i) => { const q = tab[i]; if (q) { const x = q.l[Math.min(wahl, q.l.length - 1)]; l.t = `${String(x.m).replace('.', ',')} ${x.e} ${q.n}`.replace(/\s+/g, ' '); } });
  // Abschnitte finden
  let iz = z.findIndex(l => K_ZUT.test(l.t)), ib = z.findIndex(l => K_ZUB.test(l.t));
  const echt = l => { const x = zutatZeile(l.t); return x.m > 0 && !!x.n && l.t.length < 60 && !/[.!]$/.test(l.t) && !(ZEITWORT.test(l.t) && minuten(l.t)) && !PORT.test(l.t) && !/^\d+\s*[.)]/.test(l.t); };
  const ueber = i => z[i + 1] && /^1\s*[.)]\s/.test(z[i + 1].t) && z[i].t.length < 45 && !/[.!,;]$/.test(z[i].t) && !echt(z[i]); // Überschrift direkt vor „1.“
  let kopf, zt, sch;
  if (iz >= 0 && ib >= 0 && ib < iz) { kopf = z.slice(0, ib); sch = z.slice(ib, iz); zt = z.slice(iz); }
  else {
    const a = iz >= 0 ? iz : z.findIndex(echt);
    let b = ib;
    if (b < 0) { b = z.length; if (a >= 0) { let j = -1; z.forEach((l, i) => { if (i >= a && echt(l)) j = i; }); b = j + 1; while (b < z.length && j >= 0 && z[b].t.length < 28 && !/[.!]$/.test(z[b].t) && !/^\d+\s*[.)]/.test(z[b].t) && !ueber(b)) b++; } }
    kopf = z.slice(0, a >= 0 ? a : ib >= 0 ? ib : 1); zt = a >= 0 ? z.slice(a, b) : []; sch = z.slice(a >= 0 ? b : ib >= 0 ? ib : 1);
  }
  // Name: größte Schrift über den Zutaten
  const meta = l => PORT.test(l.t) || (ZEITWORT.test(l.t) && minuten(l.t) > 0);
  const kand = kopf.filter(l => !meta(l) && /[a-zäöü]{3}/i.test(l.t) && l.t.length < 70);
  if (kand.length) {
    const h = l => l.h || 1, g = kand.reduce((a, b) => h(b) > h(a) * 1.15 ? b : a), i = kand.indexOf(g), teile = [g.t];
    for (let j = i + 1; j < kand.length && g.h && h(kand[j]) > g.h * .8 && teile.join(' ').length < 50; j++) teile.push(kand[j].t);
    r.n = teile.join(' ').replace(/-\s(?=[a-zäöü])/g, '').replace(/^[^\wÄÖÜäöü]+|[^\wÄÖÜäöüß)!?]+$/g, '').slice(0, 80);
    if (r.n.length > 4 && r.n === r.n.toUpperCase()) r.n = r.n.toLowerCase().replace(/(^|[\s-])(\S)/g, (_, a, b) => a + b.toUpperCase()).replace(/\s(Mit|Und|Ohne|Vom|Von|Im|In|Aus|Nach|Der|Die|Das|Zum|Für)(?=\s)/g, x => x.toLowerCase());
  }
  r.n = r.n.replace(/\s+Rezept$/i, '');
  // Portionen und Zeit
  const mz = kopf.concat(zt.filter(l => meta(l)), sch.filter(l => l.t.length < 45 && meta(l) && /zeit|portion|person|ergibt|gesamt/i.test(l.t)));
  const pl = mz.map(l => l.t.match(PORT)).find(Boolean);
  if (pl) { r.por = parseFloat((pl[2] || pl[1]).replace(',', '.')); r.einh = /^(port|pers)/i.test(pl[3]) ? 'Portionen' : /^st/i.test(pl[3]) ? 'Stück' : pl[3][0].toUpperCase() + pl[3].slice(1); }
  const zl = [...new Set(mz.filter(l => ZEITWORT.test(l.t) && minuten(l.t)).map(l => l.t))], ge = zl.find(t => /gesamt/i.test(t));
  r.min = ge ? minuten(ge.slice(ge.search(/gesamt/i))) : zl.reduce((s, t) => s + minuten(t), 0);
  // Zutaten
  zt.forEach((l, i) => {
    let t = l.t.replace(KREIS, '');
    if (!i && K_ZUT.test(t)) { t = t.replace(K_ZUT, '').replace(/^\W*(für\s.*)?/i, '').trim(); if (!t || PORT.test(t)) return; }
    if (K_ENDE.test(t)) return;
    if (meta(l) || UNTER.test(t)) return;
    const v = r.ing[r.ing.length - 1];
    if (!MENGE.test(t) && NICHT.test(t)) return; // „Backpulver brauchst du nicht“ ist keine Zutat
    if (v && (/^\(/.test(t) || (/\s(oder|und|statt)$/.test(v.roh) && !MENGE.test(t)) || (/^[a-zäöü]/.test(t) && !/^(etwas|eine?|einige|wenig)\s/.test(t) && !MENGE.test(t) && !einheit(t.split(' ')[0])))) { v.roh += ' ' + t; Object.assign(v, zutatZeile(v.roh)); return; }
    zutatTeile(t).forEach(s => { const x = zutatZeile(s); if (/[a-zäöüß]{2}/i.test(x.n)) r.ing.push({...x, roh: s}); });
  });
  // Portionen aus der gewählten Größe
  if (gr) {
    const w = gr.l[wahl], kg = w.e === 'kg' || w.e === 'l', m = kg ? w.m * 1000 : w.m, e = w.e === 'kg' ? 'g' : w.e === 'l' ? 'ml' : w.e;
    const passend = r.ing.find(x => x.e === w.e && x.m === w.m && (!von || x.n.toLowerCase().includes(von.toLowerCase().replace(/(en|n)$/, '')))) || (!von && r.ing.find(x => x.e === w.e && x.m === w.m));
    if (von && !passend && einheit(w.e)) r.ing.unshift({...zutatZeile(`${String(w.m).replace('.', ',')} ${w.e} ${von}`), roh: ''});
    const name = von || (passend ? passend.n.replace(/^(Ganze|Gemahlene)\s/, '') : '');
    r.por = m; r.einh = (einheit(e) ? (e + ' ' + name).trim() : /^(port|pers)/i.test(e) ? 'Portionen' : e || 'Portionen').slice(0, 20);
    if (!r.n && name) r.n = 'Rezept mit ' + name;
  }
  // Schritte: nummeriert, mit Punkten oder nach Absätzen
  const ab = [], rand = Math.max(0, ...sch.map(l => l.x1 || 0)); let p = null, vl = null, nrn = 0;
  // Hätte das erste Wort noch in die Zeile davor gepasst, wurde der Umbruch absichtlich gesetzt
  const absicht = (a, b) => !!(a && b && a.w && b.w && b.w[0] && a.s === b.s && a.x1 + (b.w[0].x1 - b.w[0].x0) + a.h * .6 < rand);
  const NR = /^(?:(?:schritt|Schritt|SCHRITT)\s*)?(\d{1,2})(?:\s*[.):]\s*(?=\D|$)|\s?,\s+(?=[A-ZÄÖÜ]))/;
  sch.forEach((l, li) => {
    if (ab.ende) return;
    if (ueber(z.indexOf(l))) { p = null; vl = null; return; }
    let t = l.t;
    if (K_ZUB.test(t)) { t = t.replace(K_ZUB, '').replace(/^\W+/, ''); if (!t) return; }
    if (K_ENDE.test(t)) { if (!sch.slice(li + 1).some(x => { const n = x.t.match(NR); return n && +n[1] === nrn + 1; })) ab.ende = true; return; }
    if (l.t.length < 45 && meta(l) && /zeit|portion|person|ergibt|gesamt/i.test(t)) return;
    const letzter = ab[ab.length - 1], fertig = !letzter || /[.!?:][")]?$/.test(letzter.t);
    const n = t.match(NR), lose = !n && fertig && t.match(/^(\d{1,2})\s+(?=[A-ZÄÖÜ])/), nur = /^schritt\s*\d+$/i.test(t);
    let neu = nur || (n && (+n[1] === 1 || +n[1] === nrn + 1 || fertig)) || (lose && +lose[1] === nrn + 1);
    if (neu) { nrn = +(n ? n[1] : lose ? lose[1] : t.match(/\d+/)[0]); t = nur ? '' : t.slice((n || lose)[0].length); }
    const punkt = /^(?:[•*·▪●○»«–—-]|[eoO0©®¢@°])\s+(?=[A-ZÄÖÜ0-9])/;
    let liste = false;
    if (punkt.test(t)) { t = t.replace(punkt, ''); liste = !neu; }
    t = t.replace(/^\W*[A-Za-z]{0,2}[)\]]\s+(?=[A-ZÄÖÜ])/, () => { liste = !neu; return ''; }); // Nummer in einem farbigen Kreis
    const absatz = fertig && (l.p !== p || absicht(vl, l)) && !ab.some(a => a.nr);
    if (neu || !letzter || p == null || (liste && (!letzter.nr || fertig) && !(letzter.nr && nrn)) || absatz) ab.push({t: '', nr: !!neu});
    const a = ab[ab.length - 1];
    if (!a.t) a.t = t;
    else if (/[a-zäöüß]-$/.test(a.t) && /^[a-zäöü]/.test(t)) a.t = a.t.slice(0, -1) + t;
    else if (a.zeilen === 1 && a.t.length < 45 && !/[.!?:,;-]$/.test(a.t) && /^[A-ZÄÖÜ]/.test(t) && absicht(vl, l)) a.t += ': ' + t; // fett gedruckter Titel über dem Schritt
    else a.t += t ? ' ' + t : '';
    if (t) a.zeilen = (a.zeilen || 0) + 1;
    p = l.p == null ? '' : l.p; vl = l;
  });
  const num = ab.some(a => a.nr);
  r.st = ab.flatMap(a => {
    if (num || a.t.length < 260) return [a.t];
    const s = a.t.split(/(?<=[a-zäöüß)]{2}[.!])\s+(?=[A-ZÄÖÜ])/), l = []; // lange Absätze in kleine Schritte teilen
    s.forEach(x => { if (l.length && l[l.length - 1].length < 90) l[l.length - 1] += ' ' + x; else l.push(x); }); return l;
  }).map(s => s.replace(/(\d{2,3})\s*[°*®º'"]?\s?[C€](?![a-zäöü])/g, '$1 °C').replace(/(?:\s+[@©®&#$*»«°~^]+)+$/, '').trim()).filter(s => /[a-zäöü]{3}/i.test(s));
  const back = /\b(back(?:en|ofen|blech|form|papier)|ofen|vorheizen|umluft)/i.test(alles); r.k = back ? 'b' : 'k';
  const nn = r.n.toLowerCase(), pass = Object.values(GERICHTE).find(g => g.n.split(/\s*&\s*/).some(w => nn.includes(w.toLowerCase()) || (w.length > 5 && nn.includes(w.toLowerCase().replace(/(en|n|s)$/, '')))));
  r.g = pass ? pass.n : /^gebrannte\s/i.test(r.n) ? GERICHTE.gebrannt.n : r.n;
  r.ing = r.ing.slice(0, 60).map(({roh, ...x}) => x);
  return r;
}

/* ---------- Texterkennung ---------- */
let ocrDa = null;
function ocrLaden() {
  const s = u => new Promise((ok, nein) => { const e = document.createElement('script'); e.src = u; e.onload = ok; e.onerror = () => { e.remove(); nein(new Error('laden')); }; document.head.append(e); });
  return ocrDa || (ocrDa = Promise.all(['leser', 'kern', 'deutsch'].map(n => s('ocr/' + n + '.js'))).catch(e => { ocrDa = null; throw e; }));
}
/** Schatten ausgleichen und auf eine gut lesbare Größe bringen */
function fotoVorbereiten(datei) {
  return new Promise((ok, nein) => {
    const b = new Image(), u = URL.createObjectURL(datei);
    b.onerror = () => { URL.revokeObjectURL(u); nein(new Error('bild')); };
    b.onload = () => {
      const f = Math.min(2, 2600 / Math.max(b.width, b.height)), w = Math.round(b.width * f), h = Math.round(b.height * f);
      const lein = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', {willReadFrequently: true}); x.imageSmoothingQuality = 'high'; return [c, x]; };
      const [c, x] = lein(w, h); x.drawImage(b, 0, 0, w, h);
      const [kl, kx] = lein(Math.min(900, w), Math.round(h * Math.min(900, w) / w)); kx.drawImage(c, 0, 0, kl.width, kl.height);
      const klein = kl.toDataURL('image/jpeg', .75), kd = kx.getImageData(0, 0, kl.width, kl.height).data, kf = kl.width / w;
      const grund = (px, py) => { const i = (Math.min(kl.height - 1, Math.max(0, Math.round(py * kf))) * kl.width + Math.min(kl.width - 1, Math.max(0, Math.round(px * kf)))) * 4; return kd[i] * .3 + kd[i + 1] * .59 + kd[i + 2] * .11; };
      const gw = Math.max(8, Math.round(w / 50)), gh = Math.max(8, Math.round(h / 50)), n = w * h;
      const bild = x.getImageData(0, 0, w, h), d = bild.data, g = new Uint8ClampedArray(n);
      let sum = 0; for (let i = 0; i < n; i++) sum += g[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
      if (sum / n < 100) for (let i = 0; i < n; i++) g[i] = 255 - g[i]; // helle Schrift auf dunklem Grund
      // Papierhelligkeit je Feld = fast hellster Wert, danach weich dazwischen
      const hell = new Float32Array(gw * gh), zahl = new Uint32Array(256);
      for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
        zahl.fill(0); let k = 0;
        for (let yy = Math.floor(gy * h / gh), ye = Math.floor((gy + 1) * h / gh); yy < ye; yy += 2) for (let xx = Math.floor(gx * w / gw), xe = Math.floor((gx + 1) * w / gw); xx < xe; xx += 2) { zahl[g[yy * w + xx]]++; k++; }
        let r = k * .15, v = 255; while (v > 0 && (r -= zahl[v]) > 0) v--; hell[gy * gw + gx] = Math.max(v, 40);
      }
      for (let yy = 0; yy < h; yy++) {
        const fy = Math.min(gh - 1, Math.max(0, (yy + .5) * gh / h - .5)), y0 = Math.floor(fy), y1 = Math.min(gh - 1, y0 + 1), ay = fy - y0;
        for (let xx = 0; xx < w; xx++) {
          const fx = Math.min(gw - 1, Math.max(0, (xx + .5) * gw / w - .5)), x0 = Math.floor(fx), x1 = Math.min(gw - 1, x0 + 1), ax = fx - x0, i = yy * w + xx;
          const hg = (hell[y0 * gw + x0] * (1 - ax) + hell[y0 * gw + x1] * ax) * (1 - ay) + (hell[y1 * gw + x0] * (1 - ax) + hell[y1 * gw + x1] * ax) * ay;
          const v = Math.min(255, g[i] * 245 / hg); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
        }
      }
      x.putImageData(bild, 0, 0); URL.revokeObjectURL(u); ok({c, klein, grund});
    };
    b.src = u;
  });
}
/** Sucht einen senkrechten Leerraum, der Spalten trennt: {x, y0, y1} oder null */
function spalte(z) {
  const h = z.map(l => l.h).sort((a, b) => a - b)[z.length >> 1] || 1, l = z.filter(l => l.c > 35).sort((a, b) => a.y0 - b.y0);
  const luecken = l.map(a => a.w.slice(1).map((w, i) => [a.w[i].x1, w.x0]).filter(g => g[1] - g[0] > h * 1.4));
  let best = null;
  for (const g of luecken.flat()) for (const x of [g[0] + h * .5, (g[0] + g[1]) / 2, g[1] - h * .5]) {
    const da = luecken.map(q => q.some(p => p[0] < x && p[1] > x)), n = da.filter(Boolean).length;
    if (n < 3 || (best && n <= best.n)) continue;
    const quer = a => a.w.some(w => w.x0 < x && w.x1 > x) || (a.x0 < x && a.x1 > x);
    let i = da.indexOf(true), j = da.lastIndexOf(true); const drin = l.slice(i, j + 1);
    if (drin.filter((a, k) => !da[i + k] && quer(a)).length > drin.length * .15) continue;
    while (i > 0 && !quer(l[i - 1]) && l[i].y0 - l[i - 1].y1 < h * 2) i--;
    while (j < l.length - 1 && !quer(l[j + 1])) j++;
    const s = l.slice(i, j + 1);
    best = {n, x, y0: Math.max(0, Math.min(...s.map(a => a.y0)) - h * .4), y1: Math.max(...s.map(a => a.y1)) + h * .4};
  }
  return best;
}
/** Liest ein oder mehrere Fotos und gibt {r: Rezept, bilder} zurück */
async function fotosLesen(dateien, stand) {
  stand(0);
  await ocrLaden();
  const blob = URL.createObjectURL(new Blob(['self.fetch=async()=>({ok:true,arrayBuffer:async()=>Uint8Array.from(atob("', OCR_DEUTSCH, '"),c=>c.charCodeAt(0)).buffer});\n', OCR_KERN], {type: 'text/javascript'})), z = [], bilder = [];
  let nr = 0, teil = 0, w = null;
  try {
    // Die Sprachdaten stecken im Arbeitsprogramm selbst, „fetch“ gibt dort nur sie zurück. So geht nichts ins Internet.
    let kaputt; const fehler = new Promise((_, n) => { kaputt = n; setTimeout(() => n(new Error('start')), 60000); }); fehler.catch(() => {});
    w = await Promise.race([Tesseract.createWorker('deu', 1, {errorHandler: () => kaputt(new Error('start')), workerPath: blob, workerBlobURL: false, corePath: 'kern.js', cacheMethod: 'none', logger: m => { if (m.status === 'recognizing text') stand((nr + 1 - .5 ** teil * (1 - m.progress / 2)) / dateien.length); }}), fehler]);
    for (const d of dateien) {
      const {c, klein, grund} = await fotoVorbereiten(d); bilder.push(klein);
      const lies = async (art, wo) => {
        await w.setParameters({tessedit_pageseg_mode: art});
        const {data} = await w.recognize(c, {rotateAuto: true, ...(wo ? {rectangle: wo} : {})}, {text: true, blocks: true});
        teil++;
        return (data.blocks || []).flatMap((b, bi) => b.paragraphs.flatMap((p, pi) => p.lines.map(l => ({t: l.text, c: l.confidence, s: nr, p: [nr, teil, bi, pi].join('-'), h: l.bbox.y1 - l.bbox.y0, ...l.bbox, w: l.words.map(w => ({...w.bbox, t: w.text, bg: grund(w.bbox.x0 - (w.bbox.y1 - w.bbox.y0) * .35, (w.bbox.y0 + w.bbox.y1) / 2)}))}))));
      };
      const mengen = q => q.filter(l => zutatZeile(l.t).m > 0 && l.t.length < 60).length;
      teil = 0; let q = await lies('3');
      if (mengen(q) < 3) { const q2 = await lies('6'); if (mengen(q2) > mengen(q)) q = q2; } // allein stehende Mengen übersieht die erste Leseart
      const sp = q.filter(l => mengenIn(l.t).filter(x => x.e).length > 2).length > 2 ? null : spalte(q); // Mengentabellen nicht zerschneiden
      if (sp) { // jede Spalte für sich lesen, sonst laufen die Zeilen ineinander
        const top = Math.round(sp.y0), height = Math.min(c.height, Math.round(sp.y1)) - top, x = Math.round(sp.x);
        let li = await lies('6', {left: 0, top, width: x, height}), re = await lies('6', {left: x, top, width: c.width - x, height});
        const m = l => (l.y0 + l.y1) / 2, gut = q => q.filter(l => nurM(l.t)).length;
        if (gut(li) > 1 && li.every(l => l.t.trim().length < 14)) li = li.map(l => { // reine Mengenspalte: Unlesbares aus der gemeinsamen Zeile nehmen
          if (nurM(l.t)) return l;
          const g = q.find(o => m(o) > l.y0 && m(o) < l.y1 && o.x1 > x), t = g && g.t.trim().match(MENGE), e = t && g.t.trim().slice(t[0].length).match(/^[a-zäöüß]+/i);
          return t ? {...l, c: 90, t: t[0] + (e && einheit(e[0]) ? e[0] : '')} : l;
        });
        if (li.length && re.length) q = q.filter(l => m(l) < sp.y0).concat(li, re, q.filter(l => m(l) > sp.y1));
      }
      z.push(...q);
      c.width = c.height = 0; nr++;
    }
  } finally { if (w) w.terminate(); URL.revokeObjectURL(blob); }
  return {r: zerlegen(z), z, bilder};
}
let leseNr = 0;
async function rezeptVomFoto(dateien) {
  const ich = ++leseNr, meins = F, k = $('#f-lesen'); if (!k) return;
  const da = () => ich === leseNr && F === meins && $('#f-lesen');
  k.innerHTML = `<p id="les-t">Ich lese das Rezept …</p><div class="ndtrack"><i id="les-b" style="width:3%"></i></div><p class="info">Das dauert meistens unter einer Minute. Bitte lass JustCook so lange offen.</p>`;
  if (N && N.wach) N.wach(true);
  try {
    const {r, bilder} = await fotosLesen(dateien, p => { const b = $('#les-b'); if (da() && b) b.style.width = Math.max(3, Math.round(p * 100)) + '%'; });
    if (!da()) return;
    if (!r.ing.length && r.st.join('').length < 40) throw new Error('leer');
    const zeig = () => { formular({...r, les: true, por: r.por || 2, einh: r.einh || 'Portionen', foto: F ? F.foto : ''}, true, null, bilder); if (N && N.wach) N.wach(false); };
    if (formText() !== F.alt) { k.innerHTML = leseKnopf(); fragen('Eingaben ersetzen?', 'Du hast schon etwas eingetippt. Das gelesene Rezept ersetzt es.', 'Ersetzen', zeig); } else zeig();
  } catch (e) {
    console.warn('Rezept lesen: ' + (e && e.stack || e));
    if (!da()) return;
    k.innerHTML = leseKnopf();
    melden(e.message === 'laden' ? (N ? 'Dafür brauchst du einmal die neue JustCook-APK.' : 'Beim ersten Mal brauchst du dafür Internet.') : e.message === 'bild' ? 'Dieses Bild kann ich nicht öffnen.' : e.message === 'leer' ? 'Ich konnte kein Rezept erkennen. Versuch ein helleres, gerades Foto.' : 'Das Lesen hat auf diesem Gerät nicht geklappt.');
  } finally { if (ich === leseNr && N && N.wach) N.wach(false); }
}
const leseKnopf = () => `<label class="btn full">${ic('foto')}Rezept vom Foto lesen<input type="file" id="f-les" accept="image/*" multiple hidden></label><p class="info">Für gedruckte Rezepte und Bildschirmfotos. Mehrere Seiten kannst du zusammen auswählen.</p>`;
