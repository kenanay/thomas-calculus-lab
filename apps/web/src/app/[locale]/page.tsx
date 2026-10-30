import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';

import {HomePage} from '@/components/home-page';
import {isLocale} from '@/i18n/routing';

type LocaleHomePageProps = {
  params: Promise<{locale: string}>;
};

export default async function LocaleHomePage({params}: LocaleHomePageProps) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();

  setRequestLocale(locale);
  const t = await getTranslations({locale, namespace: 'Home'});

  return <HomePage locale={locale} copy={homeCopy(t)} />;
}

function homeCopy(t: Awaited<ReturnType<typeof getTranslations>>) {
  return {
    aboutBody: t('aboutBody'),
    aboutTitle: t('aboutTitle'),
    developer: t('developer'),
    disclaimer: t('disclaimer'),
    eyebrow: t('eyebrow'),
    formulaAria: t('formulaAria'),
    formulaLabel: t('formulaLabel'),
    formulaRelation: t('formulaRelation'),
    intro: t('intro'),
    languageAction: t('languageAction'),
    languageLabel: t('languageLabel'),
    primaryAction: t('primaryAction'),
    principleProof: t('principleProof'),
    principleSource: t('principleSource'),
    principleState: t('principleState'),
    principlesTitle: t('principlesTitle'),
    privacy: t('privacy'),
    statusBody: t('statusBody'),
    statusTitle: t('statusTitle'),
    title: t('title')
  };
}
