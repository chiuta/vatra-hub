// node build.mjs <vatra-core> <ieșire>  — asamblează prezentarea (rădăcină) și aplicația (/app/). Apache-2.0 — Alexio.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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
const html = readFileSync(`${out}/index.html`, 'utf8');
const P = { ...JSON.parse(html.match(/const P=(\{.*\});\n/)[1]), ...page };
const options = Object.entries(LANGS).filter(([l]) => P[l]).map(([l, n]) => `<option value="${l}">${n}</option>`).join('');
writeFileSync(`${out}/index.html`, html.replace(/const P=\{.*\};\n/, () => `const P=${JSON.stringify(P).replace(/</g, '\\u003c')};\n`).replace('<!--langs-->', () => options));
cpSync(`${core}/src/geo.js`, `${out}/app/geo.js`);
writeFileSync(`${out}/app/layers.js`, `globalThis.LAYERS = ${JSON.stringify(layers)};\nglobalThis.HUB_L10N = ${JSON.stringify(ui)};\n`);
cpSync(`${core}/art/vatra`, `${out}/app`, { recursive: true }); // sigla și cardul de share
cpSync(`${core}/art/vatra/og.jpg`, `${out}/og.jpg`);
for (const f of ['manifest.webmanifest', 'icon.svg', 'icon-180.png']) cpSync(`${out}/app/${f}`, `${out}/${f}`);
console.log(`VATRA → ${out} (${layers.length} straturi)`);
