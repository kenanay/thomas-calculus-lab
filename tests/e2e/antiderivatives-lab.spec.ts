import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 4.8 Ters Türevler Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan polinom IVP altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/ters-turevler');

    await expect(page).toHaveTitle(/4\.8 Ters Türevler/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.8 Ters Türevler (Belirsiz İntegral)'
    );

    // Studio section
    const studio = page.locator('.antiderivatives-studio').first();
    await expect(studio).toBeVisible();

    // Default model (polynomial-family) checks
    await expect(studio).toContainText('Polinom Eğri Ailesi');
    await expect(studio).toContainText('f(x) = 3x^2 - 4x + 1');
    await expect(studio).toContainText('F(x) = x^3 - 2x^2 + x + C');

    // IVP analytical summary
    await expect(studio).toContainText('IVP Çözüm Özeti');
    await expect(studio).toContainText('3.0000'); // C = 3.0000
    await expect(studio).toContainText('y(x) = x^3 - 2x^2 + x + 3.00');
  });

  test('model değişimi harmonik, üstel ve kinematik modelleri günceller', async ({ page }) => {
    await page.goto('/tr/konular/ters-turevler');

    const studio = page.locator('.antiderivatives-studio').first();

    // 1. Select Trigonometrik Dalga (Trig)
    await studio.getByRole('tab', { name: /Trigonometrik Dalga/ }).click();
    await expect(studio).toContainText('cos(2x)');
    await expect(studio).toContainText('\\frac{1}{2}\\sin(2x)');

    // 2. Select Üstel Artış (Exponential)
    await studio.getByRole('tab', { name: /Üstel Artış/ }).click();
    await expect(studio).toContainText('e^{0.5x}');
    await expect(studio).toContainText('2e^{0.5x}');

    // 3. Select Kinematik Serbest Düşme
    await studio.getByRole('tab', { name: /Kinematik Serbest Düşme/ }).click();
    await expect(studio).toContainText('Tepe Yüksekliği:');
    await expect(studio).toContainText('Tepe Ulaşım Süresi:');
    await expect(studio).toContainText('Yere Çarpma Anı:');
  });

  test('kaydırıcı etkileşimi ve varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/ters-turevler');

    const studio = page.locator('.antiderivatives-studio').first();

    // Change slider y0
    const ySlider = studio.locator('#ivp-y-slider');
    await ySlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '5');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('5.0000'); // calculated C updated

    // Click Reset
    await studio.locator('#ivp-reset-btn').click();
    await expect(studio).toContainText('3.0000'); // restored to default C = 3
  });

  test('yapay zekâ köprüsü Neural ODE ve gradyan birikimini simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/ters-turevler');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('NEURAL ODE');

    // Default stats
    await expect(bridgeCard).toContainText('Euler Nihai Durum');
    await expect(bridgeCard).toContainText('Analitik Doğru (Ters Türev)');
    await expect(bridgeCard).toContainText('Maksimum Ayrıklaştırma Hatası');

    // Switch preset to Fine
    await bridgeCard.getByRole('button', { name: /Hassas Adım/ }).click();
    await expect(bridgeCard).toContainText('Δt = 0.100 s');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/ters-turevler');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('def solve_ivp');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('export function solveIVP');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('solve_ivp');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn solve_ivp');
  });

  test('15 katmanlı ders sekmeleri sorunsuz geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/ters-turevler');

    const lesson = page.locator('.lesson-panel');
    await expect(lesson).toBeVisible();

    // Default tab: 1. Temeller & Teorem 8 (+C)
    await expect(lesson.getByRole('tab', { name: /1\. Temeller & Teorem 8/ })).toHaveAttribute('aria-selected', 'true');
    await expect(lesson).toContainText('Teorem 8: En Genel Ters Türev');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. Başlangıç Değeri/ }).click();
    await expect(lesson).toContainText('Başlangıç Değer Problemi');
    await expect(lesson).toContainText('Eğim Alanı');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. Yapay Zekâ & Tuzaklar/ }).click();
    await expect(lesson).toContainText('Neural ODE');
    await expect(lesson).toContainText('Tuzak 1');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/antiderivatives');

    await expect(page).toHaveTitle(/4\.8 Antiderivatives/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.8 Antiderivatives'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/ters-turevler');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
