import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 3.6 Zincir Kuralı Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan x = 1.0 altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/zincir-kurali');

    await expect(page).toHaveTitle(/3\.6 Zincir Kuralı/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('3.6 Zincir Kuralı (The Chain Rule)');

    // Studio panel and default x = 1.0 evaluations
    const studio = page.locator('.viewing-studio-panel');
    await expect(studio.first()).toBeVisible();

    // Stage 1: u = 4.000, du/dx = 6.000
    await expect(studio.first()).toContainText('u = 4.000');
    await expect(studio.first()).toContainText('du/dx = 6.000');

    // Stage 2: y = 64.000, dy/du = 48.000
    await expect(studio.first()).toContainText('y = 64.000');
    await expect(studio.first()).toContainText('dy/du = 48.000');

    // Total derivative: 288.000
    await expect(studio.first()).toContainText('288.000');
  });

  test('model değişimi ara aşamaları ve toplam türevi günceller', async ({ page }) => {
    await page.goto('/tr/konular/zincir-kurali');

    const studio = page.locator('.viewing-studio-panel').first();

    // Select Trigonometrik Doğrusal Argüman (default x = 0.5)
    await studio.getByRole('button', { name: /Trigonometrik Doğrusal Argüman/ }).click();
    await expect(studio).toContainText('u = 0.000');
    await expect(studio).toContainText('du/dx = 2.000');
    await expect(studio).toContainText('dy/du = 1.000');
    await expect(studio).toContainText('2.000');

    // Select Üç Kademeli Zincirleme
    await studio.getByRole('button', { name: /Üç Kademeli Zincirleme/ }).click();
    await expect(studio).toContainText('Üç Kademeli Zincirleme');
  });

  test('küçük değişim oranı tablosu sonlu fark yaklaşımını sunar', async ({ page }) => {
    await page.goto('/tr/konular/zincir-kurali');

    const studio = page.locator('.viewing-studio-panel').first();
    const table = studio.locator('table.data-table');
    await expect(table).toBeVisible();
    await expect(table).toContainText('Aşama 1: İç Değişim');
    await expect(table).toContainText('Aşama 2: Dış Değişim');
    await expect(table).toContainText('Toplam: Çarpım Kuralı');
  });

  test('yapay zekâ köprüsü geriye yayılım akışını simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/zincir-kurali');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('Derin Öğrenmede Geriye Yayılım');
    await expect(bridgeCard.locator('.pipeline-flow-diagram')).toBeVisible();
    await expect(bridgeCard).toContainText('dL/dw =');
  });

  test('poliglot kod sekmeleri 4 dili destekler', async ({ page }) => {
    await page.goto('/tr/konular/zincir-kurali');

    const codeTabs = page.locator('.code-tabs-panel');
    await expect(codeTabs).toBeVisible();

    await codeTabs.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeTabs.locator('pre code')).toContainText('evaluateChainRule');

    await codeTabs.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeTabs.locator('pre code')).toContainText('evaluate_chain_rule');
  });

  test('EN rotası doğru dilde başlık ve metin sunar', async ({ page }) => {
    await page.goto('/en/topics/the-chain-rule');

    await expect(page).toHaveTitle(/3\.6 The Chain Rule/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('3.6 The Chain Rule');

    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio.getByRole('button', { name: /Polynomial Power/ })).toBeVisible();
    await expect(studio).toContainText('Stage 1: Inner Function');
  });

  test('zincir kuralı laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({ page }) => {
    await page.goto('/tr/konular/zincir-kurali');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
