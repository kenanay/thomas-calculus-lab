import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.4 Multivariable Chain Rule Lab (PDR-004)', () => {
  test('renders Turkish default route (/tr/konular/cok-degiskenli-zincir-kurali) with Thomas Ex. 1 branch values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-zincir-kurali');

    await expect(
      page.getByRole('heading', {
        name: /^Çok Değişkenli Zincir Kuralı$/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-mchain-output')).toContainText(
      'w = 0,420735'
    );
    await expect(page.getByTestId('metric-mchain-total')).toContainText(
      'dw/dt = 0,540302'
    );
    await expect(page.getByTestId('metric-mchain-branches')).toContainText(
      'Σ = 0,540302'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Thomas 14.4 models including 3-Branch Helix and ResNet Backprop', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-zincir-kurali');

    // 2. Thomas Ex. 2 · 3-Branch Helix
    await page
      .getByRole('button', {
        name: /Thomas Örn\. 2 · 3 Dallı Helis/i
      })
      .click();
    await expect(page.getByTestId('metric-mchain-output')).toContainText(
      '3 ara dal'
    );
    await expect(page.getByTestId('metric-mchain-total')).toContainText(
      'dw/dt = 1,540302'
    );

    // 3. Polar 2-Input Tree
    await page
      .getByRole('button', {
        name: /Kutupsal 2 Girdili Ağaç/i
      })
      .click();
    await expect(page.getByTestId('metric-mchain-secondary')).toContainText(
      '∂w/∂v = 6,731768'
    );

    // 4. AI ResNet Residual Block Backprop
    await page
      .getByRole('button', {
        name: /AI ResNet Artık Blok/i
      })
      .click();
    await expect(page.getByTestId('metric-mchain-output')).toContainText(
      'L = 0,028419'
    );
    await expect(page.getByTestId('metric-mchain-total')).toContainText(
      'dL/dt = -0,338530'
    );
  });

  test('updates parameter t via Turkish decimal input (0,00 -> dw/dt = 1,000000) and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-zincir-kurali');

    await page.getByLabel('Birincil değer').fill('0,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-mchain-output')).toContainText(
      'w = 0,000000'
    );
    await expect(page.getByTestId('metric-mchain-total')).toContainText(
      'dw/dt = 1,000000'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-mchain-total')).toContainText(
      'dw/dt = 0,540302'
    );
  });

  test('renders AI Backpropagation & Computation Graphs bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-zincir-kurali');

    await expect(
      page.getByRole('heading', {
        name: /Geriye Yayılım \(Backpropagation\), Artık Bloklar ve Hesaplama Çizgeleri/i,
        level: 2
      })
    ).toBeVisible();

    await expect(
      page.getByText(/1\. İleri Geçiş \(Forward\) \+ Geri Geçiş/i)
    ).toBeVisible();
    await expect(
      page.getByText(/2\. ResNet Skip Bağlantıları ve Kaybolmayan Gradyanlar/i)
    ).toBeVisible();
    await expect(
      page.getByText(/3\. Neden Ters Mod \(Reverse Mode \/ VJP\)\?/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-zincir-kurali');

    await expect(
      page.getByText(/Kapalı Fonksiyon Türevi Formülü \(dy\/dx = -F_x \/ F_y\)/i)
    ).toBeVisible();

    const opt1 = page.getByRole('button', {
      name: /cos²t - sin²t = cos\(2t\)/i
    });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! w_x x_t = y\(-sin t\)/i)
    ).toBeVisible();

    const opt2 = page.getByRole('button', {
      name: /-F_x \/ F_y = -\(3x² - 9y\)\/\(3y² - 9x\)/i
    });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! F_x \+ F_y\(dy\/dx\) = 0 eşitliğinden/i)
    ).toBeVisible();

    const opt3 = page.getByRole('button', {
      name: /Çünkü t değişkeni L'yi hem a hem b ara düğümleri üzerinden etkiler/i
    });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! Çok değişkenli zincir kuralı gereği/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-zincir-kurali');

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def eval_residual_backprop')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function evalResidualBackprop')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(
      page.getByText('ChainMetrics eval_residual_backprop')
    ).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn eval_residual_backprop')).toBeVisible();
  });

  test('renders English route (/en/topics/multivariable-chain-rule) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/multivariable-chain-rule');

    await expect(
      page.getByRole('heading', {
        name: /The Chain Rule \(Multivariable\)/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-mchain-output')).toContainText(
      'w = 0.420735'
    );
    await expect(page.getByTestId('metric-mchain-total')).toContainText(
      'dw/dt = 0.540302'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
