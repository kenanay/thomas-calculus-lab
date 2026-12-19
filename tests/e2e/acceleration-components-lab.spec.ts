import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 13.5 Tangential and Normal Components of Acceleration Lab (VVF-005)', () => {
  test('renders Turkish default route (/tr/konular/ivmenin-tegetsel-ve-normal-bilesenleri) with golden Twisted Cubic TNB values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/ivmenin-tegetsel-ve-normal-bilesenleri');

    await expect(
      page.getByRole('heading', {
        name: /İvmenin Teğetsel ve Normal Bileşenleri/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-accel-tangential')).toContainText(
      'a_T = 4,000000'
    );
    await expect(page.getByTestId('metric-accel-normal')).toContainText(
      'a_N = 2,000000'
    );
    await expect(page.getByTestId('metric-accel-total')).toContainText(
      '|a| = 4,472136'
    );
    await expect(page.getByTestId('metric-tnb-torsion')).toContainText(
      'τ = 0,222222'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Thomas 13.5 models', async ({
    page
  }) => {
    await page.goto('/tr/konular/ivmenin-tegetsel-ve-normal-bilesenleri');

    // 2. 3-4-5 Helix
    await page
      .getByRole('button', {
        name: /2\. 3-4-5 Sabit Süratli Helis/i
      })
      .click();
    await expect(page.getByTestId('metric-accel-tangential')).toContainText(
      'a_T = 0,000000'
    );
    await expect(page.getByTestId('metric-accel-normal')).toContainText(
      'a_N = 3,000000'
    );
    await expect(page.getByTestId('metric-tnb-torsion')).toContainText(
      'τ = 0,160000'
    );

    // 3. Planar Quadratic Circle (Thomas Ex. 3)
    await page
      .getByRole('button', {
        name: /3\. Hızlanan Düzlemsel Çember/i
      })
      .click();
    await expect(page.getByTestId('metric-accel-tangential')).toContainText(
      'a_T = 2,000000'
    );
    await expect(page.getByTestId('metric-accel-normal')).toContainText(
      'a_N = 4,000000'
    );
    await expect(page.getByTestId('metric-tnb-torsion')).toContainText(
      'τ = 0,000000'
    );

    // 4. Parabolic Helix Climb
    await page
      .getByRole('button', {
        name: /4\. Tırmanan Parabolik Helis/i
      })
      .click();
    await expect(page.getByTestId('metric-accel-tangential')).toContainText(
      'a_T = 1,414214'
    );
    await expect(page.getByTestId('metric-accel-normal')).toContainText(
      'a_N = 2,449490'
    );
    await expect(page.getByTestId('metric-tnb-torsion')).toContainText(
      'τ = 0,166667'
    );
  });

  test('updates parameter t via Turkish negative decimal input (-1,00) showing braking a_T < 0 and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/ivmenin-tegetsel-ve-normal-bilesenleri');

    const input = page.getByLabel(/Zaman parametresi t sayısal girdisi/i);
    await input.fill('-1,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-accel-tangential')).toContainText(
      'a_T = -4,000000'
    );
    await expect(page.getByTestId('metric-accel-normal')).toContainText(
      'a_N = 2,000000'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-accel-tangential')).toContainText(
      'a_T = 4,000000'
    );
  });

  test('renders AI Kamm Friction Circle & Frenet MPC bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/ivmenin-tegetsel-ve-normal-bilesenleri');

    await expect(
      page.getByRole('heading', {
        name: /Viraj\/Hızlanma Kontrolü, Kamm Sürtünme Çemberi ve 3B Torsiyon/i
      })
    ).toBeVisible();

    await expect(
      page.getByText(/1\. Kamm Sürtünme Çemberi/i)
    ).toBeVisible();
    await expect(
      page.getByText(/2\. Frenet Çatısında Model Öngörülü Kontrol/i)
    ).toBeVisible();
    await expect(
      page.getByText(/3\. 3B Akrobatik İHA Manevralarında Torsiyon/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/ivmenin-tegetsel-ve-normal-bilesenleri');

    await expect(
      page.getByText(/İvmenin Oskülatör Düzlem Ayrışımı Teoremi/i)
    ).toBeVisible();

    const opt1 = page.getByRole('button', { name: /a_T = 4 ve a_N = 2/i });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! v\(1\)=⟨1,2,2⟩/i)).toBeVisible();

    const opt2 = page.getByRole('button', {
      name: /a_T = 0 ve τ = 4\/25 = 0,16/i
    });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! Sürat sabit 5 olduğundan/i)).toBeVisible();

    const opt3 = page.getByRole('button', {
      name: /a_T = 2, a_N = 4t² ve düzlemsel olduğu için τ = 0/i
    });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! \|v\(t\)\| = 2t olduğundan/i)).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/ivmenin-tegetsel-ve-normal-bilesenleri');

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def analyze_tnb')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function analyzeTnb')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('TnbMetrics analyze_tnb')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn analyze_tnb')).toBeVisible();
  });

  test('renders English route (/en/topics/tangential-and-normal-components-of-acceleration) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto(
      '/en/topics/tangential-and-normal-components-of-acceleration'
    );

    await expect(
      page.getByRole('heading', {
        name: /Tangential and Normal Components of Acceleration/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-accel-tangential')).toContainText(
      'a_T = 4.000000'
    );
    await expect(page.getByTestId('metric-accel-normal')).toContainText(
      'a_N = 2.000000'
    );
    await expect(page.getByTestId('metric-tnb-torsion')).toContainText(
      'τ = 0.222222'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
