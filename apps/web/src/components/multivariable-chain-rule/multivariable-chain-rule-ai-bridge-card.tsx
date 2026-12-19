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

export function MultivariableChainRuleAiBridgeCard() {
  const t = useTranslations('MultivariableChainRuleLab.bridge');

  return (
    <section
      aria-labelledby="multivariable-chain-rule-bridge-heading"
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
        id="multivariable-chain-rule-bridge-heading"
        className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
      >
        {t('title')}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {t('intro')}
      </p>

      <div className="mt-4 rounded-2xl border border-amber-200/70 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <MathBlock
          tex="\frac{\partial L}{\partial \theta} = \sum_{u \in \text{children}(\theta)} \frac{\partial L}{\partial u}\frac{\partial u}{\partial \theta}, \qquad \bar{\theta} = \sum_{k} J_{u_k}(\theta)^\top \bar{u}_k \;\; (\text{Reverse-Mode Backprop})"
          ariaLabel="Reverse-mode automatic differentiation accumulating adjoint gradients over all outgoing branches in a computation graph"
        />
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('cards.forwardBackwardTitle')}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('cards.forwardBackwardBody')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('cards.residualSkipTitle')}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('cards.residualSkipBody')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('cards.vjpEfficiencyTitle')}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('cards.vjpEfficiencyBody')}
          </p>
        </div>
      </div>
    </section>
  );
}
