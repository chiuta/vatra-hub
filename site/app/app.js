/* VATRA — toate straturile pe o singură hartă. Raportările se fac în aplicația fiecărui strat. Apache-2.0 — Alexio. */
'use strict';
const DATA = 'https://chiuta.ro/vatra-date/';
const L10N = {
  ro: { _: 'Română', near: '📍 Ce am aproape?', inview: '{n} puncte în zonă', loading: 'Se încarcă…', none: 'Alege cel puțin un strat.', noloc: 'Fără localizare: mută harta manual.', nothing: 'nimic cunoscut', walk: '~{n} min pe jos', open: 'Deschis acum', closed: 'Închis acum', go: '🧭 Du-mă acolo', app: 'Deschide în {a}', sos: 'Urgență: sună ÎNTÂI la 112.' },
  en: { _: 'English', near: '📍 What is near me?', inview: '{n} places in view', loading: 'Loading…', none: 'Pick at least one layer.', noloc: 'No location: move the map by hand.', nothing: 'nothing known', walk: '~{n} min walk', open: 'Open now', closed: 'Closed now', go: '🧭 Take me there', app: 'Open in {a}', sos: 'Emergency: call 112 FIRST.' },
  hu: { _: 'Magyar', near: '📍 Mi van a közelemben?', inview: '{n} pont a térképen', loading: 'Betöltés…', none: 'Válassz legalább egy réteget.', noloc: 'Nincs helymeghatározás: mozgasd kézzel a térképet.', nothing: 'nincs ismert hely', walk: '~{n} perc gyalog', open: 'Most nyitva', closed: 'Most zárva', go: '🧭 Vigyél oda', app: 'Megnyitás: {a}', sos: 'Vészhelyzet: ELŐSZÖR hívd a 112-t.' },
  de: { _: 'Deutsch', near: '📍 Was ist in der Nähe?', inview: '{n} Orte im Ausschnitt', loading: 'Lädt…', none: 'Wähle mindestens eine Ebene.', noloc: 'Kein Standort: Karte von Hand verschieben.', nothing: 'nichts bekannt', walk: '~{n} Min. zu Fuß', open: 'Jetzt geöffnet', closed: 'Jetzt geschlossen', go: '🧭 Bring mich hin', app: 'In {a} öffnen', sos: 'Notfall: ZUERST 112 anrufen.' },
  fr: { _: 'Français', near: '📍 Qu’y a-t-il près de moi ?', inview: '{n} lieux dans la vue', loading: 'Chargement…', none: 'Choisissez au moins une couche.', noloc: 'Pas de localisation : déplacez la carte.', nothing: 'rien de connu', walk: '~{n} min à pied', open: 'Ouvert', closed: 'Fermé', go: '🧭 Y aller', app: 'Ouvrir dans {a}', sos: 'Urgence : appelez D’ABORD le 112.' }
};
Object.assign(L10N, globalThis.HUB_L10N);
const G = globalThis.VatraGeo, $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('vatra:' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('vatra:' + k, JSON.stringify(v)); } catch {} } };
let lang = store.get('lang', (navigator.language || 'ro').split('-')[0].replace(/^fil$/, 'tl').replace(/^n[on]$/, 'nb')); if (!L10N[lang]) lang = 'en';
const t = (k, v = {}) => (L10N[lang][k] ?? L10N.en[k]).replace(/\{(\w+)\}/g, (_, n) => v[n]);
const active = new Set(store.get('layers', ['cismeaua', 'farmacia']));
const state = Object.fromEntries(LAYERS.map(l => [l.id, { index: null, counties: {}, bad: new Set() }]));
const map = L.map('map', { zoomControl: false }).setView(store.get('view', [44.4268, 26.1025]), 14);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap (ODbL)' }).addTo(map);
const group = L.layerGroup().addTo(map);
let me = null;
// legături distribuite: ?lat=…&lon=… (opțional &z=…)
const link = new URLSearchParams(location.search), at = [Number(link.get('lat') ?? NaN), Number(link.get('lon') ?? NaN)];
if (at.every(Number.isFinite)) map.setView(at, Number(link.get('z')) || 17);
// LIBER și TRONUL își publică singure datele, în formatul lor; le aducem la [lat, lon, id, nume, {etichete}]
const ADAPT = {
  liber: r => [r[0], r[1], 'p:' + r[0] + ',' + r[1], r[2], {}],
  tronul: r => [r[0], r[1], r[2], r[3], { opening_hours: r[7] }]
};
const base = l => l.data || DATA + l.id + '/';
const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };

async function load(l, everywhere) {
  const s = state[l.id];
  try {
    if (!s.index) {
      s.index = await json(base(l) + 'index.json');
      if (!l.data) try { const r = await json(base(l) + 'reports.json'); for (const [id, v] of Object.entries(r.points || {})) if (l.bad.includes(v.type)) s.bad.add(id); s.added = r.added || []; } catch {}
    }
    const b = map.getBounds();
    await Promise.all(Object.entries(s.index.files).map(async ([c, f]) => {
      if (everywhere && f.cc && f.cc !== 'RO') return;
      const hit = everywhere || (f.b[0] <= b.getNorth() && f.b[2] >= b.getSouth() && f.b[1] <= b.getEast() && f.b[3] >= b.getWest());
      if (!hit || s.counties[c]) return;
      s.counties[c] = [];
      try { const p = (await json(base(l) + c + '.json')).p; s.counties[c] = ADAPT[l.id] ? p.map(ADAPT[l.id]) : p; } catch { delete s.counties[c]; }
    }));
  } catch { /* stratul nu are încă date */ }
}
const points = l => [...Object.values(state[l.id].counties).flat(), ...(state[l.id].added || [])];
const appLink = (l, p) => (l.url || `https://${l.id}.fediverse.ro/app/`) + (l.url && !l.deep ? '' : `?lat=${p[0]}&lon=${p[1]}&z=18`);
function card(l, p) {
  const d = el('div', '', 'item'); d.style.setProperty('--c', l.color);
  d.append(el('b', l.icon + ' ' + (p?.[3] || (l.label[lang] ?? l.label.en))));
  if (!p) { d.append(el('div', t('nothing'))); return d; }
  if (me) { const m = G.dist(me[0], me[1], p[0], p[1]); d.append(el('div', G.fmtDist(m) + (m <= 5000 ? ' · ' + t('walk', { n: G.walkMin(m) }) : ''))); }
  const open = G.isOpen(p[4].opening_hours); if (open !== null) d.append(el('div', '🕒 ' + t(open ? 'open' : 'closed')));
  const go = el('a', t('go')); go.href = `geo:${p[0]},${p[1]}?q=${p[0]},${p[1]}`;
  const app = el('a', t('app', { a: l.name })); app.href = appLink(l, p);
  const fed = el('button', '🌐 ' + VatraFedi.t(lang, 'share'), 'fedi');
  fed.onclick = () => VatraFedi.share(`${p[3] || (l.label[lang] ?? l.label.en)}\nhttps://vatra.fediverse.ro/app/?lat=${p[0]}&lon=${p[1]}\n#${VatraFedi.tagFor(l.name)} #VatraRO`, lang);
  d.append(go, app, fed); return d;
}
function sheet(cards, sos) { $('body').replaceChildren(...(sos ? [el('p', t('sos'), 'notice')] : []), ...cards); $('sheet').hidden = false; }
const SOS = ['defibrilatorul', 'scutul', 'spitalul'];
function render() {
  group.clearLayers();
  const b = map.getBounds(), z = map.getZoom(); let n = 0;
  for (const l of LAYERS) {
    if (!active.has(l.id)) continue;
    const inView = points(l).filter(p => b.contains([p[0], p[1]])); n += inView.length;
    const cells = new Map();
    for (const p of inView) {
      const q = map.project([p[0], p[1]], z), k = z >= 15 ? p[2] : Math.floor(q.x / 80) + '_' + Math.floor(q.y / 80);
      (cells.get(k) || cells.set(k, []).get(k)).push(p);
    }
    for (const g of cells.values()) {
      if (g.length === 1) {
        const p = g[0];
        L.circleMarker([p[0], p[1]], { radius: 7, weight: 2, color: '#fff', fillColor: state[l.id].bad.has(p[2]) ? '#999' : l.color, fillOpacity: .95 }).on('click', () => sheet([card(l, p)], SOS.includes(l.id))).addTo(group);
      } else {
        const at = [g.reduce((s, p) => s + p[0], 0) / g.length, g.reduce((s, p) => s + p[1], 0) / g.length];
        L.marker(at, { title: (l.label[lang] ?? l.label.en) + ': ' + g.length, icon: L.divIcon({ className: 'cl', iconSize: [34, 34], html: `<div style="--c:${l.color}">${g.length}</div>` }) }).on('click', () => map.setView(at, Math.min(15, z + 2))).addTo(group);
      }
    }
  }
  $('status').textContent = active.size ? t('inview', { n }) : t('none');
}
async function refresh() { await Promise.all(LAYERS.filter(l => active.has(l.id)).map(l => load(l))); render(); }
$('near').onclick = () => navigator.geolocation?.getCurrentPosition(async pos => {
  me = [pos.coords.latitude, pos.coords.longitude]; map.setView(me, 15);
  $('status').textContent = t('loading');
  const chosen = LAYERS.filter(l => active.has(l.id));
  const cards = await Promise.all(chosen.map(async l => {
    const nearest = () => points(l).filter(p => !state[l.id].bad.has(p[2]) && G.isOpen(p[4].opening_hours) !== false).sort((a, c) => G.dist(...me, a[0], a[1]) - G.dist(...me, c[0], c[1]))[0];
    await load(l); let best = nearest();
    if (!best || G.dist(...me, best[0], best[1]) > 2000) { await load(l, true); best = nearest(); }
    return card(l, best);
  }));
  render(); if (chosen.length) sheet(cards, chosen.some(l => SOS.includes(l.id)));
}, () => { $('status').textContent = t('noloc'); }, { enableHighAccuracy: true, timeout: 12000 });
function texts() {
  document.documentElement.lang = lang;
  document.documentElement.dir = ['yi', 'ar', 'fa', 'ur', 'he', 'ps'].includes(lang) ? 'rtl' : 'ltr';
  $('near').textContent = t('near');
  $('layers').replaceChildren(...LAYERS.map(l => {
    const b = el('button', l.icon + ' ' + (l.label[lang] ?? l.label.en)); b.style.setProperty('--c', l.color); b.setAttribute('aria-pressed', active.has(l.id));
    b.onclick = () => { active.has(l.id) ? active.delete(l.id) : active.add(l.id); b.setAttribute('aria-pressed', active.has(l.id)); store.set('layers', [...active]); render(); refresh(); };
    return b;
  }), ...(globalThis.MORE || []).map(m => {
    const a = el('a', `${m.icon} ${m.name} ↗`); a.title = m.desc[lang] ?? m.desc.en;
    const href = () => { const c = map.getCenter(); a.href = `https://${m.id}.fediverse.ro/app/?lang=${lang}&lat=${c.lat.toFixed(5)}&lon=${c.lng.toFixed(5)}`; };
    href(); a.onclick = href; return a;
  }));
}
for (const [code, d] of Object.entries(L10N)) { const o = el('option', d._); o.value = code; $('lang').append(o); }
$('lang').value = lang;
$('lang').onchange = () => { lang = $('lang').value; store.set('lang', lang); $('sheet').hidden = true; texts(); render(); };
$('close').onclick = () => { $('sheet').hidden = true; };
map.on('moveend', () => { const c = map.getCenter(); store.set('view', [c.lat, c.lng]); refresh(); });
texts(); $('status').textContent = t('loading'); refresh();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
