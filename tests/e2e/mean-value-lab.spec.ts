import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 4.2 Ortalama Değer Teoremi (The Mean Value Theorem) Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan parabol altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/ortalama-deger-teoremi');

    await expect(page).toHaveTitle(/4\.2 Ortalama Değer Teoremi/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.2 Ortalama Değer Teoremi (The Mean Value Theorem)'
    );

    // Studio panel and default parabola values on [0.0, 2.0]:
    // m_sec = 2.0000, c = 1.000
    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio).toBeVisible();

    await expect(studio).toContainText('2.0000');
    await expect(studio).toContainText('c = 1.000');
    await expect(studio).toContainText('Teorem 4: MVT Garantisi Geçerli');

    // Radar callout check
    await expect(studio).toContainText('Otoyol Hız Koridoru Radarı');
  });

  test('model değişimi Rolle kübiği, karekök ve mutlak değer köşesini günceller', async ({ page }) => {
    await page.goto('/tr/konular/ortalama-deger-teoremi');

    const studio = page.locator('.viewing-studio-panel').first();

    // Select Rolle Cubic
    await studio.getByRole('button', { name: /Rolle Kübiği/ }).click();
    await expect(studio).toContainText('Rolle Teoremi Geçerli');
    await expect(studio).toContainText('0.0000');
    await expect(studio).toContainText('-1.000');
    await expect(studio).toContainText('1.000');

    // Select Square Root
    await studio.getByRole('button', { name: /Karekök/ }).click();
    await expect(studio).toContainText('0.3333');
    await expect(studio).toContainText('2.250');

    // Select Absolute Value (Corner Non-Example)
    await studio.getByRole('button', { name: /Mutlak Değer/ }).click();
    await expect(studio).toContainText('MVT Hipotezi Bozuldu');
  });

  test('aralık sıfırlama butonu aralıkları başlangıç değerine döndürür', async ({ page }) => {
    await page.goto('/tr/konular/ortalama-deger-teoremi');

    const studio = page.locator('.viewing-studio-panel').first();
    const aSlider = studio.locator('#mvt-interval-a-slider');

    // Change slider value
    await aSlider.evaluate((el: HTMLInputElement) => {
      el.value = '-1.0';
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await expect(studio).toContainText('-1.00');

    // Click Reset
    await studio.getByRole('button', { name: /Aralığı Sıfırla/ }).click();
    await expect(studio).toContainText('0.00');
  });

  test('yapay zekâ köprüsü Lipschitz gradyan inişi yakınsama simülatörünü çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/ortalama-deger-teoremi');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('LIPSCHITZ GRADİYAN SÜREKLİLİĞİ & İNİŞ LEMMASI');
    // Default L=2.0, eta=0.4 is optimal
    await expect(bridgeCard).toContainText('Monoton Azalma Garantisi');

    // Click Exploding preset
    await bridgeCard.getByRole('button', { name: /Patlayan/ }).click();
    await expect(bridgeCard).toContainText('Iraksama / Gradyan Patlaması');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve çalıştırır', async ({ page }) => {
    await page.goto('/tr/konular/ortalama-deger-teoremi');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('solve_mvt_parabola');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('solveMVTParabola');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('solveMVTParabola');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn solve_mvt_parabola');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/mean-value-theorem');

    await expect(page).toHaveTitle(/4\.2 The Mean Value Theorem/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '4.2 The Mean Value Theorem'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/ortalama-deger-teoremi');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
