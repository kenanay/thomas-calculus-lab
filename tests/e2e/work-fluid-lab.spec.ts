import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 6.5 İş ve Akışkan Kuvvetleri Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan altın değerlerini (1.560000 J) doğrular', async ({ page }) => {
    await page.goto('/tr/konular/is-ve-akiskan-kuvvetleri');

    await expect(page).toHaveTitle(/6\.5 İş ve Akışkan Kuvvetleri/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('6.5 İş ve Akışkan Kuvvetleri');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §6.5 (s. 395–404)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Physics-Informed Neural Networks (PINNs) & İş-Enerji Korunumu');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Riemann Katman Dilimleme & Kuvvet\/Basınç Profili/ })
    ).toBeVisible();

    // Default golden case: W = 1.560000 J (Hooke's law spring: k = 800 N/m, 5 cm to 8 cm)
    await expect(page.locator('body')).toContainText('1.5600');
    await expect(page.locator('body')).toContainText('1.560000 J (Altın)');
  });

  test('alt/üst sınır, prob, N dilim sayısı sürgüleri ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/is-ve-akiskan-kuvvetleri');

    const lowerInput = page.getByRole('slider', { name: 'İntegral alt sınırı a' });
    const upperInput = page.getByRole('slider', { name: 'İntegral üst sınırı b' });
    const nInput = page.getByRole('slider', { name: 'Riemann dilim sayısı N' });
    const probeInput = page.getByRole('slider', { name: 'Prob noktası konumu' });

    await expect(lowerInput).toBeVisible();
    await expect(upperInput).toBeVisible();
    await expect(nInput).toBeVisible();
    await expect(probeInput).toBeVisible();

    // Adjust probe position
    await probeInput.fill('0.07');
    await expect(page.locator('body')).toContainText('7.0 cm');

    // Adjust N slices
    await nInput.fill('20');
    await expect(page.locator('body')).toContainText('Dilim Toplamı (20)');

    // Click Reset
    await page.getByRole('button', { name: /sıfırla/i }).click();
    await expect(page.locator('body')).toContainText('Dilim Toplamı (10)');
  });

  test('model değişimi tank boşaltma, hidrostatik kuvvet ve kablo modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/is-ve-akiskan-kuvvetleri');

    // Ensure hydration is complete by waiting for default golden value
    await expect(page.locator('body')).toContainText('1.560000 J (Altın)');

    // Switch to Model 2: Su Tankı Boşaltma [0, 4] m -> ~1970406.91 J
    await page.getByRole('button', { name: /2\.\s*Su Tankı Boşaltma/i }).click();
    await expect(page.locator('body')).toContainText('1970406');

    // Switch to Model 3: Baraj Sıvı Kuvveti [1, 3] m -> 156800 N
    await page.getByRole('button', { name: /3\.\s*Baraj Sıvı Kuvveti/i }).click();
    await expect(page.locator('body')).toContainText('156800');

    // Switch to Model 4: Kablo Çekme [0, 50] m -> 24500 J
    await page.getByRole('button', { name: /4\.\s*Kablo Çekme/i }).click();
    await expect(page.locator('body')).toContainText('24500');
  });

  test('AI & PINN köprüsü adım sayısı sürgüsü ve Hamiltonyen iş-enerji korunumunu simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/is-ve-akiskan-kuvvetleri');

    await expect(
      page.getByRole('heading', { level: 2, name: /Physics-Informed Neural Networks \(PINN\) & İş-Enerji Korunumu/ })
    ).toBeVisible();

    const stepSlider = page.getByRole('slider', { name: 'Zaman adımı çözünürlüğü' });
    await expect(stepSlider).toBeVisible();
    await stepSlider.fill('32');

    await expect(page.locator('body')).toContainText('PINN Enerji Sapması');
    await expect(page.locator('body')).toContainText('Kısıtsız YSA Sapması');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/is-ve-akiskan-kuvvetleri');

    // Check Traps tab
    await page.getByRole('button', { name: /3 Kritik Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1:');
    await expect(page.locator('body')).toContainText('Sabit Kuvvet Yanılgısı');

    // Switch to Quiz tab
    await page.getByRole('button', { name: /Kavrama Quizi/ }).click();
    await expect(page.locator('body')).toContainText('Thomas 6.5 İş ve Akışkan Kuvvetleri Değerlendirmesi');

    // Answer Q1 with correct answer: W = ½ k (b² - a²)
    await page.getByRole('button', { name: 'W = ½ k (b² - a²)' }).click();
    await page.getByRole('button', { name: 'Testi Tamamla ve Puanla' }).click();
    await expect(page.locator('body')).toContainText('Açıklama:');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve kopyalama çalışır', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/is-ve-akiskan-kuvvetleri');

    const codeSection = page.locator('section[aria-labelledby="work-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Default is Python
    await expect(codeContainer).toContainText('def simpson_work');
    await expect(codeSection).toContainText('work_fluid.py');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeContainer).toContainText('export function exactSpringWork');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeContainer).toContainText('#include <iostream>');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeContainer).toContainText('pub fn simpson_work');

    // Test copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir, erişilebilirlik (0 ihlal) geçer', async ({ page }) => {
    await page.goto('/en/topics/work-and-fluid-forces');

    await expect(page).toHaveTitle(/6\.5 Work and Fluid Forces/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('6.5 Work and Fluid Forces');

    // Developer attribution
    await expect(page.locator('body')).toContainText('Kenan AY');
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e');

    // Axe-core accessibility scan: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
