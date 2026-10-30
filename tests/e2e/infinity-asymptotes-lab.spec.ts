import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 2.6 Sonsuzluk İçeren Limitler ve Asimptotlar', () => {
  test('TR rotası varsayılan yatay ve dikey asimptotları gösterir', async ({page}) => {
    await page.goto('/tr/konular/sonsuzluk-iceren-limitler-ve-asimptotlar');
    await expect(page).toHaveTitle(/2\.6 Sonsuzluk İçeren Limitler/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.6 Sonsuzluk İçeren Limitler ve Asimptotlar');
    await expect(page.locator('#end-asymptote-badge')).toContainText('y = 1');
    await expect(page.locator('#vertical-asymptote-badge')).toContainText('→ −∞');
    await expect(page.locator('#vertical-asymptote-badge')).toContainText('→ +∞');
  });

  test('eğik asimptot modeli ve M kontrolü aynı sonucu günceller', async ({page}) => {
    await page.goto('/tr/konular/sonsuzluk-iceren-limitler-ve-asimptotlar');
    await page.locator('#btn-infinity-model-slant-rational').click();
    await expect(page.locator('#end-asymptote-badge')).toContainText('y = 0.5x + 1');
    await page.locator('#infinity-magnitude-number').fill('100');
    await expect(page.locator('#infinity-result-card')).toContainText('51.00000');
  });

  test('overflow köprüsü max-shift ile sonlu olasılıklar üretir', async ({page}) => {
    await page.goto('/tr/konular/sonsuzluk-iceren-limitler-ve-asimptotlar');
    await page.locator('#btn-logit-1000').click();
    await expect(page.locator('#normalization-status-badge')).toContainText('taştı');
    await expect(page.getByText('0.66524096', {exact: true})).toBeVisible();
  });

  test('EN rota ve kod ikizleri eşdeğerdir', async ({page}) => {
    await page.goto('/en/topics/limits-involving-infinity-and-asymptotes');
    await expect(page).toHaveTitle(/2\.6 Limits Involving Infinity/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.6 Limits Involving Infinity & Asymptotes');
    await page.locator('#infinity-code-tab-rust').click();
    await expect(page.locator('#infinity-code-panel-rust code')).toContainText('stable_softmax');
  });

  test('sayfada otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/sonsuzluk-iceren-limitler-ve-asimptotlar');
    const results = await new AxeBuilder({page}).disableRules(['color-contrast']).analyze();
    expect(results.violations).toEqual([]);
  });

  test('varsayılan asimptot grafiği görsel regresyon temelini korur', async ({page}) => {
    await page.goto('/tr/konular/sonsuzluk-iceren-limitler-ve-asimptotlar');
    await expect(page.locator('#asymptote-graph-card')).toHaveScreenshot(
      'lim006-default-asymptote-graph.png',
      {animations: 'disabled', maxDiffPixelRatio: 0.01}
    );
  });
});
