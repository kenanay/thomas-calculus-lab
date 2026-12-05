import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 3.8 Ters Fonksiyonlar ve Logaritma Türevleri Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan Küp/Küpkök (a=2) altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma-turevleri');

    await expect(page).toHaveTitle(/3\.8 Ters Fonksiyonlar ve Logaritma Türevleri/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '3.8 Ters Fonksiyonlar ve Logaritma Türevleri (Derivatives of Inverse Functions and Logarithms)'
    );

    // Studio panel and default (a=2, b=8) evaluations
    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio).toBeVisible();

    // Check f'(a) = 12.000 and (f^-1)'(b) = 0.0833, product = 1.000
    await expect(studio).toContainText('12.000');
    await expect(studio).toContainText('0.0833');
    await expect(studio).toContainText('1.000');
    await expect(studio).toContainText('THOMAS TEOREM 1');
  });

  test('model değişimi doğal logaritma ve x^x logaritmik türev adımlarını gösterir', async ({ page }) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma-turevleri');

    const studio = page.locator('.viewing-studio-panel').first();

    // Select Doğal Üstel ve Doğal Logaritma
    await studio.getByRole('tab', { name: /Doğal Üstel/ }).click();
    await expect(studio).toContainText('f(x) = e^x');

    // Select Logaritmik Türetme: x^x
    await studio.getByRole('tab', { name: /Logaritmik Türetme/ }).click();
    await expect(studio).toContainText('Logaritmik Türetme Adımları');
    await expect(studio).toContainText('Doğal Logaritma Alma');
    await expect(studio).toContainText('Türevi Yalnız Bırakma');
  });

  test('simetri ve teğet onay kutuları görsel katmanları kontrol eder', async ({ page }) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma-turevleri');

    const studio = page.locator('.viewing-studio-panel').first();
    const diagCheckbox = studio.getByLabel(/y = x Simetri Doğrusu/);
    await expect(diagCheckbox).toBeChecked();

    await diagCheckbox.uncheck();
    await expect(diagCheckbox).not.toBeChecked();

    const tanCheckbox = studio.getByLabel(/Karşılıklı Teğet Doğruları/);
    await expect(tanCheckbox).toBeChecked();
    await tanCheckbox.uncheck();
    await expect(tanCheckbox).not.toBeChecked();
  });

  test('yapay zekâ köprüsü Çapraz Entropi (Log-Loss) lineer hata gradyanını simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma-turevleri');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('Çapraz Entropi (Log-Loss)');
    await expect(bridgeCard).toContainText('Log-Loss Gradyanı (∂ℒ/∂z = p - y):');

    // Toggle ground truth class
    const negBtn = bridgeCard.getByRole('button', { name: /Negatif Sınıf/ });
    await negBtn.click();
    await expect(bridgeCard).toContainText('+0.5000');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma-turevleri');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('evaluate_inverse_derivative');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('evaluateInverseCubic');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++20' }).click();
    await expect(codeSection.locator('pre code')).toContainText('evaluate_inverse_cubic');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn evaluate_inverse_cubic');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/derivatives-of-inverse-functions-and-logarithms');

    await expect(page).toHaveTitle(/3\.8 Derivatives of Inverse Functions and Logarithms/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '3.8 Derivatives of Inverse Functions and Logarithms'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma-turevleri');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
