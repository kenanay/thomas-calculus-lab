'use client';

import { useTranslations } from 'next-intl';
import {
  cartesianToPolar,
  listPolarCoordinatesModels,
  type PolarCoordinatesModelId,
  type PolarCoordinatesResult
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

function parseLocaleDecimal(raw: string): number | null {
  const normalized = raw.trim().replace(',', '.');
  if (normalized === '' || normalized === '-' || normalized === '.') {
    return null;
  }
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

interface PolarCoordinatesStudioProps {
  readonly result: PolarCoordinatesResult;
  readonly onModelChange: (modelId: PolarCoordinatesModelId) => void;
  readonly onRChange: (r: number) => void;
  readonly onThetaChange: (theta: number) => void;
  readonly onCartesianChange: (x: number, y: number) => void;
  readonly onReset: () => void;
}

export function PolarCoordinatesStudio({
  result,
  onModelChange,
  onRChange,
  onThetaChange,
  onCartesianChange,
  onReset
}: PolarCoordinatesStudioProps) {
  const t = useTranslations('PolarCoordinatesLab.studio');
  const models = listPolarCoordinatesModels();
  const { spec } = result;

  const svgWidth = 680;
  const svgHeight = 360;
  const centerX = svgWidth / 2;
  const centerY = svgHeight / 2;
  const maxPlotRadiusPx = 145;
  const scalePx = maxPlotRadiusPx / spec.plotRadius;

  const toSvgX = (xVal: number) => centerX + xVal * scalePx;
  const toSvgY = (yVal: number) => centerY - yVal * scalePx;

  const curvePathStr = result.curveSamples
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.y).toFixed(1)}`)
    .join(' L ');

  const pointSvgX = toSvgX(result.cartesian.x);
  const pointSvgY = toSvgY(result.cartesian.y);

  const curvePtSvgX = toSvgX(result.curveAtTheta.x);
  const curvePtSvgY = toSvgY(result.curveAtTheta.y);

  const rayDirX = Math.cos(result.theta);
  const rayDirY = Math.sin(result.theta);
  const rayPosEndSvgX = toSvgX(rayDirX * 4.2);
  const rayPosEndSvgY = toSvgY(rayDirY * 4.2);
  const rayNegEndSvgX = toSvgX(-rayDirX * 4.2);
  const rayNegEndSvgY = toSvgY(-rayDirY * 4.2);

  return (
    <section
      aria-labelledby="polar-coordinates-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="polar-coordinates-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="polar-coordinates-reset-btn"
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
                data-testid={`polar-coord-model-${item.id}`}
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
            {t('conversionEquationsLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex="x = r\cos\theta, \; y = r\sin\theta \quad \Longleftrightarrow \quad r^2 = x^2 + y^2, \; \tan\theta = \frac{y}{x}" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('activeCurveIdentityLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.conversionIdentityLatex} />
          </div>
        </div>
      </div>

      {/* Editable Bidirectional Coordinate Boxes + Sliders */}
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {/* Polar Box (r, theta) */}
        <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-950 dark:text-indigo-200">
              {t('polarBoxTitle')}
            </h3>
            <span
              data-testid="polar-coordinates-r-theta-badge"
              className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
            >
              r = {result.r.toFixed(2)}, θ = {result.theta.toFixed(2)} rad
            </span>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="polar-input-r"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('rInputLabel')}
              </label>
              <input
                id="polar-input-r"
                data-testid="polar-input-r"
                type="number"
                step="0.05"
                min={spec.minR}
                max={spec.maxR}
                value={Number(result.r.toFixed(4))}
                onChange={(e) => {
                  const val = parseLocaleDecimal(e.target.value);
                  if (val !== null) onRChange(val);
                }}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <input
                id="polar-coordinates-r-slider"
                data-testid="polar-coordinates-r-slider"
                aria-label={t('rInputLabel')}
                type="range"
                min={spec.minR}
                max={spec.maxR}
                step={spec.stepR}
                value={result.r}
                onChange={(e) => onRChange(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>

            <div>
              <label
                htmlFor="polar-input-theta"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('thetaInputLabel')}
              </label>
              <input
                id="polar-input-theta"
                data-testid="polar-input-theta"
                type="number"
                step="0.05"
                min={spec.minTheta}
                max={spec.maxTheta}
                value={Number(result.theta.toFixed(4))}
                onChange={(e) => {
                  const val = parseLocaleDecimal(e.target.value);
                  if (val !== null) onThetaChange(val);
                }}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <input
                id="polar-coordinates-theta-slider"
                data-testid="polar-coordinates-theta-slider"
                aria-label={t('thetaInputLabel')}
                type="range"
                min={spec.minTheta}
                max={spec.maxTheta}
                step={spec.stepTheta}
                value={result.theta}
                onChange={(e) => onThetaChange(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>
          </div>
        </div>

        {/* Cartesian Box (x, y) */}
        <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-950 dark:text-emerald-200">
              {t('cartesianBoxTitle')}
            </h3>
            <span className="rounded-lg bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
              (x, y) = ({result.cartesian.x.toFixed(3)}, {result.cartesian.y.toFixed(3)})
            </span>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cartesian-input-x"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('xInputLabel')}
              </label>
              <input
                id="cartesian-input-x"
                data-testid="cartesian-input-x"
                type="number"
                step="0.1"
                value={Number(result.cartesian.x.toFixed(4))}
                onChange={(e) => {
                  const nextX = parseLocaleDecimal(e.target.value);
                  if (nextX !== null) {
                    const pol = cartesianToPolar(nextX, result.cartesian.y);
                    onCartesianChange(pol.r, pol.theta);
                  }
                }}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="cartesian-input-y"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('yInputLabel')}
              </label>
              <input
                id="cartesian-input-y"
                data-testid="cartesian-input-y"
                type="number"
                step="0.1"
                value={Number(result.cartesian.y.toFixed(4))}
                onChange={(e) => {
                  const nextY = parseLocaleDecimal(e.target.value);
                  if (nextY !== null) {
                    const pol = cartesianToPolar(result.cartesian.x, nextY);
                    onCartesianChange(pol.r, pol.theta);
                  }
                }}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <p className="mt-3 text-[11px] text-slate-600 dark:text-slate-300">
            {t('cartesianBoxHint')}
          </p>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.cartesianCoords')}
          </span>
          <p
            data-testid="metric-cartesian-xy"
            className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300"
          >
            ({result.cartesian.x.toFixed(6)}, {result.cartesian.y.toFixed(6)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            r² = {(result.r * result.r).toFixed(4)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.polarCoords')}
          </span>
          <p
            data-testid="metric-polar-r-theta"
            className="mt-1 font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300"
          >
            ({result.r.toFixed(2)}, {result.theta.toFixed(2)} rad)
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            θ = {result.thetaDegrees.toFixed(2)}°
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.negativeRAlias')}
          </span>
          <p
            data-testid="metric-negative-r-alias"
            className="mt-1 font-mono text-sm font-bold text-rose-700 dark:text-rose-300"
          >
            ({result.equivalentPairs.oppositeSignPlusPi.r.toFixed(2)},{' '}
            {result.equivalentPairs.oppositeSignPlusPi.theta.toFixed(6)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            (-r, θ + π) → aynı P(x, y)
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.curveRadiusAtTheta')}
          </span>
          <p
            data-testid="metric-curve-r"
            className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            {result.curveAtTheta.r.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            ({result.curveAtTheta.x.toFixed(3)}, {result.curveAtTheta.y.toFixed(3)})
          </span>
        </div>
      </div>

      {/* Polar Grid SVG Visualization */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendPolarCurve')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-600 dark:bg-rose-400" />
              {t('legendPointP')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {t('legendCurvePoint')}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          aria-label={t('chartAriaLabel')}
          data-testid="polar-coordinates-svg"
          className="h-auto w-full select-none overflow-visible"
        >
          {/* Concentric Polar Circles r = 1, 2, 3, 4 */}
          {[1, 2, 3, 4].map((rad) => (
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

          {/* Cartesian Axes */}
          <line
            x1={centerX - maxPlotRadiusPx - 20}
            y1={centerY}
            x2={centerX + maxPlotRadiusPx + 20}
            y2={centerY}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.3}
          />
          <line
            x1={centerX}
            y1={centerY - maxPlotRadiusPx - 15}
            x2={centerX}
            y2={centerY + maxPlotRadiusPx + 15}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.3}
          />

          {/* Ray theta and opposite ray theta + pi */}
          <line
            x1={centerX}
            y1={centerY}
            x2={rayPosEndSvgX}
            y2={rayPosEndSvgY}
            className="stroke-amber-500/80 dark:stroke-amber-400/80"
            strokeWidth={1.5}
          />
          <line
            x1={centerX}
            y1={centerY}
            x2={rayNegEndSvgX}
            y2={rayNegEndSvgY}
            strokeDasharray="4 4"
            className="stroke-rose-400/80 dark:stroke-rose-500/80"
            strokeWidth={1.3}
          />

          {/* Canonical Polar Curve r(theta) */}
          <path
            d={`M ${curvePathStr}`}
            fill="none"
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth={2.6}
          />

          {/* Cartesian projections of P(r, theta) */}
          <line
            x1={pointSvgX}
            y1={centerY}
            x2={pointSvgX}
            y2={pointSvgY}
            strokeDasharray="3 3"
            className="stroke-rose-500 dark:stroke-rose-400"
            strokeWidth={1.3}
          />
          <line
            x1={centerX}
            y1={pointSvgY}
            x2={pointSvgX}
            y2={pointSvgY}
            strokeDasharray="3 3"
            className="stroke-rose-500 dark:stroke-rose-400"
            strokeWidth={1.3}
          />

          {/* Curve evaluation point at active theta */}
          <circle
            cx={curvePtSvgX}
            cy={curvePtSvgY}
            r={5}
            className="fill-emerald-600 stroke-white stroke-2 dark:fill-emerald-400 dark:stroke-slate-950"
          />

          {/* Active Point P(r, theta) */}
          <circle
            cx={pointSvgX}
            cy={pointSvgY}
            r={6.5}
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
            data-testid="polar-coordinates-table"
            className="w-full text-left font-mono text-xs"
          >
            <thead className="bg-slate-100 text-[11px] uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="px-3 py-2.5">θ (rad)</th>
                <th className="px-3 py-2.5">θ (°)</th>
                <th className="px-3 py-2.5">r(θ)</th>
                <th className="px-3 py-2.5">x = r cos θ</th>
                <th className="px-3 py-2.5">y = r sin θ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {result.tableRows.map((row) => (
                <tr
                  key={row.theta}
                  className="bg-white/80 hover:bg-slate-50 dark:bg-slate-900/80 dark:hover:bg-slate-800/60"
                >
                  <td className="px-3 py-2 font-bold">{row.theta.toFixed(4)}</td>
                  <td className="px-3 py-2">{((row.theta * 180) / Math.PI).toFixed(1)}°</td>
                  <td className="px-3 py-2 font-semibold text-indigo-700 dark:text-indigo-300">
                    {row.r.toFixed(6)}
                  </td>
                  <td className="px-3 py-2 text-emerald-700 dark:text-emerald-300">
                    {row.x.toFixed(6)}
                  </td>
                  <td className="px-3 py-2 text-emerald-700 dark:text-emerald-300">
                    {row.y.toFixed(6)}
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

