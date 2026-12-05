import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('SEQ-006: Alternating Series and Conditional Convergence Lab (/tr/konular/alternansli-seriler-ve-kosullu-yakinsama & /en/topics/alternating-series-and-conditional-convergence)', () => {
  test('renders TR Alternating Series lab with default alternating harmonic golden values and passes axe accessibility', async ({ page }) => {
    await page.goto('/tr/konular/alternansli-seriler-ve-kosullu-yakinsama');

    await expect(page.locator('h1')).toContainText('Alternanslı Seriler ve Koşullu Yakınsama');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.6');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Default model: alt-harmonic at k = 1, N = 10 -> s_10 = 0.6456, L = 0.6931, |R_10| = 0.0475 <= u_11 = 0.0909
    await expect(page.locator('body')).toContainText('0.6456');
    await expect(page.locator('body')).toContainText('0.6931');
    await expect(page.locator('body')).toContainText('0.0909');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('updates interactive parameters via slider and resets to canonical defaults', async ({ page }) => {
    await page.goto('/tr/konular/alternansli-seriler-ve-kosullu-yakinsama');

    const nSlider = page.getByRole('slider', { name: 'Kısmi Toplam Adım Sayısı N' });
    await nSlider.fill('16');
    await expect(page.locator('body')).toContainText('N = 16');

    const resetBtn = page.getByRole('button', { name: 'Varsayılanlara Sıfırla' });
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('N = 10');
    await expect(page.locator('body')).toContainText('0.6456');
  });

  test('switches between canonical Alternating Series models (p-Series, Gregory-Leibniz, Condition 2 Trap)', async ({ page }) => {
    await page.goto('/tr/konular/alternansli-seriler-ve-kosullu-yakinsama');

    // Switch to Alternating p-Series (default p = 2 -> Absolutely Convergent)
    await page.getByRole('button', { name: /Koşullu \(0 < p ≤ 1\) vs Mutlak Yakınsama \(p > 1\)/ }).click();
    await expect(page.locator('body')).toContainText('0.8180');
    await expect(page.locator('body')).toContainText('0.0083');
    await expect(page.locator('body')).toContainText('Sınıf: Mutlak Yakınsak (Absolutely Convergent)');

    // Switch to Gregory-Leibniz pi/4 Series
    await page.getByRole('button', { name: /Teorem 15 & 16 \/ Koşullu Yakınsak \(L = π \/ 4\)/ }).click();
    await expect(page.locator('body')).toContainText('0.7605');
    await expect(page.locator('body')).toContainText('0.0476');

    // Switch to Condition 2 Violation Trap
    await page.getByRole('button', { name: /Örnek 2 \(s\. 611\) \/ u_n → 0 Ama Azalan Değil/ }).click();
    await expect(page.locator('body')).toContainText('✗ Koşul 2 İhlal Edildi');
    await expect(page.locator('body')).toContainText('Sınıf: Iraksak (Divergent)');
  });

  test('displays AI/Numerical Approximation bridge card with Theorem 16 and GPU reduction order analysis', async ({ page }) => {
    await page.goto('/tr/konular/alternansli-seriler-ve-kosullu-yakinsama');

    await expect(page.locator('body')).toContainText('Alternanslı Sayısal Yaklaşım (Alternating Numerical Approximation), Tek-Terim Hata Sınırı ve Paralel GPU Toplama Sırası');
    await expect(page.locator('body')).toContainText('KÖPRÜ');
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({ page }) => {
    await page.goto('/tr/konular/alternansli-seriler-ve-kosullu-yakinsama');

    await expect(page.locator('body')).toContainText('Alternanslı Seriler (Teorem 15), Kalan Kestirimi (Teorem 16) ve Koşullu Yakınsama (Teorem 17)');
    await expect(page.locator('body')).toContainText('Tuzak 1');
    await expect(page.locator('body')).toContainText('Tuzak 2');
    await expect(page.locator('body')).toContainText('Tuzak 3');

    const correctOption = page.getByRole('button', {
      name: /B\) Kullanılmayan ilk terim u₁₁ = 1 \/ 11² = 1 \/ 121 ≈ 0\.0083/
    });
    await correctOption.click();
    await expect(page.locator('body')).toContainText('Doğru!');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({ page }) => {
    await page.goto('/tr/konular/alternansli-seriler-ve-kosullu-yakinsama');

    await expect(page.locator('body')).toContainText('Author: Kenan AY');

    for (const lang of ['TypeScript', 'C++17', 'Rust', 'Python 3']) {
      await page.getByRole('tab', { name: lang, exact: true }).click();
      await expect(page.locator('pre').first()).toContainText('Kenan AY');
    }
  });

  test('renders EN route (/en/topics/alternating-series-and-conditional-convergence) with full parity and passes axe accessibility', async ({ page }) => {
    await page.goto('/en/topics/alternating-series-and-conditional-convergence');

    await expect(page.locator('h1')).toContainText('Alternating Series and Conditional Convergence');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.6');
    await expect(page.locator('body')).toContainText('0.6456');
    await expect(page.locator('body')).toContainText('0.0909');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

