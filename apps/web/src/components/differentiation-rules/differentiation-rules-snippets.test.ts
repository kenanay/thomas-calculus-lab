import { describe, it, expect } from 'vitest';
import { differentiationRulesSnippets } from './differentiation-rules-snippets';

describe('Differentiation Rules Code Snippets', () => {
  it('exports 4 language examples', () => {
    expect(differentiationRulesSnippets).toHaveLength(4);
  });

  it('includes Python, TypeScript, C++, and Rust', () => {
    const languages = differentiationRulesSnippets.map((s) => s.language);
    expect(languages).toContain('python');
    expect(languages).toContain('typescript');
    expect(languages).toContain('cpp');
    expect(languages).toContain('rust');
  });

  it('all snippets have bilingual titles', () => {
    for (const snippet of differentiationRulesSnippets) {
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.title.tr).not.toBe(snippet.title.en);
    }
  });

  it('all snippets have bilingual explanations', () => {
    for (const snippet of differentiationRulesSnippets) {
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
    }
  });

  it('all snippets have non-empty code', () => {
    for (const snippet of differentiationRulesSnippets) {
      expect(snippet.code.length).toBeGreaterThan(100);
      expect(snippet.code).toContain('differentiate');
    }
  });

  it('Python snippet contains proper syntax', () => {
    const python = differentiationRulesSnippets.find((s) => s.language === 'python');
    expect(python?.code).toContain('def ');
    expect(python?.code).toContain('return');
    expect(python?.code).toContain('# ');
  });

  it('TypeScript snippet contains type annotations', () => {
    const ts = differentiationRulesSnippets.find((s) => s.language === 'typescript');
    expect(ts?.code).toContain('type ');
    expect(ts?.code).toContain(': ');
    expect(ts?.code).toContain('function');
  });

  it('C++ snippet contains STL usage', () => {
    const cpp = differentiationRulesSnippets.find((s) => s.language === 'cpp');
    expect(cpp?.code).toContain('#include');
    expect(cpp?.code).toContain('std::');
    expect(cpp?.code).toContain('vector');
  });

  it('Rust snippet contains ownership patterns', () => {
    const rust = differentiationRulesSnippets.find((s) => s.language === 'rust');
    expect(rust?.code).toContain('fn ');
    expect(rust?.code).toContain('&');
    expect(rust?.code).toContain('Option');
  });
});
