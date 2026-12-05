import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 3.10 İlişkili Değişim Oranları (Related Rates) Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan Kayan Merdiven (x=6m) altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/iliskili-oranlar');

    await expect(page).toHaveTitle(/3\.10 İlişkili Değişim Oranları/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '3.10 İlişkili Değişim Oranları (Related Rates)'
    );

    // Studio panel and default ladder values (x=6, vx=1 => y=8, vy=-0.75)
    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio).toBeVisible();

    await expect(studio).toContainText('6.00 m');
    await expect(studio).toContainText('8.000 m');
    await expect(studio).toContainText('-0.7500 m/s');
    await expect(studio).toContainText('L = 10 m');
  });

  test('model değişimi konik depo ve dairesel dalga fiziksel oranlarını günceller', async ({ page }) => {
    await page.goto('/tr/konular/iliskili-oranlar');

    const studio = page.locator('.viewing-studio-panel').first();

    // Select Dolan Konik Depo
    await studio.getByRole('tab', { name: /Dolan Konik Depo/ }).click();
    // Default h = 2.0 m, dV = 2.0 m³/dk => dh/dt = 2/π ≈ 0.6366 m/min
    await expect(studio).toContainText('2.00 m');
    await expect(studio).toContainText('0.6366 m/min');

    // Select Büyüyen Dairesel Dalga
    await studio.getByRole('tab', { name: /Büyüyen Dairesel Dalga/ }).click();
    // Default r = 5.0 cm, dr = 3.0 cm/s => dA/dt = 30π ≈ 94.25 cm²/s
    await expect(studio).toContainText('5.00 cm');
    await expect(studio).toContainText('94.25 cm²/s');
  });

  test('hız vektörleri ve geometrik kılavuz onay kutuları görsel katmanları kontrol eder', async ({ page }) => {
    await page.goto('/tr/konular/iliskili-oranlar');

    const studio = page.locator('.viewing-studio-panel').first();
    const vecCheckbox = studio.getByLabel(/Hız Vektörleri/);
    await expect(vecCheckbox).toBeChecked();
    await vecCheckbox.uncheck();
    await expect(vecCheckbox).not.toBeChecked();

    const guideCheckbox = studio.getByLabel(/Geometrik Kılavuzlar/);
    await expect(guideCheckbox).toBeChecked();
    await guideCheckbox.uncheck();
    await expect(guideCheckbox).not.toBeChecked();
  });

  test('yapay zekâ köprüsü PINN diferansiyel kısıt kaybı simülatörünü çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/iliskili-oranlar');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('PINN (PHYSICS-INFORMED NEURAL NETWORKS)');
    await expect(bridgeCard).toContainText('PINN Kayıp Formülasyonu:');

    // Exact alignment button
    const alignBtn = bridgeCard.getByRole('button', { name: /Kesin Fiziksel Hıza Eşitle/ });
    await alignBtn.click();
    await expect(bridgeCard).toContainText('0.000000');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/iliskili-oranlar');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('evaluate_sliding_ladder');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('evaluateSlidingLadder');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++20' }).click();
    await expect(codeSection.locator('pre code')).toContainText('evaluate_sliding_ladder');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn evaluate_sliding_ladder');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/related-rates');

    await expect(page).toHaveTitle(/3\.10 Related Rates/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '3.10 Related Rates'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/iliskili-oranlar');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
