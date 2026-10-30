import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';

import {CompositionLab} from '@/components/composition/composition-lab';
import {DerivativeLab} from '@/components/derivative/derivative-lab';
import {DerivativeFunctionLab} from '@/components/derivative-function/derivative-function-lab';
import {ExponentialLab} from '@/components/exponential/exponential-lab';
import {FunctionLab} from '@/components/function/function-lab';
import {GraphingLab} from '@/components/graphing/graphing-lab';
import {InverseLab} from '@/components/inverse/inverse-lab';
import {ContinuityLab} from '@/components/limits/continuity-lab';
import {InfinityAsymptotesLab} from '@/components/limits/infinity-asymptotes-lab';
import {LimitLab} from '@/components/limits/limit-lab';
import {MatrixLab} from '@/components/matrix/matrix-lab';
import {OneSidedLab} from '@/components/limits/one-sided-lab';
import {PreciseLimitLab} from '@/components/limits/precise-limit-lab';
import {RatesLab} from '@/components/limits/rates-lab';
import {TrigonometryLab} from '@/components/trigonometry/trigonometry-lab';
import {resolveTopicPath, topicStaticParams} from '@/content/topics';
import {isLocale} from '@/i18n/routing';

type TopicPageProps = {
  params: Promise<{locale: string; section: string; topicSlug: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return topicStaticParams();
}

export async function generateMetadata({params}: TopicPageProps): Promise<Metadata> {
  const {locale, section, topicSlug} = await params;
  if (!isLocale(locale)) return {};
  const topic = resolveTopicPath(locale, section, topicSlug);
  if (!topic) return {};

  if (topic.id === 'thomas-03-02-the-derivative-as-a-function') {
    const t = await getTranslations({locale, namespace: 'DerivativeFunctionLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-01-tangents-and-derivative-at-a-point') {
    const t = await getTranslations({locale, namespace: 'DerivativeLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-05-continuity') {
    const t = await getTranslations({locale, namespace: 'ContinuityLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-06-limits-involving-infinity-asymptotes') {
    const t = await getTranslations({locale, namespace: 'InfinityAsymptotesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-04-one-sided-limits') {
    const t = await getTranslations({locale, namespace: 'OneSidedLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-03-precise-definition-limit') {
    const t = await getTranslations({locale, namespace: 'PreciseLimitLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-02-limit-of-a-function-limit-laws') {
    const t = await getTranslations({locale, namespace: 'LimitLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-01-rates-of-change-tangents') {
    const t = await getTranslations({locale, namespace: 'RatesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-06-inverse-functions-logarithms') {
    const t = await getTranslations({locale, namespace: 'InverseLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-05-exponential-functions') {
    const t = await getTranslations({locale, namespace: 'ExponentialLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-04-graphing-software') {
    const t = await getTranslations({locale, namespace: 'GraphingLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-03-trigonometric-functions') {
    const t = await getTranslations({locale, namespace: 'TrigonometryLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-02-combining-functions') {
    const t = await getTranslations({locale, namespace: 'CompositionLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-01-functions') {
    const t = await getTranslations({locale, namespace: 'FunctionLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  const t = await getTranslations({locale, namespace: 'MatrixLab'});
  return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
}

export default async function TopicPage({params}: TopicPageProps) {
  const {locale, section, topicSlug} = await params;
  if (!isLocale(locale)) notFound();
  const topic = resolveTopicPath(locale, section, topicSlug);
  if (!topic) notFound();

  setRequestLocale(locale);

  if (topic.id === 'thomas-03-02-the-derivative-as-a-function') {
    return <DerivativeFunctionLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-01-tangents-and-derivative-at-a-point') {
    return <DerivativeLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-05-continuity') {
    return <ContinuityLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-06-limits-involving-infinity-asymptotes') {
    return <InfinityAsymptotesLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-04-one-sided-limits') {
    return <OneSidedLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-03-precise-definition-limit') {
    return <PreciseLimitLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-02-limit-of-a-function-limit-laws') {
    return <LimitLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-01-rates-of-change-tangents') {
    return <RatesLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-06-inverse-functions-logarithms') {
    return <InverseLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-05-exponential-functions') {
    return <ExponentialLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-04-graphing-software') {
    return <GraphingLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-03-trigonometric-functions') {
    return <TrigonometryLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-02-combining-functions') {
    return <CompositionLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-01-functions') {
    return <FunctionLab locale={locale} />;
  }

  return <MatrixLab locale={locale} />;
}
