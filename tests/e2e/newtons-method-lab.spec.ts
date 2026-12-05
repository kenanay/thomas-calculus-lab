import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe("Thomas 4.7 Newton Yöntemi Laboratuvarı", () => {
  test('TR rotası başlık, stüdyo ve varsayılan karekök 2 altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/newton-yontemi');

    await expect(page).toHaveTitle(/4\.7 Newton Yöntemi/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.7 Newton Yöntemi'
    );

    // Studio section
    const studio = page.locator('.newtons-method-studio-section').first();
    await expect(studio).toBeVisible();

    // Default model (square-root-two) checks
    await expect(studio).toContainText('Karekök İki (Babil Yöntemi)');
    await expect(studio).toContainText('1.41421356');
    await expect(studio).toContainText('1.500000'); // x1
    await expect(studio).toContainText('1.416667'); // x2

    // Verification summary & table
    await expect(studio).toContainText('Thomas Newton İterasyon Tablosu');
    await expect(studio).toContainText('köke başarıyla yakınsadı');
  });

  test('model değişimi Thomas kübik, kosinüs kesişimi ve patolojik döngüyü günceller', async ({ page }) => {
    await page.goto('/tr/konular/newton-yontemi');

    const studio = page.locator('.newtons-method-studio-section').first();

    // Select Thomas Kübik Polinom Örneği
    await studio.getByRole('button', { name: /Thomas Kübik Polinom/ }).click();
    await expect(studio).toContainText('1.324718'); // Thomas root
    await expect(studio).toContainText('köke başarıyla yakınsadı');

    // Select Kosinüs Kesişimi (Dottie Sayısı)
    await studio.getByRole('button', { name: /Kosinüs Kesişimi/ }).click();
    await expect(studio).toContainText('0.739085'); // Dottie number root
    await expect(studio).toContainText('köke başarıyla yakınsadı');

    // Select Patolojik 2-Döngü ve Tuzak
    await studio.getByRole('button', { name: /Patolojik 2-Döngü/ }).click();
    await expect(studio).toContainText('Sonsuz döngü tespit edildi');
  });

  test('stepper adımları, kaydırıcı etkileşimi ve varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/newton-yontemi');

    const studio = page.locator('.newtons-method-studio-section').first();

    // Stepper navigation
    const nextBtn = studio.getByRole('button', { name: /Sonraki Adım ▶/ });
    await expect(nextBtn).toBeEnabled();
    await nextBtn.click();
    await expect(studio).toContainText('Adım 2 /');

    const prevBtn = studio.getByRole('button', { name: /◀ Önceki Adım/ });
    await expect(prevBtn).toBeEnabled();
    await prevBtn.click();
    await expect(studio).toContainText('Adım 1 /');

    // Change slider initial x
    const xSlider = studio.locator('#initial-x-slider');
    await xSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '2');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('x₀ = 2.0');

    // Click Reset
    await studio.getByRole('button', { name: /Varsayılanlara Sıfırla/ }).click();
    await expect(studio).toContainText('x₀ = 1.0');
  });

  test('yapay zekâ köprüsü 1. mertebe GD vs 2. mertebe Newton karşılaştırmasını gösterir', async ({ page }) => {
    await page.goto('/tr/konular/newton-yontemi');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('2. MERTEBE OPTİMİZASYON');

    // Default scenario comparisons
    await expect(bridgeCard).toContainText('1. Mertebe: Gradyan İnişi (GD)');
    await expect(bridgeCard).toContainText('2. Mertebe: Newton-Raphson');
    await expect(bridgeCard).toContainText('Yakınsama Süresi: Tam 1 Adım!');

    // Select Dik Kuadratik Vadi preset
    await bridgeCard.getByRole('button', { name: /Dik Kuadratik Vadi/ }).click();
    await expect(bridgeCard).toContainText('k = 8.0');
    await expect(bridgeCard).toContainText('0.000000');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/newton-yontemi');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('def solve_newton');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('export function solveNewton');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('solve_newton');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn solve_newton');
  });

  test('15 katmanlı ders sekmeleri sorunsuz geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/newton-yontemi');

    const lesson = page.locator('.lesson-panel');
    await expect(lesson).toBeVisible();

    // Default tab: 1. Teğet Doğrusu & Newton Temeli
    await expect(lesson.getByRole('tab', { name: /1\. Teğet Doğrusu & Newton Temeli/ })).toHaveAttribute('aria-selected', 'true');
    await expect(lesson).toContainText('Teğet Doğrusundan Newton Yinelemesine');
    await expect(lesson).toContainText('Thomas Örnek 1 (s. 277)');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. Hata Analizi & Patolojiler/ }).click();
    await expect(lesson).toContainText('Taylor serisi açılımı');
    await expect(lesson).toContainText('f(x) = x³ - 5x');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. 2\. Mertebe Optimizasyon & Tuzaklar/ }).click();
    await expect(lesson).toContainText('Newton-Raphson Optimizasyonu');
    await expect(lesson).toContainText('Tuzak 1');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/newtons-method');

    await expect(page).toHaveTitle(/4\.7 Newton's Method/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      "4.7 Newton's Method"
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/newton-yontemi');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
