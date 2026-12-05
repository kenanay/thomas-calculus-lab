import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 13.2 Vector Integrals & Projectile Motion Lab (VVF-002)', () => {
  test('renders Turkish default route with golden Ideal 45° projectile values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/vektor-fonksiyonlarinin-integralleri-ve-egik-atis'
    );

    await expect(
      page.getByRole('heading', {
        name: /Vektör Fonksiyonlarının İntegralleri ve Eğik Atış Hareketi/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-projectile-position')).toContainText(
      'r(t) = ⟨14,1421; 0,0000; 9,2421⟩'
    );
    await expect(page.getByTestId('metric-projectile-velocity')).toContainText(
      '|v(t)| = 14,793720'
    );
    await expect(page.getByTestId('metric-projectile-peak')).toContainText(
      'z_max = 10,204082 m'
    );
    await expect(page.getByTestId('metric-projectile-range')).toContainText(
      'R = 40,816327 m'
    );
    await expect(page.getByTestId('metric-projectile-range')).toContainText(
      'T_flight = 2,886150 s'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Thomas 13.2 models', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/vektor-fonksiyonlarinin-integralleri-ve-egik-atis'
    );

    // 2. Elevated Cliff Launch
    await page
      .getByRole('button', {
        name: /2\. Yüksek Platform \/ Falezden Atış/i
      })
      .click();
    await expect(page.getByTestId('metric-projectile-position')).toContainText(
      'r(t) = ⟨21,6506; 0,0000; 22,6000⟩'
    );
    await expect(page.getByTestId('metric-projectile-peak')).toContainText(
      'z_max = 22,971939 m'
    );
    await expect(page.getByTestId('metric-projectile-range')).toContainText(
      'R = 74,493860 m'
    );

    // 3. Crosswind 3D Projectile
    await page
      .getByRole('button', {
        name: /3\. 3B Yan Rüzgârlı Eğik Atış/i
      })
      .click();
    await expect(page.getByTestId('metric-projectile-position')).toContainText(
      'r(t) = ⟨14,1421; 1,0000; 9,2421⟩'
    );
    await expect(page.getByTestId('metric-projectile-velocity')).toContainText(
      '|v(t)| = 14,928300'
    );

    // 4. General Vector Integral IVP
    await page
      .getByRole('button', {
        name: /4\. Genel Vektör İntegrali IVP/i
      })
      .click();
    await expect(page.getByTestId('metric-projectile-position')).toContainText(
      'r(t) = ⟨3,0000; 1,8388; 9,8000⟩'
    );
    await expect(page.getByTestId('metric-projectile-peak')).toContainText(
      'z_max = 11,025000 m'
    );
    await expect(page.getByTestId('metric-projectile-range')).toContainText(
      'T_flight = 3,000000 s'
    );
  });

  test('updates flight time t via Turkish decimal input and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/vektor-fonksiyonlarinin-integralleri-ve-egik-atis'
    );

    const input = page.getByLabel(/Uçuş zamanı parametresi t sayısal girdisi/i);
    await input.fill('2,00');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-projectile-position')).toContainText(
      'r(t) = ⟨28,2843; 0,0000; 8,6843⟩'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-projectile-position')).toContainText(
      'r(t) = ⟨14,1421; 0,0000; 9,2421⟩'
    );
  });

  test('renders AI Physics Engines & IMU Dead Reckoning bridge card', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/vektor-fonksiyonlarinin-integralleri-ve-egik-atis'
    );

    await expect(
      page.getByRole('heading', {
        name: /Fizik Motorları, Sayısal İntegrasyon ve IMU Ölü Hesaplama/i
      })
    ).toBeVisible();

    await expect(
      page.getByText(/1\. Fizik Motorlarında Semi-Implicit Euler ve RK4/i)
    ).toBeVisible();
    await expect(
      page.getByText(/2\. Diferansiyellenebilir Fizik ve Yörünge Optimizasyonu/i)
    ).toBeVisible();
    await expect(
      page.getByText(/3\. IMU İvmeölçerde Çift İntegral Kayması/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/vektor-fonksiyonlarinin-integralleri-ve-egik-atis'
    );

    await expect(
      page.getByText(/İdeal Eğik Atış Maksimum Menzil Teoremi \(45°\)/i)
    ).toBeVisible();

    const opt1 = page.getByRole('button', {
      name: /z_max ≈ 10,2041 m ve R ≈ 40,8163 m/i
    });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! z_max =/i)).toBeVisible();

    const opt2 = page.getByRole('button', {
      name: /⟨3; 4\(1 - cos 1\); 9,8⟩/i
    });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! İki kez integre edildiğinde/i)).toBeVisible();

    const opt3 = page.getByRole('button', {
      name: /ikinci derece denkleminin pozitif kökü çözülerek/i
    });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/Doğru! Yükseklik z₀ > 0 olduğunda/i)).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/vektor-fonksiyonlarinin-integralleri-ve-egik-atis'
    );

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def eval_projectile')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function evalProjectile')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('struct ProjectileOut')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn eval_projectile')).toBeVisible();
  });

  test('renders English route with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto(
      '/en/topics/integrals-of-vector-functions-and-projectile-motion'
    );

    await expect(
      page.getByRole('heading', {
        name: /Integrals of Vector Functions; Projectile Motion/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-projectile-position')).toContainText(
      'r(t) = ⟨14.1421; 0.0000; 9.2421⟩'
    );
    await expect(page.getByTestId('metric-projectile-velocity')).toContainText(
      '|v(t)| = 14.793720'
    );
    await expect(page.getByTestId('metric-projectile-peak')).toContainText(
      'z_max = 10.204082 m'
    );
    await expect(page.getByTestId('metric-projectile-range')).toContainText(
      'R = 40.816327 m'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
