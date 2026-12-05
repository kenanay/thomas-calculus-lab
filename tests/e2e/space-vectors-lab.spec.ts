import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 12.2 Vectors Lab (VEC-002)', () => {
  test('renders Turkish route (/tr/konular/vektorler) with golden Displacement Combination values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorler');

    await expect(
      page.getByRole('heading', {
        name: '12.2 Vektörler: Bileşen Biçimi, Birim Vektörler ve Paralelkenar Yasası',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-vector-w')).toHaveText(
      '(4.00, 1.00, 7.00)'
    );
    await expect(page.getByTestId('metric-vector-norm-w')).toHaveText(
      '8.124038'
    );
    await expect(page.getByTestId('metric-vector-unit-w')).toHaveText(
      '(0.492366, 0.123091, 0.861640)'
    );
    await expect(page.getByTestId('metric-vector-norm-u')).toHaveText(
      '3.000000'
    );
    await expect(page.getByTestId('space-vectors-svg')).toBeVisible();
    await expect(page.getByTestId('space-vectors-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical 3D Vector and Resultant models', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorler');

    await page
      .getByTestId('space-vector-model-unit-velocity-decomposition')
      .click();
    await expect(page.getByTestId('metric-vector-w')).toHaveText(
      '(4.00, 1.00, 0.50)'
    );
    await expect(page.getByTestId('metric-vector-norm-w')).toHaveText(
      '4.153312'
    );
    await expect(page.getByTestId('metric-vector-unit-w')).toHaveText(
      '(0.963087, 0.240772, 0.120386)'
    );

    await page.getByTestId('space-vector-model-planar-force-resultant').click();
    await expect(page.getByTestId('metric-vector-w')).toHaveText(
      '(7.00, 6.00, 0.00)'
    );
    await expect(page.getByTestId('metric-vector-norm-w')).toHaveText(
      '9.219544'
    );

    await page.getByTestId('space-vector-model-midpoint-interpolation').click();
    await expect(page.getByTestId('metric-vector-w')).toHaveText(
      '(0.00, 4.00, 6.00)'
    );
    await expect(page.getByTestId('metric-vector-norm-w')).toHaveText(
      '7.211103'
    );
  });

  test('updates scalar multiplier k via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorler');

    const kSlider = page.getByTestId('space-vectors-k-slider');
    await kSlider.fill('0');
    await expect(page.getByTestId('space-vectors-k-value')).toContainText(
      'k = 0.00'
    );
    await expect(page.getByTestId('metric-vector-w')).toHaveText(
      '(-2.00, -2.00, 1.00)'
    );
    await expect(page.getByTestId('metric-vector-norm-w')).toHaveText(
      '3.000000'
    );

    await page.getByTestId('space-vectors-reset-btn').click();
    await expect(page.getByTestId('space-vectors-k-value')).toContainText(
      'k = 1.50'
    );
    await expect(page.getByTestId('metric-vector-norm-w')).toHaveText(
      '8.124038'
    );
  });

  test('renders AI L2 Embedding Normalization & Steering Vectors bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorler');

    const bridge = page.getByTestId('space-vectors-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      'k = 1.50 → |w| = 8.1240'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorler');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('space-vectors-trap1')).toBeVisible();
    await expect(page.getByTestId('space-vectors-trap2')).toBeVisible();
    await expect(page.getByTestId('space-vectors-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText(
      '⟨-2, -2, 1⟩'
    );
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/vektorler');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`space-vectors-code-tab-${lang}`).click();
      await expect(
        page.getByTestId('space-vectors-code-block')
      ).toContainText('Kenan AY');
    }

    await expect(page.getByTestId('space-vectors-code-output')).toContainText(
      'VectorCombo (k=1.50): w=(4.00, 1.00, 7.00), |u|=3.000000, |w|=8.124038'
    );
  });

  test('renders English parity route (/en/topics/vectors) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/vectors');

    await expect(
      page.getByRole('heading', {
        name: '12.2 Vectors: Component Form, Unit Vectors & the Parallelogram Law',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-vector-w')).toHaveText(
      '(4.00, 1.00, 7.00)'
    );
    await expect(page.getByTestId('metric-vector-norm-w')).toHaveText(
      '8.124038'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
