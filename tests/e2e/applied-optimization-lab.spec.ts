import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 4.6 Uygulamalı Optimizasyon Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan kutu katlama altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/uygulamali-optimizasyon');

    await expect(page).toHaveTitle(/4\.6 Uygulamalı Optimizasyon/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.6 Uygulamalı Optimizasyon'
    );

    // Studio section
    const studio = page.locator('.applied-optimization-studio-section').first();
    await expect(studio).toBeVisible();

    // Default model (box-folding) checks: L=24, x*=4, V_max=1024
    await expect(studio).toContainText('Açık Üstlü Kutu Hacim Maksimizasyonu');
    await expect(studio).toContainText('1024.00');
    await expect(studio).toContainText('x* = L / 6');
    await expect(studio).toContainText('Taban: 16.0 cm');

    // Thomas 6-step summary
    await expect(studio).toContainText('Kalkülüs 6-Adım Optimizasyon Çözüm Özeti');
    await expect(studio).toContainText('Optimum Kritik Noktadasınız');
  });

  test('model değişimi silindir h=2r, Fermat kırılma ve nehir çiti modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/uygulamali-optimizasyon');

    const studio = page.locator('.applied-optimization-studio-section').first();

    // Select Silindirik Teneke Kutu
    await studio.getByRole('button', { name: /Silindirik Teneke Kutu/ }).click();
    await expect(studio).toContainText('h = 2r');
    await expect(studio).toContainText('h / r = 2.0');
    await expect(studio).toContainText('5.419');

    // Select Cankurtaran / Fermat
    await studio.getByRole('button', { name: /Fermat En Kısa Süre/ }).click();
    await expect(studio).toContainText('Fermat');
    await expect(studio).toContainText('Snell');
    await expect(studio).toContainText('1.0000'); // Snell ratio = 1.0000

    // Select Nehir Çiti
    await studio.getByRole('button', { name: /Nehir Kenarı Çit/ }).click();
    await expect(studio).toContainText('25.0 m');
    await expect(studio).toContainText('50.0 m');
    await expect(studio).toContainText('1250'); // Max area
  });

  test('kaydırıcı etkileşimi, optimuma kilitleme ve varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/uygulamali-optimizasyon');

    const studio = page.locator('.applied-optimization-studio-section').first();
    const xSlider = studio.locator('#opt-x-slider');

    // Change slider value to 2.0
    await xSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '2');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('Hedef Değeri:');

    // Click snap to optimum button
    await studio.getByRole('button', { name: /Optimum Değere Kilitle/ }).click();
    await expect(studio).toContainText('x = 4.00');
    await expect(studio).toContainText('1024.00');

    // Click Reset
    await studio.getByRole('button', { name: /Varsayılanlara Sıfırla/ }).click();
    await expect(studio).toContainText('L = 24.0');
  });

  test('yapay zekâ köprüsü Projected Gradient Descent senaryolarını çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/uygulamali-optimizasyon');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('GRADIENT DESCENT');

    // Analytical calculus vs numerical steps sections
    await expect(bridgeCard).toContainText('1. Analitik Kalkülüs Çözümü');
    await expect(bridgeCard).toContainText('2. Sayısal Gradyan Adımları (AI / PGD)');
    await expect(bridgeCard).toContainText('Hedef Değişken x*: 4.0000');

    // Select Silindir Maliyet İnişi preset
    await bridgeCard.getByRole('button', { name: /Silindir Maliyet İnişi/ }).click();
    await expect(bridgeCard).toContainText('İniş / Minimizasyon (Descent)');
    await expect(bridgeCard).toContainText('Hedef Değişken x*: 5.4193');

    // Select Çit Alanı Tırmanışı preset
    await bridgeCard.getByRole('button', { name: /Çit Alanı Tırmanışı/ }).click();
    await expect(bridgeCard).toContainText('Hedef Değişken x*: 25.0000');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/uygulamali-optimizasyon');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('solve_box_optimization');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('solveBoxOptimization');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('BoxOptResult');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn solve_box_optimization');
  });

  test('15 katmanlı ders sekmeleri sorunsuz geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/uygulamali-optimizasyon');

    const lesson = page.locator('.lesson-panel');
    await expect(lesson).toBeVisible();

    // Default tab: 1. Thomas 6-Adım & Kutu Problemi
    await expect(lesson.getByRole('tab', { name: /1\. Thomas 6-Adım & Kutu Problemi/ })).toHaveAttribute('aria-selected', 'true');
    await expect(lesson).toContainText('Kalkülüs 6-Adımlı Uygulamalı Optimizasyon Prosedürü');
    await expect(lesson).toContainText('Kare Levha Kutu Probleminin Analitik İspatı');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. Silindir h=2r & Fermat İlkesi/ }).click();
    await expect(lesson).toContainText('Teneke Kutu Teoremi: En Ekonomik Silindirde h = 2r');
    await expect(lesson).toContainText('Fermat En Az Zaman İlkesi');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. Yapay Zekâ & Tuzaklar/ }).click();
    await expect(lesson).toContainText('Projected Gradient Descent');
    await expect(lesson).toContainText('Tuzak 1');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/applied-optimization');

    await expect(page).toHaveTitle(/4\.6 Applied Optimization/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.6 Applied Optimization'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/uygulamali-optimizasyon');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
