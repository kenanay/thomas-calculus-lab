import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.6 Tangent Planes and Differentials Lab (PDR-006)', () => {
  test('renders Turkish default route (/tr/konular/teget-duzlemler-ve-diferansiyeller) with golden paraboloid values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/teget-duzlemler-ve-diferansiyeller');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Teğet Düzlemler ve Diferansiyeller/i
      })
    ).toBeVisible();

    await expect(page.getByText('5,800000').first()).toBeVisible();
    await expect(page.getByText('5,850000').first()).toBeVisible();
    await expect(page.getByText('0,050000').first()).toBeVisible();
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('halves step to shrink quadratic error by 4x and switches all 4 models', async ({
    page
  }) => {
    await page.goto('/tr/konular/teget-duzlemler-ve-diferansiyeller');

    // Halving (0.2, 0.1) -> (0.1, 0.05) cuts error from 0.050000 to 0.012500
    await page.getByRole('button', { name: /Adımı Yarıla/i }).click();
    await expect(page.getByText('0,012500').first()).toBeVisible();

    // Switch to Thomas Example 3 Quadratic
    await page
      .getByRole('button', { name: /Thomas Örnek 3 · Kuadratik/i })
      .click();
    await expect(page.getByText('8,600000').first()).toBeVisible();
    await expect(page.getByText('8,650000').first()).toBeVisible();

    // Switch to Saddle Tangent Plane
    await page
      .getByRole('button', { name: /Eyer Yüzeyi Teğet Düzlemi/i })
      .click();
    await expect(page.getByText('1,950000').first()).toBeVisible();
    await expect(page.getByText('2,030000').first()).toBeVisible();

    // Switch to AI Softplus Loss Surrogate
    await page
      .getByRole('button', { name: /AI Softplus Kayıp Vekili/i })
      .click();
    await expect(page.getByText('1,955685').first()).toBeVisible();
    await expect(page.getByText('1,990417').first()).toBeVisible();
  });

  test('applies Turkish comma decimal inputs (dx=0,40, dy=0,00 -> E=0,160000) and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/teget-duzlemler-ve-diferansiyeller');

    const dxInput = page.getByLabel(/dx \(Türkçe ondalık\)/i);
    const dyInput = page.getByLabel(/dy \(Türkçe ondalık\)/i);
    await dxInput.fill('0,40');
    await dyInput.fill('0,00');
    await page.getByRole('button', { name: /Adımı Uygula/i }).click();

    await expect(page.getByText('0,160000').first()).toBeVisible();

    await page.getByRole('button', { name: /^Sıfırla$/i }).click();
    await expect(page.getByText('0,050000').first()).toBeVisible();
  });

  test('renders AI Local Linear Models & Jacobians bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/teget-duzlemler-ve-diferansiyeller');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Yerel Doğrusal Modeller \(Local Linear Models\), Jakobiyenler/i
      })
    ).toBeVisible();
    await expect(page.getByText(/F\(x₀ \+ Δx\) ≈ F\(x₀\) \+ J_F\(x₀\) Δx/)).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/teget-duzlemler-ve-diferansiyeller');

    await expect(page.getByText('#15')).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /Sık Yapılan 3 Kavramsal Hata/i })
    ).toBeVisible();

    await page.getByRole('button', { name: '⟨-2, -4, 1⟩' }).click();
    await expect(page.getByText(/Doğru! f_x\(1, 2\) = 2/i)).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/teget-duzlemler-ve-diferansiyeller');

    await expect(page.getByText(/def softplus_loss/)).toBeVisible();

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.getByText(/const softplusLoss: SurfaceFn/)).toBeVisible();

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(page.getByText(/std::tuple<double, double, double>/)).toBeVisible();

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.getByText(/fn softplus_loss/)).toBeVisible();
  });

  test('renders English route (/en/topics/tangent-planes-and-differentials) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/tangent-planes-and-differentials');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Tangent Planes and Differentials/i
      })
    ).toBeVisible();

    await expect(page.getByText('5.800000').first()).toBeVisible();
    await expect(page.getByText('5.850000').first()).toBeVisible();
    await expect(page.getByText('0.050000').first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
