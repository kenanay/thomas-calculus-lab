import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 2.2 Bir Fonksiyonun Limiti ve Limit Yasaları Laboratuvarı', () => {
  test('TR rotası başlık ve rasyonel delik modelinde limit ve yaklaşımı doğrular', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonun-limiti-ve-limit-yasalari');

    await expect(page).toHaveTitle(/2\.2 Bir Fonksiyonun Limiti ve Limit Yasaları/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.2 Bir Fonksiyonun Limiti ve Limit Yasaları');

    // Default state: rational-hole at targetC = 1.0, limit = 2.0000
    await expect(page.locator('#limit-status-badge')).toContainText('lim(x → 1) = 2.0000');
    await expect(page.locator('#table-approaching-values')).toBeVisible();
    await expect(page.locator('#table-row-0')).toContainText('2.');
  });

  test('delta adımı değiştirildiğinde yaklaşım tablosu ve dinamik delta noktaları güncellenir', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonun-limiti-ve-limit-yasalari');

    // Click delta = 0.001 preset
    await page.locator('#btn-delta-0001').click();
    await expect(page.locator('#delta-input-number')).toHaveValue('0.001');

    // Click delta = 0.1 preset
    await page.locator('#btn-delta-01').click();
    await expect(page.locator('#delta-input-number')).toHaveValue('0.1');
  });

  test('model değiştirildiğinde Sıkıştırma (Sandwich) Teoremi ve limit yasaları doğru yüklenir', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonun-limiti-ve-limit-yasalari');

    // Select Squeeze theorem model
    await page.locator('#btn-model-squeeze-sinc').click();
    await expect(page.locator('#limit-status-badge')).toContainText('lim(x → 0) = 1.0000');
    await expect(page.locator('#squeeze-card-info')).toBeVisible();

    // Select Polynomial limit laws model
    await page.locator('#btn-model-polynomial-limits').click();
    await expect(page.locator('#limit-status-badge')).toContainText('lim(x → 2) = 5.0000');
    await expect(page.locator('#limit-laws-summary-card')).toBeVisible();
    await expect(page.locator('#limit-laws-summary-card')).toContainText('6.0'); // Sum: 5 + 1
    await expect(page.locator('#limit-laws-summary-card')).toContainText('5.0'); // Product: 5 * 1
  });

  test('AI sayısal kararlılık kartında x küçüldüğünde kayan nokta çöküşü uyarısı tetiklenir', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonun-limiti-ve-limit-yasalari');

    await expect(page.getByRole('heading', {name: /Kayan Nokta Tuzağı/})).toBeVisible();

    // Default preset is x = 1e-7, triggering catastrophic cancellation badge
    await expect(page.locator('#stability-status-badge')).toContainText('Katastrofik İptal');

    // Select x = 0.1 (stable)
    await page.locator('#btn-x-0_1').click();
    await expect(page.locator('#stability-status-badge')).toContainText('Sayısal Olarak Kararlı');

    // Select x = 1e-8 (catastrophic cancellation)
    await page.locator('#btn-x-1e-8').click();
    await expect(page.locator('#stability-status-badge')).toContainText('Katastrofik İptal');
  });

  test('poliglot kod sekmeleri farklı diller arasında güvenle geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonun-limiti-ve-limit-yasalari');

    const tsTab = page.locator('#limit-code-tab-typescript');
    await tsTab.click();
    await expect(page.locator('#limit-code-panel-typescript code')).toContainText('stabilizedLimit');

    const rustTab = page.locator('#limit-code-tab-rust');
    await rustTab.click();
    await expect(page.locator('#limit-code-panel-rust code')).toContainText('fn stabilized_limit');

    const pyTab = page.locator('#limit-code-tab-python');
    await pyTab.click();
    await expect(page.locator('#limit-code-panel-python code')).toContainText('def stabilized_limit');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sağlanır', async ({page}) => {
    await page.goto('/en/topics/limit-of-a-function-and-limit-laws');

    await expect(page).toHaveTitle(/2\.2 Limit of a Function and Limit Laws/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.2 Limit of a Function and Limit Laws');
    await expect(page.locator('#limit-status-badge')).toContainText('lim(x → 1) = 2.0000');
  });

  test('limit laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonun-limiti-ve-limit-yasalari');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
