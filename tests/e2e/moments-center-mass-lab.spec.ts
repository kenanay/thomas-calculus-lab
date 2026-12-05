import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 6.6 Momentler ve Kütle Merkezleri Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan altın değerlerini ((0, 1.6), A=32/3) doğrular', async ({ page }) => {
    await page.goto('/tr/konular/momentler-ve-kutle-merkezleri');

    await expect(page).toHaveTitle(/6\.6 Momentler ve Kütle Merkezleri/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('6.6 Momentler ve Kütle Merkezleri');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §6.6 (s. 404–416)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: İnsansı Robotik, ZMP & Kütle Merkezi (CoM) Denge Kontrolü');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Düzlemsel Levha Geometrisi, Momentler & Kütle Merkezi/ })
    ).toBeVisible();

    // Default golden case: Parabola y = 4 - x^2 on [-2, 2] => Centroid = (0, 1.6), Area = 32/3
    await expect(page.locator('body')).toContainText('(0.0000, 1.6000) (Altın)');
    await expect(page.locator('body')).toContainText('32/3 ≈ 10.6667');
  });

  test('alt/üst sınır, prob, N şerit sayısı sürgüleri ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/momentler-ve-kutle-merkezleri');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('(0.0000, 1.6000) (Altın)');

    const lowerInput = page.getByRole('slider', { name: 'İntegral alt sınırı a' });
    const upperInput = page.getByRole('slider', { name: 'İntegral üst sınırı b' });
    const nInput = page.getByRole('slider', { name: 'Riemann şerit sayısı N' });
    const probeInput = page.getByRole('slider', { name: 'Prob noktası konumu' });

    await expect(lowerInput).toBeVisible();
    await expect(upperInput).toBeVisible();
    await expect(nInput).toBeVisible();
    await expect(probeInput).toBeVisible();

    // Adjust probe position
    await probeInput.fill('0.8');
    await expect(page.locator('body')).toContainText('0.80');

    // Adjust N strips
    await nInput.fill('24');
    await expect(page.locator('body')).toContainText('24');

    // Click Reset
    await page.getByRole('button', { name: /sıfırla/i }).click();
    await expect(nInput).toHaveValue('10');
  });

  test('model değişimi yarım daire, dik üçgen ve değişken çubuk modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/momentler-ve-kutle-merkezleri');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('(0.0000, 1.6000) (Altın)');

    // Switch to Model 2: Yarım Daire (r=3) [-3, 3] => Area = 4.5*pi ~ 14.1372, yBar = 4/pi ~ 1.2732
    await page.getByRole('button', { name: /2\.\s*Yarım Daire/i }).click();
    await expect(page.locator('body')).toContainText('14.1372');
    await expect(page.locator('body')).toContainText('1.2732');

    // Switch to Model 3: Dik Üçgen Levha [0, 3] => Area = 9.0000, Centroid = (1.0000, 2.0000)
    await page.getByRole('button', { name: /3\.\s*Dik Üçgen Levha/i }).click();
    await expect(page.locator('body')).toContainText('9.0000');
    await expect(page.locator('body')).toContainText('(1.0000, 2.0000)');

    // Switch to Model 4: Değişken Çubuk (1B) [0, 2] => Mass = 10.0000, xBar = 1.4000
    await page.getByRole('button', { name: /4\.\s*Değişken Çubuk/i }).click();
    await expect(page.locator('body')).toContainText('10.0000');
    await expect(page.locator('body')).toContainText('1.4000');
  });

  test('AI & Robotik köprüsü adım sayısı ve ayak genişliği sürgüsüyle ZMP dengesini simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/momentler-ve-kutle-merkezleri');

    await expect(
      page.getByRole('heading', { level: 2, name: /İki Ayaklı Robotik, Sıfır Moment Noktası \(ZMP\)/ })
    ).toBeVisible();

    const stepSlider = page.getByRole('slider', { name: 'Zaman adımı çözünürlüğü' });
    const footSlider = page.getByRole('slider', { name: 'Ayak temas poligonu genişliği' });
    await expect(stepSlider).toBeVisible();
    await expect(footSlider).toBeVisible();

    await stepSlider.fill('36');
    await footSlider.fill('0.24');

    await expect(page.locator('body')).toContainText('Denge Poligon Sınırı');
    await expect(page.locator('body')).toContainText('Stabilize Maks ZMP');
    await expect(page.locator('body')).toContainText('Kısıtsız Maks ZMP');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/momentler-ve-kutle-merkezleri');

    // Check Traps tab
    await page.getByRole('button', { name: /3 Kritik Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1:');
    await expect(page.locator('body')).toContainText('Moment İsimlerini Eksenlerle Ters Anlamak');

    // Switch to Quiz tab
    await page.getByRole('button', { name: /Kavrama Quizi/ }).click();
    await expect(page.locator('body')).toContainText('Thomas 6.6 Momentler ve Kütle Merkezleri Değerlendirmesi');

    // Answer Q1 with correct option
    await page.getByRole('button', { name: /Dikey şeridin ağırlık merkezi ortalama yükseklik/i }).click();
    await page.getByRole('button', { name: 'Testi Tamamla ve Puanla' }).click();
    await expect(page.locator('body')).toContainText('Açıklama:');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve kopyalama çalışır', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/momentler-ve-kutle-merkezleri');

    const codeSection = page.locator('section[aria-labelledby="moments-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Default is Python
    await expect(codeContainer).toContainText('def exact_parabolic_centroid');
    await expect(codeSection).toContainText('moments_centroid.py');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeContainer).toContainText('export function exactParabolicCentroid');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeContainer).toContainText('#include <iostream>');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeContainer).toContainText('pub fn exact_parabolic_centroid');

    // Test copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir, erişilebilirlik (0 ihlal) geçer', async ({ page }) => {
    await page.goto('/en/topics/moments-and-centers-of-mass');

    await expect(page).toHaveTitle(/6\.6 Moments and Centers of Mass/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('6.6 Moments and Centers of Mass');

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
