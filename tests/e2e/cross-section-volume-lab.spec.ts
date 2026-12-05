import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Thomas 6.1 Kesitlerle Hacim Hesabı Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan paraboloid disk altın değerlerini doğrular', async ({ page }) => {
    await page.goto('/tr/konular/kesitlerle-hacim-hesabi');

    await expect(page).toHaveTitle(/6\.1 Kesitlerle Hacim Hesabı/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '6.1 Kesitlerle Hacim Hesabı'
    );

    // Default model (disk-revolution-sqrt: y = √x on [0, 4] revolved about x-axis)
    // Exact volume: 8π ≈ 25.132741
    await expect(page.locator('body')).toContainText('25.132741');
    await expect(page.locator('body')).toContainText('y = R(x) = \\sqrt{x}');
  });

  test('model değişimi washer, dairesel tabanlı kare ve dy disk modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/kesitlerle-hacim-hesabi');

    const select = page.locator('#model-select');

    // 1. Select washer method (washer-revolution-parabola)
    await select.selectOption('washer-revolution-parabola');
    // Exact volume: 117π/5 ≈ 73.513268
    await expect(page.locator('body')).toContainText('73.513268');
    await expect(page.locator('body')).toContainText('R(x) = -x + 3');

    // 2. Select geometric square cross-sections (cross-section-square)
    await select.selectOption('cross-section-square');
    // Exact volume: 128/3 ≈ 42.666667
    await expect(page.locator('body')).toContainText('42.666667');

    // 3. Select dy disk revolution (disk-dy-revolution)
    await select.selectOption('disk-dy-revolution');
    await expect(page.locator('body')).toContainText('25.132741');
    await expect(page.locator('body')).toContainText('dy entegrasyonu');
  });

  test('alt/üst sınır ve dilim kaydırıcıları ile varsayılanlara sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/kesitlerle-hacim-hesabi');

    // Change b slider
    const bSlider = page.locator('#slider-b');
    await bSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '2');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });

    // Check updated upper bound display
    await expect(page.locator('body')).toContainText('Üst Sınır (b = 2.0)');

    // Click reset button
    await page.getByRole('button', { name: 'Sıfırla' }).click();
    await expect(page.locator('body')).toContainText('Üst Sınır (b = 4.0)');
  });

  test('yapay zekâ köprüsü BT/MRI dilimleme, NeRF geçirgenliği ve voksel sayısını simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/kesitlerle-hacim-hesabi');

    const bridgeCard = page.locator('text=BT/MRI Dilimleme, Voksel Izgaraları ve NeRF').locator('..');
    await expect(bridgeCard).toBeVisible();

    // Verify initial metric presence
    await expect(page.locator('body')).toContainText('Toplam Hacim (V)');
    await expect(page.locator('body')).toContainText('Toplam Voksel Sayısı');
    await expect(page.locator('body')).toContainText('Nihai NeRF Işıma Rengi');

    // Change layer count slider
    const layerSlider = page.locator('#num-layers-slider');
    await layerSlider.evaluate((el: HTMLInputElement) => {
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      nativeSetter?.call(el, '12');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });

    await expect(page.locator('body')).toContainText('Dilim / Katman Sayısı (N = 12)');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/kesitlerle-hacim-hesabi');

    // Switch to traps tab
    await page.getByRole('button', { name: /Kritik Öğrenci Tuzakları/ }).click();
    await expect(page.locator('body')).toContainText('Tuzak 1: Halka Yönteminde π(R - r)² Fiyaskosu');
    await expect(page.locator('body')).toContainText('Tuzak 2: Unutulan π Sabiti');

    // Switch to quiz tab
    await page.getByRole('button', { name: /İnteraktif Kavram Testi/ }).click();
    await expect(page.locator('body')).toContainText('Halka (Washer) yönteminde iki eğri arasındaki dönel cismin kesit alanı formülü hangisidir?');

    // Select correct option for question 1: A(x) = π [R(x)² - r(x)²]
    await page.getByRole('button', { name: 'A(x) = π [R(x)² - r(x)²]' }).click();

    // Submit quiz
    await page.getByRole('button', { name: 'Cevapları Kontrol Et' }).click();
    await expect(page.locator('body')).toContainText('Doğru!');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve kopyalama çalışır', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/kesitlerle-hacim-hesabi');

    const codeContainer = page.locator('pre[aria-label*="kesitlerle hacim hesabı"]');
    await expect(codeContainer).toBeVisible();

    // Default is Python
    await expect(codeContainer).toContainText('def simpson_volume');
    await expect(page.locator('body')).toContainText('volume_cross_sections.py');

    // Switch to TypeScript
    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeContainer).toContainText('export function exactVolume');

    // Switch to C++17
    await page.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeContainer).toContainText('#include <iostream>');

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeContainer).toContainText('fn simpson_volume');

    // Test copy button
    const copyBtn = page.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(page.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir, erişilebilirlik (0 ihlal) geçer', async ({ page }) => {
    await page.goto('/en/topics/volumes-using-cross-sections');

    await expect(page).toHaveTitle(/6\.1 Volumes Using Cross-Sections/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '6.1 Volumes Using Cross-Sections'
    );

    // Developer attribution
    await expect(page.locator('body')).toContainText('Kenan AY');
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e');

    // Axe-core accessibility scan: must have 0 violations
    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
