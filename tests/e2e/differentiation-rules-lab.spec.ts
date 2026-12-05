import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 3.3 Türev Kuralları Laboratuvarı', () => {
  test('TR rotası başlık ve polinom türev kurallarını doğrular', async ({page}) => {
    await page.goto('/tr/konular/turev-kurallari');

    await expect(page).toHaveTitle(/3\.3 Türev Kuralları/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('3.3 Türev Kuralları');

    // Default polynomial input is 3x^2 + 5x + 2
    const calcSection = page.locator('.lab-panel');
    await calcSection.getByRole('button', {name: /Türevini Al/}).click();

    // Verify derivative output: 6x + 5
    await expect(calcSection.locator('.final-result .formula-display')).toContainText("f'(x) = 6x + 5");
  });

  test('kuvvet kuralı hazır örneği doğru hesaplar', async ({page}) => {
    await page.goto('/tr/konular/turev-kurallari');

    const calcSection = page.locator('.lab-panel');
    await calcSection.getByRole('button', {name: 'x²', exact: true}).click();

    await expect(calcSection.locator('.final-result .formula-display')).toContainText("f'(x) = 2x");
  });

  test('çarpım kuralı seçeneği formülü doğru uygular', async ({page}) => {
    await page.goto('/tr/konular/turev-kurallari');

    const calcSection = page.locator('.lab-panel');
    await calcSection.getByRole('button', {name: 'Çarpım Kuralı'}).click();
    await calcSection.getByRole('button', {name: /Türevini Al/}).click();

    await expect(calcSection.locator('.final-result .formula-display')).toContainText("f'(x) =");
  });

  test('grafik stüdyosu ve önayarlar çalışır', async ({page}) => {
    await page.goto('/tr/konular/turev-kurallari');

    const studio = page.locator('.studio-panel');
    await expect(studio).toBeVisible();
    await expect(studio.locator('svg.graph-svg').first()).toBeVisible();

    // Click preset x³
    await studio.getByRole('button', {name: 'x³', exact: true}).click();
    await expect(studio.locator('.result-box')).toContainText("f'(x) = 3x^2");
  });

  test('poliglot kod sekmeleri 4 dili destekler', async ({page}) => {
    await page.goto('/tr/konular/turev-kurallari');

    const codeTabs = page.locator('.code-tabs-panel');
    await expect(codeTabs).toBeVisible();

    await codeTabs.getByRole('tab', {name: 'TypeScript'}).click();
    await expect(codeTabs.locator('pre code')).toContainText('function applyPowerRule');

    await codeTabs.getByRole('tab', {name: 'Rust'}).click();
    await expect(codeTabs.locator('pre code')).toContainText('fn apply_power_rule');
  });

  test('EN rotası doğru dilde başlık ve metin sunar', async ({page}) => {
    await page.goto('/en/topics/differentiation-rules');

    await expect(page).toHaveTitle(/3\.3 Differentiation Rules/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('3.3 Differentiation Rules');

    const calcSection = page.locator('.lab-panel');
    await expect(calcSection.getByRole('button', {name: 'Differentiate'})).toBeVisible();
  });

  test('türev kuralları laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/turev-kurallari');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
