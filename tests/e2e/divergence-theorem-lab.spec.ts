import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const TR_URL = '/tr/konular/diverjans-teoremi-ve-birlesik-teori';
const EN_URL = '/en/topics/the-divergence-theorem-and-a-unified-theory';

test.describe('16.8 Divergence Theorem Lab (VCA-008)', () => {
  test('renders TR default cubic box Gauss values and passes axe-core', async ({
    page
  }) => {
    await page.goto(TR_URL);
    await expect(page.locator('h1')).toContainText(
      'Diverjans Teoremi ve Birleşik Teori'
    );
    await expect(page.getByTestId('divthm-exact-value')).toContainText(
      '3,000000'
    );
    await expect(page.getByTestId('divthm-surface-value')).toContainText(
      '3,000000'
    );
    await expect(page.getByTestId('divthm-volume-value')).toContainText(
      '3,000000'
    );
    await expect(page.getByTestId('divthm-gap-value')).toContainText(
      '0,000000'
    );
    await expect(page.getByTestId('divthm-voxels-count')).toHaveText('1000');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('toggles Sink (-div F) mode flipping both surface flux and volume divergence together', async ({
    page
  }) => {
    await page.goto(TR_URL);

    await page.getByTestId('divthm-sign-sink').click();
    await expect(page.getByTestId('divthm-exact-value')).toContainText(
      '-3,000000'
    );
    await expect(page.getByTestId('divthm-surface-value')).toContainText(
      '-3,000000'
    );
    await expect(page.getByTestId('divthm-volume-value')).toContainText(
      '-3,000000'
    );

    await page.getByTestId('divthm-sign-source').click();
    await expect(page.getByTestId('divthm-exact-value')).toContainText(
      '3,000000'
    );
  });

  test('supports Turkish decimal scale input, invalid alert, and reset', async ({
    page
  }) => {
    await page.goto(TR_URL);
    const scaleInput = page.locator('#divthm-scale-input');

    await scaleInput.fill('2,00');
    await expect(page.getByTestId('divthm-exact-value')).toContainText(
      '48,000000'
    );

    await scaleInput.fill('9,99');
    await expect(
      page.getByRole('alert').filter({ hasText: '0,50 ile 2,50' })
    ).toBeVisible();

    await page.getByTestId('divthm-reset').click();
    await expect(page.getByTestId('divthm-exact-value')).toContainText(
      '3,000000'
    );
  });

  test('switches cleanly to Sphere, Closed Cylinder, and AI Conservation Control Volume models', async ({
    page
  }) => {
    await page.goto(TR_URL);

    await page.getByTestId('divthm-model-thomas-ex2-sphere-cubic').click();
    await expect(page.getByTestId('divthm-exact-value')).toContainText(
      '7,539822'
    );

    await page.getByTestId('divthm-model-thomas-ex3-cylinder-flux').click();
    await expect(page.getByTestId('divthm-exact-value')).toContainText(
      '37,699112'
    );
    await expect(page.getByTestId('divthm-gap-value')).toContainText(
      '0,000000'
    );

    await page.getByTestId('divthm-model-ai-conservation-gauss-law').click();
    await expect(page.getByTestId('divthm-exact-value')).toContainText(
      '16,000000'
    );
    await expect(page.getByTestId('divthm-gap-value')).toContainText(
      '0,000000'
    );
  });

  test('switches between Python, TypeScript, C++, and Rust code tabs', async ({
    page
  }) => {
    await page.goto(TR_URL);
    await expect(page.locator('pre').first()).toContainText('def solve_box');

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.locator('pre').first()).toContainText(
      'evaluateDivergenceTheorem'
    );

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(page.locator('pre').first()).toContainText('solve_sphere');

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre').first()).toContainText('fn solve_box');
  });

  test('renders EN parity route and passes axe-core', async ({ page }) => {
    await page.goto(EN_URL);
    await expect(page.locator('h1')).toContainText(
      'The Divergence Theorem and a Unified Theory'
    );
    await expect(page.getByTestId('divthm-exact-value')).toContainText(
      '3.000000'
    );

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });
});
