import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 1.5 Üstel Fonksiyonlar Laboratuvarı', () => {
  test('üstel taban değişimi büyüme/azalma ve teğet eğimini günceller', async ({page}) => {
    await page.goto('/tr/konular/ustel-fonksiyonlar');

    await expect(page).toHaveTitle(/1\.5 Üstel Fonksiyonlar/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('1.5 Üstel Fonksiyonlar');

    // Initial state: a = 2.0 (growth), slope = ln(2) ~ 0.6931
    await expect(page.locator('#base-value-badge')).toContainText('a = 2.000');
    await expect(page.locator('#tangent-slope-display')).toContainText('0.6931');

    // Click natural base preset e
    const ePresetBtn = page.getByRole('button', {name: /e ≈ 2\.718/});
    await ePresetBtn.click();

    // Verify e tabanında eğim 1.0000 ve özel rozet
    await expect(page.locator('#base-value-badge')).toContainText('a = 2.718');
    await expect(page.locator('#tangent-slope-display')).toContainText('1.0000');
    await expect(page.getByText('Doğal Taban (Eğim = 1.000)')).toBeVisible();

    // Click decay preset a = 0.5
    const halfPresetBtn = page.getByRole('button', {name: /a = 0\.5/});
    await halfPresetBtn.click();
    await expect(page.locator('#base-value-badge')).toContainText('a = 0.500');
    await expect(page.locator('#behavior-badge')).toContainText('Azalma (0 < a < 1)');
  });

  test('bileşik büyüme (1 + 1/n)^n simülatörü e sayısına yakınsar', async ({page}) => {
    await page.goto('/tr/konular/ustel-fonksiyonlar');

    await expect(page.locator('#compound-n-badge')).toContainText('n = 100');
    await expect(page.locator('#compound-approx-value')).toContainText('2.7048');
  });

  test('yapay zekâ softmax köprüsü ve numerik taşma koruması çalışır', async ({page}) => {
    await page.goto('/tr/konular/ustel-fonksiyonlar');

    // Softmax section exists
    await expect(page.getByRole('heading', {name: /Softmax Olasılık Dağılımı/})).toBeVisible();

    // Click overflow test preset [800, 802, 798]
    const overflowBtn = page.getByRole('button', {name: /Aşırı Taşma/});
    await overflowBtn.click();

    // Verify overflow protection indicator is visible
    await expect(page.getByText('Numerik Taşma Koruması Devrede')).toBeVisible();

    // Probabilities sum should still be 1.0000 (no NaN/Infinity)
    await expect(page.getByText('1.0000')).toBeVisible();
  });

  test('poliglot kod sekmeleri farklı diller arasında geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/ustel-fonksiyonlar');

    const tsTab = page.getByRole('tab', {name: 'TypeScript'});
    await tsTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('computeStableSoftmax');

    const rustTab = page.getByRole('tab', {name: 'Rust'});
    await rustTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('pub fn stable_softmax');

    const pyTab = page.getByRole('tab', {name: 'Python'});
    await pyTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('def stable_softmax');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sunulur', async ({page}) => {
    await page.goto('/en/topics/exponential-functions');

    await expect(page).toHaveTitle(/1\.5 Exponential Functions/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('1.5 Exponential Functions');
    await expect(page.getByRole('heading', {name: /Exponential Base & Dynamics Studio/})).toBeVisible();
    await expect(page.getByRole('heading', {name: /Exponential Function Graph/})).toBeVisible();
    await expect(page.getByRole('heading', {name: /Softmax Probability Distribution/})).toBeVisible();

    // Test e preset in EN
    const ePresetBtn = page.getByRole('button', {name: /e ≈ 2\.718/});
    await ePresetBtn.click();
    await expect(page.getByText('Natural Base (Slope = 1.000)')).toBeVisible();
  });

  test('üstel fonksiyonlar laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/ustel-fonksiyonlar');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
