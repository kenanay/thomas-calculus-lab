'use client';

import { useTranslations } from 'next-intl';
import {
  listPolarConicModels,
  type PolarConicModelId,
  type PolarConicResult
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

interface PolarConicsStudioProps {
  readonly result: PolarConicResult;
  readonly onModelChange: (modelId: PolarConicModelId) => void;
  readonly onThetaChange: (theta: number) => void;
  readonly onReset: () => void;
}

export function PolarConicsStudio({
  result,
  onModelChange,
  onThetaChange,
  onReset
}: PolarConicsStudioProps) {
  const t = useTranslations('PolarConicsLab.studio');
  const models = listPolarConicModels();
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

  const orbitPathStr = result.orbitSamples
    .map((pt) => `${toSvgX(pt.x).toFixed(1)},${toSvgY(pt.y).toFixed(1)}`)
    .join(' L ');

  const curSvgX = toSvgX(result.position.x);
  const curSvgY = toSvgY(result.position.y);
  const poleSvgX = toSvgX(0);
  const poleSvgY = toSvgY(0);
  const dirSvgX = toSvgX(spec.directrixK);
  const periSvgX = toSvgX(spec.perihelionRMin);
  const periSvgY = toSvgY(0);
  const aphSvgX =
    spec.aphelionRMax !== null ? toSvgX(-spec.aphelionRMax) : null;
  const aphSvgY = spec.aphelionRMax !== null ? toSvgY(0) : null;

  return (
    <section
      aria-labelledby="polar-conics-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="polar-conics-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="polar-conics-reset-btn"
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
                data-testid={`polar-conic-model-${item.id}`}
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
            <MathFormula latex={spec.polarFormulaLatex} />
          </div>
        </div>
        <div className="overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('parametersLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.orbitParametersLatex} />
          </div>
        </div>
      </div>

      {/* Polar Angle Theta Slider */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label
            htmlFor="polar-conics-theta-slider"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            {t('thetaLabel')}
          </label>
          <span
            data-testid="polar-conics-theta-value"
            className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
          >
            θ = {result.theta.toFixed(2)} rad
          </span>
        </div>
        <input
          id="polar-conics-theta-slider"
          data-testid="polar-conics-theta-slider"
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
          <span>PF / PD = e = {result.focusDirectrixRatio.toFixed(6)}</span>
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
            data-testid="metric-polar-conic-r"
            className="mt-1 font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300"
          >
            {result.r.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            PD = {result.pdDirectrix.toFixed(6)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.pointXY')}
          </span>
          <p
            data-testid="metric-polar-conic-xy"
            className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-slate-100"
          >
            ({result.position.x.toFixed(6)}, {result.position.y.toFixed(6)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            P(r cos θ, r sin θ)
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.ratioE')}
          </span>
          <p
            data-testid="metric-polar-conic-ratio"
            className="mt-1 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300"
          >
            {result.focusDirectrixRatio.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            e = {result.eccentricity.toFixed(2)} (x = {spec.directrixK})
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.apsides')}
          </span>
          <p
            data-testid="metric-polar-conic-perihelion"
            className="mt-1 font-mono text-lg font-bold text-rose-700 dark:text-rose-300"
          >
            {result.perihelionRMin.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {result.aphelionRMax !== null
              ? `r_max = ${result.aphelionRMax.toFixed(6)}`
              : 'r_max = ∞ (open orbit)'}
          </span>
        </div>
      </div>

      {/* Polar Conic SVG Visualization */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendOrbitCurve')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {t('legendFocalRadius')}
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
          data-testid="polar-conics-svg"
          className="h-auto w-full select-none overflow-visible"
        >
          {/* Coordinate Axes */}
          <line
            x1={padX}
            y1={poleSvgY}
            x2={svgWidth - padX}
            y2={poleSvgY}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.2}
          />
          <line
            x1={poleSvgX}
            y1={padY}
            x2={poleSvgX}
            y2={svgHeight - padY}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.2}
          />

          {/* Directrix Line x = k */}
          {spec.directrixK >= xMin && spec.directrixK <= xMax && (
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

          {/* Polar Conic Orbit Curve */}
          <path
            d={`M ${orbitPathStr}`}
            fill="none"
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth={2.8}
          />

          {/* Focal Radius r(θ) from Pole (0,0) to P(r, θ) */}
          <line
            x1={poleSvgX}
            y1={poleSvgY}
            x2={curSvgX}
            y2={curSvgY}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={2.2}
          />

          {/* Perihelion and Aphelion Markers */}
          <circle
            cx={periSvgX}
            cy={periSvgY}
            r={3.8}
            className="fill-emerald-600 dark:fill-emerald-400"
          />
          {aphSvgX !== null && aphSvgY !== null && (
            <circle
              cx={aphSvgX}
              cy={aphSvgY}
              r={3.8}
              className="fill-amber-600 dark:fill-amber-400"
            />
          )}

          {/* Focus at the Pole F(0, 0) */}
          <circle
            cx={poleSvgX}
            cy={poleSvgY}
            r={5}
            className="fill-rose-600 dark:fill-rose-400"
          />

          {/* Active Orbit Point P(r, θ) */}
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
            P(r={result.r.toFixed(2)}, θ={result.theta.toFixed(2)})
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
            data-testid="polar-conics-table"
            className="min-w-full divide-y divide-slate-200 text-left font-mono text-xs dark:divide-slate-800"
          >
            <thead className="bg-slate-100/80 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.theta')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.r')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.x')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.y')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.pd')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.ratio')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 bg-white dark:divide-slate-800 dark:bg-slate-950/50">
              {result.tableRows.map((row) => (
                <tr key={row.theta.toFixed(4)}>
                  <td className="px-3 py-2 font-semibold text-indigo-700 dark:text-indigo-300">
                    {row.theta.toFixed(2)}
                  </td>
                  <td className="px-3 py-2 font-semibold text-emerald-700 dark:text-emerald-300">
                    {row.r.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 text-slate-800 dark:text-slate-200">
                    {row.x.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 text-slate-800 dark:text-slate-200">
                    {row.y.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-400">
                    {row.pdDirectrix.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 font-semibold text-rose-700 dark:text-rose-300">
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
