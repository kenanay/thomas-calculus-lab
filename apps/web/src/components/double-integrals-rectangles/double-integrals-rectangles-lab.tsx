'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { DoubleIntegralsRectanglesStudio } from './double-integrals-rectangles-studio';
import { DoubleIntegralsRectanglesLesson } from './double-integrals-rectangles-lesson';
import { DoubleIntegralsRectanglesAiBridgeCard } from './double-integrals-rectangles-ai-bridge-card';
import { DoubleIntegralsRectanglesCodeTabs } from './double-integrals-rectangles-code-tabs';

export function DoubleIntegralsRectanglesLab() {
  const t = useTranslations('DoubleIntegralsRectanglesLab');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const homeHref = locale === 'en' ? '/en' : '/tr';
  const prevHref =
    locale === 'en'
      ? '/en/topics/partial-derivatives-with-constrained-variables'
      : '/tr/konular/kisitli-degiskenlerle-kismi-turevler';
  const nextHref =
    locale === 'en'
      ? '/en/topics/double-integrals-over-general-regions'
      : '/tr/konular/genel-bolgeler-uzerinde-cift-integraller';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="function-lab-container mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb & Hero */}
      <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 p-8 text-white shadow-sm">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-slate-300"
        >
          <Link href={homeHref} className="hover:text-white hover:underline">
            {t('breadcrumbHome')}
          </Link>
          <span>/</span>
          <span className="text-teal-300">{t('chapterBadge')}</span>
        </nav>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-teal-500/20 px-3 py-1 text-xs font-bold text-teal-200">
            {t('sectionCode')}
          </span>
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
            {t('sourceBadge')}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {t('title')}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
          {t('lead')}
        </p>
      </header>

      {/* Interactive Height-Tile Grid & Fubini Slice Studio */}
      <DoubleIntegralsRectanglesStudio />

      {/* 15-Layer Lesson + Traps + Quiz */}
      <DoubleIntegralsRectanglesLesson />

      {/* AI 2D Density & Marginalization Bridge */}
      <DoubleIntegralsRectanglesAiBridgeCard />

      {/* Polyglot Code Tabs */}
      <DoubleIntegralsRectanglesCodeTabs />

      {/* Footer Navigation & Attribution */}
      <footer className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 text-xs text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {t('footer.attribution')}
          </p>
          <p className="mt-0.5">{t('footer.privacyNote')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={prevHref}
            className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
          >
            ← {t('footer.prevTopic')}
          </Link>
          <Link
            href={nextHref}
            className="font-semibold text-teal-700 hover:underline dark:text-teal-300"
          >
            {t('footer.nextTopic')} →
          </Link>
          <Link
            href={homeHref}
            className="font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
          >
            {t('footer.backToCurriculum')} →
          </Link>
        </div>
      </footer>
    </main>
  );
}
