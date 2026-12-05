import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 9.2 Birinci Derece Lineer Denklemler Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/birinci-derece-lineer-denklemler');

    await expect(page).toHaveTitle(/9\.2 Birinci Derece Lineer Denklemler/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Birinci Derece Lineer Diferansiyel Denklemler'
    );

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas 13e §9.2 (s. 544–550)');
    await expect(page.locator('body')).toContainText('Lineer Dinamik Sistemler & İntegral Çarpanı');
    await expect(page.locator('body')).toContainText('Geliştirici: Kenan AY');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Standart Form, İntegral Çarpanı ve Çözüm Eğrisi/ })
    ).toBeVisible();

    // Default golden case: variable-rational (Thomas 9.2 Ex. 2: x y' - 3y = x^2, y(1) = 1 -> C = 2.0)
    await expect(page.locator('body')).toContainText('C = 2.000');
  });

  test('başlangıç değeri sürgüsü ve sıfırlama butonu çalışır', async ({ page }) => {
    await page.goto('/tr/konular/birinci-derece-lineer-denklemler');

    const slider = page.getByRole('slider');
    await expect(slider).toBeVisible();

    // Change y0
    await slider.fill('3');
    await expect(page.locator('body')).toContainText('y(1) = 3');

    // Reset button
    await page.getByRole('button', { name: /Varsayılanlara Sıfırla/i }).click();
    await expect(page.locator('body')).toContainText('y(1) = 1');
  });

  test('kanonik model seçimi ve 5 adımlı çözüm müfettişi sekmeleri çalışır', async ({ page }) => {
    await page.goto('/tr/konular/birinci-derece-lineer-denklemler');

    // Switch to Model: Sabit Katsayılı Doygunluk
    await page.getByRole('button', { name: /Sabit Katsayılı Doygunluk/ }).click();
    await expect(page.locator('body')).toContainText('\\frac{dy}{dx} + 2y = 4');

    // Check step inspector buttons
    await page.getByRole('button', { name: '2. Adım' }).click();
    await expect(page.locator('body')).toContainText('v(x) = exp(∫ P(x)dx)');

    await page.getByRole('button', { name: '3. Adım' }).click();
    await expect(page.locator('body')).toContainText('Tam Çarpım Türevi Kuralına Dönüşüm');

    await page.getByRole('button', { name: '4. Adım' }).click();
    await expect(page.locator('body')).toContainText('İki Tarafın İntegrasyonu ve Sabit C');

    await page.getByRole('button', { name: '5. Adım' }).click();
    await expect(page.locator('body')).toContainText('Açık Genel Çözüm ve Başlangıç Koşulu');
  });

  test('yapay zekâ SSM & Mamba köprü kartı ve O(log L) metrikleri görünür', async ({ page }) => {
    await page.goto('/tr/konular/birinci-derece-lineer-denklemler');

    await expect(
      page.getByRole('heading', { level: 2, name: /Durum-Uzay Modelleri \(SSM - S4 & Mamba\)/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Mamba / S4 Architecture');
    await expect(page.locator('body')).toContainText('O(log L) Parallel Prefix Scan');
    await expect(page.locator('body')).toContainText("h'(t) = -A(t)h(t) + B(t)x(t)");
  });

  test('15 katmanlı ders, 3 öğrenci tuzağı ve kavramsal quiz etkileşimi çalışır', async ({ page }) => {
    await page.goto('/tr/konular/birinci-derece-lineer-denklemler');

    await expect(
      page.getByRole('heading', { level: 2, name: /Birinci Derece Lineer Diferansiyel Denklemler ve İntegral Çarpanı/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('En Sık Yapılan 3 Öğrenci Tuzağı');
    await expect(page.locator('body')).toContainText('Tuzak 1: Standart Forma Getirmeden P(x) Seçmek');

    // Quiz Question 1: Click correct option
    const q1Option = page.getByRole('button', { name: /Denklemi x ile bölerek dy\/dx \+ \(2\/x\)y = 4x standart formuna getirmek/ });
    await q1Option.click();

    await expect(page.locator('body')).toContainText('✓ Doğru!');
  });

  test('çok dilli kod sekmeleri 4 dilde kod gösterir ve Kenan AY atfı içerir', async ({ page }) => {
    await page.goto('/tr/konular/birinci-derece-lineer-denklemler');

    await expect(page.getByRole('tab', { name: 'Python' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'TypeScript' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'C++17' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Rust' })).toBeVisible();

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre code')).toContainText('solve_linear_ode');
    await expect(page.locator('pre code')).toContainText('Kenan AY');
    await expect(page.locator('pre code')).toContainText('12.0');
  });

  test('EN rotası render edilir ve axe-core erişilebilirlik taramasında 0 ihlal verir', async ({ page }) => {
    await page.goto('/en/topics/first-order-linear-equations');

    await expect(page).toHaveTitle(/9\.2 First-Order Linear Equations/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'First-Order Linear Differential Equations'
    );

    await expect(page.locator('body')).toContainText('Mamba / S4 Architecture');

    // Accessibility scan with axe-core
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
