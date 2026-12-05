import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 9.5 Denklem Sistemleri ve Faz Düzlemleri Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Lotka-Volterra Altın Değerlerini doğrular', async ({
    page,
  }) => {
    await page.goto('/tr/konular/denklem-sistemleri-ve-faz-duzlemleri');

    await expect(page).toHaveTitle(/9\.5 Denklem Sistemleri ve Faz Düzlemleri/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Denklem Sistemleri ve Faz Düzlemleri'
    );

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas 13e §9.5 (s. 563–570)');
    await expect(page.locator('body')).toContainText('Faz Düzlemi, Sıfır Eğrileri & Lotka–Volterra');
    await expect(page.locator('body')).toContainText('Geliştirici: Kenan AY');

    // Studio Heading
    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Denklem Sistemleri, Faz Düzlemi Yörüngeleri ve Sıfır Eğrileri/,
      })
    ).toBeVisible();

    // Default golden case: Lotka-Volterra equilibria (0, 0) and (20, 10)
    await expect(page.locator('body')).toContainText('(x*, y*) = (0, 0)');
    await expect(page.locator('body')).toContainText('(x*, y*) = (20, 10)');
    await expect(page.locator('body')).toContainText('3.8133');
  });

  test('parametre sürgüleri ve sıfırlama butonu çalışır', async ({ page }) => {
    await page.goto('/tr/konular/denklem-sistemleri-ve-faz-duzlemleri');

    const sliders = page.getByRole('slider');
    const firstSlider = sliders.first();
    await expect(firstSlider).toBeVisible();

    // Change x0
    await firstSlider.fill('15');
    await expect(page.locator('body')).toContainText('x(0) = 15.0');

    // Reset button exists and resets
    const resetBtn = page.getByRole('button', { name: /Varsayılanlara Sıfırla/i });
    await expect(resetBtn).toBeVisible();
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('x(0) = 10.0');
  });

  test('kanonik model değişimi (Rekabetçi Türler, Sönümlü Sarkaç, Doğrusal Sarmal) çalışır', async ({
    page,
  }) => {
    await page.goto('/tr/konular/denklem-sistemleri-ve-faz-duzlemleri');

    // Switch to Competitive Species
    await page.getByRole('button', { name: /Rekabetçi Türler ve Birlikte Yaşam/ }).click();
    await expect(page.locator('body')).toContainText('(x*, y*) = (4, 6)');

    // Switch to Damped Pendulum
    await page.getByRole('button', { name: /Sönümlü Doğrusal Olmayan Sarkaç/ }).click();
    await expect(page.locator('body')).toContainText('(x*, y*) = (3.14, 0)');

    // Switch to Linear Spiral
    await page.getByRole('button', { name: /Doğrusal Sarmal Odak/ }).click();
    await expect(page.locator('body')).toContainText('tr(J) = -0.60');
  });

  test('yapay zekâ GAN Min-Max dönel vektör alanları köprü kartı görünür', async ({ page }) => {
    await page.goto('/tr/konular/denklem-sistemleri-ve-faz-duzlemleri');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /GAN Min-Max Dinamikleri, Dönel Vektör Alanları ve Limit Döngüleri/,
      })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Min-Max Game Dynamics');
    await expect(page.locator('body')).toContainText('Rotational Phase Flows');
    await expect(page.locator('body')).toContainText('dx/dt = -∇ₓV(x,y), dy/dt = +∇ᵧV(x,y)');
  });

  test('15 katmanlı ders, 3 öğrenci tuzağı ve kavramsal quiz etkileşimi çalışır', async ({
    page,
  }) => {
    await page.goto('/tr/konular/denklem-sistemleri-ve-faz-duzlemleri');

    await expect(
      page.getByRole('heading', {
        level: 2,
        name: /Denklem Sistemleri ve Faz Düzlemleri: Sıfır Eğrileri, Denge ve Av–Avcı Dinamikleri/,
      })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('En Sık Yapılan 3 Öğrenci Tuzağı');
    await expect(page.locator('body')).toContainText(
      'Tuzak 1: Faz Düzlemindeki Yatay Ekseni Zaman (t) Sanmak'
    );

    // Quiz Question 1: Click correct option B
    const q1Option = page.getByRole('button', {
      name: /\(x\*, y\*\) = \(20, 10\), çünkü dx\/dt = 0 için y\* = a\/b = 10/,
    });
    await q1Option.click();

    await expect(page.locator('body')).toContainText('✓ Doğru!');
  });

  test('çok dilli kod sekmeleri 4 dilde kod gösterir ve Kenan AY atfı içerir', async ({ page }) => {
    await page.goto('/tr/konular/denklem-sistemleri-ve-faz-duzlemleri');

    await expect(page.getByRole('tab', { name: 'Python' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'TypeScript' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'C++17' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Rust' })).toBeVisible();

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre code')).toContainText('solve_lotka_volterra');
    await expect(page.locator('pre code')).toContainText('Kenan AY');
    await expect(page.locator('pre code')).toContainText('18.6349');
  });

  test('EN rotası render edilir ve axe-core erişilebilirlik taramasında 0 ihlal verir', async ({
    page,
  }) => {
    await page.goto('/en/topics/systems-of-equations-and-phase-planes');

    await expect(page).toHaveTitle(/9\.5 Systems of Equations and Phase Planes/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Systems of Equations and Phase Planes'
    );

    await expect(page.locator('body')).toContainText('Min-Max Game Dynamics');

    // Accessibility scan with axe-core
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

