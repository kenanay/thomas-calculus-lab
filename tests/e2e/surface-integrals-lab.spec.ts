import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const TR_URL = '/tr/konular/yuzey-integralleri';
const EN_URL = '/en/topics/surface-integrals';

test.describe('16.6 Surface Integrals Lab (VCA-006)', () => {
  test('renders TR default cone scalar/flux values and passes axe-core', async ({
    page
  }) => {
    await page.goto(TR_URL);
    await expect(page.locator('h1')).toContainText('Yüzey İntegralleri');
    await expect(page.getByTestId('surfint-exact-scalar')).toContainText(
      '2,961922'
    );
    await expect(page.getByTestId('surfint-num-scalar')).toContainText(
      '2,956780'
    );
    await expect(page.getByTestId('surfint-exact-flux')).toContainText(
      '2,094395'
    );
    await expect(page.getByTestId('surfint-num-flux')).toContainText(
      '2,090759'
    );
    await expect(page.getByTestId('surfint-cell-count')).toHaveText('144');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('toggles inward orientation (-n), flipping flux sign while keeping scalar invariant', async ({
    page
  }) => {
    await page.goto(TR_URL);

    await page.getByTestId('surfint-orient-inward').click();
    await expect(page.getByTestId('surfint-exact-scalar')).toContainText(
      '2,961922'
    );
    await expect(page.getByTestId('surfint-exact-flux')).toContainText(
      '-2,094395'
    );

    await page.getByTestId('surfint-orient-outward').click();
    await expect(page.getByTestId('surfint-exact-flux')).toContainText(
      '2,094395'
    );
  });

  test('supports Turkish decimal scale input, invalid alert, and reset', async ({
    page
  }) => {
    await page.goto(TR_URL);
    const scaleInput = page.locator('#surfint-scale-input');

    await scaleInput.fill('2,00');
    await expect(page.getByTestId('surfint-exact-flux')).toContainText(
      '16,755161'
    );

    await scaleInput.fill('9,99');
    await expect(
      page.getByRole('alert').filter({ hasText: '0,50 ile 2,50' })
    ).toBeVisible();

    await page.getByTestId('surfint-reset').click();
    await expect(page.getByTestId('surfint-exact-flux')).toContainText(
      '2,094395'
    );
  });

  test('switches cleanly to Paraboloid, Hemisphere, and AI CFD Cylinder models', async ({
    page
  }) => {
    await page.goto(TR_URL);

    await page.getByTestId('surfint-model-thomas-ex2-paraboloid-flux').click();
    await expect(page.getByTestId('surfint-exact-scalar')).toContainText(
      '5,330414'
    );
    await expect(page.getByTestId('surfint-exact-flux')).toContainText(
      '4,712389'
    );

    await page.getByTestId('surfint-model-thomas-ex3-hemisphere-radial').click();
    await expect(page.getByTestId('surfint-exact-scalar')).toContainText(
      '3,141593'
    );
    await expect(page.getByTestId('surfint-exact-flux')).toContainText(
      '6,283185'
    );

    await page.getByTestId('surfint-model-ai-cfd-cylinder-flux').click();
    await expect(page.getByTestId('surfint-exact-scalar')).toContainText(
      '25,132741'
    );
    await expect(page.getByTestId('surfint-exact-flux')).toContainText(
      '25,132741'
    );
    await expect(page.getByTestId('surfint-num-flux')).toContainText(
      '25,132741'
    );
  });

  test('switches between Python, TypeScript, C++, and Rust code tabs', async ({
    page
  }) => {
    await page.goto(TR_URL);
    await expect(page.locator('pre').first()).toContainText('def eval_point');

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.locator('pre').first()).toContainText(
      'evaluateSurfaceIntegrals'
    );

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(page.locator('pre').first()).toContainText('struct Dens');

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre').first()).toContainText('fn solve');
  });

  test('renders EN parity route and passes axe-core', async ({ page }) => {
    await page.goto(EN_URL);
    await expect(page.locator('h1')).toContainText('Surface Integrals');
    await expect(page.getByTestId('surfint-exact-scalar')).toContainText(
      '2.961922'
    );
    await expect(page.getByTestId('surfint-exact-flux')).toContainText(
      '2.094395'
    );

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });
});
