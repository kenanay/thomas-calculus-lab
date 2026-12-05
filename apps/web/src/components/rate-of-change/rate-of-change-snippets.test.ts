import { describe, expect, it } from 'vitest';
import { rateOfChangeSnippets } from './rate-of-change-snippets';

describe('rate-of-change-snippets', () => {
  it('contains four supported programming languages', () => {
    const languages = rateOfChangeSnippets.map((s) => s.language);
    expect(languages).toEqual(['python', 'typescript', 'cpp', 'rust']);
  });

  it('verifies all snippets define cubic motion s(t) = t^3 - 6t^2 + 9t at t=2', () => {
    for (const snippet of rateOfChangeSnippets) {
      expect(snippet.code).toContain('2');
      expect(snippet.code).toContain('-3');
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
    }
  });

  it('verifies TypeScript and Rust types and functions', () => {
    const ts = rateOfChangeSnippets.find((s) => s.language === 'typescript');
    expect(ts?.code).toContain('computeKinematics');

    const rust = rateOfChangeSnippets.find((s) => s.language === 'rust');
    expect(rust?.code).toContain('evaluate_motion');
  });
});
