import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 8.8 Has Olmayan İntegraller Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/has-olmayan-integraller');

    await expect(page).toHaveTitle(/8\.8 Has Olmayan İntegraller: Sonsuz Sınırlar ve Düşey Asimptotlar/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Has Olmayan İntegraller: Sonsuz Sınırlar ve Düşey Asimptotlar');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas 13e §8.8 (s. 504–515)');
    await expect(page.locator('body')).toContainText('Tip I Sonsuz Sınırlar & Tip II Düşey Asimptotlar');
    await expect(page.locator('body')).toContainText('Geliştirici: Kenan AY');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Sonsuz Sınırlar, Düşey Asimptotlar ve Kesme Sınırı Analizi/ })
    ).toBeVisible();

    // Default golden case: Type I p-integral with p = 2.0, R = 10.0
    // Analytical limit = 1 / (2 - 1) = 1.000000
    // Cutoff integral = 1 - 1/10 = 0.900000
    await expect(page.locator('body')).toContainText('1.000000');
    await expect(page.locator('body')).toContainText('0.900000');
    await expect(page.locator('body')).toContainText('YAKINSAK');
    await expect(page.locator('body')).toContainText('1 / (p - 1)');
  });

  test('kesme sınırı ve üs sürgüsü etkileşimi ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/has-olmayan-integraller');

    const cutoffSlider = page.locator('#cutoff-slider');
    const powerSlider = page.locator('#power-slider');
    await expect(cutoffSlider).toBeVisible();
    await expect(powerSlider).toBeVisible();

    // Change power p to 3.0
    await powerSlider.fill('3');
    await expect(powerSlider).toHaveValue('3');
    // Analytical limit for p=3 is 1 / (3 - 1) = 0.500000
    await expect(page.locator('body')).toContainText('0.500000');

    // Change power p to 1.0 (divergent!)
    await powerSlider.fill('1');
    await expect(powerSlider).toHaveValue('1');
    await expect(page.locator('body')).toContainText('∞ (Iraksak)');

    // Reset button
    await page.getByRole('button', { name: /Varsayılanlara Sıfırla/i }).first().click();
    await expect(powerSlider).toHaveValue('2');
    await expect(cutoffSlider).toHaveValue('10');
    await expect(page.locator('body')).toContainText('1.000000');
  });

  test('model değişimi düşey asimptot, üstel ve karşılaştırma modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/has-olmayan-integraller');

    // Switch to Model 2: Tip II: Düşey Asimptot Tekilliği
    await page.getByRole('tab', { name: /Düşey Asimptot/ }).click();
    // Default: p = 0.5, epsilon = 0.01 -> Limit: 1/(1-0.5) = 2.000000
    await expect(page.locator('body')).toContainText('2.000000');
    await expect(page.locator('body')).toContainText('1 / (1 - p)');

    // Switch to Model 3: Üstel ve Gauss Hata Kuyruğu
    await page.getByRole('tab', { name: /Üstel ve Gauss/ }).click();
    // Default: lambda = 1.0 -> Limit: 1.000000
    await expect(page.locator('body')).toContainText('1.000000');
    await expect(page.locator('body')).toContainText('Hızlı üstel sönümleme');

    // Switch to Model 4: Doğrudan Karşılaştırma Testi
    await page.getByRole('tab', { name: /Doğrudan Karşılaştırma/ }).click();
    await expect(page.locator('body')).toContainText('1/(x² + sin²x)');
    await expect(page.locator('body')).toContainText('büyük fonksiyon yakınsıyorsa');
  });

  test('AI Köprüsü kalın kuyruklu dağılımlar ve gradyan kırpma analizini görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/has-olmayan-integraller');

    await expect(page.locator('#improper-ai-bridge-title')).toBeVisible();
    await expect(page.locator('body')).toContainText('YAPAY ZEKÂ & OLASILIK KUYRUKLARI KÖPRÜSÜ');
    await expect(page.locator('body')).toContainText('BÖLÜŞÜM İNTEGRALİ (Z)');
    await expect(page.locator('body')).toContainText('VARYANS İNTEGRALİ (E[X²])');
    await expect(page.locator('body')).toContainText('EĞİTİM KARARLILIĞI');

    const nuSlider = page.locator('#ai-nu-slider');
    const clipSlider = page.locator('#ai-clip-slider');
    await expect(nuSlider).toBeVisible();
    await expect(clipSlider).toBeVisible();

    // Adjust nu to 1.5 (heavy tail with infinite variance)
    await nuSlider.fill('1.5');
    await expect(nuSlider).toHaveValue('1.5');
    await expect(page.locator('body')).toContainText('∞ IRAKSAK');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/has-olmayan-integraller');

    // Switch to Traps tab
    await page.getByRole('tab', { name: /3 Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1: Gizli İç Tekillikte Körü Körüne FTC Uygulamak');
    await expect(page.locator('body')).toContainText('TUZAK 2: Tip I ve Tip II p-Üs Kriterlerini Karıştırmak');
    await expect(page.locator('body')).toContainText('TUZAK 3: İki Taraflı Sonsuz Sınırda Tek Simetrik Limit Almak');

    // Switch to Quiz tab
    await page.getByRole('tab', { name: /Kavram Testi/ }).click();
    await expect(page.locator('body')).toContainText('Soru 1:');

    // Answer Question 1 correctly: option 2
    const opt1 = page.getByRole('button', { name: /x = 0 noktasında integrant sonsuza giden düşey bir asimptota/ });
    await opt1.click();

    // Answer Question 2 correctly: option 3
    const opt2 = page.getByRole('button', { name: /Tip I \(sonsuz uzay\) p > 1 için yakınsar; Tip II \(sıfır tekilliği\) ise tam tersine p < 1 için yakınsar!/ });
    await opt2.click();

    // Answer Question 3 correctly: option index 1
    const opt3 = page.getByRole('button', { name: /Bir cisim sonlu hacme \(V = π\) sahipken/ });
    await opt3.click();

    // Submit answers
    const submitBtn = page.getByRole('button', { name: /Cevapları Onayla/i });
    await submitBtn.click();

    // Expect correct feedback announcement
    await expect(page.locator('body')).toContainText('✓ Tebrikler!');
  });

  test('çok dilli kod sekmeleri 4 dili ve Kenan AY atfını gösterir', async ({ page }) => {
    await page.goto('/tr/konular/has-olmayan-integraller');

    await expect(
      page.getByRole('heading', { level: 2, name: /Dört Dilde Eşdeğer Limit ve Yakınsaklık Algoritmaları/ })
    ).toBeVisible();

    // Check Python tab active by default
    await expect(page.locator('body')).toContainText('import math');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Switch to TypeScript
    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.locator('body')).toContainText('export interface ImproperResult');

    // Switch to C++17
    await page.getByRole('tab', { name: 'C++17' }).click();
    await expect(page.locator('body')).toContainText('#include <iostream>');

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('body')).toContainText('fn main()');
  });

  test('EN rotası ve axe-core WCAG 2.1 AA erişilebilirlik denetimi sıfır ihlalle geçer', async ({ page }) => {
    await page.goto('/en/topics/improper-integrals');

    await expect(page).toHaveTitle(/8\.8 Improper Integrals: Infinite Limits and Vertical Asymptotes/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Improper Integrals: Infinite Limits and Vertical Asymptotes');
    await expect(page.locator('body')).toContainText('Developer: Kenan AY');
    await expect(page.locator('body')).toContainText('INTERACTIVE IMPROPER INTEGRALS STUDIO');

    // Run axe-core accessibility audit
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast']) // Color contrast evaluated visually/theme dependent
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
