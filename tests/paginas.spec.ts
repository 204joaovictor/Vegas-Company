import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const paginas = ['/', '/trabalhos/', '/servicos/', '/eventos/', '/sobre/', '/contato/'];

test.beforeEach(async ({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }));

for (const caminho of paginas) {
  test(`${caminho} carrega completa, sem erros`, async ({ page }) => {
    const erros: string[] = [];
    page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
    page.on('pageerror', (e) => erros.push(String(e)));
    page.on('response', (r) => r.status() >= 400 && erros.push(`${r.status()} ${r.url()}`));
    const resposta = await page.goto(caminho);
    expect(resposta?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,160}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://vegascompany.com.br${caminho}`);
    for (const imagem of await page.locator('main img:visible, footer img').all()) {
      await imagem.scrollIntoViewIfNeeded();
      await expect.poll(() => imagem.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
    }
    expect(erros).toEqual([]);
  });

  test(`${caminho} passa no axe (WCAG 2.2 AA)`, async ({ page }) => {
    await page.goto(caminho);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
  });
}

test('nenhuma página tem rolagem lateral, de 320 a 1920 px', async ({ page }, info) => {
  test.skip(info.project.name === 'celular', 'as larguras já são percorridas aqui');
  for (const largura of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width: largura, height: 900 });
    for (const caminho of [...paginas, '/nao-existe/']) {
      await page.goto(caminho);
      const sobra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(sobra, `${caminho} em ${largura}px`).toBeLessThanOrEqual(0);
    }
  }
});

test('o topo do início não invade a seção seguinte em telas baixas', async ({ page }, info) => {
  test.skip(info.project.name === 'celular', 'as telas já são percorridas aqui');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [width, height] of [[320, 568], [360, 640], [390, 664], [844, 390], [900, 600], [1366, 640], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const excesso = await page.evaluate(() => document.querySelector('.laminas')!.getBoundingClientRect().bottom - document.querySelector('.inicio')!.getBoundingClientRect().bottom);
    expect(excesso, `${width}x${height}`).toBeLessThanOrEqual(1);
  }
});

test('todo link interno e toda âncora existem', async ({ page, request }) => {
  const destinos = new Set<string>();
  for (const caminho of paginas) {
    await page.goto(caminho);
    for (const href of await page.locator('a[href]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href))) destinos.add(href);
  }
  const internos = [...destinos].filter((d) => d.startsWith('http://localhost'));
  expect(internos.length).toBeGreaterThan(10);
  for (const destino of internos) {
    const url = new URL(destino);
    const resposta = await request.get(url.pathname);
    expect(resposta.status(), destino).toBe(200);
    if (url.hash) expect(await resposta.text(), destino).toContain(`id="${url.hash.slice(1)}"`);
  }
});

test('links externos vão só para os canais da Vegas', async ({ page }) => {
  const permitidos = [
    /^https:\/\/wa\.me\/5563992670081\?text=Ol%C3%A1/,
    /^https:\/\/www\.instagram\.com\/(vegascompany\.com\.br|antony\.vgs|halliferrec|mila_frazao\.vgs)\/$/,
    /^https:\/\/www\.instagram\.com\/reel\/(DTnbWXlEbag|DgI3ufdRl6g|DgaQH3IxXnN|DdZxvCnxVjd)\/$/,
  ];
  for (const caminho of paginas) {
    await page.goto(caminho);
    const externos = await page.locator('a[href^="https://"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const href of externos) expect(permitidos.some((p) => p.test(href)), href).toBe(true);
  }
});

test('endereço inexistente responde 404 com saída para o início', async ({ page }) => {
  const resposta = await page.goto('/nao-existe/');
  expect(resposta?.status()).toBe(404);
  await page.getByRole('link', { name: 'Ir para o início' }).click();
  await expect(page).toHaveURL('/');
});
