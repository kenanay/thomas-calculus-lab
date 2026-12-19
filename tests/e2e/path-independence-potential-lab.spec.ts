import {expect, test} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('VCA-003 · Thomas §16.3 Path Independence, Conservative Fields & Potentials', () => {
  test('renders Turkish default route with polynomial potential f(B)-f(A)=12,000000, W1=11,995000, W2=11,994165, attribution, and zero axe-core violations', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/yoldan-bagimsizlik-ve-potansiyel-fonksiyonlar'
    );

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Yoldan Bağımsızlık, Korunumlu Alanlar ve Potansiyel Fonksiyonlar/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('pathind-w1-value')).toContainText(
      '11,995000'
    );
    await expect(page.getByTestId('pathind-w2-value')).toContainText(
      '11,994165'
    );
    await expect(page.getByTestId('pathind-diff-value')).toContainText(
      '0,000000'
    );
    await expect(page.getByTestId('pathind-pot-value')).toContainText(
      '12,000000'
    );
    await expect(page.getByText(/Kenan AY/i).first()).toBeVisible();

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('exposes path dependence on non-conservative field with Turkish decimal bend 1,50, flags invalid bend, and resets', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/yoldan-bagimsizlik-ve-potansiyel-fonksiyonlar'
    );

    await page
      .getByTestId('pathind-model-thomas-ex3-nonconservative-curl')
      .click();
    await expect(page.getByTestId('pathind-w1-value')).toContainText(
      '2,000000'
    );
    await expect(page.getByTestId('pathind-w2-value')).toContainText(
      '0,001250'
    );
    await expect(page.getByTestId('pathind-diff-value')).toContainText(
      '2,000000'
    );
    await expect(page.getByTestId('pathind-pot-value')).toContainText(
      'Potansiyel Yok'
    );

    const bendInput = page.locator('#pathind-bend-input');
    await bendInput.fill('1,50');
    await expect(page.getByTestId('pathind-diff-value')).toContainText(
      '3,000000'
    );

    await bendInput.fill('5,00');
    await expect(
      page.getByRole('alert').filter({hasText: /-1,50 ile 1,50 arasında/i})
    ).toBeVisible();

    await page.getByTestId('pathind-reset').click();
    await expect(page.getByTestId('pathind-diff-value')).toContainText(
      '2,000000'
    );
  });

  test('verifies exp-trig conservative potential (3,000000) and AI energy landscape (-4,000000)', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/yoldan-bagimsizlik-ve-potansiyel-fonksiyonlar'
    );

    await page
      .getByTestId('pathind-model-thomas-ex2-exponential-trig-potential')
      .click();
    await expect(page.getByTestId('pathind-pot-value')).toContainText(
      '3,000000'
    );
    await expect(page.getByTestId('pathind-diff-value')).toContainText(
      '0,000000'
    );

    await page
      .getByTestId('pathind-model-ai-energy-landscape-potential')
      .click();
    await expect(page.getByTestId('pathind-pot-value')).toContainText(
      '-4,000000'
    );
    await expect(page.getByTestId('pathind-w1-value')).toContainText(
      '-3,995000'
    );
    await expect(page.getByTestId('pathind-w2-value')).toContainText(
      '-3,995415'
    );
  });

  test('switches polyglot code tabs across Python, TypeScript, C++, and Rust', async ({
    page
  }) => {
    await page.goto(
      '/tr/konular/yoldan-bagimsizlik-ve-potansiyel-fonksiyonlar'
    );

    await expect(
      page.getByText(/PolyPotential20: exact=12\.000000, W1=11\.995000/)
    ).toBeVisible();
    await page.getByRole('tab', {name: 'Rust'}).click();
    await expect(page.getByText(/fn integrate_bowed_work/)).toBeVisible();
    await page.getByRole('tab', {name: 'C++'}).click();
    await expect(
      page.getByText(/double integrate_bowed_work\(F field_fn/)
    ).toBeVisible();
  });

  test('renders English equivalent route with full parity and zero axe-core violations', async ({
    page
  }) => {
    await page.goto('/en/topics/path-independence-and-potential-functions');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Path Independence, Conservative Fields, and Potential Functions/i
      })
    ).toBeVisible();

    await expect(page.getByTestId('pathind-pot-value')).toContainText(
      '12.000000'
    );
    await expect(page.getByTestId('pathind-w1-value')).toContainText(
      '11.995000'
    );

    const axeResults = await new AxeBuilder({page}).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
