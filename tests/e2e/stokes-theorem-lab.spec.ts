import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const TR_URL = '/tr/konular/stokes-teoremi';
const EN_URL = '/en/topics/stokes-theorem';

test.describe('16.7 Stokes Theorem Lab (VCA-007)', () => {
  test('renders TR default hemisphere Stokes values and passes axe-core', async ({
    page
  }) => {
    await page.goto(TR_URL);
    await expect(page.locator('h1')).toContainText('Stokes Teoremi');
    await expect(page.getByTestId('stokes-exact-value')).toContainText(
      '6,283185'
    );
    await expect(page.getByTestId('stokes-boundary-value')).toContainText(
      '6,283185'
    );
    await expect(page.getByTestId('stokes-surface-value')).toContainText(
      '6,301165'
    );
    await expect(page.getByTestId('stokes-segments-count')).toHaveText('48');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('reverses right-hand orientation (cw-down) flipping both LHS and RHS signs together', async ({
    page
  }) => {
    await page.goto(TR_URL);

    await page.getByTestId('stokes-orient-cw-down').click();
    await expect(page.getByTestId('stokes-exact-value')).toContainText(
      '-6,283185'
    );
    await expect(page.getByTestId('stokes-boundary-value')).toContainText(
      '-6,283185'
    );
    await expect(page.getByTestId('stokes-surface-value')).toContainText(
      '-6,301165'
    );

    await page.getByTestId('stokes-orient-ccw-up').click();
    await expect(page.getByTestId('stokes-exact-value')).toContainText(
      '6,283185'
    );
  });

  test('supports Turkish decimal scale input, invalid alert, and reset', async ({
    page
  }) => {
    await page.goto(TR_URL);
    const scaleInput = page.locator('#stokes-scale-input');

    await scaleInput.fill('2,00');
    await expect(page.getByTestId('stokes-exact-value')).toContainText(
      '25,132741'
    );

    await scaleInput.fill('9,99');
    await expect(
      page.getByRole('alert').filter({ hasText: '0,50 ile 2,50' })
    ).toBeVisible();

    await page.getByTestId('stokes-reset').click();
    await expect(page.getByTestId('stokes-exact-value')).toContainText(
      '6,283185'
    );
  });

  test('switches cleanly to Paraboloid, Tilted Plane, and AI 3D Vortex Coil models', async ({
    page
  }) => {
    await page.goto(TR_URL);

    await page.getByTestId('stokes-model-thomas-ex2-paraboloid-cap').click();
    await expect(page.getByTestId('stokes-exact-value')).toContainText(
      '4,712389'
    );
    await expect(page.getByTestId('stokes-boundary-value')).toContainText(
      '4,712389'
    );

    await page.getByTestId('stokes-model-thomas-ex3-tilted-plane-disk').click();
    await expect(page.getByTestId('stokes-exact-value')).toContainText(
      '15,707963'
    );
    await expect(page.getByTestId('stokes-gap-value')).toContainText(
      '0,000000'
    );

    await page.getByTestId('stokes-model-ai-3d-vortex-coil').click();
    await expect(page.getByTestId('stokes-exact-value')).toContainText(
      '9,424778'
    );
    await expect(page.getByTestId('stokes-boundary-value')).toContainText(
      '9,424778'
    );
  });

  test('switches between Python, TypeScript, C++, and Rust code tabs', async ({
    page
  }) => {
    await page.goto(TR_URL);
    await expect(page.locator('pre').first()).toContainText('def solve');

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.locator('pre').first()).toContainText(
      'evaluateStokesTheorem'
    );

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(page.locator('pre').first()).toContainText('std::fabs');

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre').first()).toContainText('fn solve');
  });

  test('renders EN parity route and passes axe-core', async ({ page }) => {
    await page.goto(EN_URL);
    await expect(page.locator('h1')).toContainText('Stokes’ Theorem');
    await expect(page.getByTestId('stokes-exact-value')).toContainText(
      '6.283185'
    );
    await expect(page.getByTestId('stokes-boundary-value')).toContainText(
      '6.283185'
    );

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });
});
