import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 1.2 Fonksiyonların Bileşimi ve Grafik Dönüşümleri Laboratuvarı', () => {
  test('dönüşüm stüdyosu h ve k parametreleriyle formülü ve grafiği günceller', async ({page}) => {
    await page.goto('/tr/konular/fonksiyon-bilesimi');

    await expect(page).toHaveTitle(/1\.2 Fonksiyonların Bileşimi/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText(
      '1.2 Fonksiyonların Bileşimi; Grafik Kaydırma ve Ölçekleme'
    );

    // Default formula with h=2, k=1, a=1, b=1: y = (x - 2)² + 1
    await expect(page.locator('.studio-formula-badge')).toContainText('(x - 2)² + 1');

    // Click "Sağa Kaydır (h=2)" or "Yukarı Kaldır (k=3)"
    const shiftUp = page.getByRole('button', {name: /Yukarı Kaldır \(k=3\)/});
    await shiftUp.click();
    await expect(page.locator('.studio-formula-badge')).toContainText('+ 3');
  });

  test('bileşke boru hattı f(g(x)) değerini hesaplar ve sırayı değiştirir', async ({page}) => {
    await page.goto('/tr/konular/fonksiyon-bilesimi');

    // Switch to composition mode tab
    await page.getByRole('tab', {name: /İki Aşamalı Bileşke/}).click();

    await expect(page.locator('.order-badge')).toContainText('(f ∘ g)(x) = f(g(x))');

    // Swap order
    const swapBtn = page.getByRole('button', {name: /Sırayı Değiştir/});
    await swapBtn.click();
    await expect(page.locator('.order-badge')).toContainText('(g ∘ f)(x) = g(f(x))');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sunulur', async ({page}) => {
    await page.goto('/en/topics/composite-functions');

    await expect(page).toHaveTitle(/1\.2 Combining Functions/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText(
      '1.2 Combining Functions; Shifting and Scaling Graphs'
    );
    await expect(page.getByRole('tab', {name: /Two-Stage Composition/})).toBeVisible();
  });

  test('bileşke laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/fonksiyon-bilesimi');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
