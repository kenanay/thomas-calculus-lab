import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 1.4 Grafik Yazılımları Laboratuvarı', () => {
  test('görüntüleme pencereleri ve senaryo butonları grafiği günceller', async ({page}) => {
    await page.goto('/tr/konular/grafik-yazilimlari');

    await expect(page).toHaveTitle(/1\.4 Bilgisayar ve Hesap Makineleri ile Grafik Çizimi/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText(
      '1.4 Bilgisayar ve Hesap Makineleri ile Grafik Çizimi'
    );

    // Initial state: cubic-roots with narrow window [-3, 3] x [-60, 60]
    await expect(page.locator('#win-xmin')).toHaveValue('-3');
    await expect(page.locator('#win-xmax')).toHaveValue('3');
    await expect(page.locator('#win-ymin')).toHaveValue('-60');
    await expect(page.locator('#win-ymax')).toHaveValue('60');
    await expect(page.locator('.plotter-meta-badge')).toContainText('[-3, 3] × [-60, 60]');

    // Click on preset: "Geniş Pencere (Optimal)"
    const broadPresetBtn = page.getByRole('button', {name: /Geniş Pencere \(Optimal\)/});
    await broadPresetBtn.click();

    // Verified updated window [-10, 10] x [-150, 150]
    await expect(page.locator('#win-xmin')).toHaveValue('-10');
    await expect(page.locator('#win-xmax')).toHaveValue('10');
    await expect(page.locator('#win-ymin')).toHaveValue('-150');
    await expect(page.locator('#win-ymax')).toHaveValue('150');
    await expect(page.locator('.plotter-meta-badge')).toContainText('[-10, 10] × [-150, 150]');
  });

  test('yüksek frekanslı sinüste aliasing ve örnekleme kontrolü çalışır', async ({page}) => {
    await page.goto('/tr/konular/grafik-yazilimlari');

    // Click on sin(50x) function pill
    const sin50Btn = page.getByRole('button', {name: /Yüksek Frekanslı Sinüs/});
    await sin50Btn.click();

    // Click on "Yetersiz Örnekleme (15 Nokta)" preset
    const underSampledBtn = page.getByRole('button', {name: /Yetersiz Örnekleme \(15 Nokta\)/});
    await underSampledBtn.click();

    // Verify aliasing alert is visible
    await expect(page.locator('.aliasing-alert')).toBeVisible();
    await expect(page.locator('.aliasing-alert')).toContainText('Aliasing (Örtüşme) Uyarısı');

    // Now switch to adequate sampling preset (400 Nokta)
    const adequateBtn = page.getByRole('button', {name: /Yeterli Örnekleme \(400 Nokta\)/});
    await adequateBtn.click();

    // Aliasing warning should disappear
    await expect(page.locator('.aliasing-alert')).not.toBeVisible();
  });

  test('rasyonel fonksiyonda akıllı asimptot ayrımı doğru çalışır', async ({page}) => {
    await page.goto('/tr/konular/grafik-yazilimlari');

    // Click on rational function pill
    const rationalBtn = page.getByRole('button', {name: /Rasyonel Fonksiyon/});
    await rationalBtn.click();

    // Verify smart asymptote toggle exists and is active
    const smartToggle = page.getByRole('button', {name: /Akıllı Asimptot/});
    await expect(smartToggle).toBeVisible();

    // Click to disable smart asymptote (switches to naive)
    await smartToggle.click();
    await expect(page.getByRole('button', {name: /Hatalı Düşey Çizgi/})).toBeVisible();

    // Re-enable smart asymptote
    const naiveToggle = page.getByRole('button', {name: /Hatalı Düşey Çizgi/});
    await naiveToggle.click();
    await expect(page.getByRole('button', {name: /Akıllı Asimptot/})).toBeVisible();
  });

  test('poliglot kod sekmeleri farklı diller arasında geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/grafik-yazilimlari');

    const tsTab = page.getByRole('tab', {name: 'TypeScript'});
    await tsTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('export function isAliased');

    const rustTab = page.getByRole('tab', {name: 'Rust'});
    await rustTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('pub fn is_aliased');

    const pyTab = page.getByRole('tab', {name: 'Python'});
    await pyTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('def is_aliased');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sunulur', async ({page}) => {
    await page.goto('/en/topics/graphing-software');

    await expect(page).toHaveTitle(/1\.4 Graphing with Software and Calculators/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText(
      '1.4 Graphing with Software and Calculators'
    );
    await expect(page.getByRole('heading', {name: /Viewing Window & Sampling Studio/})).toBeVisible();
    await expect(page.getByRole('heading', {name: /Interactive Plot & Visualizer/})).toBeVisible();

    // Check sin(50x) preset in EN
    const sin50Btn = page.getByRole('button', {name: /High-Frequency Sine/});
    await sin50Btn.click();
    const underSampledBtn = page.getByRole('button', {name: /Under-sampled \(15 Points\)/});
    await underSampledBtn.click();
    await expect(page.locator('.aliasing-alert')).toContainText('Aliasing Warning');
  });

  test('grafik yazılımları laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/grafik-yazilimlari');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
