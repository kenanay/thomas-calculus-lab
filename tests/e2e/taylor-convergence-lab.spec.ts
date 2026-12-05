import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('SEQ-009: Convergence of Taylor Series Lab (/tr/konular/taylor-serilerinin-yakinsakligi & /en/topics/convergence-of-taylor-series)', () => {
  test('renders TR Convergence of Taylor Series lab with default exponential remainder golden values and passes axe accessibility', async ({ page }) => {
    await page.goto('/tr/konular/taylor-serilerinin-yakinsakligi');

    await expect(page.locator('h1')).toContainText('Taylor Serilerinin Yakınsaklığı');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.9');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Default model: remainder-exp at x = 1.00, n = 6 -> P_6 = 2.718056, |R_6| = 0.000226 <= Bound_6 = 0.000539
    await expect(page.locator('body')).toContainText('2.718056');
    await expect(page.locator('body')).toContainText('0.000226');
    await expect(page.locator('body')).toContainText('0.000539');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('updates interactive parameters via slider and resets to canonical defaults', async ({ page }) => {
    await page.goto('/tr/konular/taylor-serilerinin-yakinsakligi');

    const nSlider = page.getByRole('slider', { name: /Taylor Mertebesi \(n\)/ });
    await nSlider.fill('8');
    await expect(page.locator('body')).toContainText('n = 8');

    const resetBtn = page.getByRole('button', { name: 'Varsayılanlara Sıfırla' });
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('n = 6');
    await expect(page.locator('body')).toContainText('0.000226');
  });

  test('switches between canonical Taylor Remainder models (Sine M=1, Cosine M=1, Cauchy Non-Analytic Trap)', async ({ page }) => {
    await page.goto('/tr/konular/taylor-serilerinin-yakinsakligi');

    // Switch to Sine Remainder Bound (M = 1)
    await page.getByRole('button', { name: /Teorem 24 \/ Evrensel Üst Sınır M = 1/ }).click();
    await expect(page.locator('body')).toContainText('0.000196');
    await expect(page.locator('body')).toContainText('0.000198');

    // Switch to Cosine Remainder Bound
    await page.getByRole('button', { name: /Teorem 24 \/ Çift Mertebede Ekstra Keskinlik/ }).click();
    await expect(page.locator('body')).toContainText('0.000025');

    // Switch to Cauchy Counterexample Trap
    await page.getByRole('button', { name: /Karşı-Örnek: P_n\(x\) = 0 Yakınsar Ama/ }).click();
    await expect(page.locator('body')).toContainText('✗ R_n(x) ↛ 0: Seri f(x)’e Yakınsamaz!');
  });

  test('displays AI/Approximation Validity bridge card with Theorem 24 and Trust-Region analysis', async ({ page }) => {
    await page.goto('/tr/konular/taylor-serilerinin-yakinsakligi');

    await expect(page.locator('body')).toContainText('Yaklaşım Geçerliliği ve Kararlılığı (Approximation Validity and Stability), Donanım ε_mach Sertifikasyonu ve Güven Bölgesi (Trust-Region) Sınırları');
    await expect(page.locator('body')).toContainText('KÖPRÜ');
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({ page }) => {
    await page.goto('/tr/konular/taylor-serilerinin-yakinsakligi');

    await expect(page.locator('body')).toContainText('Taylor Teoremi (Teorem 23), Kalan Kestirimi Teoremi (Teorem 24) ve Euler Özdeşliği');
    await expect(page.locator('body')).toContainText('Tuzak 1');
    await expect(page.locator('body')).toContainText('Tuzak 2');
    await expect(page.locator('body')).toContainText('Tuzak 3');

    const correctOption = page.getByRole('button', {
      name: /B\) Kalan teriminin n → ∞ iken sıfıra yakınsaması/
    });
    await correctOption.click();
    await expect(page.locator('body')).toContainText('Doğru!');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({ page }) => {
    await page.goto('/tr/konular/taylor-serilerinin-yakinsakligi');

    await expect(page.locator('body')).toContainText('Author: Kenan AY');

    for (const lang of ['TypeScript', 'C++17', 'Rust', 'Python 3']) {
      await page.getByRole('tab', { name: lang, exact: true }).click();
      await expect(page.locator('pre').first()).toContainText('Kenan AY');
    }
  });

  test('renders EN route (/en/topics/convergence-of-taylor-series) with full parity and passes axe accessibility', async ({ page }) => {
    await page.goto('/en/topics/convergence-of-taylor-series');

    await expect(page.locator('h1')).toContainText('Convergence of Taylor Series');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.9');
    await expect(page.locator('body')).toContainText('0.000226');
    await expect(page.locator('body')).toContainText('0.000539');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

