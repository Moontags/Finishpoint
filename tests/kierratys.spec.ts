import { test, expect } from '@playwright/test';

test.describe('Kierrätys page', () => {
  test('page shows the new pricing model and retains the service sections', async ({ page }) => {
    await page.goto('/kierratys');
    await expect(page.locator('h1')).toHaveText('Kierrätyspalvelut – noudamme ja kuljetamme puolestasi');
    await expect(page.getByRole('heading', { name: 'Miten palvelu toimii', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: '3. Vahvistamme hinnan', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Mitä otamme mukaan', exact: true })).toBeVisible();
    await expect(page.getByText('3. Maksat jätemaksun', { exact: false })).toHaveCount(0);
    await expect(page.getByText('5. Lasku vain työstä', { exact: false })).toHaveCount(0);
    await expect(page.locator('[data-testid="kierratys-form"]')).toBeVisible();
    await expect(page.getByText('Palvelemme pääkaupunkiseudulla, Riihimäellä', { exact: false })).toBeVisible();
  });

  test('associates each service with the requested VAT-inclusive starting price', async ({ page }) => {
    await page.goto('/kierratys');
    const prices = [
      ['sofa2', '2-istuttavan sohvan kierrätys', '99 €'],
      ['sofa3', '3-istuttavan sohvan kierrätys', '119 €'],
      ['sofapair', 'Kahden sohvan kierrätys (2+3)', '169 €'],
      ['armchair', 'Nojatuolin kierrätys', '89 €'],
      ['bed', 'Sängyn tai runkopatjan kierrätys', '99 €'],
      ['appliance', 'Pesukoneen tai jääkaapin kierrätys', '89 €'],
      ['bicycles', 'Polkupyörien nouto', '79 €'],
      ['waste', 'Pieni sekajätekuorma, enintään 1 m³', '119 €'],
    ];
    await expect(page.locator('[data-testid="recycling-price-list"] article')).toHaveCount(8);
    for (const [id, label, price] of prices) {
      const card = page.locator(`[data-service="${id}"]`);
      await expect(card.getByRole('heading')).toHaveText(label);
      await expect(card.locator(`[data-testid="recycling-price-${id}"]`)).toHaveText(price);
      await expect(card).toContainText('Alkaen');
    }
    await expect(page.getByText('Kaikki hinnat sisältävät arvonlisäveron 25,5 %.', { exact: true })).toBeVisible();
    await expect(page.getByText('Arvioitu jätteen vastaanottomaksu', { exact: true })).toBeVisible();
    await expect(page.getByText('Lopullinen hinta vahvistetaan ennen tilausta.', { exact: false }).first()).toBeVisible();
    await expect(page.getByTestId('recycling-quote-cta')).toHaveAttribute('href', '#quote');
  });

  test('official reception links open safely in a new tab', async ({ page }) => {
    await page.goto('/kierratys');
    for (const [id, url] of [
      ['kiertokapula', 'https://kiertokapulayrityspalvelut.fi/hinnasto/'],
      ['hsy', 'https://www.hsy.fi/jatteet-ja-kierratys/'],
    ]) {
      const link = page.getByTestId(`recycling-facility-${id}`);
      await expect(link).toHaveAttribute('href', url);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  test('price list and fee terms translate together', async ({ page }) => {
    await page.goto('/kierratys');
    await page.getByTestId('language-toggle').click();
    await expect(page.locator('h1')).toHaveText('Recycling services – we collect and transport your items');
    await expect(page.locator('[data-service="sofa2"]')).toContainText('2-seater sofa recycling');
    await expect(page.locator('[data-service="sofa2"]')).toContainText('99 €');
    await expect(page.getByText('Estimated waste reception fee', { exact: true })).toBeVisible();
    await expect(page.getByTestId('recycling-quote-cta')).toHaveText('Request a quote');
    await page.getByTestId('kierratys-helper-yes').check();
    await expect(page.getByTestId('kierratys-helper-terms')).toContainText('Minimum charge 4 h.');
    await expect(page.getByText('Yes, I would like a helper', { exact: true })).toBeVisible();
  });

  test('is reachable as its own choice in the front page service selector', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const tab = page.locator('[data-testid="service-tab-kierratys"]').first();
    await expect(tab).toHaveAttribute('href', '/kierratys');
  });

  test('recycling is no longer a sub-option of the moving calculator', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.locator('[data-testid="service-tab-projekti"]').click();

    await expect(page.locator('#projekti-tyyppi')).toHaveCount(0);
    await expect(page.getByText('Kierrätys, 1 kuorma')).toHaveCount(0);
  });

  test('form blocks an invalid email address', async ({ page }) => {
    await page.goto('/kierratys');
    await page.waitForLoadState('networkidle');

    await page.locator('[data-testid="kierratys-email"]').fill('rikki@osoite');
    await page.locator('[data-testid="kierratys-name"]').click();

    await expect(page.locator('[data-testid="kierratys-email-error"]')).toBeVisible();
    await expect(page.locator('[data-testid="kierratys-submit"]')).toBeDisabled();
  });

  for (const helper of [false, true]) {
  test(`form submits recycling details with helper=${helper}`, async ({ page }) => {
    let payload: Record<string, string> | null = null;

    await page.route('**/api/quote', async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.goto('/kierratys');
    await page.waitForLoadState('networkidle');
    await expect(page.getByTestId('kierratys-helper-no')).toBeChecked();
    if (helper) await page.getByTestId('kierratys-helper-yes').check();

    await page.locator('[data-testid="kierratys-name"]').fill('Testi Asiakas');
    await page.locator('[data-testid="kierratys-phone"]').fill('0453207900');
    await page.locator('[data-testid="kierratys-email"]').fill('testi@example.com');
    await page.locator('#kierratys-pickup-address').fill('Testikatu 1, Riihimäki');
    await page
      .locator('[data-testid="kierratys-waste-description"]')
      .fill('Vintin tyhjennys, vanhoja huonekaluja');
    await page.getByText('Useampi kuorma').click();
    await page.locator('[data-testid="kierratys-preferred-time"]').fill('Ensi viikon alussa');

    await page.locator('[data-testid="kierratys-submit"]').click();

    await expect(page.locator('[data-testid="kierratys-feedback"]')).toBeVisible({ timeout: 10000 });
    expect(payload).not.toBeNull();
    expect(payload!.serviceType).toBe('Kierrätys');
    expect(payload!.addresses).toContain('Nouto: Testikatu 1, Riihimäki');
    expect(payload!.message).toContain('Arvioitu määrä: Useampi kuorma');
    expect(payload!.message).toContain('Toivottu ajankohta: Ensi viikon alussa');
    expect(payload!.message).toContain(helper ? 'Apumies: Kyllä.' : 'Apumies: Ei');
    if (helper) {
      expect(payload!.message).toContain('Apumies 4 h 149 €');
      expect(payload!.message).toContain('lisätunnit 35 €/h');
      expect(payload!.message).toContain('+25 %');
    }
    await expect(page.getByTestId('kierratys-helper-no')).toBeChecked();
  });

  }

  test('page and form render on a mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/kierratys');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('[data-testid="kierratys-submit"]')).toBeVisible();

    // Sivu ei saa vuotaa vaakasuunnassa mobiilissa.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
