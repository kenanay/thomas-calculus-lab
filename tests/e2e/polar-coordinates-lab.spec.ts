import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 11.3 Polar Coordinates Lab (PRM-003)', () => {
  test('renders Turkish route (/tr/konular/kutupsal-koordinatlar) with golden conversion values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlar');

    await expect(
      page.getByRole('heading', {
        name: 'Kutupsal Koordinatlar',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-cartesian-xy')).toHaveText(
      '(1.080605, 1.682942)'
    );
    await expect(page.getByTestId('metric-polar-r-theta')).toHaveText(
      '(2.00, 1.00 rad)'
    );
    await expect(page.getByTestId('metric-negative-r-alias')).toHaveText(
      '(-2.00, 4.141593)'
    );
    await expect(page.getByTestId('metric-curve-r')).toHaveText('2.161209');
    await expect(page.getByTestId('polar-coordinates-svg')).toBeVisible();
    await expect(page.getByTestId('polar-coordinates-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Polar Coordinate models', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlar');

    await page.getByTestId('polar-coord-model-polar-circle-sin').click();
    await expect(page.getByTestId('metric-curve-r')).toHaveText('3.365884');

    await page.getByTestId('polar-coord-model-cartesian-line-polar').click();
    await expect(page.getByTestId('metric-curve-r')).toHaveText('1.447415');

    await page.getByTestId('polar-coord-model-cardioid-radial').click();
    await expect(page.getByTestId('metric-curve-r')).toHaveText('0.919395');
  });

  test('updates editable Polar/Cartesian coordinate boxes and sliders and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlar');

    const rInput = page.getByTestId('polar-input-r');
    await rInput.fill('3');
    await expect(page.getByTestId('metric-polar-r-theta')).toHaveText(
      '(3.00, 1.00 rad)'
    );

    const xInput = page.getByTestId('cartesian-input-x');
    await xInput.fill('0');
    await page.getByTestId('cartesian-input-y').fill('2');
    await expect(page.getByTestId('metric-polar-r-theta')).toHaveText(
      '(2.00, 1.57 rad)'
    );

    await page.getByTestId('polar-coordinates-reset-btn').click();
    await expect(page.getByTestId('metric-cartesian-xy')).toHaveText(
      '(1.080605, 1.682942)'
    );
  });

  test('renders AI Sensor Angle/Distance Features bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlar');

    const bridge = page.getByTestId('polar-coordinates-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      '(r, θ) = (2.00, 1.00 rad) ↔ (x, y) = (1.0806, 1.6829)'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlar');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('polar-coordinates-trap1')).toBeVisible();
    await expect(page.getByTestId('polar-coordinates-trap2')).toBeVisible();
    await expect(page.getByTestId('polar-coordinates-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-c').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText('(-2, 4π/3)');
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlar');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`polar-coordinates-code-tab-${lang}`).click();
      await expect(
        page.getByTestId('polar-coordinates-code-block')
      ).toContainText('Kenan AY');
    }

    await expect(
      page.getByTestId('polar-coordinates-code-output')
    ).toContainText('x=1.080605');
  });

  test('renders English parity route (/en/topics/polar-coordinates) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/polar-coordinates');

    await expect(
      page.getByRole('heading', {
        name: 'Polar Coordinates',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-cartesian-xy')).toHaveText(
      '(1.080605, 1.682942)'
    );
    await expect(page.getByTestId('metric-curve-r')).toHaveText('2.161209');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

