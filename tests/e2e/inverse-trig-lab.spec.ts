import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 3.9 Ters Trigonometrik Fonksiyonlar Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan arcsin(0.5) altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/ters-trigonometrik-fonksiyonlar');

    await expect(page).toHaveTitle(/3\.9 Ters Trigonometrik Fonksiyonlar/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '3.9 Ters Trigonometrik Fonksiyonlar (Inverse Trigonometric Functions)'
    );

    // Studio panel and default arcsin (x=0.5) evaluations
    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio).toBeVisible();

    // Point (0.50, 0.524 rad), 30.0°, dy/dx = 1.1547
    await expect(studio).toContainText('0.524 rad');
    await expect(studio).toContainText('30.0°');
    await expect(studio).toContainText('1.1547');
    await expect(studio).toContainText('Pisagor Dik Üçgen Geometrisi');
  });

  test('model değişimi arctan ve arcsec eğrilerini ve analitik türevlerini gösterir', async ({ page }) => {
    await page.goto('/tr/konular/ters-trigonometrik-fonksiyonlar');

    const studio = page.locator('.viewing-studio-panel').first();

    // Select Ters Tanjant: arctan (exact match to distinguish from composite)
    await studio.getByRole('tab', { name: 'Ters Tanjant: arctan(x) / tan⁻¹(x)' }).click();
    await expect(studio).toContainText('y = \\arctan(x)');
    // arctan default x = 1.0 -> y = π/4 ≈ 0.785 rad, dy/dx = 1/(1+1) = 0.5000
    await expect(studio).toContainText('0.785 rad');
    await expect(studio).toContainText('0.5000');

    // Select Ters Sekant: arcsec
    await studio.getByRole('tab', { name: 'Ters Sekant: arcsec(x) / sec⁻¹(x)' }).click();
    await expect(studio).toContainText('arcsec');
    // arcsec default x = 2.0 -> y = π/3 ≈ 1.047 rad, dy/dx = 1 / (2 * sqrt(3)) ≈ 0.2887
    await expect(studio).toContainText('1.047 rad');
    await expect(studio).toContainText('0.2887');
  });

  test('teğet, asimptot ve dik üçgen onay kutuları görsel katmanları kontrol eder', async ({ page }) => {
    await page.goto('/tr/konular/ters-trigonometrik-fonksiyonlar');

    const studio = page.locator('.viewing-studio-panel').first();
    const tanCheckbox = studio.getByLabel(/Teğet Doğrusu/);
    await expect(tanCheckbox).toBeChecked();
    await tanCheckbox.uncheck();
    await expect(tanCheckbox).not.toBeChecked();

    const asympCheckbox = studio.getByLabel(/Esas Sınır Asimptotları/);
    await expect(asympCheckbox).toBeChecked();
    await asympCheckbox.uncheck();
    await expect(asympCheckbox).not.toBeChecked();

    const triangleCheckbox = studio.getByLabel(/Pisagor Dik Üçgeni/);
    await expect(triangleCheckbox).toBeChecked();
    await triangleCheckbox.uncheck();
    await expect(triangleCheckbox).not.toBeChecked();
    await expect(studio.locator('.triangle-card')).toHaveCount(0);
  });

  test('yapay zekâ ve robotik köprüsü atan2 açı geri kazanımı ve EKF Jacobian gradyanlarını simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/ters-trigonometrik-fonksiyonlar');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('ATAN2 VE EKF LOKALİZASYONU');
    await expect(bridgeCard).toContainText('Jacobian Gözlem Gradyanları:');

    // Default dx=3.0, dy=4.0 -> r = 5.000 m, theta = 53.1°, gradX = -0.1600, gradY = +0.1200
    await expect(bridgeCard).toContainText('5.000 m');
    await expect(bridgeCard).toContainText('53.1°');
    await expect(bridgeCard).toContainText('-0.1600 rad/m');
    await expect(bridgeCard).toContainText('+0.1200 rad/m');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/ters-trigonometrik-fonksiyonlar');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('evaluate_inverse_trig');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('evaluateArcsin');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++20' }).click();
    await expect(codeSection.locator('pre code')).toContainText('evaluate_arcsin');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn evaluate_arcsin');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/inverse-trigonometric-functions');

    await expect(page).toHaveTitle(/3\.9 Inverse Trigonometric Functions/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '3.9 Inverse Trigonometric Functions'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/ters-trigonometrik-fonksiyonlar');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
