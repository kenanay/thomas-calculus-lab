import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 12.4 The Cross Product Lab (VEC-004)', () => {
  test('renders Turkish route (/tr/konular/vektorel-carpim) with golden Surface Normal & Area values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorel-carpim');

    await expect(
      page.getByRole('heading', {
        name: '12.4 Vektörel Çarpım: Sağ-El Normali, Paralelkenar Alanı ve Paralelyüz Hacmi',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-cross-vector')).toHaveText(
      '(-2.00, -6.00, 10.00)'
    );
    await expect(page.getByTestId('metric-cross-area')).toHaveText('11.832160');
    await expect(page.getByTestId('metric-cross-tri-area')).toHaveText(
      '5.916080'
    );
    await expect(page.getByTestId('metric-cross-box-vol')).toHaveText(
      '16.000000'
    );
    await expect(page.getByTestId('cross-product-svg')).toBeVisible();
    await expect(page.getByTestId('cross-product-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical 3D Cross Product and Box Product models', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorel-carpim');

    await page.getByTestId('cross-product-model-plane-unit-normal').click();
    await expect(page.getByTestId('metric-cross-vector')).toHaveText(
      '(-6.00, 0.00, 6.00)'
    );
    await expect(page.getByTestId('metric-cross-area')).toHaveText('8.485281');
    await expect(page.getByTestId('metric-cross-tri-area')).toHaveText(
      '4.242641'
    );
    await expect(page.getByTestId('metric-cross-box-vol')).toHaveText(
      '6.000000'
    );

    await page.getByTestId('cross-product-model-mechanical-torque').click();
    await expect(page.getByTestId('metric-cross-vector')).toHaveText(
      '(-4.00, -6.00, 12.00)'
    );
    await expect(page.getByTestId('metric-cross-area')).toHaveText('14.000000');
    await expect(page.getByTestId('metric-cross-tri-area')).toHaveText(
      '7.000000'
    );
    await expect(page.getByTestId('metric-cross-box-vol')).toHaveText(
      '26.000000'
    );

    await page
      .getByTestId('cross-product-model-parallelepiped-box-volume')
      .click();
    await expect(page.getByTestId('metric-cross-vector')).toHaveText(
      '(-6.00, 1.00, 4.00)'
    );
    await expect(page.getByTestId('metric-cross-area')).toHaveText('7.280110');
    await expect(page.getByTestId('metric-cross-box-vol')).toHaveText(
      '23.000000'
    );
  });

  test('updates component parameter t via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorel-carpim');

    const tSlider = page.getByTestId('cross-product-t-slider');
    await tSlider.fill('0');
    await expect(page.getByTestId('cross-product-t-value')).toContainText(
      't = 0.00'
    );
    await expect(page.getByTestId('metric-cross-vector')).toHaveText(
      '(1.00, -2.00, 10.00)'
    );

    await page.getByTestId('cross-product-reset-btn').click();
    await expect(page.getByTestId('cross-product-t-value')).toContainText(
      't = 1.00'
    );
    await expect(page.getByTestId('metric-cross-vector')).toHaveText(
      '(-2.00, -6.00, 10.00)'
    );
  });

  test('renders AI 3D Mesh Surface Normals & Shading bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorel-carpim');

    const bridge = page.getByTestId('cross-product-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      't = 1.00 → |u×v| = 11.8322'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorel-carpim');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('cross-product-trap1')).toBeVisible();
    await expect(page.getByTestId('cross-product-trap2')).toBeVisible();
    await expect(page.getByTestId('cross-product-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText(
      '⟨-2, -6, 10⟩'
    );
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorel-carpim');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`cross-product-code-tab-${lang}`).click();
      await expect(page.getByTestId('cross-product-code-block')).toContainText(
        'Kenan AY'
      );
    }

    await expect(page.getByTestId('cross-product-code-output')).toContainText(
      'SurfaceNormal (t=1.00): uXv=(-2.00, -6.00, 10.00), area=11.832160'
    );
  });

  test('renders English parity route (/en/topics/the-cross-product) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/the-cross-product');

    await expect(
      page.getByRole('heading', {
        name: '12.4 The Cross Product: Right-Hand Normal, Parallelogram Area & Box Volume',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-cross-vector')).toHaveText(
      '(-2.00, -6.00, 10.00)'
    );
    await expect(page.getByTestId('metric-cross-box-vol')).toHaveText(
      '16.000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
