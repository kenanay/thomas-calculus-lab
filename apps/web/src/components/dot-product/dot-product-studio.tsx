'use client';

import { useTranslations } from 'next-intl';
import {
  listDotProductModels,
  type DotProductModelId,
  type DotProductResult,
  type Vector3D
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return (
    <code className="font-mono text-xs text-slate-900 dark:text-slate-100">
      {latex}
    </code>
  );
}

interface DotProductStudioProps {
  readonly result: DotProductResult;
  readonly onModelChange: (modelId: DotProductModelId) => void;
  readonly onTChange: (t: number) => void;
  readonly onReset: () => void;
}

const ORIGIN_X = 330;
const ORIGIN_Y = 230;
const SCALE = 22;

const COS_30 = 0.8660254;
const SIN_30 = 0.5;

function projectIso3D(p: Vector3D): { readonly sx: number; readonly sy: number } {
  const sx = ORIGIN_X + (-p.x * COS_30 + p.y * COS_30) * SCALE;
  const sy = ORIGIN_Y + (p.x * SIN_30 + p.y * SIN_30 - p.z) * SCALE;
  return { sx, sy };
}

export function DotProductStudio({
  result,
  onModelChange,
  onTChange,
  onReset
}: DotProductStudioProps) {
  const t = useTranslations('DotProductLab.studio');
  const models = listDotProductModels();
  const { spec } = result;

  const origin2D = projectIso3D({ x: 0, y: 0, z: 0 });
  const xAxisEnd = projectIso3D({ x: 6.5, y: 0, z: 0 });
  const yAxisEnd = projectIso3D({ x: 0, y: 6.5, z: 0 });
  const zAxisEnd = projectIso3D({ x: 0, y: 0, z: 6.5 });

  const tipU = projectIso3D(result.vectorU);
  const tipV = projectIso3D(result.vectorV);
  const tipP = projectIso3D(result.projectionP);

  const floorU = projectIso3D({
    x: result.vectorU.x,
    y: result.vectorU.y,
    z: 0
  });
  const floorV = projectIso3D({
    x: result.vectorV.x,
    y: result.vectorV.y,
    z: 0
  });

  // Extended line along vector v for projection reference
  const lineVNeg = projectIso3D({
    x: -0.6 * result.vectorV.x,
    y: -0.6 * result.vectorV.y,
    z: -0.6 * result.vectorV.z
  });
  const lineVPos = projectIso3D({
    x: 1.45 * result.vectorV.x,
    y: 1.45 * result.vectorV.y,
    z: 1.45 * result.vectorV.z
  });

  return (
    <section
      aria-labelledby="dot-product-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="dot-product-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="dot-product-reset-btn"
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
                data-testid={`dot-product-model-${item.id}`}
                aria-pressed={isSelected}
                onClick={() => onModelChange(item.id)}
                className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/90 text-indigo-950 shadow-2xs dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-100'
                    : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:border-slate-700'
                }`}
              >
                <span className="text-xs font-bold">
                  {t(`models.${item.id}.title`)}
                </span>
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
            {t('projectionLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.projectionLatex} />
          </div>
        </div>
      </div>

      {/* Parameter t (u_z) Slider */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label
            htmlFor="dot-product-t-slider"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            {t('tLabel')}
          </label>
          <span
            data-testid="dot-product-t-value"
            className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
          >
            t = {result.t.toFixed(2)}
          </span>
        </div>
        <input
          id="dot-product-t-slider"
          data-testid="dot-product-t-slider"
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
          <span>
            u(t) = ({result.vectorU.x.toFixed(2)}, {result.vectorU.y.toFixed(2)},{' '}
            {result.vectorU.z.toFixed(2)}) ·{' '}
            {t(`regimes.${result.angleRegime}`)}
          </span>
          <span>t_max = {spec.maxT.toFixed(2)}</span>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.dotProduct')}
          </span>
          <p
            data-testid="metric-dot-product"
            className="mt-1 font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300"
          >
            {result.dotProduct.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            u₁v₁ + u₂v₂ + u₃v₃
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.angleDegrees')}
          </span>
          <p
            data-testid="metric-dot-angle"
            className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            {result.angleDegrees.toFixed(6)}°
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            cos(θ) = {result.cosineTheta.toFixed(6)}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.scalarComp')}
          </span>
          <p
            data-testid="metric-dot-comp"
            className="mt-1 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300"
          >
            {result.scalarComp.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            comp_v(u) = (u·v)/|v|
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.projectionP')}
          </span>
          <p
            data-testid="metric-dot-proj"
            className="mt-1 font-mono text-sm font-bold text-rose-700 dark:text-rose-300"
          >
            ({result.projectionP.x.toFixed(2)}, {result.projectionP.y.toFixed(2)},{' '}
            {result.projectionP.z.toFixed(2)})
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            |n| = |u - p| = {result.normN.toFixed(4)}
          </span>
        </div>
      </div>

      {/* Isometric 3D Dot Product & Orthogonal Projection SVG */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendVectorsUV')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-600 dark:bg-rose-400" />
              {t('legendProjectionP')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {t('legendOrthogonalN')}
            </span>
          </div>
        </div>

        <svg
          data-testid="dot-product-svg"
          viewBox="0 0 660 400"
          role="img"
          aria-label={t('chartAriaLabel')}
          className="h-auto w-full rounded-xl bg-white dark:bg-slate-900"
        >
          <defs>
            <marker
              id="arrow-u-dot"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-600 dark:fill-indigo-400" />
            </marker>
            <marker
              id="arrow-v-dot"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-600 dark:fill-sky-400" />
            </marker>
            <marker
              id="arrow-p-dot"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-rose-600 dark:fill-rose-400" />
            </marker>
            <marker
              id="arrow-n-dot"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-emerald-600 dark:fill-emerald-400" />
            </marker>
          </defs>

          {/* xy-plane grid lines (z = 0) */}
          {[-4, -2, 0, 2, 4].map((gridVal) => {
            const pStartX = projectIso3D({ x: gridVal, y: -4, z: 0 });
            const pEndX = projectIso3D({ x: gridVal, y: 4, z: 0 });
            const pStartY = projectIso3D({ x: -4, y: gridVal, z: 0 });
            const pEndY = projectIso3D({ x: 4, y: gridVal, z: 0 });
            return (
              <g
                key={gridVal}
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth={1}
              >
                <line
                  x1={pStartX.sx}
                  y1={pStartX.sy}
                  x2={pEndX.sx}
                  y2={pEndX.sy}
                />
                <line
                  x1={pStartY.sx}
                  y1={pStartY.sy}
                  x2={pEndY.sx}
                  y2={pEndY.sy}
                />
              </g>
            );
          })}

          {/* Coordinate Axes +x, +y, +z */}
          <g
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.6}
          >
            <line
              x1={origin2D.sx}
              y1={origin2D.sy}
              x2={xAxisEnd.sx}
              y2={xAxisEnd.sy}
            />
            <line
              x1={origin2D.sx}
              y1={origin2D.sy}
              x2={yAxisEnd.sx}
              y2={yAxisEnd.sy}
            />
            <line
              x1={origin2D.sx}
              y1={origin2D.sy}
              x2={zAxisEnd.sx}
              y2={zAxisEnd.sy}
            />
          </g>

          <text
            x={xAxisEnd.sx - 18}
            y={xAxisEnd.sy + 14}
            className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-300"
          >
            +x
          </text>
          <text
            x={yAxisEnd.sx + 8}
            y={yAxisEnd.sy + 14}
            className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-300"
          >
            +y
          </text>
          <text
            x={zAxisEnd.sx + 8}
            y={zAxisEnd.sy + 4}
            className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-300"
          >
            +z
          </text>

          {/* Vertical drop pillars to xy-plane */}
          <g
            className="stroke-slate-400/70 dark:stroke-slate-600"
            strokeDasharray="3 3"
            strokeWidth={1.2}
          >
            <line x1={tipU.sx} y1={tipU.sy} x2={floorU.sx} y2={floorU.sy} />
            <line x1={tipV.sx} y1={tipV.sy} x2={floorV.sx} y2={floorV.sy} />
          </g>

          {/* Extended reference line along v */}
          <line
            x1={lineVNeg.sx}
            y1={lineVNeg.sy}
            x2={lineVPos.sx}
            y2={lineVPos.sy}
            className="stroke-sky-400/60 dark:stroke-sky-700"
            strokeDasharray="5 4"
            strokeWidth={1.5}
          />

          {/* Target vector v */}
          <line
            x1={origin2D.sx}
            y1={origin2D.sy}
            x2={tipV.sx}
            y2={tipV.sy}
            markerEnd="url(#arrow-v-dot)"
            className="stroke-sky-600 dark:stroke-sky-400"
            strokeWidth={2.4}
          />

          {/* Query vector u(t) */}
          <line
            x1={origin2D.sx}
            y1={origin2D.sy}
            x2={tipU.sx}
            y2={tipU.sy}
            markerEnd="url(#arrow-u-dot)"
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth={2.8}
          />

          {/* Projection vector p = proj_v(u) */}
          <line
            x1={origin2D.sx}
            y1={origin2D.sy}
            x2={tipP.sx}
            y2={tipP.sy}
            markerEnd="url(#arrow-p-dot)"
            className="stroke-rose-600 dark:stroke-rose-400"
            strokeWidth={3.2}
          />

          {/* Orthogonal drop vector n = u - p */}
          <line
            x1={tipP.sx}
            y1={tipP.sy}
            x2={tipU.sx}
            y2={tipU.sy}
            markerEnd="url(#arrow-n-dot)"
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeDasharray="5 3"
            strokeWidth={2.2}
          />

          {/* Labels */}
          <text
            x={tipU.sx - 12}
            y={tipU.sy - 10}
            className="fill-indigo-800 font-mono text-[11px] font-bold dark:fill-indigo-200"
          >
            u(t) = ⟨{result.vectorU.x}, {result.vectorU.y},{' '}
            {result.vectorU.z.toFixed(1)}⟩
          </text>
          <text
            x={tipV.sx + 8}
            y={tipV.sy - 6}
            className="fill-sky-800 font-mono text-[11px] font-bold dark:fill-sky-200"
          >
            v = ⟨{result.vectorV.x}, {result.vectorV.y}, {result.vectorV.z}⟩
          </text>
          <text
            x={tipP.sx + 8}
            y={tipP.sy + 14}
            className="fill-rose-700 font-mono text-[11px] font-bold dark:fill-rose-300"
          >
            p = proj_v(u)
          </text>
          <text
            x={(tipP.sx + tipU.sx) / 2 + 8}
            y={(tipP.sy + tipU.sy) / 2}
            className="fill-emerald-700 font-mono text-[11px] font-bold dark:fill-emerald-300"
          >
            n ⊥ v
          </text>
        </svg>
      </div>

      {/* Accessible Data Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table
          data-testid="dot-product-table"
          className="w-full text-left text-xs text-slate-700 dark:text-slate-200"
        >
          <caption className="bg-slate-100/90 px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
            {t('tableTitle')}
          </caption>
          <thead className="border-b border-slate-200 bg-slate-50/90 text-[11px] uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
            <tr>
              <th scope="col" className="px-4 py-2.5">
                {t('tableCols.t')}
              </th>
              <th scope="col" className="px-4 py-2.5">
                {t('tableCols.dotProduct')}
              </th>
              <th scope="col" className="px-4 py-2.5">
                {t('tableCols.cosineAngle')}
              </th>
              <th scope="col" className="px-4 py-2.5">
                {t('tableCols.scalarComp')}
              </th>
              <th scope="col" className="px-4 py-2.5">
                {t('tableCols.projectionP')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
            {result.samples.map((row) => {
              const isCurrent = Math.abs(row.t - result.t) < 1e-6;
              return (
                <tr
                  key={row.t}
                  className={
                    isCurrent
                      ? 'bg-indigo-50/80 font-bold text-indigo-950 dark:bg-indigo-950/50 dark:text-indigo-100'
                      : 'bg-white dark:bg-slate-900/40'
                  }
                >
                  <td className="px-4 py-2">{row.t.toFixed(2)}</td>
                  <td className="px-4 py-2">{row.dotProduct.toFixed(6)}</td>
                  <td className="px-4 py-2">
                    {row.cosineTheta.toFixed(6)} ({row.angleDegrees.toFixed(2)}°)
                  </td>
                  <td className="px-4 py-2">{row.scalarComp.toFixed(6)}</td>
                  <td className="px-4 py-2">
                    ({row.projectionP.x.toFixed(2)},{' '}
                    {row.projectionP.y.toFixed(2)},{' '}
                    {row.projectionP.z.toFixed(2)})
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
