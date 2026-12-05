import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 10.3 İntegral Testi (The Integral Test) Laboratuvarı', () => {
  test('TR sayfası başlık, stüdyo ve varsayılan p-Serisi (p=2, n=10) Altın Değerlerini doğrular', async ({
    page,
  }) => {
    await page.goto('/tr/konular/integral-testi');

    await expect(
      page.getByRole('heading', { level: 1, name: 'İntegral Testi' })
    ).toBeVisible();
    await expect(page.locator('body')).toContainText('Thomas 13e §10.3');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Golden values for p-Series (p = 2.0, n = 10 — Thomas Example 6)
    await expect(page.locator('body')).toContainText('I = 1.0000');
    await expect(page.locator('body')).toContainText('s_10 = 1.5498');
    await expect(page.locator('body')).toContainText('[0.0909, 0.1000]');
    await expect(page.locator('body')).toContainText('1.6407 ≤ S ≤ 1.6498');
  });

  test('parametre sürgüleri ve sıfırlama butonu çalışır', async ({ page }) => {
    await page.goto('/tr/konular/integral-testi');

    const stepSlider = page.getByLabel(/Kısmi Toplam Terim Sayısı n/i);
    await expect(stepSlider).toBeVisible();
    await stepSlider.fill('15');
    await expect(page.locator('body')).toContainText('n = 15');

    const resetBtn = page.getByRole('button', { name: /Varsayılanlara Sıfırla/i });
    await expect(resetBtn).toBeVisible();
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('n = 10');
  });

  test('kanonik model değişimi (Arktanjant, Logaritmik, Üstel Sönümlü) çalışır', async ({
    page,
  }) => {
    await page.goto('/tr/konular/integral-testi');

    // Switch to Arctangent Series
    await page.getByRole('button', { name: /Teorem 9 \/ Arktanjant Kuyruk İntegrali/ }).click();
    await expect(page.locator('body')).toContainText('I = 0.7854');

    // Switch to Logarithmic Series
    await page.getByRole('button', { name: /Teorem 9 \/ ln\(ln x\) Iraksaması/ }).click();
    await expect(page.locator('body')).toContainText('I = ∞ (Iraksak)');
    await expect(page.locator('body')).toContainText('Teorem 9: Seri Iraksak!');

    // Switch to Exponentially Damped Series
    await page.getByRole('button', { name: /Teorem 9 \/ Kısmi İntegrasyon Kuyruğu/ }).click();
    await expect(page.locator('body')).toContainText('I = 0.7358');
  });

  test('yapay zekâ Robbins–Monro SGD ve Power-Law kuyruk köprü kartı görünür', async ({
    page,
  }) => {
    await page.goto('/tr/konular/integral-testi');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Robbins–Monro SGD Öğrenme Oranı Teoremi/,
      })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Stochastic Gradient Descent');
    await expect(page.locator('body')).toContainText('Power-Law');
  });

  test('15 katmanlı ders, 3 öğrenci tuzağı ve kavramsal quiz etkileşimi çalışır', async ({
    page,
  }) => {
    await page.goto('/tr/konular/integral-testi');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /İntegral Testi \(Teorem 9\), p-Serileri ve Kalan Kestirimi Kıskacı/,
      })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Tuzak 1');
    await expect(page.locator('body')).toContainText('Tuzak 2');
    await expect(page.locator('body')).toContainText('Tuzak 3');

    // Answer quiz question 1 correctly: C) ∑ 1 / (n·√n) = ∑ 1 / n^(1.5)
    await page.getByRole('button', { name: 'C) ∑ 1 / (n·√n) = ∑ 1 / n^(1.5)' }).click();
    await expect(page.locator('body')).toContainText(
      'Doğru! ∑ 1 / n^p serisi yalnız ve yalnız p > 1 olduğunda yakınsar'
    );
  });

  test('çok dilli kod sekmeleri 4 dilde kod gösterir ve Kenan AY atfı içerir', async ({
    page,
  }) => {
    await page.goto('/tr/konular/integral-testi');

    await expect(page.getByRole('tab', { name: 'Python 3' })).toBeVisible();
    await expect(page.locator('body')).toContainText('integral_test_solver.py');

    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.locator('body')).toContainText('integralTestSolver.ts');

    await page.getByRole('tab', { name: 'C++17' }).click();
    await expect(page.locator('body')).toContainText('integral_test_solver.cpp');

    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('body')).toContainText('integral_test_solver.rs');
    await expect(page.locator('body')).toContainText('Author: Kenan AY');
  });

  test('EN rotası render edilir ve axe-core erişilebilirlik taramasında 0 ihlal verir', async ({
    page,
  }) => {
    await page.goto('/en/topics/the-integral-test');

    await expect(
      page.getByRole('heading', { level: 1, name: 'The Integral Test' })
    ).toBeVisible();
    await expect(page.locator('body')).toContainText('Developer: Kenan AY');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

