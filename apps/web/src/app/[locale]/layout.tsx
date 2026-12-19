import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import type {ReactNode} from 'react';

import {FullscreenToggle} from '@/components/fullscreen-toggle';
import {ThemeToggle} from '@/components/theme-toggle';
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
      <head>
        <meta name="color-scheme" content="light" />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          {locale === 'tr' ? 'Ana içeriğe geç' : 'Skip to main content'}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
          <div className="fixed right-4 bottom-4 z-50 flex flex-wrap items-center justify-end gap-2">
            <ThemeToggle locale={locale} />
            <FullscreenToggle locale={locale} />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
