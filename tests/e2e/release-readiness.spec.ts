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
});
