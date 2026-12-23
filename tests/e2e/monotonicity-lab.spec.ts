import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 4.3 Monoton Fonksiyonlar ve Birinci Türev Testi Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan kübik altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/monotonluk-ve-birinci-turev-testi');

    await expect(page).toHaveTitle(/4\.3 Monoton Fonksiyonlar ve Birinci Türev Testi/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.3 Monoton Fonksiyonlar ve Birinci Türev Testi'
    );

    // Studio panel and default cubic polynomial on [-3.50, 5.50]:
    // Critical points: x = -1.000 (Local Max), x = 3.000 (Local Min)
    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio).toBeVisible();

    await expect(studio).toContainText('c = -1.000');
    await expect(studio).toContainText('Yerel Maksimum');
    await expect(studio).toContainText('c = 3.000');
    await expect(studio).toContainText('Yerel Minimum');

    // Sign Chart table check
    await expect(studio).toContainText('Kalkülüs 4 Adımlı İşaret Tablosu');
    await expect(studio).toContainText('Artan');
    await expect(studio).toContainText('Azalan');
  });

  test('model değişimi rasyonel, keskin nokta ve teras kübiğini günceller', async ({ page }) => {
    await page.goto('/tr/konular/monotonluk-ve-birinci-turev-testi');

    const studio = page.locator('.viewing-studio-panel').first();

    // Select Rational Function
    await studio.getByRole('button', { name: /Rasyonel Fonksiyon/ }).click();
    await expect(studio).toContainText('c = -1.000');
    await expect(studio).toContainText('c = 1.000');

    // Select Cusp / Fractional Function
    await studio.getByRole('button', { name: /Keskin Nokta/ }).click();
    await expect(studio).toContainText('c = 0.000');
    await expect(studio).toContainText('Ekstremum Yok');
    await expect(studio).toContainText('c = 1.000');
    await expect(studio).toContainText('Yerel Minimum');

    // Select Terrace Cubic
    await studio.getByRole('button', { name: /Teras/ }).click();
    await expect(studio).toContainText('c = 0.000');
    await expect(studio).toContainText('Ekstremum Yok');
  });

  test('aralık sıfırlama butonu tanım aralığını başlangıç değerine döndürür', async ({ page }) => {
    await page.goto('/tr/konular/monotonluk-ve-birinci-turev-testi');

    const studio = page.locator('.viewing-studio-panel').first();
    const minSlider = studio.locator('#domain-min-slider');

    // Change slider value
    await minSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '-4.5');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('-4.50');

    // Click Reset
    await studio.getByRole('button', { name: /Aralığı Sıfırla/ }).click();
    await expect(studio).toContainText('-3.50');
  });

  test('yapay zekâ köprüsü plato ve momentum optimizasyon simülatörünü çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/monotonluk-ve-birinci-turev-testi');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('GRADYAN YÖNÜ, EYER NOKTALARI & MOMENTUM HIZLANDIRMASI');

    // Default momentum beta=0.85 escapes terrace
    await expect(bridgeCard).toContainText('Momentum Teras Engelini Aştı');

    // Click Vanilla SGD preset
    await bridgeCard.getByRole('button', { name: /1\. Momentumsuz SGD/ }).click();
    await expect(bridgeCard).toContainText('Teras/Plato Bölgesinde');

    // Switch back to Standard Momentum
    await bridgeCard.getByRole('button', { name: /2\. Standart Momentum/ }).click();
    await expect(bridgeCard).toContainText('Momentum Teras Engelini Aştı');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/monotonluk-ve-birinci-turev-testi');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('analyze_cubic_monotonicity');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('analyzeCubicMonotonicity');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('f_prime');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn analyze_cubic_monotonicity');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/monotonicity-and-the-first-derivative-test');

    await expect(page).toHaveTitle(/4\.3 Monotonic Functions and the First Derivative Test/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.3 Monotonic Functions and the First Derivative Test'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/monotonluk-ve-birinci-turev-testi');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
