import {describe, expect, it} from 'vitest';

import {normalizeForSearch, parseLocalizedNumber, sortLocalized} from './index';

describe('parseLocalizedNumber', () => {
  it.each([
    ['1,5', 'tr', 1.5],
    ['1.5', 'tr', 1.5],
    ['-0,25', 'tr', -0.25],
    ['1.5', 'en', 1.5],
    ['1,5', 'en', 1.5]
  ] as const)('%s değerini %s için güvenle ayrıştırır', (input, locale, expected) => {
    expect(parseLocalizedNumber(input, locale)).toEqual({ok: true, value: expected});
  });

  it('Türkçe girdide belirsiz binlik/ondalık noktasını reddeder', () => {
    expect(parseLocalizedNumber('1.234', 'tr')).toEqual({ok: false, issue: 'AMBIGUOUS_SEPARATOR'});
  });

  it('formül veya liste biçimlerini sayı kutusu girdisi saymaz', () => {
    expect(parseLocalizedNumber('f(1,5)', 'tr')).toEqual({ok: false, issue: 'INVALID'});
    expect(parseLocalizedNumber('1,2,3', 'tr')).toEqual({ok: false, issue: 'INVALID'});
  });
});

describe('Türkçe metin yardımcıları', () => {
  it('İ/I/ı/i ayrımını tr-TR kurallarıyla küçültür', () => {
    expect(normalizeForSearch('İntegral IŞIĞI', 'tr')).toBe('integral ışığı');
  });

  it('Türkçe karakterleri locale collator ile sıralar', () => {
    expect(sortLocalized(['Üstel', 'Çarpım', 'Alan'], 'tr')).toEqual(['Alan', 'Çarpım', 'Üstel']);
  });
});
