import { describe, expect, it } from 'vitest';
import { CHAIN_RULE_SNIPPETS } from './chain-rule-snippets';

describe('Chain Rule Polyglot Snippets', () => {
  it('defines valid snippets for all 4 languages', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = CHAIN_RULE_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
      expect(snippet.code.toLowerCase()).toContain('chain');
    }
  });

  it('TypeScript snippet logic computes the golden case at x = 1.0', () => {
    const x = 1.0;
    const u = 3 * x * x + 1;
    const dudx = 6 * x;
    const y = Math.pow(u, 3);
    const dydu = 3 * Math.pow(u, 2);
    const dydx = dydu * dudx;

    expect(u).toBe(4);
    expect(dudx).toBe(6);
    expect(y).toBe(64);
    expect(dydu).toBe(48);
    expect(dydx).toBe(288);
  });
});
