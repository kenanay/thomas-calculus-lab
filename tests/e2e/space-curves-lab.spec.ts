import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 13.1 Curves in Space and Their Tangents Lab (VVF-001)', () => {
  test('renders Turkish default route (/tr/konular/uzayda-egriler-ve-tegetleri) with golden Helix values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-egriler-ve-tegetleri');

    await expect(
      page.getByRole('heading', {
        name: /Uzayda Eğriler ve Teğetleri/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-position-vector')).toContainText(
      'r(t) = ⟨1,0806; 1,6829; 1,5000⟩'
    );
    await expect(page.getByTestId('metric-velocity-speed')).toContainText(
      '|v(t)| = 2,500000'
    );
    await expect(page.getByTestId('metric-unit-tangent')).toContainText(
      'T(t) = ⟨-0,6732; 0,4322; 0,6000⟩'
    );
    await expect(page.getByTestId('metric-acceleration')).toContainText(
      '|a(t)| = 2,000000'
    );
    await expect(page.getByTestId('metric-acceleration')).toContainText(
      'v·a = 0,000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical 3D Space Curve models', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-egriler-ve-tegetleri');

    // 2. Twisted Cubic
    await page
      .getByRole('button', {
        name: /2\. Bükümlü Kübik Yörünge/i
      })
      .click();
    await expect(page.getByTestId('metric-velocity-speed')).toContainText(
      '|v(t)| = 3,000000'
    );
    await expect(page.getByTestId('metric-unit-tangent')).toContainText(
      'T(t) = ⟨0,3333; 0,6667; 0,6667⟩'
    );
    await expect(page.getByTestId('metric-acceleration')).toContainText(
      '|a(t)| = 4,472136'
    );

    // 3. Viviani / Glider
    await page
      .getByRole('button', {
        name: /3\. Tırmanan Planör \/ Parabolik Helis/i
      })
      .click();
    await expect(page.getByTestId('metric-velocity-speed')).toContainText(
      '|v(t)| = 2,236068'
    );
    await expect(page.getByTestId('metric-acceleration')).toContainText(
      'v·a = 1,000000'
    );

    // 4. Spherical Constant-Length
    await page
      .getByRole('button', {
        name: /4\. Küre Üzerinde Sabit Uzunluklu Yörünge/i
      })
      .click();
    await expect(page.getByTestId('metric-position-vector')).toContainText(
      '|r(t)| = 3,000000'
    );
    await expect(page.getByTestId('metric-velocity-speed')).toContainText(
      '|v(t)| = 3,000000'
    );
    await expect(page.getByTestId('metric-unit-tangent')).toContainText(
      'r·v = 0,000000'
    );
    await expect(page.getByTestId('metric-acceleration')).toContainText(
      'v·a = 0,000000'
    );
  });

  test('updates time parameter t via Turkish decimal input and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-egriler-ve-tegetleri');

    const input = page.getByLabel(/Zaman parametresi t sayısal değeri/i);
    await input.fill('2,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-velocity-speed')).toContainText(
      '|v(t)| = 2,500000'
    );

    await page.getByRole('button', { name: 'Sıfırla' }).click();
    await expect(page.getByTestId('metric-position-vector')).toContainText(
      'r(t) = ⟨1,0806; 1,6829; 1,5000⟩'
    );
  });

  test('renders AI Autonomous Drone & Kinematic Kalman Filter bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-egriler-ve-tegetleri');

    const bridgeHeading = page.getByRole('heading', {
      name: /3B Yörünge Planlama, Kinematik Durum Tahmini ve Küresel Manifold Teğet Uzayı/i
    });
    await expect(bridgeHeading).toBeVisible();

    await expect(
      page.getByText(/1\. Otonom Drone Minimum-Snap Spline Yörüngeleri/i)
    ).toBeVisible();
    await expect(
      page.getByText(
        /2\. Genişletilmiş Kalman Filtresi \(EKF\) ile 9-Boyutlu Kinematik Durum/i
      )
    ).toBeVisible();
    await expect(
      page.getByText(/3\. Küresel ve SO\(3\) Manifold Teğet Uzayları/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-egriler-ve-tegetleri');

    await expect(
      page.getByRole('heading', {
        name: /Vektör Değerli Fonksiyonlar, Uzay Eğrileri ve Teğet Geometrisi/i
      })
    ).toBeVisible();

    await expect(
      page.getByText(/Sabit Uzunluklu Vektör Fonksiyonu Teoremi/i)
    ).toBeVisible();

    // Quiz 1: Helix speed (option a: 2,5 birim/sn)
    const opt1 = page.getByRole('button', { name: /2,5 birim\/sn/i });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! v\(t\) = ⟨-2sin t, 2cos t, 1\.5⟩/i)).toBeVisible();

    // Quiz 2: Angle between r and r' for constant length (option b: 90°)
    const opt2 = page.getByRole('button', { name: /90° \(daima birbirine dik\)/i });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! r\(t\)·r\(t\) = c² denkleminin türevi/i)).toBeVisible();

    // Quiz 3: Unit tangent for twisted cubic at t=1 (option c: ⟨1/3, 2/3, 2/3⟩)
    const opt3 = page.getByRole('button', { name: /⟨1\/3, 2\/3, 2\/3⟩/i });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! v\(1\) = ⟨1, 2, 2⟩/i)).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-egriler-ve-tegetleri');

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def eval_helix')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function evalHelix')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('#include <iostream>')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn norm3')).toBeVisible();
  });

  test('renders English route (/en/topics/curves-in-space-and-their-tangents) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/curves-in-space-and-their-tangents');

    await expect(
      page.getByRole('heading', {
        name: /Curves in Space and Their Tangents/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-position-vector')).toContainText(
      'r(t) = ⟨1.0806; 1.6829; 1.5000⟩'
    );
    await expect(page.getByTestId('metric-velocity-speed')).toContainText(
      '|v(t)| = 2.500000'
    );
    await expect(page.getByTestId('metric-unit-tangent')).toContainText(
      'T(t) = ⟨-0.6732; 0.4322; 0.6000⟩'
    );
    await expect(page.getByTestId('metric-acceleration')).toContainText(
      '|a(t)| = 2.000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
