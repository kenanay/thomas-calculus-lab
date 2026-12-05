import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('SEQ-005: Ratio and Root Tests Lab (/tr/konular/mutlak-yakinsama-oran-ve-kok-testleri & /en/topics/absolute-convergence-ratio-and-root-tests)', () => {
  test('renders TR Ratio and Root Tests lab with default factorial-exponential golden values and passes axe accessibility', async ({ page }) => {
    await page.goto('/tr/konular/mutlak-yakinsama-oran-ve-kok-testleri');

    await expect(page.locator('h1')).toContainText('Mutlak Yakınsama; Oran ve Kök Testleri');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.5');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Default model: ratio-factorial-exp at x = 2.0, N = 10 -> s_10 = 6.3890, r_10 = 0.1818, rho = 0.0000
    await expect(page.locator('body')).toContainText('6.3890');
    await expect(page.locator('body')).toContainText('0.1818');
    await expect(page.locator('body')).toContainText('ρ = 0.0000');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('updates interactive parameters via slider and resets to canonical defaults', async ({ page }) => {
    await page.goto('/tr/konular/mutlak-yakinsama-oran-ve-kok-testleri');

    const nSlider = page.getByRole('slider', { name: 'Terim Adım Sayısı N' });
    await nSlider.fill('15');
    await expect(page.locator('body')).toContainText('N = 15');

    const resetBtn = page.getByRole('button', { name: 'Varsayılanlara Sıfırla' });
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('N = 10');
    await expect(page.locator('body')).toContainText('6.3890');
  });

  test('switches between canonical Ratio & Root Test models (Poly-Exp, Root Test, Inconclusive p-Series)', async ({ page }) => {
    await page.goto('/tr/konular/mutlak-yakinsama-oran-ve-kok-testleri');

    // Switch to Alternating Polynomial-Exponential (Theorem 12 & 13)
    await page.getByRole('button', { name: /Teorem 12 & 13 \/ ρ = x/ }).click();
    await expect(page.locator('body')).toContainText('0.6050');
    await expect(page.locator('body')).toContainText('ρ = 0.5000');

    // Switch to Root Test n-th power (Theorem 14)
    await page.getByRole('button', { name: /Teorem 14 \/ Kök Limiti ρ = x \/ 2/ }).click();
    await expect(page.locator('body')).toContainText('0.6492');
    await expect(page.locator('body')).toContainText('0.4762');

    // Switch to Inconclusive p-Series (ρ = 1 trap)
    await page.getByRole('button', { name: /Teorem 13\(3\) & 14\(3\) \/ ρ = 1 Kararsız/ }).click();
    await expect(page.locator('body')).toContainText('ρ = 1.0000');
    await expect(page.locator('body')).toContainText('Karar: ρ = 1 Test Kararsız (p > 1 Yakınsak)');
  });

  test('displays AI/Data Science bridge card with spectral radius and series stability analysis', async ({ page }) => {
    await page.goto('/tr/konular/mutlak-yakinsama-oran-ve-kok-testleri');

    await expect(page.locator('body')).toContainText('Seri Kararlılığı (Series Stability), Spektral Yarıçap ρ(W) ve Derin Ağlarda Gradyan Patlaması Eşiği');
    await expect(page.locator('body')).toContainText('KÖPRÜ');
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({ page }) => {
    await page.goto('/tr/konular/mutlak-yakinsama-oran-ve-kok-testleri');

    await expect(page.locator('body')).toContainText('Mutlak Yakınsama (Teorem 12), Oran Testi (Teorem 13) ve Kök Testi (Teorem 14)');
    await expect(page.locator('body')).toContainText('Tuzak 1');
    await expect(page.locator('body')).toContainText('Tuzak 2');
    await expect(page.locator('body')).toContainText('Tuzak 3');

    const correctOption = page.getByRole('button', {
      name: /B\) ρ = 1\/2 < 1 olduğundan seri MUTLAK YAKINSAKTIR/
    });
    await correctOption.click();
    await expect(page.locator('body')).toContainText('Doğru!');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({ page }) => {
    await page.goto('/tr/konular/mutlak-yakinsama-oran-ve-kok-testleri');

    await expect(page.locator('body')).toContainText('Author: Kenan AY');

    for (const lang of ['TypeScript', 'C++17', 'Rust', 'Python 3']) {
      await page.getByRole('tab', { name: lang, exact: true }).click();
      await expect(page.locator('pre').first()).toContainText('Kenan AY');
    }
  });

  test('renders EN route (/en/topics/absolute-convergence-ratio-and-root-tests) with full parity and passes axe accessibility', async ({ page }) => {
    await page.goto('/en/topics/absolute-convergence-ratio-and-root-tests');

    await expect(page.locator('h1')).toContainText('Absolute Convergence; The Ratio and Root Tests');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.5');
    await expect(page.locator('body')).toContainText('6.3890');
    await expect(page.locator('body')).toContainText('0.1818');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
