import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 10.1 Diziler (Sequences) Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Euler Dizisi Altın Değerlerini doğrular', async ({
    page,
  }) => {
    await page.goto('/tr/konular/diziler');

    await expect(page).toHaveTitle(/10\.1 Diziler/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Diziler');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas 13e §10.1 (s. 572–583)');
    await expect(page.locator('body')).toContainText(
      'ε-N Yakınsama Tüpü, Sıkıştırma & Monoton Diziler'
    );
    await expect(page.locator('body')).toContainText('Geliştirici: Kenan AY');

    // Studio Heading
    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Dizi Terimleri \{a_n\}, ε-N Yakınsama Tüpü ve Sıkıştırma Teoremi/,
      })
    ).toBeVisible();

    // Default golden case: Compound Euler sequence (x=1.0, eps=0.05 -> L=2.7183, N=27, a_20=2.6533)
    await expect(page.locator('body')).toContainText('L = 2.7183');
    await expect(page.locator('body')).toContainText('N(0.05) = 27');
    await expect(page.locator('body')).toContainText('2.6533');
  });

  test('parametre sürgüleri ve sıfırlama butonu çalışır', async ({ page }) => {
    await page.goto('/tr/konular/diziler');

    const sliders = page.getByRole('slider');
    const firstSlider = sliders.first();
    await expect(firstSlider).toBeVisible();

    // Change maxN
    await firstSlider.fill('45');
    await expect(page.locator('body')).toContainText('n_max = 45');

    // Reset button exists and resets
    const resetBtn = page.getByRole('button', { name: /Varsayılanlara Sıfırla/i });
    await expect(resetBtn).toBeVisible();
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('n_max = 35');
  });

  test('kanonik model değişimi (Sıkıştırma Teoremi, n. Kök, Babil Karekök) çalışır', async ({
    page,
  }) => {
    await page.goto('/tr/konular/diziler');

    // Switch to Sandwich Damped Cosine
    await page.getByRole('button', { name: /Teorem 2 \/ Sıkıştırma Zarflar/ }).click();
    await expect(page.locator('body')).toContainText('L = 0.0000');

    // Switch to N-th Root Sequence
    await page.getByRole('button', { name: /Teorem 4 & 5\.2 \/ L’Hôpital ve Logaritmik Limit/ }).click();
    await expect(page.locator('body')).toContainText('1.4422'); // Peak at n=3

    // Switch to Heron Recursive Square Root
    await page.getByRole('button', { name: /Özyinelemeli Dizi \/ Kuadratik Yakınsama/ }).click();
    await expect(page.locator('body')).toContainText('L = 1.4142');
  });

  test('yapay zekâ iteratif optimizasyon ve Teorem 6 köprü kartı görünür', async ({ page }) => {
    await page.goto('/tr/konular/diziler');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Monoton Kayıp Dizileri \(Teorem 6\), Öğrenme Oranı Sıkıştırması/,
      })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Iterative Convergence');
    await expect(page.locator('body')).toContainText('Monotonic Sequence Theorem');
    await expect(page.locator('body')).toContainText('θ_{n+1} = θ_n - η_n ∇L(θ_n)');
  });

  test('15 katmanlı ders, 3 öğrenci tuzağı ve kavramsal quiz etkileşimi çalışır', async ({
    page,
  }) => {
    await page.goto('/tr/konular/diziler');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Sonsuz Diziler: ε-N Yakınsama Koridoru, Sıkıştırma Teoremi ve Monoton Diziler/,
      })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('En Sık Yapılan 3 Öğrenci Tuzağı');
    await expect(page.locator('body')).toContainText(
      'Tuzak 1: (1 + 1/n)^n Dizisinde 1/n → 0 Deyip Limite 1^∞ = 1 Demek'
    );

    // Quiz Question 1: Click correct option B
    const q1Option = page.getByRole('button', {
      name: /Limit e\^x olur; x = 1 için dizi monoton artarak e ≈ 2\.7183 sayısına yakınsar/,
    });
    await q1Option.click();

    await expect(page.locator('body')).toContainText('✓ Doğru!');
  });

  test('çok dilli kod sekmeleri 4 dilde kod gösterir ve Kenan AY atfı içerir', async ({ page }) => {
    await page.goto('/tr/konular/diziler');

    await expect(page.getByRole('tab', { name: 'Python' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'TypeScript' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'C++17' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Rust' })).toBeVisible();

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre code')).toContainText('evaluate_euler_sequence');
    await expect(page.locator('pre code')).toContainText('Kenan AY');
    await expect(page.locator('pre code')).toContainText('2.6533');
  });

  test('EN rotası render edilir ve axe-core erişilebilirlik taramasında 0 ihlal verir', async ({
    page,
  }) => {
    await page.goto('/en/topics/sequences');

    await expect(page).toHaveTitle(/10\.1 Sequences/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sequences');

    await expect(page.locator('body')).toContainText('Iterative Convergence');

    // Accessibility scan with axe-core
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

