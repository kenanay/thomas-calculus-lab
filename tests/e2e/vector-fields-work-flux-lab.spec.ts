import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('VCA-002 · Thomas §16.2 Vector Fields: Work, Circulation, and Flux', () => {
  test('renders Turkish default route with pure vortex circulation 6,283185, zero flux 0,000000, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektor-alanlari-is-dolasim-ve-aki');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Vektör Alanları ve Eğrisel İntegraller: İş, Dolaşım ve Akı/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('vecfield-work-exact')).toContainText(
      '6,283185'
    );
    await expect(page.getByTestId('vecfield-flux-exact')).toContainText(
      '0,000000'
    );
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('flips circulation sign on reverse orientation, updates Turkish decimal radius 1,50, flags invalid radius, and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektor-alanlari-is-dolasim-ve-aki');

    await page.getByTestId('vecfield-orient-reverse').click();
    await expect(page.getByTestId('vecfield-work-exact')).toContainText(
      '-6,283185'
    );

    const radiusInput = page.locator('#vecfield-radius-input');
    await radiusInput.fill('1,50');
    // -2 * pi * 2.25 = -14.137167
    await expect(page.getByTestId('vecfield-work-exact')).toContainText(
      '-14,137167'
    );

    await radiusInput.fill('9,00');
    await expect(
      page.getByRole('alert').filter({hasText: /0,50 ile 2,50 arasında/i})
    ).toBeVisible();

    await page.getByTestId('vecfield-reset').click();
    await expect(page.getByTestId('vecfield-work-exact')).toContainText(
      '6,283185'
    );
  });

  test('separates radial source flux (6,283185, circ 0) and mixed spiral (circ 12,566371, flux 9,424778)', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektor-alanlari-is-dolasim-ve-aki');

    await page
      .getByTestId('vecfield-model-thomas-ex2-radial-source-flux')
      .click();
    await expect(page.getByTestId('vecfield-work-exact')).toContainText(
      '0,000000'
    );
    await expect(page.getByTestId('vecfield-flux-exact')).toContainText(
      '6,283185'
    );

    await page.getByTestId('vecfield-model-thomas-ex3-mixed-work-flux').click();
    await expect(page.getByTestId('vecfield-work-exact')).toContainText(
      '12,566371'
    );
    await expect(page.getByTestId('vecfield-flux-exact')).toContainText(
      '9,424778'
    );
  });

  test('evaluates AI open parabolic trajectory work (1,250000 / 1,248230) and flux (-0,300000 / -0,300416)', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektor-alanlari-is-dolasim-ve-aki');

    await page.getByTestId('vecfield-model-ai-vector-field-open-work').click();
    await expect(page.getByTestId('vecfield-work-exact')).toContainText(
      '1,250000'
    );
    await expect(page.getByTestId('vecfield-work-approx')).toContainText(
      '1,248230'
    );
    await expect(page.getByTestId('vecfield-flux-exact')).toContainText(
      '-0,300000'
    );
    await expect(page.getByTestId('vecfield-flux-approx')).toContainText(
      '-0,300416'
    );
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektor-alanlari-is-dolasim-ve-aki');

    await expect(
      page.getByText(/MixedSpiral20: circ=12\.566371, flux=9\.424778/)
    ).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(
      page.getByText(/fn integrate_work_flux_circle/)
    ).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(
      page.getByText(/integrate_work_flux_circle\(F field_fn/)
    ).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/vector-fields-work-circulation-and-flux');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Vector Fields and Line Integrals: Work, Circulation, and Flux/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('vecfield-work-exact')).toContainText(
      '6.283185'
    );
    await expect(page.getByTestId('vecfield-flux-exact')).toContainText(
      '0.000000'
    );

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
