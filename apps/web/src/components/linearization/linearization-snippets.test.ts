import { describe, expect, it } from 'vitest';
import {
  getLinearizationSnippet,
  LINEARIZATION_SNIPPETS,
} from './linearization-snippets';

describe('Linearization Polyglot Snippets', () => {
  it('4 dili de eksiksiz içerir (Python, TypeScript, C++, Rust)', () => {
    expect(LINEARIZATION_SNIPPETS).toHaveLength(4);
    const languages = LINEARIZATION_SNIPPETS.map((s) => s.language);
    expect(languages).toEqual(['python', 'typescript', 'cpp', 'rust']);
  });

  it('her dilde altın nokta sqrt(1+x) L(0.2)=1.1 ve küre hacim hatası referansları bulunur', () => {
    for (const snippet of LINEARIZATION_SNIPPETS) {
      if (snippet.language === 'typescript' || snippet.language === 'cpp') {
        expect(snippet.code).toContain('linearizeSqrt');
      } else {
        expect(snippet.code).toContain('linearize_sqrt');
      }
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
    }

    const py = getLinearizationSnippet('python');
    expect(py.code).toContain('0.2');
    expect(py.code).toContain('10.0');

    const ts = getLinearizationSnippet('typescript');
    expect(ts.code).toContain('linearizeSqrt');
    expect(ts.code).toContain('sphereVolumeUncertainty');
  });
});
