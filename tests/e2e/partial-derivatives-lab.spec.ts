import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.3 Partial Derivatives Lab (PDR-003)', () => {
  test('renders Turkish default route (/tr/konular/kismi-turevler) with Thomas Ex. 1 partials and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/kismi-turevler');

    await expect(
      page.getByRole('heading', {
        name: /^Kısmi Türevler$/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-partial-fx')).toContainText(
      'f_x = 8,000000'
    );
    await expect(page.getByTestId('metric-partial-fy')).toContainText(
      'f_y = 4,000000'
    );
    await expect(page.getByTestId('metric-partial-clairaut')).toContainText(
      'f_xy = 3,000000'
    );
    await expect(page.getByTestId('metric-partial-laplacian')).toContainText(
      'Δf = 2,000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Thomas 14.3 models including Harmonic Laplace PDE and AI MSE Loss', async ({
    page
  }) => {
    await page.goto('/tr/konular/kismi-turevler');

    // 2. Harmonic Laplace Wave: Δf = 0,000000
    await page
      .getByRole('button', {
        name: /Harmonik Laplace Dalgası/i
      })
      .click();
    await expect(page.getByTestId('metric-partial-fx')).toContainText(
      'f_x = 0,890808'
    );
    await expect(page.getByTestId('metric-partial-fy')).toContainText(
      'f_y = -1,387351'
    );
    await expect(page.getByTestId('metric-partial-laplacian')).toContainText(
      'Δf = 0,000000'
    );
    await expect(page.getByTestId('metric-partial-laplacian')).toContainText(
      'Harmonik (Δf=0)'
    );

    // 3. Gaussian Hill
    await page
      .getByRole('button', {
        name: /Gauss Tepesi/i
      })
      .click();
    await expect(page.getByTestId('metric-partial-clairaut')).toContainText(
      '|Δ| = 0,00'
    );

    // 4. AI Per-Weight MSE Loss: f_x = 3, f_y = 14
    await page
      .getByRole('button', {
        name: /AI Ağırlık MSE Yüzeyi/i
      })
      .click();
    await expect(page.getByTestId('metric-partial-fx')).toContainText(
      'f_x = 3,000000'
    );
    await expect(page.getByTestId('metric-partial-fy')).toContainText(
      'f_y = 14,000000'
    );
    await expect(page.getByTestId('metric-partial-laplacian')).toContainText(
      'Δf = 10,000000'
    );
  });

  test('evaluates textbook point (4,00; -5,00) via Turkish decimal inputs (f_x=-7, f_y=13) and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/kismi-turevler');

    await page.getByLabel('x₀ değeri').fill('4,00');
    await page.getByLabel('y₀ değeri').fill('-5,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-partial-fx')).toContainText(
      'f_x = -7,000000'
    );
    await expect(page.getByTestId('metric-partial-fy')).toContainText(
      'f_y = 13,000000'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-partial-fx')).toContainText(
      'f_x = 8,000000'
    );
  });

  test('renders AI Per-Weight Sensitivity & Clairaut Hessian bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/kismi-turevler');

    await expect(
      page.getByRole('heading', {
        name: /Ağırlık Başına Duyarlılık \(∂L\/∂w_j\)/i,
        level: 2
      })
    ).toBeVisible();

    await expect(
      page.getByText(/1\. Ağırlık Başına Duyarlılık ve Özellik Önem Skoru/i)
    ).toBeVisible();
    await expect(
      page.getByText(/2\. Farklı Eksen Eğimleri ve Adaptif Adım/i)
    ).toBeVisible();
    await expect(
      page.getByText(/3\. Clairaut Teoremi → Simetrik Hessian/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/kismi-turevler');

    await expect(
      page.getByText(/Clairaut Karma Türev Teoremi \(f_xy = f_yx\)/i)
    ).toBeVisible();

    const opt1 = page.getByRole('button', {
      name: /f_x\(1, 2\) = 8 ve f_y\(1, 2\) = 4/i
    });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! f_x = 2x \+ 3y = 2\(1\) \+ 3\(2\) = 8/i)
    ).toBeVisible();

    const opt2 = page.getByRole('button', {
      name: /0 \(Laplace denklemini sağlayan harmonik fonksiyon\)/i
    });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! f_xx = e\^x cos y ve f_yy = -e\^x cos y/i)
    ).toBeVisible();

    const opt3 = page.getByRole('button', {
      name: /Sürekli ikinci türevler altında Hessian matrisinin simetrik/i
    });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! f_xy = f_yx eşitliği her \(i, j\)/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/kismi-turevler');

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def eval_thomas_ex1')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function evalThomasEx1')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('PartialMetrics eval_thomas_ex1')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn eval_thomas_ex1')).toBeVisible();
  });

  test('renders English route (/en/topics/partial-derivatives) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/partial-derivatives');

    await expect(
      page.getByRole('heading', {
        name: /^Partial Derivatives$/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-partial-fx')).toContainText(
      'f_x = 8.000000'
    );
    await expect(page.getByTestId('metric-partial-fy')).toContainText(
      'f_y = 4.000000'
    );
    await expect(page.getByTestId('metric-partial-clairaut')).toContainText(
      'f_xy = 3.000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
