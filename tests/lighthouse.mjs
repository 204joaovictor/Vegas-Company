// Mede as páginas no perfil de celular do Lighthouse. Uso: npm run test:lighthouse [-- /caminho/ ...]
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { mkdirSync, writeFileSync } from 'node:fs';
const caminhos = process.argv.slice(2).length ? process.argv.slice(2) : ['/', '/trabalhos/', '/servicos/', '/eventos/', '/sobre/', '/contato/'];
const chrome = await launch({ chromeFlags: ['--headless=new'] });
const linhas = [];
for (const caminho of caminhos) {
  const { lhr } = await lighthouse(`http://localhost:4321${caminho}`, { port: chrome.port, logLevel: 'error' });
  const nota = (c) => Math.round(lhr.categories[c].score * 100);
  linhas.push({
    pagina: caminho, desempenho: nota('performance'), acessibilidade: nota('accessibility'), praticas: nota('best-practices'), seo: nota('seo'),
    LCP: lhr.audits['largest-contentful-paint'].displayValue, CLS: lhr.audits['cumulative-layout-shift'].displayValue, TBT: lhr.audits['total-blocking-time'].displayValue, peso: lhr.audits['total-byte-weight'].displayValue,
    falhas: Object.values(lhr.audits).filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative').map((a) => a.id).join(', '),
  });
}
await chrome.kill();
mkdirSync('test-results', { recursive: true });
writeFileSync('test-results/lighthouse.json', JSON.stringify(linhas, null, 2));
console.table(linhas);
