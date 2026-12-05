import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 8.4 Trigonometrik Değişken Değiştirme Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-degisken-degistirme');

    await expect(page).toHaveTitle(/8\.4 Trigonometrik Değişken Değiştirme/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.4 Trigonometrik Değişken Değiştirme');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §8.4 (s. 475–480)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Normalizing Flows, Difeomorfizmler ve 1B Jacobian Koordinat Dönüşümleri');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Model 1: Sinüs Dönüşümü/ })
    ).toBeVisible();

    // Default golden case: π ≈ 3.141593
    await expect(page.locator('body')).toContainText('3.141593');
    await expect(page.locator('body')).toContainText('BELİRLİ İNTEGRAL ALANI');
    await expect(page.locator('body')).toContainText('KULLANILAN DÖNÜŞÜM');
    await expect(page.locator('body')).toContainText('FTC TÜREV DOĞRULAMASI');

    // Reference Right Triangle section
    await expect(page.locator('body')).toContainText('REFERANS DİK ÜÇGENİ');
    await expect(page.locator('body')).toContainText('Hipotenüs');
  });

  test('integral sınırları ve parametre sürgüleri ile sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-degisken-degistirme');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('3.141593');

    const lowerSlider = page.locator('#trig-sub-lower-slider');
    const upperSlider = page.locator('#trig-sub-upper-slider');
    const paramASlider = page.locator('#trig-sub-param-a-slider');

    await expect(lowerSlider).toBeVisible();
    await expect(upperSlider).toBeVisible();
    await expect(paramASlider).toBeVisible();

    // Adjust lower limit
    await lowerSlider.fill('0.5');
    await expect(lowerSlider).toHaveValue('0.5');

    // Adjust upper limit
    await upperSlider.fill('1.5');
    await expect(upperSlider).toHaveValue('1.5');

    // Quick preset click: [0, 2]
    await page.getByRole('button', { name: /\[0, 2\]/ }).click();

    // Reset button
    await page.getByRole('button', { name: /Sıfırla/i }).first().click();
    await expect(lowerSlider).toHaveValue('0');
  });

  test('model değişimi tanjant, sekant ve tam kare değerlerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-degisken-degistirme');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('3.141593');

    // Switch to Model 2: Tanjant
    await page.getByRole('tab', { name: 'Tanjant (a² + x²)' }).click();
    await expect(page.locator('body')).toContainText('0.707107');
    await expect(page.locator('body')).toContainText('1 + x^2');

    // Switch to Model 3: Sekant
    await page.getByRole('tab', { name: 'Sekant (x² - a²)' }).click();
    await expect(page.locator('body')).toContainText('0.523599');
    await expect(page.locator('body')).toContainText('x^2 - 4');

    // Switch to Model 4: Tam Kare
    await page.getByRole('tab', { name: 'Tam Kare + Tanjant' }).click();
    await expect(page.locator('body')).toContainText('0.881374');
    await expect(page.locator('body')).toContainText('(x - 1)² + 4');
  });

  test('AI Köprüsü Normalizing Flows ve Jacobian koordinat dönüşümünü görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-degisken-degistirme');

    await expect(
      page.getByRole('heading', { level: 2, name: /Normalizing Flows, Difeomorfizmler ve Jacobian/i })
    ).toBeVisible();

    const scaleSlider = page.locator('#flow-scale-slider');
    const angleSlider = page.locator('#flow-angle-slider');

    await expect(scaleSlider).toBeVisible();
    await expect(angleSlider).toBeVisible();

    // Verify initial Jacobian and density values
    await expect(page.locator('body')).toContainText('1D JACOBIAN DETERMINANTI');
    await expect(page.locator('body')).toContainText('FİZİKSEL DAĞILIM YOĞUNLUĞU');

    // Adjust scale slider
    await scaleSlider.fill('3');
    await expect(scaleSlider).toHaveValue('3');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/trigonometrik-degisken-degistirme');

    // Traps tab
    await page.getByRole('button', { name: /3 Kritik Öğrenci Tuzağı/i }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1:');
    await expect(page.locator('body')).toContainText('dx DİFERANSİYELİNİ DÖNÜŞTÜRMEYİ UNUTMAK');

    // Quiz tab
    await page.getByRole('button', { name: /Kavram Pekiştirme Quizi/i }).click();
    await expect(page.locator('body')).toContainText('3 Soruluk Kavram Sınavı');

    // Select options for questions
    await page.getByRole('button', { name: /x = 3 sin\(θ\), dx = 3 cos\(θ\) dθ/i }).click();
    await page.getByRole('button', { name: /√\(a² \+ x²\) \(çünkü Pisagor teoremine göre/i }).click();
    await page.getByRole('button', { name: /Uzamsal koordinat dönüşümünün 1 boyutlu Jacobian/i }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Değerlendir/i }).click();
    await expect(page.locator('body')).toContainText('3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde trigonometrik değişken değiştirmeyi gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/trigonometrik-degisken-degistirme');

    const codeSection = page.locator('section[aria-labelledby="trig-sub-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def sine_substitution');
    await expect(codeSection).toContainText('trigonometric_substitutions.py');
    await expect(codeSection).toContainText('Kenan AY');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/i }).click();
    await expect(codeContainer).toContainText('export function sineSubstitution');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/i }).click();
    await expect(codeContainer).toContainText('F_sine');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/i }).click();
    await expect(codeContainer).toContainText('sine_substitution');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/trigonometric-substitutions');

    await expect(page).toHaveTitle(/8\.4 Trigonometric Substitutions/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('8.4 Trigonometric Substitutions');

    await expect(page.locator('body')).toContainText('BRIDGE: Normalizing Flows, Diffeomorphisms & 1D Jacobian Coordinate Transforms');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
