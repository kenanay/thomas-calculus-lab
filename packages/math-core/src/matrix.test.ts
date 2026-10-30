import {describe, expect, it} from 'vitest';

import {multiplyMatrices, transformPoint2D} from './index';

describe('multiplyMatrices', () => {
  it('ana plan golden matris çarpımını ve adım izini üretir', () => {
    const calculation = multiplyMatrices(
      [[1, 2], [3, 4]],
      [[2, 0], [1, 2]]
    );

    expect(calculation.ok).toBe(true);
    if (!calculation.ok) return;

    expect(calculation.value.result).toEqual([[4, 4], [10, 8]]);
    expect(calculation.value.steps).toHaveLength(4);
    expect(calculation.value.steps[0]).toEqual({
      row: 0,
      column: 0,
      terms: [
        {innerIndex: 0, left: 1, right: 2, product: 2},
        {innerIndex: 1, left: 2, right: 1, product: 2}
      ],
      sum: 4
    });
  });

  it('2×3 ile 2×2 çarpımını açık boyut hatasıyla reddeder', () => {
    const calculation = multiplyMatrices(
      [[1, 2, 3], [4, 5, 6]],
      [[1, 0], [0, 1]]
    );

    expect(calculation).toEqual({
      ok: false,
      issues: [{
        code: 'DIMENSION',
        messageKey: 'matrix.productDimensionMismatch',
        details: {leftRows: 2, leftColumns: 3, rightRows: 2, rightColumns: 2}
      }]
    });
  });

  it('düzensiz ve sonlu olmayan matrisleri hesaplamaz', () => {
    expect(multiplyMatrices([[1, 2], [3]], [[1], [2]])).toMatchObject({
      ok: false,
      issues: [{code: 'DIMENSION'}]
    });
    expect(multiplyMatrices([[1, Number.POSITIVE_INFINITY]], [[1], [2]])).toMatchObject({
      ok: false,
      issues: [{code: 'NON_FINITE'}]
    });
  });
});

describe('transformPoint2D', () => {
  it('2B shear dönüşümünü doğru uygular', () => {
    expect(transformPoint2D([[1, 1], [0, 1]], {x: 1, y: 2})).toEqual({
      ok: true,
      value: {x: 3, y: 2},
      issues: []
    });
  });

  it('2×2 olmayan dönüşüm matrisini reddeder', () => {
    expect(transformPoint2D([[1, 0, 0], [0, 1, 0]], {x: 1, y: 2})).toMatchObject({
      ok: false,
      issues: [{code: 'DIMENSION', messageKey: 'matrix.transform2DRequires2x2'}]
    });
  });
});
