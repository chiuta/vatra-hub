// node build.mjs <vatra-core> <ieșire>  — asamblează prezentarea (rădăcină) și aplicația (/app/). Apache-2.0 — Alexio.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const [core, out] = process.argv.slice(2);
const layers = JSON.parse(readFileSync('layers.json', 'utf8'));
mkdirSync(out, { recursive: true });
cpSync('site', out, { recursive: true });
cpSync(`${core}/src/geo.js`, `${out}/app/geo.js`);
writeFileSync(`${out}/app/layers.js`, `globalThis.LAYERS = ${JSON.stringify(layers)};\n`);
for (const f of ['manifest.webmanifest', 'icon.svg']) cpSync(`${out}/app/${f}`, `${out}/${f}`);
console.log(`VATRA → ${out} (${layers.length} straturi)`);
