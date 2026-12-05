import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 10.10 The Binomial Series and Applications of Taylor Series Lab (SEQ-010)', () => {
  test('renders Turkish route (/tr/konular/binom-serisi-ve-taylor-uygulamalari) with golden sqrt(1+x) values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/binom-serisi-ve-taylor-uygulamalari');

    await expect(
      page.getByRole('heading', {
        name: 'Binom Serisi ve Taylor Serilerinin Uygulamaları',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-polynomial-approx')).toHaveText('1.224121');
    await expect(page.getByTestId('metric-exact-target')).toHaveText('1.224745');
    await expect(page.getByTestId('metric-absolute-error')).toHaveText('0.000624');
    await expect(page.getByTestId('binomial-series-svg')).toBeVisible();
    await expect(page.getByTestId('binomial-series-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Binomial and Taylor Application models', async ({
    page
  }) => {
    await page.goto('/tr/konular/binom-serisi-ve-taylor-uygulamalari');

    await page.getByTestId('binomial-model-inv-sqrt-binomial').click();
    await expect(page.getByTestId('metric-polynomial-approx')).toHaveText('0.821777');
    await expect(page.getByTestId('metric-exact-target')).toHaveText('0.816497');

    await page.getByTestId('binomial-model-cbrt-binomial').click();
    await expect(page.getByTestId('metric-polynomial-approx')).toHaveText('1.144033');
    await expect(page.getByTestId('metric-exact-target')).toHaveText('1.144714');

    await page.getByTestId('binomial-model-gaussian-error-integral').click();
    await expect(page.getByTestId('metric-polynomial-approx')).toHaveText('0.461281');
  });

  test('updates interactive parameters via sliders and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/binom-serisi-ve-taylor-uygulamalari');

    const nSlider = page.getByTestId('binomial-series-n-slider');
    await nSlider.fill('6');
    await expect(page.getByTestId('binomial-series-n-value')).toContainText('n = 6');

    await page.getByTestId('binomial-series-reset-btn').click();
    await expect(page.getByTestId('binomial-series-n-value')).toContainText('n = 4');
    await expect(page.getByTestId('metric-polynomial-approx')).toHaveText('1.224121');
  });

  test('renders AI Numerical Kernels bridge card with rsqrt and GELU Gaussian integral', async ({
    page
  }) => {
    await page.goto('/tr/konular/binom-serisi-ve-taylor-uygulamalari');

    const bridge = page.getByTestId('binomial-series-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      'P_n(x) = 1.224121'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/binom-serisi-ve-taylor-uygulamalari');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('binomial-series-trap1')).toBeVisible();
    await expect(page.getByTestId('binomial-series-trap2')).toBeVisible();
    await expect(page.getByTestId('binomial-series-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText('-1/8');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/binom-serisi-ve-taylor-uygulamalari');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`binomial-series-code-tab-${lang}`).click();
      await expect(page.getByTestId('binomial-series-code-block')).toContainText(
        'Kenan AY'
      );
    }
    await expect(page.getByTestId('binomial-series-code-output')).toContainText(
      'P_4 = 1.224121'
    );
  });

  test('renders English parity route (/en/topics/the-binomial-series-and-applications-of-taylor-series) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/the-binomial-series-and-applications-of-taylor-series');

    await expect(
      page.getByRole('heading', {
        name: 'The Binomial Series and Applications of Taylor Series',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-polynomial-approx')).toHaveText('1.224121');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

