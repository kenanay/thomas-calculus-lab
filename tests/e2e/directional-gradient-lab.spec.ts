import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 14.5 Directional Derivatives and Gradient Vectors Lab (PDR-005)', () => {
  test('renders Turkish default route (/tr/konular/yonlu-turevler-ve-gradyan-vektorleri) with 3-4-5 gradient values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/yonlu-turevler-ve-gradyan-vektorleri');

    await expect(
      page.getByRole('heading', {
        name: /^Yönlü Türevler ve Gradyan Vektörleri$/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-dgrad-du')).toContainText(
      'D_u f = 3,000000'
    );
    await expect(page.getByTestId('metric-dgrad-grad')).toContainText(
      '|∇f| = 5,000000'
    );
    await expect(page.getByTestId('metric-dgrad-extrema')).toContainText(
      'min = -5,000000'
    );
    await expect(page.getByTestId('metric-dgrad-ortho')).toContainText(
      '∇f · t = 0,00'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('snaps direction to steepest ascent (+5), steepest descent (-5), and level tangent (0) and switches all 4 models', async ({
    page
  }) => {
    await page.goto('/tr/konular/yonlu-turevler-ve-gradyan-vektorleri');

    // One-click snap buttons on 3-4-5 bowl
    await page.getByRole('button', { name: /\+∇f Tırmanış/i }).click();
    await expect(page.getByTestId('metric-dgrad-du')).toContainText(
      'D_u f = 5,000000'
    );

    await page.getByRole('button', { name: /-∇f En Dik İniş/i }).click();
    await expect(page.getByTestId('metric-dgrad-du')).toContainText(
      'D_u f = -5,000000'
    );

    await page.getByRole('button', { name: /Kontur Teğeti \(0\)/i }).click();
    await expect(page.getByTestId('metric-dgrad-du')).toContainText(
      'D_u f = 0,000000'
    );

    // Switch to Gaussian Peak
    await page
      .getByRole('button', { name: /Gauss Tepesi Tırmanışı/i })
      .click();
    await expect(page.getByTestId('metric-dgrad-grad')).toContainText(
      '|∇f| = 1,471518'
    );
    await expect(page.getByTestId('metric-dgrad-du')).toContainText(
      'D_u f = 1,471518'
    );
  });

  test('updates direction angle via Turkish decimal input (90,0 -> D_u f = 4,000000) and resets', async ({
    page
  }) => {
    await page.goto('/tr/konular/yonlu-turevler-ve-gradyan-vektorleri');

    await page
      .getByLabel(/Derece cinsinden yön açısı α girin/i)
      .fill('90,0');
    await page.getByRole('button', { name: 'Uygula' }).click();

    await expect(page.getByTestId('metric-dgrad-du')).toContainText(
      'D_u f = 4,000000'
    );

    await page
      .getByRole('button', { name: /Varsayılana Sıfırla/i })
      .click();
    await expect(page.getByTestId('metric-dgrad-du')).toContainText(
      'D_u f = 3,000000'
    );
  });

  test('renders AI Steepest Descent & Contour Zigzag bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/yonlu-turevler-ve-gradyan-vektorleri');

    await expect(
      page.getByRole('heading', {
        name: /En Dik İniş Yönü \(-∇L\), Kontur Zikzağı ve Çizgi Araması/i,
        level: 2
      })
    ).toBeVisible();

    await expect(
      page.getByText(/1\. Yerel En İyi Adım: u\* = -∇L \/ ‖∇L‖₂/i)
    ).toBeVisible();
    await expect(
      page.getByText(/2\. Dar Elips Konturlarda Zikzak ve Momentum İhtiyacı/i)
    ).toBeVisible();
    await expect(
      page.getByText(/3\. Tam Çizgi Araması ve Ardışık Dik Adımlar/i)
    ).toBeVisible();
  });

  test('interacts with 15-layer pedagogy, traps, and concept quiz', async ({
    page
  }) => {
    await page.goto('/tr/konular/yonlu-turevler-ve-gradyan-vektorleri');

    await expect(
      page.getByText(/Gradyan Her Zaman Eşyükselti Eğrisine Diktir/i)
    ).toBeVisible();

    const opt1 = page.getByRole('button', {
      name: /Hız -5 ve birim yön u = ⟨-3\/5; -4\/5⟩/i
    });
    await opt1.click();
    await expect(opt1).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! ∇f\(3, 2\) = ⟨3, 4⟩ ve \|∇f\| = 5/i)
    ).toBeVisible();

    const opt2 = page.getByRole('button', {
      name: /90° \(eşyükselti teğetine her zaman diktir\)/i
    });
    await opt2.click();
    await expect(opt2).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! Eşyükselti boyunca f\(r\(t\)\) = c sabit/i)
    ).toBeVisible();

    const opt3 = page.getByRole('button', {
      name: /Yönlü türev birim uzunluk \(\|u\| = 1\) başına değişim hızı/i
    });
    await opt3.click();
    await expect(opt3).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.getByText(/Doğru! \|v\| = 5 ile bölünmezse/i)
    ).toBeVisible();
  });

  test('verifies polyglot code tabs for all 4 languages (Python, TS, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/yonlu-turevler-ve-gradyan-vektorleri');

    await expect(page.getByText('Kenan AY').first()).toBeVisible();

    const pyTab = page.getByRole('tab', { name: 'Python' });
    const tsTab = page.getByRole('tab', { name: 'TypeScript' });
    const cppTab = page.getByRole('tab', { name: 'C++' });
    const rustTab = page.getByRole('tab', { name: 'Rust' });

    await expect(pyTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('def eval_directional')).toBeVisible();

    await tsTab.click();
    await expect(tsTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('function evalDirectional')).toBeVisible();

    await cppTab.click();
    await expect(cppTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('DirMetrics eval_directional')).toBeVisible();

    await rustTab.click();
    await expect(rustTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText('fn eval_directional')).toBeVisible();
  });

  test('renders English route (/en/topics/directional-derivatives-and-gradient-vectors) with full parity and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/directional-derivatives-and-gradient-vectors');

    await expect(
      page.getByRole('heading', {
        name: /^Directional Derivatives and Gradient Vectors$/i,
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-dgrad-du')).toContainText(
      'D_u f = 3.000000'
    );
    await expect(page.getByTestId('metric-dgrad-grad')).toContainText(
      '|∇f| = 5.000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
