import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 6.3 Yay Uzunluğu Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan altın değerlerini (13/6 ≈ 2.166667) doğrular', async ({ page }) => {
    await page.goto('/tr/konular/yay-uzunlugu');

    await expect(page).toHaveTitle(/6\.3 Yay Uzunluğu/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('6.3 Yay Uzunluğu');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §6.3 (s. 384–391)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Robotik Yörünge Parametrelendirmesi & Sarsıntı (Jerk) Yok Etme');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Çokgen Kiriş Yakınsaması & Teğetsel Diferansiyel Üçgen/ })
    ).toBeVisible();

    // Default golden case: L = 13/6 ~ 2.166667
    await expect(page.locator('body')).toContainText('2.166667');
  });

  test('alt/üst sınır, prob, N kiriş sayısı sürgüleri ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/yay-uzunlugu');

    const lowerInput = page.getByRole('slider', { name: 'İntegral alt sınırı a' });
    const upperInput = page.getByRole('slider', { name: 'İntegral üst sınırı b' });
    const nInput = page.getByRole('slider', { name: 'Çokgen kiriş sayısı N' });
    const probeInput = page.getByRole('slider', { name: 'Prob noktası konumu' });

    await expect(lowerInput).toBeVisible();
    await expect(upperInput).toBeVisible();
    await expect(nInput).toBeVisible();
    await expect(probeInput).toBeVisible();

    // Adjust probe position
    await probeInput.fill('0.8');
    await expect(page.locator('body')).toContainText('0.80');

    // Adjust N chords
    await nInput.fill('20');
    await expect(page.locator('body')).toContainText('Kirişler (N=20)');

    // Click Reset
    await page.getByRole('button', { name: /sıfırla/i }).click();
    await expect(page.locator('body')).toContainText('Kirişler (N=8)');
  });

  test('model değişimi rasyonel dy, rasyonel dx ve parabol modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/yay-uzunlugu');

    // Switch to Model 2: x = y^3/3 + 1/(4y) [1, 3] -> 53/6 = 8.833333
    await page.getByText(/2\.\s*x = y³\/3/i).click();
    await expect(page.locator('body')).toContainText('8.833333');

    // Switch to Model 3: y = x^3/6 + 1/(2x) [1, 2] -> 17/12 = 1.416667
    await page.getByText(/3\.\s*y = x³\/6/i).click();
    await expect(page.locator('body')).toContainText('1.416667');

    // Switch to Model 4: y = x^2 [0, 1] -> ~1.478943
    await page.getByText(/4\.\s*y = x²/i).click();
    await expect(page.locator('body')).toContainText('1.478943');
  });

  test('Robotik AI köprüsü sabit hız, yörünge adımları ve sarsıntı (jerk) azaltımını simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/yay-uzunlugu');

    await expect(
      page.getByRole('heading', { level: 2, name: /Otonom Araç & Robotik Kol Yörüngelerinde Yay Uzunluğu Parametrelendirmesi/ })
    ).toBeVisible();

    const stepSlider = page.getByRole('slider', { name: 'Yörünge ayrıklaştırma nokta sayısı' });
    await expect(stepSlider).toBeVisible();
    await stepSlider.fill('30');

    await expect(page.locator('body')).toContainText('Mekanik Sarsıntı Azalımı');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/yay-uzunlugu');

    // Check Tabs
    await page.getByRole('button', { name: /3 Kritik Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1:');
    await expect(page.locator('body')).toContainText('Karekökü Terim Terim Dışarı Çıkarma Hatası');

    // Switch to Quiz
    await page.getByRole('button', { name: /Kavrama Quizi/ }).click();
    await expect(page.locator('body')).toContainText('Thomas 6.3 Yay Uzunluğu Kavrama Değerlendirmesi');

    // Answer Q1 with correct answer
    await page.getByRole('button', { name: /dL = √\(1 \+ \[f'\(x\)\]²\) dx/ }).click();
    await page.getByRole('button', { name: 'Testi Tamamla ve Puanla' }).click();
    await expect(page.locator('body')).toContainText('Açıklama:');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve kopyalama çalışır', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/yay-uzunlugu');

    const codeContainer = page.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Default is Python
    await expect(codeContainer).toContainText('def simpson_arc_length');
    await expect(page.locator('body')).toContainText('arc_length.py');

    // Switch to TypeScript
    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeContainer).toContainText('export function exactArcLength');

    // Switch to C++17
    await page.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeContainer).toContainText('#include <iostream>');

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeContainer).toContainText('pub fn simpson_arc_length');

    // Test copy button
    const copyBtn = page.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(page.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir, erişilebilirlik (0 ihlal) geçer', async ({ page }) => {
    await page.goto('/en/topics/arc-length');

    await expect(page).toHaveTitle(/6\.3 Arc Length/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('6.3 Arc Length');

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
