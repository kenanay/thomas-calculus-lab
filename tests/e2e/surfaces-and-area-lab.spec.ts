import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const TR_URL = '/tr/konular/parametrik-yuzeyler-ve-yuzey-alani';
const EN_URL = '/en/topics/surfaces-and-area';

test.describe('16.5 Surfaces and Area Lab (VCA-005)', () => {
  test('renders TR default cone surface with exact/mesh values and passes axe-core', async ({
    page
  }) => {
    await page.goto(TR_URL);
    await expect(page.locator('h1')).toContainText(
      'Parametrik Yüzeyler ve Yüzey Alanı'
    );
    await expect(page.getByTestId('surfarea-exact-value')).toContainText(
      '4,442883'
    );
    await expect(page.getByTestId('surfarea-param-value')).toContainText(
      '4,442883'
    );
    await expect(page.getByTestId('surfarea-mesh-value')).toContainText(
      '4,318121'
    );
    await expect(page.getByTestId('surfarea-tri-count')).toHaveText('288');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('supports Turkish decimal scale input, invalid alert, and reset', async ({
    page
  }) => {
    await page.goto(TR_URL);
    const scaleInput = page.locator('#surfarea-scale-input');

    await scaleInput.fill('2,00');
    await expect(page.getByTestId('surfarea-exact-value')).toContainText(
      '17,771532'
    );

    await scaleInput.fill('9,99');
    await expect(
      page.getByRole('alert').filter({ hasText: '0,50 ile 2,50' })
    ).toBeVisible();

    await page.getByTestId('surfarea-reset').click();
    await expect(page.getByTestId('surfarea-exact-value')).toContainText(
      '4,442883'
    );
  });

  test('switches cleanly to Hemisphere and Paraboloid Thomas models', async ({
    page
  }) => {
    await page.goto(TR_URL);

    await page.getByTestId('surfarea-model-thomas-ex2-hemisphere-sphere').click();
    await expect(page.getByTestId('surfarea-exact-value')).toContainText(
      '6,283185'
    );

    await page.getByTestId('surfarea-model-thomas-ex3-paraboloid-cap').click();
    await expect(page.getByTestId('surfarea-exact-value')).toContainText(
      '5,330414'
    );
    await expect(page.getByTestId('surfarea-param-value')).toContainText(
      '5,324910'
    );
  });

  test('switches to AI 3D Torus Mesh model and verifies mesh area & 288 triangles', async ({
    page
  }) => {
    await page.goto(TR_URL);

    await page.getByTestId('surfarea-model-ai-torus-mesh-geometry').click();
    await expect(page.getByTestId('surfarea-exact-value')).toContainText(
      '59,217626'
    );
    await expect(page.getByTestId('surfarea-param-value')).toContainText(
      '59,217626'
    );
    await expect(page.getByTestId('surfarea-mesh-value')).toContainText(
      '56,895242'
    );
    await expect(page.getByTestId('surfarea-tri-count')).toHaveText('288');
  });

  test('switches between Python, TypeScript, C++, and Rust code tabs', async ({
    page
  }) => {
    await page.goto(TR_URL);
    await expect(page.locator('pre').first()).toContainText('def eval_surface');

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.locator('pre').first()).toContainText(
      'evaluateSurfacesAndArea'
    );

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(page.locator('pre').first()).toContainText('tri_area');

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre').first()).toContainText('fn solve');
  });

  test('renders EN parity route and passes axe-core', async ({ page }) => {
    await page.goto(EN_URL);
    await expect(page.locator('h1')).toContainText('Surfaces and Area');
    await expect(page.getByTestId('surfarea-exact-value')).toContainText(
      '4.442883'
    );

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });
});
