import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MLI-003 · Thomas §15.3 Area by Double Integration', () => {
  test('renders Turkish default route with parabolic lens area, uniform density, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/tr/konular/cift-integralle-alan');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Çift İntegralle Alan Hesabı/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('area-exact-value')).toContainText('2,666667');
    await expect(page.getByTestId('area-tiled-value')).toContainText('2,777778');
    await expect(page.getByTestId('area-density-value')).toContainText('0,375000');
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('switches tile fill modes (inner tiles vs outer cover) and brackets exact area live', async ({
    page
  }) => {
    await page.goto('/tr/konular/cift-integralle-alan');

    await page.getByTestId('area-fill-inner-tiles').click();
    await expect(page.getByTestId('area-tiled-value')).toContainText('2,000000');

    await page.getByTestId('area-fill-outer-cover').click();
    await expect(page.getByTestId('area-tiled-value')).toContainText('3,222222');
  });

  test('demonstrates split-region banner on Thomas Example 2 when switching to dy-dx and rescues to dx-dy', async ({
    page
  }) => {
    await page.goto('/tr/konular/cift-integralle-alan');

    await page.getByTestId('area-model-thomas-ex2-horizontal-strip').click();
    await expect(page.getByTestId('area-exact-value')).toContainText('4,500000');
    await expect(page.getByTestId('area-tiled-value')).toContainText('4,593750');
    await expect(page.getByTestId('area-split-banner')).toBeHidden();

    await page.getByTestId('area-order-dy-dx').click();
    await expect(page.getByTestId('area-split-banner')).toBeVisible();

    await page.getByTestId('area-split-banner').getByRole('button').click();
    await expect(page.getByTestId('area-split-banner')).toBeHidden();
  });

  test('evaluates AI quarter-ellipse area normalization density accurately', async ({
    page
  }) => {
    await page.goto('/tr/konular/cift-integralle-alan');

    await page.getByTestId('area-model-ai-area-normalization-ellipse').click();
    await expect(page.getByTestId('area-exact-value')).toContainText('1,570796');
    await expect(page.getByTestId('area-tiled-value')).toContainText('1,585938');
    await expect(page.getByTestId('area-density-value')).toContainText('0,636620');
  });

  test('accepts localized Turkish decimal strip input and flags out-of-range values', async ({
    page
  }) => {
    await page.goto('/tr/konular/cift-integralle-alan');

    const stripInput = page.locator('#area-strip-input');
    await stripInput.fill('0,50');
    // At x = 0.5 for parabolic lens: L(0.5) = 2 - 2(0.25) = 1.5000
    await expect(page.getByTestId('area-strip-value')).toContainText('1,5000');

    await stripInput.fill('5,00');
    await expect(
      page.getByRole('alert').filter({hasText: /aralığı dışında/i})
    ).toBeVisible();
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/cift-integralle-alan');

    await expect(page.getByText(/ParabolaLens: exact=2\.666667/)).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn tile_area_bounds/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(page.getByText(/struct AreaBounds/)).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/area-by-double-integration');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Area by Double Integration/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('area-exact-value')).toContainText('2.666667');
    await expect(page.getByTestId('area-tiled-value')).toContainText('2.777778');

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
