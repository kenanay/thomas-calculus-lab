import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 3.7 Kapalı Fonksiyon Türevi Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan Descartes Yaprağı (4, 2) değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/kapali-fonksiyon-turevi');

    await expect(page).toHaveTitle(/3\.7 Kapalı Fonksiyon Türevi/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('3.7 Kapalı Fonksiyon Türevi (Implicit Differentiation)');

    // Studio panel and default (4, 2) evaluations
    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio).toBeVisible();

    // Check tangent slope 1.2500 and normal slope -0.8000
    await expect(studio).toContainText('1.2500');
    await expect(studio).toContainText('-0.8000');
    await expect(studio).toContainText('y = 1.250x - 3.000');
    await expect(studio).toContainText('y = -0.800x + 5.200');
  });

  test('model değişimi çember ve düşey teğet durumlarını günceller', async ({ page }) => {
    await page.goto('/tr/konular/kapali-fonksiyon-turevi');

    const studio = page.locator('.viewing-studio-panel').first();

    // Select Çember
    await studio.getByRole('button', { name: /Çember/ }).click();
    await expect(studio).toContainText('-0.7500');
    await expect(studio).toContainText('1.3333');

    // Select (5, 0) vertical tangent preset
    await studio.getByRole('button', { name: /(5, 0)/ }).click();
    await expect(studio).toContainText('DÜŞEY');
    await expect(studio).toContainText('x = 5.000');
  });

  test('normal doğrusu açma/kapama butonu çalışır', async ({ page }) => {
    await page.goto('/tr/konular/kapali-fonksiyon-turevi');

    const studio = page.locator('.viewing-studio-panel').first();
    const toggleBtn = studio.getByRole('button', { name: /Normal Doğrusu/ });
    await expect(toggleBtn).toBeVisible();

    // Toggle off
    await toggleBtn.click();
    await expect(toggleBtn).toContainText('Normal Doğrusunu Göster');

    // Toggle on
    await toggleBtn.click();
    await expect(toggleBtn).toContainText('Normal Doğrusu Açık');
  });

  test('yapay zekâ köprüsü 3B SDF ve yüzey normali gradyanını simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/kapali-fonksiyon-turevi');

    const bridgeCard = page.locator('.ai-bridge-card');
    await expect(bridgeCard).toBeVisible();
    await expect(bridgeCard).toContainText('DeepSDF, NeRF ve 3B Üretici Yapay Zekâda Kapalı Fonksiyonlar');
    await expect(bridgeCard).toContainText('SDF Mesafesi F(x, y)');
    await expect(bridgeCard).toContainText('Normal Vektörü ∇F');
  });

  test('poliglot kod sekmeleri 4 dili destekler', async ({ page }) => {
    await page.goto('/tr/konular/kapali-fonksiyon-turevi');

    const codeTabs = page.locator('.code-tabs-panel');
    await expect(codeTabs).toBeVisible();

    await codeTabs.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeTabs.locator('pre code')).toContainText('evaluateFoliumImplicit');

    await codeTabs.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeTabs.locator('pre code')).toContainText('evaluate_implicit_folium');
  });

  test('EN rotası doğru dilde başlık ve metin sunar', async ({ page }) => {
    await page.goto('/en/topics/implicit-differentiation');

    await expect(page).toHaveTitle(/3\.7 Implicit Differentiation/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('3.7 Implicit Differentiation');

    const studio = page.locator('.viewing-studio-panel').first();
    await expect(studio.getByRole('button', { name: /Folium of Descartes/ })).toBeVisible();
    await expect(studio).toContainText('Tangent Slope (m)');
  });

  test('kapalı fonksiyon türevi laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({ page }) => {
    await page.goto('/tr/konular/kapali-fonksiyon-turevi');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
