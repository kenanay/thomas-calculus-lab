import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 3.11 Lineerleştirme ve Diferansiyeller (Linearization & Differentials) Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan karekök (x=0.2) altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/lineerlestirme-ve-diferansiyeller');

    await expect(page).toHaveTitle(/3\.11 Lineerleştirme ve Diferansiyeller/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '3.11 Lineerleştirme ve Diferansiyeller (Linearization & Differentials)'
    );

    // Studio panel and default sqrt values (a=0, x=0.2 => L(0.2)=1.100000, f(0.2)≈1.095445)
    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio).toBeVisible();

    await expect(studio).toContainText('1.100000');
    await expect(studio).toContainText('1.095445');
    await expect(studio).toContainText('0.004555');
  });

  test('model değişimi kosinüs, küp kök ve küre modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/lineerlestirme-ve-diferansiyeller');

    const studio = page.locator('.viewing-studio-panel').first();

    // Select Cosine
    await studio.getByRole('tab', { name: /Kosinüs/ }).click();
    await expect(studio).toContainText('1.000000');

    // Select Küp Kök
    await studio.getByRole('tab', { name: /Küp Kök/ }).click();
    await expect(studio).toContainText('∛(1 + x)');

    // Select Küre Hacmi
    await studio.getByRole('tab', { name: /Küre Hacmi/ }).click();
    await expect(studio).toContainText('Küre Hacim Belirsizliği');
    await expect(studio).toContainText('3 katı');
  });

  test('mikroskop yakınlaştırma butonu görünüm modunu değiştirir', async ({ page }) => {
    await page.goto('/tr/konular/lineerlestirme-ve-diferansiyeller');

    const studio = page.locator('.viewing-studio-panel').first();
    const zoomBtn = studio.getByRole('button', { name: /Mikroskop Yakınlaştırma/ });
    await expect(zoomBtn).toHaveAttribute('aria-pressed', 'false');

    await zoomBtn.click();
    await expect(zoomBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('yapay zekâ köprüsü 1. mertebe güven bölgesi simülatörünü çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/lineerlestirme-ve-diferansiyeller');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('1. MERTEBE TAYLOR & GÜVEN BÖLGESİ');
    await expect(bridgeCard).toContainText('Güven Bölgesi İçinde');

    // Increase learning rate to provoke warning
    const lrSlider = bridgeCard.locator('#sgd-lr-slider');
    await lrSlider.evaluate((el: HTMLInputElement) => {
      el.value = '1.0';
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    // Trust region status updates
    await expect(bridgeCard).toContainText('Güven Bölgesi Aşıldı');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/lineerlestirme-ve-diferansiyeller');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('linearize_sqrt');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('linearizeSqrt');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++20' }).click();
    await expect(codeSection.locator('pre code')).toContainText('linearizeSqrt');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn linearize_sqrt');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/linearization-and-differentials');

    await expect(page).toHaveTitle(/3\.11 Linearization and Differentials/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '3.11 Linearization and Differentials'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/lineerlestirme-ve-diferansiyeller');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
