'use client';

import { useTranslations } from 'next-intl';
import {
  listSpaceCoordinateModels,
  type Point3D,
  type SpaceCoordinateModelId,
  type SpaceCoordinateResult
} from '@calculus/math-core';

function MathFormula({ latex }: { readonly latex: string }) {
  return <code className="font-mono text-xs text-slate-900 dark:text-slate-100">{latex}</code>;
}

interface SpaceCoordinatesStudioProps {
  readonly result: SpaceCoordinateResult;
  readonly onModelChange: (modelId: SpaceCoordinateModelId) => void;
  readonly onZChange: (z: number) => void;
  readonly onReset: () => void;
}

export function SpaceCoordinatesStudio({
  result,
  onModelChange,
  onZChange,
  onReset
}: SpaceCoordinatesStudioProps) {
  const t = useTranslations('SpaceCoordinatesLab.studio');
  const models = listSpaceCoordinateModels();
  const { spec } = result;

  const svgWidth = 680;
  const svgHeight = 360;
  const originX = 330;
  const originY = 235;
  const scale = 28;

  // Isometric right-hand R^3 projection:
  // +x goes forward-left, +y goes right, +z goes straight up
  const project3D = (pt: Point3D) => {
    const px = originX + (pt.y * 0.92 - pt.x * 0.65) * scale;
    const py = originY - (pt.z + pt.x * 0.34 + pt.y * 0.22) * scale;
    return { x: px, y: py };
  };

  const oSvg = project3D({ x: 0, y: 0, z: 0 });
  const xAxisEnd = project3D({ x: 5.2, y: 0, z: 0 });
  const yAxisEnd = project3D({ x: 0, y: 5.2, z: 0 });
  const zAxisEnd = project3D({ x: 0, y: 0, z: 5.5 });

  const p1Svg = project3D(result.referencePoint);
  const p2Svg = project3D(result.queryPoint);
  const p2FloorSvg = project3D({
    x: result.queryPoint.x,
    y: result.queryPoint.y,
    z: 0
  });
  const p1FloorSvg = project3D({
    x: result.referencePoint.x,
    y: result.referencePoint.y,
    z: 0
  });
  const midSvg = project3D(result.midpoint);

  // Build slice circle polygon on horizontal plane z = result.z around referencePoint (x0, y0)
  const slicePoints: string[] = [];
  if (result.sliceRadius > 0) {
    const segs = 48;
    for (let i = 0; i <= segs; i += 1) {
      const ang = (2 * Math.PI * i) / segs;
      const cx =
        result.referencePoint.x + result.sliceRadius * Math.cos(ang);
      const cy =
        result.referencePoint.y + result.sliceRadius * Math.sin(ang);
      const proj = project3D({ x: cx, y: cy, z: result.z });
      slicePoints.push(`${proj.x.toFixed(1)},${proj.y.toFixed(1)}`);
    }
  }

  return (
    <section
      aria-labelledby="space-coordinates-studio-title"
      className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="space-coordinates-studio-title"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <button
          type="button"
          onClick={onReset}
          data-testid="space-coordinates-reset-btn"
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
                data-testid={`space-coord-model-${item.id}`}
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
            {t('geometryLabel')}
          </span>
          <div className="mt-1">
            <MathFormula latex={spec.geometrySummaryLatex} />
          </div>
        </div>
      </div>

      {/* Elevation z Slider */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <label
            htmlFor="space-coordinates-z-slider"
            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
          >
            {t('zLabel')}
          </label>
          <span
            data-testid="space-coordinates-z-value"
            className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200"
          >
            z = {result.z.toFixed(2)}
          </span>
        </div>
        <input
          id="space-coordinates-z-slider"
          data-testid="space-coordinates-z-slider"
          type="range"
          min={spec.minZ}
          max={spec.maxZ}
          step={spec.stepZ}
          value={result.z}
          onChange={(e) => onZChange(Number(e.target.value))}
          className="mt-3 w-full accent-indigo-600"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
          <span>z_min = {spec.minZ.toFixed(2)}</span>
          <span>
            M = ({result.midpoint.x.toFixed(2)}, {result.midpoint.y.toFixed(2)},{' '}
            {result.midpoint.z.toFixed(2)})
          </span>
          <span>z_max = {spec.maxZ.toFixed(2)}</span>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.distance3D')}
          </span>
          <p
            data-testid="metric-space-dist3d"
            className="mt-1 font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300"
          >
            {result.distance3D.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            P₁({result.referencePoint.x}, {result.referencePoint.y}, {result.referencePoint.z}) → P₂(
            {result.queryPoint.x}, {result.queryPoint.y}, {result.queryPoint.z.toFixed(2)})
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.planarXY')}
          </span>
          <p
            data-testid="metric-space-planar-xy"
            className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            {result.planarDistanceXY.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            √(Δx² + Δy²) (xy-plane)
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.zAxisDist')}
          </span>
          <p
            data-testid="metric-space-zaxis"
            className="mt-1 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300"
          >
            {result.zAxisDistance.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            d(P₂, z-axis) = √(x₂² + y₂²)
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {t('metrics.sliceRadius')}
          </span>
          <p
            data-testid="metric-space-slice-radius"
            className="mt-1 font-mono text-lg font-bold text-rose-700 dark:text-rose-300"
          >
            {result.sliceRadius.toFixed(6)}
          </p>
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            a = {result.sphereRadiusA.toFixed(6)}
          </span>
        </div>
      </div>

      {/* Isometric 3D Coordinate & Sphere SVG Visualization */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {t('chartTitle')}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              {t('legendChord3D')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {t('legendFloorProjection')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-600 dark:bg-amber-400" />
              {t('legendSphereSlice')}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          aria-label={t('chartAriaLabel')}
          data-testid="space-coordinates-svg"
          className="h-auto w-full select-none overflow-visible"
        >
          {/* Right-Hand Coordinate Axes (x, y, z) */}
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={xAxisEnd.x}
            y2={xAxisEnd.y}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.6}
          />
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={yAxisEnd.x}
            y2={yAxisEnd.y}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.6}
          />
          <line
            x1={oSvg.x}
            y1={oSvg.y}
            x2={zAxisEnd.x}
            y2={zAxisEnd.y}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1.6}
          />

          {/* Axis Labels */}
          <text
            x={xAxisEnd.x - 14}
            y={xAxisEnd.y + 12}
            className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-300"
          >
            +x
          </text>
          <text
            x={yAxisEnd.x + 8}
            y={yAxisEnd.y + 4}
            className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-300"
          >
            +y
          </text>
          <text
            x={zAxisEnd.x - 6}
            y={zAxisEnd.y - 8}
            className="fill-slate-700 font-mono text-xs font-bold dark:fill-slate-300"
          >
            +z
          </text>

          {/* Horizontal Sphere Cross-Section at z */}
          {slicePoints.length > 0 && (
            <polygon
              points={slicePoints.join(' ')}
              className="fill-amber-500/15 stroke-amber-600 dark:fill-amber-400/15 dark:stroke-amber-400"
              strokeWidth={2}
              strokeDasharray="4 3"
            />
          )}

          {/* Vertical Drop Pillars to xy-plane (z=0) */}
          <line
            x1={p1Svg.x}
            y1={p1Svg.y}
            x2={p1FloorSvg.x}
            y2={p1FloorSvg.y}
            strokeDasharray="3 3"
            className="stroke-emerald-600/80 dark:stroke-emerald-400/80"
            strokeWidth={1.5}
          />
          <line
            x1={p2Svg.x}
            y1={p2Svg.y}
            x2={p2FloorSvg.x}
            y2={p2FloorSvg.y}
            strokeDasharray="3 3"
            className="stroke-emerald-600/80 dark:stroke-emerald-400/80"
            strokeWidth={1.5}
          />

          {/* Planar Projection Chord on xy-plane */}
          <line
            x1={p1FloorSvg.x}
            y1={p1FloorSvg.y}
            x2={p2FloorSvg.x}
            y2={p2FloorSvg.y}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth={2}
          />

          {/* 3D Distance Segment P1 -> P2 */}
          <line
            x1={p1Svg.x}
            y1={p1Svg.y}
            x2={p2Svg.x}
            y2={p2Svg.y}
            className="stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth={2.8}
          />

          {/* Reference Point P1 / Center C */}
          <circle
            cx={p1Svg.x}
            cy={p1Svg.y}
            r={5}
            className="fill-rose-600 dark:fill-rose-400"
          />

          {/* Midpoint M */}
          <circle
            cx={midSvg.x}
            cy={midSvg.y}
            r={3.8}
            className="fill-amber-600 dark:fill-amber-400"
          />

          {/* Active Query Point P2(x, y, z) */}
          <circle
            cx={p2Svg.x}
            cy={p2Svg.y}
            r={5.5}
            className="fill-indigo-600 stroke-white dark:fill-indigo-400 dark:stroke-slate-900"
            strokeWidth={2}
          />

          <text
            x={p2Svg.x + 10}
            y={p2Svg.y - 8}
            className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100"
          >
            P₂({result.queryPoint.x}, {result.queryPoint.y}, {result.queryPoint.z.toFixed(2)})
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
            data-testid="space-coordinates-table"
            className="min-w-full divide-y divide-slate-200 text-left font-mono text-xs dark:divide-slate-800"
          >
            <thead className="bg-slate-100/80 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.z')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.point')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.dist3D')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.planarXY')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.zAxisDist')}
                </th>
                <th scope="col" className="px-3 py-2.5 font-semibold">
                  {t('tableCols.sliceRadius')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 bg-white dark:divide-slate-800 dark:bg-slate-950/50">
              {result.tableRows.map((row, idx) => (
                <tr key={`${row.z.toFixed(2)}-${idx}`}>
                  <td className="px-3 py-2 font-semibold text-indigo-700 dark:text-indigo-300">
                    {row.z.toFixed(2)}
                  </td>
                  <td className="px-3 py-2 text-slate-800 dark:text-slate-200">
                    ({row.queryPoint.x}, {row.queryPoint.y}, {row.z.toFixed(2)})
                  </td>
                  <td className="px-3 py-2 font-semibold text-emerald-700 dark:text-emerald-300">
                    {row.distance3D.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                    {row.planarDistanceXY.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                    {row.zAxisDistance.toFixed(4)}
                  </td>
                  <td className="px-3 py-2 font-semibold text-rose-700 dark:text-rose-300">
                    {row.sliceRadius.toFixed(4)}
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
