import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 10.2 Sonsuz Seriler (Infinite Series) Laboratuvarı', () => {
  test('TR sayfası başlık, stüdyo ve varsayılan Geometrik Seri Altın Değerlerini doğrular', async ({
    page,
  }) => {
    await page.goto('/tr/konular/sonsuz-seriler');

    await expect(
      page.getByRole('heading', { level: 1, name: 'Sonsuz Seriler' })
    ).toBeVisible();
    await expect(page.locator('body')).toContainText('Thomas 13e §10.2');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Golden values for Geometric Series (a = 1.0, r = 0.5, N = 15)
    await expect(page.locator('body')).toContainText('S = 2.0000');
    await expect(page.locator('body')).toContainText('s_10 = 1.9980');
    await expect(page.locator('body')).toContainText('R_10 = 0.0020');
  });

  test('parametre sürgüleri ve sıfırlama butonu çalışır', async ({ page }) => {
    await page.goto('/tr/konular/sonsuz-seriler');

    const stepSlider = page.getByLabel(/Kısmi Toplam Adımı N/i);
    await expect(stepSlider).toBeVisible();
    await stepSlider.fill('20');
    await expect(page.locator('body')).toContainText('N = 20');

    const resetBtn = page.getByRole('button', { name: /Varsayılanlara Sıfırla/i });
    await expect(resetBtn).toBeVisible();
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('N = 15');
  });

  test('kanonik model değişimi (Teleskopik, Harmonik, Teorem 7 n. Terim Testi) çalışır', async ({
    page,
  }) => {
    await page.goto('/tr/konular/sonsuz-seriler');

    // Switch to Telescoping Series
    await page.getByRole('button', { name: /Teleskopik İptal \/ Basit Kesirler/ }).click();
    await expect(page.locator('body')).toContainText('S = 1.0000');
    await expect(page.locator('body')).toContainText('s_10 = 0.9091');

    // Switch to Harmonic Series
    await page.getByRole('button', { name: /a_n → 0 Tuzağı \/ Logaritmik Iraksama/ }).click();
    await expect(page.locator('body')).toContainText('S = ∞ (Iraksak)');
    await expect(page.locator('body')).toContainText('lim a_n = 0 (Teorem 7 Kararsız)');

    // Switch to n-th Term Divergence Test
    await page.getByRole('button', { name: /Teorem 7 \/ lim a_n ≠ 0 Iraksaması/ }).click();
    await expect(page.locator('body')).toContainText('lim a_n ≠ 0 ⟹ Kesin Iraksak!');
  });

  test('yapay zekâ pekiştirmeli öğrenme (RL) ve EMA kesme hatası köprü kartı görünür', async ({
    page,
  }) => {
    await page.goto('/tr/konular/sonsuz-seriler');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Pekiştirmeli Öğrenmede \(RL\) İndirgenmiş Ödül Serisi/,
      })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Reinforcement Learning');
    await expect(page.locator('body')).toContainText('Truncation Error');
    await expect(page.locator('body')).toContainText('Etkin Ufuk 1/(1-γ) = 2.00 adım');
  });

  test('15 katmanlı ders, 3 öğrenci tuzağı ve kavramsal quiz etkileşimi çalışır', async ({
    page,
  }) => {
    await page.goto('/tr/konular/sonsuz-seriler');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Sonsuz Seriler: Kısmi Toplamlar, Geometrik\/Teleskopik Seriler ve Teorem 7/,
      })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Tuzak 1');
    await expect(page.locator('body')).toContainText('Tuzak 2');
    await expect(page.locator('body')).toContainText('Tuzak 3');

    // Answer quiz question 1 correctly: B) S = 4.5 (9/2)
    await page.getByRole('button', { name: 'B) S = 4.5 (9/2)' }).click();
    await expect(page.locator('body')).toContainText('Doğru! |r| = 1/3 < 1 olduğundan');
  });

  test('çok dilli kod sekmeleri 4 dilde kod gösterir ve Kenan AY atfı içerir', async ({
    page,
  }) => {
    await page.goto('/tr/konular/sonsuz-seriler');

    await expect(page.getByRole('tab', { name: 'Python 3' })).toBeVisible();
    await expect(page.locator('body')).toContainText('infinite_series_solver.py');

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.locator('body')).toContainText('infiniteSeriesSolver.ts');

    await page.getByRole('tab', { name: 'C++17' }).click();
    await expect(page.locator('body')).toContainText('infinite_series_solver.cpp');

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('body')).toContainText('infinite_series_solver.rs');
    await expect(page.locator('body')).toContainText('Author: Kenan AY');
  });

  test('EN rotası render edilir ve axe-core erişilebilirlik taramasında 0 ihlal verir', async ({
    page,
  }) => {
    await page.goto('/en/topics/infinite-series');

    await expect(
      page.getByRole('heading', { level: 1, name: 'Infinite Series' })
    ).toBeVisible();
    await expect(page.locator('body')).toContainText('Developer: Kenan AY');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

