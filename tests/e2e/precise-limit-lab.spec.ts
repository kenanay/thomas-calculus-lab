import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 2.3 Bir Limitin Kesin Tanımı Laboratuvarı', () => {
  test('TR rotası başlık ve lineer modelde ε-δ koridor güvenliğini doğrular', async ({page}) => {
    await page.goto('/tr/konular/bir-limitin-kesin-tanimi');

    await expect(page).toHaveTitle(/2\.3 Bir Limitin Kesin Tanımı/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.3 Bir Limitin Kesin Tanımı');

    // Default state: linear proof at c=4, L=7 with eps=1.0, delta=0.5 (Safe)
    await expect(page.locator('#corridor-status-badge')).toContainText('Güvenli');
    await expect(page.locator('#epsilon-badge')).toContainText('ε = 1.00');
    await expect(page.locator('#delta-badge')).toContainText('δ = 0.5000');
  });

  test('delta genişletildiğinde ihlal oluşur ve En Büyük δ butonu koridoru onarır', async ({page}) => {
    await page.goto('/tr/konular/bir-limitin-kesin-tanimi');

    // Enter a wide delta: 0.8
    const deltaInput = page.locator('#delta-input-number');
    await deltaInput.fill('0.8');
    await deltaInput.dispatchEvent('change');

    await expect(page.locator('#corridor-status-badge')).toContainText('İhlal');

    // Click find optimal delta button
    await page.locator('#btn-find-optimal-delta').click();
    await expect(page.locator('#delta-input-number')).toHaveValue('0.5');
    await expect(page.locator('#corridor-status-badge')).toContainText('Güvenli');
  });

  test('asimetrik karekök modelinde sol/sağ delta ayrımı ve min seçimi doğru çalışır', async ({page}) => {
    await page.goto('/tr/konular/bir-limitin-kesin-tanimi');

    // Select asymmetric square root model
    await page.locator('#btn-model-sqrt-asymmetric').click();
    await expect(page.locator('#asymmetric-delta-info')).toBeVisible();
    await expect(page.locator('#asymmetric-delta-info')).toContainText('1.7500'); // left delta
    await expect(page.locator('#asymmetric-delta-info')).toContainText('2.2500'); // right delta
    await expect(page.locator('#corridor-status-badge')).toContainText('Güvenli');
  });

  test('limitsizlik karşı-örneğinde ε-koridorunun imkansızlığı gösterilir', async ({page}) => {
    await page.goto('/tr/konular/bir-limitin-kesin-tanimi');

    // Select step jump discontinuity model
    await page.locator('#btn-model-step-jump-discontinuity').click();
    await expect(page.locator('#corridor-status-badge')).toContainText('Limit Yok');
    await expect(page.locator('#verification-explanation-box')).toContainText('DEĞİLDİR');
  });

  test('yapay zekâ adversarial tolerance köprü kartı gürültüye göre kararlılığı değerlendirir', async ({page}) => {
    await page.goto('/tr/konular/bir-limitin-kesin-tanimi');

    await expect(page.getByRole('heading', {name: /Adversarial Robustness/})).toBeVisible();
    await expect(page.locator('#adversarial-status-badge')).toContainText('Model Kararlı');

    // Increase adversarial noise delta to 0.7
    const advSlider = page.locator('#adv-delta-slider');
    await advSlider.fill('0.7');
    await advSlider.dispatchEvent('change');

    await expect(page.locator('#adversarial-status-badge')).toContainText('Savunmasız');
  });

  test('poliglot kod sekmeleri diller arasında güvenle geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/bir-limitin-kesin-tanimi');

    const tsTab = page.locator('#precise-limit-code-tab-typescript');
    await tsTab.click();
    await expect(page.locator('#precise-limit-code-panel-typescript code')).toContainText('findLinearDelta');

    const rustTab = page.locator('#precise-limit-code-tab-rust');
    await rustTab.click();
    await expect(page.locator('#precise-limit-code-panel-rust code')).toContainText('find_linear_delta');

    const pyTab = page.locator('#precise-limit-code-tab-python');
    await pyTab.click();
    await expect(page.locator('#precise-limit-code-panel-python code')).toContainText('find_linear_delta');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sağlanır', async ({page}) => {
    await page.goto('/en/topics/the-precise-definition-of-a-limit');

    await expect(page).toHaveTitle(/2\.3 The Precise Definition of a Limit/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.3 The Precise Definition of a Limit');
    await expect(page.locator('#corridor-status-badge')).toContainText('Safe');
  });

  test('kesin limit laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/bir-limitin-kesin-tanimi');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
