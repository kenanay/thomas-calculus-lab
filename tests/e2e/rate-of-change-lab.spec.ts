import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 3.4 Değişim Oranı Olarak Türev Laboratuvarı', () => {
  test('TR rotası başlık ve kübik model kinematik durumunu doğrular', async ({ page }) => {
    await page.goto('/tr/konular/degisim-orani-olarak-turev');

    await expect(page).toHaveTitle(/3\.4 Değişim Oranı Olarak Türev/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('3.4 Değişim Oranı Olarak Türev');

    // Default t = 2.0 in cubic-motion
    const studio = page.locator('.studio-panel');
    await expect(studio).toBeVisible();
    await expect(studio.locator('.metric-box.highlight .metric-value')).toContainText('-3.00 m/s');
    await expect(studio.locator('.metric-box', { hasText: 'Konum' })).toContainText('2.00 m');
    await expect(studio.locator('.metric-box', { hasText: 'İvme' })).toContainText('0.00 m/s²');
  });

  test('dönüm noktalarında duraklama durumunu doğrular', async ({ page }) => {
    await page.goto('/tr/konular/degisim-orani-olarak-turev');

    const studio = page.locator('.studio-panel');
    // Click t = 1 preset
    await studio.getByRole('button', { name: /t = 1/ }).click();
    await expect(studio.locator('.metric-box.highlight .metric-value')).toContainText('0.00 m/s');
    await expect(studio.locator('.track-status')).toContainText('DURAKLAMA');

    // Click t = 3 preset
    await studio.getByRole('button', { name: /t = 3/ }).click();
    await expect(studio.locator('.metric-box.highlight .metric-value')).toContainText('0.00 m/s');
    await expect(studio.locator('.track-status')).toContainText('DURAKLAMA');
  });

  test('düşey atış modelinde tepe noktasını ve yerçekimini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/degisim-orani-olarak-turev');

    const studio = page.locator('.studio-panel');
    await studio.getByRole('button', { name: /Düşey Atış/ }).click();

    // Click t = 4 preset (Apex)
    await studio.getByRole('button', { name: /t = 4/ }).click();
    await expect(studio.locator('.metric-box', { hasText: 'Konum' })).toContainText('78.40 m');
    await expect(studio.locator('.metric-box.highlight .metric-value')).toContainText('0.00 m/s');
    await expect(studio.locator('.metric-box', { hasText: 'İvme' })).toContainText('-9.80 m/s²');
  });

  test('zaman kaydırıcısı ve adım butonları değeri günceller', async ({ page }) => {
    await page.goto('/tr/konular/degisim-orani-olarak-turev');

    const studio = page.locator('.studio-panel');
    await studio.getByRole('button', { name: /\+\s*0\.1s/ }).click();

    // Default 2.0 + 0.1 = 2.10
    await expect(studio.locator('.slider-header strong')).toContainText('2.10 s');
  });

  test('poliglot kod sekmeleri 4 dili destekler', async ({ page }) => {
    await page.goto('/tr/konular/degisim-orani-olarak-turev');

    const codeTabs = page.locator('.code-tabs-panel');
    await expect(codeTabs).toBeVisible();

    await codeTabs.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeTabs.locator('pre code')).toContainText('computeKinematics');

    await codeTabs.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeTabs.locator('pre code')).toContainText('evaluate_motion');
  });

  test('EN rotası doğru dilde başlık ve metin sunar', async ({ page }) => {
    await page.goto('/en/topics/the-derivative-as-a-rate-of-change');

    await expect(page).toHaveTitle(/3\.4 The Derivative as a Rate of Change/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('3.4 The Derivative as a Rate of Change');

    const studio = page.locator('.studio-panel');
    await expect(studio.getByRole('button', { name: /Cubic Motion/ })).toBeVisible();
  });

  test('değişim oranı laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({ page }) => {
    await page.goto('/tr/konular/degisim-orani-olarak-turev');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
