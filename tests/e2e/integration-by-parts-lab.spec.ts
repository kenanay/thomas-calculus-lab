import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 8.2 Kısmi İntegrasyon Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/kismi-integrasyon');

    await expect(page).toHaveTitle(/8\.2 Kısmi İntegrasyon/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.2 Kısmi İntegrasyon');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §8.2 (s. 461–468)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Neural ODE Adjoint Yöntemi');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Model 1: Doğrusal Polinom × Üstel/ })
    ).toBeVisible();

    // Default golden case: 1.000000
    await expect(page.locator('body')).toContainText('1.000000');
    await expect(page.locator('body')).toContainText('ANALİTİK İNTEGRAL');
    await expect(page.locator('body')).toContainText('SAYISAL SİMPSON İNTEGRALİ');
    await expect(page.locator('body')).toContainText('FTC TÜREV SINAMASI');
  });

  test('integral sınırları ve parametre sürgüleri ile sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/kismi-integrasyon');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('1.000000');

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

  test('model değişimi gizli çarpan, tablo yöntemi ve döngüsel formüllerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/kismi-integrasyon');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('1.000000');

    // Switch to Model 2: Gizli Çarpan
    await page.getByRole('tab', { name: /Gizli Çarpan/i }).click();
    await expect(page.locator('body')).toContainText('1.000000');
    await expect(page.locator('body')).toContainText('ln x');

    // Switch to Model 3: Tablo Yöntemi
    await page.getByRole('tab', { name: /Tablo Yöntemi/i }).click();
    await expect(page.locator('body')).toContainText('0.718282');
    await expect(page.locator('body')).toContainText('x² eˣ');

    // Switch to Model 4: Döngüsel
    await page.getByRole('tab', { name: /Döngüsel/i }).click();
    await expect(page.locator('body')).toContainText('1.905239');
    await expect(page.locator('body')).toContainText('eˣ cos x');
  });

  test('AI Köprüsü Neural ODE Adjoint bellek analizini ve Pontryagin türetimini görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/kismi-integrasyon');

    await expect(
      page.getByRole('heading', { level: 2, name: /Neural ODEs ve Kısmi İntegrasyon ile Adjoint Duyarlılık/i })
    ).toBeVisible();

    const stepsSlider = page.locator('#by-parts-steps-slider');
    const dimSlider = page.locator('#by-parts-dim-slider');

    await expect(stepsSlider).toBeVisible();
    await expect(dimSlider).toBeVisible();

    await stepsSlider.fill('200');
    await expect(stepsSlider).toHaveValue('200');

    await dimSlider.fill('128');
    await expect(dimSlider).toHaveValue('128');

    await expect(page.locator('body')).toContainText('Tasarruf');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/kismi-integrasyon');

    // Traps tab
    await page.getByRole('tab', { name: /2\. Kritik Öğrenci Tuzakları/i }).click();
    await expect(page.locator('body')).toContainText('Tuzak 1:');
    await expect(page.locator('body')).toContainText('LIATE Sırasını Ters Seçerek Polinom Derecesini Büyütmek');

    // Quiz tab
    await page.getByRole('tab', { name: /3\. İnteraktif Kavram Testi/i }).click();
    await expect(page.locator('body')).toContainText('Soru 1:');

    // Select options for questions
    await page.getByRole('button', { name: /u = x² seçilmelidir; çünkü LIATE kuralında Cebirsel/i }).click();
    await page.getByRole('button', { name: /Gizli çarpan yöntemi: dv = dx \(yani 1 · dx\) seçilir/i }).click();
    await page.getByRole('button', { name: /İki kez kısmi integrasyon uygulandığında I = eˣ\(sin x \+ cos x\) - I/i }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Göster/i }).click();
    await expect(page.locator('body')).toContainText('3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde kısmi integrasyon ve FTC doğrulamalarını gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/kismi-integrasyon');

    const codeSection = page.locator('section[aria-labelledby="by-parts-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def linear_poly_exp');
    await expect(codeSection).toContainText('integration_by_parts.py');
    await expect(codeSection).toContainText('Kenan AY');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/i }).click();
    await expect(codeContainer).toContainText('export function linearPolyExp');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/i }).click();
    await expect(codeContainer).toContainText('inline double linear_poly_exp');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/i }).click();
    await expect(codeContainer).toContainText('pub fn linear_poly_exp');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/integration-by-parts');

    await expect(page).toHaveTitle(/8\.2 Integration by Parts/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.2 Integration by Parts');

    await expect(page.locator('body')).toContainText('BRIDGE: Neural ODE Adjoint State');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
