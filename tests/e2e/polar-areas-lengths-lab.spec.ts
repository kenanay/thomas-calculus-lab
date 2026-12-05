import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 11.5 Areas and Lengths in Polar Coordinates Lab (PRM-005)', () => {
  test('renders Turkish route (/tr/konular/kutupsal-koordinatlarda-alan-ve-uzunluklar) with golden Cardioid values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-alan-ve-uzunluklar');

    await expect(
      page.getByRole('heading', {
        name: 'Kutupsal Koordinatlarda Alan ve Uzunluklar',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-area-density')).toHaveText('0.431765');
    await expect(page.getByTestId('metric-arc-speed')).toHaveText('1.363278');
    await expect(page.getByTestId('metric-cumulative-area')).toHaveText(
      '0.145145'
    );
    await expect(page.getByTestId('metric-cumulative-length')).toHaveText(
      '1.073245'
    );
    await expect(page.getByTestId('polar-areas-lengths-svg')).toBeVisible();
    await expect(page.getByTestId('polar-areas-lengths-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Polar Area & Length models', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-alan-ve-uzunluklar');

    await page.getByTestId('polar-area-model-logarithmic-spiral').click();
    await expect(page.getByTestId('metric-area-density')).toHaveText('0.911059');
    await expect(page.getByTestId('metric-arc-speed')).toHaveText('1.376591');
    await expect(page.getByTestId('metric-cumulative-area')).toHaveText(
      '1.027649'
    );
    await expect(page.getByTestId('metric-cumulative-length')).toHaveText(
      '1.783937'
    );

    await page.getByTestId('polar-area-model-three-leaved-rose').click();
    await expect(page.getByTestId('metric-area-density')).toHaveText('0.088870');
    await expect(page.getByTestId('metric-cumulative-area')).toHaveText(
      '1.568686'
    );

    await page.getByTestId('polar-area-model-archimedean-spiral').click();
    await expect(page.getByTestId('metric-area-density')).toHaveText('0.281250');
    await expect(page.getByTestId('metric-cumulative-area')).toHaveText(
      '0.140625'
    );
    await expect(page.getByTestId('metric-cumulative-length')).toHaveText(
      '0.974732'
    );
  });

  test('updates sweep angle theta via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-alan-ve-uzunluklar');

    const thetaSlider = page.getByTestId('polar-areas-lengths-theta-slider');
    await thetaSlider.fill('3');
    await expect(
      page.getByTestId('polar-areas-lengths-theta-value')
    ).toContainText('θ = 3.00 rad');

    await page.getByTestId('polar-areas-lengths-reset-btn').click();
    await expect(
      page.getByTestId('polar-areas-lengths-theta-value')
    ).toContainText('θ = 1.50 rad');
    await expect(page.getByTestId('metric-cumulative-area')).toHaveText(
      '0.145145'
    );
  });

  test('renders AI LiDAR Free-Space Footprint & Contour Integration bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-alan-ve-uzunluklar');

    const bridge = page.getByTestId('polar-areas-lengths-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      'θ = 1.50 → A(θ) = 0.1451'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-alan-ve-uzunluklar');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('polar-areas-lengths-trap1')).toBeVisible();
    await expect(page.getByTestId('polar-areas-lengths-trap2')).toBeVisible();
    await expect(page.getByTestId('polar-areas-lengths-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText(
      '(1/2)(r₂² - r₁²)'
    );
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/kutupsal-koordinatlarda-alan-ve-uzunluklar');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`polar-areas-lengths-code-tab-${lang}`).click();
      await expect(
        page.getByTestId('polar-areas-lengths-code-block')
      ).toContainText('Kenan AY');
    }

    await expect(
      page.getByTestId('polar-areas-lengths-code-output')
    ).toContainText('Area=0.145145, Length=1.073245');
  });

  test('renders English parity route (/en/topics/areas-and-lengths-in-polar-coordinates) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/areas-and-lengths-in-polar-coordinates');

    await expect(
      page.getByRole('heading', {
        name: 'Areas and Lengths in Polar Coordinates',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-cumulative-area')).toHaveText(
      '0.145145'
    );
    await expect(page.getByTestId('metric-cumulative-length')).toHaveText(
      '1.073245'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

