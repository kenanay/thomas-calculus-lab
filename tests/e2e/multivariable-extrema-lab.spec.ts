import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.7 Extreme Values and Saddle Points Lab (PDR-007)', () => {
  test('renders Turkish default route (/tr/konular/cok-degiskenli-ekstremum-ve-eyer-noktalari) with golden cubic minimum (1, 1) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-ekstremum-ve-eyer-noktalari');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Ekstremum Değerler ve Eyer Noktaları/i
      })
    ).toBeVisible();

    await expect(page.getByText('-1,000000').first()).toBeVisible();
    await expect(page.getByText('27,000000').first()).toBeVisible();
    await expect(
      page.getByText(/Yerel Minimum \(D > 0, f_xx > 0\)/i).first()
    ).toBeVisible();
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('snaps between critical points (Min -> Saddle) and switches all 4 models', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-ekstremum-ve-eyer-noktalari');

    // Snap to (0, 0) Saddle on Cubic surface
    await page.getByRole('button', { name: /\(0,0, 0,0\) · Eyer/i }).click();
    await expect(page.getByText('-9,000000').first()).toBeVisible();
    await expect(page.getByText(/Eyer Noktası \(D < 0\)/i).first()).toBeVisible();

    // Switch to Thomas Example 3 Max
    await page
      .getByRole('button', { name: /Thomas Örnek 3 · Maksimum/i })
      .click();
    await expect(page.getByText('8,000000').first()).toBeVisible();
    await expect(page.getByText('3,000000').first()).toBeVisible();
    await expect(
      page.getByText(/Yerel Maksimum \(D > 0, f_xx < 0\)/i).first()
    ).toBeVisible();

    // Switch to AI Double-Well Saddle
    await page
      .getByRole('button', { name: /AI Çift Çukur Eyer Yüzeyi/i })
      .click();
    await expect(page.getByText('-1,000000').first()).toBeVisible();
    await expect(page.getByText('-0,250000').first()).toBeVisible();

    // Switch to D = 0 Inconclusive Bowl
    await page.getByRole('button', { name: /D = 0 Kararsız Çanak/i }).click();
    await expect(
      page.getByText(/Test Kararsız \(D = 0\)/i).first()
    ).toBeVisible();
  });

  test('applies Turkish comma decimal coordinates (0,50; 0,50 -> Not Critical) and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-ekstremum-ve-eyer-noktalari');

    await page.getByLabel(/x \(Türkçe ondalık\)/i).fill('0,50');
    await page.getByLabel(/y \(Türkçe ondalık\)/i).fill('0,50');
    await page.getByRole('button', { name: /Noktayı Uygula/i }).click();

    await expect(
      page.getByText(/Kritik Nokta Değil \(∇f ≠ 0\)/i).first()
    ).toBeVisible();

    await page.getByRole('button', { name: /^Sıfırla$/i }).click();
    await expect(page.getByText('27,000000').first()).toBeVisible();
  });

  test('renders AI Loss Landscape Saddle Points bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-ekstremum-ve-eyer-noktalari');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Kayıp Yüzeyi Eyer Noktaları \(Loss Landscape Saddle Points\)/i
      })
    ).toBeVisible();
    await expect(
      page.getByText(/Strict Saddle Point/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-ekstremum-ve-eyer-noktalari');

    await expect(page.getByText('#15')).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /Sık Yapılan 3 Kavramsal Hata/i })
    ).toBeVisible();

    await page
      .getByRole('button', {
        name: /Yerel maksimumdur \(D = 3 > 0 ve f_xx < 0\)/i
      })
      .click();
    await expect(
      page.getByText(/Doğru! D = \(-2\)\(-2\) - 1² = 3 > 0/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/cok-degiskenli-ekstremum-ve-eyer-noktalari');

    await expect(page.getByText(/def classify\(fxx: float/)).toBeVisible();

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(
      page.getByText(/function classify\(fxx: number/)
    ).toBeVisible();

    await page.getByRole('tab', { name: 'C++' }).click();
    await expect(
      page.getByText(/void report\(const char\* label/)
    ).toBeVisible();

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.getByText(/fn report\(label: &str/)).toBeVisible();
  });

  test('renders English route (/en/topics/extreme-values-and-saddle-points) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/extreme-values-and-saddle-points');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Extreme Values and Saddle Points/i
      })
    ).toBeVisible();

    await expect(page.getByText('-1.000000').first()).toBeVisible();
    await expect(page.getByText('27.000000').first()).toBeVisible();
    await expect(
      page.getByText(/Local Minimum \(D > 0, f_xx > 0\)/i).first()
    ).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
