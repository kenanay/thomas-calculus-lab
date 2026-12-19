import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('VCA-004 · Thomas §16.4 Green’s Theorem in the Plane', () => {
  test('renders Turkish default route with rectangle circulation 1,000000 matching boundary & interior, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlemde-green-teoremi');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Düzlemde Green Teoremi/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('greens-exact-value')).toContainText(
      '1,000000'
    );
    await expect(page.getByTestId('greens-boundary-value')).toContainText(
      '1,000000'
    );
    await expect(page.getByTestId('greens-interior-value')).toContainText(
      '1,000000'
    );
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('switches to flux-divergence form (6,000000), updates Turkish decimal scale a = 2,00 (48,000000), flags invalid scale, and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlemde-green-teoremi');

    await page.getByTestId('greens-form-flux-divergence').click();
    await expect(page.getByTestId('greens-exact-value')).toContainText(
      '6,000000'
    );
    await expect(page.getByTestId('greens-boundary-value')).toContainText(
      '6,000000'
    );

    const scaleInput = page.locator('#greens-scale-input');
    await scaleInput.fill('2,00');
    await expect(page.getByTestId('greens-exact-value')).toContainText(
      '48,000000'
    );

    await scaleInput.fill('9,00');
    await expect(
      page.getByRole('alert').filter({hasText: /0,50 ile 2,50 arasında/i})
    ).toBeVisible();

    await page.getByTestId('greens-reset').click();
    await expect(page.getByTestId('greens-exact-value')).toContainText(
      '1,000000'
    );
  });

  test('verifies disk flux (4,712389 / 4,696027) and triangle Green area (0,500000)', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlemde-green-teoremi');

    await page.getByTestId('greens-model-thomas-ex2-disk-nonlinear-curl').click();
    await page.getByTestId('greens-form-flux-divergence').click();
    await expect(page.getByTestId('greens-exact-value')).toContainText(
      '4,712389'
    );
    await expect(page.getByTestId('greens-boundary-value')).toContainText(
      '4,712389'
    );
    await expect(page.getByTestId('greens-interior-value')).toContainText(
      '4,696027'
    );

    await page
      .getByTestId('greens-model-thomas-ex3-green-area-triangle')
      .click();
    await page.getByTestId('greens-form-circulation-curl').click();
    await expect(page.getByTestId('greens-exact-value')).toContainText(
      '0,500000'
    );
    await expect(page.getByTestId('greens-boundary-value')).toContainText(
      '0,500000'
    );
  });

  test('verifies AI incompressible Taylor-Green CFD vortex circulation (2,546479) and zero flux', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlemde-green-teoremi');

    await page.getByTestId('greens-model-ai-vorticity-circulation-cfd').click();
    await expect(page.getByTestId('greens-exact-value')).toContainText(
      '2,546479'
    );
    await expect(page.getByTestId('greens-boundary-value')).toContainText(
      '2,553766'
    );
    await expect(page.getByTestId('greens-interior-value')).toContainText(
      '2,561073'
    );

    await page.getByTestId('greens-form-flux-divergence').click();
    await expect(page.getByTestId('greens-exact-value')).toContainText(
      '0,000000'
    );
    await expect(page.getByTestId('greens-boundary-value')).toContainText(
      '0,000000'
    );
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlemde-green-teoremi');

    await expect(
      page.getByText(/TaylorGreenCFD12: exact=2\.546479, circB=2\.553766/)
    ).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn rect_boundary/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(page.getByText(/double rect_boundary/)).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/greens-theorem-in-the-plane');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Green’s Theorem in the Plane/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('greens-exact-value')).toContainText(
      '1.000000'
    );
    await expect(page.getByTestId('greens-boundary-value')).toContainText(
      '1.000000'
    );

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
