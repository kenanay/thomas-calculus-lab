'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { CurvatureStudio } from './curvature-studio';
import { CurvatureLesson } from './curvature-lesson';
import { CurvatureAiBridgeCard } from './curvature-ai-bridge-card';
import { CurvatureCodeTabs } from './curvature-code-tabs';

export function CurvatureLab() {
  const t = useTranslations('CurvatureLab');
  const locale = useLocale() === 'en' ? 'en' : 'tr';
  const homeHref = locale === 'en' ? '/en' : '/tr';
  const prevHref =
    locale === 'en'
      ? '/en/topics/arc-length-in-space'
      : '/tr/konular/uzayda-yay-uzunlugu';
  const nextHref =
    locale === 'en'
      ? '/en/topics/tangential-and-normal-components-of-acceleration'
      : '/tr/konular/ivmenin-tegetsel-ve-normal-bilesenleri';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="function-lab-container mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb & Hero */}
      <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-8 text-white shadow-sm">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-slate-300"
        >
          <Link href={homeHref} className="hover:text-white hover:underline">
            {t('breadcrumbHome')}
          </Link>
          <span>/</span>
          <span className="text-indigo-300">{t('chapterBadge')}</span>
        </nav>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-bold text-indigo-300">
            {t('sectionCode')}
          </span>
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
            {t('sourceBadge')}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {t('title')}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-200">
          {t('description')}
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href={prevHref}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            {t('previousLink')}
          </Link>
        </div>
      </header>

      {/* Interactive Studio */}
      <CurvatureStudio />

      {/* Pedagogical Lesson (15 layers) */}
      <CurvatureLesson />

      {/* AI & Robotics Bridge */}
      <CurvatureAiBridgeCard />

      {/* Polyglot Code Examples */}
      <CurvatureCodeTabs />

      {/* Footer Navigation & Attribution */}
      <footer className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 text-xs text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {t('attribution')}
          </p>
          <p className="mt-0.5">{t('footer.privacyNote')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={prevHref}
            className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
          >
            {t('previousLink')}
          </Link>
          <Link
            href={nextHref}
            className="font-semibold text-sky-700 hover:underline dark:text-sky-300"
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
