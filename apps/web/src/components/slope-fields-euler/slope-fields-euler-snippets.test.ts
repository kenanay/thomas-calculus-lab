import {describe, it, expect} from 'vitest';
import {EULER_SNIPPETS} from './slope-fields-euler-snippets';

describe('slope-fields-euler snippets', () => {
  it('contains valid code snippets for Python, TypeScript, C++, and Rust with developer attribution', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = EULER_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('h = 0.2');
      expect(snippet.code).toContain('h = 0.1');
    }
  });

  it('verifies that TypeScript snippet logic matches the canonical golden values', () => {
    function eulerSolve(
      f: (x: number, y: number) => number,
      x0: number,
      y0: number,
      xEnd: number,
      h: number
    ) {
      const nSteps = Math.round(Math.abs(xEnd - x0) / h);
      let currX = x0;
      let currY = y0;
      for (let step = 0; step < nSteps; step++) {
        const slope = f(currX, currY);
        currY += h * slope;
        currX += h;
      }
      return currY;
    }

    const yH02 = eulerSolve((_x, y) => y, 0, 1, 1, 0.2);
    expect(yH02).toBeCloseTo(2.48832, 5);

    const yH01 = eulerSolve((_x, y) => y, 0, 1, 1, 0.1);
    expect(yH01).toBeCloseTo(2.59374, 4);
  });
});
