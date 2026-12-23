import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 5.1 Alan ve Sonlu Toplamlarla Tahmin Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Thomas parabolü altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/sonlu-toplamlar-ve-alan');

    await expect(page).toHaveTitle(/5\.1 Alan ve Sonlu Toplamlarla Tahmin/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '5.1 Alan ve Sonlu Toplamlarla Tahmin'
    );

    // Studio container
    const studio = page.locator('.finite-sums-studio').first();
    await expect(studio).toBeVisible();

    // Default model (Thomas ters parabol) checks
    await expect(studio).toContainText('Calculus Ters Parabol');
    await expect(studio).toContainText('f(x) = 1 - x^2');
    await expect(studio).toContainText('0.66667');

    // Default LRAM n=4 calculation checks: L_4 = 0.78125
    await expect(studio).toContainText('0.78125');
    await expect(studio).toContainText('(Overestimate)');
  });

  test('yaklaşım yöntemi butonları LRAM, RRAM, MRAM ve Yamuk arasında geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/sonlu-toplamlar-ve-alan');

    const studio = page.locator('.finite-sums-studio').first();

    // 1. Switch to RRAM (Sağ Uç): R_4 = 0.53125
    await studio.getByRole('button', { name: /RRAM \(Sağ Uç\)/ }).click();
    await expect(studio).toContainText('0.53125');
    await expect(studio).toContainText('(Underestimate)');

    // 2. Switch to MRAM (Orta Nokta): M_4 = 0.67188
    await studio.getByRole('button', { name: /MRAM \(Orta Nokta\)/ }).click();
    await expect(studio).toContainText('0.67188');

    // 3. Switch to Yamuk (Trapezoid): T_4 = 0.65625
    await studio.getByRole('button', { name: /Yamuk \(Trapezoid\)/ }).click();
    await expect(studio).toContainText('0.65625');
  });

  test('model değişimi standart parabol, sinüs ve hız-mesafe modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/sonlu-toplamlar-ve-alan');

    const studio = page.locator('.finite-sums-studio').first();

    // 1. Select Standart Parabol (x^2)
    await studio.getByRole('tab', { name: /Standart Parabol/ }).click();
    await expect(studio).toContainText('0.33333');

    // 2. Select Sinüs Dalgası
    await studio.getByRole('tab', { name: /Sinüs Dalga/ }).click();
    await expect(studio).toContainText('2.00000');

    // 3. Select Hız-Mesafe
    await studio.getByRole('tab', { name: /Kinematik Hızdan Mesafe/ }).click();
    await expect(studio).toContainText('22.00000');
  });

  test('kaydırıcı etkileşimi, n ön ayarları ve varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/sonlu-toplamlar-ve-alan');

    const studio = page.locator('.finite-sums-studio').first();

    // Click n=8 preset
    await studio.getByRole('button', { name: 'n=8' }).click();
    await expect(studio.locator('#finite-sum-n-slider')).toHaveValue('8');

    // Click Reset
    await studio.locator('#finite-sum-reset-btn').click();
    await expect(studio.locator('#finite-sum-n-slider')).toHaveValue('4');
    await expect(studio).toContainText('0.78125'); // Back to LRAM n=4
  });

  test('yapay zekâ köprüsü AUC-ROC metriğini simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/sonlu-toplamlar-ve-alan');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('AUC-ROC');

    // Default simulation checks
    await expect(bridgeCard).toContainText('Yamuk Kuralı AUC');
    await expect(bridgeCard).toContainText('Analitik İdeal AUC');

    // Switch preset to Fine (N = 20)
    await bridgeCard.getByRole('button', { name: /Yüksek Çözünürlüklü ROC/ }).click();
    await expect(bridgeCard).toContainText('(N = 20)');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/sonlu-toplamlar-ve-alan');

    const codeSection = page.locator('.code-tabs-panel');
    await expect(codeSection).toBeVisible();

    // Python is default
    await expect(codeSection.getByRole('tab', { name: 'PYTHON' })).toHaveAttribute('aria-selected', 'true');
    await expect(codeSection.locator('pre code')).toContainText('def finite_sums');

    // Switch to TypeScript
    await codeSection.getByRole('tab', { name: 'TYPESCRIPT' }).click();
    await expect(codeSection.locator('pre code')).toContainText('export function calculateFiniteSums');

    // Switch to C++
    await codeSection.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeSection.locator('pre code')).toContainText('compute_finite_sums');

    // Switch to Rust
    await codeSection.getByRole('tab', { name: 'RUST' }).click();
    await expect(codeSection.locator('pre code')).toContainText('pub fn compute_finite_sums');
  });

  test('15 katmanlı ders sekmeleri sorunsuz geçiş yapar', async ({ page }) => {
    await page.goto('/tr/konular/sonlu-toplamlar-ve-alan');

    const lesson = page.locator('.lesson-panel');
    await expect(lesson).toBeVisible();

    // Default tab: 1. Alan Problemi & Riemann Kuralları
    await expect(lesson.getByRole('tab', { name: /1\. Alan Problemi/ })).toHaveAttribute('aria-selected', 'true');
    await expect(lesson).toContainText('Arşimet');

    // Switch to Tab 2
    await lesson.getByRole('tab', { name: /2\. Yakınsama Hızı/ }).click();
    await expect(lesson).toContainText('HATA ANALİZİ VE YAKINSAMA HIZI');

    // Switch to Tab 3
    await lesson.getByRole('tab', { name: /3\. Yapay Zekâ/ }).click();
    await expect(lesson).toContainText('AUC-ROC');
    await expect(lesson).toContainText('Tuzak 1');
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir', async ({ page }) => {
    await page.goto('/en/topics/finite-sums-and-area');

    await expect(page).toHaveTitle(/5\.1 Area and Estimating with Finite Sums/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '5.1 Area and Estimating with Finite Sums'
    );
    await expect(page.locator('body')).toContainText('Kenan AY');
  });

  test('erişilebilirlik (a11y) standartlarına tam uyumludur (0 ihlal)', async ({ page }) => {
    await page.goto('/tr/konular/sonlu-toplamlar-ve-alan');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
