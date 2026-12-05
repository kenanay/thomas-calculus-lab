import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 13.3 Arc Length in Space Lab (VVF-003)', () => {
  test('renders Turkish default route (/tr/konular/uzayda-yay-uzunlugu) with golden Helix345 values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-yay-uzunlugu');

    await expect(
      page.getByRole('heading', {
        name: /Uzayda Yay Uzunluğu/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-arc-exact')).toContainText(
      's(t) = 5,000000'
    );
    await expect(page.getByTestId('metric-arc-exact')).toContainText(
      'ds/dt = 5,000000'
    );
    await expect(page.getByTestId('metric-arc-polygonal')).toContainText(
      'L_n = 4,998829'
    );
    await expect(page.getByTestId('metric-arc-error')).toContainText(
      'Δ_n = 0,001171'
    );
    await expect(page.getByTestId('metric-arc-tangent')).toContainText(
      '0,800'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Thomas 13.3 models', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-yay-uzunlugu');

    // 2. Twisted Cubic Exact
    await page
      .getByRole('button', {
        name: /2\. Bükümlü Kübik/i
      })
      .click();
    await expect(page.getByTestId('metric-arc-exact')).toContainText(
      's(t) = 1,666667'
    );
    await expect(page.getByTestId('metric-arc-exact')).toContainText(
      'ds/dt = 3,000000'
    );

    // 3. Conical Exponential Spiral
    await page
      .getByRole('button', {
        name: /3\. Konik Üstel Sarmal/i
      })
      .click();
    await expect(page.getByTestId('metric-arc-exact')).toContainText(
      's(t) = 2,976151'
    );
    await expect(page.getByTestId('metric-arc-polygonal')).toContainText(
      'L_n = 2,974861'
    );
    await expect(page.getByTestId('metric-arc-error')).toContainText(
      'Δ_n = 0,001290'
    );

    // 4. Lissajous 3D Ribbon
    await page
      .getByRole('button', {
        name: /4\. 3B Lissajous Dalga Şeridi/i
      })
      .click();
    await expect(page.getByTestId('metric-arc-exact')).toContainText(
      's(t) ='
    );
    await expect(page.getByTestId('metric-arc-polygonal')).toContainText(
      'L_n ='
    );
  });

  test('updates parameter t via Turkish decimal input and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-yay-uzunlugu');

    const input = page.getByLabel(/Bitiş parametresi t sayısal girdisi/i);
    await input.fill('2,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-arc-exact')).toContainText(
      's(t) = 10,000000'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-arc-exact')).toContainText(
      's(t) = 5,000000'
    );
  });

  test('renders AI Robot Path Cost & Uniform Resampling bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-yay-uzunlugu');

    await expect(
      page.getByRole('heading', {
        name: /Robot Rota Maliyeti \(Path Cost\) ve Yay Uzunluğu Tabanlı Örnekleme/i
      })
    ).toBeVisible();

    await expect(
      page.getByText(/1\. Robot Rota Maliyeti \(Path Cost\) Optimizasyonu/i)
    ).toBeVisible();
    await expect(
      page.getByText(/2\. Yay Uzunluğu ile Sabit Hızlı/i)
    ).toBeVisible();
    await expect(
      page.getByText(/3\. Yapay Zekâ Yörünge Üretiminde Yay Regülarizasyonu/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-yay-uzunlugu');

    await expect(
      page.getByText(/Birim Sürat Parametrelendirmesi ve dr\/ds = T/i)
    ).toBeVisible();

    const opt1 = page.getByRole('button', { name: /10 birim/i });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! \|v\(t\)\| = √/i)).toBeVisible();

    const opt2 = page.getByRole('button', {
      name: /Birim teğet vektörüne T\(t\)/i
    });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! Zincir kuralı gereği/i)).toBeVisible();

    const opt3 = page.getByRole('button', {
      name: /√3\(e - 1\) ≈ 2,976151/i
    });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! \|v\(t\)\| = √3 eᵗ/i)).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/uzayda-yay-uzunlugu');

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def polygonal_length')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function polygonalLength')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('double polygonal_length')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn polygonal_length')).toBeVisible();
  });

  test('renders English route (/en/topics/arc-length-in-space) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/arc-length-in-space');

    await expect(
      page.getByRole('heading', {
        name: /Arc Length in Space/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-arc-exact')).toContainText(
      's(t) = 5.000000'
    );
    await expect(page.getByTestId('metric-arc-polygonal')).toContainText(
      'L_n = 4.998829'
    );
    await expect(page.getByTestId('metric-arc-error')).toContainText(
      'Δ_n = 0.001171'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
