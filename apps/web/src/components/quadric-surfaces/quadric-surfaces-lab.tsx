'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { QuadricSurfacesStudio } from './quadric-surfaces-studio';
import { QuadricSurfacesLesson } from './quadric-surfaces-lesson';
import { QuadricSurfacesAiBridgeCard } from './quadric-surfaces-ai-bridge-card';
import { QuadricSurfacesCodeTabs } from './quadric-surfaces-code-tabs';
import { Optional3DScenePanel } from '@/components/webgl/optional-3d-scene-panel';

export function QuadricSurfacesLab() {
  const t = useTranslations('QuadricSurfacesLab');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const homeHref = locale === 'en' ? '/en' : '/tr';
  const prevHref =
    locale === 'en'
      ? '/en/topics/lines-and-planes-in-space'
      : '/tr/konular/uzayda-dogrular-ve-duzlemler';
  const nextHref =
    locale === 'en'
      ? '/en/topics/curves-in-space-and-their-tangents'
      : '/tr/konular/uzayda-egriler-ve-tegetleri';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="function-lab-container mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb & Hero */}
      <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-8 text-white shadow-sm">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-slate-300"
        >
          <Link href={homeHref} className="hover:text-white hover:underline">
            {t('breadcrumbHome')}
          </Link>
          <span>/</span>
          <span className="text-sky-300">{t('chapterBadge')}</span>
        </nav>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-bold text-sky-300">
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

      {/* Interactive Studio */}
      <QuadricSurfacesStudio />

      <Optional3DScenePanel
        sceneFile="scene-quadric-saddle.glb"
        locale={locale}
        title={
          locale === 'tr'
            ? '3B Hiperbolik Paraboloid Eyer Yüzeyi (scene-quadric-saddle.glb)'
            : '3D Hyperbolic Paraboloid Saddle (scene-quadric-saddle.glb)'
        }
        caption={
          locale === 'tr'
            ? 'z = 0,5(x² − y²) kuadrik eyer yüzeyi üçgen ağı (glTF 2.0)'
            : 'Quadric saddle surface triangle mesh z = 0.5(x² − y²) (glTF 2.0)'
        }
      />

      {/* 15-Layer Lesson + Traps + Quiz */}
      <QuadricSurfacesLesson />

      {/* AI & Optimization Bridge */}
      <QuadricSurfacesAiBridgeCard />

      {/* Polyglot Code Tabs */}
      <QuadricSurfacesCodeTabs />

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
