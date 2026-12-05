'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

export function CurvatureAiBridgeCard() {
  const t = useTranslations('CurvatureLab.aiBridge');

  return (
    <section
      aria-labelledby="curvature-ai-bridge-heading"
      className="rounded-3xl border border-purple-200/80 bg-gradient-to-br from-purple-50 to-pink-50 p-6 shadow-sm dark:border-purple-900/50 dark:from-purple-950/40 dark:to-pink-950/40"
    >
      <div className="border-b border-purple-200 pb-4 dark:border-purple-900/50">
        <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
          {t('badge')}
        </span>
        <h2
          id="curvature-ai-bridge-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          {t('title')}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {t('subtitle')}
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-purple-200 bg-white p-4 dark:border-purple-900/50 dark:bg-slate-900">
          <h3 className="text-sm font-bold text-purple-700 dark:text-purple-300">
            {t('application1Title')}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('application1Body')}
          </p>
          <div className="mt-3 rounded-lg bg-purple-50 p-2 font-mono text-xs text-purple-900 dark:bg-purple-950/40 dark:text-purple-200">
            {t('application1Code')}
          </div>
        </article>

        <article className="rounded-2xl border border-purple-200 bg-white p-4 dark:border-purple-900/50 dark:bg-slate-900">
          <h3 className="text-sm font-bold text-purple-700 dark:text-purple-300">
            {t('application2Title')}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('application2Body')}
          </p>
          <div className="mt-3 rounded-lg bg-purple-50 p-2 font-mono text-xs text-purple-900 dark:bg-purple-950/40 dark:text-purple-200">
            {t('application2Code')}
          </div>
        </article>

        <article className="rounded-2xl border border-purple-200 bg-white p-4 dark:border-purple-900/50 dark:bg-slate-900">
          <h3 className="text-sm font-bold text-purple-700 dark:text-purple-300">
            {t('application3Title')}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('application3Body')}
          </p>
        </article>

        <article className="rounded-2xl border border-purple-200 bg-white p-4 dark:border-purple-900/50 dark:bg-slate-900">
          <h3 className="text-sm font-bold text-purple-700 dark:text-purple-300">
            {t('application4Title')}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('application4Body')}
          </p>
        </article>
      </div>

      <div className="mt-6 rounded-2xl border border-purple-300 bg-white p-4 dark:border-purple-800 dark:bg-slate-900">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('summaryTitle')}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {t('summaryBody')}
        </p>
      </div>
    </section>
  );
}
