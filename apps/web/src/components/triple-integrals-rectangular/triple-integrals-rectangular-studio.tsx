'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateTripleIntegralRectangular,
  getTripleRectModel,
  getTripleRectModels,
  type TripleRectModelId,
  type TripleRectSliceAxis
} from '@calculus/math-core';
import { parseLocalizedNumber } from '@calculus/localization';

function roundSvg(val: number): string {
  return val.toFixed(2);
}

function MathBlock({
  tex,
  ariaLabel
}: {
  readonly tex: string;
  readonly ariaLabel: string;
}) {
  return (
    <code
      aria-label={ariaLabel}
      className="block overflow-x-auto font-mono text-xs text-slate-900 dark:text-slate-100"
    >
      {tex}
    </code>
  );
}

const SLICE_AXES: readonly TripleRectSliceAxis[] = ['z', 'y', 'x'];

function isoProject(
  u: number,
  v: number,
  w: number,
  originX: number,
  originY: number,
  scaleXY: number,
  scaleZ: number
): [number, number] {
  const sx = originX + (v - u) * scaleXY * 0.866;
  const sy = originY + (u + v) * scaleXY * 0.5 - w * scaleZ;
  return [sx, sy];
}

function ptsStr(pts: readonly [number, number][]): string {
  return pts.map(([x, y]) => `${roundSvg(x)},${roundSvg(y)}`).join(' ');
}

export function TripleIntegralsRectangularStudio() {
  const t = useTranslations('TripleIntegralsRectangularLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getTripleRectModels(), []);
  const [modelId, setModelId] = useState<TripleRectModelId>(
    'thomas-ex1-tetrahedron-volume'
  );
  const spec = useMemo(() => getTripleRectModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [gridN, setGridN] = useState<number>(6);
  const [sliceAxis, setSliceAxis] = useState<TripleRectSliceAxis>('z');
  const [sliceIndex, setSliceIndex] = useState<number>(1);
  const [coordInput, setCoordInput] = useState<string>(
    locale === 'tr' ? '0,50' : '0.50'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateTripleIntegralRectangular({
        modelId,
        gridN,
        sliceAxis,
        sliceIndex
      }),
    [modelId, gridN, sliceAxis, sliceIndex]
  );

  const axisRange = (
    nextSpec: typeof spec,
    ax: TripleRectSliceAxis
  ): [number, number] => {
    if (ax === 'z') return [nextSpec.zMin, nextSpec.zMax];
    if (ax === 'y') return [nextSpec.yMin, nextSpec.yMax];
    return [nextSpec.xMin, nextSpec.xMax];
  };

  const syncCoordInput = (
    nextSpec: typeof spec,
    ax: TripleRectSliceAxis,
    idx: number,
    n: number
  ) => {
    const [lo, hi] = axisRange(nextSpec, ax);
    const val = lo + ((idx + 0.5) / n) * (hi - lo);
    setCoordInput(
      locale === 'tr' ? val.toFixed(2).replace('.', ',') : val.toFixed(2)
    );
  };

  const handleModelChange = (nextId: TripleRectModelId) => {
    const nextSpec = getTripleRectModel(nextId);
    const nextN =
      nextId === 'thomas-ex3-box-quadratic' || nextId === 'ai-3d-occupancy-dome'
        ? 8
        : 6;
    setModelId(nextId);
    setGridN(nextN);
    setSliceIndex(1);
    syncCoordInput(nextSpec, sliceAxis, 1, nextN);
    setInputError(null);
  };

  const handleAxisChange = (ax: TripleRectSliceAxis) => {
    setSliceAxis(ax);
    syncCoordInput(spec, ax, sliceIndex, gridN);
    setInputError(null);
  };

  const handleGridChange = (nextN: number) => {
    const clampedIdx = Math.min(nextN - 1, sliceIndex);
    setGridN(nextN);
    setSliceIndex(clampedIdx);
    syncCoordInput(spec, sliceAxis, clampedIdx, nextN);
    setInputError(null);
  };

  const handleSliceSlider = (idx: number) => {
    setSliceIndex(idx);
    syncCoordInput(spec, sliceAxis, idx, gridN);
    setInputError(null);
  };

  const handleCoordInputChange = (raw: string) => {
    setCoordInput(raw);
    const [lo, hi] = axisRange(spec, sliceAxis);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    if (parsed.value < lo - 1e-6 || parsed.value > hi + 1e-6) {
      setInputError(
        t('outOfRange', { lo: formatNum(lo, 1), hi: formatNum(hi, 1) })
      );
      return;
    }
    const frac = Math.min(0.999, Math.max(0, (parsed.value - lo) / (hi - lo)));
    const nextIdx = Math.min(gridN - 1, Math.floor(frac * gridN));
    setSliceIndex(nextIdx);
    setInputError(null);
  };

  const handleReset = () => {
    const nextN =
      modelId === 'thomas-ex3-box-quadratic' || modelId === 'ai-3d-occupancy-dome'
        ? 8
        : 6;
    setGridN(nextN);
    setSliceAxis('z');
    setSliceIndex(1);
    syncCoordInput(spec, 'z', 1, nextN);
    setInputError(null);
  };

  // Left SVG: Isometric 3D Voxel Stack
  const svgW = 380;
  const svgH = 300;
  const originX = 190;
  const originY = 178;
  const scaleXY = 112;
  const scaleZ = 112;

  const sortedOccupiedVoxels = useMemo(() => {
    const list = result.voxels.filter((v) => v.occupied);
    list.sort((a, b) => a.i + a.j - (b.i + b.j) || a.k - b.k);
    return list;
  }, [result.voxels]);

  // Bounding wireframe corners
  const p000 = isoProject(0, 0, 0, originX, originY, scaleXY, scaleZ);
  const p100 = isoProject(1, 0, 0, originX, originY, scaleXY, scaleZ);
  const p010 = isoProject(0, 1, 0, originX, originY, scaleXY, scaleZ);
  const p110 = isoProject(1, 1, 0, originX, originY, scaleXY, scaleZ);
  const p001 = isoProject(0, 0, 1, originX, originY, scaleXY, scaleZ);
  const p101 = isoProject(1, 0, 1, originX, originY, scaleXY, scaleZ);
  const p011 = isoProject(0, 1, 1, originX, originY, scaleXY, scaleZ);
  const p111 = isoProject(1, 1, 1, originX, originY, scaleXY, scaleZ);

  // Right SVG: 2D Active Slice Layer Grid
  const padL = 46;
  const padR = 24;
  const padT = 22;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const cellW = plotW / gridN;
  const cellH = plotH / gridN;

  const uAxisLabel = sliceAxis === 'x' ? 'y' : 'x';
  const vAxisLabel = sliceAxis === 'z' ? 'y' : 'z';
  const uMaxVal = sliceAxis === 'x' ? spec.yMax : spec.xMax;
  const vMaxVal = sliceAxis === 'z' ? spec.yMax : spec.zMax;

  return (
    <section
      aria-labelledby="triple-rect-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="triple-rect-studio-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {t('reset')}
        </button>
      </div>

      {/* Model Selector */}
      <div className="mt-5">
        <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t('modelSelectorLabel')}
        </div>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => {
            const active = m.id === modelId;
            return (
              <button
                key={m.id}
                type="button"
                data-testid={`triple-model-${m.id}`}
                aria-pressed={active}
                onClick={() => handleModelChange(m.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-teal-700 bg-teal-50/80 ring-2 ring-teal-500/20 dark:border-teal-400 dark:bg-teal-950/40'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {t(`models.${m.id}.name`)}
                </div>
                <div className="mt-1 font-mono text-[11px] text-teal-800 dark:text-teal-300">
                  {m.shortLabel}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  {t(`models.${m.id}.note`)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Region Bounds & Triple Integral Display */}
      <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/50 md:grid-cols-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('boundsLabel')}
          </div>
          <MathBlock tex={spec.boundsTex} ariaLabel="3D solid region bounds" />
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('integralLabel')}
          </div>
          <MathBlock tex={spec.integralTex} ariaLabel="Iterated triple integral formula" />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/30 lg:grid-cols-12">
        {/* Slice Axis */}
        <div className="lg:col-span-5">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
            {t('sliceAxisLabel')}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {SLICE_AXES.map((ax) => {
              const active = sliceAxis === ax;
              return (
                <button
                  key={ax}
                  type="button"
                  data-testid={`triple-axis-${ax}`}
                  aria-pressed={active}
                  onClick={() => handleAxisChange(ax)}
                  className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-teal-800 bg-teal-800 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {t(`axes.${ax}`)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Voxel Grid Resolution */}
        <div className="lg:col-span-3">
          <label
            htmlFor="triple-grid-slider"
            className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span>{t('gridLabel')}</span>
            <span className="font-mono text-teal-800 dark:text-teal-300">
              {gridN}³ = {gridN * gridN * gridN}
            </span>
          </label>
          <input
            id="triple-grid-slider"
            type="range"
            min={4}
            max={10}
            step={2}
            value={gridN}
            onChange={(e) => handleGridChange(Number(e.target.value))}
            className="mt-3 w-full accent-teal-800"
          />
        </div>

        {/* Active Slice Layer */}
        <div className="lg:col-span-4">
          <label
            htmlFor="triple-slice-slider"
            className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span>{t('sliceSliderLabel', { axis: sliceAxis })}</span>
            <span className="font-mono text-amber-800 dark:text-amber-300">
              #{sliceIndex + 1}/{gridN} ({sliceAxis} = {formatNum(result.sliceCoord, 2)})
            </span>
          </label>
          <input
            id="triple-slice-slider"
            type="range"
            min={0}
            max={gridN - 1}
            step={1}
            value={sliceIndex}
            onChange={(e) => handleSliceSlider(Number(e.target.value))}
            className="mt-3 w-full accent-amber-700"
          />
        </div>

        {/* Localized Coordinate Input */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-3 dark:border-slate-800 lg:col-span-12">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {t('sixOrdersHint')}
          </p>
          <div className="w-44">
            <label
              htmlFor="triple-slice-input"
              className="block text-[11px] font-bold text-slate-600 dark:text-slate-300"
            >
              {t('sliceInputLabel', { axis: sliceAxis })}
            </label>
            <input
              id="triple-slice-input"
              type="text"
              inputMode="decimal"
              value={coordInput}
              onChange={(e) => handleCoordInputChange(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            {inputError && (
              <p
                role="alert"
                className="mt-1 text-[11px] font-semibold text-rose-700 dark:text-rose-400"
              >
                {inputError}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Dual Synchronized Visualizers */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Left: Isometric 3D Voxel Solid */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('voxelSvgTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              ΔV = {formatNum(result.voxelVolume, 4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={t('voxelSvgAria')}
            className="mt-2 h-auto w-full"
          >
            {/* Back bounding box edges */}
            <line
              x1={roundSvg(p000[0])}
              y1={roundSvg(p000[1])}
              x2={roundSvg(p100[0])}
              y2={roundSvg(p100[1])}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1={roundSvg(p000[0])}
              y1={roundSvg(p000[1])}
              x2={roundSvg(p010[0])}
              y2={roundSvg(p010[1])}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1={roundSvg(p000[0])}
              y1={roundSvg(p000[1])}
              x2={roundSvg(p001[0])}
              y2={roundSvg(p001[1])}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Occupied 3D Voxels (back-to-front painter's sort) */}
            {sortedOccupiedVoxels.map((v) => {
              const step = 1 / gridN;
              const u0 = v.i * step;
              const u1 = u0 + step;
              const v0 = v.j * step;
              const v1 = v0 + step;
              const w0 = v.k * step;
              const w1 = w0 + step;

              const isSlice =
                (sliceAxis === 'z' && v.k === sliceIndex) ||
                (sliceAxis === 'y' && v.j === sliceIndex) ||
                (sliceAxis === 'x' && v.i === sliceIndex);

              const a = isoProject(u0, v0, w1, originX, originY, scaleXY, scaleZ);
              const b = isoProject(u1, v0, w1, originX, originY, scaleXY, scaleZ);
              const c = isoProject(u1, v1, w1, originX, originY, scaleXY, scaleZ);
              const d = isoProject(u0, v1, w1, originX, originY, scaleXY, scaleZ);
              const b0 = isoProject(u1, v0, w0, originX, originY, scaleXY, scaleZ);
              const c0 = isoProject(u1, v1, w0, originX, originY, scaleXY, scaleZ);
              const d0 = isoProject(u0, v1, w0, originX, originY, scaleXY, scaleZ);

              const topFill = isSlice
                ? 'rgba(251, 191, 36, 0.94)'
                : 'rgba(56, 189, 248, 0.62)';
              const leftFill = isSlice
                ? 'rgba(217, 119, 6, 0.92)'
                : 'rgba(2, 132, 199, 0.66)';
              const rightFill = isSlice
                ? 'rgba(245, 158, 11, 0.92)'
                : 'rgba(14, 165, 233, 0.56)';
              const strokeCol = isSlice
                ? 'rgba(120, 53, 15, 0.55)'
                : 'rgba(15, 23, 42, 0.22)';

              return (
                <g key={`${v.i}-${v.j}-${v.k}`}>
                  <polygon
                    points={ptsStr([a, b, c, d])}
                    fill={topFill}
                    stroke={strokeCol}
                    strokeWidth="0.6"
                  />
                  <polygon
                    points={ptsStr([b, c, c0, b0])}
                    fill={leftFill}
                    stroke={strokeCol}
                    strokeWidth="0.6"
                  />
                  <polygon
                    points={ptsStr([d, c, c0, d0])}
                    fill={rightFill}
                    stroke={strokeCol}
                    strokeWidth="0.6"
                  />
                </g>
              );
            })}

            {/* Front wireframe edges */}
            <polyline
              points={ptsStr([p100, p110, p010])}
              fill="none"
              stroke="#475569"
              strokeWidth="1"
            />
            <polyline
              points={ptsStr([p001, p101, p111, p011, p001])}
              fill="none"
              stroke="#64748b"
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
            <line
              x1={roundSvg(p110[0])}
              y1={roundSvg(p110[1])}
              x2={roundSvg(p111[0])}
              y2={roundSvg(p111[1])}
              stroke="#64748b"
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />

            {/* Axis Labels */}
            <text
              x={roundSvg(p100[0] - 12)}
              y={roundSvg(p100[1] + 12)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
            >
              x
            </text>
            <text
              x={roundSvg(p010[0] + 8)}
              y={roundSvg(p010[1] + 12)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
            >
              y
            </text>
            <text
              x={roundSvg(p001[0] - 12)}
              y={roundSvg(p001[1] - 4)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
            >
              z
            </text>
          </svg>

          <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-amber-500" />
              {t('legendActiveSlice', { axis: sliceAxis })} ({result.activeSliceOccupiedCount})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-sky-500/80" />
              {t('legendOccupied')} ({result.occupiedVoxels} / {result.totalVoxels})
            </span>
          </div>
        </div>

        {/* Right: 2D Active Cross-Section Slice Grid */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('sliceSvgTitle', {
                axis: sliceAxis,
                coord: formatNum(result.sliceCoord, 2)
              })}
            </h3>
            <span className="font-mono text-[11px] text-indigo-800 dark:text-indigo-300">
              S({sliceAxis}) = {formatNum(result.exactSliceIntegral, 4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={t('sliceSvgAria')}
            className="mt-2 h-auto w-full"
          >
            {result.activeSliceCells.map((cell) => {
              const rx = padL + cell.uIndex * cellW;
              const ry = padT + (gridN - 1 - cell.vIndex) * cellH;
              const norm = Math.min(
                1,
                Math.max(0.2, cell.fieldValue / Math.max(result.maxFieldValue, 1e-6))
              );
              const fill = cell.occupied
                ? `rgba(245, 158, 11, ${(0.25 + norm * 0.65).toFixed(2)})`
                : 'rgba(148, 163, 184, 0.08)';
              return (
                <rect
                  key={`${cell.uIndex}-${cell.vIndex}`}
                  x={roundSvg(rx)}
                  y={roundSvg(ry)}
                  width={roundSvg(cellW)}
                  height={roundSvg(cellH)}
                  fill={fill}
                  stroke={
                    cell.occupied
                      ? 'rgba(120, 53, 15, 0.4)'
                      : 'rgba(148, 163, 184, 0.3)'
                  }
                  strokeWidth={cell.occupied ? '0.9' : '0.5'}
                  strokeDasharray={cell.occupied ? undefined : '2 2'}
                />
              );
            })}

            <line
              x1={roundSvg(padL)}
              y1={roundSvg(padT + plotH)}
              x2={roundSvg(padL + plotW)}
              y2={roundSvg(padT + plotH)}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <line
              x1={roundSvg(padL)}
              y1={roundSvg(padT)}
              x2={roundSvg(padL)}
              y2={roundSvg(padT + plotH)}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <text
              x={roundSvg(padL)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              0
            </text>
            <text
              x={roundSvg(padL + plotW)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              {formatNum(uMaxVal, 1)}
            </text>
            <text
              x={roundSvg(padL + plotW / 2)}
              y={roundSvg(svgH - 6)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
              textAnchor="middle"
            >
              {uAxisLabel}
            </text>
            <text
              x={roundSvg(padL - 8)}
              y={roundSvg(padT + plotH + 3)}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              0
            </text>
            <text
              x={roundSvg(padL - 8)}
              y={roundSvg(padT + 6)}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              {formatNum(vMaxVal, 1)}
            </text>
            <text
              x="14"
              y={roundSvg(padT + plotH / 2)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
              textAnchor="middle"
            >
              {vAxisLabel}
            </text>
          </svg>

          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
            {t('sliceSvgFootnote', {
              voxelSlice: formatNum(result.voxelSliceIntegral, 4),
              exactSlice: formatNum(result.exactSliceIntegral, 4)
            })}
          </p>
        </div>
      </div>

      {/* 4 Live Metric Cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.exactIntegral')}
          </div>
          <div
            data-testid="triple-exact-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {formatNum(result.exactIntegral, 6)}
          </div>
          <div className="mt-1 text-[11px] text-emerald-800 dark:text-emerald-300">
            Vol(D) = {formatNum(result.exactVolume, 4)} | F̄ ={' '}
            {formatNum(result.averageValue, 2)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.voxelSum')}
          </div>
          <div
            data-testid="triple-voxel-value"
            className="mt-1 font-mono text-lg font-extrabold text-teal-800 dark:text-teal-300"
          >
            {formatNum(result.riemannSum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            |S − I| = {formatNum(result.absError, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.occupancy')}
          </div>
          <div
            data-testid="triple-occupancy-value"
            className="mt-1 font-mono text-lg font-extrabold text-indigo-800 dark:text-indigo-300"
          >
            {result.occupiedVoxels} / {result.totalVoxels}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.occupancyPct', {
              pct: formatNum(result.occupancyRatio * 100, 1)
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.sliceIntegral', { axis: sliceAxis })}
          </div>
          <div
            data-testid="triple-slice-value"
            className="mt-1 font-mono text-lg font-extrabold text-amber-800 dark:text-amber-300"
          >
            {formatNum(result.exactSliceIntegral, 4)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            {sliceAxis} = {formatNum(result.sliceCoord, 2)} ({result.activeSliceOccupiedCount}{' '}
            {t('metrics.sliceCells')})
          </div>
        </div>
      </div>

      {/* 4-Row 3D Voxel Refinement Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[640px] border-collapse text-left text-xs">
          <caption className="bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
            {t('table.caption')}
          </caption>
          <thead className="border-y border-slate-200 bg-slate-100/70 text-[11px] uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th className="px-4 py-2.5">{t('table.grid')}</th>
              <th className="px-4 py-2.5">{t('table.occupied')}</th>
              <th className="px-4 py-2.5">{t('table.dV')}</th>
              <th className="px-4 py-2.5">{t('table.occVol')}</th>
              <th className="px-4 py-2.5">{t('table.voxelSum')}</th>
              <th className="px-4 py-2.5">{t('table.absError')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
            {result.convergenceRows.map((row) => (
              <tr
                key={row.gridN}
                className="bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/40"
              >
                <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-slate-100">
                  {row.gridN} × {row.gridN} × {row.gridN}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {row.occupiedVoxels} / {row.totalVoxels}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {formatNum(row.voxelVolume, 5)}
                </td>
                <td className="px-4 py-2.5 text-indigo-800 dark:text-indigo-300">
                  {formatNum(row.occupiedVolume, 6)}
                </td>
                <td className="px-4 py-2.5 font-bold text-teal-800 dark:text-teal-300">
                  {formatNum(row.riemannSum, 6)}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {formatNum(row.absError, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
