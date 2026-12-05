'use client';

import { useTranslations } from 'next-intl';
import type { CrossProductResult } from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return (
    <code className="font-mono text-xs text-slate-900 dark:text-slate-100">
      {latex}
    </code>
  );
}

interface CrossProductAiBridgeCardProps {
  readonly result: CrossProductResult;
}

export function CrossProductAiBridgeCard({
  result
}: CrossProductAiBridgeCardProps) {
  const t = useTranslations('CrossProductLab.aiBridge');

  return (
    <section
      aria-labelledby="cross-product-ai-bridge-title"
      data-testid="cross-product-ai-bridge"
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
        id="cross-product-ai-bridge-title"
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
            {t('meshNormalsTitle')}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('meshNormalsBody')}
          </p>
          <div className="mt-3 overflow-x-auto rounded-xl bg-slate-100/80 p-2.5 dark:bg-slate-900">
            <MathFormula latex="\hat{\mathbf{n}}_{\triangle} = \frac{(\mathbf{v}_1 - \mathbf{v}_0)\times(\mathbf{v}_2 - \mathbf{v}_0)}{\|(\mathbf{v}_1 - \mathbf{v}_0)\times(\mathbf{v}_2 - \mathbf{v}_0)\|_2}, \qquad A_{\triangle} = \frac{1}{2}\|\mathbf{u}\times\mathbf{v}\|_2" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t('cullingShadingTitle')}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t('cullingShadingBody')}
          </p>
          <div className="mt-3 overflow-x-auto rounded-xl bg-slate-100/80 p-2.5 dark:bg-slate-900">
            <MathFormula latex="I_{\text{diffuse}} = \max(0,\, \hat{\mathbf{n}}\cdot\hat{\mathbf{l}}), \qquad \text{front-facing} \iff \hat{\mathbf{n}}\cdot\mathbf{v}_{\text{cam}} > 0" />
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-indigo-200/80 bg-indigo-50/70 p-4 text-xs text-slate-800 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold">{t('liveMetricTitle')}:</span>
          <span
            className="font-mono font-semibold"
            data-testid="ai-bridge-live-summary"
          >
            t = {result.t.toFixed(2)} → |u×v| ={' '}
            {result.parallelogramArea.toFixed(4)}, n_hat = (
            {result.unitNormal.x.toFixed(4)}, {result.unitNormal.y.toFixed(4)},{' '}
            {result.unitNormal.z.toFixed(4)})
          </span>
        </div>
        <p className="mt-1 text-slate-600 dark:text-slate-300">
          {t('takeaway')}
        </p>
      </div>
    </section>
  );
}
