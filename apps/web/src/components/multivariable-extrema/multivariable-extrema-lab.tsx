'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { MultivariableExtremaStudio } from './multivariable-extrema-studio';
import { MultivariableExtremaLesson } from './multivariable-extrema-lesson';
import { MultivariableExtremaAiBridgeCard } from './multivariable-extrema-ai-bridge-card';
import { MultivariableExtremaCodeTabs } from './multivariable-extrema-code-tabs';
import { Optional3DScenePanel } from '@/components/webgl/optional-3d-scene-panel';

export function MultivariableExtremaLab() {
  const t = useTranslations('MultivariableExtremaLab');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const homeHref = locale === 'en' ? '/en' : '/tr';
  const prevHref =
    locale === 'en'
      ? '/en/topics/tangent-planes-and-differentials'
      : '/tr/konular/teget-duzlemler-ve-diferansiyeller';
  const nextHref =
    locale === 'en'
      ? '/en/topics/lagrange-multipliers'
      : '/tr/konular/lagrange-carpanlari';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="function-lab-container mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb & Hero */}
      <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950 p-8 text-white shadow-sm">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-slate-300"
        >
          <Link href={homeHref} className="hover:text-white hover:underline">
            {t('breadcrumbHome')}
          </Link>
          <span>/</span>
          <span className="text-rose-300">{t('chapterBadge')}</span>
        </nav>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-200">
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

      {/* Interactive 3D Critical Points & Principal Curvature Studio */}
      <MultivariableExtremaStudio />

      <Optional3DScenePanel
        sceneFile="scene-optimization.glb"
        locale={locale}
        title={
          locale === 'tr'
            ? '3B Çift Çukurlu Optimizasyon & Eyer Yüzeyi (scene-optimization.glb)'
            : '3D Double-Well Optimization & Saddle Landscape (scene-optimization.glb)'
        }
        caption={
          locale === 'tr'
            ? 'z = 0,45(x⁴ − 1,4x² + y²) + 0,15 çift minimum + merkez eyer noktası (glTF 2.0)'
            : 'Double-well loss landscape with central saddle point (glTF 2.0)'
        }
      />

      {/* 15-Layer Lesson + Traps + Quiz */}
      <MultivariableExtremaLesson />

      {/* AI Loss Landscape Saddle Points Bridge */}
      <MultivariableExtremaAiBridgeCard />

      {/* Polyglot Code Tabs */}
      <MultivariableExtremaCodeTabs />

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
