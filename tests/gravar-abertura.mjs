// Grava a abertura quadro a quadro. Uso: node tests/gravar-abertura.mjs <url> <pasta> [largura] [altura] [fps]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const [url, pasta, l = 1280, a = 720, fps = 30] = process.argv.slice(2);
mkdirSync(pasta, { recursive: true });
const nav = await chromium.launch({ channel: 'chrome' });
const p = await nav.newPage({ viewport: { width: +l, height: +a } });
// Segura o relógio das animações para cada captura cair num instante exato.
await p.addInitScript(() => {
  const st = window.setTimeout; window.setTimeout = (f, t, ...r) => (t >= 2000 ? 0 : st(f, t, ...r));
  const original = Element.prototype.animate;
  Element.prototype.animate = function (...x) { const an = original.apply(this, x); an.pause(); an.currentTime = 0; return an; };
});
await p.goto(url, { waitUntil: 'networkidle' });
await p.evaluate(() => Promise.all([...document.images].filter((i) => i.loading === 'eager').map((i) => i.decode().catch(() => {}))));
const total = 4.1;
for (let i = 0; i <= total * fps; i++) {
  await p.evaluate((t) => {
    if (t >= 2870) document.documentElement.classList.remove('com-abertura', 'fechada');
    for (const an of document.getAnimations()) {
      an.pause();
      const daPagina = an instanceof CSSAnimation;
      an.currentTime = daPagina ? Math.max(0, t - 2870) : Math.min(t, 2870);
    }
  }, (i / fps) * 1000);
  await p.screenshot({ path: `${pasta}/q${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 });
}
await nav.close();
