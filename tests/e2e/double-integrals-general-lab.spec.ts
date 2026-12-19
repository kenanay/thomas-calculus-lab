import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MLI-002 · Thomas §15.2 Double Integrals over General Regions', () => {
  test('renders Turkish default route with exact prism volume, masked sum, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/tr/konular/genel-bolgeler-uzerinde-cift-integraller');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Genel Bölgeler Üzerinde Çift İntegraller/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('general-exact-value')).toContainText('5,333333');
    await expect(page.getByTestId('general-riemann-value')).toContainText('5,812500');
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('switches irregular region masks (inner tiles vs outer cover) and updates sum live', async ({
    page
  }) => {
    await page.goto('/tr/konular/genel-bolgeler-uzerinde-cift-integraller');

    await page.getByTestId('general-mask-strict-inside').click();
    await expect(page.getByTestId('general-riemann-value')).toContainText('4,812500');

    await page.getByTestId('general-mask-any-overlap').click();
    await expect(page.getByTestId('general-riemann-value')).toContainText('6,578125');
  });

  test('demonstrates sin(x^2) non-elementary alert in dx-dy order and rescues on dy-dx switch', async ({
    page
  }) => {
    await page.goto('/tr/konular/genel-bolgeler-uzerinde-cift-integraller');

    await page.getByTestId('general-model-thomas-ex4-order-reversal').click();
    await expect(page.getByTestId('general-exact-value')).toContainText('0,229849');
    await expect(page.getByTestId('general-riemann-value')).toContainText('0,239226');

    await page.getByTestId('general-order-dx-dy').click();
    await expect(page.getByTestId('general-non-elementary-banner')).toBeVisible();

    await page
      .getByTestId('general-non-elementary-banner')
      .getByRole('button')
      .click();
    await expect(page.getByTestId('general-non-elementary-banner')).toBeHidden();
  });

  test('evaluates AI curved-region probability model accurately', async ({page}) => {
    await page.goto('/tr/konular/genel-bolgeler-uzerinde-cift-integraller');

    await page.getByTestId('general-model-ai-irregular-simplex-prob').click();
    await expect(page.getByTestId('general-exact-value')).toContainText('0,333333');
    await expect(page.getByTestId('general-riemann-value')).toContainText('0,326752');
  });

  test('accepts localized Turkish decimal slice input and flags invalid entries', async ({
    page
  }) => {
    await page.goto('/tr/konular/genel-bolgeler-uzerinde-cift-integraller');

    const sliceInput = page.locator('#general-slice-input');
    await sliceInput.fill('0,50');
    // At x = 0.5 for prism triangle: A(0.5) = 6 - 2 + 0.125 = 4.1250
    await expect(page.getByTestId('general-slice-value')).toContainText('4,1250');

    await sliceInput.fill('9,99');
    await expect(
      page.getByRole('alert').filter({hasText: /aralığı dışında/i})
    ).toBeVisible();
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/genel-bolgeler-uzerinde-cift-integraller');

    await expect(page.getByText(/PrismTriangle: exact=5\.333333/)).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn masked_double_sum/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(page.getByText(/struct MaskSums/)).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/double-integrals-over-general-regions');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Double Integrals over General Regions/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('general-exact-value')).toContainText('5.333333');
    await expect(page.getByTestId('general-riemann-value')).toContainText('5.812500');

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
