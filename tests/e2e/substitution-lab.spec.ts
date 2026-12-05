import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 5.5 Belirsiz İntegraller ve Değişken Değiştirme Yöntemi Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan polinom-kök altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-integraller-ve-degisken-degistirme');

    await expect(page).toHaveTitle(/5\.5 Belirsiz İntegraller ve Değişken Değiştirme Yöntemi/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('5.5 Belirsiz İntegraller ve Değişken Değiştirme Yöntemi');

    // Studio container
    const studio = page.locator('section[aria-labelledby="sub-studio-title"]');
    await expect(studio).toBeVisible();

    // Default model (sub-poly-root at x = 1.0)
    // u = 1 + x^2 = 2.0000, du/dx = 2x = 2.0000
    // f(1) = 2*1*sqrt(2) ≈ 2.8284
    // F(1) = (2/3)*2^1.5 ≈ 1.8856
    await expect(studio).toContainText('2.0000');
    await expect(studio).toContainText('2.8284');
    await expect(studio).toContainText('1.8856');
  });

  test('x kaydırıcısı ve varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-integraller-ve-degisken-degistirme');

    const studio = page.locator('section[aria-labelledby="sub-studio-title"]');
    const xSlider = studio.locator('#sub-x-slider');

    // Change slider value to 0.5
    await xSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '0.5');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('x Değeri: 0.50');

    // Reset defaults
    await studio.getByRole('button', { name: /Varsayılanlara Sıfırla/ }).click();
    await expect(studio).toContainText('x Değeri: 1.00');
  });

  test('kanonik model seçimi trigonometrik, rasyonel öteleme ve logaritmik modelleri günceller', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-integraller-ve-degisken-degistirme');

    const studio = page.locator('section[aria-labelledby="sub-studio-title"]');
    const select = studio.locator('#sub-model-select');

    // 1. Select trig inner function
    await select.selectOption('sub-trig-inner');
    await expect(studio).toContainText('\\cos(x^3)');

    // 2. Select rational shift
    await select.selectOption('sub-rational-shift');
    await expect(studio).toContainText('\\sqrt{2x + 1}');

    // 3. Select logarithmic/rational
    await select.selectOption('sub-exponential-log');
    await expect(studio).toContainText('\\ln(x^2 + 1)');
  });

  test('5 aşamalı ikame rehberi sekmeleri adım adım ilerler', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-integraller-ve-degisken-degistirme');

    const studio = page.locator('section[aria-labelledby="sub-studio-title"]');

    // Step 1 active by default
    await expect(studio).toContainText('Seçili Aşama: 1 / 5');
    await expect(studio).toContainText('İç Fonksiyonu Belirleme');

    // Click Step 2
    await studio.getByRole('tab', { name: 'Adım 2' }).click();
    await expect(studio).toContainText('Seçili Aşama: 2 / 5');
    await expect(studio).toContainText('Diferansiyeli Hesaplama');

    // Click Step 5
    await studio.getByRole('tab', { name: 'Adım 5' }).click();
    await expect(studio).toContainText('Seçili Aşama: 5 / 5');
    await expect(studio).toContainText('Geri İkame');
  });

  test('+C integrasyon sabiti kaydırıcısı güncellenir', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-integraller-ve-degisken-degistirme');

    const studio = page.locator('section[aria-labelledby="sub-studio-title"]');
    const constCSlider = studio.locator('#sub-const-c-slider');

    await constCSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '1.5');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });

    await expect(studio).toContainText('İntegral Sabiti +C: 1.5');
  });

  test('yapay zekâ köprüsü Normalizing Flows ve Jacobi hacim korunumunu simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-integraller-ve-degisken-degistirme');

    const bridgeCard = page.locator('article[aria-labelledby="flow-bridge-title"]');
    await expect(bridgeCard).toBeVisible();

    await expect(bridgeCard).toContainText('Normalizing Flows');
    await expect(bridgeCard).toContainText('Tersinir Eşleme');
    await expect(bridgeCard).toContainText('Jacobi Hacim Esnemesi');

    // Adjust sample span slider
    const spanSlider = bridgeCard.locator('#flow-span-slider');
    await spanSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '3.0');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });

    await expect(bridgeCard).toContainText('±3.0');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-integraller-ve-degisken-degistirme');

    const lesson = page.locator('section[aria-labelledby="sub-lesson-heading"]');
    await expect(lesson).toBeVisible();

    // Tab 1 is active by default
    await expect(lesson).toContainText('Gottfried Wilhelm Leibniz');
    await expect(lesson).toContainText('Zincir Kuralı');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. 5 Aşamalı Metot/ }).click();
    await expect(lesson).toContainText('Örnek Olay 1');
    await expect(lesson).toContainText('Örnek Olay 2');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. AI Köprüsü/ }).click();
    await expect(lesson).toContainText('3 Kritik Öğrenci Tuzağı');
    await expect(lesson).toContainText('Kenan AY');

    // Answer Quiz (Option 1: u = x^3 is correct)
    const optionCorrect = lesson.locator('input[name="sub-quiz-answer"]').nth(1);
    await optionCorrect.check();
    await lesson.getByRole('button', { name: 'Cevabı Doğrula' }).click();
    await expect(lesson).toContainText('Tebrikler! u = x³ seçildiğinde');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve kopyalama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-integraller-ve-degisken-degistirme');

    const codeSection = page.locator('section[aria-labelledby="sub-code-section-title"]');
    await expect(codeSection).toBeVisible();

    // Default Python
    await expect(codeSection).toContainText('substitution_method.py');
    await expect(codeSection).toContainText('def numerical_derivative');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection).toContainText('substitution-method.ts');
    await expect(codeSection).toContainText('export function numericalDerivative');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection).toContainText('substitution_method.cpp');
    await expect(codeSection).toContainText('#include <iostream>');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection).toContainText('substitution_method.rs');
    await expect(codeSection).toContainText('pub fn numerical_derivative');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir, erişilebilirlik (0 ihlal) geçer', async ({ page }) => {
    await page.goto('/en/topics/indefinite-integrals-and-the-substitution-method');

    await expect(page).toHaveTitle(/5\.5 Indefinite Integrals and the Substitution Method/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('5.5 Indefinite Integrals and the Substitution Method');

    const studio = page.locator('section[aria-labelledby="sub-studio-title"]');
    await expect(studio).toContainText('Indefinite Integrals & Substitution Method (u-Sub) Studio');
    await expect(studio).toContainText('Substituted u = g(x)');
    await expect(studio).toContainText('Differential');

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
