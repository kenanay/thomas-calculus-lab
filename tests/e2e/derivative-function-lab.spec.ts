import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 3.2 Bir Fonksiyon Olarak Türev Laboratuvarı', () => {
  test('TR rotası başlık ve parabol modelinde türev değerlerini doğrular', async ({page}) => {
    await page.goto('/tr/konular/bir-fonksiyon-olarak-turev');

    await expect(page).toHaveTitle(/3\.2 Bir Fonksiyon Olarak Türev/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('3.2 Bir Fonksiyon Olarak Türev');

    // Default: quadratic at x = 2.0 -> f(2) = 0.000, f'(2) = 2.000
    const studio = page.locator('.derivative-studio-panel');
    await expect(studio).toContainText('Türevlenebilir');
    await expect(studio.locator('.metric-box.highlight .metric-value')).toContainText('2.000');
  });

  test('tepe noktasında yatay teğet ve türevin sıfır olduğu doğrulanır', async ({page}) => {
    await page.goto('/tr/konular/bir-fonksiyon-olarak-turev');

    // Click preset x = 1 (vertex)
    await page.getByRole('button', {name: /Tepe \(Türev=0\): x=1/}).click();
    const studio = page.locator('.derivative-studio-panel');
    await expect(studio.locator('.metric-box.highlight .metric-value')).toContainText('0.000');
    await expect(studio).toContainText('Türevlenebilir');
  });

  test('mutlak değer modelinde köşe ve tanımsız türev durumu doğru gösterilir', async ({page}) => {
    await page.goto('/tr/konular/bir-fonksiyon-olarak-turev');

    // Change model to Absolute Value
    await page.locator('select.model-select').selectOption('absolute-value');
    const studio = page.locator('.derivative-studio-panel');

    // Click corner preset x = 0
    await page.getByRole('button', {name: /Köşe: x=0/}).click();
    await expect(studio).toContainText('Köşe Noktası');
    await expect(studio.locator('.metric-box.highlight .metric-value')).toContainText('Tanımsız');
  });

  test('küpkök modelinde dik teğet doğru sınıflandırılır', async ({page}) => {
    await page.goto('/tr/konular/bir-fonksiyon-olarak-turev');

    // Change model to Cube Root
    await page.locator('select.model-select').selectOption('cube-root');
    const studio = page.locator('.derivative-studio-panel');

    // Click vertical tangent preset x = 0
    await page.getByRole('button', {name: /Dik Teğet/}).click();
    await expect(studio).toContainText('Dik Teğet');
    await expect(studio.locator('.metric-box.highlight .metric-value')).toContainText('Tanımsız');
  });

  test('dual sayılar ve forward-mode autodiff köprü kartı doğru hesaplar', async ({page}) => {
    await page.goto('/tr/konular/bir-fonksiyon-olarak-turev');

    await expect(page.getByRole('heading', {name: /Dual Sayılar ve İleri Yönlü Otomatik Türevleme/})).toBeVisible();

    // Default preset in bridge card is x = 3.0 -> f(3) = 3.00, f'(3) = 4.00
    const bridge = page.locator('.loss-gradient-bridge-card');
    await expect(bridge.locator('.step-formula.large')).toContainText('3.00');
    await expect(bridge.locator('.step-formula.large')).toContainText('4.00ε');

    // Click preset x = 1.0 -> f(1) = -1.00, f'(1) = 0.00
    await page.locator('#btn-dual-1_0').click();
    await expect(bridge.locator('.step-formula.large')).toContainText('-1.00');
    await expect(bridge.locator('.step-formula.large')).toContainText('0.00ε');
  });

  test('poliglot kod sekmeleri diller arasında sorunsuz geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/bir-fonksiyon-olarak-turev');

    const tsTab = page.locator('#drv-func-tab-typescript');
    await tsTab.click();
    await expect(page.locator('#drv-func-panel-typescript code')).toContainText('DualOps');

    const rustTab = page.locator('#drv-func-tab-rust');
    await rustTab.click();
    await expect(page.locator('#drv-func-panel-rust code')).toContainText('struct Dual');

    const pyTab = page.locator('#drv-func-tab-python');
    await pyTab.click();
    await expect(page.locator('#drv-func-panel-python code')).toContainText('class Dual');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sağlanır', async ({page}) => {
    await page.goto('/en/topics/the-derivative-as-a-function');

    await expect(page).toHaveTitle(/3\.2 The Derivative as a Function/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('3.2 The Derivative as a Function');
    await expect(page.locator('.derivative-studio-panel')).toContainText('Differentiable');
  });

  test('türev fonksiyonu laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/bir-fonksiyon-olarak-turev');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
