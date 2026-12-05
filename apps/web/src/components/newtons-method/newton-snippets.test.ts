import { describe, expect, it } from 'vitest';
import { NEWTON_CODE_SNIPPETS } from './newton-snippets';

describe('Newton Method Polyglot Snippets', () => {
  it('4 dilin tamamında (Python, TypeScript, C++, Rust) kod parçacıkları mevcuttur', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snip = NEWTON_CODE_SNIPPETS[lang];
      expect(snip).toBeDefined();
      expect(snip.language).toBe(lang);
      expect(snip.title.tr).toBeTruthy();
      expect(snip.title.en).toBeTruthy();
      expect(snip.code.length).toBeGreaterThan(50);
      expect(snip.explanation.tr).toBeTruthy();
      expect(snip.explanation.en).toBeTruthy();
    }
  });

  it('tüm kod parçacıkları newton ve sqrt(2) altın durumunu hesaplar', () => {
    for (const [, snip] of Object.entries(NEWTON_CODE_SNIPPETS)) {
      expect(snip.code.toLowerCase()).toContain('newton');
      expect(snip.code).toContain('2');
    }
  });
});
