'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  evaluatePolarCoordinatesLab,
  getPolarCoordinatesModelSpec,
  type PolarCoordinatesModelId
} from '@calculus/math-core';
import { PolarCoordinatesStudio } from './polar-coordinates-studio';
import { PolarCoordinatesAiBridgeCard } from './polar-coordinates-ai-bridge-card';
import { PolarCoordinatesCodeTabs } from './polar-coordinates-code-tabs';
import { PolarCoordinatesLesson } from './polar-coordinates-lesson';

interface PolarCoordinatesLabProps {
  readonly locale: 'tr' | 'en';
}

export function PolarCoordinatesLab({ locale }: PolarCoordinatesLabProps) {
  const t = useTranslations('PolarCoordinatesLab');
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<PolarCoordinatesModelId>('polar-circle-cos');
  const [paramR, setParamR] = useState<number>(2.0);
  const [paramTheta, setParamTheta] = useState<number>(1.0);

  const handleModelChange = (nextId: PolarCoordinatesModelId) => {
    const nextSpec = getPolarCoordinatesModelSpec(nextId);
    setModelId(nextId);
    setParamR(nextSpec.defaultR);
    setParamTheta(nextSpec.defaultTheta);
  };

  const handleCartesianChange = (nextR: number, nextTheta: number) => {
    setParamR(nextR);
    setParamTheta(nextTheta);
  };

  const handleReset = () => {
    const defaultSpec = getPolarCoordinatesModelSpec('polar-circle-cos');
    setModelId('polar-circle-cos');
    setParamR(defaultSpec.defaultR);
    setParamTheta(defaultSpec.defaultTheta);
  };

  const result = useMemo(
    () =>
      evaluatePolarCoordinatesLab({
        modelId,
        r: paramR,
        theta: paramTheta
      }),
    [modelId, paramR, paramTheta]
  );

  const prevHref = isTr
    ? '/tr/konular/parametrik-egrilerle-kalkulus'
    : '/en/topics/calculus-with-parametric-curves';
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
                ? 'Bölüm 11: Parametrik Denklemler ve Kutupsal Koordinatlar'
                : 'Chapter 11: Parametric Equations and Polar Coordinates'}
            </span>
          </li>
          <li>/</li>
          <li className="font-semibold text-indigo-800 dark:text-indigo-200" aria-current="page">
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
      <PolarCoordinatesStudio
        result={result}
        onModelChange={handleModelChange}
        onRChange={setParamR}
        onThetaChange={setParamTheta}
        onCartesianChange={handleCartesianChange}
        onReset={handleReset}
      />

      {/* AI Bridge Card */}
      <PolarCoordinatesAiBridgeCard result={result} />

      {/* Polyglot Code Twins */}
      <PolarCoordinatesCodeTabs />

      {/* 15-Layer Pedagogical Lesson */}
      <PolarCoordinatesLesson />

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
          href={directoryHref}
          className="font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
        >
          {t('footer.backToDirectory')} →
        </Link>
      </footer>
    </main>
  );
}

