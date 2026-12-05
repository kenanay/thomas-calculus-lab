import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe("Thomas 4.5 Belirsiz Şekiller ve L'Hôpital Kuralı Laboratuvarı", () => {
  test('TR rotası başlık, stüdyo ve varsayılan sin(x)/x altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-sekiller-ve-lhopital-kurali');

    await expect(page).toHaveTitle(/4\.5 Belirsiz Şekiller ve L'Hôpital Kuralı/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      "4.5 Belirsiz Şekiller ve L'Hôpital Kuralı"
    );

    // Studio section
    const studio = page.locator('.lhopital-studio-section').first();
    await expect(studio).toBeVisible();

    // Default model (sine-over-x) checks
    await expect(studio).toContainText('lim(x→0) sin(x) / x');
    await expect(studio).toContainText('0 / 0');
    await expect(studio).toContainText('L = 1');

    // Step-by-step differentiation chain
    await expect(studio).toContainText('Türev Oranı:');
    await expect(studio).toContainText('Belirlendi (Limit)');

    // Bilateral approach table
    await expect(studio).toContainText('Sayısal Limit Yaklaşım Tablosu (x → a)');
    await expect(studio).toContainText('Pay f(x)');
    await expect(studio).toContainText('Payda g(x)');
    await expect(studio).toContainText('Bölüm f(x)/g(x)');
  });

  test('model değişimi 2 adımlı quartic, üstel/polinom ve tuzak modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-sekiller-ve-lhopital-kurali');

    const studio = page.locator('.lhopital-studio-section').first();

    // Select 2 Adımlı (1-cos x)/x²
    await studio.getByRole('button', { name: /İki Adımlı 0\/0/ }).click();
    await expect(studio).toContainText('lim(x→0) (1 - cos x) / x²');
    await expect(studio).toContainText('L = 0.5');

    // Select Üstel Büyüme eˣ/x²
    await studio.getByRole('button', { name: /Büyüme Üstünlüğü/ }).click();
    await expect(studio).toContainText('lim(x→∞) eˣ / x²');
    await expect(studio).toContainText('Beklenen Limit: ∞ (Sonsuz)');

    // Select Tuzak (Geçersiz Model)
    await studio.getByRole('button', { name: /Kritik Tuzak/ }).click();
    await expect(studio).toContainText("L'HÔPİTAL UYGULANAMAZ");
    await expect(studio).toContainText("Belirsizlik OLMADIĞI için L'Hôpital uygulanamaz");
  });

  test('delta yakınlaştırma ve prob kaydırıcıları etkileşimli çalışır ve sıfırlanır', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-sekiller-ve-lhopital-kurali');

    const studio = page.locator('.lhopital-studio-section').first();
    const deltaSlider = studio.locator('#lhopital-delta-slider');

    // Change slider value
    await deltaSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '0.01');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('Δx = 0.01');

    // Click Reset
    await studio.getByRole('button', { name: /Varsayılanlara Sıfırla/ }).click();
    await expect(studio).toContainText('Δx = 0.05');
  });

  test('yapay zekâ köprüsü Softmax ve Log-Sum-Exp kararlılık simülatörünü çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-sekiller-ve-lhopital-kurali');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('SOFTMAX, LOG-SUM-EXP VE 0/0 / ∞/∞ BELİRSİZLİK ÖNLEME');

    // Default: Extreme Logits -> Ham Softmax NaN, LSE stable
    await expect(bridgeCard).toContainText('Olasılıklar P: [NaN, NaN, NaN]');
    await expect(bridgeCard).toContainText('M = max(z): 1002');
    await expect(bridgeCard).toContainText('Olasılıklar P: [0.0900, 0.2447, 0.6652]');

    // Click Normal Logitler preset
    await bridgeCard.getByRole('button', { name: /Normal Logitler/ }).click();
    await expect(bridgeCard).toContainText('Girdi Logitleri z: [2, 1, 0.1]');
    await expect(bridgeCard).toContainText('TAM SAYISAL KARARLILIK');

    // Click Underflow preset
    await bridgeCard.getByRole('button', { name: /Aşırı Sönme/ }).click();
    await expect(bridgeCard).toContainText('Girdi Logitleri z: [-1000, -1001, -1002]');
    await expect(bridgeCard).toContainText('Olasılıklar P: [0.6652, 0.2447, 0.0900]');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-sekiller-ve-lhopital-kurali');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('evaluate_lhopital_two_step');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('evaluateTwoStepLHopital');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('f_double_prime');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn evaluate_two_step_lhopital');
  });

  test('15 katmanlı ders sekmeleri sorunsuz geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-sekiller-ve-lhopital-kurali');

    const lesson = page.locator('.lesson-panel');
    await expect(lesson).toBeVisible();

    // Default tab: 1. 0/0 ve L'Hôpital Temeli
    await expect(lesson.getByRole('tab', { name: /1\. 0\/0 ve L'Hôpital Temeli/ })).toHaveAttribute('aria-selected', 'true');
    await expect(lesson).toContainText("L'Hôpital Kuralı (Teorem 6)");

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. Cauchy İspatı & Diğer Formlar/ }).click();
    await expect(lesson).toContainText('Cauchy Ortalama Değer Teoremi');
    await expect(lesson).toContainText('0 · ∞');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. Yapay Zekâ Köprüsü & Tuzaklar/ }).click();
    await expect(lesson).toContainText('Tuzak 1');
    await expect(lesson).toContainText('Log-Sum-Exp');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/indeterminate-forms-and-lhopitals-rule');

    await expect(page).toHaveTitle(/4\.5 Indeterminate Forms and L'Hôpital's Rule/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      "4.5 Indeterminate Forms and L'Hôpital's Rule"
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/belirsiz-sekiller-ve-lhopital-kurali');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
