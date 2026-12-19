import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.9 Taylor Formula for Two Variables Lab (PDR-009)', () => {
  test('renders Turkish default route (/tr/konular/iki-degiskenli-taylor-formulu) with golden e^x cos(y) T1/T2 values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/iki-degiskenli-taylor-formulu');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /İki Değişkenli Taylor Formülü/i
      })
    ).toBeVisible();

    await expect(page.getByText('1,400000').first()).toBeVisible();
    await expect(page.getByText('1,460000').first()).toBeVisible();
    await expect(page.getByText('1,462088').first()).toBeVisible();
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('halves step to shrink T2 error cubically (~8x), toggles T1/T2 layers, and switches all 4 models', async ({
    page
  }) => {
    await page.goto('/tr/konular/iki-degiskenli-taylor-formulu');

    // Toggle T1 off & back on
    const t1Toggle = page.getByRole('button', { name: /T₁ Teğet Düzlem/i });
    await t1Toggle.click();
    await expect(t1Toggle).toHaveAttribute('aria-pressed', 'false');
    await t1Toggle.click();
    await expect(t1Toggle).toHaveAttribute('aria-pressed', 'true');

    // Halve step (0.4, 0.2) -> (0.2, 0.1): T1 = 1.200000, T2 = 1.215000
    await page.getByRole('button', { name: /Adımı Yarıla/i }).click();
    await expect(page.getByText('1,215000').first()).toBeVisible();

    // Switch to 2D Geometric Series
    await page
      .getByRole('button', { name: /2B Geometrik Seri/i })
      .click();
    await expect(page.getByText('1,300000').first()).toBeVisible();
    await expect(page.getByText('1,390000').first()).toBeVisible();

    // Switch to Trig Wave
    await page
      .getByRole('button', { name: /Trigonometrik Dalga/i })
      .click();
    await expect(page.getByText('0,975000').first()).toBeVisible();

    // Switch to AI Softplus + L2 Newton Bowl
    await page
      .getByRole('button', { name: /AI Softplus \+ L2 Newton Çanağı/i })
      .click();
    await expect(page.getByText('0,894691').first()).toBeVisible();
    await expect(page.getByText('0,899355').first()).toBeVisible();
  });

  test('applies Turkish comma decimal step inputs (h=0,20, k=0,00 -> T2=1,220000) and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/iki-degiskenli-taylor-formulu');

    await page.getByLabel(/h \(Türkçe ondalık\)/i).fill('0,20');
    await page.getByLabel(/k \(Türkçe ondalık\)/i).fill('0,00');
    await page.getByRole('button', { name: /Adımı Uygula/i }).click();

    await expect(page.getByText('1,220000').first()).toBeVisible();

    await page.getByRole('button', { name: /^Sıfırla$/i }).click();
    await expect(page.getByText('1,460000').first()).toBeVisible();
  });

  test('renders AI Second-Order Optimization & Hessian bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/iki-degiskenli-taylor-formulu');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /İkinci Mertebe Optimizasyon ve Hessian Köprüsü/i
      })
    ).toBeVisible();
    await expect(page.getByText(/Δw_Newton = -H\(w\)⁻¹ ∇L\(w\)/)).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/iki-degiskenli-taylor-formulu');

    await expect(page.getByText('#15')).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /Sık Yapılan 3 Kavramsal Hata/i })
    ).toBeVisible();

    await page
      .getByRole('button', { name: /8 kat \(kübik, \(1\/2\)³ = 1\/8\)/i })
      .click();
    await expect(
      page.getByText(/Doğru! T₂ ikinci mertebeye kadar eşleştiği için/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/iki-degiskenli-taylor-formulu');

    await expect(page.getByText(/def eval_exp_cos/)).toBeVisible();

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.getByText(/function evalExpCos/)).toBeVisible();

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(page.getByText(/double sigmoid\(double u\)/)).toBeVisible();

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.getByText(/fn sigmoid\(u: f64\)/)).toBeVisible();
  });

  test('renders English route (/en/topics/taylors-formula-for-two-variables) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/taylors-formula-for-two-variables');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Taylor’s Formula for Two Variables/i
      })
    ).toBeVisible();

    await expect(page.getByText('1.400000').first()).toBeVisible();
    await expect(page.getByText('1.460000').first()).toBeVisible();
    await expect(page.getByText('1.462088').first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
