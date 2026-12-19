import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import type {ReactNode} from 'react';

import {FullscreenToggle} from '@/components/fullscreen-toggle';
import {isLocale, locales, type Locale} from '@/i18n/routing';
import '@/styles/globals.css';

type LocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{locale: string}>;
}>;

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: Pick<LocaleLayoutProps, 'params'>): Promise<Metadata> {
  const {locale: candidate} = await params;
  if (!isLocale(candidate)) return {};

  const t = await getTranslations({locale: candidate, namespace: 'Metadata'});
  return {
    title: t('title'),
    description: t('description'),
    authors: [{name: 'Kenan AY'}],
    alternates: {canonical: `/${candidate}`, languages: {tr: '/tr', en: '/en'}}
  };
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
  const {locale: candidate} = await params;
  if (!isLocale(candidate)) notFound();

  const locale: Locale = candidate;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <a className="skip-link" href="#main-content">
          {locale === 'tr' ? 'Ana içeriğe geç' : 'Skip to main content'}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
          <FullscreenToggle locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
