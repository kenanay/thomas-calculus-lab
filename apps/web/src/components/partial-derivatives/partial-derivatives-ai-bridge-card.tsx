'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

function MathBlock({
  tex,
  ariaLabel
}: {
  readonly tex: string;
  readonly ariaLabel: string;
}) {
  return (
    <code
      aria-label={ariaLabel}
      className="block overflow-x-auto font-mono text-xs text-slate-900 dark:text-slate-100"
    >
      {tex}
    </code>
  );
}

export function PartialDerivativesAiBridgeCard() {
  const t = useTranslations('PartialDerivativesLab.bridge');

  return (
    <section
      aria-labelledby="partial-derivatives-bridge-heading"
      className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-white to-indigo-50/60 p-6 shadow-sm dark:border-amber-900/50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 dark:bg-amber-950/80 dark:text-amber-300">
          {t('badge')}
        </span>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {t('tag')}
        </span>
      </div>

      <h2
        id="partial-derivatives-bridge-heading"
        className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
      >
        {t('title')}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {t('intro')}
      </p>

      <div className="mt-4 rounded-2xl border border-amber-200/70 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <MathBlock
          tex="w_j \leftarrow w_j - \eta \frac{\partial L}{\partial w_j}, \qquad H_{ij} = \frac{\partial^2 L}{\partial w_i \partial w_j} = \frac{\partial^2 L}{\partial w_j \partial w_i} = H_{ji} \;\; (\text{Clairaut})"
          ariaLabel="Per-weight gradient update rule and symmetric Hessian matrix guaranteed by Clairaut theorem"
        />
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('cards.perWeightTitle')}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('cards.perWeightBody')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('cards.anisotropicAdamTitle')}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('cards.anisotropicAdamBody')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('cards.hessianSymmetryTitle')}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('cards.hessianSymmetryBody')}
          </p>
        </div>
      </div>
    </section>
  );
}
