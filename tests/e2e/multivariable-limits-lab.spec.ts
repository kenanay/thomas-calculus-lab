import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.2 Limits and Continuity in Higher Dimensions Lab (PDR-002)', () => {
  test('renders Turkish default route (/tr/konular/yuksek-boyutlarda-limitler-ve-sureklilik) with Two-Path DNE values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/yuksek-boyutlarda-limitler-ve-sureklilik');

    await expect(
      page.getByRole('heading', {
        name: /Yüksek Boyutlarda Limitler ve Süreklilik/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-mlim-verdict')).toContainText(
      'Limit Yok (DNE)'
    );
    await expect(page.getByTestId('metric-mlim-active')).toContainText(
      'f = 1,000000'
    );
    await expect(page.getByTestId('metric-mlim-spread')).toContainText(
      'ΔL = 1,000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Thomas 14.2 models including Parabolic Trap and Radial Sinc', async ({
    page
  }) => {
    await page.goto('/tr/konular/yuksek-boyutlarda-limitler-ve-sureklilik');

    // 2. Parabolic Trap (Thomas Ex. 4): y = x gives f = 0.800000 (lim=0), switching to y = x^2 gives f = 1.000000 (lim=1)
    await page
      .getByRole('button', {
        name: /Thomas Örn\. 4 · Parabol Tuzağı/i
      })
      .click();
    await expect(page.getByTestId('metric-mlim-active')).toContainText(
      'f = 0,800000'
    );
    await page
      .getByRole('button', {
        name: /Parabol y = x²/i
      })
      .click();
    await expect(page.getByTestId('metric-mlim-active')).toContainText(
      'f = 1,000000'
    );
    await expect(page.getByTestId('metric-mlim-active')).toContainText(
      'lim(γ) = 1,000000'
    );

    // 3. Polar Squeeze Cubic: L = 0, uniform bound 3r
    await page
      .getByRole('button', {
        name: /Kutupsal Sıkıştırma Kübiği/i
      })
      .click();
    await expect(page.getByTestId('metric-mlim-verdict')).toContainText(
      'L = 0,000000'
    );
    await expect(page.getByTestId('metric-mlim-spread')).toContainText(
      'ΔL = 0,000000'
    );

    // 4. Radial Sinc Removable: L = 1
    await page
      .getByRole('button', {
        name: /Radyal Sinc · Kaldırılabilir/i
      })
      .click();
    await expect(page.getByTestId('metric-mlim-verdict')).toContainText(
      'L = 1,000000'
    );
    await expect(page.getByTestId('metric-mlim-active')).toContainText(
      'f = 0,983803'
    );
  });

  test('updates slope m via Turkish negative decimal input (-1,00) showing f(t,-t) = -1 and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/yuksek-boyutlarda-limitler-ve-sureklilik');

    await page.getByLabel('m eğimi').fill('-1,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-mlim-active')).toContainText(
      'f = -1,000000'
    );
    await expect(page.getByTestId('metric-mlim-active')).toContainText(
      'lim(γ) = -1,000000'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-mlim-active')).toContainText(
      'f = 1,000000'
    );
  });

  test('renders AI Multidimensional Model Continuity bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/yuksek-boyutlarda-limitler-ve-sureklilik');

    await expect(
      page.getByRole('heading', {
        name: /Çok Boyutlu Model Sürekliliği, δ-Topu Dayanıklılığı/i,
        level: 2
      })
    ).toBeVisible();

    await expect(
      page.getByText(/1\. Lipschitz Sürekliliği ve Açık δ = ε\/K Garantisi/i)
    ).toBeVisible();
    await expect(
      page.getByText(/2\. Hasmane \(Adversarial\) Yönler/i)
    ).toBeVisible();
    await expect(
      page.getByText(/3\. Sürekli Bileşimler ve Aktivasyon Seçimi/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/yuksek-boyutlarda-limitler-ve-sureklilik');

    await expect(
      page.getByText(/İki-Yol Testi \(Two-Path Test\) ve Sürekli Fonksiyon Bileşimleri/i)
    ).toBeVisible();

    const opt1 = page.getByRole('button', {
      name: /Çünkü y = x² parabolik yolu boyunca f\(t, t²\) = 1 ≠ 0 elde edilir/i
    });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! y = x² konulduğunda 2x⁴/i)
    ).toBeVisible();

    const opt2 = page.getByRole('button', {
      name: /Kutupsal dönüşümle \|f\(r cos θ, r sin θ\)\| = 3r\|cos²θ sin θ\| ≤ 3r → 0/i
    });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! θ'dan bağımsız \|f\| ≤ 3r üst sınırı/i)
    ).toBeVisible();

    const opt3 = page.getByRole('button', {
      name: /^f\(0, 0\) = 1$/i
    });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! u = r² → 0⁺ iken sin\(u\)\/u → 1/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/yuksek-boyutlarda-limitler-ve-sureklilik');

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def parabolic_trap')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function parabolicTrap')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('double parabolic_trap')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn parabolic_trap')).toBeVisible();
  });

  test('renders English route (/en/topics/limits-and-continuity-in-higher-dimensions) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/limits-and-continuity-in-higher-dimensions');

    await expect(
      page.getByRole('heading', {
        name: /Limits and Continuity in Higher Dimensions/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-mlim-verdict')).toContainText(
      'Does Not Exist (DNE)'
    );
    await expect(page.getByTestId('metric-mlim-active')).toContainText(
      'f = 1.000000'
    );
    await expect(page.getByTestId('metric-mlim-spread')).toContainText(
      'ΔL = 1.000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
