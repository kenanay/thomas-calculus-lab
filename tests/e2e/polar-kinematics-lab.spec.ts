import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 13.6 Velocity and Acceleration in Polar Coordinates Lab (VVF-006)', () => {
  test('renders Turkish default route (/tr/konular/kutupsal-koordinatlarda-hiz-ve-ivme) with golden Archimedean Coriolis values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-hiz-ve-ivme');

    await expect(
      page.getByRole('heading', {
        name: /Kutupsal Koordinatlarda Hız ve İvme/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-polar-velocity')).toContainText(
      '|v| = 3,605551'
    );
    await expect(page.getByTestId('metric-polar-radial-accel')).toContainText(
      'a_r = -3,000000'
    );
    await expect(
      page.getByTestId('metric-polar-transverse-accel')
    ).toContainText('a_θ = 4,000000');
    await expect(page.getByTestId('metric-polar-areal-kepler')).toContainText(
      'dA/dt = 4,500000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Thomas 13.6 polar kinematics models', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-hiz-ve-ivme');

    // 2. Logarithmic Drone Spiral
    await page
      .getByRole('button', {
        name: /Logaritmik Drone Sarmalı/i
      })
      .click();
    await expect(page.getByTestId('metric-polar-velocity')).toContainText(
      '|v| = 3,686653'
    );
    await expect(page.getByTestId('metric-polar-radial-accel')).toContainText(
      'a_r = -2,473082'
    );
    await expect(
      page.getByTestId('metric-polar-transverse-accel')
    ).toContainText('a_θ = 3,297443');

    // 3. Cardioid LiDAR Scan
    await page
      .getByRole('button', {
        name: /Kardioid LiDAR Taraması/i
      })
      .click();
    await expect(page.getByTestId('metric-polar-radial-accel')).toContainText(
      'a_r = -4,161209'
    );
    await expect(
      page.getByTestId('metric-polar-transverse-accel')
    ).toContainText('a_θ = -0,285279');

    // 4. Kepler Elliptical Orbit (a_theta = 0, constant dA/dt = 3.000000)
    await page
      .getByRole('button', {
        name: /Kepler Elips Yörüngesi/i
      })
      .click();
    await expect(
      page.getByTestId('metric-polar-transverse-accel')
    ).toContainText('a_θ = 0,000000');
    await expect(page.getByTestId('metric-polar-areal-kepler')).toContainText(
      'dA/dt = 3,000000'
    );
  });

  test('updates parameter t via Turkish comma decimal input (2,00) and resets to defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-hiz-ve-ivme');

    const input = page.getByLabel(
      /Zaman parametresi t için ondalık değer girin/i
    );
    await input.fill('2,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-polar-radial-accel')).toContainText(
      'a_r = -5,000000'
    );
    await expect(
      page.getByTestId('metric-polar-transverse-accel')
    ).toContainText('a_θ = 4,000000');
    await expect(page.getByTestId('metric-polar-areal-kepler')).toContainText(
      'dA/dt = 12,500000'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-polar-radial-accel')).toContainText(
      'a_r = -3,000000'
    );
  });

  test('renders AI Radar/LiDAR Polar EKF & Robotics Coriolis bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-hiz-ve-ivme');

    await expect(
      page.getByRole('heading', {
        name: /Radar\/LiDAR Kutupsal Hedef Takibi, Coriolis Telafisi ve Uydu Manevraları/i
      })
    ).toBeVisible();

    await expect(
      page.getByText(/1\. Radar & LiDAR Kutupsal EKF Hedef İzleme/i)
    ).toBeVisible();
    await expect(
      page.getByText(/2\. Dönen Robot Gövdelerinde Coriolis İvmesi Telafisi/i)
    ).toBeVisible();
    await expect(
      page.getByText(/3\. Uydu Yörünge Manevraları ve Açısal Momentum Korunumu/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-hiz-ve-ivme');

    await expect(
      page.getByText(/Merkezi Kuvvet ve Kepler'in İkinci Yasası/i)
    ).toBeVisible();

    const opt1 = page.getByRole('button', {
      name: /a_θ = 4 \(saf Coriolis\) ve \|a\| = 5/i
    });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! r̈ = 0, θ̈ = 0 iken/i)
    ).toBeVisible();

    const opt2 = page.getByRole('button', {
      name: /Alan süpürme hızı dA\/dt = ½r²θ̇/i
    });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! Merkezi kuvvette a_θ/i)
    ).toBeVisible();

    const opt3 = page.getByRole('button', {
      name: /Hem \(ṙ u_r\)' türevinden ṙθ̇ u_θ/i
    });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! v = ṙ u_r \+ rθ̇ u_θ türevlenirken/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-hiz-ve-ivme');

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def analyze_polar')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function analyzePolar')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('PolarMetrics analyze_polar')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn analyze_polar')).toBeVisible();
  });

  test('renders English route (/en/topics/velocity-and-acceleration-in-polar-coordinates) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto(
      '/en/topics/velocity-and-acceleration-in-polar-coordinates'
    );

    await expect(
      page.getByRole('heading', {
        name: /Velocity and Acceleration in Polar Coordinates/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-polar-velocity')).toContainText(
      '|v| = 3.605551'
    );
    await expect(page.getByTestId('metric-polar-radial-accel')).toContainText(
      'a_r = -3.000000'
    );
    await expect(
      page.getByTestId('metric-polar-transverse-accel')
    ).toContainText('a_θ = 4.000000');
    await expect(page.getByTestId('metric-polar-areal-kepler')).toContainText(
      'dA/dt = 4.500000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
