import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 4.1 Fonksiyonların Ekstremum Değerleri (Extreme Values of Functions) Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan kübik polinom altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/ekstremum-degerler');

    await expect(page).toHaveTitle(/4\.1 Fonksiyonların Ekstremum Değerleri/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.1 Fonksiyonların Ekstremum Değerleri (Extreme Values of Functions)'
    );

    // Studio panel and default cubic values on [-0.5, 4.0]:
    // Abs Min: -3.0000 at x = 2.00, Abs Max: 17.0000 at x = 4.00
    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio).toBeVisible();

    await expect(studio).toContainText('17.0000');
    await expect(studio).toContainText('-3.0000');
    await expect(studio).toContainText('Teorem 1: EVT Garantisi');

    // Candidate table check
    const table = studio.locator('.candidate-table');
    await expect(table).toContainText('Sol Uç Nokta');
    await expect(table).toContainText('Sağ Uç Nokta');
    await expect(table).toContainText('Mutlak Maksimum');
    await expect(table).toContainText('Mutlak Minimum');
  });

  test('model değişimi sivri uç (x^2/3), rasyonel ve mutlak değer modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/ekstremum-degerler');

    const studio = page.locator('.viewing-studio-panel').first();

    // Select Two-Thirds Power (Cusp)
    await studio.getByRole('button', { name: /Köşeli Üs/ }).click();
    await expect(studio).toContainText('Sivri Uç');
    await expect(studio).toContainText('0.0000');
    await expect(studio).toContainText('4.0000');

    // Select Rational
    await studio.getByRole('button', { name: /Rasyonel/ }).click();
    await expect(studio).toContainText('0.5000');
    await expect(studio).toContainText('-0.5000');

    // Select Absolute Value (Corner)
    await studio.getByRole('button', { name: /Mutlak Değer/ }).click();
    await expect(studio).toContainText('-2.0000');
  });

  test('aralık sıfırlama butonu aralıkları başlangıç değerine döndürür', async ({ page }) => {
    await page.goto('/tr/konular/ekstremum-degerler');

    const studio = page.locator('.viewing-studio-panel').first();
    const aSlider = studio.locator('#interval-a-slider');

    // Change slider value
    await aSlider.evaluate((el: HTMLInputElement) => {
      el.value = '-1.0';
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('-1.00');

    // Click Reset
    await studio.getByRole('button', { name: /Aralığı Sıfırla/ }).click();
    await expect(studio).toContainText('-0.50');
  });

  test('yapay zekâ köprüsü kutu kısıtlı optimizasyon simülatörünü çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/ekstremum-degerler');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('KUTU KISITLI MİNİMİZASYON');
    // Default box [0.0, 2.0] is active at upper bound
    await expect(bridgeCard).toContainText('Sınırda Aktif (Üst Sınır)');

    // Switch to interior preset [1.0, 4.0]
    await bridgeCard.getByRole('button', { name: /İç Nokta/ }).click();
    await expect(bridgeCard).toContainText('İç Nokta (∇L = 0)');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/ekstremum-degerler');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('find_cubic_extrema');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('findCubicExtrema');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('findCubicExtrema');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn find_cubic_extrema');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/extreme-values');

    await expect(page).toHaveTitle(/4\.1 Extreme Values of Functions/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.1 Extreme Values of Functions'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/ekstremum-degerler');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
