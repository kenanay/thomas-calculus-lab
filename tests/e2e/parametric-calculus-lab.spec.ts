import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 11.2 Calculus with Parametric Curves Lab (PRM-002)', () => {
  test('renders Turkish route (/tr/konular/parametrik-egrilerle-kalkulus) with golden cycloid values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/parametrik-egrilerle-kalkulus');

    await expect(
      page.getByRole('heading', {
        name: 'Parametrik Eğrilerle Kalkülüs',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-dx-dy-dt')).toHaveText(
      '(0.459698, 0.841471)'
    );
    await expect(page.getByTestId('metric-dy-dx')).toHaveText('1.830488');
    await expect(page.getByTestId('metric-d2y-dx2')).toHaveText('-4.732116');
    await expect(page.getByTestId('metric-arc-length')).toHaveText('0.489670');
    await expect(page.getByTestId('parametric-calculus-svg')).toBeVisible();
    await expect(page.getByTestId('parametric-calculus-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Parametric Calculus models', async ({
    page
  }) => {
    await page.goto('/tr/konular/parametrik-egrilerle-kalkulus');

    await page.getByTestId('parametric-calc-model-astroid-hypocycloid').click();
    await expect(page.getByTestId('metric-dx-dy-dt')).toHaveText(
      '(-0.736943, 1.147721)'
    );
    await expect(page.getByTestId('metric-dy-dx')).toHaveText('-1.557408');
    await expect(page.getByTestId('metric-arc-length')).toHaveText('1.062110');

    await page.getByTestId('parametric-calc-model-cubic-loop-tangents').click();
    await expect(page.getByTestId('metric-dx-dy-dt')).toHaveText(
      '(2.000000, 0.000000)'
    );
    await expect(page.getByTestId('metric-dy-dx')).toHaveText('0.000000');
    await expect(page.getByTestId('metric-d2y-dx2')).toHaveText('1.500000');

    await page.getByTestId('parametric-calc-model-circle-arc-surface').click();
    await expect(page.getByTestId('metric-dx-dy-dt')).toHaveText(
      '(-1.682942, 1.080605)'
    );
    await expect(page.getByTestId('metric-arc-length')).toHaveText('2.000000');
  });

  test('updates parameter t via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/parametrik-egrilerle-kalkulus');

    const tSlider = page.getByTestId('parametric-calculus-t-slider');
    await tSlider.fill('2');
    await expect(page.getByTestId('parametric-calculus-t-value')).toContainText(
      't = 2.00'
    );

    await page.getByTestId('parametric-calculus-reset-btn').click();
    await expect(page.getByTestId('parametric-calculus-t-value')).toContainText(
      't = 1.00'
    );
    await expect(page.getByTestId('metric-dy-dx')).toHaveText('1.830488');
  });

  test('renders AI Autonomous Driving & Arc-Length Parameterization bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/parametrik-egrilerle-kalkulus');

    const bridge = page.getByTestId('parametric-calculus-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      '(dx/dt, dy/dt) = (0.4597, 0.8415)'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/parametrik-egrilerle-kalkulus');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('parametric-calculus-trap1')).toBeVisible();
    await expect(page.getByTestId('parametric-calculus-trap2')).toBeVisible();
    await expect(page.getByTestId('parametric-calculus-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText('(1, -2)');
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/parametrik-egrilerle-kalkulus');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`parametric-calculus-code-tab-${lang}`).click();
      await expect(
        page.getByTestId('parametric-calculus-code-block')
      ).toContainText('Kenan AY');
    }

    await expect(
      page.getByTestId('parametric-calculus-code-output')
    ).toContainText('dy/dx=1.830488');
  });

  test('renders English parity route (/en/topics/calculus-with-parametric-curves) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/calculus-with-parametric-curves');

    await expect(
      page.getByRole('heading', {
        name: 'Calculus with Parametric Curves',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-dx-dy-dt')).toHaveText(
      '(0.459698, 0.841471)'
    );
    await expect(page.getByTestId('metric-dy-dx')).toHaveText('1.830488');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

