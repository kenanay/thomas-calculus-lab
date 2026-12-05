import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 6.2 Silindirik Kabuklarla Hacim Hesabı Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan altın değerlerini (16*pi/5) doğrular', async ({ page }) => {
    await page.goto('/tr/konular/silindirik-kabuklarla-hacim-hesabi');

    await expect(page).toHaveTitle(/6\.2 Silindirik Kabuklarla Hacim Hesabı/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '6.2 Silindirik Kabuklarla Hacim Hesabı'
    );

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas’ Calculus 13e §6.2 (s. 376–383)');
    await expect(page.locator('body')).toContainText('KÖPRÜ: 3D LiDAR Radyal Voksel Izgarası & CUDA');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Silindirik Kabuk Yöntemi & Açılan Şerit Görselleştiricisi/ })
    ).toBeVisible();

    // Default golden case: V = 16*pi/5 ~ 10.053096
    await expect(page.locator('body')).toContainText('10.053096');
  });

  test('alt/üst sınır, prob, N kabuk sayısı ve açılma sürgüleri ile sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/silindirik-kabuklarla-hacim-hesabi');

    const lowerInput = page.getByRole('slider', { name: 'Alt integral sınırı a' });
    const upperInput = page.getByRole('slider', { name: 'Üst integral sınırı b' });
    const probeInput = page.getByRole('slider', { name: 'Kabuk probu t pozisyonu' });
    const nInput = page.getByRole('slider', { name: 'Kabuk sayısı N' });
    const unrollInput = page.getByRole('slider', { name: 'Kabuk açılma oranı' });

    await expect(lowerInput).toBeVisible();
    await expect(upperInput).toBeVisible();
    await expect(probeInput).toBeVisible();
    await expect(nInput).toBeVisible();
    await expect(unrollInput).toBeVisible();

    // Adjust probe position
    await probeInput.fill('1.5');
    await expect(page.locator('body')).toContainText('1.50');

    // Adjust unroll progress to 50%
    await unrollInput.fill('0.5');
    await expect(page.locator('body')).toContainText('50%');

    // Click Reset
    await page.getByRole('button', { name: /sıfırla/i }).click();
    await expect(page.locator('body')).toContainText('0%');
  });

  test('model değişimi karekök, kaydırılmış eksen (x=-1) ve dy-kabuk modellerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/silindirik-kabuklarla-hacim-hesabi');

    // Switch to Model 2: y = sqrt(x)
    await page.getByText(/2\. y = √x Eğrisi \(y-Ekseni/i).click();
    await expect(page.locator('body')).toContainText('80.424772');

    // Switch to Model 3: Shifted axis x = -1
    await page.getByText(/3\. y = √x Eğrisi \(x = -1/i).click();
    await expect(page.locator('body')).toContainText('113.935094');
    await expect(page.locator('body')).toContainText('x = -1');

    // Switch to Model 4: dy-shells
    await page.getByText(/4\. x = y ve x = y² Arasındaki Bölge/i).click();
    await expect(page.locator('body')).toContainText('0.523599'); // pi/6
    await expect(page.locator('body')).toContainText('y = 0 (x-ekseni)');
  });

  test('3D LiDAR köprüsü radyal kabuklar, açısal sektörler ve GPU bellek tasarrufunu simüle eder', async ({ page }) => {
    await page.goto('/tr/konular/silindirik-kabuklarla-hacim-hesabi');

    await expect(
      page.getByRole('heading', { level: 2, name: /3D LiDAR Eşmerkezli Silindirik Voksel Izgarası/ })
    ).toBeVisible();

    const beamSlider = page.getByRole('slider', { name: 'Radyal kabuk sayısı' });
    await expect(beamSlider).toBeVisible();
    await beamSlider.fill('12');

    await expect(page.locator('body')).toContainText('GPU Bellek Tasarrufu');
  });

  test('15 katmanlı ders sekmeleri ve interaktif quiz sorunsuz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/silindirik-kabuklarla-hacim-hesabi');

    // Lesson Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /15 Katmanlı Pedagojik Ders: Silindirik Kabuklarla Hacim Hesabı/ })
    ).toBeVisible();

    // Check Tabs
    await page.getByRole('button', { name: /2\. Kritik Öğrenci Tuzakları/ }).click();
    await expect(page.locator('body')).toContainText('Tuzak 1: Yarıçap (r) ile Yüksekliğin (h) Karıştırılması');
    await expect(page.locator('body')).toContainText('Tuzak 2: 2π Sabitinin Unutulması');

    // Switch to Quiz
    await page.getByRole('button', { name: /3\. İnteraktif Kavram Testi/ }).click();
    await expect(page.locator('body')).toContainText('1. Silindirik kabuk yönteminde dönme eksenine paralel');

    // Answer Q1 with correct answer
    await page.getByRole('button', { name: /dV = 2π · r\(x\) · h\(x\) dx/ }).click();
    await page.getByRole('button', { name: 'Cevapları Kontrol Et' }).click();
    await expect(page.locator('body')).toContainText('Doğru!');
  });

  test('poliglot kod sekmeleri 4 dili de görüntüler ve kopyalama çalışır', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/tr/konular/silindirik-kabuklarla-hacim-hesabi');

    const codeContainer = page.locator('pre[aria-label*="silindirik kabuk hesabı"]');
    await expect(codeContainer).toBeVisible();

    // Default is Python
    await expect(codeContainer).toContainText('def simpson_shells_volume');
    await expect(page.locator('body')).toContainText('cylindrical_shells.py');

    // Switch to TypeScript
    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(codeContainer).toContainText('export function exactVolume');

    // Switch to C++17
    await page.getByRole('tab', { name: 'C++17' }).click();
    await expect(codeContainer).toContainText('#include <iostream>');

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(codeContainer).toContainText('fn simpson_shells_volume');

    // Test copy button
    const copyBtn = page.getByRole('button', { name: /kodu panoya kopyala/i });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(page.getByRole('button', { name: /kopyalandı/i })).toBeVisible();
  });

  test('EN rotası tam eşdeğerlik ve atıf içerir, erişilebilirlik (0 ihlal) geçer', async ({ page }) => {
    await page.goto('/en/topics/volumes-using-cylindrical-shells');

    await expect(page).toHaveTitle(/6\.2 Volumes Using Cylindrical Shells/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      '6.2 Volumes Using Cylindrical Shells'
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
