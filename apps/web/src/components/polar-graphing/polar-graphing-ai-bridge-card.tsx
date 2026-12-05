'use client';

import { useTranslations } from 'next-intl';
import type { PolarGraphingResult } from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

interface PolarGraphingAiBridgeCardProps {
  readonly result: PolarGraphingResult;
}

export function PolarGraphingAiBridgeCard({
  result
}: PolarGraphingAiBridgeCardProps) {
  const t = useTranslations('PolarGraphingLab.aiBridge');

  return (
    <section
      aria-labelledby="polar-graphing-ai-bridge-title"
      data-testid="polar-graphing-ai-bridge"
      className="rounded-3xl border border-amber-300/70 bg-gradient-to-br from-amber-50/90 via-white to-indigo-50/70 p-6 shadow-sm dark:border-amber-800/60 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-full bg-amber-200/80 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-950 dark:bg-amber-900/70 dark:text-amber-100">
          {t('badge')}
        </span>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {t('sourceTag')}
        </span>
      </div>

      <h2
        id="polar-graphing-ai-bridge-title"
        className="mt-3 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
      >
        {t('title')}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {t('intro')}
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('beamformingTitle')}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('beamformingBody')}
          </p>
          <div className="mt-3 overflow-x-auto rounded-xl bg-slate-100/80 p-2.5 dark:bg-slate-900">
            <MathFormula latex="G(\theta) = \alpha + (1 - \alpha)\cos\theta, \quad G_{\text{rose}}(\theta) = \cos(n\theta)" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('fourierDescriptorsTitle')}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('fourierDescriptorsBody')}
          </p>
          <div className="mt-3 overflow-x-auto rounded-xl bg-slate-100/80 p-2.5 dark:bg-slate-900">
            <MathFormula latex="\frac{dy}{dx} = \frac{(dr/d\theta)\sin\theta + r\cos\theta}{(dr/d\theta)\cos\theta - r\sin\theta}" />
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-indigo-200/80 bg-indigo-50/70 p-4 text-xs text-slate-800 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold">{t('liveMetricTitle')}:</span>
          <span className="font-mono font-semibold" data-testid="ai-bridge-live-summary">
            θ = {result.theta.toFixed(2)} → r(θ) = {result.r.toFixed(4)}, dr/dθ ={' '}
            {result.drDtheta.toFixed(4)}, dy/dx ={' '}
            {result.dyDx !== null ? result.dyDx.toFixed(4) : '∞'}
          </span>
        </div>
        <p className="mt-1 text-slate-600 dark:text-slate-300">{t('takeaway')}</p>
      </div>
    </section>
  );
}

