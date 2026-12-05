import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 8.5 Basit Kesirler Yöntemi Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/basit-kesirler-yontemi');

    await expect(page).toHaveTitle(/8\.5 Basit Kesirler Yöntemi/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.5 Basit Kesirler Yöntemiyle Rasyonel Fonksiyonların İntegrasyonu');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §8.5 (s. 480–489)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: State-Space AI Modelleri (S4, Mamba), Transfer Fonksiyonları ve Kutup Ayrışımı');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Model 1: Farklı Doğrusal Çarpanlar/ })
    ).toBeVisible();

    // Default golden case: ln(16/5) = ln(3.2) ≈ 1.163151
    await expect(page.locator('body')).toContainText('1.163151');
    await expect(page.locator('body')).toContainText('BELİRLİ İNTEGRAL ALANI');
    await expect(page.locator('body')).toContainText('BASİT KESİRLER AYRIŞIMI');
    await expect(page.locator('body')).toContainText('FTC TÜREV DOĞRULAMASI');
    await expect(page.locator('body')).toContainText('KUTUP VE TEKİLLİK');

    // Asymptote / Poles info
    await expect(page.locator('body')).toContainText('x = 1, x = -2');
  });

  test('integral sınır sürgüleri ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/basit-kesirler-yontemi');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('1.163151');

    const lowerSlider = page.locator('#pf-lower-slider');
    const upperSlider = page.locator('#pf-upper-slider');

    await expect(lowerSlider).toBeVisible();
    await expect(upperSlider).toBeVisible();

    // Adjust lower limit
    await lowerSlider.fill('2.2');
    await expect(lowerSlider).toHaveValue('2.2');

    // Adjust upper limit
    await upperSlider.fill('3.5');
    await expect(upperSlider).toHaveValue('3.5');

    // Quick preset click: [2, 3] (ln(3.2))
    await page.getByRole('button', { name: /\[2, 3\]/ }).click();

    // Reset button
    await page.getByRole('button', { name: /Sıfırla/i }).first().click();
    await expect(lowerSlider).toHaveValue('2');
    await expect(upperSlider).toHaveValue('3');
  });

  test('model değişimi tekrarlayan doğrusal, indirgenemeyen karesel ve bileşik kesirleri günceller', async ({ page }) => {
    await page.goto('/tr/konular/basit-kesirler-yontemi');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('1.163151');

    // Switch to Model 2: Tekrarlayan Doğrusal Çarpanlar (ln 2 + 0.5 ≈ 1.193147)
    await page.getByRole('tab', { name: 'Tekrarlayan (x - r)²' }).click();
    await expect(page.locator('body')).toContainText('1.193147');
    await expect(page.locator('body')).toContainText('(x + 1)²');

    // Switch to Model 3: İndirgenemeyen Karesel (17/4 ln 2 - 5π/8 ≈ 0.982381)
    await page.getByRole('tab', { name: 'İkinci Derece (x² + 1)' }).click();
    await expect(page.locator('body')).toContainText('0.982381');
    await expect(page.locator('body')).toContainText('x² + 1');

    // Switch to Model 4: Polinom Bölmesi (1.5 - 0.5 ln 2 ≈ 1.153426)
    await page.getByRole('tab', { name: /Polinom Bölmesi/ }).click();
    await expect(page.locator('body')).toContainText('1.153426');
    await expect(page.locator('body')).toContainText('x³ + x² + 1');
  });

  test('AI Köprüsü State-Space modelleri, kutup sönümü ve Mamba kazancını görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/basit-kesirler-yontemi');

    await expect(
      page.getByRole('heading', { level: 2, name: /Basit Kesirler Ayrışımı, Transfer Fonksiyonları ve State-Space Modelleri/i })
    ).toBeVisible();

    const decaySlider = page.locator('#ssm-decay-slider');
    const freqSlider = page.locator('#ssm-freq-slider');
    const orderSlider = page.locator('#ssm-order-slider');

    await expect(decaySlider).toBeVisible();
    await expect(freqSlider).toBeVisible();
    await expect(orderSlider).toBeVisible();

    // Verify initial values
    await expect(page.locator('body')).toContainText('TEMEL KUTUP KONUMU');
    await expect(page.locator('body')).toContainText('DARBE YANITI h(t=1)');
    await expect(page.locator('body')).toContainText('DİNAMİK KARARLILIK');
    await expect(page.locator('body')).toContainText('MAMBA HESAPLAMA KAZANCI');

    // Adjust decay slider
    await decaySlider.fill('-1.2');
    await expect(decaySlider).toHaveValue('-1.2');

    // Adjust order slider
    await orderSlider.fill('8');
    await expect(orderSlider).toHaveValue('8');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/basit-kesirler-yontemi');

    // Traps tab
    await page.getByRole('tab', { name: /3 Kritik Öğrenci Tuzağı/i }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1:');
    await expect(page.locator('body')).toContainText('POLİNOM BÖLMESİ YAPMADAN PARÇALAMAYA BAŞLAMAK');
    await expect(page.locator('body')).toContainText('TUZAK 2:');
    await expect(page.locator('body')).toContainText('TEKRARLAYAN ÇARPANLARDA TÜM KUVVETLERİ YAZMAMAK');

    // Quiz tab
    await page.getByRole('tab', { name: /Kavram Pekiştirme Quizi/i }).click();
    await expect(page.locator('body')).toContainText('3 Soruluk Kavram Sınavı');

    // Select options for questions
    await page.getByRole('button', { name: /Önce polinom bölmesi yapmak \(çünkü payın derecesi 3/i }).click();
    await page.getByRole('button', { name: /A \/ \(x - 2\) \+ B \/ \(x - 2\)²/i }).click();
    await page.getByRole('button', { name: /Rasyonel transfer fonksiyonunu bağımsız birinci derece kutuplara ayrıştırarak/i }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Değerlendir/i }).click();
    await expect(page.locator('body')).toContainText('3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde basit kesir integrasyonunu gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/basit-kesirler-yontemi');

    const codeSection = page.locator('section[aria-labelledby="partial-fractions-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def distinct_linear_integral');
    await expect(codeSection).toContainText('partial_fractions.py');
    await expect(codeSection).toContainText('Kenan AY');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/i }).click();
    await expect(codeContainer).toContainText('export function distinctLinearIntegral');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/i }).click();
    await expect(codeContainer).toContainText('F_distinct');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/i }).click();
    await expect(codeContainer).toContainText('distinct_linear_integral');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/partial-fractions');

    await expect(page).toHaveTitle(/8\.5 Integration of Rational Functions by Partial Fractions/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.5 Integration of Rational Functions by Partial Fractions');

    await expect(page.locator('body')).toContainText('BRIDGE: State-Space AI Models (S4, Mamba), Transfer Functions & Pole Decomposition');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
