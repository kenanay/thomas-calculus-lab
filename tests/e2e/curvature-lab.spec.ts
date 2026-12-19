import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 13.4 Curvature and Normal Vectors Lab (VVF-004)', () => {
  test('renders Turkish default route (/tr/konular/egrilik-ve-normal-vektorler) with golden 3-4-5 Helix values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrilik-ve-normal-vektorler');

    await expect(
      page.getByRole('heading', {
        name: /Eğrinin Eğriliği ve Normal Vektörleri/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-curvature')).toContainText(
      '0,120000'
    );
    await expect(page.getByTestId('metric-radius')).toContainText('8,3333');
    await expect(page.getByTestId('metric-speed')).toContainText('5,0000');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Thomas 13.4 models via select control', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrilik-ve-normal-vektorler');

    const select = page.getByLabel(/Uzay Eğrisi Modeli/i);

    await select.selectOption('circle');
    await expect(page.getByTestId('metric-curvature')).toContainText(
      '0,200000'
    );
    await expect(page.getByTestId('metric-radius')).toContainText('5,0000');

    await select.selectOption('twisted-cubic');
    await expect(page.getByTestId('metric-curvature')).toContainText(
      '0,222222'
    );
    await expect(page.getByTestId('metric-radius')).toContainText('4,5000');
    await expect(page.getByTestId('metric-speed')).toContainText('3,0000');

    await select.selectOption('conical-spiral');
    await expect(page.getByTestId('metric-curvature')).not.toContainText('NaN');
  });

  test('updates parameter t via Turkish decimal input and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrilik-ve-normal-vektorler');

    await page.getByLabel(/Uzay Eğrisi Modeli/i).selectOption('twisted-cubic');

    const input = page.locator('#curvature-t-input');
    await input.fill('0,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-curvature')).toContainText(
      '2,000000'
    );
    await expect(page.getByTestId('metric-radius')).toContainText('0,5000');

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-curvature')).toContainText(
      '0,222222'
    );
  });

  test('renders AI Smooth Path Planning & Curvature Penalty bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrilik-ve-normal-vektorler');

    await expect(
      page.getByRole('heading', {
        name: /Yapay Zekâ ve Robotik Uygulamaları/i
      })
    ).toBeVisible();

    await expect(page.getByText(/Smooth Path Planning/i)).toBeVisible();
    await expect(page.getByText(/Curvature Penalty/i)).toBeVisible();
    await expect(page.getByText(/Minimum Turning Radius/i)).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and 4-option concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrilik-ve-normal-vektorler');

    await expect(page.getByText(/T ⊥ N Her Zaman/i)).toBeVisible();

    await page.getByLabel(/κ = 3\/25 \(sabit\)/i).check();
    await page.getByLabel(/κ = 1\/R/i).check();
    await page.getByLabel(/90°/i).check();

    await expect(page.getByText('Doğru!')).toHaveCount(3);
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrilik-ve-normal-vektorler');

    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def compute_curvature_helix345')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function computeCurvatureHelix345')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('CurvatureResult compute_curvature_helix345')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn compute_curvature_helix345')).toBeVisible();
  });

  test('renders English route (/en/topics/curvature-and-normal-vectors) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/curvature-and-normal-vectors');

    await expect(
      page.getByRole('heading', {
        name: /Curvature and Normal Vectors of a Curve/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-curvature')).toContainText(
      '0.120000'
    );
    await expect(page.getByTestId('metric-radius')).toContainText('8.3333');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
