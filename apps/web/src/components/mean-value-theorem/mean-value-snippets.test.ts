import { describe, expect, it } from 'vitest';
import {
  getMeanValueSnippet,
  MEAN_VALUE_SNIPPETS
} from './mean-value-snippets';

describe('Mean Value Theorem Polyglot Snippets', () => {
  it('4 dili de eksiksiz içerir (Python, TypeScript, C++, Rust)', () => {
    expect(MEAN_VALUE_SNIPPETS).toHaveLength(4);
    const languages = MEAN_VALUE_SNIPPETS.map((s) => s.language);
    expect(languages).toEqual(['python', 'typescript', 'cpp', 'rust']);
  });

  it('her dilde altın nokta parabol f(x)=x^2 MVT c=1.0 hesaplaması bulunur', () => {
    for (const snippet of MEAN_VALUE_SNIPPETS) {
      if (snippet.language === 'typescript' || snippet.language === 'cpp') {
        expect(snippet.code).toContain('solveMVTParabola');
      } else {
        expect(snippet.code).toContain('solve_mvt_parabola');
      }
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
    }

    const py = getMeanValueSnippet('python');
    expect(py.code).toContain('0.0');
    expect(py.code).toContain('2.0');
    expect(py.code).toContain('m_sec');

    const ts = getMeanValueSnippet('typescript');
    expect(ts.code).toContain('solveMVTParabola');
    expect(ts.code).toContain('solveMVTSqrt');

    const cpp = getMeanValueSnippet('cpp');
    expect(cpp.code).toContain('solveMVTParabola');

    const rust = getMeanValueSnippet('rust');
    expect(rust.code).toContain('solve_mvt_parabola');
  });
});
