import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 7.3 Hiperbolik Fonksiyonlar Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/hiperbolik-fonksiyonlar');

    await expect(page).toHaveTitle(/7\.3 Hiperbolik Fonksiyonlar/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('7.3 Hiperbolik Fonksiyonlar');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §7.3 (s. 439–448)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Derin Öğrenmede Tanh Aktivasyonu, Sıfır-Merkezlilik ve Gradyan Doyumu');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Hiperbolik Parametre ve Prob Kontrolleri/ })
    ).toBeVisible();

    // Default golden case: t = ln(2)
    // cosh(ln 2) = 1.2500, sinh(ln 2) = 0.7500, tanh(ln 2) = 0.6000
    await expect(page.locator('body')).toContainText('COSH(t) [KOSİNÜS HİP.]');
    await expect(page.locator('body')).toContainText('1.2500');
    await expect(page.locator('body')).toContainText('SINH(t) [SİNÜS HİP.]');
    await expect(page.locator('body')).toContainText('0.7500');
    await expect(page.locator('body')).toContainText('TANH(t) [TANJANT HİP.]');
    await expect(page.locator('body')).toContainText('0.6000');
  });

  test('katenar kablo parametresi ve prob sürgüleri ile sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/hiperbolik-fonksiyonlar');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('1.2500');

    const paramASlider = page.locator('#param-a-slider');
    const probeSlider = page.locator('#probe-slider');

    await expect(paramASlider).toBeVisible();
    await expect(probeSlider).toBeVisible();

    // Adjust a parameter
    await paramASlider.fill('15');
    await expect(paramASlider).toHaveValue('15');

    // Quick preset click: t = 0.0
    await page.getByRole('button', { name: /t = 0\.0/ }).click();
    await expect(probeSlider).toHaveValue('0');

    // Quick preset click: t = ln(2)
    await page.getByRole('button', { name: /t = ln\(2\) ⭐/ }).click();
    await expect(page.locator('body')).toContainText('1.2500');

    // Reset button
    await page.getByRole('button', { name: /Parametreleri Sıfırla/i }).click();
    await expect(paramASlider).toHaveValue('10');
  });

  test('model değişimi birim hiperbol, ters hiperbolikler ve Tanh aktivasyonunu günceller', async ({ page }) => {
    await page.goto('/tr/konular/hiperbolik-fonksiyonlar');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('1.2500');

    // Switch to Model 2: Birim Hiperbol
    await page.getByRole('button', { name: /Birim Hiperbol/ }).click();
    await expect(page.locator('body')).toContainText('x² - y² = 1');
    await expect(page.locator('body')).toContainText('BİRİM HİPERBOL ÖZDEŞLİĞİ');

    // Switch to Model 3: Ters Hiperbolikler
    await page.getByRole('button', { name: /Ters Hiperbolikler/ }).click();
    await expect(page.locator('body')).toContainText('Ters Hiperbolik Fonksiyonlar');
    await expect(page.locator('body')).toContainText('sinh^{-1}');

    // Switch to Model 4: Tanh Aktivasyonu
    await page.getByRole('button', { name: /Tanh Aktivasyonu/ }).click();
    await expect(page.locator('body')).toContainText('Derin Öğrenmede Tanh Aktivasyonu');
    await expect(page.locator('body')).toContainText('tanh(z)');
  });

  test('AI Köprüsü z ve L sürgüleri ile Tanh gradyan doyumunu görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/hiperbolik-fonksiyonlar');

    await expect(
      page.getByRole('heading', { level: 2, name: /Tanh Aktivasyonu, Sıfır-Merkezlilik ve Kaybolan Gradyan/ })
    ).toBeVisible();

    const zSlider = page.locator('#input-z-slider');
    const depthSlider = page.locator('#network-depth-slider');

    await expect(zSlider).toBeVisible();
    await expect(depthSlider).toBeVisible();

    // Adjust z
    await zSlider.fill('2.5');
    await expect(zSlider).toHaveValue('2.5');

    // Adjust network depth L
    await depthSlider.fill('6');
    await expect(depthSlider).toHaveValue('6');
    await expect(page.locator('body')).toContainText('6 Katman');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/hiperbolik-fonksiyonlar');

    // Traps tab
    await page.getByRole('tab', { name: /3 Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('Tuzak 3:');
    await expect(page.locator('body')).toContainText('Asılı Kablonun Parabol Olduğunu Varsaymak');

    // Quiz tab
    await page.getByRole('tab', { name: /İnteraktif Quiz/ }).click();
    await expect(page.locator('body')).toContainText('Soru 1:');

    // Select options for questions
    await page.getByRole('button', { name: /birim hiperbolünü parametreler/ }).click();
    await page.getByRole('button', { name: /zincir kuralındaki eksi işareti/ }).click();
    await page.getByRole('button', { name: /tanh'\(z\) = 1 - a² formülüyle sıfır ek üs alma/ }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Değerlendir/ }).click();
    await expect(page.locator('body')).toContainText('Skor: 3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde katenar ve Tanh hesaplamalarını gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/hiperbolik-fonksiyonlar');

    const codeSection = page.locator('section[aria-labelledby="hyperbolic-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def catenary_cable');
    await expect(codeSection).toContainText('hyperbolic_functions.py');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/ }).click();
    await expect(codeContainer).toContainText('export function evaluateCatenary');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/ }).click();
    await expect(codeContainer).toContainText('calculateCatenary');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/ }).click();
    await expect(codeContainer).toContainText('pub fn catenary');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/hyperbolic-functions');

    await expect(page).toHaveTitle(/7\.3 Hyperbolic Functions/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('7.3 Hyperbolic Functions');

    await expect(page.locator('body')).toContainText('BRIDGE: Deep Learning Tanh Activation');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
