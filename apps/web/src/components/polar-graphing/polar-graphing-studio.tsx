'use client';

import { useTranslations } from 'next-intl';
import {
  listPolarGraphingModels,
  type PolarGraphingModelId,
  type PolarGraphingResult
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

interface PolarGraphingStudioProps {
  readonly result: PolarGraphingResult;
  readonly onModelChange: (modelId: PolarGraphingModelId) => void;
  readonly onThetaChange: (theta: number) => void;
  readonly onReset: () => void;
}

export function PolarGraphingStudio({
  result,
  onModelChange,
  onThetaChange,
  onReset
}: PolarGraphingStudioProps) {
  const t = useTranslations('PolarGraphingLab.studio');
  const models = listPolarGraphingModels();
  const { spec } = result;

  const svgWidth = 680;
  const svgHeight = 360;
  const centerX = svgWidth / 2;
  const centerY = svgHeight / 2;
  const maxPlotRadiusPx = 148;
  const scalePx = maxPlotRadiusPx / spec.plotRadius;

  const toSvgX = (xVal: number) => centerX + xVal * scalePx;
  const toSvgY = (yVal: number) => centerY - yVal * scalePx;

  const fullPathStr = result.fullCurveSamples
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.y).toFixed(1)}`)
    .join(' L ');

  const tracedPathStr = result.tracedCurveSamples
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.y).toFixed(1)}`)
    .join(' L ');

  const curSvgX = toSvgX(result.position.x);
  const curSvgY = toSvgY(result.position.y);

  const velMag = Math.hypot(result.dxDtheta, result.dyDtheta);
  const tanScale = velMag > 1e-6 ? 0.55 / velMag : 0;
  const tanEndX = toSvgX(result.position.x + result.dxDtheta * tanScale);
  const tanEndY = toSvgY(result.position.y + result.dyDtheta * tanScale);

  return (
    <section
      aria-labelledby="polar-graphing-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="polar-graphing-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="polar-graphing-reset-btn"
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
                data-testid={`polar-graph-model-${item.id}`}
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
            {t('polarEquationLabel')}
          </span>
          <div className="mt-1">
            <MathFormula
              latex={`${spec.polarFormulaLatex}, \\quad ${spec.drDthetaFormulaLatex}`}
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('slopeFormulaLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.slopeFormulaLatex} />
          </div>
        </div>
      </div>

      {/* Angle Sweep Slider */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label
            htmlFor="polar-graphing-theta-slider"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            {t('thetaLabel')}
          </label>
          <span
            data-testid="polar-graphing-theta-value"
            className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
          >
            θ = {result.theta.toFixed(2)} rad
          </span>
        </div>
        <input
          id="polar-graphing-theta-slider"
          data-testid="polar-graphing-theta-slider"
          type="range"
          min={spec.minTheta}
          max={spec.maxTheta}
          step={spec.stepTheta}
          value={result.theta}
          onChange={(e) => onThetaChange(Number(e.target.value))}
          className="mt-3 w-full accent-indigo-600"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
          <span>θ_min = {spec.minTheta.toFixed(2)}</span>
          <span>{t(`symmetries.${spec.symmetryKey}`)}</span>
          <span>θ_max = {spec.maxTheta.toFixed(2)}</span>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.radiusR')}
          </span>
          <p
            data-testid="metric-polar-r"
            className="mt-1 font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300"
          >
            {result.r.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            θ = {result.theta.toFixed(2)} rad
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.radialRateDrDtheta')}
          </span>
          <p
            data-testid="metric-dr-dtheta"
            className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            {result.drDtheta.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            dr/dθ
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.cartesianXY')}
          </span>
          <p
            data-testid="metric-cartesian-xy"
            className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300"
          >
            ({result.position.x.toFixed(6)}, {result.position.y.toFixed(6)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            (r cos θ, r sin θ)
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.polarSlopeDyDx')}
          </span>
          <p
            data-testid="metric-polar-dy-dx"
            className="mt-1 font-mono text-lg font-bold text-rose-700 dark:text-rose-300"
          >
            {result.dyDx !== null ? result.dyDx.toFixed(6) : '∞'}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            (dy/dθ)/(dx/dθ)
          </span>
        </div>
      </div>

      {/* Polar Curve SVG Visualization */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendTracedCurve')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {t('legendRadialRay')}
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
          data-testid="polar-graphing-svg"
          className="h-auto w-full select-none overflow-visible"
        >
          <defs>
            <marker
              id="polar-graph-arrow"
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

          {/* Concentric Polar Rings */}
          {[1, 2, 3].map((rad) => (
            <circle
              key={rad}
              cx={centerX}
              cy={centerY}
              r={rad * scalePx}
              fill="none"
              strokeDasharray="3 3"
              className="stroke-slate-300 dark:stroke-slate-700"
              strokeWidth={1}
            />
          ))}

          {/* Coordinate Axes */}
          <line
            x1={centerX - maxPlotRadiusPx - 20}
            y1={centerY}
            x2={centerX + maxPlotRadiusPx + 20}
            y2={centerY}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.2}
          />
          <line
            x1={centerX}
            y1={centerY - maxPlotRadiusPx - 15}
            x2={centerX}
            y2={centerY + maxPlotRadiusPx + 15}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.2}
          />

          {/* Full Polar Curve */}
          <path
            d={`M ${fullPathStr}`}
            fill="none"
            strokeDasharray="4 4"
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.8}
          />

          {/* Traced Polar Curve up to theta */}
          <path
            d={`M ${tracedPathStr}`}
            fill="none"
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth={3.2}
          />

          {/* Radial Segment from Pole O to P(r, theta) */}
          <line
            x1={centerX}
            y1={centerY}
            x2={curSvgX}
            y2={curSvgY}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={2}
          />

          {/* Tangent Vector at P(r, theta) */}
          <line
            x1={curSvgX}
            y1={curSvgY}
            x2={tanEndX}
            y2={tanEndY}
            markerEnd="url(#polar-graph-arrow)"
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth={2.4}
          />

          {/* Current Point P(r, theta) */}
          <circle
            cx={curSvgX}
            cy={curSvgY}
            r={6}
            className="fill-rose-600 stroke-white stroke-2 dark:fill-rose-400 dark:stroke-slate-950"
          />
        </svg>
      </div>

      {/* Accessible Polar Curve Table */}
      <div className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          {t('tableTitle')}
        </h3>
        <div
          tabIndex={0}
          className="mt-2 max-h-64 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800"
        >
          <table
            data-testid="polar-graphing-table"
            className="w-full text-left font-mono text-xs"
          >
            <thead className="bg-slate-100 text-[11px] uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2.5">θ (rad)</th>
                <th className="px-3 py-2.5">r(θ)</th>
                <th className="px-3 py-2.5">dr/dθ</th>
                <th className="px-3 py-2.5">x(θ)</th>
                <th className="px-3 py-2.5">y(θ)</th>
                <th className="px-3 py-2.5">dy/dx</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {result.tableRows.map((row) => (
                <tr
                  key={row.theta}
                  className="bg-white/80 hover:bg-slate-50 dark:bg-slate-900/80 dark:hover:bg-slate-800/60"
                >
                  <td className="px-3 py-2 font-bold">{row.theta.toFixed(4)}</td>
                  <td className="px-3 py-2 font-semibold text-indigo-700 dark:text-indigo-300">
                    {row.r.toFixed(6)}
                  </td>
                  <td className="px-3 py-2">{row.drDtheta.toFixed(6)}</td>
                  <td className="px-3 py-2 text-emerald-700 dark:text-emerald-300">
                    {row.x.toFixed(6)}
                  </td>
                  <td className="px-3 py-2 text-emerald-700 dark:text-emerald-300">
                    {row.y.toFixed(6)}
                  </td>
                  <td className="px-3 py-2 font-semibold text-rose-700 dark:text-rose-300">
                    {row.dyDx !== null ? row.dyDx.toFixed(6) : '∞'}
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

