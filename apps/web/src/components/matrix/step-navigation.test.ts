import {describe, expect, it} from 'vitest';

import {
  autoPlayNextIndex,
  clampStepIndex,
  findStepIndex,
  nextStepIndex,
  previousStepIndex,
  shouldAutoPlay
} from './step-navigation';

describe('step navigation', () => {
  it('adım indeksini geçerli aralığa sıkıştırır', () => {
    expect(clampStepIndex(-3, 4)).toBe(0);
    expect(clampStepIndex(2, 4)).toBe(2);
    expect(clampStepIndex(8, 4)).toBe(3);
    expect(clampStepIndex(2, 0)).toBe(0);
  });

  it('önceki ve sonraki adımlarda sınırı aşmaz', () => {
    expect(previousStepIndex(0, 4)).toBe(0);
    expect(previousStepIndex(2, 4)).toBe(1);
    expect(nextStepIndex(2, 4)).toBe(3);
    expect(nextStepIndex(3, 4)).toBe(3);
  });

  it('satır ve sütun koordinatına uyan adımı bulur', () => {
    const steps = [
      {row: 0, column: 0},
      {row: 0, column: 1},
      {row: 1, column: 0},
      {row: 1, column: 1}
    ];
    expect(findStepIndex(steps, 0, 0)).toBe(0);
    expect(findStepIndex(steps, 1, 0)).toBe(2);
    expect(findStepIndex(steps, 1, 1)).toBe(3);
    expect(findStepIndex(steps, 3, 3)).toBe(0);
  });

  it('otomatik oynatma iznini reduced-motion ve adım sayısına göre belirler', () => {
    expect(shouldAutoPlay({stepCount: 4, prefersReducedMotion: false})).toBe(true);
    expect(shouldAutoPlay({stepCount: 4, prefersReducedMotion: true})).toBe(false);
    expect(shouldAutoPlay({stepCount: 1, prefersReducedMotion: false})).toBe(false);
    expect(shouldAutoPlay({stepCount: 0, prefersReducedMotion: false})).toBe(false);
  });

  it('otomatik oynatma döngüsünde adım sayısına göre başa sarar', () => {
    expect(autoPlayNextIndex(0, 4)).toBe(1);
    expect(autoPlayNextIndex(2, 4)).toBe(3);
    expect(autoPlayNextIndex(3, 4)).toBe(0);
    expect(autoPlayNextIndex(0, 0)).toBe(0);
  });
});

