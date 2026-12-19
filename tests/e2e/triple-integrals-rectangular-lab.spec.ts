import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MLI-005 · Thomas §15.5 Triple Integrals in Rectangular Coordinates', () => {
  test('renders Turkish default route with tetrahedron volume, 6^3 voxel sum, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgen-koordinatlarda-uc-katli-integraller');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Dikdörtgen Koordinatlarda Üç Katlı İntegraller/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('triple-exact-value')).toContainText('1,333333');
    await expect(page.getByTestId('triple-voxel-value')).toContainText('1,296296');
    await expect(page.getByTestId('triple-occupancy-value')).toContainText('35 / 216');
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('switches slice axes (z, y, x) and updates parabolic tunnel slice integrals accurately', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgen-koordinatlarda-uc-katli-integraller');

    await page.getByTestId('triple-model-thomas-ex2-parabolic-tunnel').click();
    await expect(page.getByTestId('triple-exact-value')).toContainText('21,333333');

    await page.getByTestId('triple-axis-y').click();
    // sliceIndex=1, gridN=6 on [0, 2] -> y = 0.5 -> S_y(0.5) = (16/3)*1.5 = 8.0000
    await expect(page.getByTestId('triple-slice-value')).toContainText('8,0000');

    await page.getByTestId('triple-axis-x').click();
    // x = 0.5 -> S_x(0.5) = 4*(4 - 0.25) = 15.0000
    await expect(page.getByTestId('triple-slice-value')).toContainText('15,0000');
  });

  test('evaluates quadratic 3D box 8^3 midpoint sum 31.875000', async ({page}) => {
    await page.goto('/tr/konular/dikdortgen-koordinatlarda-uc-katli-integraller');

    await page.getByTestId('triple-model-thomas-ex3-box-quadratic').click();
    await expect(page.getByTestId('triple-exact-value')).toContainText('32,000000');
    await expect(page.getByTestId('triple-voxel-value')).toContainText('31,875000');
    await expect(page.getByTestId('triple-occupancy-value')).toContainText('512 / 512');
  });

  test('evaluates AI 3D occupancy dome pi/6 accurately', async ({page}) => {
    await page.goto('/tr/konular/dikdortgen-koordinatlarda-uc-katli-integraller');

    await page.getByTestId('triple-model-ai-3d-occupancy-dome').click();
    await expect(page.getByTestId('triple-exact-value')).toContainText('0,523599');
  });

  test('accepts localized Turkish decimal slice coordinate and flags out-of-range values', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgen-koordinatlarda-uc-katli-integraller');

    const sliceInput = page.locator('#triple-slice-input');
    // For gridN=6 on [0,2], entering 1,10 snaps to layer index 3 (z = 7/6 -> S = 0.5*(5/6)^2 = 0.3472)
    await sliceInput.fill('1,10');
    await expect(page.getByTestId('triple-slice-value')).toContainText('0,3472');

    await sliceInput.fill('9,50');
    await expect(
      page.getByRole('alert').filter({hasText: /aralığında olmalıdır/i})
    ).toBeVisible();
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgen-koordinatlarda-uc-katli-integraller');

    await expect(page.getByText(/Tetrahedron6: exact=1\.333333/)).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn triple_voxel_sum/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(page.getByText(/struct VoxelResult/)).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/triple-integrals-in-rectangular-coordinates');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Triple Integrals in Rectangular Coordinates/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('triple-exact-value')).toContainText('1.333333');
    await expect(page.getByTestId('triple-voxel-value')).toContainText('1.296296');

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
