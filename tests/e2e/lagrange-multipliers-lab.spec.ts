import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.8 Lagrange Multipliers Lab (PDR-008)', () => {
  test('renders Turkish default route (/tr/konular/lagrange-carpanlari) with Thomas Ex. 1 max (2, 1) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/lagrange-carpanlari');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Lagrange Çarpanları/i
      })
    ).toBeVisible();

    await expect(page.getByText('2,000000').first()).toBeVisible();
    await expect(page.getByText('0,000000').first()).toBeVisible();
    await expect(page.getByText(/TEĞET · ∇f ∥ ∇g/i)).toBeVisible();
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('snaps between constrained extrema and switches all 4 models including AI Ridge L2', async ({
    page
  }) => {
    await page.goto('/tr/konular/lagrange-carpanlari');

    // Snap to constrained min at 135°
    await page.getByRole('button', { name: /Min \(135,0°\)/i }).click();
    await expect(page.getByText('-2,000000').first()).toBeVisible();

    // Switch to Linear Objective on Circle
    await page
      .getByRole('button', { name: /Çember Üzerinde Doğrusal Amaç/i })
      .click();
    await expect(page.getByText('25,000000').first()).toBeVisible();
    await expect(page.getByText('0,500000').first()).toBeVisible();

    // Switch to Quadratic Form on Circle (PCA)
    await page
      .getByRole('button', { name: /Çemberde Kuadratik Form \(PCA\)/i })
      .click();
    await expect(page.getByText('8,000000').first()).toBeVisible();

    // Switch to AI Ridge L2 Weight Budget
    await page
      .getByRole('button', { name: /AI Ridge L2 Ağırlık Bütçesi/i })
      .click();
    await expect(page.getByText('3,166779').first()).toBeVisible();
    await expect(page.getByText('-1,008130').first()).toBeVisible();
  });

  test('applies Turkish comma decimal angle (0,0 -> non-tangent crossing) and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/lagrange-carpanlari');

    await page.getByLabel(/θ açısı \(derece, Türkçe ondalık\)/i).fill('0,0');
    await page.getByRole('button', { name: /Açıyı Uygula/i }).click();

    await expect(page.getByText(/KESİŞİYOR · ∇f ∦ ∇g/i)).toBeVisible();

    await page.getByRole('button', { name: /^Sıfırla$/i }).click();
    await expect(page.getByText(/TEĞET · ∇f ∥ ∇g/i)).toBeVisible();
  });

  test('renders AI Constrained Optimization bridge card', async ({ page }) => {
    await page.goto('/tr/konular/lagrange-carpanlari');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Kısıtlı Optimizasyon: Ridge L2 Düzenlileştirme, SVM KKT ve PCA/i
      })
    ).toBeVisible();
    await expect(page.getByText(/μ = -λ ≥ 0/)).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/lagrange-carpanlari');

    await expect(page.getByText('#15')).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /Sık Yapılan 3 Kavramsal Hata/i })
    ).toBeVisible();

    await page.getByRole('button', { name: 'f = 2 ve λ = 2' }).click();
    await expect(page.getByText(/Doğru! \(2, 1\) noktasında/i)).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/lagrange-carpanlari');

    await expect(page.getByText(/def solve_ridge_lambda/)).toBeVisible();

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.getByText(/function solveRidgeLambda/)).toBeVisible();

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(page.getByText(/double solve_ridge_lambda/)).toBeVisible();

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.getByText(/fn solve_ridge_lambda/)).toBeVisible();
  });

  test('renders English route (/en/topics/lagrange-multipliers) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/lagrange-multipliers');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Lagrange Multipliers/i
      })
    ).toBeVisible();

    await expect(page.getByText('2.000000').first()).toBeVisible();
    await expect(page.getByText(/TANGENT · ∇f ∥ ∇g/i)).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
