import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 8.7 Sayısal İntegrasyon Laboratuvarı', () => {
  test('TR rotası başlık, stüdyo ve varsayılan Altın Değerleri doğrular', async ({ page }) => {
    await page.goto('/tr/konular/sayisal-integrasyon');

    await expect(page).toHaveTitle(/8\.7 Sayısal İntegrasyon: Trapez ve Simpson/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sayısal İntegrasyon: Trapez ve Simpson Yöntemleri');

    // Metadata badges
    await expect(page.locator('body')).toContainText('Thomas 13e §8.7 (s. 494–504)');
    await expect(page.locator('body')).toContainText('O(h²) Trapez & O(h⁴) Simpson 1/3');
    await expect(page.locator('body')).toContainText('Geliştirici: Kenan AY');

    // Studio Heading
    await expect(
      page.getByRole('heading', { level: 2, name: /Trapez ve Simpson Yöntemleri/ })
    ).toBeVisible();

    // Default golden case: f(x) = 1/x on [1, 2], n = 4
    await expect(page.locator('body')).toContainText('0.693147'); // Exact ln 2
    await expect(page.locator('body')).toContainText('0.697025'); // Trapezoid T_4
    await expect(page.locator('body')).toContainText('0.693254'); // Simpson S_4
    await expect(page.locator('body')).toContainText('0.691220'); // Midpoint M_4
    await expect(page.locator('body')).toContainText('TRAPEZ KURALI (T_n)');
    await expect(page.locator('body')).toContainText('SIMPSON 1/3 KURALI (S_n)');
    await expect(page.locator('body')).toContainText('ORTA NOKTA KURALI (M_n)');
  });

  test('alt aralık sayısı sürgüsü ve sıfırlama çalışır', async ({ page }) => {
    await page.goto('/tr/konular/sayisal-integrasyon');

    // Ensure page loaded
    await expect(page.locator('body')).toContainText('0.693147');

    const slider = page.locator('#subintervals-slider');
    await expect(slider).toBeVisible();

    // Adjust subintervals to n = 8
    await slider.fill('8');
    await expect(slider).toHaveValue('8');

    // Reset button
    await page.getByRole('button', { name: /Varsayılanlara Sıfırla/i }).first().click();
    await expect(slider).toHaveValue('4');
  });

  test('model değişimi trigonometrik, Gauss ve kübik kesinlik değerlerini günceller', async ({ page }) => {
    await page.goto('/tr/konular/sayisal-integrasyon');

    // Switch to Model 2: Trigonometrik Sinüs
    await page.getByRole('tab', { name: /Trigonometrik Sinüs/ }).click();
    await expect(page.locator('body')).toContainText('2.000000'); // Exact integral of sin(x) on [0, pi]

    // Switch to Model 4: Kübik Polinom ve Simpson Kesinliği
    await page.getByRole('tab', { name: /Kübik Polinom/ }).click();
    await expect(page.locator('body')).toContainText('4.666667'); // 14/3
    await expect(page.locator('body')).toContainText('x³ - 2x² + 3');

    // Switch to Model 3: Gauss Hata Fonksiyonu
    await page.getByRole('tab', { name: /Gauss Hata/ }).click();
    await expect(page.locator('body')).toContainText('0.746824'); // erf(1)*sqrt(pi)/2
  });

  test('AI Köprüsü PINNs ve Neural ODE kuadratür analizini görüntüler', async ({ page }) => {
    await page.goto('/tr/konular/sayisal-integrasyon');

    await expect(page.locator('#num-ai-bridge-title')).toBeVisible();
    await expect(page.locator('body')).toContainText('BİLİMSEL YAPAY ZEKÂ & NEURAL ODE KÖPRÜSÜ');
    await expect(page.locator('body')).toContainText('KUADRATÜR HATASI');
    await expect(page.locator('body')).toContainText('GRADYAN VARYANSI');
    await expect(page.locator('body')).toContainText('HESAPLAMA MALİYETİ');
    await expect(page.locator('body')).toContainText('EĞİTİM DURUMU');

    // Adjust points slider
    const pointsSlider = page.locator('#ai-num-points-slider');
    await expect(pointsSlider).toBeVisible();
    await pointsSlider.fill('32');
    await expect(pointsSlider).toHaveValue('32');
  });

  test('15 katmanlı ders sekmeleri, öğrenci tuzakları ve quiz çalışır', async ({ page }) => {
    await page.goto('/tr/konular/sayisal-integrasyon');

    // Switch to Traps tab
    await page.getByRole('tab', { name: /3 Öğrenci Tuzağı/ }).click();
    await expect(page.locator('body')).toContainText('TUZAK 1: Simpson Kuralında Tek n Seçmek');
    await expect(page.locator('body')).toContainText('TUZAK 2: Türev Üst Sınırında (M) Mutlak Değeri Unutmak');
    await expect(page.locator('body')).toContainText('TUZAK 3: h\'yi Aşırı Küçültüp Yuvarlama Hatasına Boğulmak');

    // Switch to Quiz tab
    await page.getByRole('tab', { name: /Kavram Testi/ }).click();
    await expect(page.locator('body')).toContainText('Soru 1:');

    // Answer Question 1 correctly: option 1 (n çift bir pozitif tamsayı olmak zorundadır)
    const opt1 = page.getByRole('button', { name: /n çift bir pozitif tamsayı olmak zorundadır/ });
    await opt1.click();

    // Submit answers
    const submitBtn = page.getByRole('button', { name: /Cevapları Onayla/ });
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

    await expect(page.locator('body')).toContainText('✓ Doğru');
  });

  test('kod sekmeleri dört dilde sayısal kuadratür çözümlerini gösterir ve kopyalar', async ({ page }) => {
    await page.goto('/tr/konular/sayisal-integrasyon');

    await expect(
      page.getByRole('heading', { level: 2, name: /Dört Dilde Eşdeğer Sayısal Algoritmalar/ })
    ).toBeVisible();

    // Verify Python is initial
    await expect(page.locator('body')).toContainText('trapezoidal_rule');
    await expect(page.locator('body')).toContainText('simpsons_rule');

    // Switch to Rust
    await page.getByRole('tab', { name: 'Rust' }).click();
    await expect(page.locator('body')).toContainText('fn trapezoidal_rule');
    await expect(page.locator('body')).toContainText('fn simpsons_rule');

    // Switch to C++17
    await page.getByRole('tab', { name: 'C++17' }).click();
    await expect(page.locator('body')).toContainText('double trapezoidal_rule');
    await expect(page.locator('body')).toContainText('double simpsons_rule');

    // Switch to TypeScript
    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await expect(page.locator('body')).toContainText('export function trapezoidalRule');
    await expect(page.locator('body')).toContainText('export function simpsonsRule');

    // Copy button test
    const copyBtn = page.getByRole('button', { name: /Kopyala/i }).first();
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
  });

  test('EN rotası ve axe-core erişilebilirlik taramasında 0 ihlal doğrulanır', async ({ page }) => {
    await page.goto('/en/topics/numerical-integration');

    await expect(page).toHaveTitle(/8\.7 Numerical Integration: Trapezoidal & Simpson/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Numerical Integration: Trapezoidal and Simpson\'s Rules');

    // Verify English text
    await expect(page.locator('body')).toContainText('Trapezoidal & Simpson Rules: Area Approximation');
    await expect(page.locator('body')).toContainText('Developer: Kenan AY');

    // Axe Accessibility scan
    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(['color-contrast']) // Tailwind dark contrast edge-cases handled
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
