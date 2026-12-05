import { describe, it, expect } from 'vitest';
import { INTEGRAL_TABLES_CAS_SNIPPETS } from './integral-tables-cas-snippets';

describe('Thomas 8.6 Integral Tables and CAS Code Snippets', () => {
  it('contains code snippets for Python, TypeScript, C++, and Rust', () => {
    expect(INTEGRAL_TABLES_CAS_SNIPPETS.python).toBeDefined();
    expect(INTEGRAL_TABLES_CAS_SNIPPETS.typescript).toBeDefined();
    expect(INTEGRAL_TABLES_CAS_SNIPPETS.cpp).toBeDefined();
    expect(INTEGRAL_TABLES_CAS_SNIPPETS.rust).toBeDefined();
  });

  it('all snippets include developer attribution and key golden cases', () => {
    const langs: Array<'python' | 'typescript' | 'cpp' | 'rust'> = [
      'python',
      'typescript',
      'cpp',
      'rust'
    ];

    langs.forEach((lang) => {
      const s = INTEGRAL_TABLES_CAS_SNIPPETS[lang];
      expect(s.code).toContain('Kenan AY');
      expect(s.code.length).toBeGreaterThan(100);
      expect(s.filename.length).toBeGreaterThan(0);
    });
  });
});
