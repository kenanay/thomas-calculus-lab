import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 8.6 İntegral Tabloları ve CAS Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/integral-tablolari-ve-bilgisayarli-cebir');

    await expect(page).toHaveTitle(/8\.6 İntegral Tabloları ve Bilgisayarlı Cebir/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.6 İntegral Tabloları ve Bilgisayarlı Cebir Sistemleri');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §8.6 (s. 489–494)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Nöro-Sembolik Yapay Zekâ, Lean 4 / AlphaProof ve Otomatik CAS Denetimi');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Model 1: İndirgeme Bağıntısı/ })
    ).toBeVisible();

    // Default golden case: (e² - 1)/4 ≈ 1.597264
    await expect(page.locator('body')).toContainText('1.597264');
    await expect(page.locator('body')).toContainText('SEMBOLİK İNTEGRAL');
    await expect(page.locator('body')).toContainText('SAYISAL KUADRATÜR');
    await expect(page.locator('body')).toContainText('DOĞRULAMA FARKI');
    await expect(page.locator('body')).toContainText('FTC TÜREV TESTİ');

    // Table formula info
    await expect(page.locator('body')).toContainText('x^n e^{ax}');
  });

  test('integral sınır sürgüleri ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/integral-tablolari-ve-bilgisayarli-cebir');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('1.597264');

    const lowerSlider = page.locator('#tables-cas-lower-slider');
    const upperSlider = page.locator('#tables-cas-upper-slider');

    await expect(lowerSlider).toBeVisible();
    await expect(upperSlider).toBeVisible();

    // Adjust lower limit
    await lowerSlider.fill('0.2');
    await expect(lowerSlider).toHaveValue('0.2');

    // Adjust upper limit
    await upperSlider.fill('1.2');
    await expect(upperSlider).toHaveValue('1.2');

    // Quick preset click: [0, 1] ((e² - 1)/4)
    await page.getByRole('button', { name: /\[0, 1\]/ }).click();

    // Reset button
    await page.getByRole('button', { name: /Sıfırla/i }).first().click();
    await expect(lowerSlider).toHaveValue('0');
    await expect(upperSlider).toHaveValue('1');
  });

  test('model değişimi tablo eşleme, CAS eşdeğerliği ve sahte tekillik değerlerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/integral-tablolari-ve-bilgisayarli-cebir');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('1.597264');

    // Switch to Model 2: Tablo Eşleme (0.5 ln(2 + √5) ≈ 0.721818)
    await page.getByRole('tab', { name: /Tablo Eşleme/ }).click();
    await expect(page.locator('body')).toContainText('0.721818');
    await expect(page.locator('body')).toContainText('4 + x^4');

    // Switch to Model 3: CAS Eşdeğerliği (ln 2 ≈ 0.693147)
    await page.getByRole('tab', { name: /CAS Formları/ }).click();
    await expect(page.locator('body')).toContainText('0.693147');
    await expect(page.locator('body')).toContainText('1 - x^2');

    // Switch to Model 4: Sahte Tekillik (π/√3 ≈ 1.813799)
    await page.getByRole('tab', { name: /Sahte Tekillik/ }).click();
    await expect(page.locator('body')).toContainText('1.813799');
    await expect(page.locator('body')).toContainText('2 + \\cos(x)');
  });

  test('AI Köprüsü nöro-sembolik doğrulama ve Lean 4 denetimini görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/integral-tablolari-ve-bilgisayarli-cebir');

    await expect(
      page.getByRole('heading', { level: 2, name: /Nöro-Sembolik Matematik, Otomatik Teorem Kanıtlama/i })
    ).toBeVisible();

    const hallucinationSlider = page.locator('#ai-hallucination-slider');
    const sampleSlider = page.locator('#ai-sample-slider');

    await expect(hallucinationSlider).toBeVisible();
    await expect(sampleSlider).toBeVisible();

    // Verify initial metric values
    await expect(page.locator('body')).toContainText('BİÇİMSEL TÜREV KALINTISI');
    await expect(page.locator('body')).toContainText('SAYISAL KUADRATÜR HATASI');
    await expect(page.locator('body')).toContainText('LEAN 4 / BİÇİMSEL KANIT');
    await expect(page.locator('body')).toContainText('ONAYLANDI');

    // Inject perturbation noise
    await hallucinationSlider.fill('0.2');
    await expect(hallucinationSlider).toHaveValue('0.2');
    await expect(page.locator('body')).toContainText('REDDEDİLDİ');

    // Reset perturbation to 0
    await hallucinationSlider.fill('0');
    await expect(page.locator('body')).toContainText('ONAYLANDI');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/integral-tablolari-ve-bilgisayarli-cebir');

    // Traps tab
    await page.getByRole('tab', { name: /3 Kritik Öğrenci Tuzağı/i }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1:');
    await expect(page.locator('body')).toContainText('FARKLI GÖRÜNEN CAS ÇIKTILARINI HATALI ZANNETMEK');
    await expect(page.locator('body')).toContainText('TUZAK 2:');
    await expect(page.locator('body')).toContainText('CAS SAHTE SÜREKSİZLİKLERİNİ FARK ETMEMEK');

    // Quiz tab
    await page.getByRole('tab', { name: /Kavram Pekiştirme Quizi/i }).click();
    await expect(page.locator('body')).toContainText('3 Soruluk Kavram Sınavı');

    // Select options for questions
    await page.getByRole('button', { name: /Kısmi integrasyonun \(integration by parts\) ardışık uygulanmasından/i }).click();
    await page.getByRole('button', { name: /F₁\(x\) - F₂\(x\) = C \(sabit\) olduğunu veya her ikisinin de türevinin integrande/i }).click();
    await page.getByRole('button', { name: /Önerilen sembolik ters türevin biçimsel diferansiyel denetimi ve yüksek duyarlıklı/i }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Değerlendir/i }).click();
    await expect(page.locator('body')).toContainText('3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde integral tabloları ve CAS çözümlerini gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/integral-tablolari-ve-bilgisayarli-cebir');

    const codeSection = page.locator('section[aria-labelledby="tables-cas-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def reduction_exponential_integral');
    await expect(codeSection).toContainText('integral_tables_and_cas.py');
    await expect(codeSection).toContainText('Kenan AY');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/i }).click();
    await expect(codeContainer).toContainText('export function reductionExponentialIntegral');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/i }).click();
    await expect(codeContainer).toContainText('reduction_exponential_integral');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/i }).click();
    await expect(codeContainer).toContainText('reduction_exponential_integral');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/integral-tables-and-cas');

    await expect(page).toHaveTitle(/8\.6 Integral Tables and Computer Algebra Systems/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.6 Integral Tables and Computer Algebra Systems');

    await expect(page.locator('body')).toContainText('BRIDGE: Neuro-Symbolic AI, Lean 4 / AlphaProof & Automated CAS Auditing');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
