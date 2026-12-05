import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 5.3 Belirli İntegral Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan ötelenmiş parabol altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integral');

    await expect(page).toHaveTitle(/5\.3 Belirli İntegral/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('5.3 Belirli İntegral');

    // Studio container
    const studio = page.locator('section[aria-labelledby="integral-studio-title"]');
    await expect(studio).toBeVisible();

    // Default model (polynomial-shifted: x^2 - 1 on [0, 2])
    await expect(studio).toContainText('f(x) = x^2 - 1');
    await expect(studio).toContainText('0.666667'); // Net integral 2/3
    await expect(studio).toContainText('2.000000'); // Total area 2.0
    await expect(studio).toContainText('0.333333'); // Average value 1/3
    await expect(studio).toContainText('0.660000'); // Midpoint Riemann sum with n=10
  });

  test('alt aralık kaydırıcısı, n ön ayarları ve varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integral');

    const studio = page.locator('section[aria-labelledby="integral-studio-title"]');

    // Click n=20 preset
    await studio.getByRole('button', { name: 'n=20' }).click();
    await expect(studio).toContainText('20 dilim');

    // Click n=50 preset
    await studio.getByRole('button', { name: 'n=50' }).click();
    await expect(studio).toContainText('50 dilim');

    // Reset defaults
    await studio.getByRole('button', { name: /Varsayılanlara Sıfırla/ }).click();
    await expect(studio).toContainText('10 dilim');
  });

  test('model seçimi doğrusal işaretli alan, yarım daire ve sinüs dalgası modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integral');

    const studio = page.locator('section[aria-labelledby="integral-studio-title"]');
    const select = studio.locator('#integral-model-select');

    // 1. Select linear-signed f(x) = x on [-1, 2]
    await select.selectOption('linear-signed');
    await expect(studio).toContainText('f(x) = x');
    await expect(studio).toContainText('1.500000'); // Net integral 1.5
    await expect(studio).toContainText('2.500000'); // Total area 2.5
    await expect(studio).toContainText('0.500000'); // Average value 0.5

    // 2. Select semicircle f(x) = sqrt(1 - x^2) on [-1, 1]
    await select.selectOption('semicircle');
    await expect(studio).toContainText('f(x) = \\sqrt{1 - x^2}');
    await expect(studio).toContainText('1.570796'); // pi / 2

    // 3. Select trig-sine-cycle f(x) = sin(x) on [0, 2pi]
    await select.selectOption('trig-sine-cycle');
    await expect(studio).toContainText('f(x) = \\sin(x)');
    await expect(studio).toContainText('0.000000'); // Net integral 0
    await expect(studio).toContainText('4.000000'); // Total area 4.0
  });

  test('görünüm modları Net İşaretli Alan, Toplam Alan ve Ortalama Değer arasında geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integral');

    const studio = page.locator('section[aria-labelledby="integral-studio-title"]');

    // Switch to Toplam Alan
    await studio.getByRole('button', { name: 'Toplam Alan |f|' }).click();
    await expect(studio.getByRole('button', { name: 'Toplam Alan |f|' })).toHaveClass(/bg-sky-600/);

    // Switch to Ortalama Değer
    await studio.getByRole('button', { name: 'Ortalama Değer av(f)' }).click();
    await expect(studio.getByRole('button', { name: 'Ortalama Değer av(f)' })).toHaveClass(/bg-sky-600/);
    await expect(studio).toContainText('av(f) =');

    // Switch back to Net İşaretli Alan
    await studio.getByRole('button', { name: 'Net İşaretli Alan' }).click();
    await expect(studio.getByRole('button', { name: 'Net İşaretli Alan' })).toHaveClass(/bg-sky-600/);
  });

  test('yapay zekâ köprüsü sürekli beklenti ve Monte Carlo integrasyonunu simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integral');

    const bridgeCard = page.locator('article[aria-labelledby="integral-bridge-title"]');
    await expect(bridgeCard).toBeVisible();

    await expect(bridgeCard).toContainText('Monte Carlo');
    await expect(bridgeCard).toContainText('E[g(X)]');

    // Click N=2000 preset
    await bridgeCard.getByRole('button', { name: /N = 2/ }).click();
    await expect(bridgeCard).toContainText('N = 2');

    // Click Resample button
    await bridgeCard.getByRole('button', { name: /Yeniden Örnekle/ }).click();
    await expect(bridgeCard).toContainText('Monte Carlo Tahmini');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integral');

    const lesson = page.locator('section[aria-labelledby="integral-lesson-heading"]');
    await expect(lesson).toBeVisible();

    // Tab 1 is active by default
    await expect(lesson).toContainText('Bernhard Riemann');
    await expect(lesson).toContainText('||P||');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. İşaretli Alan/ }).click();
    await expect(lesson).toContainText('Net İşaretli Alan');
    await expect(lesson).toContainText('av(f)');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. AI Köprüsü/ }).click();
    await expect(lesson).toContainText('Monte Carlo');
    await expect(lesson).toContainText('Kenan AY');

    // Answer Quiz (Option A is correct)
    const optionA = lesson.getByRole('button', { name: /Belirli İntegral = 0, Toplam Alan = 8/ });
    await optionA.click();
    await expect(lesson).toContainText('Tebrikler! Doğru cevap');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integral');

    const codeSection = page.locator('section[aria-labelledby="integral-code-section-title"]');
    await expect(codeSection).toBeVisible();

    // Default Python
    await expect(codeSection).toContainText('definite_integral.py');
    await expect(codeSection).toContainText('def midpoint_riemann_sum');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection).toContainText('definite-integral.ts');
    await expect(codeSection).toContainText('export function midpointRiemannSum');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection).toContainText('definite_integral.cpp');
    await expect(codeSection).toContainText('#include <iostream>');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection).toContainText('definite_integral.rs');
    await expect(codeSection).toContainText('fn midpoint_riemann_sum');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/the-definite-integral');

    await expect(page).toHaveTitle(/5\.3 The Definite Integral/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('5.3 The Definite Integral');

    const studio = page.locator('section[aria-labelledby="integral-studio-title"]');
    await expect(studio).toContainText('Net Definite Integral');
    await expect(studio).toContainText('Total Area |f|');
    await expect(studio).toContainText('Average Value av(f)');

    // Attribution
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integral');
    await page.waitForLoadState('domcontentloaded');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
