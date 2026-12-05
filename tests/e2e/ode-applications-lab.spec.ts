import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 9.3 Diferansiyel Denklem Uygulamaları Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/diferansiyel-denklem-uygulamalari');

    await expect(page).toHaveTitle(/9\.3 Diferansiyel Denklem Uygulamaları/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Diferansiyel Denklem Uygulamaları'
    );

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas 13e §9.3 (s. 550–555)');
    await expect(page.locator('body')).toContainText('Karışım Tankları, Newton Soğuma & RL Devreleri');
    await expect(page.locator('body')).toContainText('Geliştirici: Kenan AY');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Karışım Tankları, Termal Soğuma ve RL Devreleri Simülasyonu/ })
    ).toBeVisible();

    // Default golden case: brine-tank (Thomas 9.3 Ex. 1: V=100, r=5, c_in=0.2, y0=10 -> tau=20 min, steady=20 kg)
    await expect(page.locator('body')).toContainText('20.00 dakika (min)');
    await expect(page.locator('body')).toContainText('y_ss = 20.0');
  });

  test('parametre sürgüleri ve sıfırlama butonu çalışır', async ({ page }) => {
    await page.goto('/tr/konular/diferansiyel-denklem-uygulamalari');

    const sliders = page.getByRole('slider');
    const firstSlider = sliders.first();
    await expect(firstSlider).toBeVisible();

    // Change y0
    await firstSlider.fill('15');
    await expect(page.locator('body')).toContainText('15.0');

    // Reset button exists and resets
    const resetBtn = page.getByRole('button', { name: /Varsayılanlara Sıfırla/i });
    await expect(resetBtn).toBeVisible();
    await resetBtn.click();
    await expect(page.locator('body')).toContainText('y_ss = 20.0');
  });

  test('kanonik model değişimi (Newton Soğuma ve RL Devresi) çalışır', async ({ page }) => {
    await page.goto('/tr/konular/diferansiyel-denklem-uygulamalari');

    // Switch to Newton Soğuma
    await page.getByRole('button', { name: /Newton Soğuma Yasası/ }).click();
    await expect(page.locator('body')).toContainText('20.00 dakika (min)'); // tau = 1/k = 1/0.05 = 20
    await expect(page.locator('body')).toContainText('y_ss = 20.0'); // Ambient steady state

    // Switch to Seri RL Devresi
    await page.getByRole('button', { name: /Seri RL/ }).click();
    await expect(page.locator('body')).toContainText('0.20 saniye (s)'); // tau = L/R = 2/10
    await expect(page.locator('body')).toContainText('y_ss = 5.0'); // i_steady = V0/R = 50/10
  });

  test('yapay zekâ PINNs köprü kartı ve kayıp metrikleri görünür', async ({ page }) => {
    await page.goto('/tr/konular/diferansiyel-denklem-uygulamalari');

    await expect(
      page.getByRole('heading', { level: 2, name: /Fizik-Bilinçli Yapay Zekâ \(PINNs\)/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Scientific ML / PINNs');
    await expect(page.locator('body')).toContainText('Inverse Problem Solver');
    await expect(page.locator('body')).toContainText('L_ode ≈');
  });

  test('15 katmanlı ders, 3 öğrenci tuzağı ve kavramsal quiz etkileşimi çalışır', async ({ page }) => {
    await page.goto('/tr/konular/diferansiyel-denklem-uygulamalari');

    await expect(
      page.getByRole('heading', { level: 2, name: /Diferansiyel Denklem Uygulamaları: Karışım Tankları, Newton Soğuma ve RL Devreleri/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('En Sık Yapılan 3 Öğrenci Tuzağı');
    await expect(page.locator('body')).toContainText('Tuzak 1: Konsantrasyon ile Kütle Hızını Karıştırmak');

    // Quiz Question 1: Click correct option (V(t) = 100 + 2t L)
    const q1Option = page.getByRole('button', { name: /V\(t\) = 100 \+ \(6 - 4\)t = 100 \+ 2t L/ });
    await q1Option.click();

    await expect(page.locator('body')).toContainText('✓ Doğru!');
  });

  test('çok dilli kod sekmeleri 4 dilde kod gösterir ve Kenan AY atfı içerir', async ({ page }) => {
    await page.goto('/tr/konular/diferansiyel-denklem-uygulamalari');

    await expect(page.getByRole('tab', { name: 'Python' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'TypeScript' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'C++17' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Rust' })).toBeVisible();

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre code')).toContainText('solve_brine_tank');
    await expect(page.locator('pre code')).toContainText('Kenan AY');
    await expect(page.locator('pre code')).toContainText('16.3212');
  });

  test('EN rotası render edilir ve axe-core erişilebilirlik taramasında 0 ihlal verir', async ({ page }) => {
    await page.goto('/en/topics/differential-equation-applications');

    await expect(page).toHaveTitle(/9\.3 Differential Equation Applications/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Differential Equation Applications'
    );

    await expect(page.locator('body')).toContainText('Scientific ML / PINNs');

    // Accessibility scan with axe-core
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
