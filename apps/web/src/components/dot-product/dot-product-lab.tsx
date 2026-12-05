'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  evaluateDotProduct,
  getDotProductModel,
  type DotProductModelId
} from '@calculus/math-core';
import type { Locale } from '@/i18n/routing';
import { DotProductStudio } from './dot-product-studio';
import { DotProductAiBridgeCard } from './dot-product-ai-bridge-card';
import { DotProductCodeTabs } from './dot-product-code-tabs';
import { DotProductLesson } from './dot-product-lesson';

interface DotProductLabProps {
  readonly locale: Locale;
}

const DEFAULT_MODEL_ID: DotProductModelId = 'angle-projection-3d';

export function DotProductLab({ locale }: DotProductLabProps) {
  const t = useTranslations('DotProductLab');
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<DotProductModelId>(DEFAULT_MODEL_ID);
  const [tVal, setTVal] = useState<number>(() =>
    getDotProductModel(DEFAULT_MODEL_ID).defaultT
  );

  const result = useMemo(
    () => evaluateDotProduct({ modelId, t: tVal }),
    [modelId, tVal]
  );

  const handleModelChange = (nextId: DotProductModelId) => {
    const spec = getDotProductModel(nextId);
    setModelId(nextId);
    setTVal(spec.defaultT);
  };

  const handleReset = () => {
    const spec = getDotProductModel(DEFAULT_MODEL_ID);
    setModelId(DEFAULT_MODEL_ID);
    setTVal(spec.defaultT);
  };

  const prevHref = isTr ? '/tr/konular/vektorler' : '/en/topics/vectors';
  const nextHref = isTr
    ? '/tr/konular/vektorel-carpim'
    : '/en/topics/the-cross-product';
  const directoryHref = isTr ? '/tr' : '/en';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="function-lab-container mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb Navigation */}
      <nav
        aria-label={isTr ? 'Gezinti çubuğu' : 'Breadcrumb'}
        className="font-mono text-xs text-slate-600 dark:text-slate-300"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href={directoryHref}
              className="transition-colors hover:text-indigo-700 dark:hover:text-indigo-300"
            >
              {isTr ? 'Ana Sayfa' : 'Home'}
            </Link>
          </li>
          <li>/</li>
          <li>
            <span className="text-slate-700 dark:text-slate-300">
              {isTr
                ? 'Bölüm 12: Vektörler ve Uzayın Geometrisi'
                : 'Chapter 12: Vectors and the Geometry of Space'}
            </span>
          </li>
          <li>/</li>
          <li
            className="font-semibold text-indigo-800 dark:text-indigo-200"
            aria-current="page"
          >
            {t('metadataTitle')}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-emerald-50/70 p-6 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/50">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-900 dark:text-indigo-200">
          <span className="rounded-full bg-indigo-100 px-3 py-1 dark:bg-indigo-950">
            {t('hero.chapterBadge')}
          </span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
            {t('hero.sourceBadge')}
          </span>
          <span className="rounded-full bg-slate-200/80 px-3 py-1 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
          {t('hero.title')}
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t('hero.subtitle')}
        </p>
      </header>

      {/* Interactive Studio */}
      <DotProductStudio
        result={result}
        onModelChange={handleModelChange}
        onTChange={setTVal}
        onReset={handleReset}
      />

      {/* AI Bridge Card */}
      <DotProductAiBridgeCard result={result} />

      {/* Polyglot Code Twins */}
      <DotProductCodeTabs />

      {/* 15-Layer Pedagogical Lesson */}
      <DotProductLesson />

      {/* Footer Navigation */}
      <footer className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white/90 p-5 text-sm shadow-2xs dark:border-slate-800 dark:bg-slate-900/90">
        <Link
          href={prevHref}
          className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
        >
          ← {t('footer.prevTopic')}
        </Link>
        <span className="text-xs text-slate-600 dark:text-slate-400">
          {t('footer.attribution')}
        </span>
        <Link
          href={nextHref}
          className="font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
        >
          {t('footer.nextTopic')} →
        </Link>
      </footer>
    </main>
  );
}
