import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 7.1 İntegral Olarak Tanımlanan Logaritma Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan ln(2) altın değerini (0.693147) doğrular', async ({ page }) => {
    await page.goto('/tr/konular/integral-olarak-logaritma');

    await expect(page).toHaveTitle(/7\.1 İntegral Olarak Tanımlanan Logaritma/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('7.1 İntegral Olarak Tanımlanan Logaritma');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §7.1 (s. 420–429)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Log-Likelihood, Çapraz Entropi & Log-Sum-Exp Sayısal Kararlılığı');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /İntegrasyon ve Dilim Kontrolleri/ })
    ).toBeVisible();

    // Default golden case: ln(2) ~ 0.693147
    await expect(page.locator('body')).toContainText('0.693147');
    await expect(page.locator('body')).toContainText('d/dx ln(x)');
  });

  test('x sınırı, N dilim sayısı sürgüleri, kural seçimi ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/integral-olarak-logaritma');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('0.693147');

    const xInput = page.getByRole('slider', { name: /Üst İntegral Sınırı/ });
    const nInput = page.getByRole('slider', { name: /Riemann Dilim Sayısı/ });
    const ruleSelect = page.getByRole('combobox', { name: /Örnekleme Kuralı/ });

    await expect(xInput).toBeVisible();
    await expect(nInput).toBeVisible();
    await expect(ruleSelect).toBeVisible();

    // Adjust x limit
    await xInput.fill('3.5');
    await expect(page.locator('body')).toContainText('3.50');

    // Adjust N strips
    await nInput.fill('24');
    await expect(nInput).toHaveValue('24');

    // Change rule
    await ruleSelect.selectOption('trapezoid');
    await expect(ruleSelect).toHaveValue('trapezoid');

    // Click Reset
    await page.getByRole('button', { name: /sıfırla/i }).click();
    await expect(nInput).toHaveValue('16');
  });

  test('model değişimi Euler e, kesirli aralık ve bileşke modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/integral-olarak-logaritma');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('0.693147');

    // Switch to Model 2: Euler Sayısı e
    await page.getByRole('button', { name: /e Sayısı Tanımı/ }).click();
    await expect(page.locator('body')).toContainText('1.000000');
    await expect(page.locator('body')).toContainText('e Sayısı Tanımı');

    // Switch to Model 3: Kesirli Aralık (0 < x < 1)
    await page.getByRole('button', { name: /ln\(0\.5\) Negatif Alan/ }).click();
    await expect(page.locator('body')).toContainText('-0.693147');
    await expect(page.locator('body')).toContainText('Negatif Alan (x < 1)');

    // Switch to Model 4: Bileşke ln(x^2 + 1)
    await page.getByRole('button', { name: /ln\(x² \+ 1\) Türevi/ }).click();
    await expect(page.locator('body')).toContainText('Zincir kuralı');
  });

  test('AI Köprüsü Log-Likelihood ve Log-Sum-Exp simülasyonunu görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/integral-olarak-logaritma');

    await expect(
      page.getByRole('heading', { level: 2, name: /Log-Likelihood, Çapraz Entropi Kaybı ve Sayısal Log-Sum-Exp Kararlılık Hilesi/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Log-Likelihood ln(P)');
    await expect(page.locator('body')).toContainText('Log-Sum-Exp');

    // Adjust token count slider
    const tokenSlider = page.getByRole('slider', { name: /Token \/ Olay Sayısı/ });
    await expect(tokenSlider).toBeVisible();
    await tokenSlider.fill('40');
    await expect(page.locator('body')).toContainText('40');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/integral-olarak-logaritma');

    // Traps tab
    await page.getByRole('tab', { name: /3 Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('Tanım Kümesini İhmal Etmek');
    await expect(page.locator('body')).toContainText('Toplamın Logaritması ile Çarpımın Logaritmasını Karıştırmak');

    // Quiz tab
    await page.getByRole('tab', { name: /İnteraktif Quiz/ }).click();
    await expect(page.locator('body')).toContainText('Soru 1:');

    // Select options for questions
    await page.getByRole('button', { name: /Kuvvet integrasyon kuralı/ }).click();
    await page.getByRole('button', { name: /y = 1\/t eğrisi altında 1'den e'ye kadar/ }).click();
    await page.getByRole('button', { name: /Çok sayıda küçük olasılık çarpıldığında/ }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Değerlendir/ }).click();
    await expect(page.locator('body')).toContainText('Skor: 3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde ln(2) hesaplamasını gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/integral-olarak-logaritma');

    const codeSection = page.locator('section[aria-labelledby="logarithm-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def simpson_ln');
    await expect(codeSection).toContainText('logarithm_integral.py');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/ }).click();
    await expect(codeContainer).toContainText('export function simpsonLn');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/ }).click();
    await expect(codeContainer).toContainText('double simpson_ln');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/ }).click();
    await expect(codeContainer).toContainText('pub fn simpson_ln');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/the-logarithm-defined-as-an-integral');

    await expect(page).toHaveTitle(/7\.1 The Logarithm Defined as an Integral/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('7.1 The Logarithm Defined as an Integral');

    await expect(page.locator('body')).toContainText('BRIDGE: Log-Likelihood, Cross-Entropy & Log-Sum-Exp Numerical Stability');
    await expect(page.locator('body')).toContainText('Integration & Slice Controls');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
