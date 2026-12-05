import { describe, it, expect } from 'vitest';
import { PHASE_PLANES_SNIPPETS } from './phase-planes-snippets';

describe('Phase Planes Polyglot Snippets', () => {
  it('contains Python, TypeScript, C++, and Rust implementations', () => {
    expect(PHASE_PLANES_SNIPPETS.python).toBeDefined();
    expect(PHASE_PLANES_SNIPPETS.typescript).toBeDefined();
    expect(PHASE_PLANES_SNIPPETS.cpp).toBeDefined();
    expect(PHASE_PLANES_SNIPPETS.rust).toBeDefined();
  });

  it('contains developer attribution Kenan AY and golden Lotka-Volterra values across all languages', () => {
    const langs: (keyof typeof PHASE_PLANES_SNIPPETS)[] = [
      'python',
      'typescript',
      'cpp',
      'rust',
    ];
    for (const lang of langs) {
      const code = PHASE_PLANES_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('18.6349');
      expect(code).toContain('3.1089');
    }
  });
});

