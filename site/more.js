/* Aplicațiile care nu sunt straturi pe hartă. Apache-2.0 — Alexio. */
'use strict';
(() => {
  const box = document.getElementById('more');
  const draw = () => {
    const lang = document.documentElement.lang || 'ro';
    const wrap = document.createElement('div'); wrap.className = 'wrap'; wrap.style.textAlign = 'center';
    for (const m of globalThis.MORE) {
      const p = document.createElement('p'), a = document.createElement('a');
      a.href = `https://${m.id}.fediverse.ro/?lang=${lang}`; a.textContent = `${m.icon} ${m.name}`; a.style.cssText = 'font-weight:700;color:inherit';
      p.append(a, ' — ' + (m.desc[lang] ?? m.desc.en)); wrap.append(p);
    }
    box.replaceChildren(wrap);
  };
  draw();
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
