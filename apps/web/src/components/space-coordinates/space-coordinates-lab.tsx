'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  evaluateSpaceCoordinateLab,
  getSpaceCoordinateModelSpec,
  type SpaceCoordinateModelId
} from '@calculus/math-core';
import { SpaceCoordinatesStudio } from './space-coordinates-studio';
import { SpaceCoordinatesAiBridgeCard } from './space-coordinates-ai-bridge-card';
import { SpaceCoordinatesCodeTabs } from './space-coordinates-code-tabs';
import { SpaceCoordinatesLesson } from './space-coordinates-lesson';

interface SpaceCoordinatesLabProps {
  readonly locale: 'tr' | 'en';
}

export function SpaceCoordinatesLab({ locale }: SpaceCoordinatesLabProps) {
  const t = useTranslations('SpaceCoordinatesLab');
  const isTr = locale === 'tr';

  const [modelId, setModelId] =
    useState<SpaceCoordinateModelId>('space-distance-box');
  const [z, setZ] = useState<number>(2.0);

  const handleModelChange = (nextId: SpaceCoordinateModelId) => {
    const nextSpec = getSpaceCoordinateModelSpec(nextId);
    setModelId(nextId);
    setZ(nextSpec.defaultZ);
  };

  const handleReset = () => {
    const defaultSpec = getSpaceCoordinateModelSpec('space-distance-box');
    setModelId('space-distance-box');
    setZ(defaultSpec.defaultZ);
  };

  const result = useMemo(
    () =>
      evaluateSpaceCoordinateLab({
        modelId,
        z
      }),
    [modelId, z]
  );

  const prevHref = isTr
    ? '/tr/konular/kutupsal-koordinatlarda-konikler'
    : '/en/topics/conics-in-polar-coordinates';
  const nextHref = isTr ? '/tr/konular/vektorler' : '/en/topics/vectors';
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
      <SpaceCoordinatesStudio
        result={result}
        onModelChange={handleModelChange}
        onZChange={setZ}
        onReset={handleReset}
      />

      {/* AI Bridge Card */}
      <SpaceCoordinatesAiBridgeCard result={result} />

      {/* Polyglot Code Twins */}
      <SpaceCoordinatesCodeTabs />

      {/* 15-Layer Pedagogical Lesson */}
      <SpaceCoordinatesLesson />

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
