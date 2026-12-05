import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('SEQ-007: Power Series Lab (/tr/konular/kuvvet-serileri & /en/topics/power-series)', () => {
  test('renders TR Power Series lab with default geometric power series golden values and passes axe accessibility', async ({ page }) => {
    await page.goto('/tr/konular/kuvvet-serileri');

    await expect(page.locator('h1')).toContainText('Kuvvet Serileri');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.7');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Default model: geom-power-series at x = 0.50, N = 8 -> P_8 = 1.9961, f(x) = 2.0000, P'_8 = 3.9219, I_8 = 0.6930
    await expect(page.locator('body')).toContainText('1.9961');
    await expect(page.locator('body')).toContainText('2.0000');
    await expect(page.locator('body')).toContainText('3.9219');
    await expect(page.locator('body')).toContainText('0.6930');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('updates interactive parameters via slider and resets to canonical defaults', async ({ page }) => {
    await page.goto('/tr/konular/kuvvet-serileri');

    const nSlider = page.getByRole('slider', { name: /Polinom Derecesi \/ Terim Üst İndisi \(N\)/ });
    await nSlider.fill('12');
    await expect(page.locator('body')).toContainText('N = 12');

    const resetBtn = page.getByRole('button', { name: 'Varsayılanlara Sıfırla' });
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('N = 8');
    await expect(page.locator('body')).toContainText('1.9961');
  });

  test('switches between canonical Power Series models (Logarithmic Endpoint Asymmetry, Bessel R=infinity, Factorial R=0)', async ({ page }) => {
    await page.goto('/tr/konular/kuvvet-serileri');

    // Switch to Logarithmic Power Series I = (-1, 1]
    await page.getByRole('button', { name: /Uç Nokta Asimetrisi: Sol Açık \(-1\), Sağ Kapalı \(\+1\]/ }).click();
    await expect(page.locator('body')).toContainText('I = (-1, 1]');
    await expect(page.locator('body')).toContainText('0.4053');
    await expect(page.locator('body')).toContainText('0.4055');

    // Switch to Bessel J_0(x) Infinite Radius R = ∞
    await page.getByRole('button', { name: /Sonsuz Yakınsama Yarıçapı R = ∞/ }).click();
    await expect(page.locator('body')).toContainText('I = (-∞, ∞)');

    // Switch to Factorial Zero Radius R = 0
    await page.getByRole('button', { name: /Sıfır Yakınsama Yarıçapı R = 0/ }).click();
    await expect(page.locator('body')).toContainText('I = {0}');
    await expect(page.locator('body')).toContainText('Durum: Iraksak (Divergent)');
  });

  test('displays AI/Local Function Representations bridge card with Theorem 18, 21 & 22 analysis', async ({ page }) => {
    await page.goto('/tr/konular/kuvvet-serileri');

    await expect(page.locator('body')).toContainText('Yerel Fonksiyon Temsilleri (Local Function Representations), Polinom Aktivasyon Çekirdekleri ve Yakınsama Yarıçapı Dışında OOD Çöküşü');
    await expect(page.locator('body')).toContainText('KÖPRÜ');
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({ page }) => {
    await page.goto('/tr/konular/kuvvet-serileri');

    await expect(page.locator('body')).toContainText('Kuvvet Serileri, Yakınsama Yarıçapı (Teorem 18) ve Terim Terim Kalkülüs (Teorem 20, 21 & 22)');
    await expect(page.locator('body')).toContainText('Tuzak 1');
    await expect(page.locator('body')).toContainText('Tuzak 2');
    await expect(page.locator('body')).toContainText('Tuzak 3');

    const correctOption = page.getByRole('button', {
      name: /D\) Birbirinden kopuk iki ayrı aralık: \(-3, -1\) ∪ \(1, 3\)/
    });
    await correctOption.click();
    await expect(page.locator('body')).toContainText('Doğru!');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({ page }) => {
    await page.goto('/tr/konular/kuvvet-serileri');

    await expect(page.locator('body')).toContainText('Author: Kenan AY');

    for (const lang of ['TypeScript', 'C++17', 'Rust', 'Python 3']) {
      await page.getByRole('tab', { name: lang, exact: true }).click();
      await expect(page.locator('pre').first()).toContainText('Kenan AY');
    }
  });

  test('renders EN route (/en/topics/power-series) with full parity and passes axe accessibility', async ({ page }) => {
    await page.goto('/en/topics/power-series');

    await expect(page.locator('h1')).toContainText('Power Series');
    await expect(page.locator('body')).toContainText('Thomas 13e §10.7');
    await expect(page.locator('body')).toContainText('1.9961');
    await expect(page.locator('body')).toContainText('3.9219');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
