import { describe, expect, it } from 'vitest';
import {
  getRelatedRatesSnippet,
  RELATED_RATES_SNIPPETS,
} from './related-rates-snippets';

describe('Related Rates Polyglot Snippets', () => {
  it('4 dili de eksiksiz içerir (Python, TypeScript, C++, Rust)', () => {
    expect(RELATED_RATES_SNIPPETS).toHaveLength(4);
    const languages = RELATED_RATES_SNIPPETS.map((s) => s.language);
    expect(languages).toEqual(['python', 'typescript', 'cpp', 'rust']);
  });

  it('her dilde altın nokta merdiven (dy/dt = -0.75) ve konik depo (dh/dt = 2/pi) referansları bulunur', () => {
    for (const snippet of RELATED_RATES_SNIPPETS) {
      if (snippet.language === 'typescript') {
        expect(snippet.code).toContain('evaluateSlidingLadder');
        expect(snippet.code).toContain('evaluateConicalTank');
      } else {
        expect(snippet.code).toContain('evaluate_sliding_ladder');
        expect(snippet.code).toContain('evaluate_conical_tank');
      }
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
    }

    const py = getRelatedRatesSnippet('python');
    expect(py.code).toContain('10.0');
    expect(py.code).toContain('6.0');

    const ts = getRelatedRatesSnippet('typescript');
    expect(ts.code).toContain('evaluateSlidingLadder');
    expect(ts.code).toContain('evaluateConicalTank');
  });
});
