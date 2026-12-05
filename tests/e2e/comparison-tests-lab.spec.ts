import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('SEQ-004: Comparison Tests Lab (/tr/konular/karsilastirma-testleri & /en/topics/comparison-tests)', () => {
  test('renders TR Comparison Tests lab with default direct comparison golden values and passes axe accessibility', async ({ page }) => {
    await page.goto('/tr/konular/karsilastirma-testleri');

    await expect(page.locator('h1')).toContainText('Karşılaştırma Testleri');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.4');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Default model: direct-cosine-p2 at k = 1, N = 10 -> s_10(a) = 3.4164, s_10(b) = 4.6493, R_10 <= 0.3000
    await expect(page.locator('body')).toContainText('3.4164');
    await expect(page.locator('body')).toContainText('4.6493');
    await expect(page.locator('body')).toContainText('0.3000');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('updates interactive parameters via slider and resets to canonical defaults', async ({ page }) => {
    await page.goto('/tr/konular/karsilastirma-testleri');

    const nSlider = page.getByRole('slider', { name: 'Karşılaştırma Adım Sayısı N' });
    await nSlider.fill('15');
    await expect(page.locator('body')).toContainText('N = 15');

    const resetBtn = page.getByRole('button', { name: 'Varsayılanlara Sıfırla' });
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('N = 10');
    await expect(page.locator('body')).toContainText('3.4164');
  });

  test('switches between canonical comparison models (Direct Divergent, Limit Finite, Limit Zero)', async ({ page }) => {
    await page.goto('/tr/konular/karsilastirma-testleri');

    // Switch to Limit Comparison finite ratio c = 2
    await page.getByRole('button', { name: /Teorem 11\(1\) \/ Sonlu Pozitif Oran c = 2/ }).click();
    await expect(page.locator('body')).toContainText('2.0749');
    await expect(page.locator('body')).toContainText('2.0772');

    // Switch to Direct Comparison divergent
    await page.getByRole('button', { name: /Teorem 10\(b\) \/ Alttan İtme \(Iraksak\)/ }).click();
    await expect(page.locator('body')).toContainText('Karar: Iraksak (Divergent)');
    await expect(page.locator('body')).toContainText('R = ∞ (Iraksak)');

    // Switch to Limit Comparison zero ratio c = 0
    await page.getByRole('button', { name: /Teorem 11\(2\) \/ Sıfır Oran lim a_n\/b_n = 0/ }).click();
    await expect(page.locator('body')).toContainText('lim (a_n / b_n) = 0.0000');
  });

  test('displays AI/Data Science bridge card with truncation error upper bound analysis', async ({ page }) => {
    await page.goto('/tr/konular/karsilastirma-testleri');

    await expect(page.locator('body')).toContainText('Sayısal Çekirdeklerde Kesme Hatası Üst Sınırı (Bounding Truncation Error) ve Asimptotik Θ(b_n) Eşdeğerliği');
    await expect(page.locator('body')).toContainText('KÖPRÜ');
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({ page }) => {
    await page.goto('/tr/konular/karsilastirma-testleri');

    await expect(page.locator('body')).toContainText('Karşılaştırma Testleri: Doğrudan Karşılaştırma (Teorem 10) ve Limit Karşılaştırma (Teorem 11)');
    await expect(page.locator('body')).toContainText('Tuzak 1');
    await expect(page.locator('body')).toContainText('Tuzak 2');
    await expect(page.locator('body')).toContainText('Tuzak 3');

    const correctOption = page.getByRole('button', {
      name: /B\) c = 2 > 0 ve ∑ 1\/n² yakınsak olduğundan seri YAKINSAKTIR/
    });
    await correctOption.click();
    await expect(page.locator('body')).toContainText('Doğru!');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({ page }) => {
    await page.goto('/tr/konular/karsilastirma-testleri');

    await expect(page.locator('body')).toContainText('Author: Kenan AY');

    for (const lang of ['TypeScript', 'C++17', 'Rust', 'Python 3']) {
      await page.getByRole('tab', { name: lang, exact: true }).click();
      await expect(page.locator('pre').first()).toContainText('Kenan AY');
    }
  });

  test('renders EN route (/en/topics/comparison-tests) with full parity and passes axe accessibility', async ({ page }) => {
    await page.goto('/en/topics/comparison-tests');

    await expect(page.locator('h1')).toContainText('Comparison Tests');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.4');
    await expect(page.locator('body')).toContainText('3.4164');
    await expect(page.locator('body')).toContainText('4.6493');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
