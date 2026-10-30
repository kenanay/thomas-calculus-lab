import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 2.1 Değişim Oranları ve Eğrilere Teğetler Laboratuvarı', () => {
  test('TR rotası başlık ve Galileo serbest düşme modelinde ortalama hızları doğrular', async ({page}) => {
    await page.goto('/tr/konular/degisim-oranlari-ve-tegetler');

    await expect(page).toHaveTitle(/2\.1 Değişim Oranları ve Eğrilere Teğetler/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.1 Değişim Oranları ve Eğrilere Teğetler');

    // Default state: free-fall at t0 = 2.0 with h = 1.0
    await expect(page.locator('#secant-slope-display')).toContainText('24.5000');
    await expect(page.locator('#tangent-slope-display')).toContainText('19.6000');
    await expect(page.locator('#error-slope-display')).toContainText('4.9000');
  });

  test('h adımı küçültüldüğünde teğet hızına yakınsama ve h = 0 tekilliği doğru çalışır', async ({page}) => {
    await page.goto('/tr/konular/degisim-oranlari-ve-tegetler');

    // Click h = 0.1 preset button
    await page.locator('#btn-h-01').click();
    await expect(page.locator('#secant-slope-display')).toContainText('20.0900');
    await expect(page.locator('#error-slope-display')).toContainText('0.4900');

    // Click h = 0.01 preset button
    await page.locator('#btn-h-001').click();
    await expect(page.locator('#secant-slope-display')).toContainText('19.6490');
    await expect(page.locator('#error-slope-display')).toContainText('0.0490');

    // Click h = 0.0 singular button
    await page.locator('#btn-h-0').click();
    await expect(page.locator('#singularity-badge')).toContainText('0/0 Tanımsız');
    await expect(page.locator('#secant-slope-display')).toContainText('0/0 Tanımsız');
    await expect(page.locator('#tangent-slope-display')).toContainText('19.6000');
  });

  test('fonksiyon değişimi parabol modelinde limit eğimini doğrular', async ({page}) => {
    await page.goto('/tr/konular/degisim-oranlari-ve-tegetler');

    // Select Parabola
    const parabolaBtn = page.getByRole('button', {name: /Parabol/});
    await parabolaBtn.click();

    // At x0 = 1.0, tangent slope is 2.0000
    await expect(page.locator('#tangent-slope-display')).toContainText('2.0000');

    // Click h = 0.1
    await page.locator('#btn-h-01').click();
    await expect(page.locator('#secant-slope-display')).toContainText('2.1000');
    await expect(page.locator('#error-slope-display')).toContainText('0.1000');
  });

  test('yapay zekâ sayısal gradyan köprü kartı ve catastrophic cancellation uyarısı çalışır', async ({page}) => {
    await page.goto('/tr/konular/degisim-oranlari-ve-tegetler');

    await expect(page.getByRole('heading', {name: /Sayısal Gradyan/})).toBeVisible();
    await expect(page.locator('#fd-central-value')).toBeVisible();

    // Click cancellation trigger preset
    const cancelBtn = page.getByRole('button', {name: /Catastrophic Cancellation/});
    await cancelBtn.click();

    await expect(page.locator('#fd-cancellation-warning')).toContainText('catastrophic cancellation');
  });

  test('poliglot kod sekmeleri farklı diller arasında güvenle geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/degisim-oranlari-ve-tegetler');

    const tsTab = page.getByRole('tab', {name: 'TypeScript'});
    await tsTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('forwardDifference');

    const rustTab = page.getByRole('tab', {name: 'Rust'});
    await rustTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('pub fn forward_difference');

    const pyTab = page.getByRole('tab', {name: 'Python'});
    await pyTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('def forward_difference');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sağlanır', async ({page}) => {
    await page.goto('/en/topics/rates-of-change-and-tangents');

    await expect(page).toHaveTitle(/2\.1 Rates of Change and Tangents to Curves/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.1 Rates of Change and Tangents to Curves');
    await expect(page.locator('#tangent-slope-display')).toContainText('19.6000');
  });

  test('değişim oranları laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/degisim-oranlari-ve-tegetler');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
