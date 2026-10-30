import {getTranslations, setRequestLocale} from 'next-intl/server';

import {HomePage} from '@/components/home-page';
import {defaultLocale} from '@/i18n/routing';

export default async function DefaultHomePage() {
  setRequestLocale(defaultLocale);
  const t = await getTranslations({locale: defaultLocale, namespace: 'Home'});

  return <HomePage locale={defaultLocale} copy={homeCopy(t)} />;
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
