import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 8.3 Trigonometrik İntegraller Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-integraller');

    await expect(page).toHaveTitle(/8\.3 Trigonometrik İntegraller/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.3 Trigonometrik İntegraller');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §8.3 (s. 469–475)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Fourier Neural Operators (FNO)');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Model 1: Tek Sinüs Kuvveti/ })
    ).toBeVisible();

    // Default golden case: 0.133333 (2/15)
    await expect(page.locator('body')).toContainText('0.133333');
    await expect(page.locator('body')).toContainText('BELİRLİ İNTEGRAL ALANI');
    await expect(page.locator('body')).toContainText('KULLANILAN ÖZDEŞLİK');
    await expect(page.locator('body')).toContainText('FTC TÜREV DOĞRULAMASI');
  });

  test('integral sınırları ve parametre sürgüleri ile sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-integraller');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('0.133333');

    const lowerSlider = page.locator('#trig-lower-limit-slider');
    const upperSlider = page.locator('#trig-upper-limit-slider');

    await expect(lowerSlider).toBeVisible();
    await expect(upperSlider).toBeVisible();

    // Adjust lower limit
    await lowerSlider.fill('0.2');
    await expect(lowerSlider).toHaveValue('0.2');

    // Adjust upper limit
    await upperSlider.fill('1.2');
    await expect(upperSlider).toHaveValue('1.2');

    // Quick preset click: [0, π]
    await page.getByRole('button', { name: '[0, π]', exact: true }).click();

    // Reset button
    await page.getByRole('button', { name: /Sıfırla/i }).first().click();
    await expect(lowerSlider).toHaveValue('0');
  });

  test('model değişimi tek kosinüs, yarım açı, frekans çarpımı ve çift sekant değerlerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-integraller');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('0.133333');

    // Switch to Model 2: Tek Kosinüs
    await page.getByRole('tab', { name: /Tek Kosinüs/i }).click();
    await expect(page.locator('body')).toContainText('0.666667');
    await expect(page.locator('body')).toContainText('cos³(x)');

    // Switch to Model 3: Yarım Açı
    await page.getByRole('tab', { name: /Yarım Açı/i }).click();
    await expect(page.locator('body')).toContainText('0.196350');

    // Switch to Model 4: Frekans Çarpımı
    await page.getByRole('tab', { name: /Frekans Çarpımı/i }).click();
    await expect(page.locator('body')).toContainText('0.600000');
    await expect(page.locator('body')).toContainText('sin(3x) cos(2x)');

    // Switch to Model 5: Çift Sekant
    await page.getByRole('tab', { name: /Çift Sekant/i }).click();
    await expect(page.locator('body')).toContainText('1.333333');
    await expect(page.locator('body')).toContainText('sec⁴(x)');
  });

  test('AI Köprüsü Fourier Neural Operators (FNO) spektral mod analizini görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-integraller');

    await expect(
      page.getByRole('heading', { level: 2, name: /Fourier Neural Operators \(FNO\) ve Trigonometrik İntegral Ortogonalliği/i })
    ).toBeVisible();

    const mode1Slider = page.locator('#fno-mode-1-slider');
    const mode2Slider = page.locator('#fno-mode-2-slider');

    await expect(mode1Slider).toBeVisible();
    await expect(mode2Slider).toBeVisible();

    // Default mode 1 is 3, mode 2 is 2 => orthogonal 0.000000
    await expect(page.locator('body')).toContainText('0.000000');
    await expect(page.locator('body')).toContainText('Ortogonal');

    // Set mode 2 to 3 (matching mode 1) => Resonance (π)
    await mode2Slider.fill('3');
    await expect(page.locator('body')).toContainText('3.141593');
    await expect(page.locator('body')).toContainText('Rezonans');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-integraller');

    // Traps tab
    await page.getByRole('button', { name: /3 Kritik Öğrenci Tuzağı/i }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1:');
    await expect(page.locator('body')).toContainText('ÇİFT KUVVETLERDE U-DÖNÜŞÜMÜ ZORLAMAK');

    // Quiz tab
    await page.getByRole('button', { name: /Kavram Pekiştirme Quizi/i }).click();
    await expect(page.locator('body')).toContainText('3 Soruluk Kavram Sınavı');

    // Select options for questions
    await page.getByRole('button', { name: /Sinüsün kuvveti tek \(m=3\) olduğundan bir adet sin\(x\) dx ayrılır/i }).click();
    await page.getByRole('button', { name: /Tek kuvvet bulunmadığından du diferansiyeli için çarpan ayrılamaz/i }).click();
    await page.getByRole('button', { name: /sin\(mx\) tek fonksiyon, cos\(nx\) çift fonksiyondur/i }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Değerlendir/i }).click();
    await expect(page.locator('body')).toContainText('3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde trigonometrik integralleri gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/trigonometrik-integraller');

    const codeSection = page.locator('section[aria-labelledby="trig-integrals-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def sin_odd_power');
    await expect(codeSection).toContainText('trigonometric_integrals.py');
    await expect(codeSection).toContainText('Kenan AY');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/i }).click();
    await expect(codeContainer).toContainText('export function sinOddPower');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/i }).click();
    await expect(codeContainer).toContainText('F_sin_odd');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/i }).click();
    await expect(codeContainer).toContainText('fn sin_odd_power');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/trigonometric-integrals');

    await expect(page).toHaveTitle(/8\.3 Trigonometric Integrals/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.3 Trigonometric Integrals');

    await expect(page.locator('body')).toContainText('BRIDGE: Fourier Neural Operators (FNO)');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
