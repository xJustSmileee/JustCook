const N = window.JustCookNative || null;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const VERSION = $('meta[name="app-version"]').content;

/* ---------- Designs ---------- */
const DESIGNS = {
  kueche: {n: 'Gemütliche Landküche', bg: '#1a0f08', card: '#2e1c10', card2: '#402818', line: '#74502f', bar: '#140b05', accent: '#ffb35c', accent2: '#ffe08a', muted: '#d6bb9d', b1: '#b5561d', b2: '#7a5a1a'},
  sakura: {n: 'Kirschblüten-Nacht', bg: '#150a1d', card: '#2a1532', card2: '#3c1d43', line: '#693866', bar: '#10071a', accent: '#ff97bd', accent2: '#ffcf7a', muted: '#d3adc6', b1: '#b5376c', b2: '#9b2742'},
  wald: {n: 'Zauberwald-Küche', bg: '#06150f', card: '#0e291e', card2: '#17392b', line: '#33644c', bar: '#05110c', accent: '#74e39a', accent2: '#ffd36b', muted: '#a5c7b2', b1: '#1c7a4d', b2: '#66701b'},
  candy: {n: 'Candy-Backstube', bg: '#1e0c2c', card: '#351848', card2: '#48225f', line: '#77459a', bar: '#180824', accent: '#ff97d5', accent2: '#97f0dc', muted: '#d6b3e2', b1: '#b83a88', b2: '#7a45c0'}
};
const ICONS = {
  rezepte: '<path d="M4 5a2 2 0 0 1 2-2h5v17H6a2 2 0 0 0-2 2zM20 5a2 2 0 0 0-2-2h-5v17h5a2 2 0 0 1 2 2z"/>',
  vorrat: '<path d="M4 9h16l-1.5 11h-13zM8 9l3-6M16 9l-3-6M9 13v4M15 13v4"/>',
  geht: '<path d="M5 11h14v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM3 11h18M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>',
  fav: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z"/>',
  neu: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  zahn: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3"/>',
  suche: '<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>', zurueck: '<path d="m15 5-7 7 7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  ok: '<path d="m5 13 4 4L19 7"/>', uhr: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', stift: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>',
  weg: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', foto: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="4"/>'
};
const ic = (n, c) => `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------- Daten ---------- */
const LEER = () => ({v: 1, home: {salz: 1, pfeffer: 1, oel: 1}, fav: {}, weg: {}, eigen: [], zut: [], design: 'kueche'});
function pruefen(j) {
  let d; try { d = typeof j === 'string' ? JSON.parse(j) : j; } catch (e) { return null; }
  if (!d || typeof d !== 'object' || d.v !== 1 || !Array.isArray(d.eigen) || !Array.isArray(d.zut)) return null;
  const o = Object.assign(LEER(), d);
  for (const k of ['home', 'fav', 'weg']) if (!o[k] || typeof o[k] !== 'object') o[k] = {};
  o.zut = o.zut.filter(z => z && /^z[\w-]+$/.test(z.id) && typeof z.n === 'string').map(z => ({id: z.id, n: z.n.slice(0, 60), g: 'Eigene', v: -1}));
  const kennt = i => ZUTATEN[i] || o.zut.some(z => z.id === i);
  o.eigen = o.eigen.filter(r => r && /^e[\w-]+$/.test(r.id) && typeof r.n === 'string' && Array.isArray(r.ing) && Array.isArray(r.st)).map(r => ({
    id: r.id, n: r.n, txt: String(r.txt || ''), g: String(r.g || ''), k: ['k', 'b', 'kb'].includes(r.k) ? r.k : 'k', min: +r.min || 0, por: +r.por || 1, einh: String(r.einh || 'Portionen'),
    ing: r.ing.filter(x => x && kennt(x.i)).map(x => ({i: x.i, m: +x.m || 0, e: String(x.e || ''), o: !!x.o})), st: r.st.map(String),
    foto: /^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(r.foto || '') ? r.foto : ''
  }));
  if (!DESIGNS[o.design]) o.design = 'kueche';
  return o;
}
let D = (N ? pruefen(N.laden()) || pruefen(N.ladenAlt()) : (() => { try { return pruefen(localStorage.getItem('justcook')); } catch (e) { return null; } })()) || LEER();
function speichern() {
  let ok = false;
  try { const j = JSON.stringify(D); ok = N ? N.speichern(j) : (localStorage.setItem('justcook', j), true); } catch (e) {}
  if (!ok) melden('Speichern hat nicht geklappt. Vielleicht ist der Speicher voll.');
  return ok;
}
const zut = i => ZUTATEN[i] || D.zut.find(z => z.id === i) || {id: i, n: '?', g: '', v: -1};
const alleZut = () => Object.values(ZUTATEN).filter(z => z.g).concat(D.zut);
const alleRez = () => REZEPTE.filter(r => !D.weg[r.id]).concat(D.eigen);
const rezept = id => REZEPTE.find(r => r.id === id) || D.eigen.find(r => r.id === id);
/** Rezepte mit gleichem Gericht gehören zusammen. Eigene Rezepte merken sich den Namen des Gerichts. */
function gericht(r) {
  if (GERICHTE[r.g]) return GERICHTE[r.g];
  const n = (r.g || r.n).trim(), g = Object.values(GERICHTE).find(x => x.n.toLowerCase() === n.toLowerCase());
  return g || {id: 'g:' + n.toLowerCase(), n, k: r.k, z: '🍽️'};
}
function gerichte(liste) {
  const m = new Map();
  liste.forEach(r => { const g = gericht(r); if (!m.has(g.id)) m.set(g.id, {...g, r: []}); m.get(g.id).r.push(r); });
  return [...m.values()];
}
const hab = i => i === 'wasser' || !!D.home[i];
// Beim Filter „Ohne Milchprodukte“ nie Milch oder Butter als Ersatz vorschlagen
const ersatz = i => hab(i) ? null : (ERSATZ[i] || []).find(x => hab(x) && !(S.art === 'om' && MILCHIG.has(x))) || null;
// Eigene Zutaten kennt die App nicht genau, deshalb zählen sie hier nicht als sicher
const ohneMilch = r => r.ing.every(x => x.o || (!MILCHIG.has(x.i) && zut(x.i).v >= 0));
const fehlt = r => r.ing.filter(x => !x.o && !hab(x.i) && !ersatz(x.i)).map(x => x.i);
function art(r) {
  const p = r.ing.filter(x => !x.o).map(x => zut(x.i).v);
  if (p.includes(2)) return ''; if (p.includes(-1)) return '';
  return p.includes(1) ? 'Vegetarisch' : 'Vegan';
}
function menge(m) {
  if (!m) return '';
  const g = Math.floor(m + 1e-9), b = m - g;
  for (const [w, z] of [[.25, '¼'], [.5, '½'], [.75, '¾']]) if (Math.abs(b - w) < .03 && g < 10) return (g || '') + z;
  return String(m >= 20 ? Math.round(m) : Math.round(m * 10) / 10).replace('.', ',');
}
const zeit = m => !m ? '' : m < 60 ? m + ' Min.' : Math.floor(m / 60) + ' Std.' + (m % 60 ? ' ' + m % 60 + ' Min.' : '');

/* ---------- Bilder ---------- */
const KEKSE = /^\s*kekse?\s*$/i;
function bild(r, g) {
  g = g || gericht(r);
  // Eigene Rezepte oder Gerichte, die nur „Kekse“ heißen, haben ein eigenes Bild
  const nurKekse = r ? !GERICHTE[r.g] && [r.n, r.g].some(n => KEKSE.test(n || '')) : KEKSE.test(g.n);
  const src = (r && r.foto) || (r && IMG['r-' + r.id]) || (nurKekse && IMG['g-nurkekse']) || IMG['g-' + g.id];
  return src ? `<span class="cover" style="background-image:url(${src})"></span>` : `<span class="cover leer">${g.z}</span>`;
}
function design() {
  const t = DESIGNS[D.design], el = document.documentElement;
  for (const k of ['bg', 'card', 'card2', 'line', 'bar', 'accent', 'accent2', 'muted', 'b1', 'b2']) el.style.setProperty('--' + k, t[k]);
  const a = IMG['a-' + D.design], s = IMG['ic-' + D.design];
  el.style.setProperty('--img-a', a ? `url(${a})` : 'none');
  el.style.setProperty('--img-ic', s ? `url(${s})` : 'none');
  el.toggleAttribute('data-ic', !!s);
  const m = $('meta[name="theme-color"]'); if (m) m.content = t.bar;
  if (N && N.farbe) N.farbe(t.bar);
}

/* ---------- Seiten ---------- */
const S = {tab: 'rezepte', ger: null, rez: null, q: '', art: '', mit: {}, por: 0, vq: '', set: false};
const TABS = [['rezepte', 'Rezepte'], ['vorrat', 'Zuhause'], ['geht', 'Das geht'], ['fav', 'Favoriten'], ['neu', 'Neu']];
const passt = r => !S.art || (S.art === 'veg' ? !!art(r) : S.art === 'vegan' ? art(r) === 'Vegan' : S.art === 'om' ? ohneMilch(r) : r.k.includes(S.art));
const pillen = () => `<div class="pills">${[['', 'Alle'], ['k', 'Kochen'], ['b', 'Backen'], ['veg', 'Vegetarisch'], ['vegan', 'Vegan'], ['om', 'Ohne Milchprodukte']].map(([v, n]) => `<button class="pill ${S.art === v ? 'on' : ''}" data-a="art" data-v="${v}" aria-pressed="${S.art === v}">${n}</button>`).join('')}</div>`;
const suche = (id, v, p) => `<label class="search">${ic('suche')}<input id="${id}" value="${esc(v)}" placeholder="${p}" aria-label="${p}" autocomplete="off" enterkeyhint="search"></label>`;
const herz = r => `<button class="herz ${D.fav[r.id] ? 'on' : ''}" data-a="fav" data-v="${r.id}" aria-label="Favorit" aria-pressed="${!!D.fav[r.id]}">${ic('fav')}</button>`;
function stand(r) {
  const f = fehlt(r);
  if (!f.length) return `<span class="ok">Alles da</span>`;
  return `<span class="fehl">Fehlt: ${f.slice(0, 3).map(i => esc(zut(i).n)).join(', ')}${f.length > 3 ? ' und ' + (f.length - 3) + ' mehr' : ''}</span>`;
}
const zeile = r => `<div class="row"><button class="rowb" data-a="rez" data-v="${r.id}">${bild(r)}<span class="meta"><span class="t1">${esc(r.n)}</span><span class="t2">${[zeit(r.min), art(r)].filter(Boolean).join(' · ')}</span><span class="t3">${stand(r)}</span></span></button>${herz(r)}</div>`;
const leer = (t, k) => `<div class="empty">${t}${k || ''}</div>`;

function seiteRezepte() {
  const q = S.q.trim().toLowerCase();
  const l = alleRez().filter(passt);
  if (q) {
    const t = l.filter(r => (r.n + ' ' + gericht(r).n + ' ' + r.ing.map(x => zut(x.i).n).join(' ')).toLowerCase().includes(q));
    return t.length ? t.map(zeile).join('') : leer(`Zu „${esc(S.q)}“ gibt es noch kein Rezept.`);
  }
  const g = gerichte(l);
  return g.length ? `<div class="grid">${g.map(x => {
    const da = x.r.filter(r => !fehlt(r).length).length, eins = x.r.length === 1;
    return `<button class="pl" data-a="${eins ? 'rez' : 'ger'}" data-v="${esc(eins ? x.r[0].id : x.id)}">${bild(eins ? x.r[0] : null, x)}<span class="t1">${esc(x.n)}</span><span class="t2">${eins ? zeit(x.r[0].min) || '1 Rezept' : x.r.length + ' Rezepte'}${da ? ` · <b>${eins ? 'alles da' : da + ' möglich'}</b>` : ''}</span></button>`;
  }).join('')}</div>` : leer(alleRez().length ? 'Hier ist noch nichts.' : 'Du hast keine Rezepte.<br>Tippe unten auf „Neu“ oder hol die mitgelieferten in den Einstellungen zurück.');
}
function seiteGericht() {
  const g = gerichte(alleRez()).find(x => x.id === S.ger);
  if (!g) return leer('Hier gibt es keine Rezepte mehr.');
  // Zutaten, in denen sich die Rezepte unterscheiden
  const z = {}; g.r.forEach(r => r.ing.filter(x => !x.o).forEach(x => z[x.i] = (z[x.i] || 0) + 1));
  const w = Object.keys(z).filter(i => z[i] < g.r.length && !['wasser', 'salz', 'pfeffer', 'oel', 'backpulver', 'natron', 'essig'].includes(i)).sort((a, b) => z[b] - z[a]);
  const om = S.art === 'om';
  const l = g.r.filter(r => (!om || ohneMilch(r)) && Object.entries(S.mit).every(([i, m]) => r.ing.some(x => x.i === i && (m > 0 || !x.o)) === (m > 0)));
  l.sort((a, b) => fehlt(a).length - fehlt(b).length);
  return `<div class="kopf">${bild(null, g)}<div><h2>${esc(g.n)}</h2><p>${g.r.length === 1 ? '1 Rezept' : g.r.length + ' Rezepte'}</p></div></div>
  ${w.length > 1 ? `<div class="card"><h3>Was möchtest du nutzen?</h3><p>1× tippen: mit dieser Zutat. 2× tippen: ohne.</p><div class="chips">${g.r.some(ohneMilch) && !g.r.every(ohneMilch) || om ? `<button class="chip ${om ? 'on' : ''}" data-a="art" data-v="${om ? '' : 'om'}" aria-pressed="${om}">${om ? ic('ok') : ''}Ohne Milchprodukte</button>` : ''}${w.filter(i => !om || !MILCHIG.has(i)).map(i => { const m = S.mit[i] || 0; return `<button class="chip ${m > 0 ? 'on' : m < 0 ? 'ohne' : ''}" data-a="mit" data-v="${i}">${m < 0 ? 'ohne ' : ''}${esc(zut(i).n)}</button>`; }).join('')}</div>${Object.keys(S.mit).length ? '<button class="link" data-a="mitweg">Auswahl löschen</button>' : ''}</div>` : ''}
  ${l.length ? l.map(zeile).join('') : leer('Dafür gibt es kein passendes Rezept. Nimm eine Auswahl weg.')}
  <button class="btn sec full" data-a="neuzu" data-v="${esc(g.n)}">Eigenes Rezept für ${esc(g.n)}</button>`;
}
/** Nur Zutaten, die in den Rezepten der Sammlung vorkommen. Ein Ersatz wie Margarine bleibt sichtbar, solange er angetippt ist und gebraucht wird. */
function gebraucht() {
  const s = new Set(alleRez().flatMap(r => r.ing.map(x => x.i)));
  [...s].forEach(i => (ERSATZ[i] || []).forEach(x => { if (D.home[x]) s.add(x); }));
  return alleZut().filter(z => s.has(z.id));
}
function vorratListe() {
  const q = S.vq.trim().toLowerCase(), gr = {}, alle = gebraucht();
  if (!alle.length) return leer('Du hast noch keine Rezepte.<br>Hier stehen dann die Zutaten, die du dafür brauchst.');
  alle.filter(z => !q || z.n.toLowerCase().includes(q)).forEach(z => (gr[z.g] = gr[z.g] || []).push(z));
  return Object.entries(gr).map(([g, l]) => `<h3>${g}</h3><div class="chips">${l.map(z => `<button class="chip ${D.home[z.id] ? 'on' : ''}" data-a="home" data-v="${z.id}" aria-pressed="${!!D.home[z.id]}">${D.home[z.id] ? ic('ok') : ''}${esc(z.n)}</button>`).join('')}</div>`).join('') || leer(`„${esc(S.vq.trim())}“ braucht keins deiner Rezepte.`);
}
function vorratZahl() {
  const n = gebraucht().filter(z => D.home[z.id]).length, m = alleRez().filter(r => !fehlt(r).length).length;
  return `<b>${n}</b> ${n === 1 ? 'Zutat' : 'Zutaten'} zuhause, damit ${m === 1 ? 'geht' : 'gehen'} <b>${m}</b> ${m === 1 ? 'Rezept' : 'Rezepte'}`;
}
function seiteGeht() {
  const l = alleRez().filter(passt).map(r => ({r, f: fehlt(r).length})).filter(x => x.f < 3);
  const teil = (n, t) => { const a = l.filter(x => x.f === n); return a.length ? `<h3>${t} <small>${a.length}</small></h3>${a.map(x => zeile(x.r)).join('')}` : ''; };
  return pillen() + (l.some(x => !x.f) ? '' : leer('Mit deinen Zutaten geht gerade noch kein Rezept komplett.', '<button class="btn" data-a="tab" data-v="vorrat">Zutaten antippen</button>')) +
    teil(0, 'Kannst du sofort machen') + teil(1, 'Es fehlt nur 1 Zutat') + teil(2, 'Es fehlen 2 Zutaten');
}
function seiteFav() {
  const l = alleRez().filter(r => D.fav[r.id]);
  return l.length ? l.map(zeile).join('') : leer('Noch keine Favoriten.<br>Tippe bei einem Rezept auf das Herz.');
}
function seiteRezept() {
  const r = rezept(S.rez); if (!r) return leer('Dieses Rezept gibt es nicht mehr.');
  const f = S.por / r.por, e = D.eigen.includes(r);
  return `<div class="plhead">${bild(r)}<h2>${esc(r.n)}</h2>${r.txt ? `<p>${esc(r.txt)}</p>` : ''}<div class="tags">${r.min ? `<span>${ic('uhr')}${zeit(r.min)}</span>` : ''}${art(r) ? `<span>${art(r)}</span>` : ''}${e ? '<span>Eigenes Rezept</span>' : ''}</div></div>
  ${r.st.length ? `<button class="btn full" data-a="kochen">Los geht’s, Schritt für Schritt</button>` : ''}
  <div class="card"><div class="hd"><h3>Zutaten</h3><div class="por"><button data-a="por" data-v="-1" aria-label="Weniger">−</button><span>${menge(S.por)} ${esc(r.einh)}</span><button data-a="por" data-v="1" aria-label="Mehr">+</button></div></div>
  ${r.ing.map(x => { const h = hab(x.i), s = ersatz(x.i); return `<button class="ing" data-a="ing" data-v="${x.i}" ${x.i === 'wasser' ? 'disabled' : ''}><i class="${h ? 'da' : s ? 'er' : x.o ? 'egal' : 'nein'}">${h ? ic('ok') : ''}</i><span class="m">${[menge(x.m * f), esc(x.e)].filter(Boolean).join(' ')}</span><span class="z">${esc(zut(x.i).n)}${x.o ? ' <small>nach Wunsch</small>' : ''}${s && !x.o ? `<small class="b">Geht auch mit: ${esc(zut(s).n)}</small>` : ''}</span></button>`; }).join('')}
  <p class="info">Haken = hast du zuhause. Zum Ändern antippen.</p></div>
  ${r.st.length ? `<div class="card"><h3>Zubereitung</h3><ol class="st">${r.st.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>` : ''}
  <div class="duo"><button class="btn sec" data-a="bearb">${e ? 'Bearbeiten' : 'Eigene Version'}</button><button class="btn sec rot" data-a="loesch">Entfernen</button></div>`;
}
function seiteSet() {
  const w = REZEPTE.filter(r => D.weg[r.id]).length;
  return `<div class="card"><h3>Design</h3><div class="themes">${Object.entries(DESIGNS).map(([id, t]) => `<button class="theme ${D.design === id ? 'on' : ''}" data-a="design" data-v="${id}" style="background-color:${t.card2};background-image:${IMG['a-' + id] ? `url(${IMG['a-' + id]})` : `radial-gradient(circle at 70% 20%,${t.accent}88,transparent 60%),linear-gradient(135deg,${t.b1},${t.bg})`}"><span>${t.n}</span></button>`).join('')}</div></div>
  <div class="card"><h3>Rezepte</h3><p>${w ? (w === 1 ? '1 mitgeliefertes Rezept ist' : w + ' mitgelieferte Rezepte sind') + ' ausgeblendet.' : 'Du hast keine mitgelieferten Rezepte entfernt.'}</p>${w ? '<button class="btn sec full" data-a="zurueckholen">Mitgelieferte zurückholen</button>' : ''}${alleRez().length ? '<button class="btn sec rot full" data-a="alleweg">Alle Rezepte löschen</button>' : ''}</div>
  <div class="card"><h3>Sicherung</h3><p>Speichert Zutaten, Favoriten und eigene Rezepte in einer Datei.</p><div class="duo"><button class="btn sec" data-a="sichern">Sichern</button><label class="btn sec">Laden<input type="file" id="imp" accept=".json,application/json" hidden></label></div></div>
  <div class="card"><h3>Version ${VERSION}</h3><p>Updates kommen automatisch, sobald du Internet hast.</p>${N ? '<button class="btn sec full" data-a="update">Jetzt nach Updates suchen</button>' : ''}</div>`;
}

/* ---------- Anzeigen ---------- */
function zeigen(oben) {
  const unter = S.set || S.rez || S.ger, titel = S.set ? 'Einstellungen' : S.rez ? 'Rezept' : S.ger ? 'Varianten' : {rezepte: 'JustCook', vorrat: 'Zuhause', geht: 'Das geht', fav: 'Favoriten'}[S.tab];
  document.documentElement.toggleAttribute('data-sub', !!unter);
  $('header').innerHTML = (unter ? `<button class="back" data-a="zurueck">${ic('zurueck')}Zurück</button>` : `<h1>${titel}</h1>`) +
    (S.set ? '' : S.rez && rezept(S.rez) ? herz(rezept(S.rez)) : unter ? '' : `<button class="hbtn" data-a="set" aria-label="Einstellungen">${ic('zahn', 'zahn')}</button>`);
  const m = $('main'), y = m.scrollTop;
  m.innerHTML = S.set ? seiteSet() : S.rez ? seiteRezept() : S.ger ? seiteGericht() :
    S.tab === 'rezepte' ? suche('q', S.q, 'Rezept oder Zutat suchen') + pillen() + `<div id="liste">${seiteRezepte()}</div>` :
    S.tab === 'vorrat' ? `<p class="sub" id="zahl">${vorratZahl()}</p>` + suche('vq', S.vq, 'Zutat suchen') + `<div id="liste">${vorratListe()}</div>` :
    S.tab === 'geht' ? seiteGeht() : seiteFav();
  m.scrollTop = oben ? 0 : y;
  $('nav').innerHTML = TABS.map(([id, n]) => `<button data-a="tab" data-v="${id}" class="${S.tab === id ? 'on' : ''}">${ic(id)}<span>${n}</span></button>`).join('');
}
let mt; function melden(t) { const e = $('#toast'); e.textContent = t; e.classList.add('an'); clearTimeout(mt); mt = setTimeout(() => e.classList.remove('an'), 2800); }
let zuFn = null;
function fenster(h, cls, zu) { $('#ov').innerHTML = `<div class="blatt ${cls || ''}" role="dialog" aria-modal="true">${h}</div>`; $('#ov').classList.add('an'); zuFn = zu || schliessen; }
function schliessen() { $('#ov').classList.remove('an'); $('#ov').innerHTML = ''; zuFn = null; if (N && N.wach) N.wach(false); }
function fragen(t, txt, ja, fn, nein) {
  const f = document.createElement('div'); f.id = 'frage';
  f.innerHTML = `<div class="card" role="alertdialog"><h3>${esc(t)}</h3><p>${esc(txt)}</p><div class="duo"><button class="btn sec">${nein || 'Abbrechen'}</button><button class="btn">${esc(ja)}</button></div></div>`;
  const b = f.querySelectorAll('button'); b[0].onclick = () => f.remove(); b[1].onclick = () => { f.remove(); fn(); };
  document.body.append(f);
}

/* ---------- Kochmodus ---------- */
let KS = 0;
function kochmodus() {
  const r = rezept(S.rez), f = S.por / r.por, n = r.st.length;
  const w = r.st[KS].toLowerCase();
  const dabei = r.ing.filter(x => x.m && zut(x.i).n.toLowerCase().replace(/\(.*\)/, '').split(/\s+/).some(t => t.length > 2 && w.includes(t.length > 5 ? t.slice(0, -1) : t)));
  fenster(`<div class="hd"><span>Schritt ${KS + 1} von ${n}</span><button class="hbtn" data-a="ovzu" aria-label="Schließen">${ic('x')}</button></div>
  <div class="ndtrack"><i style="width:${(KS + 1) / n * 100}%"></i></div><div class="schritt"><p>${esc(r.st[KS])}</p>${dabei.length ? `<div class="chips">${dabei.map(x => `<span class="chip">${[menge(x.m * f), esc(x.e), esc(zut(x.i).n)].filter(Boolean).join(' ')}</span>`).join('')}</div>` : ''}</div>
  <div class="duo"><button class="btn sec" data-a="ks" data-v="-1" ${KS ? '' : 'disabled'}>Zurück</button><button class="btn" data-a="ks" data-v="1">${KS === n - 1 ? 'Fertig, guten Appetit!' : 'Weiter'}</button></div>`, 'voll');
  if (N && N.wach) N.wach(true);
}

/* ---------- Eigenes Rezept ---------- */
let F = null;
const EINH = ['', 'g', 'kg', 'ml', 'l', 'EL', 'TL', 'Prise', 'Stück', 'Dose', 'Päckchen', 'Zehe', 'Handvoll'];
const ingZeile = x => {
  const e = x ? x.e : 'g';
  return `<div class="inz"><input class="f-n" list="zl" placeholder="Zutat" aria-label="Zutat" value="${x ? esc(x.n || zut(x.i).n) : ''}" maxlength="60"><input class="f-m" inputmode="decimal" placeholder="Menge" aria-label="Menge" value="${x && x.m ? String(x.m).replace('.', ',') : ''}"><select class="f-e" aria-label="Einheit">${(EINH.includes(e) ? EINH : EINH.concat(e)).map(v => `<option value="${esc(v)}" ${v === e ? 'selected' : ''}>${esc(v) || '–'}</option>`).join('')}</select><label class="f-o"><input type="checkbox" ${x && x.o ? 'checked' : ''}>nach Wunsch</label><button data-a="inzweg" aria-label="Zutat entfernen">${ic('x')}</button></div>`;
};
function formular(r, neu, zu, bilder) {
  F = {id: r && !neu ? r.id : null, foto: r ? r.foto || '' : '', alt: ''};
  const g = r ? r.les ? r.g : gericht(r).n : zu || '', k = r ? r.k : 'k';
  fenster(`<div class="hd"><h2>${F.id ? 'Rezept bearbeiten' : 'Neues Rezept'}</h2><button class="hbtn" data-a="ovzu" aria-label="Schließen">${ic('x')}</button></div>
  <div class="form${r && r.les ? ' les' : ''}">${r && r.les ? `<div class="card"><h3>Fertig gelesen</h3><p>Bitte prüfe kurz alles, vor allem die Mengen. Wo keine Menge erkannt wurde, ist das Feld umrandet. Dann tippe unten auf „Rezept speichern“.</p><details><summary>Foto zum Vergleichen</summary>${bilder.map(b => `<img src="${b}" alt="Foto vom Rezept">`).join('')}</details></div>` : !r ? `<div id="f-lesen">${leseKnopf()}</div>` : ''}<label>Name<input id="f-name" maxlength="80" value="${r ? esc(r.n) + (neu && !r.les ? ' (meine Version)' : '') : ''}" placeholder="z. B. Omas Pancakes"></label>
  <label>Gehört zu <small>Rezepte mit gleichem Gericht stehen zusammen</small><input id="f-ger" list="gl" maxlength="60" value="${esc(g)}" placeholder="z. B. Pancakes"></label>
  <div class="kind">${[['k', 'Kochen'], ['b', 'Backen'], ['kb', 'Beides']].map(([v, n]) => `<button class="chip ${k === v ? 'on' : ''}" data-a="fk" data-v="${v}">${n}</button>`).join('')}</div>
  <div class="drei"><label>Minuten<input id="f-min" inputmode="numeric" value="${r && r.min || ''}" placeholder="30"></label><label>Menge<input id="f-por" inputmode="decimal" value="${r ? String(r.por).replace('.', ',') : '2'}"></label><label>Einheit<input id="f-einh" maxlength="20" value="${r ? esc(r.einh) : 'Portionen'}"></label></div>
  <div class="fotoz"><span id="f-bild"></span><label class="btn sec">${ic('foto')}Bild vom Essen<input type="file" id="f-foto" accept="image/*" hidden></label><button class="link" data-a="fotoweg">Bild entfernen</button></div>
  <h3>Zutaten</h3><div id="f-ing">${r ? r.ing.map(ingZeile).join('') : ingZeile() + ingZeile() + ingZeile()}</div><button class="btn sec full" data-a="inz">Zutat hinzufügen</button>
  <h3>Zubereitung</h3><textarea id="f-st" rows="7" aria-label="Zubereitung" placeholder="Jeder Schritt in eine neue Zeile">${r ? esc(r.st.join('\n')) : ''}</textarea>
  <button class="btn full" data-a="fspeichern">Rezept speichern</button></div>
  <datalist id="zl">${Object.values(ZUTATEN).filter(z => z.g).concat(gebraucht().filter(z => z.g === 'Eigene')).map(z => `<option value="${esc(z.n)}">`).join('')}</datalist><datalist id="gl">${gerichte(alleRez()).map(x => `<option value="${esc(x.n)}">`).join('')}</datalist>`, 'voll', formZu);
  fotoZeigen(); F.alt = r && r.les ? null : formText();
}
const formText = () => [...document.querySelectorAll('#ov input:not([type=file]),#ov textarea,#ov select')].map(e => e.type === 'checkbox' ? e.checked : e.value).join('|') + $('.kind .on').dataset.v + F.foto.length;
function formZu() { if (formText() === F.alt) { F = null; schliessen(); } else fragen('Eingaben verwerfen?', 'Was du eingetippt hast, geht verloren.', 'Verwerfen', () => { F = null; schliessen(); }, 'Weiter schreiben'); }
function fotoZeigen() { $('#f-bild').innerHTML = F.foto ? `<span class="cover" style="background-image:url(${F.foto})"></span>` : ''; $('[data-a=fotoweg]').hidden = !F.foto; }
const zahl = s => { const n = parseFloat(String(s).replace(',', '.')); return isFinite(n) && n > 0 ? n : 0; };
const neuId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function zutId(n) {
  const v = n.toLowerCase(), z = alleZut().concat(ZUTATEN.wasser).find(z => z.n.toLowerCase() === v);
  if (z) return z.id;
  const id = neuId('z'); D.zut.push({id, n, g: 'Eigene', v: -1}); return id;
}
function formSpeichern() {
  const n = $('#f-name').value.trim();
  if (!n) { melden('Bitte gib dem Rezept einen Namen.'); $('#f-name').focus(); return; }
  const z = [...document.querySelectorAll('.inz')].map(e => ({n: e.querySelector('.f-n').value.trim(), m: zahl(e.querySelector('.f-m').value), e: e.querySelector('.f-e').value, o: e.querySelector('.f-o input').checked})).filter(x => x.n);
  if (!z.length) { melden('Bitte trage mindestens eine Zutat ein.'); return; }
  const vor = JSON.stringify(D);
  const r = {id: F.id || neuId('e'), n, txt: F.id ? rezept(F.id).txt : '', g: $('#f-ger').value.trim() || n, k: $('.kind .on').dataset.v, min: Math.round(zahl($('#f-min').value)), por: zahl($('#f-por').value) || 1, einh: $('#f-einh').value.trim() || 'Portionen',
    ing: z.map(x => ({i: zutId(x.n), m: x.m, e: x.m ? x.e : '', o: x.o})), st: $('#f-st').value.split('\n').map(s => s.trim()).filter(Boolean), foto: F.foto};
  const i = D.eigen.findIndex(x => x.id === r.id);
  if (i < 0) D.eigen.push(r); else D.eigen[i] = r;
  if (!speichern()) { D = JSON.parse(vor); return; }
  F = null; schliessen(); S.set = false; S.rez = r.id; S.por = r.por; if (S.ger) S.ger = gericht(r).id; S.mit = {}; zeigen(true); melden('Gespeichert');
}
function fotoLesen(d) {
  const b = new Image(), l = new FileReader();
  b.onload = () => {
    const f = Math.min(1, 720 / Math.max(b.width, b.height)), c = document.createElement('canvas');
    c.width = Math.round(b.width * f); c.height = Math.round(b.height * f); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
    if (F) { F.foto = c.toDataURL('image/jpeg', .8); fotoZeigen(); }
  };
  b.onerror = () => melden('Dieses Bild kann ich nicht öffnen.');
  l.onload = () => { b.src = l.result; }; l.readAsDataURL(d);
}

/* ---------- Tippen ---------- */
function umschalten(i) { if (D.home[i]) delete D.home[i]; else D.home[i] = 1; speichern(); }
const A = {
  tab(v) { if (v === 'neu') return formular(null, true); Object.assign(S, {tab: v, ger: null, rez: null, set: false, mit: {}}); zeigen(true); },
  art(v) { S.art = v; zeigen(); },
  ger(v) { S.ger = v; S.mit = {}; merken(); zeigen(true); },
  rez(v) { S.rez = v; S.por = rezept(v).por; merken(); zeigen(true); },
  set() { S.set = true; merken(); zeigen(true); },
  zurueck() { justcookBack(); },
  fav(v) { if (D.fav[v]) delete D.fav[v]; else D.fav[v] = 1; speichern(); zeigen(); },
  mit(v) { const m = S.mit[v] || 0; if (!m) S.mit[v] = 1; else if (m > 0) S.mit[v] = -1; else delete S.mit[v]; zeigen(); },
  mitweg() { S.mit = {}; zeigen(); },
  home(v) { umschalten(v); $('#liste').innerHTML = vorratListe(); $('#zahl').innerHTML = vorratZahl(); },
  ing(v) { umschalten(v); zeigen(); },
  por(v) { const r = rezept(S.rez), s = r.por >= 6 ? r.por / 2 : 1; S.por = Math.max(Math.min(s, r.por), S.por + v * s); zeigen(); },
  kochen() { KS = 0; kochmodus(); },
  ks(v) { KS += +v; if (KS >= rezept(S.rez).st.length) schliessen(); else kochmodus(); },
  ovzu() { zuFn && zuFn(); },
  bearb() { const r = rezept(S.rez); formular(r, !D.eigen.includes(r)); },
  neuzu(v) { formular(null, true, v); },
  loesch() {
    const r = rezept(S.rez), e = D.eigen.includes(r);
    fragen('Rezept entfernen?', e ? `„${r.n}“ wird endgültig gelöscht.` : `„${r.n}“ wird ausgeblendet. In den Einstellungen kannst du es zurückholen.`, 'Entfernen', () => {
      if (e) D.eigen = D.eigen.filter(x => x !== r); else D.weg[r.id] = 1;
      delete D.fav[r.id]; speichern(); const g = gericht(r).id; justcookBack();
      if (S.ger === g && !gerichte(alleRez()).some(x => x.id === g)) justcookBack();
      melden('Entfernt');
    });
  },
  alleweg() {
    const e = D.eigen.length;
    fragen('Alle Rezepte löschen?', (e ? (e === 1 ? 'Dein eigenes Rezept wird' : `Deine ${e} eigenen Rezepte werden`) + ' endgültig gelöscht. Mach vorher am besten eine Sicherung. ' : '') + 'Die mitgelieferten Rezepte werden ausgeblendet, die kannst du hier zurückholen. Deine Favoriten werden geleert, deine Zutaten bleiben.', 'Alle löschen', () => {
      const vor = JSON.stringify(D);
      D.eigen = []; D.fav = {}; REZEPTE.forEach(r => D.weg[r.id] = 1);
      if (!speichern()) { D = JSON.parse(vor); return; }
      Object.assign(S, {ger: null, rez: null, mit: {}}); zeigen(); melden('Alle Rezepte sind gelöscht');
    });
  },
  zurueckholen() { D.weg = {}; speichern(); zeigen(); melden('Die mitgelieferten Rezepte sind wieder da'); },
  design(v) { D.design = v; speichern(); design(); zeigen(); },
  sichern() {
    const j = JSON.stringify(D), n = 'JustCook-Sicherung-' + new Date().toISOString().slice(0, 10) + '.json';
    if (N) return melden(N.sichern(n, j) ? 'Gespeichert unter Dokumente/JustCook' : 'Das hat nicht geklappt.');
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([j], {type: 'application/json'})); a.href = u; a.download = n; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
  },
  update() { melden('Ich schaue nach …'); N.updateSuchen(); },
  fk(v) { document.querySelectorAll('.kind .chip').forEach(b => b.classList.toggle('on', b.dataset.v === v)); },
  inz() { $('#f-ing').insertAdjacentHTML('beforeend', ingZeile()); $('#f-ing').lastElementChild.querySelector('input').focus(); },
  inzweg(v, e) { e.closest('.inz').remove(); },
  fotoweg() { F.foto = ''; fotoZeigen(); },
  fspeichern: formSpeichern
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled && !$('#frage')) A[b.dataset.a](b.dataset.v, b); });
document.addEventListener('input', e => {
  if (e.target.id === 'q') { S.q = e.target.value; $('#liste').innerHTML = seiteRezepte(); }
  if (e.target.id === 'vq') { S.vq = e.target.value; $('#liste').innerHTML = vorratListe(); }
});
document.addEventListener('change', e => {
  const d = e.target.files && e.target.files[0]; if (!d) return;
  if (e.target.id === 'f-foto') fotoLesen(d);
  if (e.target.id === 'f-les') rezeptVomFoto([...e.target.files].slice(0, 6));
  if (e.target.id === 'imp') d.text().then(t => {
    const n = pruefen(t); if (!n) return melden('Das ist keine JustCook-Sicherung.');
    fragen('Sicherung laden?', 'Deine jetzigen Zutaten, Favoriten und eigenen Rezepte werden ersetzt.', 'Laden', () => { const alt = D; D = n; if (!speichern()) { D = alt; return; } design(); zeigen(); melden('Sicherung geladen'); });
  });
  e.target.value = '';
});

/* ---------- Szene beim Scrollen abdunkeln ---------- */
$('main').addEventListener('scroll', e => $('#hero').style.setProperty('--sc', Math.min(.82, e.target.scrollTop / 260).toFixed(2)), {passive: true});

/* ---------- Zurück, Updates ---------- */
const hoehe = []; const merken = () => hoehe.push($('main').scrollTop);
window.justcookBack = () => {
  if ($('#frage')) { $('#frage').remove(); return true; }
  if (zuFn) { zuFn(); return true; }
  if (S.set) S.set = false; else if (S.rez) S.rez = null; else if (S.ger) { S.ger = null; S.mit = {}; }
  else if (S.tab !== 'rezepte') { A.tab('rezepte'); return true; } else return false;
  zeigen(); $('main').scrollTop = hoehe.pop() || 0; return true;
};
window.justcookFrei = () => !zuFn && !$('#frage');
window.justcookUpdate = s => melden(s === 'aktuell' ? 'Du hast schon die neueste Version.' : 'Gerade nicht möglich. Hast du Internet?');
design(); zeigen(true);
