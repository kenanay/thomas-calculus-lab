import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 11.7 Conics in Polar Coordinates Lab (PRM-007)', () => {
  test('renders Turkish route (/tr/konular/kutupsal-koordinatlarda-konikler) with golden Kepler Ellipse values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-konikler');

    await expect(
      page.getByRole('heading', {
        name: 'Kutupsal Koordinatlarda Konikler (Conics in Polar Coordinates)',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-polar-conic-r')).toHaveText(
      '2.361924'
    );
    await expect(page.getByTestId('metric-polar-conic-xy')).toHaveText(
      '(1.276153, 1.987490)'
    );
    await expect(page.getByTestId('metric-polar-conic-ratio')).toHaveText(
      '0.500000'
    );
    await expect(page.getByTestId('metric-polar-conic-perihelion')).toHaveText(
      '2.000000'
    );
    await expect(page.getByTestId('polar-conics-svg')).toBeVisible();
    await expect(page.getByTestId('polar-conics-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Polar Conic models', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-konikler');

    await page.getByTestId('polar-conic-model-halley-orbit').click();
    await expect(page.getByTestId('metric-polar-conic-r')).toHaveText(
      '1.117130'
    );
    await expect(page.getByTestId('metric-polar-conic-xy')).toHaveText(
      '(0.603588, 0.940032)'
    );
    await expect(page.getByTestId('metric-polar-conic-ratio')).toHaveText(
      '0.800000'
    );
    await expect(page.getByTestId('metric-polar-conic-perihelion')).toHaveText(
      '0.888889'
    );

    await page.getByTestId('polar-conic-model-polar-parabola').click();
    await expect(page.getByTestId('metric-polar-conic-r')).toHaveText(
      '1.298446'
    );
    await expect(page.getByTestId('metric-polar-conic-xy')).toHaveText(
      '(0.701554, 1.092605)'
    );
    await expect(page.getByTestId('metric-polar-conic-ratio')).toHaveText(
      '1.000000'
    );
    await expect(page.getByTestId('metric-polar-conic-perihelion')).toHaveText(
      '1.000000'
    );

    await page.getByTestId('polar-conic-model-polar-hyperbola').click();
    await expect(page.getByTestId('metric-polar-conic-r')).toHaveText(
      '1.657043'
    );
    await expect(page.getByTestId('metric-polar-conic-xy')).toHaveText(
      '(0.895304, 1.394354)'
    );
    await expect(page.getByTestId('metric-polar-conic-ratio')).toHaveText(
      '1.500000'
    );
    await expect(page.getByTestId('metric-polar-conic-perihelion')).toHaveText(
      '1.200000'
    );
  });

  test('updates polar angle theta via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-konikler');

    const thetaSlider = page.getByTestId('polar-conics-theta-slider');
    await thetaSlider.fill('2');
    await expect(page.getByTestId('polar-conics-theta-value')).toContainText(
      'θ = 2.00 rad'
    );

    await page.getByTestId('polar-conics-reset-btn').click();
    await expect(page.getByTestId('polar-conics-theta-value')).toContainText(
      'θ = 1.00 rad'
    );
    await expect(page.getByTestId('metric-polar-conic-r')).toHaveText(
      '2.361924'
    );
  });

  test('renders AI Astrodynamics & PINN Keplerian Orbit bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-konikler');

    const bridge = page.getByTestId('polar-conics-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      'θ = 1.00 → r(θ) = 2.3619'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-konikler');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('polar-conics-trap1')).toBeVisible();
    await expect(page.getByTestId('polar-conics-trap2')).toBeVisible();
    await expect(page.getByTestId('polar-conics-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText(
      'e = 0.5'
    );
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-konikler');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`polar-conics-code-tab-${lang}`).click();
      await expect(page.getByTestId('polar-conics-code-block')).toContainText(
        'Kenan AY'
      );
    }

    await expect(page.getByTestId('polar-conics-code-output')).toContainText(
      'r=2.361924, xy=(1.276153, 1.987490), r/PD=0.500000'
    );
  });

  test('renders English parity route (/en/topics/conics-in-polar-coordinates) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/conics-in-polar-coordinates');

    await expect(
      page.getByRole('heading', {
        name: 'Conics in Polar Coordinates',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-polar-conic-r')).toHaveText(
      '2.361924'
    );
    await expect(page.getByTestId('metric-polar-conic-ratio')).toHaveText(
      '0.500000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
