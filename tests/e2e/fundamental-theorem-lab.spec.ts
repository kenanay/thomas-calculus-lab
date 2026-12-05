import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 5.4 Kalkülüsün Temel Teoremi Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan parabol altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/kalkulusun-temel-teoremi');

    await expect(page).toHaveTitle(/5\.4 Kalkülüsün Temel Teoremi/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('5.4 Kalkülüsün Temel Teoremi');

    // Studio container
    const studio = page.locator('section[aria-labelledby="ftc-studio-title"]');
    await expect(studio).toBeVisible();

    // Default model (ftc-parabola-accum: f(t) = t^2 on [0, 3] at x = 2)
    await expect(studio).toContainText('f(t) = t^2');
    await expect(studio).toContainText('2.6667'); // Accumulated area 8/3
    await expect(studio).toContainText('4.0000'); // Tangent slope and f(x)
  });

  test('x kaydırıcısı ve varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/kalkulusun-temel-teoremi');

    const studio = page.locator('section[aria-labelledby="ftc-studio-title"]');
    const xSlider = studio.locator('#ftc-x-slider');

    // Change slider value to 1
    await xSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '1');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('x = 1.00');

    // Reset defaults
    await studio.getByRole('button', { name: /Varsayılanlara Sıfırla/ }).click();
    await expect(studio).toContainText('x = 2.00');
  });

  test('model seçimi trigonometrik dalga, Leibniz zincir kuralı ve kinematik modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/kalkulusun-temel-teoremi');

    const studio = page.locator('section[aria-labelledby="ftc-studio-title"]');
    const select = studio.locator('#ftc-model-select');

    // 1. Select trig wave
    await select.selectOption('ftc-trig-sine');
    await expect(studio).toContainText('f(t) = \\cos(t)');

    // 2. Select Leibniz chain rule upper bound
    await select.selectOption('ftc-chain-rule-upper');
    await expect(studio).toContainText('u(x) = x^2');
    await expect(studio).toContainText('Zincir Kuralı');

    // 3. Select kinematics velocity displacement
    await select.selectOption('ftc-velocity-displacement');
    await expect(studio).toContainText('v(t) = 3t^2 - 12');
  });

  test('görünüm modları FTC 1, FTC 2 ve Net Değişim arasında geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/kalkulusun-temel-teoremi');

    const studio = page.locator('section[aria-labelledby="ftc-studio-title"]');

    // Switch to FTC 2
    await studio.getByRole('button', { name: /FTC 2: F\(b\) - F\(a\)/ }).click();
    await expect(studio.getByRole('button', { name: /FTC 2: F\(b\) - F\(a\)/ })).toHaveClass(/bg-sky-600/);
    await expect(studio).toContainText('Değerlendirme Teoremi');

    // Switch to Net Değişim
    await studio.getByRole('button', { name: 'Net Değişim' }).click();
    await expect(studio.getByRole('button', { name: 'Net Değişim' })).toHaveClass(/bg-amber-600/);
    await expect(studio).toContainText('Toplam Değişim Teoremi');

    // Switch to Kinematics model to verify displacement vs distance
    await studio.locator('#ftc-model-select').selectOption('ftc-velocity-displacement');
    await expect(studio).toContainText('16.00'); // Net displacement
    await expect(studio).toContainText('48.00'); // Total distance

    // Switch back to FTC 1
    await studio.getByRole('button', { name: /FTC 1: dF\/dx = f\(x\)/ }).click();
    await expect(studio.getByRole('button', { name: /FTC 1: dF\/dx = f\(x\)/ })).toHaveClass(/bg-emerald-600/);
  });

  test('yapay zekâ köprüsü Nöral Diferansiyel Denklemler ve sürekli akışı simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/kalkulusun-temel-teoremi');

    const bridgeCard = page.locator('article[aria-labelledby="ftc-bridge-title"]');
    await expect(bridgeCard).toBeVisible();

    await expect(bridgeCard).toContainText('Neural ODE');
    await expect(bridgeCard).toContainText('dz/dt');
    await expect(bridgeCard).toContainText('Adjoint Sensitivity');

    // Adjust Initial state slider
    const initialZSlider = bridgeCard.locator('#node-initial-z');
    await initialZSlider.fill('1.5');
    await expect(bridgeCard).toContainText('z(0) = 1.50');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/kalkulusun-temel-teoremi');

    const lesson = page.locator('section[aria-labelledby="ftc-lesson-heading"]');
    await expect(lesson).toBeVisible();

    // Tab 1 is active by default
    await expect(lesson).toContainText('Isaac Newton');
    await expect(lesson).toContainText('Gottfried Wilhelm Leibniz');
    await expect(lesson).toContainText('d/dx [ ∫_a^x f(t) dt ] = f(x)');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. FTC 2\. Kısım/ }).click();
    await expect(lesson).toContainText('F(b) - F(a)');
    await expect(lesson).toContainText('Teleskopik Toplam');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. AI Köprüsü/ }).click();
    await expect(lesson).toContainText('3 Kritik Öğrenci Tuzağı');
    await expect(lesson).toContainText('Kenan AY');

    // Answer Quiz (Option 1: 3x² · cos(x³) is correct)
    const optionCorrect = lesson.locator('input[name="ftc-quiz-answer"]').nth(1);
    await optionCorrect.check();
    await lesson.getByRole('button', { name: 'Cevabı Doğrula' }).click();
    await expect(lesson).toContainText('Tebrikler! Leibniz Zincir Kuralı');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve kopyalama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/kalkulusun-temel-teoremi');

    const codeSection = page.locator('section[aria-labelledby="ftc-code-section-title"]');
    await expect(codeSection).toBeVisible();

    // Default Python
    await expect(codeSection).toContainText('fundamental_theorem.py');
    await expect(codeSection).toContainText('def numerical_derivative');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection).toContainText('fundamental-theorem.ts');
    await expect(codeSection).toContainText('export function numericalDerivative');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection).toContainText('fundamental_theorem.cpp');
    await expect(codeSection).toContainText('#include <iostream>');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection).toContainText('fundamental_theorem.rs');
    await expect(codeSection).toContainText('pub fn numerical_derivative');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/the-fundamental-theorem-of-calculus');

    await expect(page).toHaveTitle(/5\.4 The Fundamental Theorem of Calculus/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('5.4 The Fundamental Theorem of Calculus');

    const studio = page.locator('section[aria-labelledby="ftc-studio-title"]');
    await expect(studio).toContainText('Accumulated Area F(x)');
    await expect(studio).toContainText('Tangent Slope');
    await expect(studio).toContainText('Integrand Height');

    // Attribution
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/kalkulusun-temel-teoremi');
    await page.waitForLoadState('domcontentloaded');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
