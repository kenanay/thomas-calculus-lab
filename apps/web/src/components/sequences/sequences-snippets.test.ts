import { describe, it, expect } from 'vitest';
import { SEQUENCES_SNIPPETS } from './sequences-snippets';

describe('Sequences Polyglot Snippets', () => {
  it('contains Python, TypeScript, C++, and Rust implementations', () => {
    expect(SEQUENCES_SNIPPETS.python).toBeDefined();
    expect(SEQUENCES_SNIPPETS.typescript).toBeDefined();
    expect(SEQUENCES_SNIPPETS.cpp).toBeDefined();
    expect(SEQUENCES_SNIPPETS.rust).toBeDefined();
  });

  it('contains developer attribution Kenan AY and golden Euler sequence values across all languages', () => {
    const langs: (keyof typeof SEQUENCES_SNIPPETS)[] = [
      'python',
      'typescript',
      'cpp',
      'rust',
    ];
    for (const lang of langs) {
      const code = SEQUENCES_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('2.6533');
      expect(code).toContain('2.7183');
    }
  });
});

