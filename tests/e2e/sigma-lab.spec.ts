import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 5.2 Sigma Gösterimi ve Sonlu Toplamların Limitleri Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Gauss toplamı altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/sigma-gosterimi-ve-sonlu-toplamlarin-limitleri');

    await expect(page).toHaveTitle(/5\.2 Sigma Gösterimi ve Sonlu Toplamların Limitleri/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '5.2 Sigma Gösterimi ve Sonlu Toplamların Limitleri'
    );

    // Studio container
    const studio = page.locator('.sigma-studio').first();
    await expect(studio).toBeVisible();

    // Default model (linear integers) checks
    await expect(studio).toContainText('Ardışık Tamsayılar');
    await expect(studio).toContainText('\\sum_{k=1}^n k');

    // Default n=10 Gauss sum = 55
    await expect(studio).toContainText('55');
    await expect(studio).toContainText('TAM MUTABAKAT');
  });

  test('atölye modu Sigma Serileri ve Riemann Limiti arasında geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/sigma-gosterimi-ve-sonlu-toplamlarin-limitleri');

    const studio = page.locator('.sigma-studio').first();

    // Switch to Riemann Limits mode
    await studio.getByRole('button', { name: /lim R_n/ }).click();
    await expect(studio).toContainText('Kalkülüs Kanonik Parabolü');
    await expect(studio).toContainText('R_n = \\frac{1}{3} + \\frac{1}{2n} + \\frac{1}{6n^2}');
    await expect(studio).toContainText('0.38500'); // n=10
    await expect(studio).toContainText('0.33333'); // Exact limit

    // Switch back to Sigma Series mode
    await studio.getByRole('button', { name: /Sigma Serileri/ }).click();
    await expect(studio).toContainText('Ardışık Tamsayılar');
  });

  test('seri seçimi kareler, küpler ve lineer kombinasyon modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/sigma-gosterimi-ve-sonlu-toplamlarin-limitleri');

    const studio = page.locator('.sigma-studio').first();

    // 1. Select Kareler Toplamı: n=8 -> 204
    await studio.getByRole('tab', { name: /Kareler Toplamı/ }).click();
    await expect(studio).toContainText('204');
    await expect(studio).toContainText('\\frac{n(n+1)(2n+1)}{6}');

    // 2. Select Küpler Toplamı: n=6 -> 441
    await studio.getByRole('tab', { name: /Küpler Toplamı/ }).click();
    await expect(studio).toContainText('441');

    // 3. Select Lineer Kombinasyon: n=5 -> 140
    await studio.getByRole('tab', { name: /Lineer Kombinasyon/ }).click();
    await expect(studio).toContainText('140');
  });

  test('kaydırıcı etkileşimi, n ön ayarları ve varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/sigma-gosterimi-ve-sonlu-toplamlarin-limitleri');

    const studio = page.locator('.sigma-studio').first();

    // Click n=20 preset: for integers 20*21/2 = 210
    await studio.getByRole('button', { name: 'n=20' }).click();
    await expect(studio.locator('#sigma-n-slider')).toHaveValue('20');
    await expect(studio).toContainText('210');

    // Click Reset
    await studio.locator('#sigma-reset-btn').click();
    await expect(studio.locator('#sigma-n-slider')).toHaveValue('10');
    await expect(studio).toContainText('55'); // Back to n=10 -> 55
  });

  test('yapay zekâ köprüsü tensör indirgemesi ve Kahan toplamını simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/sigma-gosterimi-ve-sonlu-toplamlarin-limitleri');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('Kahan');

    // Metrics check
    await expect(bridgeCard).toContainText('Analitik Doğru Toplam');
    await expect(bridgeCard).toContainText('Düz Float32 Toplamı');
    await expect(bridgeCard).toContainText('Kahan Telafili Toplam');

    // Switch preset to 50.000
    await bridgeCard.getByRole('button', { name: /^50\.000 Terim/ }).click();
    await expect(bridgeCard).toContainText('N = 50.000');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/sigma-gosterimi-ve-sonlu-toplamlarin-limitleri');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('def sum_of_squares');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('export function sumOfSquares');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('sum_of_squares');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn sum_of_squares');
  });

  test('15 katmanlı ders sekmeleri ve quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/sigma-gosterimi-ve-sonlu-toplamlarin-limitleri');

    const lesson = page.locator('.lesson-panel');
    await expect(lesson).toBeVisible();

    // Default tab: 1. Sigma Notasyonu & Cebirsel Kurallar
    await expect(lesson.getByRole('tab', { name: /1\. Sigma Notasyonu/ })).toHaveAttribute('aria-selected', 'true');
    await expect(lesson).toContainText('KATMAN 1 · SEZGİSEL KANCA');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. Kapalı Formüller/ }).click();
    await expect(lesson).toContainText('KARELER TOPLAMI KAPALI FORMÜLÜ');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. Yapay Zekâ/ }).click();
    await expect(lesson).toContainText('Tuzak 1');

    // Solve Quiz: click "45" option
    await lesson.getByRole('button', { name: '45' }).click();
    await expect(lesson).toContainText('Doğru!');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/sigma-notation-and-limits-of-finite-sums');

    await expect(page).toHaveTitle(/5\.2 Sigma Notation and Limits of Finite Sums/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '5.2 Sigma Notation and Limits of Finite Sums'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/sigma-gosterimi-ve-sonlu-toplamlarin-limitleri');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
