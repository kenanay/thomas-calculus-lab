import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MLI-004 · Thomas §15.4 Double Integrals in Polar Form', () => {
  test('renders Turkish default route with disk Gaussian integral, sector ratio, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-bicimde-cift-integraller');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Kutupsal Biçimde Çift İntegraller/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('polar-exact-value')).toContainText('3,084052');
    await expect(page.getByTestId('polar-sum-value')).toContainText('3,102674');
    await expect(page.getByTestId('polar-ratio-value')).toContainText('15,00×');
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('toggles omit-r Jacobian trap, shows error banner, and restores exact r dr dtheta', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-bicimde-cift-integraller');

    await page.getByTestId('polar-jacobian-omit-r').click();
    await expect(page.getByTestId('polar-omit-r-banner')).toBeVisible();
    await expect(page.getByTestId('polar-sum-value')).toContainText('5,543458');

    await page.getByTestId('polar-omit-r-banner').getByRole('button').click();
    await expect(page.getByTestId('polar-omit-r-banner')).toBeHidden();
    await expect(page.getByTestId('polar-sum-value')).toContainText('3,102674');
  });

  test('evaluates cardioid area 3*pi/2 and updates active ray integral via localized Turkish angle input', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-bicimde-cift-integraller');

    await page.getByTestId('polar-model-thomas-ex3-cardioid-area').click();
    await expect(page.getByTestId('polar-exact-value')).toContainText('4,712389');
    await expect(page.getByTestId('polar-sum-value')).toContainText('4,712389');

    const angleInput = page.locator('#polar-angle-input');
    await angleInput.fill('60,0');
    // At theta = 60 deg: rMax = 1.5 -> I(60) = 0.5 * 1.5^2 = 1.1250
    await expect(page.getByTestId('polar-ray-value')).toContainText('1,1250');

    await angleInput.fill('400,0');
    await expect(
      page.getByRole('alert').filter({hasText: /arasında olmalıdır/i})
    ).toBeVisible();
  });

  test('evaluates AI 2D isotropic Gaussian / Rayleigh radial density accurately', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-bicimde-cift-integraller');

    await page.getByTestId('polar-model-ai-radial-gaussian-pdf').click();
    await expect(page.getByTestId('polar-exact-value')).toContainText('0,864665');
    await expect(page.getByTestId('polar-sum-value')).toContainText('0,865581');

    await page.getByTestId('polar-jacobian-omit-r').click();
    await expect(page.getByTestId('polar-sum-value')).toContainText('1,196464');
  });

  test('evaluates upper-annulus paraboloid integral 21*pi/4', async ({page}) => {
    await page.goto('/tr/konular/kutupsal-bicimde-cift-integraller');

    await page.getByTestId('polar-model-thomas-ex2-annulus-paraboloid').click();
    await expect(page.getByTestId('polar-exact-value')).toContainText('16,493361');
    await expect(page.getByTestId('polar-ray-value')).toContainText('5,2500');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-bicimde-cift-integraller');

    await expect(page.getByText(/DiskGaussian: exact=3\.084052/)).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn polar_midpoint_sum/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(page.getByText(/struct PolarSums/)).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/double-integrals-in-polar-form');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Double Integrals in Polar Form/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('polar-exact-value')).toContainText('3.084052');
    await expect(page.getByTestId('polar-sum-value')).toContainText('3.102674');

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
