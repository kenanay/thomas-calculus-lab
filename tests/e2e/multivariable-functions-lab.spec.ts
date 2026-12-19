import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.1 Functions of Several Variables Lab (PDR-001)', () => {
  test('renders Turkish default route (/tr/konular/cok-degiskenli-fonksiyonlar) with Thomas Ex. 4 paraboloid values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-fonksiyonlar');

    await expect(
      page.getByRole('heading', {
        name: /Çok Değişkenli Fonksiyonlar/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-multivar-z')).toContainText(
      'z = 75,000000'
    );
    await expect(page.getByTestId('metric-multivar-domain')).toContainText(
      'İç Nokta'
    );
    await expect(page.getByTestId('metric-multivar-contour')).toContainText(
      'R(c) = 5,0000'
    );
    await expect(page.getByTestId('metric-multivar-margin')).toContainText(
      'r = 5,000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Thomas 14.1 models including open/closed domain checks', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-fonksiyonlar');

    // 2. Closed Disk Hemisphere
    await page
      .getByRole('button', {
        name: /Kapalı Disk · Yarım Küre/i
      })
      .click();
    await expect(page.getByTestId('metric-multivar-z')).toContainText(
      'z = 4,000000'
    );
    await expect(page.getByTestId('metric-multivar-domain')).toContainText(
      'Kapalı · Sınırlı Disk'
    );
    await expect(page.getByTestId('metric-multivar-margin')).toContainText(
      'd(∂D) = 2,0000'
    );

    // 3. Hyperbolic Saddle Surface
    await page
      .getByRole('button', {
        name: /Eyer Yüzeyi/i
      })
      .click();
    await expect(page.getByTestId('metric-multivar-z')).toContainText(
      'z = 3,000000'
    );
    await expect(page.getByTestId('metric-multivar-contour')).toContainText(
      'Hiperbolik kontur'
    );

    // 4. Open Exterior Logarithm
    await page
      .getByRole('button', {
        name: /Açık Dış Bölge · Logaritma/i
      })
      .click();
    await expect(page.getByTestId('metric-multivar-z')).toContainText(
      'z = 1,609438'
    );
    await expect(page.getByTestId('metric-multivar-margin')).toContainText(
      'd(∂D) = 1,0000'
    );
  });

  test('detects outside-domain point via Turkish decimal input (4,00; 4,00) on closed disk hemisphere and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-fonksiyonlar');

    await page
      .getByRole('button', {
        name: /Kapalı Disk · Yarım Küre/i
      })
      .click();

    await page.getByLabel('x değeri').fill('4,00');
    await page.getByLabel('y değeri').fill('4,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-multivar-z')).toContainText(
      'Tanımsız (Dışında)'
    );
    await expect(page.getByTestId('metric-multivar-domain')).toContainText(
      'Tanım Kümesi Dışı'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-multivar-z')).toContainText(
      'z = 4,000000'
    );
  });

  test('renders AI Two-Parameter Loss Landscape bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-fonksiyonlar');

    await expect(
      page.getByRole('heading', {
        name: /İki Parametreli Kayıp Yüzeyi L\(w₁, w₂\)/i,
        level: 2
      })
    ).toBeVisible();

    await expect(
      page.getByText(/1\. Eş-Kayıp Konturları ve Vadi Kondisyonu/i)
    ).toBeVisible();
    await expect(
      page.getByText(/2\. Hiperbolik Konturlar ve Eyer Noktası Tuzakları/i)
    ).toBeVisible();
    await expect(
      page.getByText(/3\. Kapalı\/Açık Ağırlık Kısıt Bölgeleri/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-fonksiyonlar');

    await expect(
      page.getByText(/Üç Değişkenli Fonksiyonlarda Eşdeğer Yüzeyler/i)
    ).toBeVisible();

    const opt1 = page.getByRole('button', {
      name: /c = 75 seviyesinde merkezi orijin, yarıçapı R = 5 olan çember/i
    });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! f\(3, 4\) = 100 - 9 - 16 = 75/i)
    ).toBeVisible();

    const opt2 = page.getByRole('button', {
      name: /Açık ve sınırsız \(r > 2 dış bölgesi; r = 2 sınırı hariç\)/i
    });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! Logaritma argümanı kesin pozitif/i)
    ).toBeVisible();

    const opt3 = page.getByRole('button', {
      name: /Orijin merkezli ve c yarıçaplı eşmerkezli küreler/i
    });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! √\(x² \+ y² \+ z²\) = c denklemi/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-fonksiyonlar');

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def eval_paraboloid')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function evalParaboloid')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('SurfaceEval eval_paraboloid')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn eval_paraboloid')).toBeVisible();
  });

  test('renders English route (/en/topics/functions-of-several-variables) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/functions-of-several-variables');

    await expect(
      page.getByRole('heading', {
        name: /Functions of Several Variables/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-multivar-z')).toContainText(
      'z = 75.000000'
    );
    await expect(page.getByTestId('metric-multivar-domain')).toContainText(
      'Interior Point'
    );
    await expect(page.getByTestId('metric-multivar-contour')).toContainText(
      'R(c) = 5.0000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
