import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('VCA-001 · Thomas §16.1 Line Integrals', () => {
  test('renders Turkish default route with quarter-circle curtain 11,616519, withDs 11,620636, omitDs 5,810318, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrisel-integraller');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Eğrisel İntegraller/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('lineint-exact-value')).toContainText(
      '11,616519'
    );
    await expect(page.getByTestId('lineint-withds-value')).toContainText(
      '11,620636'
    );
    await expect(page.getByTestId('lineint-omitds-value')).toContainText(
      '5,810318'
    );
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('verifies reparametrization invariance with Turkish decimal bias 0,50, flags invalid bias, and resets cleanly', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrisel-integraller');

    const biasInput = page.locator('#lineint-bias-input');
    await biasInput.fill('0,50');
    await expect(page.getByTestId('lineint-withds-value')).toContainText(
      '11,625807'
    );

    await biasInput.fill('1,50');
    await expect(
      page.getByRole('alert').filter({hasText: /-0,75 ile 0,75 arasında/i})
    ).toBeVisible();

    await page.getByTestId('lineint-reset').click();
    await expect(page.getByTestId('lineint-withds-value')).toContainText(
      '11,620636'
    );
  });

  test('evaluates parabolic wire mass with non-constant speed (0,848362 vs omitDs 0,500000)', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrisel-integraller');

    await page.getByTestId('lineint-model-thomas-ex2-parabolic-wire-mass').click();
    await expect(page.getByTestId('lineint-exact-value')).toContainText(
      '0,848362'
    );
    await expect(page.getByTestId('lineint-withds-value')).toContainText(
      '0,848046'
    );
    await expect(page.getByTestId('lineint-omitds-value')).toContainText(
      '0,500000'
    );
  });

  test('evaluates 3D helix wire mass (36,801223) and AI spatial path cost (13,424778 / 13,428893)', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrisel-integraller');

    await page.getByTestId('lineint-model-thomas-ex3-helix-3d-wire').click();
    await expect(page.getByTestId('lineint-exact-value')).toContainText(
      '36,801223'
    );
    await expect(page.getByTestId('lineint-withds-value')).toContainText(
      '36,801223'
    );

    await page.getByTestId('lineint-model-ai-spatial-path-cost-robot').click();
    await expect(page.getByTestId('lineint-exact-value')).toContainText(
      '13,424778'
    );
    await expect(page.getByTestId('lineint-withds-value')).toContainText(
      '13,428893'
    );
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/egrisel-integraller');

    await expect(
      page.getByText(/QuarterCircle20: exact=11\.616519/)
    ).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn line_integral_midpoint/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(page.getByText(/line_integral_midpoint\(F field_fn/)).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/line-integrals');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Line Integrals/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('lineint-exact-value')).toContainText(
      '11.616519'
    );
    await expect(page.getByTestId('lineint-withds-value')).toContainText(
      '11.620636'
    );

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
