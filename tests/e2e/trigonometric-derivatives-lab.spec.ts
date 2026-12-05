import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 3.5 Trigonometrik Fonksiyonların Türevleri Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan x = pi/3 değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-fonksiyonlarin-turevleri');

    await expect(page).toHaveTitle(/3\.5 Trigonometrik Fonksiyonların Türevleri/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('3.5 Trigonometrik Fonksiyonların Türevleri');

    // Studio panel and default pi/3 evaluations (sin(pi/3) = 0.8660, cos(pi/3) = 0.5000)
    const studio = page.locator('.studio-panel');
    await expect(studio).toBeVisible();
    await expect(studio.locator('.metric-box', { hasText: 'Fonksiyon Değeri' })).toContainText('0.8660');
    await expect(studio.locator('.metric-box.highlight', { hasText: 'Türev Eğimi' })).toContainText('0.5000');
    await expect(studio.locator('.metric-box', { hasText: 'Birim Çember Dikliği' })).toContainText('r · v = 0.00');
  });

  test('fonksiyon seçimi cos ve tan türevlerini doğru günceller', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-fonksiyonlarin-turevleri');

    const studio = page.locator('.studio-panel');

    // Select cos(x): at x = pi/3, cos'(pi/3) = -sin(pi/3) = -0.8660
    await studio.getByRole('button', { name: 'cos(x)' }).click();
    await expect(studio.locator('.metric-box', { hasText: 'Fonksiyon Değeri' })).toContainText('0.5000');
    await expect(studio.locator('.metric-box.highlight', { hasText: 'Türev Eğimi' })).toContainText('-0.8660');

    // Select tan(x): at x = pi/3, tan'(pi/3) = sec^2(pi/3) = 4.0000
    await studio.getByRole('button', { name: 'tan(x)' }).click();
    await expect(studio.locator('.metric-box', { hasText: 'Fonksiyon Değeri' })).toContainText('1.7321');
    await expect(studio.locator('.metric-box.highlight', { hasText: 'Türev Eğimi' })).toContainText('4.0000');
  });

  test('tanjant asimptotunda tanımsızlık uyarısı gösterilir', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-fonksiyonlarin-turevleri');

    const studio = page.locator('.studio-panel');
    await studio.getByRole('button', { name: 'tan(x)' }).click();

    // Select pi/2 (90°) preset
    await studio.getByRole('button', { name: 'π/2 (90°)' }).click();
    await expect(studio.locator('.metric-box', { hasText: 'Fonksiyon Değeri' })).toContainText('TANIMSIZ');
    await expect(studio.locator('.metric-box.highlight', { hasText: 'Türev Eğimi' })).toContainText('±∞');
  });

  test('açı kaydırıcısı ve adım butonları değeri günceller', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-fonksiyonlarin-turevleri');

    const studio = page.locator('.studio-panel');
    // Click + 0.1 rad
    await studio.getByRole('button', { name: /\+\s*0\.1\s*rad/ }).click();

    // Default ~1.05 + 0.1 = 1.15
    await expect(studio.locator('.slider-header strong')).toContainText('1.15 rad');
  });

  test('poliglot kod sekmeleri 4 dili destekler', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-fonksiyonlarin-turevleri');

    const codeTabs = page.locator('.code-tabs-panel');
    await expect(codeTabs).toBeVisible();

    await codeTabs.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeTabs.locator('pre code')).toContainText('computeTrigDerivatives');

    await codeTabs.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeTabs.locator('pre code')).toContainText('evaluate_trig_derivatives');
  });

  test('EN rotası doğru dilde başlık ve metin sunar', async ({ page }) => {
    await page.goto('/en/topics/derivatives-of-trigonometric-functions');

    await expect(page).toHaveTitle(/3\.5 Derivatives of Trigonometric Functions/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('3.5 Derivatives of Trigonometric Functions');

    const studio = page.locator('.studio-panel');
    await expect(studio.getByRole('button', { name: 'sin(x)' })).toBeVisible();
    await expect(studio.locator('.metric-box', { hasText: 'Function Value' })).toBeVisible();
  });

  test('trigonometrik türevler laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-fonksiyonlarin-turevleri');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
