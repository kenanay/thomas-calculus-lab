export type SupportedLocale = 'tr' | 'en';

export type NumberParseIssue = 'AMBIGUOUS_SEPARATOR' | 'EMPTY' | 'INVALID' | 'NON_FINITE';

export type NumberParseResult =
  | {ok: true; value: number}
  | {ok: false; issue: NumberParseIssue};

const SIMPLE_NUMBER = /^[+-]?\d+(?:[.,]\d+)?$/u;

export function parseLocalizedNumber(input: string, locale: SupportedLocale): NumberParseResult {
  const candidate = input.normalize('NFC').trim();
  if (!candidate) return {ok: false, issue: 'EMPTY'};
  if (!SIMPLE_NUMBER.test(candidate)) return {ok: false, issue: 'INVALID'};

  const separator = candidate.includes(',') ? ',' : candidate.includes('.') ? '.' : null;
  if (separator) {
    const fraction = candidate.slice(candidate.indexOf(separator) + 1);
    const groupingSeparator = locale === 'tr' ? '.' : ',';
    if (separator === groupingSeparator && fraction.length === 3) {
      return {ok: false, issue: 'AMBIGUOUS_SEPARATOR'};
    }
  }

  const normalized = separator === ',' ? `${candidate.slice(0, candidate.indexOf(','))}.${candidate.slice(candidate.indexOf(',') + 1)}` : candidate;
  const value = Number(normalized);

  return Number.isFinite(value) ? {ok: true, value} : {ok: false, issue: 'NON_FINITE'};
}

export function normalizeForSearch(input: string, locale: SupportedLocale): string {
  return input.normalize('NFC').toLocaleLowerCase(locale === 'tr' ? 'tr-TR' : 'en-US');
}

export function sortLocalized(values: readonly string[], locale: SupportedLocale): string[] {
  const collator = new Intl.Collator(locale === 'tr' ? 'tr-TR' : 'en-US');
  return [...values].sort(collator.compare);
}
