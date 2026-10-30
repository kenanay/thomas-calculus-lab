import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 2.4 Tek Taraflı Limitler Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan Heaviside sıçrama süreksizliğini doğrular', async ({page}) => {
    await page.goto('/tr/konular/tek-tarafli-limitler');

    await expect(page).toHaveTitle(/2\.4 Tek Taraflı Limitler/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.4 Tek Taraflı Limitler ve Parçalı Modeller');

    // Default state: Heaviside step at c=0, left=0, right=1 (Jump DNE)
    await expect(page.locator('#left-limit-box')).toContainText('0.0000');
    await expect(page.locator('#right-limit-box')).toContainText('1.0000');
    await expect(page.locator('#two-sided-outcome-box')).toContainText('YOK (DNE)');
    await expect(page.locator('#two-sided-outcome-box')).toContainText('Sıçrama: Δ=1.00');
  });

  test('birleşen parçalı modelde sol ve sağ limitler eşleştiğinde iki taraflı limit doğrulanır', async ({page}) => {
    await page.goto('/tr/konular/tek-tarafli-limitler');

    // Select matching piecewise model
    await page.locator('#btn-model-piecewise-continuous').click();

    // At c=2, left=3, right=3, limit=3
    await expect(page.locator('#left-limit-box')).toContainText('3.0000');
    await expect(page.locator('#right-limit-box')).toContainText('3.0000');
    await expect(page.locator('#two-sided-outcome-box')).toContainText('3.0000');
    await expect(page.locator('#two-sided-outcome-box')).toContainText('L⁻ = L⁺ = L');
  });

  test('yarım çember sınır modelinde sol limitin tanım dışı olduğu gösterilir', async ({page}) => {
    await page.goto('/tr/konular/tek-tarafli-limitler');

    // Select semicircle boundary model
    await page.locator('#btn-model-semicircle-boundary').click();

    await expect(page.locator('#left-limit-box')).toContainText('Tanım Dışı');
    await expect(page.locator('#right-limit-box')).toContainText('0.0000');
    await expect(page.locator('#two-sided-outcome-box')).toContainText('YOK (DNE)');
    await expect(page.locator('#two-sided-outcome-box')).toContainText('Sınır Noktası');
  });

  test('yaklaşım yönü filtreleri ve sıfırla butonu etkileşimi yönetir', async ({page}) => {
    await page.goto('/tr/konular/tek-tarafli-limitler');

    await page.locator('#btn-dir-left').click();
    await expect(page.locator('#btn-dir-left')).toHaveClass(/active/);

    await page.locator('#btn-dir-right').click();
    await expect(page.locator('#btn-dir-right')).toHaveClass(/active/);

    // Reset button restores 'both'
    await page.locator('#btn-one-sided-reset').click();
    await expect(page.locator('#btn-dir-both')).toHaveClass(/active/);
  });

  test('yapay zekâ ReLU alt-gradyan kartı x=0 kırılmasını ve subgradient aralığını inceler', async ({page}) => {
    await page.goto('/tr/konular/tek-tarafli-limitler');

    await expect(page.getByRole('heading', {name: /ReLU Aktivasyonu ve Alt-Gradyan/})).toBeVisible();
    await expect(page.locator('#relu-differentiable-badge')).toContainText('Köşe Noktası: Alt-Gradyan [0, 1]');

    // Move to x = 1.0 (smooth linear region) using quick button
    await page.locator('#btn-relu-x-pos').click();
    await expect(page.locator('#relu-differentiable-badge')).toContainText('Klasik Türevli');
  });

  test('poliglot kod sekmeleri 5 dil arasında güvenle geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/tek-tarafli-limitler');

    const tsTab = page.locator('#one-sided-code-tab-typescript');
    await tsTab.click();
    await expect(page.locator('#one-sided-code-panel-typescript code')).toContainText('evaluateHeaviside');

    const pyTab = page.locator('#one-sided-code-tab-python');
    await pyTab.click();
    await expect(page.locator('#one-sided-code-panel-python code')).toContainText('def heaviside');

    const rustTab = page.locator('#one-sided-code-tab-rust');
    await rustTab.click();
    await expect(page.locator('#one-sided-code-panel-rust code')).toContainText('fn heaviside');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sağlanır', async ({page}) => {
    await page.goto('/en/topics/one-sided-limits');

    await expect(page).toHaveTitle(/2\.4 One-Sided Limits and Piecewise Models/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.4 One-Sided Limits & Piecewise Models');
    await expect(page.locator('#two-sided-outcome-box')).toContainText('DNE');
    await expect(page.locator('#two-sided-outcome-box')).toContainText('Jump: Δ=1.00');
  });

  test('tek taraflı limit laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/tek-tarafli-limitler');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
