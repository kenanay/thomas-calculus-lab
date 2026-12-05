import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 7.2 Üstel Değişim ve Ayrılabilir Diferansiyel Denklemler Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Karbon-14 altın değerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/ustel-degisim-ve-diferansiyel-denklemler');

    await expect(page).toHaveTitle(/7\.2 Üstel Değişim ve Ayrılabilir Diferansiyel Denklemler/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('7.2 Üstel Değişim ve Ayrılabilir Diferansiyel Denklemler');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §7.2 (s. 429–438)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Öğrenme Oranı Azalımı, Ağırlık Çürümesi (Weight Decay) ve Gradyan Akışı');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Diferansiyel Denklem Parametreleri/ })
    ).toBeVisible();

    // Default golden case: Carbon-14 radioactive decay
    await expect(page.locator('body')).toContainText('Karbon-14');
    await expect(page.locator('body')).toContainText('5730');
    await expect(page.locator('body')).toContainText('YARILANMA ÖMRÜ');
    await expect(page.locator('body')).toContainText('5730 Yıl');
  });

  test('başlangıç değeri, basamak sayısı sürgüleri ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/ustel-degisim-ve-diferansiyel-denklemler');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('5730');

    const y0Input = page.getByRole('slider', { name: /Başlangıç Değeri/ });
    const eulerInput = page.getByRole('slider', { name: /Euler Sayısal Basamak Sayısı/ });

    await expect(y0Input).toBeVisible();
    await expect(eulerInput).toBeVisible();

    // Adjust y0
    await y0Input.fill('80');
    await expect(y0Input).toHaveValue('80');

    // Adjust Euler steps N
    await eulerInput.fill('30');
    await expect(eulerInput).toHaveValue('30');

    // Click Reset
    await page.getByRole('button', { name: /Parametreleri Sıfırla/i }).click();
    await expect(y0Input).toHaveValue('100');
  });

  test('model değişimi Newton soğuma, popülasyon ve ayrılabilir denklemleri günceller', async ({ page }) => {
    await page.goto('/tr/konular/ustel-degisim-ve-diferansiyel-denklemler');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('5730');

    // Switch to Model 2: Newton'un Soğuma Kanunu
    await page.getByRole('button', { name: /Newton Soğuma/ }).click();
    await expect(page.locator('body')).toContainText('dT/dt = -k (T - T_s)');
    await expect(page.locator('body')).toContainText('Ortam Tₛ');

    // Switch to Model 3: Popülasyon Büyümesi
    await page.getByRole('button', { name: /Nüfus Artışı/ }).click();
    await expect(page.locator('body')).toContainText('İkiye katlanma süresi T₂');

    // Switch to Model 4: Ayrılabilir ODE dy/dx = xy
    await page.getByRole('button', { name: /Ayrılabilir dy\/dx = xy/ }).click();
    await expect(page.locator('body')).toContainText('y(x) = y₀ e^{x²/2}');
  });

  test('AI Köprüsü LR Azalımı ve Ağırlık Çürümesi ODE simülasyonunu görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/ustel-degisim-ve-diferansiyel-denklemler');

    await expect(
      page.getByRole('heading', { level: 2, name: /Öğrenme Oranı Üstel Sönümlenmesi ve Weight Decay/ })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('Öğrenme Oranı Üstel Sönümlenmesi');
    await expect(page.locator('body')).toContainText('Weight Decay');

    // Adjust epoch count slider
    const epochSlider = page.getByRole('slider', { name: /Toplam Epoch/ });
    await expect(epochSlider).toBeVisible();
    await epochSlider.fill('40');
    await expect(epochSlider).toHaveValue('40');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/ustel-degisim-ve-diferansiyel-denklemler');

    // Traps tab
    await page.getByRole('tab', { name: /3 Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('Sabiti Toplam Olarak Eklemek');
    await expect(page.locator('body')).toContainText('Newton Soğumasında Ortam Sıcaklığını Unutmak');

    // Quiz tab
    await page.getByRole('tab', { name: /İnteraktif Quiz/ }).click();
    await expect(page.locator('body')).toContainText('Soru 1:');

    // Select options for questions
    await page.getByRole('button', { name: /entegrasyonundan sonra her iki tarafın üsteli/ }).click();
    await page.getByRole('button', { name: /u = T - T_s değişken değişimi yapılarak/ }).click();
    await page.getByRole('button', { name: /L₂ düzenlileştirmenin sürekli gradyan akışı/ }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Değerlendir/ }).click();
    await expect(page.locator('body')).toContainText('Skor: 3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde Karbon-14 ve Newton soğuma hesaplamalarını gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/ustel-degisim-ve-diferansiyel-denklemler');

    const codeSection = page.locator('section[aria-labelledby="differential-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def carbon_decay');
    await expect(codeSection).toContainText('exponential_differential.py');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/ }).click();
    await expect(codeContainer).toContainText('export function carbonDecay');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/ }).click();
    await expect(codeContainer).toContainText('double carbon_decay');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/ }).click();
    await expect(codeContainer).toContainText('pub fn carbon_decay');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/exponential-change-and-separable-differential-equations');

    await expect(page).toHaveTitle(/7\.2 Exponential Change and Separable Differential Equations/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('7.2 Exponential Change and Separable Differential Equations');

    await expect(page.locator('body')).toContainText('BRIDGE: Learning Rate Decay, Weight Decay & Gradient Flow Dynamics');
    await expect(page.locator('body')).toContainText('Differential Equation Controls');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
