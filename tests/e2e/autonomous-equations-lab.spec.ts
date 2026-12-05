import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 9.4 Otonom Denklemlerin Grafik Çözümleri Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/otonom-denklemlerin-grafik-cozumleri');

    await expect(page).toHaveTitle(/9\.4 Otonom Denklemlerin Grafik Çözümleri/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Otonom Denklemlerin Grafik Çözümleri'
    );

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas 13e §9.4 (s. 556–562)');
    await expect(page.locator('body')).toContainText('Faz Doğrusu, Denge Noktaları & Kararlılık');
    await expect(page.locator('body')).toContainText('Geliştirici: Kenan AY');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Otonom Denklemlerin Grafik Çözümleri ve Faz Çizgisi/ })
    ).toBeVisible();

    // Default golden case: Verhulst Logistic (r=1.0, K=100, y0=20)
    await expect(page.locator('body')).toContainText('y* = 0');
    await expect(page.locator('body')).toContainText('y* = 100');
    await expect(page.locator('body')).toContainText('Büküm: y = 50');
  });

  test('parametre sürgüleri ve sıfırlama butonu çalışır', async ({ page }) => {
    await page.goto('/tr/konular/otonom-denklemlerin-grafik-cozumleri');

    const sliders = page.getByRole('slider');
    const firstSlider = sliders.first();
    await expect(firstSlider).toBeVisible();

    // Change y0
    await firstSlider.fill('35');
    await expect(page.locator('body')).toContainText('35.0');

    // Reset button exists and resets
    const resetBtn = page.getByRole('button', { name: /Varsayılanlara Sıfırla/i });
    await expect(resetBtn).toBeVisible();
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('y* = 100');
  });

  test('kanonik model değişimi (Allee, Limit Hız, Kübik Yarı-Kararlı) çalışır', async ({ page }) => {
    await page.goto('/tr/konular/otonom-denklemlerin-grafik-cozumleri');

    // Switch to Allee Threshold
    await page.getByRole('button', { name: /Allee Kritik Eşik/ }).click();
    await expect(page.locator('body')).toContainText('y* = 30'); // Threshold
    await expect(page.locator('body')).toContainText('y* = 100'); // Capacity

    // Switch to Terminal Velocity
    await page.getByRole('button', { name: /Hava Direnci ve Limit Hız/ }).click();
    await expect(page.locator('body')).toContainText('y* = 10');

    // Switch to Cubic Semi-Stable
    await page.getByRole('button', { name: /Kübik Yarı-Kararlı/ }).click();
    await expect(page.locator('body')).toContainText('y* = 2');
    await expect(page.locator('body')).toContainText('Yarı-Kararlı');
  });

  test('yapay zekâ optimizasyon manzarası köprü kartı görünür', async ({ page }) => {
    await page.goto('/tr/konular/otonom-denklemlerin-grafik-cozumleri');

    await expect(
      page.getByRole('heading', { level: 2, name: /Gradyan Akışı \(Gradient Flow\), Çekiciler \(Attractors\)/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Continuous Optimization');
    await expect(page.locator('body')).toContainText('Attractor Dynamics');
    await expect(page.locator('body')).toContainText('dθ/dt = -∇L(θ)');
  });

  test('15 katmanlı ders, 3 öğrenci tuzağı ve kavramsal quiz etkileşimi çalışır', async ({ page }) => {
    await page.goto('/tr/konular/otonom-denklemlerin-grafik-cozumleri');

    await expect(
      page.getByRole('heading', { level: 2, name: /Otonom Diferansiyel Denklemler: Faz Doğrusu, Kararlılık ve Nitel Analiz/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('En Sık Yapılan 3 Öğrenci Tuzağı');
    await expect(page.locator('body')).toContainText('Tuzak 1: Faz Doğrusundaki Okları Zaman Yönü Sanmak');

    // Quiz Question 1: Click correct option B
    const q1Option = page.getByRole('button', { name: /Asimptotik Kararlıdır \(Sink\), çünkü f'\(K\) = -r < 0/ });
    await q1Option.click();

    await expect(page.locator('body')).toContainText('✓ Doğru!');
  });

  test('çok dilli kod sekmeleri 4 dilde kod gösterir ve Kenan AY atfı içerir', async ({ page }) => {
    await page.goto('/tr/konular/otonom-denklemlerin-grafik-cozumleri');

    await expect(page.getByRole('tab', { name: 'Python' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'TypeScript' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'C++17' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Rust' })).toBeVisible();

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre code')).toContainText('solve_logistic');
    await expect(page.locator('pre code')).toContainText('Kenan AY');
    await expect(page.locator('pre code')).toContainText('64.8816');
  });

  test('EN rotası render edilir ve axe-core erişilebilirlik taramasında 0 ihlal verir', async ({ page }) => {
    await page.goto('/en/topics/graphical-solutions-of-autonomous-equations');

    await expect(page).toHaveTitle(/9\.4 Graphical Solutions of Autonomous Equations/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Graphical Solutions of Autonomous Equations'
    );

    await expect(page.locator('body')).toContainText('Continuous Optimization');

    // Accessibility scan with axe-core
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
