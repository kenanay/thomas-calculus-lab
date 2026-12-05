import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 12.1 Three-Dimensional Coordinate Systems Lab (VEC-001)', () => {
  test('renders Turkish route (/tr/konular/uc-boyutlu-koordinat-sistemleri) with golden Space Distance Box values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-koordinat-sistemleri');

    await expect(
      page.getByRole('heading', {
        name: 'Üç Boyutlu Koordinat Sistemleri (Three-Dimensional Coordinate Systems)',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-space-dist3d')).toHaveText(
      '5.385165'
    );
    await expect(page.getByTestId('metric-space-planar-xy')).toHaveText(
      '4.472136'
    );
    await expect(page.getByTestId('metric-space-zaxis')).toHaveText('3.605551');
    await expect(page.getByTestId('metric-space-slice-radius')).toHaveText(
      '4.472136'
    );
    await expect(page.getByTestId('space-coordinates-svg')).toBeVisible();
    await expect(page.getByTestId('space-coordinates-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical 3D Space and Sphere models', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-koordinat-sistemleri');

    await page.getByTestId('space-coord-model-standard-sphere').click();
    await expect(page.getByTestId('metric-space-dist3d')).toHaveText(
      '2.449490'
    );
    await expect(page.getByTestId('metric-space-planar-xy')).toHaveText(
      '2.236068'
    );
    await expect(page.getByTestId('metric-space-zaxis')).toHaveText('3.162278');
    await expect(page.getByTestId('metric-space-slice-radius')).toHaveText(
      '3.872983'
    );

    await page
      .getByTestId('space-coord-model-completed-square-sphere')
      .click();
    await expect(page.getByTestId('metric-space-dist3d')).toHaveText(
      '1.802776'
    );
    await expect(page.getByTestId('metric-space-slice-radius')).toHaveText(
      '2.291288'
    );

    await page.getByTestId('space-coord-model-spherical-shell').click();
    await expect(page.getByTestId('metric-space-dist3d')).toHaveText(
      '2.449490'
    );
    await expect(page.getByTestId('metric-space-planar-xy')).toHaveText(
      '1.414214'
    );
    await expect(page.getByTestId('metric-space-slice-radius')).toHaveText(
      '2.236068'
    );
  });

  test('updates elevation z via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-koordinat-sistemleri');

    const zSlider = page.getByTestId('space-coordinates-z-slider');
    await zSlider.fill('5');
    await expect(page.getByTestId('space-coordinates-z-value')).toContainText(
      'z = 5.00'
    );
    await expect(page.getByTestId('metric-space-dist3d')).toHaveText(
      '4.472136'
    );

    await page.getByTestId('space-coordinates-reset-btn').click();
    await expect(page.getByTestId('space-coordinates-z-value')).toContainText(
      'z = 2.00'
    );
    await expect(page.getByTestId('metric-space-dist3d')).toHaveText(
      '5.385165'
    );
  });

  test('renders AI 3D Point Clouds & Ball Query bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-koordinat-sistemleri');

    const bridge = page.getByTestId('space-coordinates-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      'z = 2.00 → |P₁P₂| = 5.3852'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-koordinat-sistemleri');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('space-coordinates-trap1')).toBeVisible();
    await expect(page.getByTestId('space-coordinates-trap2')).toBeVisible();
    await expect(page.getByTestId('space-coordinates-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText(
      '5.385165'
    );
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/uc-boyutlu-koordinat-sistemleri');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`space-coordinates-code-tab-${lang}`).click();
      await expect(
        page.getByTestId('space-coordinates-code-block')
      ).toContainText('Kenan AY');
    }

    await expect(
      page.getByTestId('space-coordinates-code-output')
    ).toContainText('|P1P2|=5.385165, d_xy=4.472136, d_zAxis=3.605551');
  });

  test('renders English parity route (/en/topics/three-dimensional-coordinate-systems) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/three-dimensional-coordinate-systems');

    await expect(
      page.getByRole('heading', {
        name: 'Three-Dimensional Coordinate Systems',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-space-dist3d')).toHaveText(
      '5.385165'
    );
    await expect(page.getByTestId('metric-space-planar-xy')).toHaveText(
      '4.472136'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
