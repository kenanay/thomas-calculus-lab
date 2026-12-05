import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 12.6 Cylinders and Quadric Surfaces Lab (VEC-006)', () => {
  test('renders Turkish default route (/tr/konular/silindirler-ve-kuadrik-yuzeyler) with golden Ellipsoid values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/silindirler-ve-kuadrik-yuzeyler');

    await expect(
      page.getByRole('heading', {
        name: /Silindirler ve Kuadrik Yüzeyler/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-trace-scale')).toContainText(
      'k(s) = 0,937500'
    );
    await expect(page.getByTestId('metric-trace-axes')).toContainText(
      'a(s) = 1,936492'
    );
    await expect(page.getByTestId('metric-trace-area')).toContainText(
      'A(s) = 17,671459'
    );
    await expect(page.getByTestId('metric-curvature-signature')).toContainText(
      'K = 0,111111'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical 3D Quadric Surface models', async ({
    page
  }) => {
    await page.goto('/tr/konular/silindirler-ve-kuadrik-yuzeyler');

    await page
      .getByRole('button', {
        name: /2\. Eliptik Paraboloid \(Konveks Çanak\)/i
      })
      .click();
    await expect(page.getByTestId('metric-trace-scale')).toContainText(
      'z = 0,500000'
    );
    await expect(page.getByTestId('metric-trace-axes')).toContainText(
      'a(s) = 1,414214'
    );

    await page
      .getByRole('button', {
        name: /3\. Hiperbolik Paraboloid \(Eyer Yüzeyi\)/i
      })
      .click();
    await expect(page.getByTestId('metric-trace-scale')).toContainText(
      'z = 0,750000'
    );
    await expect(page.getByTestId('metric-curvature-signature')).toContainText(
      'K = -0,250000'
    );

    await page
      .getByRole('button', {
        name: /4\. Bir Yapraklı Hiperboloid \(Soğutma Kulesi\)/i
      })
      .click();
    await expect(page.getByTestId('metric-trace-axes')).toContainText(
      'a(s) = 2,236068'
    );
    await expect(page.getByTestId('metric-trace-area')).toContainText(
      'A(s) = 23,561945'
    );
  });

  test('updates slice parameter s via Turkish decimal input and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/silindirler-ve-kuadrik-yuzeyler');

    const input = page.getByLabel(/Kesit parametresi s sayısal girdisi/i);
    await input.fill('0,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-trace-scale')).toContainText(
      'k(s) = 1,000000'
    );
    await expect(page.getByTestId('metric-trace-axes')).toContainText(
      'a(s) = 2,000000'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-trace-scale')).toContainText(
      'k(s) = 0,937500'
    );
  });

  test('renders AI Loss Landscapes & Saddle Points bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/silindirler-ve-kuadrik-yuzeyler');

    await expect(
      page.getByRole('heading', {
        name: /Kuadratik Kayıp Manzaraları \(Loss Landscapes\), Eyer Noktaları ve 3B Elipsoidler/i
      })
    ).toBeVisible();
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/silindirler-ve-kuadrik-yuzeyler');

    await expect(
      page.getByRole('heading', {
        name: /Silindirler, Kuadrik Yüzeyler, Kesit İzleri ve Eyer Noktası Geometrisi/i
      })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /Sık Yapılan 3 Öğrenci Tuzağı/i })
    ).toBeVisible();

    await page.getByRole('button', { name: '45π / 8 ≈ 17,6715' }).click();
    await expect(
      page.getByText(/Doğru! z = 1 için ölçek çarpanı k = 1 - 1\/16 = 15\/16/i)
    ).toBeVisible();
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/silindirler-ve-kuadrik-yuzeyler');

    for (const lang of ['TypeScript', 'C++', 'Rust', 'Python']) {
      await page.getByRole('tab', { name: lang, exact: true }).click();
      await expect(page.getByText(/Author: Kenan AY/i).first()).toBeVisible();
    }
  });

  test('renders English parity route (/en/topics/cylinders-and-quadric-surfaces) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/cylinders-and-quadric-surfaces');

    await expect(
      page.getByRole('heading', {
        name: /Cylinders and Quadric Surfaces/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-trace-scale')).toContainText(
      'k(s) = 0.937500'
    );
    await expect(page.getByTestId('metric-trace-axes')).toContainText(
      'a(s) = 1.936492'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
