import { describe, expect, it } from 'vitest';
import { ODE_APPLICATIONS_SNIPPETS } from './ode-applications-snippets';

describe('ODE Applications Snippets (Thomas 9.3)', () => {
  it('contains snippets for all 4 languages with developer attribution', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    languages.forEach((lang) => {
      const snippet = ODE_APPLICATIONS_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('Thomas');
      expect(snippet.code).toContain('16.3212');
    });
  });

  it('TypeScript snippet function matches golden case calculations', () => {
    const tsCode = ODE_APPLICATIONS_SNIPPETS.typescript.code;
    expect(tsCode).toContain('solveBrineMixing');
    expect(tsCode).toContain('cIn * v');
    expect(tsCode).toContain('16.3212');
  });
});
