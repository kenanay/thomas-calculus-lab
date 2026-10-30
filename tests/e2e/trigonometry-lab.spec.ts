import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 1.3 Trigonometrik Fonksiyonlar Laboratuvarı', () => {
  test('birim çember ve açı sürgüsü trigonometrik izdüşümleri günceller', async ({page}) => {
    await page.goto('/tr/konular/trigonometri');

    await expect(page).toHaveTitle(/1\.3 Trigonometrik Fonksiyonlar/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText(
      '1.3 Trigonometrik Fonksiyonlar (Trigonometric Functions)'
    );

    // Initial state: theta = pi/3 (60 deg)
    await expect(page.locator('#angle-display')).toContainText('60.0°');
    await expect(page.locator('.cos-card .metric-value')).toContainText('0.5000');
    await expect(page.locator('.sin-card .metric-value')).toContainText('0.8660');
    await expect(page.locator('.identity-card .metric-value')).toContainText('1.0000');
  });

  test('özel açı butonları ve asimptot tespiti doğru çalışır', async ({page}) => {
    await page.goto('/tr/konular/trigonometri');

    // Click on preset π/2 (90°)
    const piOver2Btn = page.getByRole('button', {name: /π\/2 \(90°\)/});
    await piOver2Btn.click();

    // At 90 deg: cos = 0, sin = 1, tan is undefined
    await expect(page.locator('#angle-display')).toContainText('90.0°');
    await expect(page.locator('.sin-card .metric-value')).toContainText('1.0000');
    await expect(page.locator('.cos-card .metric-value')).toContainText('0.0000');
    await expect(page.locator('.tan-card .tan-undefined')).toHaveText('Tanımsız');

    // Click on preset π (180°)
    const piBtn = page.getByRole('button', {name: /π \(180°\)/});
    await piBtn.click();
    await expect(page.locator('#angle-display')).toContainText('180.0°');
    await expect(page.locator('.cos-card .metric-value')).toContainText('-1.0000');
  });

  test('dalga grafiği ve Transformer konumsal kodlama köprüsü görüntülenir', async ({page}) => {
    await page.goto('/tr/konular/trigonometri');

    // Check wave SVG
    await expect(page.locator('.wave-svg')).toBeVisible();

    // Check Transformer PE bridge
    await expect(page.locator('.pe-heading')).toContainText('Transformer Konumsal Kodlama');
    await expect(page.locator('.pe-formula-box')).toContainText('PE(pos, 2i) = sin');
    await expect(page.locator('.pe-values-row .pe-cell')).toHaveCount(8);
  });

  test('poliglot kod sekmeleri farklı diller arasında geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/trigonometri');

    const tsTab = page.getByRole('tab', {name: 'TypeScript'});
    await tsTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('export function evaluateTrig');

    const rustTab = page.getByRole('tab', {name: 'Rust'});
    await rustTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('pub fn evaluate_trig');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sunulur', async ({page}) => {
    await page.goto('/en/topics/trigonometric-functions');

    await expect(page).toHaveTitle(/1\.3 Trigonometric Functions/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText(
      '1.3 Trigonometric Functions'
    );
    await expect(page.getByRole('heading', {name: /Unit Circle & Projection Triangle/})).toBeVisible();
    await expect(page.getByRole('heading', {name: /Concurrent Sine & Cosine Waves/})).toBeVisible();

    // Check undefined tan in EN
    const piOver2Btn = page.getByRole('button', {name: /π\/2 \(90°\)/});
    await piOver2Btn.click();
    await expect(page.locator('.tan-card .tan-undefined')).toHaveText('Undefined');
  });

  test('trigonometri laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/trigonometri');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
