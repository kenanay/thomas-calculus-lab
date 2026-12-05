import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 6.4 Dönel Yüzeylerin Alanları Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan altın değerlerini (≈ 19.835809) doğrular', async ({ page }) => {
    await page.goto('/tr/konular/donel-yuzeylerin-alanlari');

    await expect(page).toHaveTitle(/6\.4 Dönel Yüzeylerin Alanları/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('6.4 Dönel Yüzeylerin Alanları');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §6.4 (s. 390–395)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: 3B Mesh Alanı, UV Unwrapping & Fotometrik Akı (Radiance Flux)');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Kesik Koni Şerit Yakınsaması & Diferansiyel Yüzey Probu/ })
    ).toBeVisible();

    // Default golden case: S = (8pi/3)(3sqrt(3) - 2sqrt(2)) ~ 19.835809
    await expect(page.locator('body')).toContainText('19.835809');
  });

  test('alt/üst sınır, prob, N şerit sayısı sürgüleri ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/donel-yuzeylerin-alanlari');

    const lowerInput = page.getByRole('slider', { name: 'İntegral alt sınırı a' });
    const upperInput = page.getByRole('slider', { name: 'İntegral üst sınırı b' });
    const nInput = page.getByRole('slider', { name: 'Kesik koni şerit sayısı N' });
    const probeInput = page.getByRole('slider', { name: 'Prob noktası konumu' });

    await expect(lowerInput).toBeVisible();
    await expect(upperInput).toBeVisible();
    await expect(nInput).toBeVisible();
    await expect(probeInput).toBeVisible();

    // Adjust probe position
    await probeInput.fill('1.8');
    await expect(page.locator('body')).toContainText('1.80');

    // Adjust N bands
    await nInput.fill('24');
    await expect(page.locator('body')).toContainText('Şeritler (N=24)');

    // Click Reset
    await page.getByRole('button', { name: /sıfırla/i }).click();
    await expect(page.locator('body')).toContainText('Şeritler (N=10)');
  });

  test('model değişimi koni, parabol y-ekseni ve Cebrail Borusu modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/donel-yuzeylerin-alanlari');

    // Switch to Model 2: y = x [0, 2] -> 4*sqrt(2)*pi ~ 17.771532
    await page.getByText(/2\.\s*y = x \[0, 2\]/i).click();
    await expect(page.locator('body')).toContainText('17.771532');

    // Switch to Model 3: y = x^2 [0, 1] y-ekseni -> (pi/6)(5*sqrt(5) - 1) ~ 5.330414
    await page.getByText(/3\.\s*y = x² \[0, 1\]/i).click();
    await expect(page.locator('body')).toContainText('5.330414');

    // Switch to Model 4: y = 1/x [1, 4] Cebrail Borusu
    await page.getByText(/4\.\s*y = 1\/x \[1, 4\]/i).click();
    await expect(page.locator('body')).toContainText('Cebrail Borusu');
  });

  test('AI & 3B Mesh köprüsü halka sayısı, yüz sayısı ve fotometrik ışınımı simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/donel-yuzeylerin-alanlari');

    await expect(
      page.getByRole('heading', { level: 2, name: /3B Yüzey Ağı \(Mesh\) Alanı, UV Doku Haritalama & Fotometrik Işınım Akısı/ })
    ).toBeVisible();

    const ringSlider = page.getByRole('slider', { name: 'Eksenel halka sayısı' });
    await expect(ringSlider).toBeVisible();
    await ringSlider.fill('24');

    await expect(page.locator('body')).toContainText('Çokgen Yüz Sayısı');
    await expect(page.locator('body')).toContainText('Toplam Işınım Gücü');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/donel-yuzeylerin-alanlari');

    // Check Traps tab
    await page.getByRole('button', { name: /3 Kritik Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1:');
    await expect(page.locator('body')).toContainText('Silindir Yanılgısı');

    // Switch to Quiz tab
    await page.getByRole('button', { name: /Kavrama Quizi/ }).click();
    await expect(page.locator('body')).toContainText('Thomas 6.4 Dönel Yüzey Alanı Değerlendirmesi');

    // Answer Q1 with correct answer: dS = 2π f(x) √(1 + [f'(x)]²) dx
    await page.getByRole('button', { name: /dS = 2π f\(x\) √\(1 \+ \[f'\(x\)\]²\) dx/ }).click();
    await page.getByRole('button', { name: 'Testi Tamamla ve Puanla' }).click();
    await expect(page.locator('body')).toContainText('Açıklama:');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve kopyalama çalışır', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/donel-yuzeylerin-alanlari');

    const codeSection = page.locator('section[aria-labelledby="surface-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Default is Python
    await expect(codeContainer).toContainText('def simpson_surface_area');
    await expect(codeSection).toContainText('surface_area.py');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeContainer).toContainText('export function exactSurfaceArea');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeContainer).toContainText('#include <iostream>');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeContainer).toContainText('pub fn simpson_surface_area');

    // Test copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir, erişilebilirlik (0 ihlal) geçer', async ({ page }) => {
    await page.goto('/en/topics/areas-of-surfaces-of-revolution');

    await expect(page).toHaveTitle(/6\.4 Areas of Surfaces of Revolution/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('6.4 Areas of Surfaces of Revolution');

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
