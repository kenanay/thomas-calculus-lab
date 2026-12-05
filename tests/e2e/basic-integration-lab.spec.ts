import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 8.1 Temel İntegral Formüllerinin Kullanımı Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/temel-integral-formulleri');

    await expect(page).toHaveTitle(/8\.1 Temel İntegral Formüllerinin Kullanımı/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.1 Temel İntegral Formüllerinin Kullanımı');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §8.1 (s. 456–460)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Bilgisayarlı Cebir Sistemleri (CAS)');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Model 1: Standart Ark-Tanjant/ })
    ).toBeVisible();

    // Default golden case: pi/4 ≈ 0.785398
    await expect(page.locator('body')).toContainText('0.785398');
    await expect(page.locator('body')).toContainText('ANALİTİK İNTEGRAL');
    await expect(page.locator('body')).toContainText('SAYISAL SİMPSON İNTEGRALİ');
    await expect(page.locator('body')).toContainText('FTC TÜREV SINAMASI');
  });

  test('integral sınırları ve parametre sürgüleri ile sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/temel-integral-formulleri');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('0.785398');

    const lowerSlider = page.getByRole('slider', { name: /Alt integral sınırı/i });
    const upperSlider = page.getByRole('slider', { name: /Üst integral sınırı/i });

    await expect(lowerSlider).toBeVisible();
    await expect(upperSlider).toBeVisible();

    // Adjust lower limit
    await lowerSlider.fill('0.5');
    await expect(lowerSlider).toHaveValue('0.5');

    // Adjust upper limit
    await upperSlider.fill('2');
    await expect(upperSlider).toHaveValue('2');

    // Quick preset click: Extended Span
    await page.getByRole('button', { name: /Genişletilmiş Aralık/i }).click();

    // Quick preset click: Golden Case
    await page.getByRole('button', { name: /Altın Durum/i }).click();
    await expect(lowerSlider).toHaveValue('0');
    await expect(upperSlider).toHaveValue('1');

    // Reset button
    await page.getByRole('button', { name: /Varsayılana Sıfırla/i }).click();
    await expect(lowerSlider).toHaveValue('0');
    await expect(upperSlider).toHaveValue('1');
  });

  test('model değişimi tam kareye tamamlama, payı parçalama ve eşlenik formüllerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/temel-integral-formulleri');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('0.785398');

    // Switch to Model 2: Tam Kareye Tamamlama
    await page.getByRole('tab', { name: /Tam Kareye Tamamlama/i }).click();
    await expect(page.locator('body')).toContainText('0.321751');
    await expect(page.locator('body')).toContainText('x² + 2x + 2');

    // Switch to Model 3: Payı Parçalama
    await page.getByRole('tab', { name: /Payı Parçalama/i }).click();
    await expect(page.locator('body')).toContainText('0.791548');
    await expect(page.locator('body')).toContainText('(2x + 1) / √(1 - x²)');

    // Switch to Model 4: Eşlenikle Çarpma
    await page.getByRole('tab', { name: /Eşlenikle Çarpma/i }).click();
    await expect(page.locator('body')).toContainText('1.000000');
    await expect(page.locator('body')).toContainText('1 / (1 + cos x)');
  });

  test('AI Köprüsü CAS AST kurallarını görüntüler ve nöro-sembolik entegrasyonu açıklar', async ({ page }) => {
    await page.goto('/tr/konular/temel-integral-formulleri');

    await expect(
      page.getByRole('heading', { level: 2, name: /Sembolik CAS Motorları, Risch Algoritması/i })
    ).toBeVisible();

    await expect(page.locator('body')).toContainText('FTC Sembolik Doğrulaması: GEÇTİ');

    // Click rule 2: Doğrusal Pay Parçalama
    await page.getByRole('button', { name: /Kural 2: Doğrusal Pay Parçalama/i }).click();
    await expect(page.locator('body')).toContainText('(P*x + Q) / R(x)');

    // Click rule 3: Trigonometrik Eşlenik Genişletmesi
    await page.getByRole('button', { name: /Kural 3: Trigonometrik Eşlenik Genişletmesi/i }).click();
    await expect(page.locator('body')).toContainText('1 / (1 ± cos x)');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/temel-integral-formulleri');

    // Traps tab
    await page.getByRole('tab', { name: /2\. Kritik Öğrenci Tuzakları/i }).click();
    await expect(page.locator('body')).toContainText('Tuzak 1:');
    await expect(page.locator('body')).toContainText('Ark-tanjant ile Ark-sinüs Formüllerindeki 1/a Katsayısını Karıştırmak');

    // Quiz tab
    await page.getByRole('tab', { name: /3\. İnteraktif Kavram Testi/i }).click();
    await expect(page.locator('body')).toContainText('Soru 1:');

    // Select options for questions
    await page.getByRole('button', { name: /Ark-tanjant formülü \(1\/a\) tan⁻¹\(x\/a\) şeklinde 1\/a çarpanı içerirken/i }).click();
    await page.getByRole('button', { name: /Payı parçalama yöntemi: ∫ 2x\/\(x² \+ 9\) dx \+ 5 ∫ dx\/\(x² \+ 9\)/i }).click();
    await page.getByRole('button', { name: /\(1 \+ cos x\)\(1 - cos x\) = 1 - cos² x = sin² x/i }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Göster/i }).click();
    await expect(page.locator('body')).toContainText('3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde temel integral ve FTC doğrulamalarını gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/temel-integral-formulleri');

    const codeSection = page.locator('section[aria-labelledby="integration-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def standard_arctan');
    await expect(codeSection).toContainText('basic_integration.py');
    await expect(codeSection).toContainText('Kenan AY');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/i }).click();
    await expect(codeContainer).toContainText('export function standardArctan');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/i }).click();
    await expect(codeContainer).toContainText('inline double standard_arctan');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/i }).click();
    await expect(codeContainer).toContainText('pub fn standard_arctan');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/using-basic-integration-formulas');

    await expect(page).toHaveTitle(/8\.1 Using Basic Integration Formulas/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.1 Using Basic Integration Formulas');

    await expect(page.locator('body')).toContainText('BRIDGE: Computer Algebra Systems (CAS)');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
