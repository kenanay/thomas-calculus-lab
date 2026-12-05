import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 11.1 Parametrizations of Plane Curves Lab (PRM-001)', () => {
  test('renders Turkish route (/tr/konular/duzlem-egrilerinin-parametrelendirilmesi) with golden circle values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlem-egrilerinin-parametrelendirilmesi');

    await expect(
      page.getByRole('heading', {
        name: 'Düzlem Eğrilerinin Parametrelendirilmesi',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-position-xy')).toHaveText(
      '(1.080605, 1.682942)'
    );
    await expect(page.getByTestId('metric-velocity-vector')).toHaveText(
      '(-1.682942, 1.080605)'
    );
    await expect(page.getByTestId('metric-speed')).toHaveText('2.000000');
    await expect(page.getByTestId('parametric-curves-svg')).toBeVisible();
    await expect(page.getByTestId('parametric-curves-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Parametric Curve models', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlem-egrilerinin-parametrelendirilmesi');

    await page.getByTestId('parametric-model-parabola-trajectory').click();
    await expect(page.getByTestId('metric-position-xy')).toHaveText(
      '(-1.000000, 2.000000)'
    );
    await expect(page.getByTestId('metric-speed')).toHaveText('1.000000');

    await page.getByTestId('parametric-model-cycloid-wheel').click();
    await expect(page.getByTestId('metric-position-xy')).toHaveText(
      '(0.158529, 0.459698)'
    );
    await expect(page.getByTestId('metric-speed')).toHaveText('0.958851');

    await page.getByTestId('parametric-model-lissajous-figure-eight').click();
    await expect(page.getByTestId('metric-position-xy')).toHaveText(
      '(1.682942, 0.909297)'
    );
    await expect(page.getByTestId('metric-speed')).toHaveText('1.363972');
  });

  test('updates parameter t via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlem-egrilerinin-parametrelendirilmesi');

    const tSlider = page.getByTestId('parametric-curves-t-slider');
    await tSlider.fill('2');
    await expect(page.getByTestId('parametric-curves-t-value')).toContainText(
      't = 2.00'
    );

    await page.getByTestId('parametric-curves-reset-btn').click();
    await expect(page.getByTestId('parametric-curves-t-value')).toContainText(
      't = 1.00'
    );
    await expect(page.getByTestId('metric-position-xy')).toHaveText(
      '(1.080605, 1.682942)'
    );
  });

  test('renders AI Motion Planning & Parametric Trajectories bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlem-egrilerinin-parametrelendirilmesi');

    const bridge = page.getByTestId('parametric-curves-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      'r(t) = (1.0806, 1.6829)'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlem-egrilerinin-parametrelendirilmesi');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('parametric-curves-trap1')).toBeVisible();
    await expect(page.getByTestId('parametric-curves-trap2')).toBeVisible();
    await expect(page.getByTestId('parametric-curves-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-a').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText('(0, 2)');
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto('/tr/konular/duzlem-egrilerinin-parametrelendirilmesi');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`parametric-curves-code-tab-${lang}`).click();
      await expect(page.getByTestId('parametric-curves-code-block')).toContainText(
        'Kenan AY'
      );
    }
    await expect(page.getByTestId('parametric-curves-code-output')).toContainText(
      'pos=(1.080605, 1.682942)'
    );
  });

  test('renders English parity route (/en/topics/parametrizations-of-plane-curves) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/parametrizations-of-plane-curves');

    await expect(
      page.getByRole('heading', {
        name: 'Parametrizations of Plane Curves',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-position-xy')).toHaveText(
      '(1.080605, 1.682942)'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

