import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 15.1 Double and Iterated Integrals over Rectangles Lab (MLI-001)', () => {
  test('renders Turkish default route (/tr/konular/dikdortgenler-uzerinde-cift-integraller) with golden paraboloid values (48, 48.25) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgenler-uzerinde-cift-integraller');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Dikdörtgenler Üzerinde Çift ve Tekrarlı İntegraller/i
      })
    ).toBeVisible();

    await expect(page.getByText('48,000000').first()).toBeVisible();
    await expect(page.getByText('48,250000').first()).toBeVisible();
    await expect(page.getByText('12,000000').first()).toBeVisible();
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('swaps Fubini order (dy dx <-> dx dy), changes sample rule, and switches all 4 models', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgenler-uzerinde-cift-integraller');

    // Swap to dx dy order: B(y=1) = 88/3 - 4 = 76/3 = 25.333333, exact still 48
    const dxDyBtn = page.getByRole('button', { name: /Sıra: ∫∫ f dx dy/i });
    await dxDyBtn.click();
    await expect(dxDyBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText('25,333333').first()).toBeVisible();
    await expect(page.getByText('48,000000').first()).toBeVisible();

    // Switch sample rule to lower-left (214 * 0.25 = 53.500000)
    await page.getByRole('button', { name: /^Alt-Sol$/i }).click();
    await expect(page.getByText('53,500000').first()).toBeVisible();

    // Switch to Signed Fubini model
    await page
      .getByRole('button', { name: /Thomas Örnek 2 · İşaretli Fubini/i })
      .click();
    await expect(page.getByText('4,000000').first()).toBeVisible();

    // Switch to Separable Trig Surface
    await page
      .getByRole('button', { name: /Ayrılabilir Trigonometrik Yüzey/i })
      .click();
    await expect(page.getByText('6,934802').first()).toBeVisible();

    // Switch to AI 2D Probability Density
    await page
      .getByRole('button', { name: /AI 2B Olasılık Yoğunluğu/i })
      .click();
    await expect(page.getByText('0,373823').first()).toBeVisible();
  });

  test('applies Turkish comma decimal slice position (0,00 -> A(0) = 26,666667) and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgenler-uzerinde-cift-integraller');

    await page.getByLabel(/Dilim konumu x \(Türkçe ondalık\)/i).fill('0,00');
    await page.getByRole('button', { name: /Dilimi Uygula/i }).click();

    await expect(page.getByText('26,666667').first()).toBeVisible();

    await page.getByRole('button', { name: /^Sıfırla$/i }).click();
    await expect(page.getByText('24,666667').first()).toBeVisible();
  });

  test('renders AI 2D Density & Marginalization bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgenler-uzerinde-cift-integraller');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /2B Olasılık Yoğunlukları, Bölüşüm Fonksiyonu Z ve Marjinalleştirme/i
      })
    ).toBeVisible();
    await expect(page.getByText(/Z = ∬_R p̃\(x, y\) dx dy/)).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgenler-uzerinde-cift-integraller');

    await expect(page.getByText('#15')).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /Sık Yapılan 3 Kavramsal Hata/i })
    ).toBeVisible();

    await page.getByRole('button', { name: /^48$/ }).click();
    await expect(
      page.getByText(/Doğru! İç dy integrali A\(x\) = 80\/3 - 2x²/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/dikdortgenler-uzerinde-cift-integraller');

    await expect(page.getByText(/def midpoint_2d/)).toBeVisible();

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.getByText(/function midpoint2D/)).toBeVisible();

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(page.getByText(/double midpoint_2d/)).toBeVisible();

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.getByText(/fn midpoint_2d/)).toBeVisible();
  });

  test('renders English route (/en/topics/double-and-iterated-integrals-over-rectangles) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/double-and-iterated-integrals-over-rectangles');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Double and Iterated Integrals over Rectangles/i
      })
    ).toBeVisible();

    await expect(page.getByText('48.000000').first()).toBeVisible();
    await expect(page.getByText('48.250000').first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
