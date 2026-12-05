'use client';

import { useTranslations } from 'next-intl';
import {
  listParametricCalculusModels,
  type ParametricCalculusModelId,
  type ParametricCalculusResult
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

interface ParametricCalculusStudioProps {
  readonly result: ParametricCalculusResult;
  readonly onModelChange: (modelId: ParametricCalculusModelId) => void;
  readonly onTChange: (t: number) => void;
  readonly onReset: () => void;
}

export function ParametricCalculusStudio({
  result,
  onModelChange,
  onTChange,
  onReset
}: ParametricCalculusStudioProps) {
  const t = useTranslations('ParametricCalculusLab.studio');
  const models = listParametricCalculusModels();
  const { spec } = result;

  const svgWidth = 680;
  const svgHeight = 320;
  const padLeft = 56;
  const padRight = 28;
  const padTop = 24;
  const padBottom = 40;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const { xMin, xMax, yMin, yMax } = spec.plotBounds;

  const toSvgX = (xVal: number) =>
    padLeft + ((xVal - xMin) / (xMax - xMin)) * plotW;
  const toSvgY = (yVal: number) =>
    padTop + plotH - ((yVal - yMin) / (yMax - yMin)) * plotH;

  const fullPathStr = result.fullCurveSamples
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.y).toFixed(1)}`)
    .join(' L ');

  const tracedPathStr = result.tracedCurveSamples
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.y).toFixed(1)}`)
    .join(' L ');

  const zeroX = toSvgX(0);
  const zeroY = toSvgY(0);

  const curSvgX = toSvgX(result.position.x);
  const curSvgY = toSvgY(result.position.y);

  const scaleVel = 0.55;
  const vxEndWorldX = result.position.x + result.dxDt * scaleVel;
  const vyEndWorldY = result.position.y + result.dyDt * scaleVel;

  const vxSvgX = toSvgX(vxEndWorldX);
  const vySvgY = toSvgY(vyEndWorldY);

  return (
    <section
      aria-labelledby="parametric-calculus-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="parametric-calculus-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="parametric-calculus-reset-btn"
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
                data-testid={`parametric-calc-model-${item.id}`}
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
            {t('derivativesFormulaLabel')}
          </span>
          <div className="mt-1">
            <MathFormula
              latex={`${spec.dyDxFormulaLatex}, \\quad ${spec.d2yDx2FormulaLatex}`}
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('arcLengthFormulaLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.arcLengthIntegralLatex} />
          </div>
        </div>
      </div>

      {/* Parameter t Control */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label
            htmlFor="parametric-calculus-t-slider"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            {t('tLabel')}
          </label>
          <span
            data-testid="parametric-calculus-t-value"
            className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
          >
            t = {result.t.toFixed(2)}
          </span>
        </div>
        <input
          id="parametric-calculus-t-slider"
          data-testid="parametric-calculus-t-slider"
          type="range"
          min={spec.minT}
          max={spec.maxT}
          step={spec.stepT}
          value={result.t}
          onChange={(e) => onTChange(Number(e.target.value))}
          className="mt-3 w-full accent-indigo-600"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
          <span>t_min = {spec.minT.toFixed(2)}</span>
          <span>t = {result.t.toFixed(2)}</span>
          <span>t_max = {spec.maxT.toFixed(2)}</span>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.ratesDxDy')}
          </span>
          <p
            data-testid="metric-dx-dy-dt"
            className="mt-1 font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300"
          >
            ({result.dxDt.toFixed(6)}, {result.dyDt.toFixed(6)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            ds/dt = {result.dsDt.toFixed(6)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.slopeDyDx')}
          </span>
          <p
            data-testid="metric-dy-dx"
            className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            {result.dyDx !== null ? result.dyDx.toFixed(6) : '∞'}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {t(`tangentTypes.${result.tangentTypeKey}`)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.concavityD2yDx2')}
          </span>
          <p
            data-testid="metric-d2y-dx2"
            className="mt-1 font-mono text-lg font-bold text-rose-700 dark:text-rose-300"
          >
            {result.d2yDx2 !== null ? result.d2yDx2.toFixed(6) : '∞'}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {t(`concavityTypes.${result.concavityKey}`)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.arcLength')}
          </span>
          <p
            data-testid="metric-arc-length"
            className="mt-1 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300"
          >
            {result.arcLength.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.totalArcLengthNote')}: {result.totalCurveArcLength.toFixed(4)}
          </span>
        </div>
      </div>

      {/* SVG Curve, Velocity Triangle (dx/dt, dy/dt) & Tangent */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendArcLength')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              dx/dt &amp; dy/dt
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-600 dark:bg-rose-400" />
              {t('legendTangentVector')}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          aria-label={t('chartAriaLabel')}
          data-testid="parametric-calculus-svg"
          className="h-auto w-full select-none overflow-visible"
        >
          <defs>
            <marker
              id="param-calc-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-rose-600 dark:fill-rose-400" />
            </marker>
          </defs>

          {/* Coordinate Axes */}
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

          {/* Full Curve */}
          <path
            d={`M ${fullPathStr}`}
            fill="none"
            strokeDasharray="5 5"
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={2}
          />

          {/* Accumulated Arc Length Path */}
          <path
            d={`M ${tracedPathStr}`}
            fill="none"
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth={3.2}
          />

          {/* Velocity Component Triangle: horizontal dx/dt and vertical dy/dt */}
          <line
            x1={curSvgX}
            y1={curSvgY}
            x2={vxSvgX}
            y2={curSvgY}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={2}
          />
          <line
            x1={vxSvgX}
            y1={curSvgY}
            x2={vxSvgX}
            y2={vySvgY}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={2}
          />

          {/* Resultant Velocity / Tangent Vector */}
          <line
            x1={curSvgX}
            y1={curSvgY}
            x2={vxSvgX}
            y2={vySvgY}
            markerEnd="url(#param-calc-arrow)"
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth={2.5}
          />

          {/* Particle Point */}
          <circle
            cx={curSvgX}
            cy={curSvgY}
            r={6}
            className="fill-rose-600 stroke-white stroke-2 dark:fill-rose-400 dark:stroke-slate-950"
          />
        </svg>
      </div>

      {/* Accessible Derivative & Arc Length Table */}
      <div className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          {t('tableTitle')}
        </h3>
        <div
          tabIndex={0}
          className="mt-2 max-h-64 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800"
        >
          <table
            data-testid="parametric-calculus-table"
            className="w-full text-left font-mono text-xs"
          >
            <thead className="bg-slate-100 text-[11px] uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2.5">t</th>
                <th className="px-3 py-2.5">dx/dt</th>
                <th className="px-3 py-2.5">dy/dt</th>
                <th className="px-3 py-2.5">dy/dx</th>
                <th className="px-3 py-2.5">d²y/dx²</th>
                <th className="px-3 py-2.5">L(t)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {result.tableRows.map((row) => (
                <tr
                  key={row.t}
                  className="bg-white/80 hover:bg-slate-50 dark:bg-slate-900/80 dark:hover:bg-slate-800/60"
                >
                  <td className="px-3 py-2 font-bold">{row.t.toFixed(2)}</td>
                  <td className="px-3 py-2">{row.dxDt.toFixed(6)}</td>
                  <td className="px-3 py-2">{row.dyDt.toFixed(6)}</td>
                  <td className="px-3 py-2 font-semibold text-indigo-700 dark:text-indigo-300">
                    {row.dyDx !== null ? row.dyDx.toFixed(6) : '∞'}
                  </td>
                  <td className="px-3 py-2 text-rose-700 dark:text-rose-300">
                    {row.d2yDx2 !== null ? row.d2yDx2.toFixed(6) : '∞'}
                  </td>
                  <td className="px-3 py-2 font-semibold text-emerald-700 dark:text-emerald-300">
                    {row.arcLengthFromStart.toFixed(6)}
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

