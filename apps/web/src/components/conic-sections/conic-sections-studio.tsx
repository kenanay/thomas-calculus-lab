'use client';

import { useTranslations } from 'next-intl';
import {
  listConicSectionModels,
  type ConicSectionModelId,
  type ConicSectionResult
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

interface ConicSectionsStudioProps {
  readonly result: ConicSectionResult;
  readonly onModelChange: (modelId: ConicSectionModelId) => void;
  readonly onUChange: (u: number) => void;
  readonly onReset: () => void;
}

export function ConicSectionsStudio({
  result,
  onModelChange,
  onUChange,
  onReset
}: ConicSectionsStudioProps) {
  const t = useTranslations('ConicSectionsLab.studio');
  const models = listConicSectionModels();
  const { spec } = result;

  const svgWidth = 680;
  const svgHeight = 360;
  const padX = 48;
  const padY = 28;
  const plotW = svgWidth - 2 * padX;
  const plotH = svgHeight - 2 * padY;

  const [xMin, xMax] = spec.xDomain;
  const [yMin, yMax] = spec.yDomain;

  const toSvgX = (xVal: number) =>
    padX + ((xVal - xMin) / (xMax - xMin)) * plotW;
  const toSvgY = (yVal: number) =>
    padY + plotH - ((yVal - yMin) / (yMax - yMin)) * plotH;

  const primaryPathStr = result.primaryBranchSamples
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.y).toFixed(1)}`)
    .join(' L ');

  const secondaryPathStr =
    result.secondaryBranchSamples.length > 0
      ? result.secondaryBranchSamples
          .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.y).toFixed(1)}`)
          .join(' L ')
      : null;

  const curSvgX = toSvgX(result.position.x);
  const curSvgY = toSvgY(result.position.y);
  const f1SvgX = toSvgX(spec.focusPrimary.x);
  const f1SvgY = toSvgY(spec.focusPrimary.y);
  const f2SvgX = spec.focusSecondary ? toSvgX(spec.focusSecondary.x) : null;
  const f2SvgY = spec.focusSecondary ? toSvgY(spec.focusSecondary.y) : null;
  const dirSvgX = toSvgX(spec.directrixX);

  return (
    <section
      aria-labelledby="conic-sections-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="conic-sections-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="conic-sections-reset-btn"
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
                data-testid={`conic-model-${item.id}`}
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
            {t('equationLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.cartesianFormulaLatex} />
          </div>
        </div>
        <div className="overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('invariantLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.invariantFormulaLatex} />
          </div>
        </div>
      </div>

      {/* Parameter u Slider */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label
            htmlFor="conic-sections-u-slider"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            {t('uLabel')}
          </label>
          <span
            data-testid="conic-sections-u-value"
            className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
          >
            u = {result.u.toFixed(2)}
          </span>
        </div>
        <input
          id="conic-sections-u-slider"
          data-testid="conic-sections-u-slider"
          type="range"
          min={spec.minU}
          max={spec.maxU}
          step={spec.stepU}
          value={result.u}
          onChange={(e) => onUChange(Number(e.target.value))}
          className="mt-3 w-full accent-indigo-600"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
          <span>u_min = {spec.minU.toFixed(2)}</span>
          <span>PF / PD = e = {result.focusDirectrixRatio.toFixed(6)}</span>
          <span>u_max = {spec.maxU.toFixed(2)}</span>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.eccentricity')}
          </span>
          <p
            data-testid="metric-conic-e"
            className="mt-1 font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300"
          >
            {result.eccentricity.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            PF / PD = {result.focusDirectrixRatio.toFixed(6)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.pointXY')}
          </span>
          <p
            data-testid="metric-conic-xy"
            className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-slate-100"
          >
            ({result.position.x.toFixed(6)}, {result.position.y.toFixed(6)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            P(x(u), y(u))
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.focusDistance')}
          </span>
          <p
            data-testid="metric-conic-pf"
            className="mt-1 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300"
          >
            {result.pfPrimary.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            PD = {result.pdDirectrix.toFixed(6)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.invariantLocus')}
          </span>
          <p
            data-testid="metric-conic-invariant"
            className="mt-1 font-mono text-lg font-bold text-rose-700 dark:text-rose-300"
          >
            {result.invariantValue.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {spec.kind === 'ellipse'
              ? 'PF₁ + PF₂ = 2a'
              : spec.kind === 'hyperbola'
                ? '|PF₁ - PF₂| = 2a'
                : 'PF = PD'}
          </span>
        </div>
      </div>

      {/* Conic Section SVG Visualization */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendConicCurve')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {t('legendFocusChords')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-600 dark:bg-amber-400" />
              {t('legendDirectrix')}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          aria-label={t('chartAriaLabel')}
          data-testid="conic-sections-svg"
          className="h-auto w-full select-none overflow-visible"
        >
          {/* Coordinate Axes */}
          <line
            x1={padX}
            y1={toSvgY(0)}
            x2={svgWidth - padX}
            y2={toSvgY(0)}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.2}
          />
          <line
            x1={toSvgX(0)}
            y1={padY}
            x2={toSvgX(0)}
            y2={svgHeight - padY}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.2}
          />

          {/* Hyperbola Asymptotes */}
          {spec.asymptoteSlope !== null && (
            <>
              <line
                x1={toSvgX(xMin)}
                y1={toSvgY(spec.asymptoteSlope * xMin)}
                x2={toSvgX(xMax)}
                y2={toSvgY(spec.asymptoteSlope * xMax)}
                strokeDasharray="4 4"
                className="stroke-slate-400/70 dark:stroke-slate-600"
                strokeWidth={1.2}
              />
              <line
                x1={toSvgX(xMin)}
                y1={toSvgY(-spec.asymptoteSlope * xMin)}
                x2={toSvgX(xMax)}
                y2={toSvgY(-spec.asymptoteSlope * xMax)}
                strokeDasharray="4 4"
                className="stroke-slate-400/70 dark:stroke-slate-600"
                strokeWidth={1.2}
              />
            </>
          )}

          {/* Directrix Line (when within visible domain) */}
          {spec.directrixX >= xMin && spec.directrixX <= xMax && (
            <>
              <line
                x1={dirSvgX}
                y1={padY}
                x2={dirSvgX}
                y2={svgHeight - padY}
                strokeDasharray="5 3"
                className="stroke-amber-600 dark:stroke-amber-400"
                strokeWidth={2}
              />
              <line
                x1={curSvgX}
                y1={curSvgY}
                x2={dirSvgX}
                y2={curSvgY}
                strokeDasharray="3 3"
                className="stroke-amber-600 dark:stroke-amber-400"
                strokeWidth={1.8}
              />
            </>
          )}

          {/* Conic Curve Branches */}
          <path
            d={`M ${primaryPathStr}`}
            fill="none"
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth={2.8}
          />
          {secondaryPathStr && (
            <path
              d={`M ${secondaryPathStr}`}
              fill="none"
              className="stroke-indigo-600 dark:stroke-indigo-400"
              strokeWidth={2.8}
            />
          )}

          {/* Focus Chords from P(x, y) to F1 and F2 */}
          <line
            x1={curSvgX}
            y1={curSvgY}
            x2={f1SvgX}
            y2={f1SvgY}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={2.2}
          />
          {f2SvgX !== null && f2SvgY !== null && (
            <line
              x1={curSvgX}
              y1={curSvgY}
              x2={f2SvgX}
              y2={f2SvgY}
              className="stroke-emerald-600/80 dark:stroke-emerald-400/80"
              strokeWidth={1.8}
            />
          )}

          {/* Foci Markers */}
          <circle
            cx={f1SvgX}
            cy={f1SvgY}
            r={4.5}
            className="fill-rose-600 dark:fill-rose-400"
          />
          {f2SvgX !== null && f2SvgY !== null && (
            <circle
              cx={f2SvgX}
              cy={f2SvgY}
              r={4.5}
              className="fill-rose-600 dark:fill-rose-400"
            />
          )}

          {/* Active Point P(x, y) */}
          <circle
            cx={curSvgX}
            cy={curSvgY}
            r={5.5}
            className="fill-indigo-600 stroke-white dark:fill-indigo-400 dark:stroke-slate-900"
            strokeWidth={2}
          />

          {/* Point Label */}
          <text
            x={curSvgX + 10}
            y={curSvgY - 10}
            className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100"
          >
            P({result.position.x.toFixed(2)}, {result.position.y.toFixed(2)})
          </text>
        </svg>
      </div>

      {/* Accessible Data Table */}
      <div className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          {t('tableTitle')}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table
            data-testid="conic-sections-table"
            className="min-w-full divide-y divide-slate-200 text-left font-mono text-xs dark:divide-slate-800"
          >
            <thead className="bg-slate-100/80 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.u')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.x')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.y')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.pf')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.pd')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.invariant')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.ratio')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 bg-white dark:divide-slate-800 dark:bg-slate-950/50">
              {result.tableRows.map((row) => (
                <tr key={row.u.toFixed(2)}>
                  <td className="px-3 py-2 font-semibold text-indigo-700 dark:text-indigo-300">
                    {row.u.toFixed(2)}
                  </td>
                  <td className="px-3 py-2 text-slate-800 dark:text-slate-200">
                    {row.x.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 text-slate-800 dark:text-slate-200">
                    {row.y.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 font-semibold text-emerald-700 dark:text-emerald-300">
                    {row.pfPrimary.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-400">
                    {row.pdDirectrix.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 font-semibold text-rose-700 dark:text-rose-300">
                    {row.invariantValue.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 font-semibold text-indigo-700 dark:text-indigo-300">
                    {row.focusDirectrixRatio.toFixed(4)}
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

