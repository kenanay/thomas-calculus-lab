import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MLI-007 · Thomas §15.7 Triple Integrals in Cylindrical and Spherical Coordinates', () => {
  test('renders Turkish default route with Ice-Cream Cone exact 4,907473, spherical 4,896463, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/silindirik-ve-kuresel-koordinatlarda-uc-katli-integraller'
    );

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Silindirik ve Küresel Koordinatlarda Üç Katlı İntegraller/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('coord3d-exact-value')).toContainText(
      '4,907473'
    );
    await expect(page.getByTestId('coord3d-active-value')).toContainText(
      '4,896463'
    );
    await expect(page.getByTestId('coord3d-winner-value')).toContainText(
      'Küresel'
    );
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('switches live between Cartesian, Cylindrical, and Spherical partitions on the same solid', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/silindirik-ve-kuresel-koordinatlarda-uc-katli-integraller'
    );

    await page.getByTestId('coord3d-sys-cartesian').click();
    await expect(page.getByTestId('coord3d-active-value')).toContainText(
      '4,992000'
    );
    await expect(page.getByTestId('coord3d-jacobian-value')).toContainText(
      '1,0000'
    );

    await page.getByTestId('coord3d-sys-cylindrical').click();
    await expect(page.getByTestId('coord3d-active-value')).toContainText(
      '4,932733'
    );

    await page.getByTestId('coord3d-sys-spherical').click();
    await expect(page.getByTestId('coord3d-active-value')).toContainText(
      '4,896463'
    );
  });

  test('evaluates Paraboloid Dome in cylindrical coordinates (exact 33,510322, cyl 33,569206)', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/silindirik-ve-kuresel-koordinatlarda-uc-katli-integraller'
    );

    await page
      .getByTestId('coord3d-model-thomas-ex2-paraboloid-cylinder')
      .click();
    await expect(page.getByTestId('coord3d-exact-value')).toContainText(
      '33,510322'
    );
    await expect(page.getByTestId('coord3d-active-value')).toContainText(
      '33,569206'
    );
    await expect(page.getByTestId('coord3d-winner-value')).toContainText(
      'Silindirik'
    );
  });

  test('evaluates AI 3D spherical exponential PDF accurately (exact 0,323324, sph 0,324663)', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/silindirik-ve-kuresel-koordinatlarda-uc-katli-integraller'
    );

    await page
      .getByTestId('coord3d-model-ai-spherical-exponential-pdf')
      .click();
    await expect(page.getByTestId('coord3d-exact-value')).toContainText(
      '0,323324'
    );
    await expect(page.getByTestId('coord3d-active-value')).toContainText(
      '0,324663'
    );
  });

  test('updates spherical Jacobian to maximum at equator phi = 90,0 and flags out-of-range phi', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/silindirik-ve-kuresel-koordinatlarda-uc-katli-integraller'
    );

    const phiInput = page.locator('#coord3d-phi-input');
    await phiInput.fill('90,0');
    await expect(page.getByTestId('coord3d-jacobian-value')).toContainText(
      '2,2500'
    );

    await phiInput.fill('200,0');
    await expect(
      page.getByRole('alert').filter({hasText: /5 ile 175 derece arasında/i})
    ).toBeVisible();
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/silindirik-ve-kuresel-koordinatlarda-uc-katli-integraller'
    );

    await expect(
      page.getByText(/IceCreamCone10: exact=4\.907473/)
    ).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn integrate_spherical/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(page.getByText(/double integrate_spherical/)).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto(
      '/en/topics/triple-integrals-in-cylindrical-and-spherical-coordinates'
    );

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Triple Integrals in Cylindrical and Spherical Coordinates/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('coord3d-exact-value')).toContainText(
      '4.907473'
    );
    await expect(page.getByTestId('coord3d-active-value')).toContainText(
      '4.896463'
    );

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
