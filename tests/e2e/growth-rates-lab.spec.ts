import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 7.4 Bağıl Büyüme Oranları Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/bagil-buyume-oranlari');

    await expect(page).toHaveTitle(/7\.4 Bağıl Büyüme Oranları/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('7.4 Bağıl Büyüme Oranları');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §7.4 (s. 449–455)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: Büyük Dil Modellerinde (LLM) Transformer Dikkat Matrisi O(N²) Karmaşıklığı');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Büyüme Oranı ve Limit Kontrolleri/ })
    ).toBeVisible();

    // Default golden case: x = 10, e^10 vs 10^3
    await expect(page.locator('body')).toContainText('f(x) DEĞERİ');
    await expect(page.locator('body')).toContainText('g(x) DEĞERİ');
    await expect(page.locator('body')).toContainText('BAĞIL ORAN (f / g)');
    await expect(page.locator('body')).toContainText('BÜYÜK-O SINIFI');
    await expect(page.locator('body')).toContainText('x^3 = o(e^x)');
  });

  test('inceleme noktası probe ve model parametresi sürgüleri ile sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/bagil-buyume-oranlari');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('x^3 = o(e^x)');

    const probeSlider = page.locator('#probe-x-slider');
    const paramSlider = page.locator('#model-param-slider');

    await expect(probeSlider).toBeVisible();
    await expect(paramSlider).toBeVisible();

    // Adjust probe x
    await probeSlider.fill('15');
    await expect(probeSlider).toHaveValue('15');

    // Adjust parameter k
    await paramSlider.fill('4');
    await expect(paramSlider).toHaveValue('4');

    // Quick preset click: x = 6
    await page.getByRole('button', { name: /x = 6/ }).click();
    await expect(probeSlider).toHaveValue('6');

    // Quick preset click: x = 10 ⭐
    await page.getByRole('button', { name: /x = 10 ⭐/ }).click();
    await expect(probeSlider).toHaveValue('10');

    // Reset button
    await page.getByRole('button', { name: /Parametreleri Sıfırla/i }).click();
    await expect(paramSlider).toHaveValue('3');
  });

  test('model değişimi logaritmik sönümleme, eşdeğer büyüme ve Transformer karmaşıklığını günceller', async ({ page }) => {
    await page.goto('/tr/konular/bagil-buyume-oranlari');

    // Ensure hydration
    await expect(page.locator('body')).toContainText('x^3 = o(e^x)');

    // Switch to Model 2: Logaritmik Sönümleme
    await page.getByRole('button', { name: /Logaritmik Sönümleme/ }).click();
    await expect(page.locator('body')).toContainText('ln(x)');
    await expect(page.locator('body')).toContainText('g daha hızlı');

    // Switch to Model 3: Eşdeğer Büyüme
    await page.getByRole('button', { name: /Eşdeğer Büyüme/ }).click();
    await expect(page.locator('body')).toContainText('√(x² + C)');
    await expect(page.locator('body')).toContainText('aynı hızda');

    // Switch to Model 4: Transformer Dikkat
    await page.getByRole('button', { name: /Transformer Dikkat/ }).click();
    await expect(page.locator('body')).toContainText('O(N) = o(N^2)');
  });

  test('AI Köprüsü dizi uzunluğu N ve baş boyutu d sürgüleri ile kuadratik bellek patlamasını görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/bagil-buyume-oranlari');

    await expect(
      page.getByRole('heading', { level: 2, name: /Transformer Self-Attention Kuadratik Ölçekleme/ })
    ).toBeVisible();

    const seqSlider = page.locator('#seq-length-slider');
    const headSlider = page.locator('#head-dim-slider');

    await expect(seqSlider).toBeVisible();
    await expect(headSlider).toBeVisible();

    // Adjust sequence length N
    await seqSlider.fill('4096');
    await expect(seqSlider).toHaveValue('4096');
    await expect(page.locator('body')).toContainText('4096 Token');

    // Adjust head dimension d
    await headSlider.fill('128');
    await expect(headSlider).toHaveValue('128');
    await expect(page.locator('body')).toContainText('d = 128');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/bagil-buyume-oranlari');

    // Traps tab
    await page.getByRole('tab', { name: /3 Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('Tuzak 1:');
    await expect(page.locator('body')).toContainText('Sabit Çarpanın Büyüme Hızını Değiştirdiğini Sanmak');

    // Quiz tab
    await page.getByRole('tab', { name: /İnteraktif Quiz/ }).click();
    await expect(page.locator('body')).toContainText('Soru 1:');

    // Select options for questions
    await page.getByRole('button', { name: /payda 100! sabitine ulaşır/ }).click();
    await page.getByRole('button', { name: /sonlu ve pozitif bir L değeridir/ }).click();
    await page.getByRole('button', { name: /FLOPs maliyeti 4² = 16 kat artar/ }).click();

    // Check answers
    await page.getByRole('button', { name: /Sonuçları Değerlendir/ }).click();
    await expect(page.locator('body')).toContainText('Skor: 3 / 3');
  });

  test('poliglot kod sekmeleri dört dilde bağıl büyüme ve Transformer hesaplamalarını gösterir ve kopyalar', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/bagil-buyume-oranlari');

    const codeSection = page.locator('section[aria-labelledby="growth-code-section-title"]');
    await expect(codeSection).toBeVisible();

    const codeContainer = codeSection.locator('pre code');
    await expect(codeContainer).toBeVisible();

    // Python is default
    await expect(codeContainer).toContainText('def exponential_vs_poly');
    await expect(codeSection).toContainText('growth_rates.py');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: /TypeScript/ }).click();
    await expect(codeContainer).toContainText('export function evaluateExponentialDominance');

    // Switch to C++17
    await codeSection.getByRole('tab', { name: /C\+\+17/ }).click();
    await expect(codeContainer).toContainText('compareExpPoly');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: /Rust/ }).click();
    await expect(codeContainer).toContainText('pub fn exp_vs_poly');

    // Copy button
    const copyBtn = codeSection.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(codeSection.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/relative-rates-of-growth');

    await expect(page).toHaveTitle(/7\.4 Relative Rates of Growth/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('7.4 Relative Rates of Growth');

    await expect(page.locator('body')).toContainText('BRIDGE: Transformer Self-Attention');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Run axe accessibility audit: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
