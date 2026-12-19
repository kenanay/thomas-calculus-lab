import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MLI-006 · Thomas §15.6 3D Moments and Centers of Mass', () => {
  test('renders Turkish default route with cube z-gradient mass, COM (1, 1, 1.2222), Iz = 64, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-momentler-ve-kutle-merkezleri');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /3B Momentler ve Kütle Merkezleri/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('moments3d-mass-value')).toContainText('24,000000');
    await expect(page.getByTestId('moments3d-com-value')).toContainText('1,2222');
    await expect(page.getByTestId('moments3d-iz-value')).toContainText('64,0000');
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('returns to geometric centroid when density gradient alpha is set to 0,00 and flags invalid alpha', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-momentler-ve-kutle-merkezleri');

    const alphaInput = page.locator('#moments3d-alpha-input');
    await alphaInput.fill('0,00');
    await expect(page.getByTestId('moments3d-mass-value')).toContainText('8,000000');
    await expect(page.getByTestId('moments3d-com-value')).toContainText(
      '(1,0000, 1,0000, 1,0000)'
    );

    await alphaInput.fill('9,50');
    await expect(
      page.getByRole('alert').filter({hasText: /0 ile 4 arasında/i})
    ).toBeVisible();
  });

  test('evaluates triangular prism wedge cross-axis COM shift (0.8571, 0.5714, 1.0000)', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-momentler-ve-kutle-merkezleri');

    await page.getByTestId('moments3d-model-thomas-ex2-prism-wedge').click();
    await expect(page.getByTestId('moments3d-com-value')).toContainText('0,8571');
    await expect(page.getByTestId('moments3d-com-value')).toContainText('0,5714');
  });

  test('evaluates weighted tetrahedron COM (0.4500, 0.4500, 0.6500)', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-momentler-ve-kutle-merkezleri');

    await page
      .getByTestId('moments3d-model-thomas-ex3-tetrahedron-density')
      .click();
    await expect(page.getByTestId('moments3d-mass-value')).toContainText('2,666667');
    await expect(page.getByTestId('moments3d-com-value')).toContainText(
      '(0,4500, 0,4500, 0,6500)'
    );
  });

  test('evaluates AI weighted spatial attention expected 3D position accurately', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-momentler-ve-kutle-merkezleri');

    await page
      .getByTestId('moments3d-model-ai-weighted-spatial-attention')
      .click();
    await expect(page.getByTestId('moments3d-mass-value')).toContainText('4,500000');
    await expect(page.getByTestId('moments3d-com-value')).toContainText('0,5370');
    await expect(page.getByTestId('moments3d-com-value')).toContainText('0,5741');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-momentler-ve-kutle-merkezleri');

    await expect(page.getByText(/CubeZGrad: M=24\.000000/)).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn voxel_moments_3d/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(page.getByText(/struct MomentsOut/)).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/moments-and-centers-of-mass-3d');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Moments and Centers of Mass \(3D\)/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('moments3d-mass-value')).toContainText('24.000000');
    await expect(page.getByTestId('moments3d-com-value')).toContainText('1.2222');

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
