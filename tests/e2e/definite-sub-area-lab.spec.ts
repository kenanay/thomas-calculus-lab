import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 5.6 Belirli İntegralde Değişken Değiştirme ve Eğriler Arasındaki Alan Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan iki eğri arası alan altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integralde-degisken-degistirme-ve-egriler-arasindaki-alan');

    await expect(page).toHaveTitle(/5\.6 Belirli İntegralde Değişken Değiştirme ve Eğriler Arasındaki Alan/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '5.6 Belirli İntegralde Değişken Değiştirme ve Eğriler Arasındaki Alan'
    );

    // Studio container
    const studio = page.locator('section[aria-labelledby="area-studio-title"]');
    await expect(studio).toBeVisible();

    // Default model (area-two-curves: y = 2 - x^2 and y = -x on [-1, 2])
    // Exact area: 4.5000
    await expect(studio).toContainText('4.5000');
    await expect(studio).toContainText('[-1.00, 2.00]');
  });

  test('alt ve üst sınır kaydırıcıları ile varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integralde-degisken-degistirme-ve-egriler-arasindaki-alan');

    const studio = page.locator('section[aria-labelledby="area-studio-title"]');
    const aSlider = studio.locator('#area-a-slider');

    // Change lower limit slider to 0.00
    await aSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '0');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('Alt Sınır a: 0.00');

    // Reset defaults
    await studio.getByRole('button', { name: /Varsayılanlara Sıfırla/ }).click();
    await expect(studio).toContainText('Alt Sınır a: -1.00');
  });

  test('kanonik model seçimi sınır dönüşümü, parçalı mutlak alan ve dy entegrasyonunu günceller', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integralde-degisken-degistirme-ve-egriler-arasindaki-alan');

    const studio = page.locator('section[aria-labelledby="area-studio-title"]');
    const select = studio.locator('#area-model-select');

    // 1. Select definite substitution with bounds
    await select.selectOption('def-sub-limits');
    await expect(studio).toContainText('0.6095');
    await expect(studio).toContainText("x'e geri dönüş gerekmez");

    // 2. Select intersecting split curves
    await select.selectOption('area-intersecting-split');
    await expect(studio).toContainText('0.8284');

    // 3. Select dy integration
    await select.selectOption('area-dy-integration');
    await expect(studio).toContainText('x_sağ');
    await expect(studio).toContainText('4.5000');
  });

  test('metrik kartları ve sayısal hata toleransı doğrulanır', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integralde-degisken-degistirme-ve-egriler-arasindaki-alan');

    const studio = page.locator('section[aria-labelledby="area-studio-title"]');
    await expect(studio).toContainText('Analitik Kesin Alan');
    await expect(studio).toContainText('Simpson Sayısal Alanı');
    await expect(studio).toContainText('Entegrasyon Sınırları');
    await expect(studio).toContainText('Tolerans Doğrulandı');
  });

  test('yapay zekâ köprüsü GAN dağılım mesafesi, TV ve Wasserstein metriklerini simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integralde-degisken-degistirme-ve-egriler-arasindaki-alan');

    const bridgeCard = page.locator('article[aria-labelledby="model-bridge-title"]');
    await expect(bridgeCard).toBeVisible();

    await expect(bridgeCard).toContainText('Total Variation');
    await expect(bridgeCard).toContainText('Wasserstein');
    await expect(bridgeCard).toContainText('Earth Mover');

    // Adjust mean shift slider
    const meanSlider = bridgeCard.locator('#model-mean-slider');
    await meanSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '2.0');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(bridgeCard).toContainText('(μ_q): 2.00');

    // Adjust sigma slider
    const sigmaSlider = bridgeCard.locator('#model-sigma-slider');
    await sigmaSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '1.5');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(bridgeCard).toContainText('(σ_q): 1.50');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integralde-degisken-degistirme-ve-egriler-arasindaki-alan');

    const lesson = page.locator('section[aria-labelledby="area-lesson-heading"]');
    await expect(lesson).toBeVisible();

    // Tab 1 is active by default
    await expect(lesson).toContainText('Leibniz');
    await expect(lesson).toContainText('Teorem 6');
    await expect(lesson).toContainText('Çift Fonksiyon');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. Eğriler Arasındaki Alan/ }).click();
    await expect(lesson).toContainText('Örnek Olay 1');
    await expect(lesson).toContainText('Örnek Olay 2');
    await expect(lesson).toContainText('Örnek Olay 3');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. AI Köprüsü/ }).click();
    await expect(lesson).toContainText('3 Kritik Öğrenci Tuzağı');
    await expect(lesson).toContainText('Kenan AY');

    // Answer Quiz (Option 1: A = 1/6 is correct)
    const optionCorrect = lesson.locator('input[name="area-quiz-answer"]').nth(1);
    await optionCorrect.check();
    await lesson.getByRole('button', { name: 'Cevabı Doğrula' }).click();
    await expect(lesson).toContainText('Tebrikler! [0, 1] aralığında y = x üstte');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve kopyalama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/belirli-integralde-degisken-degistirme-ve-egriler-arasindaki-alan');

    const codeSection = page.locator('section[aria-labelledby="area-code-section-title"]');
    await expect(codeSection).toBeVisible();

    // Default Python
    await expect(codeSection).toContainText('area_between_curves.py');
    await expect(codeSection).toContainText('def simpson_integrate');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection).toContainText('area-between-curves.ts');
    await expect(codeSection).toContainText('export function simpsonIntegrate');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection).toContainText('area_between_curves.cpp');
    await expect(codeSection).toContainText('#include <iostream>');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection).toContainText('area_between_curves.rs');
    await expect(codeSection).toContainText('pub fn simpson_integrate');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir, erişilebilirlik (0 ihlal) geçer', async ({ page }) => {
    await page.goto('/en/topics/definite-integral-substitutions-and-the-area-between-curves');

    await expect(page).toHaveTitle(/5\.6 Definite Integral Substitutions and the Area Between Curves/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '5.6 Definite Integral Substitutions and the Area Between Curves'
    );

    const studio = page.locator('section[aria-labelledby="area-studio-title"]');
    await expect(studio).toContainText('Definite Integral Substitution & Area Between Curves Studio');
    await expect(studio).toContainText('Exact Analytical Area');
    await expect(studio).toContainText('Simpson Numerical Area');

    // Attribution
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Axe a11y audit
    await page.waitForLoadState('domcontentloaded');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
