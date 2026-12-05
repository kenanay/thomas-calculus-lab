import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Thomas 11.6 Conic Sections Lab (PRM-006)', () => {
  test('renders Turkish route (/tr/konular/konik-kesitler) with golden Standard Ellipse values and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/tr/konular/konik-kesitler');

    await expect(
      page.getByRole('heading', {
        name: 'Konik Kesitler (Conic Sections: Parabolas, Ellipses, Hyperbolas)',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-conic-e')).toHaveText('0.600000');
    await expect(page.getByTestId('metric-conic-xy')).toHaveText(
      '(4.126678, 2.258570)'
    );
    await expect(page.getByTestId('metric-conic-pf')).toHaveText('2.523993');
    await expect(page.getByTestId('metric-conic-invariant')).toHaveText(
      '10.000000'
    );
    await expect(page.getByTestId('conic-sections-svg')).toBeVisible();
    await expect(page.getByTestId('conic-sections-table')).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('switches across all 4 canonical Conic Section models', async ({
    page
  }) => {
    await page.goto('/tr/konular/konik-kesitler');

    await page.getByTestId('conic-model-hyperbola-standard').click();
    await expect(page.getByTestId('metric-conic-e')).toHaveText('1.500000');
    await expect(page.getByTestId('metric-conic-xy')).toHaveText(
      '(2.370930, 1.423601)'
    );
    await expect(page.getByTestId('metric-conic-invariant')).toHaveText(
      '4.000000'
    );

    await page.getByTestId('conic-model-parabola-right').click();
    await expect(page.getByTestId('metric-conic-e')).toHaveText('1.000000');
    await expect(page.getByTestId('metric-conic-xy')).toHaveText(
      '(0.720000, 2.400000)'
    );
    await expect(page.getByTestId('metric-conic-pf')).toHaveText('2.720000');

    await page.getByTestId('conic-model-shifted-ellipse').click();
    await expect(page.getByTestId('metric-conic-e')).toHaveText('0.250000');
    await expect(page.getByTestId('metric-conic-invariant')).toHaveText(
      '8.000000'
    );
  });

  test('updates parameter u via slider and resets to canonical defaults', async ({
    page
  }) => {
    await page.goto('/tr/konular/konik-kesitler');

    const uSlider = page.getByTestId('conic-sections-u-slider');
    await uSlider.fill('1');
    await expect(page.getByTestId('conic-sections-u-value')).toContainText(
      'u = 1.00'
    );

    await page.getByTestId('conic-sections-reset-btn').click();
    await expect(page.getByTestId('conic-sections-u-value')).toContainText(
      'u = 0.60'
    );
    await expect(page.getByTestId('metric-conic-invariant')).toHaveText(
      '10.000000'
    );
  });

  test('renders AI Computer Vision Conics & Mahalanobis Ellipses bridge card', async ({
    page
  }) => {
    await page.goto('/tr/konular/konik-kesitler');

    const bridge = page.getByTestId('conic-sections-ai-bridge');
    await expect(bridge).toBeVisible();
    await expect(page.getByTestId('ai-bridge-live-summary')).toContainText(
      'u = 0.60 → e = 0.6000'
    );
  });

  test('renders 15-layer lesson content, student traps, and validates quiz answer', async ({
    page
  }) => {
    await page.goto('/tr/konular/konik-kesitler');

    await expect(page.getByTestId('lesson-layer-story')).toBeVisible();
    await expect(page.getByTestId('lesson-layer-nextTopic')).toBeVisible();
    await expect(page.getByTestId('conic-sections-trap1')).toBeVisible();
    await expect(page.getByTestId('conic-sections-trap2')).toBeVisible();
    await expect(page.getByTestId('conic-sections-trap3')).toBeVisible();

    await page.getByTestId('quiz-q1-opt-b').click();
    await expect(page.getByTestId('quiz-q1-feedback')).toContainText(
      '3/5 = 0.60'
    );
  });

  test('switches across all 4 polyglot code tabs (Python, TypeScript, C++, Rust)', async ({
    page
  }) => {
    await page.goto('/tr/konular/konik-kesitler');

    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      await page.getByTestId(`conic-sections-code-tab-${lang}`).click();
      await expect(
        page.getByTestId('conic-sections-code-block')
      ).toContainText('Kenan AY');
    }

    await expect(
      page.getByTestId('conic-sections-code-output')
    ).toContainText('PF1+PF2=10.000000, PF2/PD2=0.600000');
  });

  test('renders English parity route (/en/topics/conic-sections) and passes axe accessibility', async ({
    page
  }) => {
    await page.goto('/en/topics/conic-sections');

    await expect(
      page.getByRole('heading', {
        name: 'Conic Sections: Parabolas, Ellipses, and Hyperbolas',
        level: 1
      })
    ).toBeVisible();

    await expect(page.getByTestId('metric-conic-e')).toHaveText('0.600000');
    await expect(page.getByTestId('metric-conic-invariant')).toHaveText(
      '10.000000'
    );

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

