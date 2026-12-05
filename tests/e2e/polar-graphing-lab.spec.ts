import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 11.4 Graphing Polar Coordinate Equations Lab (PRM-004)', () => {
  test('renders Turkish route (/tr/konular/kutupsal-koordinat-denklemlerinin-grafikleri) with golden four-leaved rose values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinat-denklemlerinin-grafikleri');

    await expect(
      page.getByRole('heading', {
        name: 'Kutupsal Koordinat Denklemlerinin Grafikleri',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-polar-r')).toHaveText('1.080605');
    await expect(page.getByTestId('metric-dr-dtheta')).toHaveText('-3.365884');
    await expect(page.getByTestId('metric-cartesian-xy')).toHaveText(
      '(0.948320, 0.518069)'
    );
    await expect(page.getByTestId('metric-polar-dy-dx')).toHaveText('0.191644');
    await expect(page.getByTestId('polar-graphing-svg')).toBeVisible();
    await expect(page.getByTestId('polar-graphing-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Polar Graphing models', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinat-denklemlerinin-grafikleri');

    await page.getByTestId('polar-graph-model-cardioid-cos').click();
    await expect(page.getByTestId('metric-polar-r')).toHaveText('0.122417');
    await expect(page.getByTestId('metric-dr-dtheta')).toHaveText('0.479426');
    await expect(page.getByTestId('metric-polar-dy-dx')).toHaveText('0.931596');

    await page.getByTestId('polar-graph-model-limacon-inner-loop').click();
    await expect(page.getByTestId('metric-polar-r')).toHaveText('2.755165');
    await expect(page.getByTestId('metric-polar-dy-dx')).toHaveText('-0.905576');

    await page.getByTestId('polar-graph-model-archimedean-spiral').click();
    await expect(page.getByTestId('metric-polar-r')).toHaveText('0.250000');
    await expect(page.getByTestId('metric-polar-dy-dx')).toHaveText('1.439505');
  });

  test('updates sweep angle theta via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinat-denklemlerinin-grafikleri');

    const thetaSlider = page.getByTestId('polar-graphing-theta-slider');
    await thetaSlider.fill('2');
    await expect(
      page.getByTestId('polar-graphing-theta-value')
    ).toContainText('θ = 2.00 rad');

    await page.getByTestId('polar-graphing-reset-btn').click();
    await expect(
      page.getByTestId('polar-graphing-theta-value')
    ).toContainText('θ = 0.50 rad');
    await expect(page.getByTestId('metric-polar-r')).toHaveText('1.080605');
  });

  test('renders AI Radial Patterns & Sensing Geometry bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinat-denklemlerinin-grafikleri');

    const bridge = page.getByTestId('polar-graphing-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      'θ = 0.50 → r(θ) = 1.0806'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinat-denklemlerinin-grafikleri');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('polar-graphing-trap1')).toBeVisible();
    await expect(page.getByTestId('polar-graphing-trap2')).toBeVisible();
    await expect(page.getByTestId('polar-graphing-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText(
      '1 - cos(-θ)'
    );
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinat-denklemlerinin-grafikleri');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`polar-graphing-code-tab-${lang}`).click();
      await expect(
        page.getByTestId('polar-graphing-code-block')
      ).toContainText('Kenan AY');
    }

    await expect(
      page.getByTestId('polar-graphing-code-output')
    ).toContainText('dy/dx=0.191644');
  });

  test('renders English parity route (/en/topics/graphing-polar-coordinate-equations) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/graphing-polar-coordinate-equations');

    await expect(
      page.getByRole('heading', {
        name: 'Graphing Polar Coordinate Equations',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-polar-r')).toHaveText('1.080605');
    await expect(page.getByTestId('metric-polar-dy-dx')).toHaveText('0.191644');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

