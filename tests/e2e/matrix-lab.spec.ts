import AxeBuilder from '@axe-core/playwright';
import {expect, test} from '@playwright/test';

test('Türkçe matris laboratuvarı golden sonucu, boyut hatasını ve reset davranışını gösterir', async ({page}) => {
  await page.goto('/tr/konular/matris');

  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
  await expect(page.getByRole('heading', {level: 1, name: 'Sayı tablosundan geometrik dönüşüme'})).toBeVisible();
  await expect(page.getByRole('table', {name: 'C = A × B sonuç matrisi'})).toContainText('4');
  await expect(page.getByRole('table', {name: 'C = A × B sonuç matrisi'})).toContainText('10');

  const firstCell = page.getByRole('textbox', {name: 'A matrisi, 1. satır, 1. sütun'});
  await firstCell.focus();
  await firstCell.press('ArrowRight');
  await expect(page.getByRole('textbox', {name: 'A matrisi, 1. satır, 2. sütun'})).toBeFocused();
  await firstCell.fill('1,5');
  const labAlert = page.locator('.lab-workspace').getByRole('alert');
  await expect(labAlert).toHaveCount(0);
  await expect(page.getByRole('table', {name: 'C = A × B sonuç matrisi'}).getByRole('cell').first()).toHaveText('5');

  await page.getByRole('button', {name: 'Uyumsuz 2×3 · 2×2 örneği'}).click();
  await expect(labAlert).toContainText('iç boyutlar 3 ve 2 eşleşmeli');

  await page.reload();
  await expect(firstCell).toHaveValue('1');
  await expect(labAlert).toHaveCount(0);
});

test('İngilizce eşdeğer rota aynı laboratuvarı ve step animator kontrollerini sunar', async ({page}) => {
  await page.goto('/en/topics/matrices');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', {level: 2, name: 'Matrix multiplication workspace'})).toBeVisible();
  await expect(page.getByText('Result dimensions: 2×2')).toBeVisible();
  await expect(page.getByRole('heading', {level: 3, name: 'Step animator'})).toBeVisible();
  await expect(page.getByText('Step 1 of 4')).toBeVisible();
  await expect(page.locator('.step-animator').getByRole('button', {name: 'Next'})).toBeVisible();
  await expect(page.getByText('Active row 1 (striped pattern)')).toBeVisible();
  await expect(page.getByText('Active column 1 (reverse-striped pattern)')).toBeVisible();
});

test('adım animatörü Cij seçimi, desen vurgusu ve klavye kontrollerini destekler', async ({page}) => {
  await page.goto('/tr/konular/matris');

  await expect(page.getByRole('heading', {level: 3, name: 'Adım animatörü'})).toBeVisible();
  await expect(page.getByText('Adım 1 / 4')).toBeVisible();
  await expect(page.getByText('Aktif satır 1 (çizgili desen)')).toBeVisible();
  await expect(page.getByText('Aktif sütun 1 (ters çizgili desen)')).toBeVisible();

  const cellA11 = page.getByRole('textbox', {name: 'A matrisi, 1. satır, 1. sütun'});
  const cellB11 = page.getByRole('textbox', {name: 'B matrisi, 1. satır, 1. sütun'});
  await expect(cellA11).toHaveClass(/cell-highlight-row/);
  await expect(cellB11).toHaveClass(/cell-highlight-column/);

  const nextButton = page.locator('.step-animator').getByRole('button', {name: 'Sonraki'});
  await nextButton.click();
  await expect(page.getByText('Adım 2 / 4')).toBeVisible();

  const cellB12 = page.getByRole('textbox', {name: 'B matrisi, 1. satır, 2. sütun'});
  await expect(cellB12).toHaveClass(/cell-highlight-column/);

  const cellC21 = page.getByRole('button', {name: /C matrisi 2\. satır, 1\. sütun/});
  await cellC21.click();
  await expect(page.getByText('Adım 3 / 4')).toBeVisible();
  await expect(page.getByText('Aktif satır 2 (çizgili desen)')).toBeVisible();
  await expect(cellC21).toHaveClass(/cell-active-result/);
  await expect(cellC21).toHaveAttribute('aria-current', 'step');
  await expect(cellC21).toHaveAccessibleName(/aktif adım/);

  const prevButton = page.locator('.step-animator').getByRole('button', {name: 'Önceki'});
  await prevButton.click();
  await expect(page.getByText('Adım 2 / 4')).toBeVisible();

  const resetButton = page.locator('.step-animator').getByRole('button', {name: 'Başa dön'});
  await resetButton.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('Adım 1 / 4')).toBeVisible();
});

test('prefers-reduced-motion modunda otomatik oynatma başlamaz ve manuel adımlar çalışır', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto('/tr/konular/matris');

  await expect(page.getByText(/Tercih edilen hareket azaltma açık/)).toBeVisible();
  await expect(page.getByRole('button', {name: 'Oynat'})).toBeDisabled();

  const nextButton = page.getByRole('button', {name: 'Sonraki'});
  await expect(nextButton).toBeEnabled();
  await nextButton.click();
  await expect(page.getByText('Adım 2 / 4')).toBeVisible();
});

test('poliglot kod sekmeleri 5 dili sunar, klavye ile sekme değiştirir ve kopyalama durumunu bildirir', async ({page, context}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/tr/konular/matris');

  await expect(page.getByRole('heading', {level: 2, name: /Poliglot Kod Örnekleri/})).toBeVisible();

  const tablist = page.getByRole('tablist', {name: 'Programlama dili sekmeleri'});
  await expect(tablist).toBeVisible();

  const pythonTab = page.getByRole('tab', {name: 'Python'});
  const rustTab = page.getByRole('tab', {name: 'Rust'});

  await expect(pythonTab).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByText('Python 3.11')).toBeVisible();

  await rustTab.click();
  await expect(rustTab).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByText('rustc 1.92')).toBeVisible();
  await expect(page.locator('pre.code-block')).toContainText('fn multiply_matrices');

  await rustTab.focus();
  await page.keyboard.press('ArrowRight');
  const tsTab = page.getByRole('tab', {name: 'TypeScript'});
  await expect(tsTab).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('pre.code-block')).toContainText('type Matrix = readonly');

  const copyButton = page.getByRole('button', {name: 'Kodu kopyala'});
  await copyButton.click();
  await expect(page.getByText('Kopyalandı!')).toBeVisible();

  await expect(page.getByRole('heading', {level: 3, name: /Yapay Zekâ/})).toBeVisible();
});

test('matris laboratuvarında otomatik erişilebilirlik ihlali yoktur', async ({page}) => {
  await page.goto('/tr/konular/matris');
  const results = await new AxeBuilder({page}).analyze();
  expect(results.violations).toEqual([]);
});


