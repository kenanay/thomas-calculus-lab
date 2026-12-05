import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 12.5 Lines and Planes in Space Lab (VEC-005)', () => {
  test('renders Turkish default route (/tr/konular/uzayda-dogrular-ve-duzlemler) with golden Ray-Plane values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-dogrular-ve-duzlemler');

    await expect(
      page.getByRole('heading', {
        name: /Uzayda Doğrular ve Düzlemler/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-point-on-line')).toContainText(
      'r(t) = ⟨2,00; 2,00; 2,00⟩'
    );
    await expect(page.getByTestId('metric-point-line-distance')).toContainText(
      'd_line = 2,236068'
    );
    await expect(page.getByTestId('metric-intersection-point')).toContainText(
      't* = 2,000000'
    );
    await expect(page.getByTestId('metric-plane-distance')).toContainText(
      'd_plane = 1,666667'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical 3D Line & Plane models', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-dogrular-ve-duzlemler');

    await page
      .getByRole('button', {
        name: /2\. Doğru-Düzlem Delme Noktası ve Normal Uzaklık/i
      })
      .click();
    await expect(page.getByTestId('metric-point-on-line')).toContainText(
      'r(t) = ⟨2,00; 0,00; 1,00⟩'
    );
    await expect(page.getByTestId('metric-plane-distance')).toContainText(
      'd_plane = 0,000000'
    );

    await page
      .getByRole('button', {
        name: /3\. İki Düzlemin Arakesiti ve Dihedral Açı/i
      })
      .click();
    await expect(page.getByTestId('metric-plane-distance')).toContainText(
      '79,02°'
    );

    await page
      .getByRole('button', {
        name: /4\. AI Karar Hiperdüzlemi ve Marj Uzaklığı/i
      })
      .click();
    await expect(page.getByTestId('metric-intersection-point')).toContainText(
      't* = 0,555556'
    );
    await expect(page.getByTestId('metric-plane-distance')).toContainText(
      'd_plane = 1,333333'
    );
  });

  test('updates line parameter t via Turkish decimal input and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-dogrular-ve-duzlemler');

    const input = page.getByLabel(/Doğru parametresi t sayısal girdisi/i);
    await input.fill('2,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-point-on-line')).toContainText(
      'r(t) = ⟨3,00; 1,00; 4,00⟩'
    );
    await expect(page.getByTestId('metric-plane-distance')).toContainText(
      'd_plane = 0,000000'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-point-on-line')).toContainText(
      'r(t) = ⟨2,00; 2,00; 2,00⟩'
    );
  });

  test('renders AI Ray Tracing & SVM Hyperplanes bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-dogrular-ve-duzlemler');

    await expect(
      page.getByRole('heading', {
        name: /3B Işın-Düzlem Kesişimi \(Ray Casting\) ve Doğrusal Karar Sınırları \(SVM\)/i
      })
    ).toBeVisible();
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-dogrular-ve-duzlemler');

    await expect(
      page.getByRole('heading', {
        name: /Uzayda Doğrular, Düzlemler, Dik Uzaklıklar ve Arakesit Geometrisi/i
      })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /Sık Yapılan 3 Öğrenci Tuzağı/i })
    ).toBeVisible();

    await page.getByRole('button', { name: '√5 ≈ 2,2361' }).click();
    await expect(page.getByText(/Doğru! P₀S = ⟨0, -2, 5⟩/i)).toBeVisible();
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-dogrular-ve-duzlemler');

    for (const lang of ['TypeScript', 'C++', 'Rust', 'Python']) {
      await page.getByRole('tab', { name: lang, exact: true }).click();
      await expect(page.getByText(/Author: Kenan AY/i).first()).toBeVisible();
    }
  });

  test('renders English parity route (/en/topics/lines-and-planes-in-space) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/lines-and-planes-in-space');

    await expect(
      page.getByRole('heading', {
        name: /Lines and Planes in Space/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-point-on-line')).toContainText(
      'r(t) = ⟨2.00; 2.00; 2.00⟩'
    );
    await expect(page.getByTestId('metric-point-line-distance')).toContainText(
      'd_line = 2.236068'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
