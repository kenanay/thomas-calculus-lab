import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.10 Partial Derivatives with Constrained Variables Lab (PDR-010)', () => {
  test('renders Turkish default route (/tr/konular/kisitli-degiskenlerle-kismi-turevler) with golden paraboloid values (44, 0, 4, -1) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/kisitli-degiskenlerle-kismi-turevler');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Kısıtlı Değişkenlerle Kısmi Türevler/i
      })
    ).toBeVisible();

    await expect(page.getByText('44,000000').first()).toBeVisible();
    await expect(page.getByText('0,000000').first()).toBeVisible();
    await expect(page.getByText('4,000000').first()).toBeVisible();
    await expect(page.getByText('-1,000000').first()).toBeVisible();
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('switches held-fixed variable mode (y-fixed vs z-fixed) and all 4 canonical models including AI Implicit Hypergradient', async ({
    page
  }) => {
    await page.goto('/tr/konular/kisitli-degiskenlerle-kismi-turevler');

    // Toggle to z-fixed mode
    const zFixedBtn = page.getByRole('button', { name: /z Sabit \(y bağımlı\)/i });
    await zFixedBtn.click();
    await expect(zFixedBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText('(∂w/∂x)_z = 0,000000')).toBeVisible();

    // Switch to Sphere constraint
    await page.getByRole('button', { name: /Thomas Örnek 2 · Küre/i }).click();
    await expect(page.getByText('-3,000000').first()).toBeVisible();

    // Switch to Ideal Gas
    await page.getByRole('button', { name: /İdeal Gaz \(PV = T\)/i }).click();
    await expect(page.getByText('5,000000').first()).toBeVisible();
    await expect(page.getByText('-2,500000').first()).toBeVisible();

    // Switch to AI Implicit Hypergradient (naive +0.20 vs true -0.55!)
    await page.getByRole('button', { name: /AI Kapalı Hipergradyan/i }).click();
    await expect(page.getByText('-0,550000').first()).toBeVisible();
    await expect(page.getByText('0,200000').first()).toBeVisible();
  });

  test('applies Turkish comma decimal coordinates (1,00; 1,00 -> (dw/dx)_y = 10,000000) and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/kisitli-degiskenlerle-kismi-turevler');

    await page.getByLabel(/x \(Türkçe ondalık\)/i).fill('1,00');
    await page.getByLabel(/y \(Türkçe ondalık\)/i).fill('1,00');
    await page.getByRole('button', { name: /Noktayı Uygula/i }).click();

    await expect(page.getByText('10,000000').first()).toBeVisible();

    await page.getByRole('button', { name: /^Sıfırla$/i }).click();
    await expect(page.getByText('44,000000').first()).toBeVisible();
  });

  test('renders AI Implicit Sensitivity Under Constraints bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/kisitli-degiskenlerle-kismi-turevler');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Kısıt Altında Kapalı Duyarlılık: Hipergradyanlar, DEQ ve OptNet/i
      })
    ).toBeVisible();
    await expect(page.getByText(/O\(1\) memory, no unrolling/)).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/kisitli-degiskenlerle-kismi-turevler');

    await expect(page.getByText('#15')).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /Sık Yapılan 3 Kavramsal Hata/i })
    ).toBeVisible();

    await page.getByRole('button', { name: '44 ve 0' }).click();
    await expect(
      page.getByText(/Doğru! y sabitken w = x² \+ y² \+ \(x² \+ y²\)²/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/kisitli-degiskenlerle-kismi-turevler');

    await expect(page.getByText(/def report\(name: str/)).toBeVisible();

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.getByText(/const dzDxY = -gx \/ gz/)).toBeVisible();

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(page.getByText(/double dz_dx_y = -gx \/ gz/)).toBeVisible();

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.getByText(/let dz_dx_y = -gx \/ gz/)).toBeVisible();
  });

  test('renders English route (/en/topics/partial-derivatives-with-constrained-variables) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/partial-derivatives-with-constrained-variables');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Partial Derivatives with Constrained Variables/i
      })
    ).toBeVisible();

    await expect(page.getByText('44.000000').first()).toBeVisible();
    await expect(page.getByText('0.000000').first()).toBeVisible();
    await expect(page.getByText('-1.000000').first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
