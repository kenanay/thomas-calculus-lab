'use client';

import { useTranslations } from 'next-intl';
import {
  listBinomialSeriesModels,
  type BinomialSeriesModelId,
  type BinomialSeriesResult
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string; readonly displayMode?: boolean }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

interface BinomialSeriesStudioProps {
  readonly result: BinomialSeriesResult;
  readonly onModelChange: (modelId: BinomialSeriesModelId) => void;
  readonly onXChange: (x: number) => void;
  readonly onOrderNChange: (n: number) => void;
  readonly onReset: () => void;
}

export function BinomialSeriesStudio({
  result,
  onModelChange,
  onXChange,
  onOrderNChange,
  onReset
}: BinomialSeriesStudioProps) {
  const t = useTranslations('BinomialSeriesLab.studio');
  const models = listBinomialSeriesModels();
  const { spec } = result;

  const svgWidth = 680;
  const svgHeight = 300;
  const padLeft = 56;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 42;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const xMinPlot = -1.35;
  const xMaxPlot = 1.35;
  const yMinPlot = -1.2;
  const yMaxPlot = 2.4;

  const toSvgX = (xVal: number) =>
    padLeft + ((xVal - xMinPlot) / (xMaxPlot - xMinPlot)) * plotW;
  const toSvgY = (yVal: number) => {
    const clamped = Math.min(Math.max(yVal, yMinPlot), yMaxPlot);
    return padTop + plotH - ((clamped - yMinPlot) / (yMaxPlot - yMinPlot)) * plotH;
  };

  const exactPathPoints = result.curveSamples
    .filter((pt) => pt.exactY !== null && Number.isFinite(pt.exactY))
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.exactY!).toFixed(1)}`);

  const approxPathPoints = result.curveSamples
    .filter((pt) => Number.isFinite(pt.approxY))
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.approxY).toFixed(1)}`);

  const exactSvgPath =
    exactPathPoints.length > 1 ? `M ${exactPathPoints.join(' L ')}` : '';
  const approxSvgPath =
    approxPathPoints.length > 1 ? `M ${approxPathPoints.join(' L ')}` : '';

  const zeroY = toSvgY(0);
  const zeroX = toSvgX(0);
  const evalSvgX = toSvgX(result.x);
  const exactSvgY = toSvgY(result.exactValue);
  const approxSvgY = toSvgY(result.polynomialApprox);

  const hasFiniteRadius = Number.isFinite(spec.radiusR);
  const radiusLeftX = hasFiniteRadius ? toSvgX(-spec.radiusR) : padLeft;
  const radiusRightX = hasFiniteRadius ? toSvgX(spec.radiusR) : svgWidth - padRight;

  return (
    <section
      aria-labelledby="binomial-series-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="binomial-series-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="binomial-series-reset-btn"
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          {t('resetButton')}
        </button>
      </div>

      {/* Model Selector */}
      <div className="mt-5">
        <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          {t('modelSelectorLabel')}
        </span>
        <div
          role="group"
          aria-label={t('modelSelectorLabel')}
          className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {models.map((item) => {
            const isSelected = item.id === spec.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`binomial-model-${item.id}`}
                aria-pressed={isSelected}
                onClick={() => onModelChange(item.id)}
                className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/90 text-indigo-950 shadow-2xs dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-100'
                    : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:border-slate-700'
                }`}
              >
                <span className="text-xs font-bold">{t(`models.${item.id}.title`)}</span>
                <span className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  {t(`models.${item.id}.desc`)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Formulas */}
      <div className="mt-5 grid gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60 lg:grid-cols-2">
        <div className="overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('targetFormulaLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.functionLatex} displayMode />
          </div>
        </div>
        <div className="overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('expansionFormulaLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.seriesFormulaLatex} displayMode />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between">
            <label
              htmlFor="binomial-series-x-slider"
              className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              {t('xLabel')}
            </label>
            <span
              data-testid="binomial-series-x-value"
              className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
            >
              x = {result.x.toFixed(2)}
            </span>
          </div>
          <input
            id="binomial-series-x-slider"
            data-testid="binomial-series-x-slider"
            type="range"
            min={spec.minX}
            max={spec.maxX}
            step={spec.stepX}
            value={result.x}
            onChange={(e) => onXChange(Number(e.target.value))}
            className="mt-3 w-full accent-indigo-600"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
            <span>{spec.minX.toFixed(2)}</span>
            <span>0.00</span>
            <span>{spec.maxX.toFixed(2)}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between">
            <label
              htmlFor="binomial-series-n-slider"
              className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              {t('orderNLabel')}
            </label>
            <span
              data-testid="binomial-series-n-value"
              className="rounded-lg bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
            >
              n = {result.orderN}
            </span>
          </div>
          <input
            id="binomial-series-n-slider"
            data-testid="binomial-series-n-slider"
            type="range"
            min={spec.minOrderN}
            max={spec.maxOrderN}
            step={1}
            value={result.orderN}
            onChange={(e) => onOrderNChange(Number(e.target.value))}
            className="mt-3 w-full accent-emerald-600"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
            <span>n = {spec.minOrderN}</span>
            <span>n = {spec.maxOrderN}</span>
          </div>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.polynomialApprox')}
          </span>
          <p
            data-testid="metric-polynomial-approx"
            className="mt-1 font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300"
          >
            {result.polynomialApprox.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.firstOrderNote')}: {result.linearFirstOrderApprox.toFixed(4)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.exactTarget')}
          </span>
          <p
            data-testid="metric-exact-target"
            className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            {result.exactValue.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {spec.exponentM !== null ? `m = ${spec.exponentM.toFixed(4)}` : 'R = ∞'}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.absoluteError')}
          </span>
          <p
            data-testid="metric-absolute-error"
            className="mt-1 font-mono text-lg font-bold text-rose-700 dark:text-rose-300"
          >
            {result.absoluteError.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.nextTermBound')}: {result.nextOmittedTermMagnitude.toFixed(6)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.validityInterval')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.validityIntervalLatex} />
          </div>
          <span
            data-testid="metric-validity-status"
            className="mt-1 inline-block text-[11px] font-semibold text-emerald-800 dark:text-emerald-300"
          >
            {result.insideValidityInterval
              ? t('metrics.insideInterval')
              : t('metrics.outsideInterval')}
          </span>
        </div>
      </div>

      {/* SVG Plot */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-slate-900 dark:bg-slate-100" />
              {t('legendExact')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendApprox')}
            </span>
            {hasFiniteRadius && (
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-emerald-500/30 ring-1 ring-emerald-600" />
                {t('legendRadius')} (|x| &lt; 1)
              </span>
            )}
          </div>
        </div>

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          aria-label={t('chartAriaLabel')}
          data-testid="binomial-series-svg"
          className="h-auto w-full select-none overflow-visible"
        >
          {/* Shaded |x| < 1 interval when radiusR is finite */}
          {hasFiniteRadius && (
            <>
              <rect
                x={radiusLeftX}
                y={padTop}
                width={radiusRightX - radiusLeftX}
                height={plotH}
                className="fill-emerald-500/10 dark:fill-emerald-400/10"
              />
              <line
                x1={radiusLeftX}
                y1={padTop}
                x2={radiusLeftX}
                y2={padTop + plotH}
                strokeDasharray="4 4"
                className="stroke-emerald-600/70 dark:stroke-emerald-400/70"
              />
              <line
                x1={radiusRightX}
                y1={padTop}
                x2={radiusRightX}
                y2={padTop + plotH}
                strokeDasharray="4 4"
                className="stroke-emerald-600/70 dark:stroke-emerald-400/70"
              />
            </>
          )}

          {/* Axes */}
          <line
            x1={padLeft}
            y1={zeroY}
            x2={svgWidth - padRight}
            y2={zeroY}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.2}
          />
          <line
            x1={zeroX}
            y1={padTop}
            x2={zeroX}
            y2={padTop + plotH}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.2}
          />

          {/* Exact Curve */}
          {exactSvgPath && (
            <path
              d={exactSvgPath}
              fill="none"
              className="stroke-slate-900 dark:stroke-slate-100"
              strokeWidth={2.5}
            />
          )}

          {/* Binomial / Taylor Partial Sum Curve */}
          {approxSvgPath && (
            <path
              d={approxSvgPath}
              fill="none"
              strokeDasharray="6 4"
              className="stroke-indigo-600 dark:stroke-indigo-400"
              strokeWidth={2.4}
            />
          )}

          {/* Evaluation line and markers */}
          <line
            x1={evalSvgX}
            y1={exactSvgY}
            x2={evalSvgX}
            y2={approxSvgY}
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth={2}
          />
          <circle
            cx={evalSvgX}
            cy={exactSvgY}
            r={4.5}
            className="fill-slate-900 dark:fill-slate-100"
          />
          <circle
            cx={evalSvgX}
            cy={approxSvgY}
            r={4.5}
            className="fill-indigo-600 dark:fill-indigo-400"
          />
        </svg>
      </div>

      {/* Accessible Term-by-Term Table */}
      <div className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          {t('tableTitle')}
        </h3>
        <div
          tabIndex={0}
          className="mt-2 max-h-64 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800"
        >
          <table
            data-testid="binomial-series-table"
            className="w-full text-left font-mono text-xs"
          >
            <thead className="bg-slate-100 text-[11px] uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2.5">k</th>
                <th className="px-3 py-2.5">{t('tableCols.power')}</th>
                <th className="px-3 py-2.5">{t('tableCols.coefficient')}</th>
                <th className="px-3 py-2.5">{t('tableCols.termValue')}</th>
                <th className="px-3 py-2.5">{t('tableCols.partialSum')}</th>
                <th className="px-3 py-2.5">{t('tableCols.absError')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {result.rows.map((row) => (
                <tr
                  key={row.indexK}
                  className="bg-white/80 hover:bg-slate-50 dark:bg-slate-900/80 dark:hover:bg-slate-800/60"
                >
                  <td className="px-3 py-2 font-bold">{row.indexK}</td>
                  <td className="px-3 py-2">x^{row.powerExponent}</td>
                  <td className="px-3 py-2">{row.coefficient.toFixed(6)}</td>
                  <td className="px-3 py-2">{row.termValue.toFixed(6)}</td>
                  <td className="px-3 py-2 font-semibold text-indigo-700 dark:text-indigo-300">
                    {row.partialSum.toFixed(6)}
                  </td>
                  <td className="px-3 py-2 text-rose-700 dark:text-rose-300">
                    {row.absoluteError.toFixed(6)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

