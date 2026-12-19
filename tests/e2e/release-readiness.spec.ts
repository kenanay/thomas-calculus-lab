import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('REL-001 · Pre-Release Quality Gate (L10N, PRIV, A11Y)', () => {
  test.describe('L10N-001: Root / opens in Turkish even with en-US browser locale', () => {
    test.use({ locale: 'en-US' });

    test('serves Turkish default at / with no auto-redirect to EN and zero storage', async ({
      page
    }) => {
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
      await expect(page.locator('body')).toContainText('Kenan AY');
      await expect(page.locator('body')).toContainText('117 tam işlevli laboratuvar');

      const storageState = await page.evaluate(() => ({
        localLen: window.localStorage.length,
        sessionLen: window.sessionStorage.length,
        cookies: document.cookie
      }));
      expect(storageState.localLen).toBe(0);
      expect(storageState.sessionLen).toBe(0);
      expect(storageState.cookies).toBe('');

      const axe = await new AxeBuilder({ page }).analyze();
      expect(axe.violations).toEqual([]);
    });
  });

  test('L10N-002 & L10N-008: /tr lists all 117 labs including §16.8 finale and passes axe-core', async ({
    page
  }) => {
    await page.goto('/tr');
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
    await expect(page.locator('.topic-card')).toHaveCount(117);
    await expect(page.locator('body')).toContainText(
      'Diverjans Teoremi ve Birleşik Teori'
    );

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('L10N-002 & L10N-008: /en lists all 117 labs with full EN parity and passes axe-core', async ({
    page
  }) => {
    await page.goto('/en');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('.topic-card')).toHaveCount(117);
    await expect(page.locator('body')).toContainText(
      '117 fully functioning laboratories'
    );
    await expect(page.locator('body')).toContainText(
      'The Divergence Theorem and a Unified Theory'
    );

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('Fullscreen toggle button and F keyboard shortcut work cleanly without hijacking inputs', async ({
    page
  }) => {
    await page.goto('/tr/konular/diverjans-teoremi-ve-birlesik-teori');
    const toggleBtn = page.getByTestId('fullscreen-toggle');
    await expect(toggleBtn).toBeVisible();
    await expect(toggleBtn).toContainText('Tam Ekran (F)');
    await expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');

    // Keyboard shortcut F toggles fullscreen on
    await page.keyboard.press('f');
    await expect(toggleBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-fullscreen', 'true');

    // Pressing F again exits fullscreen
    await page.keyboard.press('f');
    await expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');

    // Typing f inside a text input must NOT toggle fullscreen
    const scaleInput = page.locator('#divthm-scale-input');
    await scaleInput.focus();
    await page.keyboard.press('f');
    await expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('WGL-001: Optional lazy-loaded 3D WebGL (.glb) scene opens cleanly and passes axe-core', async ({
    page
  }) => {
    await page.goto('/tr/konular/stokes-teoremi');
    const toggle = page.getByTestId('toggle-3d-glb-scene');
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    // Either WebGL canvas or graceful 2D fallback status must appear
    const viewer = page.locator('[data-testid="webgl-glb-canvas"], [role="status"]');
    await expect(viewer.first()).toBeVisible();

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('Light/Dark theme toggle keeps simulation SVG colors intact, uses zero storage, and passes contrast in light & dark modes', async ({
    page
  }) => {
    // 1. Check §1.1 (.function-lab-layout) in Light Mode for zero faint/invisible text violations
    await page.goto('/tr/konular/fonksiyonlar');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const titleColorLight = await page
      .locator('.topic-title')
      .evaluate((el) => getComputedStyle(el).color);
    expect(titleColorLight).toBe('rgb(19, 37, 31)');

    const axeLightFn = await new AxeBuilder({ page }).analyze();
    expect(axeLightFn.violations).toEqual([]);

    // 2. Check §14.8 (Tailwind lab with SVG simulation) in Light vs Dark mode
    await page.goto('/tr/konular/lagrange-carpanlari');
    const themeBtn = page.getByTestId('theme-toggle');
    await expect(themeBtn).toBeVisible();
    await expect(themeBtn).toHaveAttribute('aria-pressed', 'false');

    const simSvg = page.locator('main svg').first();
    const svgBgBefore = await simSvg.evaluate((el) => getComputedStyle(el).backgroundColor);

    await themeBtn.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(themeBtn).toHaveAttribute('aria-pressed', 'true');

    const bodyBgDark = await page
      .locator('body')
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bodyBgDark).toBe('rgb(11, 17, 32)');

    // Simulation SVG background must remain unchanged in dark mode
    const svgBgAfter = await simSvg.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(svgBgAfter).toBe(svgBgBefore);

    // Zero browser storage used for theme state
    const storageState = await page.evaluate(() => ({
      localLen: window.localStorage.length,
      sessionLen: window.sessionStorage.length,
      cookies: document.cookie
    }));
    expect(storageState.localLen).toBe(0);
    expect(storageState.sessionLen).toBe(0);
    expect(storageState.cookies).toBe('');

    const axeDark = await new AxeBuilder({ page }).analyze();
    expect(axeDark.violations).toEqual([]);
  });
});
