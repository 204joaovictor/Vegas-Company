import { expect, test } from '@playwright/test';

test.describe('abertura', () => {
  test('aparece na primeira visita, termina sozinha e não volta', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#abertura')).toBeVisible();
    await expect(page.locator('#abertura')).toHaveCount(0, { timeout: 6000 });
    await expect(page.locator('html')).not.toHaveClass(/com-abertura|fechada/);
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
    await page.reload();
    await expect(page.locator('#abertura')).toBeHidden();
  });
  test('pode ser pulada pelo botão', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Pular abertura' }).click();
    await expect(page.locator('#abertura')).toHaveCount(0, { timeout: 500 });
  });
  test('pode ser pulada pelo teclado', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#abertura')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#abertura')).toHaveCount(0, { timeout: 500 });
  });
  test('não aparece com movimento reduzido', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('#abertura')).toBeHidden();
  });
  test('não atrasa quem entra por outra página', async ({ page }) => {
    await page.goto('/servicos/');
    await expect(page.locator('#abertura')).toHaveCount(0);
    await page.goto('/');
    await expect(page.locator('#abertura')).toBeHidden();
  });
  test('se o script da animação falhar, a página aparece', async ({ page }) => {
    await page.route(/_astro\/.*\.js$/, (rota) => rota.abort());
    await page.goto('/');
    await expect(page.locator('#abertura')).toBeHidden({ timeout: 8000 });
  });
});

test.describe('abertura em rede lenta', () => {
  test('o botão de pular funciona antes de a animação carregar', async ({ page }) => {
    await page.route(/_astro\/.*\.js$/, async (rota) => { await new Promise((r) => setTimeout(r, 1500)); await rota.continue().catch(() => {}); });
    await page.goto('/', { waitUntil: 'commit' });
    await page.getByRole('button', { name: 'Pular abertura' }).click();
    await expect(page.locator('#abertura')).toHaveCount(0, { timeout: 400 });
  });
  test('se a animação demorar mais de 2 s, a página aparece', async ({ page }) => {
    await page.route(/_astro\/.*\.js$/, async (rota) => { await new Promise((r) => setTimeout(r, 5000)); await rota.continue().catch(() => {}); });
    await page.goto('/', { waitUntil: 'commit' });
    await expect(page.locator('#abertura')).toBeVisible();
    await expect(page.locator('#abertura')).toHaveCount(0, { timeout: 3200 });
  });
  test('Espaço no botão e toque na tela pulam sem rolar nem abrir links', async ({ page }) => {
    await page.goto('/?abertura');
    await page.getByRole('button', { name: 'Pular abertura' }).focus();
    await page.keyboard.press('Space');
    await expect(page.locator('#abertura')).toHaveCount(0, { timeout: 500 });
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await page.goto('/?abertura');
    await page.locator('#abertura').click({ position: { x: 150, y: 400 } });
    await expect(page.locator('#abertura')).toHaveCount(0, { timeout: 500 });
    await expect(page).toHaveURL('/?abertura');
  });
});

test.describe('sem a abertura', () => {
  test.beforeEach(async ({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }));

  test('menu do celular abre, navega e fecha com Esc', async ({ page }, info) => {
    test.skip(info.project.name !== 'celular', 'menu só existe no celular');
    await page.goto('/');
    const menu = page.locator('#menu-celular');
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(menu).toBeVisible();
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
    // O foco nunca vai para a página escondida atrás do menu.
    expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest('#menu-celular'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
    await page.getByRole('button', { name: 'Menu' }).click();
    await menu.getByRole('link', { name: 'Eventos' }).click();
    await expect(page).toHaveURL('/eventos/');
  });

  test('galeria amplia, percorre as 10 fotos e devolve o foco', async ({ page }) => {
    await page.goto('/trabalhos/');
    const fotos = page.locator('[data-foto]');
    await expect(fotos).toHaveCount(10);
    await fotos.first().click();
    const visor = page.getByRole('dialog');
    await expect(visor).toContainText('1 de 10');
    await page.keyboard.press('ArrowLeft');
    await expect(visor).toContainText('10 de 10');
    await expect(visor).toContainText('Cerrado Foods');
    await visor.getByRole('button', { name: 'Próxima' }).click();
    await visor.getByRole('button', { name: 'Próxima' }).click();
    await expect(visor).toContainText('2 de 10');
    await page.keyboard.press('Escape');
    await expect(visor).toBeHidden();
    await expect(fotos.nth(1)).toBeFocused();
  });

  test('perguntas abrem e fecham', async ({ page }) => {
    await page.goto('/servicos/');
    const resposta = page.getByText('Enviamos um calendário');
    await expect(resposta).toBeHidden();
    await page.getByText('Como aprovo o conteúdo?').click();
    await expect(resposta).toBeVisible();
  });

  test('contato monta a mensagem e abre o WhatsApp com ela', async ({ page, context }) => {
    // Nada é enviado: o pedido ao WhatsApp é interceptado.
    let destino = '';
    await context.route('https://wa.me/**', (rota) => { destino = rota.request().url(); return rota.fulfill({ body: 'ok' }); });
    await page.goto('/contato/?assunto=eventos');
    await expect(page.getByRole('radio', { name: 'Cobertura de eventos' })).toBeChecked();
    await page.getByLabel('Seu nome').fill('Ana');
    await page.getByLabel('Sua empresa').fill('Padaria & Cia');
    await page.getByLabel('O que você quer alcançar?').fill('Lançar a loja nova');
    const texto = 'Olá! Sou Ana, da Padaria & Cia. Quero saber mais sobre cobertura de eventos. O que quero alcançar: Lançar a loja nova';
    await expect(page.getByLabel('Mensagem que será enviada')).toHaveValue(texto);
    await page.getByRole('button', { name: 'Abrir no WhatsApp' }).click();
    await expect.poll(() => destino).toContain('wa.me/5563992670081');
    const url = new URL(destino);
    expect(url.searchParams.get('text')).toBe(texto);
    expect([...url.searchParams.keys()]).toEqual(['text']);
  });

  test('mensagem só com espaços não é enviada', async ({ page }) => {
    await page.goto('/contato/');
    await page.getByLabel('Mensagem que será enviada').fill('   ');
    await page.getByRole('button', { name: 'Abrir no WhatsApp' }).click();
    await expect(page).toHaveURL('/contato/');
    expect(await page.locator('#mensagem').evaluate((e: HTMLTextAreaElement) => e.checkValidity())).toBe(false);
  });

  test('texto editado à mão não é sobrescrito', async ({ page }) => {
    await page.goto('/contato/');
    await page.getByLabel('Mensagem que será enviada').fill('Minha mensagem');
    await page.getByLabel('Seu nome').fill('Ana');
    await expect(page.getByLabel('Mensagem que será enviada')).toHaveValue('Minha mensagem');
  });
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('a página inicial e o contato continuam utilizáveis', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#abertura')).toBeHidden();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.goto('/contato/');
    await expect(page.getByLabel('Mensagem que será enviada')).toHaveValue(/^Olá!/);
  });
});

test.describe('números', () => {
  test('contam de 0 ao valor uma única vez, sem botão', async ({ page }) => {
    await page.goto('/sobre/');
    const numero = page.locator('[data-contar]').first();
    await expect(numero).toHaveText('+R$ 0');
    await numero.scrollIntoViewIfNeeded();
    await expect(numero).toHaveText('+R$ 7.900.000', { timeout: 5000 });
    await page.evaluate(() => scrollTo(0, 0));
    await numero.scrollIntoViewIfNeeded();
    await expect(numero).toHaveText('+R$ 7.900.000');
    await expect(page.locator('#resultados button')).toHaveCount(0);
  });
  test('com movimento reduzido já mostram o valor final', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/sobre/');
    await expect(page.locator('[data-contar]').nth(1)).toHaveText('+4.500.000');
  });
});

test.describe('esteira de clientes', () => {
  const posicao = (page: import('@playwright/test').Page) => page.locator('.janela').evaluate((e) => e.getBoundingClientRect().x);
  test('passa sozinha, para pelo teclado e anuncia 13 marcas', async ({ page }) => {
    await page.goto('/trabalhos/');
    await expect(page.locator('.janela ul:not([aria-hidden]) img')).toHaveCount(13);
    const antes = await posicao(page);
    await expect.poll(() => posicao(page)).toBeLessThan(antes - 10);
    await page.getByRole('button', { name: 'Pausar logos' }).focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(100); // a pausa vale a partir do quadro seguinte
    const parada = await posicao(page);
    await page.waitForTimeout(400);
    expect(await posicao(page)).toBeCloseTo(parada, 0);
    await expect(page.getByRole('button', { name: 'Retomar logos' })).toBeVisible();
  });
});

test('no celular, o segundo toque retoma a esteira', async ({ page }, info) => {
  test.skip(info.project.name !== 'celular', 'só existe toque no celular');
  await page.goto('/trabalhos/');
  const janela = page.locator('.janela');
  await page.locator('.marcas h2').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const estado = () => janela.evaluate((e) => getComputedStyle(e).animationPlayState);
  const tocar = async () => { const c = (await page.locator('.marcas').boundingBox())!; await page.touchscreen.tap(200, c.y + c.height * 0.65); };
  await tocar();
  await expect.poll(estado).toBe('paused');
  await tocar();
  await expect.poll(estado).toBe('running');
});

test('vídeos e fotos rolam na horizontal, dentro da própria faixa', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/trabalhos/');
  for (const nome of ['vídeos feitos pela Vegas', 'fotografias de produto']) {
    const faixa = page.getByRole('list', { name: nome });
    expect(await faixa.evaluate((e) => e.scrollWidth > e.clientWidth), nome).toBe(true);
    await faixa.scrollIntoViewIfNeeded();
    if (info.project.name === 'computador') {
      await page.getByRole('button', { name: `Avançar em ${nome}` }).click();
      await expect.poll(() => faixa.evaluate((e) => e.scrollLeft)).toBeGreaterThan(100);
    }
    await faixa.evaluate((e) => e.scrollTo({ left: e.scrollWidth }));
    await expect(faixa.locator('li').last()).toBeInViewport({ ratio: 0.8 });
  }
});

test('na abertura, o contorno se desenha antes de o logo ser preenchido', async ({ page }) => {
  await page.goto('/?abertura');
  const estado = await page.evaluate(() => {
    const no = (ms: number) => {
      for (const a of document.querySelector('#abertura')!.getAnimations({ subtree: true })) { a.pause(); a.currentTime = ms; }
      const direita = getComputedStyle(document.querySelector('#abertura .cheio')!).clipPath.split(',')[1];
      return { direita: parseFloat(direita), traco: parseFloat(getComputedStyle(document.querySelector('#abertura .contorno path')!).strokeDashoffset) };
    };
    return { desenhando: no(500), pronto: no(1700) };
  });
  // Aos 0,5 s só há contorno, pela metade; ao 1,7 s o logo está inteiro.
  expect(estado.desenhando.direita).toBeLessThan(0);
  expect(estado.desenhando.traco).toBeGreaterThan(0.05);
  expect(estado.desenhando.traco).toBeLessThan(0.95);
  expect(estado.pronto.direita).toBeGreaterThan(100);
});
