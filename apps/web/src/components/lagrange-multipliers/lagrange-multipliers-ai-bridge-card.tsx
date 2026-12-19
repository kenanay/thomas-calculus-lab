'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

export function LagrangeMultipliersAiBridgeCard() {
  const t = useTranslations('LagrangeMultipliersLab.aiBridge');

  return (
    <section
      aria-labelledby="lagrange-ai-bridge-heading"
      className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-emerald-50/60 p-6 shadow-sm dark:border-indigo-900/50 dark:from-indigo-950/30 dark:via-slate-900 dark:to-emerald-950/20"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
          {t('badge')}
        </span>
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {t('sourceLabel')}
        </span>
      </div>

      <h2
        id="lagrange-ai-bridge-heading"
        className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
      >
        {t('title')}
      </h2>
      <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {t('intro')}
      </p>

      <div className="mt-4 rounded-2xl border border-indigo-200/80 bg-white/90 p-4 dark:border-indigo-900/40 dark:bg-slate-950/60">
        <code
          aria-label="Lagrangian duality connecting constrained optimization to regularized loss"
          className="block overflow-x-auto font-mono text-xs text-slate-900 dark:text-slate-100"
        >
          {
            'min_w L(w)  s.t. ‖w‖₂² ≤ R²   ⇔   min_w  L(w) + μ ‖w‖₂²   (μ = -λ ≥ 0,  ∇L(w*) + 2μw* = 0)'
          }
        </code>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {(['ridge', 'svmKkt', 'pca'] as const).map((key) => (
          <article
            key={key}
            className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <h3 className="text-sm font-bold text-indigo-800 dark:text-indigo-300">
              {t(`cards.${key}.title`)}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t(`cards.${key}.body`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
