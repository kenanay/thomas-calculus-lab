import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 3.1 Teğetler ve Bir Noktada Türev Laboratuvarı', () => {
  test('TR rotası başlık ve parabol modelinde teğet eğimini doğrular', async ({page}) => {
    await page.goto('/tr/konular/tegetler-ve-bir-noktada-turev');

    await expect(page).toHaveTitle(/3\.1 Teğetler ve Bir Noktada Türev/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('3.1 Teğetler ve Bir Noktada Türev');

    // Default state: quadratic at a = 1.0 with h = 0.5
    await expect(page.locator('#secant-slope-display')).toContainText('2.5000');
    await expect(page.locator('#tangent-slope-display')).toContainText('2.0000');
    await expect(page.locator('#slope-error-display')).toContainText('0.5000');
    await expect(page.locator('#classification-badge')).toContainText('Türevlenebilir');
  });

  test('h adımı küçültüldüğünde teğet eğimine yakınsama ve h = 0 tekilliği doğru çalışır', async ({page}) => {
    await page.goto('/tr/konular/tegetler-ve-bir-noktada-turev');

    // Click h = 0.1 preset button
    await page.locator('#btn-h-01').click();
    await expect(page.locator('#secant-slope-display')).toContainText('2.1000');
    await expect(page.locator('#slope-error-display')).toContainText('0.1000');

    // Click h = 0.01 preset button
    await page.locator('#btn-h-001').click();
    await expect(page.locator('#secant-slope-display')).toContainText('2.0100');
    await expect(page.locator('#slope-error-display')).toContainText('0.0100');

    // Click h = 0.001 preset button
    await page.locator('#btn-h-0001').click();
    await expect(page.locator('#secant-slope-display')).toContainText('2.0010');

    // Click h = 0 singular button
    await page.locator('#btn-h-0').click();
    await expect(page.locator('#singularity-badge')).toContainText('0/0 Tanımsız');
    await expect(page.locator('#secant-slope-display')).toContainText('0/0 Tanımsız');
    await expect(page.locator('#tangent-slope-display')).toContainText('2.0000');
  });

  test('mutlak değer modelinde köşe noktası ve türevlenmezlik doğru sınıflandırılır', async ({page}) => {
    await page.goto('/tr/konular/tegetler-ve-bir-noktada-turev');

    // Select Absolute Value model
    await page.locator('#btn-model-absolute-value').click();
    await expect(page.locator('#classification-badge')).toContainText('Köşe');
    await expect(page.locator('#tangent-slope-display')).toContainText('Yok');

    // Check difference quotient table shows -1.0000 and 1.0000
    const table = page.locator('table.comparison-table');
    await expect(table).toContainText('-1.0000');
    await expect(table).toContainText('1.0000');
  });

  test('küpkök modelinde dik teğet ve sonsuz eğim doğru sınıflandırılır', async ({page}) => {
    await page.goto('/tr/konular/tegetler-ve-bir-noktada-turev');

    // Select Cube Root model
    await page.locator('#btn-model-cube-root').click();
    await expect(page.locator('#classification-badge')).toContainText('Dik Teğet');
    await expect(page.locator('#tangent-slope-display')).toContainText('Dik Teğet');
  });

  test('yapay zekâ loss gradyanı köprü kartı ve gradyan inişi adımı doğru hesaplar', async ({page}) => {
    await page.goto('/tr/konular/tegetler-ve-bir-noktada-turev');

    await expect(page.getByRole('heading', {name: /Tek Parametreli Loss Eğimi/})).toBeVisible();
    await expect(page.locator('#loss-value-display')).toContainText('5.0000');
    await expect(page.locator('#loss-gradient-display')).toContainText('+4.0000');
    await expect(page.locator('#loss-next-weight-display')).toContainText('4.6000');
    await expect(page.locator('#loss-decrease-badge')).toContainText('Hata azaldı');

    // Click w = 3.0 (minimum point)
    await page.locator('#btn-weight-3_0').click();
    await expect(page.locator('#loss-gradient-display')).toContainText('0.0000');
    await expect(page.locator('#loss-value-display')).toContainText('1.0000');
  });

  test('poliglot kod sekmeleri farklı diller arasında güvenle geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/tegetler-ve-bir-noktada-turev');

    const tsTab = page.locator('#derivative-code-tab-typescript');
    await tsTab.click();
    await expect(page.locator('#derivative-code-panel-typescript code')).toContainText('differenceQuotient');

    const rustTab = page.locator('#derivative-code-tab-rust');
    await rustTab.click();
    await expect(page.locator('#derivative-code-panel-rust code')).toContainText('pub fn difference_quotient');

    const pyTab = page.locator('#derivative-code-tab-python');
    await pyTab.click();
    await expect(page.locator('#derivative-code-panel-python code')).toContainText('def difference_quotient');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sağlanır', async ({page}) => {
    await page.goto('/en/topics/tangents-and-the-derivative-at-a-point');

    await expect(page).toHaveTitle(/3\.1 Tangents and the Derivative at a Point/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('3.1 Tangents and the Derivative at a Point');
    await expect(page.locator('#tangent-slope-display')).toContainText('2.0000');
  });

  test('türev laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/tegetler-ve-bir-noktada-turev');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
