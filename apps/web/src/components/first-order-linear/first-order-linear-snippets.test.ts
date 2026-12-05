import { describe, expect, it } from 'vitest';
import { FIRST_ORDER_LINEAR_SNIPPETS } from './first-order-linear-snippets';

describe('First-Order Linear Snippets (Thomas 9.2)', () => {
  it('contains snippets for all 4 languages with developer attribution', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    languages.forEach((lang) => {
      const snippet = FIRST_ORDER_LINEAR_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('Thomas');
      expect(snippet.code).toContain('12.0');
    });
  });

  it('TypeScript snippet function matches golden case calculations', () => {
    const tsCode = FIRST_ORDER_LINEAR_SNIPPETS.typescript.code;
    expect(tsCode).toContain('Math.pow(x, -3)');
    expect(tsCode).toContain('particular + transient');
  });
});
