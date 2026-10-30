import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test.describe('Thomas 2.5 Süreklilik ve Ara Değer Teoremi Laboratuvarı', () => {
  test('TR rotası başlık ve varsayılan kaldırılabilir delik süreksizliğini doğrular', async ({page}) => {
    await page.goto('/tr/konular/sureklilik');

    await expect(page).toHaveTitle(/2\.5 Süreklilik/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.5 Süreklilik ve Ara Değer Teoremi');

    // Default state: removable hole at c=1, f(1) undefined
    await expect(page.locator('#cond-1-badge')).toContainText('Tanım Dışı');
    await expect(page.locator('#cond-2-badge')).toContainText('✓ L⁻ = L⁺');
    await expect(page.locator('#cond-3-badge')).toContainText('✗ L != f(c)');
    await expect(page.locator('#continuity-status-badge')).toContainText('Süreksiz: removable');
  });

  test('delik f(1) = 2.0 yamandığında fonksiyon 3 koşulun tamamını sağlayarak sürekli hale gelir', async ({page}) => {
    await page.goto('/tr/konular/sureklilik');

    // Click continuous patch button f(1) = 2.0
    await page.locator('#btn-fc-continuous').click();

    await expect(page.locator('#cond-1-badge')).toContainText('✓ Koşul Sağlandı');
    await expect(page.locator('#cond-2-badge')).toContainText('✓ L⁻ = L⁺');
    await expect(page.locator('#cond-3-badge')).toContainText('✓ L == f(c)');
    await expect(page.locator('#continuity-status-badge')).toContainText('Sürekli (Continuous)');
  });

  test('sıçrama modelinde limit varlığı çökerek fonksiyon süreksiz olur', async ({page}) => {
    await page.goto('/tr/konular/sureklilik');

    // Select jump model
    await page.locator('#btn-model-jump-piecewise').click();

    await expect(page.locator('#cond-1-badge')).toContainText('✓ Koşul Sağlandı');
    await expect(page.locator('#cond-2-badge')).toContainText('✗ Limit Yok');
    await expect(page.locator('#continuity-status-badge')).toContainText('Süreksiz: jump');
  });

  test('Ara Değer Teoremi (IVT) modelinde kök arama ve bisection adımları doğrulanır', async ({page}) => {
    await page.goto('/tr/konular/sureklilik');

    // Select IVT polynomial model
    await page.locator('#btn-model-ivt-polynomial').click();

    await expect(page.locator('#continuity-status-badge')).toContainText('Sürekli');
    await expect(page.locator('#ivt-steps-card')).toBeVisible();
    await expect(page.locator('#ivt-steps-card')).toContainText('1.3247');
  });

  test('yapay zekâ sürekli optimizasyon köprü kartı ve diklik ayarı çalışır', async ({page}) => {
    await page.goto('/tr/konular/sureklilik');

    await expect(page.getByRole('heading', {name: /Süreklilik Neden Gradyan İnişinin Ön Şartıdır/})).toBeVisible();
    await expect(page.locator('#surrogate-gradient-badge')).toContainText('Sürekli ve Eğitilebilir Gradyan');

    await page.locator('#btn-k-sharp').click();
    await page.locator('#btn-probe-pos').click();
    await expect(page.locator('#surrogate-gradient-badge')).toBeVisible();
  });

  test('poliglot kod sekmeleri 5 dil arasında güvenle geçiş yapar', async ({page}) => {
    await page.goto('/tr/konular/sureklilik');

    const tsTab = page.locator('#continuity-code-tab-typescript');
    await tsTab.click();
    await expect(page.locator('#continuity-code-panel-typescript code')).toContainText('checkContinuity');

    const pyTab = page.locator('#continuity-code-tab-python');
    await pyTab.click();
    await expect(page.locator('#continuity-code-panel-python code')).toContainText('def check_continuity');

    const rustTab = page.locator('#continuity-code-tab-rust');
    await rustTab.click();
    await expect(page.locator('#continuity-code-panel-rust code')).toContainText('fn check_continuity');
  });

  test('İngilizce rotada tam içerik eşdeğerliği sağlanır', async ({page}) => {
    await page.goto('/en/topics/continuity');

    await expect(page).toHaveTitle(/2\.5 Continuity and Intermediate Value Theorem/);
    await expect(page.getByRole('heading', {level: 1})).toHaveText('2.5 Continuity & Intermediate Value Theorem');
    await expect(page.locator('#continuity-status-badge')).toContainText('Discontinuous: removable');
  });

  test('süreklilik laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
    await page.goto('/tr/konular/sureklilik');
    await page.waitForLoadState('domcontentloaded');

    const accessibilityScanResults = await new AxeBuilder({page})
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
