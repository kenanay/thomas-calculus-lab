'use client';

import { useTranslations } from 'next-intl';
import {
  listSpaceVectorModels,
  type SpaceVectorModelId,
  type SpaceVectorResult,
  type Vector3D
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

interface SpaceVectorsStudioProps {
  readonly result: SpaceVectorResult;
  readonly onModelChange: (modelId: SpaceVectorModelId) => void;
  readonly onKChange: (k: number) => void;
  readonly onReset: () => void;
}

export function SpaceVectorsStudio({
  result,
  onModelChange,
  onKChange,
  onReset
}: SpaceVectorsStudioProps) {
  const t = useTranslations('SpaceVectorsLab.studio');
  const models = listSpaceVectorModels();
  const { spec } = result;

  const svgWidth = 680;
  const svgHeight = 360;
  const originX = 320;
  const originY = 250;
  const scale = 22;

  const project3D = (pt: Vector3D) => {
    const px = originX + (pt.y * 0.92 - pt.x * 0.65) * scale;
    const py = originY - (pt.z + pt.x * 0.34 + pt.y * 0.22) * scale;
    return { x: px, y: py };
  };

  const oSvg = project3D({ x: 0, y: 0, z: 0 });
  const xAxisEnd = project3D({ x: 6, y: 0, z: 0 });
  const yAxisEnd = project3D({ x: 0, y: 6, z: 0 });
  const zAxisEnd = project3D({ x: 0, y: 0, z: 7.5 });

  const uSvg = project3D(result.vectorU);
  const kvSvg = project3D(result.scaledV);
  const wSvg = project3D(result.resultantW);
  const unitWSvg = project3D(result.unitW);

  return (
    <section
      aria-labelledby="space-vectors-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="space-vectors-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="space-vectors-reset-btn"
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
                data-testid={`space-vector-model-${item.id}`}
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
            <MathFormula latex={spec.formulaLatex} />
          </div>
        </div>
        <div className="overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('decompositionLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.decompositionLatex} />
          </div>
        </div>
      </div>

      {/* Scalar Multiplier k Slider */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label
            htmlFor="space-vectors-k-slider"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            {t('kLabel')}
          </label>
          <span
            data-testid="space-vectors-k-value"
            className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
          >
            k = {result.k.toFixed(2)}
          </span>
        </div>
        <input
          id="space-vectors-k-slider"
          data-testid="space-vectors-k-slider"
          type="range"
          min={spec.minK}
          max={spec.maxK}
          step={spec.stepK}
          value={result.k}
          onChange={(e) => onKChange(Number(e.target.value))}
          className="mt-3 w-full accent-indigo-600"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
          <span>k_min = {spec.minK.toFixed(2)}</span>
          <span>
            M_uv = ({result.midpointUV.x.toFixed(2)}, {result.midpointUV.y.toFixed(2)},{' '}
            {result.midpointUV.z.toFixed(2)})
          </span>
          <span>k_max = {spec.maxK.toFixed(2)}</span>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.resultantW')}
          </span>
          <p
            data-testid="metric-vector-w"
            className="mt-1 font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300"
          >
            ({result.resultantW.x.toFixed(2)}, {result.resultantW.y.toFixed(2)},{' '}
            {result.resultantW.z.toFixed(2)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            w = u + k·v
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.normW')}
          </span>
          <p
            data-testid="metric-vector-norm-w"
            className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            {result.normW.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            √(w₁² + w₂² + w₃²)
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.unitW')}
          </span>
          <p
            data-testid="metric-vector-unit-w"
            className="mt-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300"
          >
            ({result.unitW.x.toFixed(6)}, {result.unitW.y.toFixed(6)},{' '}
            {result.unitW.z.toFixed(6)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            w / |w| (|w_hat| = 1)
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.normU')}
          </span>
          <p
            data-testid="metric-vector-norm-u"
            className="mt-1 font-mono text-lg font-bold text-rose-700 dark:text-rose-300"
          >
            {result.normU.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            |v| = {result.normV.toFixed(6)}
          </span>
        </div>
      </div>

      {/* Isometric 3D Parallelogram Vector Addition SVG */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendResultantW')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {t('legendVectorsUKV')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-600 dark:bg-amber-400" />
              {t('legendUnitDirection')}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          aria-label={t('chartAriaLabel')}
          data-testid="space-vectors-svg"
          className="h-auto w-full select-none overflow-visible"
        >
          {/* Coordinate Axes */}
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={xAxisEnd.x}
            y2={xAxisEnd.y}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.4}
          />
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={yAxisEnd.x}
            y2={yAxisEnd.y}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.4}
          />
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={zAxisEnd.x}
            y2={zAxisEnd.y}
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth={1.4}
          />

          <text
            x={xAxisEnd.x - 14}
            y={xAxisEnd.y + 12}
            className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-300"
          >
            +x (i)
          </text>
          <text
            x={yAxisEnd.x + 8}
            y={yAxisEnd.y + 4}
            className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-300"
          >
            +y (j)
          </text>
          <text
            x={zAxisEnd.x - 10}
            y={zAxisEnd.y - 8}
            className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-300"
          >
            +z (k)
          </text>

          {/* Parallelogram Dashed Edges */}
          <line
            x1={uSvg.x}
            y1={uSvg.y}
            x2={wSvg.x}
            y2={wSvg.y}
            strokeDasharray="4 3"
            className="stroke-emerald-600/80 dark:stroke-emerald-400/80"
            strokeWidth={1.8}
          />
          <line
            x1={kvSvg.x}
            y1={kvSvg.y}
            x2={wSvg.x}
            y2={wSvg.y}
            strokeDasharray="4 3"
            className="stroke-emerald-600/80 dark:stroke-emerald-400/80"
            strokeWidth={1.8}
          />

          {/* Base Vector u and Scaled Vector k*v */}
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={uSvg.x}
            y2={uSvg.y}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={2.4}
          />
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={kvSvg.x}
            y2={kvSvg.y}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={2.4}
          />

          {/* Resultant Vector w = u + k*v */}
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={wSvg.x}
            y2={wSvg.y}
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth={3}
          />

          {/* Unit Vector w_hat */}
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={unitWSvg.x}
            y2={unitWSvg.y}
            className="stroke-amber-600 dark:stroke-amber-400"
            strokeWidth={3.4}
          />

          {/* Endpoint Markers */}
          <circle
            cx={oSvg.x}
            cy={oSvg.y}
            r={4}
            className="fill-slate-800 dark:fill-slate-200"
          />
          <circle
            cx={uSvg.x}
            cy={uSvg.y}
            r={4.5}
            className="fill-emerald-600 dark:fill-emerald-400"
          />
          <circle
            cx={kvSvg.x}
            cy={kvSvg.y}
            r={4.5}
            className="fill-emerald-600 dark:fill-emerald-400"
          />
          <circle
            cx={unitWSvg.x}
            cy={unitWSvg.y}
            r={4}
            className="fill-amber-600 dark:fill-amber-400"
          />
          <circle
            cx={wSvg.x}
            cy={wSvg.y}
            r={5.5}
            className="fill-indigo-600 stroke-white dark:fill-indigo-400 dark:stroke-slate-900"
            strokeWidth={2}
          />

          <text
            x={wSvg.x + 10}
            y={wSvg.y - 8}
            className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100"
          >
            w({result.resultantW.x.toFixed(1)}, {result.resultantW.y.toFixed(1)},{' '}
            {result.resultantW.z.toFixed(1)})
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
            data-testid="space-vectors-table"
            className="min-w-full divide-y divide-slate-200 text-left font-mono text-xs dark:divide-slate-800"
          >
            <thead className="bg-slate-100/80 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.k')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.resultantW')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.normW')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.unitW')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 bg-white dark:divide-slate-800 dark:bg-slate-950/50">
              {result.tableRows.map((row, idx) => (
                <tr key={`${row.k.toFixed(2)}-${idx}`}>
                  <td className="px-3 py-2 font-semibold text-indigo-700 dark:text-indigo-300">
                    {row.k.toFixed(2)}
                  </td>
                  <td className="px-3 py-2 text-slate-800 dark:text-slate-200">
                    ⟨{row.resultantW.x.toFixed(2)}, {row.resultantW.y.toFixed(2)},{' '}
                    {row.resultantW.z.toFixed(2)}⟩
                  </td>
                  <td className="px-3 py-2 font-semibold text-emerald-700 dark:text-emerald-300">
                    {row.normW.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 font-semibold text-rose-700 dark:text-rose-300">
                    ⟨{row.unitW.x.toFixed(4)}, {row.unitW.y.toFixed(4)},{' '}
                    {row.unitW.z.toFixed(4)}⟩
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
