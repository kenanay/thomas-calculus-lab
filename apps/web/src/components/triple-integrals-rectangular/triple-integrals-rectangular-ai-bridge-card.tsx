'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

export function TripleIntegralsRectangularAiBridgeCard() {
  const t = useTranslations('TripleIntegralsRectangularLab.aiBridge');

  return (
    <section
      aria-labelledby="triple-rect-ai-heading"
      className="rounded-3xl border border-violet-200/80 bg-gradient-to-br from-violet-50 via-white to-indigo-50/60 p-6 shadow-sm dark:border-violet-900/50 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-800 dark:bg-violet-950 dark:text-violet-200">
          {t('badge')}
        </span>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-200">
          {t('sourceTag')}
        </span>
      </div>

      <h2
        id="triple-rect-ai-heading"
        className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
      >
        {t('title')}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {t('lead')}
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {(['c1', 'c2', 'c3'] as const).map((cardKey) => (
          <article
            key={cardKey}
            className="rounded-2xl border border-violet-200/70 bg-white/85 p-4 dark:border-violet-900/40 dark:bg-slate-900/80"
          >
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t(`cards.${cardKey}.title`)}
            </h3>
            <code className="mt-2 block overflow-x-auto rounded-lg bg-slate-100 px-2.5 py-1.5 font-mono text-xs text-violet-900 dark:bg-slate-950 dark:text-violet-200">
              {t(`cards.${cardKey}.formula`)}
            </code>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t(`cards.${cardKey}.body`)}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-violet-200/70 bg-violet-950 p-4 text-xs text-violet-100">
        <span className="font-bold text-indigo-300">{t('takeawayLabel')}: </span>
        {t('takeawayBody')}
      </div>
    </section>
  );
}
