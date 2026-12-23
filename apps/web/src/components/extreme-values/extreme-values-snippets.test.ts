import { describe, expect, it } from 'vitest';
import {
  EXTREME_VALUES_SNIPPETS,
  getExtremeValuesSnippet
} from './extreme-values-snippets';

describe('Extreme Values Polyglot Snippets', () => {
  it('4 dili de eksiksiz içerir (Python, TypeScript, C++, Rust)', () => {
    expect(EXTREME_VALUES_SNIPPETS).toHaveLength(4);
    const languages = EXTREME_VALUES_SNIPPETS.map((s) => s.language);
    expect(languages).toEqual(['python', 'typescript', 'cpp', 'rust']);
  });

  it('her dilde altın nokta kübik polinom ve Kalkülüs 3-adım ekstremum mantığı bulunur', () => {
    for (const snippet of EXTREME_VALUES_SNIPPETS) {
      if (snippet.language === 'typescript' || snippet.language === 'cpp') {
        expect(snippet.code).toContain('findCubicExtrema');
      } else {
        expect(snippet.code).toContain('find_cubic_extrema');
      }
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
    }

    const py = getExtremeValuesSnippet('python');
    expect(py.code).toContain('-0.5');
    expect(py.code).toContain('4.0');
    expect(py.code).toContain('criticals');

    const ts = getExtremeValuesSnippet('typescript');
    expect(ts.code).toContain('findCubicExtrema');
    expect(ts.code).toContain('findCuspExtrema');

    const cpp = getExtremeValuesSnippet('cpp');
    expect(cpp.code).toContain('findCubicExtrema');

    const rust = getExtremeValuesSnippet('rust');
    expect(rust.code).toContain('find_cubic_extrema');
  });
});
