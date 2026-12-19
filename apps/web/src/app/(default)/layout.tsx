import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import type {ReactNode} from 'react';

import {FullscreenToggle} from '@/components/fullscreen-toggle';
import {defaultLocale} from '@/i18n/routing';
import '@/styles/globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({locale: defaultLocale, namespace: 'Metadata'});

  return {
    title: t('title'),
    description: t('description'),
    authors: [{name: 'Kenan AY'}],
    alternates: {canonical: '/', languages: {tr: '/tr', en: '/en'}}
  };
}

export default async function DefaultLayout({children}: Readonly<{children: ReactNode}>) {
  setRequestLocale(defaultLocale);
  const messages = await getMessages({locale: defaultLocale});

  return (
    <html lang="tr">
      <body>
        <a className="skip-link" href="#main-content">Ana içeriğe geç</a>
        <NextIntlClientProvider locale={defaultLocale} messages={messages}>
          {children}
          <FullscreenToggle locale={defaultLocale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
