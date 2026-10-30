export const locales = ['tr', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'tr';

export const numberLocale: Record<Locale, string> = {
  tr: 'tr-TR',
  en: 'en-US'
};

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function localePath(locale: Locale): `/${Locale}` {
  return `/${locale}`;
}
