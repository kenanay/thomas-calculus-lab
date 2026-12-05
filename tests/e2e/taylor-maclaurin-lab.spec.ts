import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('SEQ-008: Taylor and Maclaurin Series Lab (/tr/konular/taylor-ve-maclaurin-serileri & /en/topics/taylor-and-maclaurin-series)', () => {
  test('renders TR Taylor and Maclaurin Series lab with default exponential Maclaurin golden values and passes axe accessibility', async ({ page }) => {
    await page.goto('/tr/konular/taylor-ve-maclaurin-serileri');

    await expect(page.locator('h1')).toContainText('Taylor ve Maclaurin Serileri');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.8');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Default model: maclaurin-exp at x = 1.00, n = 6 -> P_6 = 2.7181, f(x) = 2.7183, |f - P_6| = 0.0002
    await expect(page.locator('body')).toContainText('2.7181');
    await expect(page.locator('body')).toContainText('2.7183');
    await expect(page.locator('body')).toContainText('0.0002');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('updates interactive parameters via slider and resets to canonical defaults', async ({ page }) => {
    await page.goto('/tr/konular/taylor-ve-maclaurin-serileri');

    const nSlider = page.getByRole('slider', { name: /Taylor Polinomu Mertebesi \(n\)/ });
    await nSlider.fill('9');
    await expect(page.locator('body')).toContainText('n = 9');

    const resetBtn = page.getByRole('button', { name: 'Varsayılanlara Sıfırla' });
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('n = 6');
    await expect(page.locator('body')).toContainText('2.7181');
  });

  test('switches between canonical Taylor/Maclaurin models (Sine, Cosine Order vs Degree, Shifted 1/x at a=2)', async ({ page }) => {
    await page.goto('/tr/konular/taylor-ve-maclaurin-serileri');

    // Switch to Sine Maclaurin Series (n=6 has algebraic degree 5)
    await page.getByRole('button', { name: /Maclaurin Serisi \(a = 0\) \/ Tek Terimler/ }).click();
    await expect(page.locator('body')).toContainText('0.8417');
    await expect(page.locator('body')).toContainText('0.8415');
    await expect(page.locator('body')).toContainText('Polinom Derecesi: 5');

    // Switch to Cosine Maclaurin Series
    await page.getByRole('button', { name: /Mertebe vs Derece \(Örnek 3\)/ }).click();
    await expect(page.locator('body')).toContainText('0.5403');

    // Switch to Shifted Taylor Series f(x) = 1/x at a = 2
    await page.getByRole('button', { name: /x = a = 2 Merkezli Taylor Serisi/ }).click();
    await expect(page.locator('body')).toContainText('a = 2');
    await expect(page.locator('body')).toContainText('0.4000');
  });

  test('displays AI/Function Approximations bridge card with Softmax/RoPE and Hessian Taylor analysis', async ({ page }) => {
    await page.goto('/tr/konular/taylor-ve-maclaurin-serileri');

    await expect(page.locator('body')).toContainText('Yapay Zekâ Hesaplamasında Fonksiyon Yaklaşımları (Function Approximations in AI Computing), RoPE/Softmax Çekirdekleri ve İkinci Mertebe Hessian Taylor Açılımı');
    await expect(page.locator('body')).toContainText('KÖPRÜ');
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({ page }) => {
    await page.goto('/tr/konular/taylor-ve-maclaurin-serileri');

    await expect(page.locator('body')).toContainText('Taylor ve Maclaurin Serileri, Katsayı Formülü c_k = f^(k)(a)/k! ve n. Mertebe Taylor Polinomları');
    await expect(page.locator('body')).toContainText('Tuzak 1');
    await expect(page.locator('body')).toContainText('Tuzak 2');
    await expect(page.locator('body')).toContainText('Tuzak 3');

    const correctOption = page.getByRole('button', {
      name: /B\) c_k = f\^\(k\)\(a\) \/ k!/
    });
    await correctOption.click();
    await expect(page.locator('body')).toContainText('Doğru!');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({ page }) => {
    await page.goto('/tr/konular/taylor-ve-maclaurin-serileri');

    await expect(page.locator('body')).toContainText('Author: Kenan AY');

    for (const lang of ['TypeScript', 'C++17', 'Rust', 'Python 3']) {
      await page.getByRole('tab', { name: lang, exact: true }).click();
      await expect(page.locator('pre').first()).toContainText('Kenan AY');
    }
  });

  test('renders EN route (/en/topics/taylor-and-maclaurin-series) with full parity and passes axe accessibility', async ({ page }) => {
    await page.goto('/en/topics/taylor-and-maclaurin-series');

    await expect(page.locator('h1')).toContainText('Taylor and Maclaurin Series');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.8');
    await expect(page.locator('body')).toContainText('2.7181');
    await expect(page.locator('body')).toContainText('2.7183');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

