import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MLI-008 · Thomas §15.8 Substitutions in Multiple Integrals', () => {
  test('renders Turkish default route with parallelogram exact 2,000000, omitJ 1,000000, |J|=2,0000, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/cok-katli-integrallerde-degisken-degistirme'
    );

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Çok Katlı İntegrallerde Değişken Değiştirme/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('multisub-exact-value')).toContainText(
      '2,000000'
    );
    await expect(page.getByTestId('multisub-withj-value')).toContainText(
      '2,000000'
    );
    await expect(page.getByTestId('multisub-omitj-value')).toContainText(
      '1,000000'
    );
    await expect(page.getByTestId('multisub-jacobian-value')).toContainText(
      '2,0000'
    );
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('warps parabolic grid via Turkish decimal k = 1,50, flags invalid k, and resets cleanly', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/cok-katli-integrallerde-degisken-degistirme'
    );

    await page.getByTestId('multisub-model-thomas-ex2-parabolic-warp').click();
    await expect(page.getByTestId('multisub-exact-value')).toContainText(
      '2,666667'
    );
    await expect(page.getByTestId('multisub-withj-value')).toContainText(
      '2,660000'
    );

    const warpInput = page.locator('#multisub-warp-input');
    await warpInput.fill('1,50');
    // Exact = (8/3) * 2.25 = 6.000000
    await expect(page.getByTestId('multisub-exact-value')).toContainText(
      '6,000000'
    );

    await warpInput.fill('5,00');
    await expect(
      page.getByRole('alert').filter({hasText: /0,25 ile 2,00 arasında/i})
    ).toBeVisible();

    await page.getByTestId('multisub-reset').click();
    await expect(page.getByTestId('multisub-exact-value')).toContainText(
      '2,666667'
    );
  });

  test('evaluates elliptic polar mapping with |J|=3ku and exact 4,712389', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/cok-katli-integrallerde-degisken-degistirme'
    );

    await page.getByTestId('multisub-model-thomas-ex3-elliptic-polar').click();
    await expect(page.getByTestId('multisub-exact-value')).toContainText(
      '4,712389'
    );
    await expect(page.getByTestId('multisub-jacobian-value')).toContainText(
      '1,5000'
    );
  });

  test('evaluates AI RealNVP Normalizing Flow accurately (exact 1,025808, withJ 1,025033, omitJ 0,580225)', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/cok-katli-integrallerde-degisken-degistirme'
    );

    await page
      .getByTestId('multisub-model-ai-normalizing-flow-change-of-variables')
      .click();
    await expect(page.getByTestId('multisub-exact-value')).toContainText(
      '1,025808'
    );
    await expect(page.getByTestId('multisub-withj-value')).toContainText(
      '1,025033'
    );
    await expect(page.getByTestId('multisub-omitj-value')).toContainText(
      '0,580225'
    );
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/cok-katli-integrallerde-degisken-degistirme'
    );

    await expect(
      page.getByText(/AIRealNVPFlow10: exact=1\.025808/)
    ).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn integrate_sub/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(page.getByText(/double integrate_sub/)).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/substitutions-in-multiple-integrals');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Substitutions in Multiple Integrals/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('multisub-exact-value')).toContainText(
      '2.000000'
    );
    await expect(page.getByTestId('multisub-omitj-value')).toContainText(
      '1.000000'
    );

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
