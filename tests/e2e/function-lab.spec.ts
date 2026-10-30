import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 1.1 Fonksiyonlar ve Grafikleri Laboratuvarı', () => {
  test('fonksiyon makinesi x^2 çıktısını hesaplar ve düşey doğru testi fonksiyonu doğrular', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonlar');

    await expect(page).toHaveTitle(/1\.1 Fonksiyonlar ve Grafikleri/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('1.1 Fonksiyonlar ve Grafikleri');

    // Default square function: x = 2 -> y = 4.000
    await expect(page.locator('.output-val')).toHaveText('4,000');
    await expect(page.locator('.test-badge')).toContainText('Düşey Doğru Testi: Fonksiyon');

    // Change input x using preset button 3
    const preset3 = page.getByRole('button', {name: '3', exact: true});
    await preset3.click();
    await expect(page.locator('.output-val')).toHaveText('9,000');
  });

  test('karekök fonksiyonunda negatif girdi tanım kümesi dışı olarak işaretlenir', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonlar');

    // Switch to square-root function
    await page.getByRole('tab', {name: /f\(x\) = √x/}).click();

    // Select preset -2
    const presetNeg = page.getByRole('button', {name: '-2', exact: true});
    await presetNeg.click();

    await expect(page.locator('#fn-domain-status')).toContainText('Tanım Kümesi Dışı');
    await expect(page.locator('.output-empty')).toContainText('Tanımsız / Çıktı Yok');
  });

  test('çember bağıntısında düşey doğru testi başarısız olur ve 2 çıktı bildirilir', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonlar');

    // Switch to circle relation
    await page.getByRole('tab', {name: /x² \+ y² = 4/}).click();

    // At x = 0, circle has y = 2 and y = -2
    await expect(page.locator('.test-badge')).toContainText('Fonksiyon Değil');
    await expect(page.locator('.output-multiple')).toContainText('İki Çıktı!');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sunulur', async ({page}) => {
    await page.goto('/en/topics/functions');

    await expect(page).toHaveTitle(/1\.1 Functions and Their Graphs/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('1.1 Functions and Their Graphs');
    await expect(page.locator('.test-badge')).toContainText('Vertical Line Test: Function');
  });

  test('fonksiyon laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/fonksiyonlar');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
