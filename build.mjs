// node build.mjs <vatra-core> <ieșire>  — asamblează prezentarea (rădăcină) și aplicația (/app/). Apache-2.0 — Alexio.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const [core, out] = process.argv.slice(2);
const layers = JSON.parse(readFileSync('layers.json', 'utf8'));
const { LANGS, extra } = await import(pathToFileURL(resolve(core, 'langs.mjs')));
const ui = {}, page = {};
for (const [l, name] of Object.entries(LANGS)) {
  const x = extra('.', l);
  if (!x) continue;
  ui[l] = { _: name, ...x.app }; page[l] = x.page;
  for (const layer of layers) if (x.labels[layer.id]) layer.label[l] = x.labels[layer.id];
}
mkdirSync(out, { recursive: true });
cpSync('site', out, { recursive: true });
// prezentarea se face cu același șablon ca la aplicații; textele proprii vin din site/pagina.json și i18n/
const texts = { ...JSON.parse(readFileSync('site/pagina.json', 'utf8')), ...page };
const { execFileSync } = await import('node:child_process');
const tmp = `${out}/.prezentare`;
mkdirSync(tmp, { recursive: true });
const ro = texts.ro;
writeFileSync(`${tmp}/app.json`, JSON.stringify({
  id: 'vatra', name: 'VATRA', repo: 'vatra-hub', color: '#c2410c', icon: '🔥', tagline: ro.h, reports: {},
  layers: layers.map(l => [l.id, l.name]),
  i18n: Object.fromEntries(Object.entries(texts).map(([l, t]) => [l, { tagline: t.h, reports: {} }])),
  landing: Object.fromEntries(Object.entries(texts).map(([l, t]) => [l, { headline: t.h, lead: t.lead, cards: [], faq: [] }]))
}));
execFileSync(process.execPath, [resolve(core, 'landing.mjs'), tmp, out], { stdio: 'inherit' });
rmSync(tmp, { recursive: true });
rmSync(`${out}/pagina.json`);
// statistici pe aplicație: secțiune proprie în prezentare, completată în pagină de stats.js
const home = readFileSync(`${out}/index.html`, 'utf8');
const mark = '<section id="how">';
if (!home.includes(mark)) throw new Error('nu găsesc locul pentru statistici în prezentare');
const css = '#stats .st-top{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-bottom:18px}#stats .st-top div{display:flex;flex-direction:column;text-align:center;padding:14px 22px;border-radius:16px;background:#fff;color:#16131f;box-shadow:0 6px 24px #0001}#stats .st-top b{font-size:1.7em}#stats .st-scroll{overflow-x:auto;background:#fff;color:#16131f;border-radius:16px;box-shadow:0 6px 24px #0001}#stats table{border-collapse:collapse;width:100%;font-size:.92em}#stats th,#stats td{padding:9px 12px;border-bottom:1px solid #eee;text-align:right;white-space:nowrap}#stats th:first-child{text-align:left;position:sticky;left:0;background:#fff}#stats td:nth-child(6){white-space:normal;min-width:11em}#stats a{color:inherit;text-decoration:none;font-weight:700}#stats .st-note{text-align:center;font-size:.85em;opacity:.75}';
writeFileSync(`${out}/index.html`, home.replace(mark, `<style>${css}</style><section id="stats"></section>\n<section id="more"></section>\n${mark}`)
  .replace('</body>', '<script src="app/layers.js"></script>\n<script src="stats.js"></script>\n<script src="more.js"></script>\n</body>'));
cpSync(`${core}/src/geo.js`, `${out}/app/geo.js`);
cpSync(`${core}/src/fedi.js`, `${out}/app/fedi.js`);
writeFileSync(`${out}/app/layers.js`, `globalThis.LAYERS = ${JSON.stringify(layers)};\nglobalThis.HUB_L10N = ${JSON.stringify(ui)};\nglobalThis.MORE = ${readFileSync('more.json', 'utf8')};\n`);
cpSync(`${core}/art/vatra`, `${out}/app`, { recursive: true }); // sigla și cardul de share
cpSync(`${core}/art/vatra/og.jpg`, `${out}/og.jpg`);
for (const f of ['manifest.webmanifest', 'icon.svg', 'icon-180.png']) cpSync(`${out}/app/${f}`, `${out}/${f}`);
console.log(`VATRA → ${out} (${layers.length} straturi)`);
