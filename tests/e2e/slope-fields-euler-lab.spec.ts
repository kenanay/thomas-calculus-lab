import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 9.1 Çözümler, Eğim Alanları ve Euler Yöntemi Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/egim-alanlari-ve-euler-yontemi');

    await expect(page).toHaveTitle(/9\.1 Çözümler, Eğim Alanları ve Euler Yöntemi/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Çözümler, Eğim Alanları ve Euler Yöntemi'
    );

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas 13e §9.1 (s. 536–543)');
    await expect(page.locator('body')).toContainText('Sürekli Dinamik Sistemler & Sayısal Simülasyon');
    await expect(page.locator('body')).toContainText('Geliştirici: Kenan AY');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Eğim Alanı ve Euler Yöntemi Simülatörü/ })
    ).toBeVisible();

    // Default golden case: Exponential growth dy/dx = y, y0 = 1, h = 0.2, xEnd = 2.0
    // Euler final y(2) with h=0.2 (10 steps) = (1.2)^10 ~ 6.1917
    // Analytic exact y(2) = e^2 ~ 7.3891
    await expect(page.locator('body')).toContainText('6.1917');
    await expect(page.locator('body')).toContainText('7.3891');
    await expect(page.locator('body')).toContainText('1.1973'); // abs error
  });

  test('başlangıç değeri ve adım boyutu sürgüleri ile sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/egim-alanlari-ve-euler-yontemi');

    const y0Slider = page.locator('#input-y0');
    const hSlider = page.locator('#input-h');
    const xEndSlider = page.locator('#input-xend');

    await expect(y0Slider).toBeVisible();
    await expect(hSlider).toBeVisible();
    await expect(xEndSlider).toBeVisible();

    // Change h to 0.10
    await hSlider.fill('0.1');
    await expect(hSlider).toHaveValue('0.1');

    // Reset button
    await page.getByRole('button', { name: /Varsayılanlara Sıfırla/i }).first().click();
    await expect(hSlider).toHaveValue('0.2');
  });

  test('model değişimi ve diğer diferansiyel denklemler seçilebilir', async ({ page }) => {
    await page.goto('/tr/konular/egim-alanlari-ve-euler-yontemi');

    // Switch to Model 2: Değişken Eğim (dy/dx = x + y)
    await page.getByRole('radio', { name: /Değişken Eğim/ }).click();
    await expect(page.locator('body')).toContainText('\\frac{dy}{dx} = x + y');

    // Switch to Model 3: Lojistik Doygunluk (dy/dx = y(1 - y))
    await page.getByRole('radio', { name: /Lojistik Doygunluk/ }).click();
    await expect(page.locator('body')).toContainText('\\frac{dy}{dx} = y(1 - y)');

    // Switch to Model 4: Salınımlı Dalga
    await page.getByRole('radio', { name: /Salınımlı Sönümlü Dalga/ }).click();
    await expect(page.locator('body')).toContainText('\\frac{dy}{dx} = \\cos(x) - y');
  });

  test('yapay zekâ Neural ODEs kartı metrikleri ve kararlılık göstergesi görünür', async ({ page }) => {
    await page.goto('/tr/konular/egim-alanlari-ve-euler-yontemi');

    await expect(
      page.getByRole('heading', { level: 2, name: /Neural ODEs, ResNet ve Sürekli Zamanlı Dinamik Modeller/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Eşdeğer ResNet Katmanı');
    await expect(page.locator('body')).toContainText('Yerel Taylor Kesme Sınırı');
    await expect(page.locator('body')).toContainText('Sayısal Olarak Kararlı');
  });

  test('15 katmanlı ders, 3 öğrenci tuzağı ve kavramsal quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/egim-alanlari-ve-euler-yontemi');

    await expect(
      page.getByRole('heading', { level: 2, name: /Çözümler, Eğim Alanları ve Euler Yönteminin Matematiksel Temelleri/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Kalkülüs ve Sayısal Analizde 3 Kritik Öğrenci Tuzağı');
    await expect(page.locator('body')).toContainText('Yerel Hata ile Küresel Hatayı Karıştırma');

    // Quiz interaction: Answer Q1
    const q1Option = page.locator('button', { hasText: 'Çünkü toplam adım sayısı N = (b - a)/h kadardır ve N · O(h²) = O(h) olur.' });
    await q1Option.click();

    // Answer Q2
    const q2Option = page.locator('button', { hasText: 'y₁ = 1.20' });
    await q2Option.click();

    // Answer Q3
    const q3Option = page.locator('button', { hasText: 'ResNet denklemi, adım boyutu Δt = 1 olan bir açık Euler integrasyonudur' });
    await q3Option.click();

    // Check answers button
    const checkBtn = page.getByRole('button', { name: /Sonuçları Kontrol Et/i });
    await expect(checkBtn).toBeEnabled();
    await checkBtn.click();

    await expect(page.locator('body')).toContainText('✓ Tebrikler!');
  });

  test('çok dilli kod sekmeleri diller arasında geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/egim-alanlari-ve-euler-yontemi');

    await expect(page.getByRole('tab', { name: 'Python' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'TypeScript' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'C++17' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Rust' })).toBeVisible();

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('pre code')).toContainText('pub fn euler_solve');
    await expect(page.locator('pre code')).toContainText('Kenan AY');
  });

  test('EN rotası render edilir ve axe-core erişilebilirlik taramasında 0 ihlal verir', async ({ page }) => {
    await page.goto('/en/topics/slope-fields-and-eulers-method');

    await expect(page).toHaveTitle(/9\.1 Solutions, Slope Fields, and Euler's Method/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Solutions, Slope Fields, and Euler’s Method'
    );

    await expect(page.locator('body')).toContainText('AI & DEEP LEARNING BRIDGE');

    // Accessibility scan with axe-core
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
