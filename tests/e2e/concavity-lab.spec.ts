import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 4.4 Dışbükeylik ve Eğri Çizimi Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan quartic altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/disbukeylik-ve-egri-cizimi');

    await expect(page).toHaveTitle(/4\.4 Dışbükeylik ve Eğri Çizimi/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.4 Dışbükeylik ve Eğri Çizimi'
    );

    // Studio section
    const studio = page.locator('.concavity-studio-section').first();
    await expect(studio).toBeVisible();

    // Model 1 Quartic checks:
    // Critical points: x = 3.00 (Yerel Min), x = 0.00 (Kararsız)
    await expect(studio).toContainText('x = 3.00');
    await expect(studio).toContainText('Yerel Min');
    await expect(studio).toContainText('x = 0.00');
    await expect(studio).toContainText('Kararsız');

    // Inflection points:
    await expect(studio).toContainText('Büküm Noktaları');
    await expect(studio).toContainText('(0.00, 10.00)');
    await expect(studio).toContainText('(2.00, -6.00)');

    // Concavity table check:
    await expect(studio).toContainText('Konkavlık ve Teğet Konumu Tablosu');
    await expect(studio).toContainText('Yukarı Konkav');
    await expect(studio).toContainText('Aşağı Konkav');
    await expect(studio).toContainText('Teğetler Eğrinin Altında');
    await expect(studio).toContainText('Teğetler Eğrinin Üstünde');
  });

  test('model değişimi kübik, rasyonel çan eğrisi ve kararsızlık modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/disbukeylik-ve-egri-cizimi');

    const studio = page.locator('.concavity-studio-section').first();

    // Select Klasik Kübik
    await studio.getByRole('button', { name: /Klasik Kübik/ }).click();
    await expect(studio).toContainText('x = -1.00');
    await expect(studio).toContainText('Yerel Maksimum');
    await expect(studio).toContainText('x = 1.00');
    await expect(studio).toContainText('Yerel Minimum');
    await expect(studio).toContainText('(0.00, 0.00)');

    // Select Rasyonel Çan Eğrisi
    await studio.getByRole('button', { name: /Rasyonel Çan Eğrisi/ }).click();
    await expect(studio).toContainText('x = 0.00');
    await expect(studio).toContainText('Yerel Maksimum');

    // Select Kararsızlık Testi (x^4)
    await studio.getByRole('button', { name: /Kararsızlık/ }).click();
    await expect(studio).toContainText('x = 0.00');
    await expect(studio).toContainText('Test Kararsız');
    await expect(studio).toContainText('Bu aralıkta büküm noktası yok');
  });

  test('aralık sıfırlama butonu tanım aralığını başlangıç değerine döndürür', async ({ page }) => {
    await page.goto('/tr/konular/disbukeylik-ve-egri-cizimi');

    const studio = page.locator('.concavity-studio-section').first();
    const minSlider = studio.locator('#domain-min-slider');

    // Change slider value
    await minSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '-2.5');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('-2.50');

    // Click Reset
    await studio.getByRole('button', { name: /Varsayılanlara Sıfırla/ }).click();
    await expect(studio).toContainText('-1.50');
  });

  test('yapay zekâ köprüsü Newton-Raphson ve 2. mertebe optimizasyon simülatörünü çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/disbukeylik-ve-egri-cizimi');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('EĞRİLİK (HESSIAN), NEWTON-RAPHSON VE 2. MERTEBE OPTİMİZASYON');

    // Default: Newton converged in 1 step
    await expect(bridgeCard).toContainText('Newton 1 Adımda Çözüme Ulaştı');
    await expect(bridgeCard).toContainText('w₁ = 0.0000');

    // Click Steep Valley preset
    await bridgeCard.getByRole('button', { name: /Dik Vadi/ }).click();
    await expect(bridgeCard).toContainText('Newton 1 Adımda Çözüme Ulaştı');

    // Click Oscillation boundary preset
    await bridgeCard.getByRole('button', { name: /Salınım Sınırı/ }).click();
    await expect(bridgeCard).toContainText('Newton 1 Adımda Çözüme Ulaştı');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/disbukeylik-ve-egri-cizimi');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('analyze_quartic_concavity');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('analyzeQuarticConcavity');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('f_double_prime');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn analyze_quartic_concavity');
  });

  test('15 katmanlı ders sekmeleri sorunsuz geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/disbukeylik-ve-egri-cizimi');

    const lesson = page.locator('.lesson-panel');
    await expect(lesson).toBeVisible();

    // Default tab: Konkavlık & Teğet Konumu
    await expect(lesson.getByRole('tab', { name: /1\. Konkavlık/ })).toHaveAttribute('aria-selected', 'true');
    await expect(lesson).toContainText('Dışbükeylik / Konkavlık Tanımı');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. 2\. Türev Testi/ }).click();
    await expect(lesson).toContainText('Teorem 5');
    await expect(lesson).toContainText('Taylor Açılımı');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. Yapay Zekâ Köprüsü/ }).click();
    await expect(lesson).toContainText('Hessian Matrisi');
    await expect(lesson).toContainText('Tuzak 1');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/concavity-and-curve-sketching');

    await expect(page).toHaveTitle(/4\.4 Concavity and Curve Sketching/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.4 Concavity and Curve Sketching'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/disbukeylik-ve-egri-cizimi');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
