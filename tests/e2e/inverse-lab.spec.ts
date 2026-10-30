import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 1.6 Ters Fonksiyonlar ve Logaritma Laboratuvarı', () => {
  test('varsayılan exp-ln çiftinde birebirlik, yatay doğru ve yansıma doğrulanır', async ({page}) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma');

    await expect(page).toHaveTitle(/1\.6 Ters Fonksiyonlar ve Logaritma/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('1.6 Ters Fonksiyonlar ve Logaritma');

    // Default pair: exp-ln
    await expect(page.locator('#one-to-one-badge')).toContainText('✓ Birebir (Tersi Var)');
    await expect(page.locator('#hlt-badge')).toContainText('y = 2.00 (1 Kesişim)');

    // Probe point verification
    await expect(page.locator('#probe-coords-badge')).toBeVisible();
  });

  test('fonksiyon seçimi değiştirildiğinde yatay doğru testi ve birebirlik durumu dinamik güncellenir', async ({page}) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma');

    // Select unrestricted square function: x^2 (all real x)
    const unrestrictedBtn = page.getByRole('button', {name: /Tüm Reel/});
    await unrestrictedBtn.click();

    // Check badge indicates NOT one-to-one
    await expect(page.locator('#one-to-one-badge')).toContainText('✕ Birebir Değil (Tersi Yok)');

    // Default horizontal line for square-unrestricted is y = 2.25 (has 2 intersection points at x = ±1.5)
    await expect(page.locator('#hlt-badge')).toContainText('y = 2.25 (2 Kesişim)');
    await expect(page.locator('#hlt-explanation')).toContainText('DEĞİLDİR');

    // Now select restricted domain square: x^2 (x >= 0)
    const restrictedBtn = page.getByRole('button', {name: /Kısıtlı Tanım Kümesi/});
    await restrictedBtn.click();

    // Now one-to-one passes and only 1 intersection (x = 1.5) remains
    await expect(page.locator('#one-to-one-badge')).toContainText('✓ Birebir (Tersi Var)');
    await expect(page.locator('#hlt-badge')).toContainText('y = 2.25 (1 Kesişim)');
  });

  test('yapay zekâ binary cross-entropy köprü kartı etiket ve olasılığa göre kaybı hesaplar', async ({page}) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma');

    // BCE header is visible
    await expect(page.getByRole('heading', {name: /Binary Cross-Entropy/})).toBeVisible();

    // Initial state: y = 1, p = 0.85 -> small loss ~0.1625
    await expect(page.locator('#bce-loss-value')).toContainText('0.1625');

    // Switch true label to y = 0
    const y0Btn = page.getByRole('button', {name: /y = 0/});
    await y0Btn.click();

    // Now p = 0.85 for y = 0 causes a penalty: -ln(1 - 0.85) = -ln(0.15) ~ 1.8971
    await expect(page.locator('#bce-loss-value')).toContainText('1.8971');
  });

  test('poliglot kod sekmeleri diller arasında güvenle geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma');

    const tsTab = page.getByRole('tab', {name: 'TypeScript'});
    await tsTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('computeBCE');

    const rustTab = page.getByRole('tab', {name: 'Rust'});
    await rustTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('pub fn binary_cross_entropy');

    const pyTab = page.getByRole('tab', {name: 'Python'});
    await pyTab.click();
    await expect(page.locator('.tab-panel code')).toContainText('def binary_cross_entropy');
  });

  test('İngilizce rotada tam eşdeğerlik sağlanır', async ({page}) => {
    await page.goto('/en/topics/inverse-functions-and-logarithms');

    await expect(page).toHaveTitle(/1\.6 Inverse Functions and Logarithms/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('1.6 Inverse Functions and Logarithms');
    await expect(page.locator('#one-to-one-badge')).toContainText('✓ One-to-One (Inverse Exists)');

    // Select unrestricted square in EN
    const unrestrictedBtn = page.getByRole('button', {name: /All Real/});
    await unrestrictedBtn.click();
    await expect(page.locator('#one-to-one-badge')).toContainText('✕ Not One-to-One (No Inverse)');
  });

  test('ters fonksiyonlar laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/ters-fonksiyonlar-ve-logaritma');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
