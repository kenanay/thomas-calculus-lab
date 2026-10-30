import {describe, expect, it} from 'vitest';
import {RATES_SNIPPETS} from './rates-snippets';

describe('Rates of Change Polyglot Snippets', () => {
  it('contains implementations in all 5 required languages', () => {
    const languages = RATES_SNIPPETS.map((s) => s.language);
    expect(languages).toEqual(['typescript', 'python', 'rust', 'cpp', 'c']);
  });

  it('all snippets mention Galileo free fall and central difference', () => {
    for (const snippet of RATES_SNIPPETS) {
      expect(snippet.code).toMatch(/free[_\s]?fall/i);
      expect(snippet.code.toLowerCase()).toContain('central');
      expect(snippet.code.toLowerCase()).toContain('forward');
      expect(snippet.code).toContain('19.6');
    }
  });
});
