'use client';

import { useTranslations } from 'next-intl';
import {
  listParametricCurveModels,
  type ParametricCurveModelId,
  type ParametricCurveResult
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

interface ParametricCurvesStudioProps {
  readonly result: ParametricCurveResult;
  readonly onModelChange: (modelId: ParametricCurveModelId) => void;
  readonly onTChange: (t: number) => void;
  readonly onReset: () => void;
}

export function ParametricCurvesStudio({
  result,
  onModelChange,
  onTChange,
  onReset
}: ParametricCurvesStudioProps) {
  const t = useTranslations('ParametricCurvesLab.studio');
  const models = listParametricCurveModels();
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

  const arrowPixelLen = 42;
  const arrowEndX = curSvgX + result.unitDirection.ux * arrowPixelLen;
  const arrowEndY = curSvgY - result.unitDirection.uy * arrowPixelLen;

  const initSvgX = toSvgX(result.initialPoint.x);
  const initSvgY = toSvgY(result.initialPoint.y);
  const termSvgX = toSvgX(result.terminalPoint.x);
  const termSvgY = toSvgY(result.terminalPoint.y);

  return (
    <section
      aria-labelledby="parametric-curves-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="parametric-curves-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="parametric-curves-reset-btn"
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
                data-testid={`parametric-model-${item.id}`}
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
            {t('parametricEquationsLabel')}
          </span>
          <div className="mt-1">
            <MathFormula
              latex={`${spec.xFormulaLatex}, \\quad ${spec.yFormulaLatex}, \\quad ${spec.domainLatex}`}
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('cartesianFormLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.cartesianEliminationLatex} />
          </div>
        </div>
      </div>

      {/* Parameter t Control */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label
            htmlFor="parametric-curves-t-slider"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            {t('tLabel')}
          </label>
          <span
            data-testid="parametric-curves-t-value"
            className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
          >
            t = {result.t.toFixed(2)}
          </span>
        </div>
        <input
          id="parametric-curves-t-slider"
          data-testid="parametric-curves-t-slider"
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
            {t('metrics.position')}
          </span>
          <p
            data-testid="metric-position-xy"
            className="mt-1 font-mono text-base font-bold text-indigo-700 dark:text-indigo-300"
          >
            ({result.position.x.toFixed(6)}, {result.position.y.toFixed(6)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            t = {result.t.toFixed(2)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.directionVector')}
          </span>
          <p
            data-testid="metric-velocity-vector"
            className="mt-1 font-mono text-base font-bold text-slate-900 dark:text-slate-100"
          >
            ({result.velocity.dxDt.toFixed(6)}, {result.velocity.dyDt.toFixed(6)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.headingLabel')}: {result.headingDegrees.toFixed(1)}°
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.speed')}
          </span>
          <p
            data-testid="metric-speed"
            className="mt-1 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300"
          >
            {result.speed.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            √((x&apos;)² + (y&apos;)²)
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.endpointsAndOrientation')}
          </span>
          <p
            data-testid="metric-orientation"
            className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100"
          >
            {t(`orientations.${spec.orientationKey}`)}
          </p>
          <span className="mt-1 block font-mono text-[11px] text-slate-600 dark:text-slate-400">
            ({result.initialPoint.x.toFixed(2)}, {result.initialPoint.y.toFixed(2)}) → (
            {result.terminalPoint.x.toFixed(2)}, {result.terminalPoint.y.toFixed(2)})
          </span>
        </div>
      </div>

      {/* SVG Plane Curve & Moving Direction Arrow */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-slate-400" />
              {t('legendFullCurve')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendTracedPath')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-600 dark:bg-rose-400" />
              {t('legendDirectionArrow')}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          aria-label={t('chartAriaLabel')}
          data-testid="parametric-curves-svg"
          className="h-auto w-full select-none overflow-visible"
        >
          <defs>
            <marker
              id="parametric-dir-arrow"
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

          {/* Full Parametric Curve */}
          <path
            d={`M ${fullPathStr}`}
            fill="none"
            strokeDasharray="5 5"
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={2}
          />

          {/* Traced Path from t_min to current t */}
          <path
            d={`M ${tracedPathStr}`}
            fill="none"
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth={3}
          />

          {/* Orientation Chevrons along the Curve */}
          {result.orientationMarkers.map((mk, idx) => {
            const mx = toSvgX(mk.x);
            const my = toSvgY(mk.y);
            const tx = mx + mk.unitDirX * 14;
            const ty = my - mk.unitDirY * 14;
            return (
              <line
                key={idx}
                x1={mx}
                y1={my}
                x2={tx}
                y2={ty}
                markerEnd="url(#parametric-dir-arrow)"
                className="stroke-indigo-500/70 dark:stroke-indigo-300/70"
                strokeWidth={1.6}
              />
            );
          })}

          {/* Initial & Terminal Points */}
          <circle
            cx={initSvgX}
            cy={initSvgY}
            r={4}
            className="fill-emerald-600 dark:fill-emerald-400"
          />
          <circle
            cx={termSvgX}
            cy={termSvgY}
            r={4}
            className="fill-amber-600 dark:fill-amber-400"
          />

          {/* Active Tangent / Direction Arrow at (x(t), y(t)) */}
          <line
            x1={curSvgX}
            y1={curSvgY}
            x2={arrowEndX}
            y2={arrowEndY}
            markerEnd="url(#parametric-dir-arrow)"
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth={2.5}
          />

          {/* Moving Particle Point (x(t), y(t)) */}
          <circle
            cx={curSvgX}
            cy={curSvgY}
            r={6}
            className="fill-rose-600 stroke-white stroke-2 dark:fill-rose-400 dark:stroke-slate-950"
          />
        </svg>
      </div>

      {/* Accessible Parameter Table */}
      <div className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          {t('tableTitle')}
        </h3>
        <div
          tabIndex={0}
          className="mt-2 max-h-64 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800"
        >
          <table
            data-testid="parametric-curves-table"
            className="w-full text-left font-mono text-xs"
          >
            <thead className="bg-slate-100 text-[11px] uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2.5">t</th>
                <th className="px-3 py-2.5">x(t)</th>
                <th className="px-3 py-2.5">y(t)</th>
                <th className="px-3 py-2.5">x&apos;(t)</th>
                <th className="px-3 py-2.5">y&apos;(t)</th>
                <th className="px-3 py-2.5">{t('tableCols.speed')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {result.tableRows.map((row) => (
                <tr
                  key={row.t}
                  className="bg-white/80 hover:bg-slate-50 dark:bg-slate-900/80 dark:hover:bg-slate-800/60"
                >
                  <td className="px-3 py-2 font-bold">{row.t.toFixed(2)}</td>
                  <td className="px-3 py-2 text-indigo-700 dark:text-indigo-300">
                    {row.x.toFixed(6)}
                  </td>
                  <td className="px-3 py-2 text-indigo-700 dark:text-indigo-300">
                    {row.y.toFixed(6)}
                  </td>
                  <td className="px-3 py-2">{row.dxDt.toFixed(6)}</td>
                  <td className="px-3 py-2">{row.dyDt.toFixed(6)}</td>
                  <td className="px-3 py-2 font-semibold text-emerald-700 dark:text-emerald-300">
                    {row.speed.toFixed(6)}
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

