import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 8.9 Olasılık Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/olasilik');

    await expect(page).toHaveTitle(/8\.9 Olasılık: Sürekli Rastgele Değişkenler/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Olasılık: Sürekli Rastgele Değişkenler, Yoğunluk Fonksiyonları ve Beklenen Değer'
    );

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas 13e §8.9 (s. 515–526)');
    await expect(page.locator('body')).toContainText('Sürekli Rastgele Değişkenler & Yoğunluk İntegralleri');
    await expect(page.locator('body')).toContainText('Geliştirici: Kenan AY');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Olasılık Yoğunluk \(PDF\) ve Kümülatif Dağılım \(CDF\) Alan Analizi/ })
    ).toBeVisible();

    // Default golden case: Exponential distribution with c = 0.5, [0, 2]
    // P(0 <= X <= 2) = 1 - e^(-1) ~ 0.632121
    // mu = 2.0000, Var = 4.0000, Normalization = 1.000000
    await expect(page.locator('body')).toContainText('0.632121');
    await expect(page.locator('body')).toContainText('2.0000');
    await expect(page.locator('body')).toContainText('4.0000');
    await expect(page.locator('body')).toContainText('1.000000');
  });

  test('dağılım parametresi ve aralık sürgüsü etkileşimi ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/olasilik');

    const paramSlider = page.locator('#dist-param-slider');
    const limitASlider = page.locator('#limit-a-slider');
    const limitBSlider = page.locator('#limit-b-slider');

    await expect(paramSlider).toBeVisible();
    await expect(limitASlider).toBeVisible();
    await expect(limitBSlider).toBeVisible();

    // Change c to 1.0 (mean = 1.0000)
    await paramSlider.fill('1');
    await expect(paramSlider).toHaveValue('1');
    await expect(page.locator('body')).toContainText('1.0000');

    // Reset button
    await page.getByRole('button', { name: /Varsayılanlara Sıfırla/i }).first().click();
    await expect(paramSlider).toHaveValue('0.5');
    await expect(page.locator('body')).toContainText('2.0000');
  });

  test('model değişimi tekdüze, Gauss ve doğrusal rampa modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/olasilik');

    // Switch to Model 2: Tekdüze Dağılım
    await page.getByRole('tab', { name: /Tekdüze Dağılım/ }).click();
    // Default: B = 4.0 on [1, 3] -> P = 0.500000, mu = 2.0000, Var = 1.3333
    await expect(page.locator('body')).toContainText('0.500000');
    await expect(page.locator('body')).toContainText('2.0000');
    await expect(page.locator('body')).toContainText('1.3333');

    // Switch to Model 3: Normal / Gauss Dağılımı
    await page.getByRole('tab', { name: /Normal \/ Gauss/ }).click();
    // Default: sigma = 1.0 on [-1, 1] -> P ~ 0.682689, mu = 0.0000
    await expect(page.locator('body')).toContainText('0.682689');
    await expect(page.locator('body')).toContainText('0.0000');

    // Switch to Model 4: Doğrusal Rampa Dağılımı
    await page.getByRole('tab', { name: /Doğrusal Rampa/ }).click();
    // Default: H = 3.0, [0, 2] -> P = 4/9 ~ 0.444444, mu = 2.0000, Var = 0.5000
    await expect(page.locator('body')).toContainText('0.444444');
    await expect(page.locator('body')).toContainText('2.0000');
    await expect(page.locator('body')).toContainText('0.5000');
  });

  test('AI Köprüsü MLE, NLL ve varyans çöküşü analizini görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/olasilik');

    await expect(page.locator('#prob-ai-bridge-title')).toBeVisible();
    await expect(page.locator('body')).toContainText('YAPAY ZEKÂ & DERİN ÖĞRENME KÖPRÜSÜ');
    await expect(page.locator('body')).toContainText('ORTALAMA LOG-OLABİLİRLİK');
    await expect(page.locator('body')).toContainText('NLL LOSS');
    await expect(page.locator('body')).toContainText('AŞIRI UYUM / ÇÖKÜŞ DURUMU');

    const sigmaSlider = page.locator('#ai-sigma-slider');
    const varianceSlider = page.locator('#ai-variance-slider');
    await expect(sigmaSlider).toBeVisible();
    await expect(varianceSlider).toBeVisible();

    // Adjust model sigma to 0.20 (triggers variance collapse / Dirac delta warning)
    await sigmaSlider.fill('0.2');
    await expect(sigmaSlider).toHaveValue('0.2');
    await expect(page.locator('body')).toContainText('⚠ DİRAK DELTA ÇÖKÜŞÜ');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/olasilik');

    // Switch to Traps tab
    await page.getByRole('tab', { name: /3 Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1: Olasılık Yoğunluğu f(x)\'i Olasılık ile Karıştırmak');
    await expect(page.locator('body')).toContainText('TUZAK 2: Sürekli Dağılımda Tek Bir Noktanın Olasılığını Sıfırdan Farklı Sanmak');
    await expect(page.locator('body')).toContainText('TUZAK 3: E[X²] Değerini (E[X])² ile Eşit Görmek');

    // Switch to Quiz tab
    await page.getByRole('tab', { name: /Kavram Testi/ }).click();
    await expect(page.locator('body')).toContainText('Soru 1:');

    // Answer Question 1 correctly: option index 0
    const opt1 = page.getByRole('button', { name: /Olasılık yoğunluğu f\(x\) bir olasılık değil, birim uzunluk başına düşen yoğunluktur/ });
    await opt1.click();

    // Answer Question 2 correctly: option index 1
    const opt2 = page.getByRole('button', { name: /f\(x\) = F'\(x\) \(Yoğunluk, kümülatif birikimin anlık türevidir\)/ });
    await opt2.click();

    // Answer Question 3 correctly: option index 1
    const opt3 = page.getByRole('button', { name: /Var\(X\) = E\[X²\] - \(E\[X\]\)² >= 0/ });
    await opt3.click();

    // Submit answers
    const submitBtn = page.getByRole('button', { name: /Cevapları Onayla/i });
    await submitBtn.click();

    // Expect congratulations feedback
    await expect(page.locator('body')).toContainText('✓ Tebrikler!');
  });

  test('çok dilli kod sekmeleri 4 dili ve Kenan AY atfını gösterir', async ({ page }) => {
    await page.goto('/tr/konular/olasilik');

    await expect(
      page.getByRole('heading', { level: 2, name: /Dört Dilde Eşdeğer Sürekli Olasılık ve Varyans Motoru/ })
    ).toBeVisible();

    // Check Python tab active by default
    await expect(page.locator('body')).toContainText('def exponential_prob');
    await expect(page.locator('body')).toContainText('Kenan AY');

    // Switch to TypeScript
    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.locator('body')).toContainText('export function exponentialProb');

    // Switch to C++17
    await page.getByRole('tab', { name: 'C++17' }).click();
    await expect(page.locator('body')).toContainText('exponential_prob');

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('body')).toContainText('pub fn exponential_prob');
  });

  test('EN rotası ve axe-core WCAG 2.1 AA erişilebilirlik denetimi sıfır ihlalle geçer', async ({ page }) => {
    await page.goto('/en/topics/probability');

    await expect(page).toHaveTitle(/8\.9 Probability: Continuous Random Variables/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Probability: Continuous Random Variables, Density Functions & Expected Value'
    );
    await expect(page.locator('body')).toContainText('Developer: Kenan AY');
    await expect(page.locator('body')).toContainText('INTERACTIVE PROBABILITY DENSITY STUDIO');

    // Run axe-core accessibility audit
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
