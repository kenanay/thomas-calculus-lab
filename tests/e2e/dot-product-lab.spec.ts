import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 12.3 The Dot Product Lab (VEC-003)', () => {
  test('renders Turkish route (/tr/konular/nokta-carpimi) with golden Angle & Projection values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/nokta-carpimi');

    await expect(
      page.getByRole('heading', {
        name: '12.3 Nokta Çarpımı: İki Vektör Arasındaki Açı, Diklik ve Dik İzdüşüm',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-dot-product')).toHaveText(
      '11.000000'
    );
    await expect(page.getByTestId('metric-dot-angle')).toHaveText('42.833428°');
    await expect(page.getByTestId('metric-dot-comp')).toHaveText('2.200000');
    await expect(page.getByTestId('metric-dot-proj')).toHaveText(
      '(1.32, 0.00, 1.76)'
    );
    await expect(page.getByTestId('dot-product-svg')).toBeVisible();
    await expect(page.getByTestId('dot-product-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical 3D Dot Product and Projection models', async ({
    page
  }) => {
    await page.goto('/tr/konular/nokta-carpimi');

    await page
      .getByTestId('dot-product-model-orthogonal-decomposition')
      .click();
    await expect(page.getByTestId('metric-dot-product')).toHaveText(
      '-4.000000'
    );
    await expect(page.getByTestId('metric-dot-angle')).toHaveText(
      '100.980575°'
    );
    await expect(page.getByTestId('metric-dot-comp')).toHaveText('-1.333333');
    await expect(page.getByTestId('metric-dot-proj')).toHaveText(
      '(-0.44, 0.89, 0.89)'
    );

    await page.getByTestId('dot-product-model-orthogonal-test-plane').click();
    await expect(page.getByTestId('metric-dot-product')).toHaveText('0.000000');
    await expect(page.getByTestId('metric-dot-angle')).toHaveText('90.000000°');
    await expect(page.getByTestId('metric-dot-comp')).toHaveText('0.000000');

    await page
      .getByTestId('dot-product-model-mechanical-work-transfer')
      .click();
    await expect(page.getByTestId('metric-dot-product')).toHaveText(
      '26.000000'
    );
    await expect(page.getByTestId('metric-dot-comp')).toHaveText('5.200000');
    await expect(page.getByTestId('metric-dot-proj')).toHaveText(
      '(4.16, 0.00, 3.12)'
    );
  });

  test('updates component parameter t via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/nokta-carpimi');

    const tSlider = page.getByTestId('dot-product-t-slider');
    await tSlider.fill('0');
    await expect(page.getByTestId('dot-product-t-value')).toContainText(
      't = 0.00'
    );
    await expect(page.getByTestId('metric-dot-product')).toHaveText('3.000000');
    await expect(page.getByTestId('metric-dot-comp')).toHaveText('0.600000');

    await page.getByTestId('dot-product-reset-btn').click();
    await expect(page.getByTestId('dot-product-t-value')).toContainText(
      't = 2.00'
    );
    await expect(page.getByTestId('metric-dot-product')).toHaveText(
      '11.000000'
    );
  });

  test('renders AI Cosine Similarity & Scaled Dot-Product Attention bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/nokta-carpimi');

    const bridge = page.getByTestId('dot-product-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      't = 2.00 → u·v = 11.0000, cos(θ) = 0.7333'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/nokta-carpimi');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('dot-product-trap1')).toBeVisible();
    await expect(page.getByTestId('dot-product-trap2')).toBeVisible();
    await expect(page.getByTestId('dot-product-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText('2.20');
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/nokta-carpimi');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`dot-product-code-tab-${lang}`).click();
      await expect(page.getByTestId('dot-product-code-block')).toContainText(
        'Kenan AY'
      );
    }

    await expect(page.getByTestId('dot-product-code-output')).toContainText(
      'AngleProj3D (t=2.00): u.v=11.000000, cos=0.733333, deg=42.833428'
    );
  });

  test('renders English parity route (/en/topics/the-dot-product) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/the-dot-product');

    await expect(
      page.getByRole('heading', {
        name: '12.3 The Dot Product: Angle Between Vectors, Orthogonality & Projections',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-dot-product')).toHaveText(
      '11.000000'
    );
    await expect(page.getByTestId('metric-dot-comp')).toHaveText('2.200000');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
