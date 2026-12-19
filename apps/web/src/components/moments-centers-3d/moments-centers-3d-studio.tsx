'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  computeExactMoments3D,
  evaluateMomentsCenters3D,
  getMoments3DModel,
  getMoments3DModels,
  type Moments3DModelId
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

function isoProj(
  u: number,
  v: number,
  w: number,
  ox: number,
  oy: number,
  sXY: number,
  sZ: number
): [number, number] {
  return [
    ox + (v - u) * sXY * 0.866,
    oy + (u + v) * sXY * 0.5 - w * sZ
  ];
}

function ptsStr(pts: readonly [number, number][]): string {
  return pts.map(([x, y]) => `${roundSvg(x)},${roundSvg(y)}`).join(' ');
}

function densityColor(density: number, maxD: number): {
  readonly top: string;
  readonly left: string;
  readonly right: string;
} {
  const ratio = Math.min(1, Math.max(0, (density - 1) / Math.max(maxD - 1, 0.25)));
  const r = Math.round(56 + ratio * 184);
  const g = Math.round(189 - ratio * 120);
  const b = Math.round(248 - ratio * 210);
  return {
    top: `rgba(${r}, ${g}, ${b}, 0.52)`,
    left: `rgba(${Math.max(0, r - 35)}, ${Math.max(0, g - 35)}, ${Math.max(0, b - 35)}, 0.56)`,
    right: `rgba(${Math.max(0, r - 18)}, ${Math.max(0, g - 18)}, ${Math.max(0, b - 18)}, 0.48)`
  };
}

export function MomentsCenters3DStudio() {
  const t = useTranslations('MomentsCenters3DLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getMoments3DModels(), []);
  const [modelId, setModelId] = useState<Moments3DModelId>(
    'thomas-ex1-cube-z-gradient'
  );
  const spec = useMemo(() => getMoments3DModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [alpha, setAlpha] = useState<number>(2);
  const [alphaInput, setAlphaInput] = useState<string>(
    locale === 'tr' ? '2,00' : '2.00'
  );
  const [gridN, setGridN] = useState<number>(6);
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateMomentsCenters3D({
        modelId,
        alpha,
        gridN
      }),
    [modelId, alpha, gridN]
  );

  const syncAlphaInput = (nextA: number) => {
    setAlphaInput(
      locale === 'tr' ? nextA.toFixed(2).replace('.', ',') : nextA.toFixed(2)
    );
  };

  const handleModelChange = (nextId: Moments3DModelId) => {
    setModelId(nextId);
    setAlpha(2);
    syncAlphaInput(2);
    setInputError(null);
  };

  const handleAlphaSlider = (nextA: number) => {
    setAlpha(nextA);
    syncAlphaInput(nextA);
    setInputError(null);
  };

  const handleAlphaInputChange = (raw: string) => {
    setAlphaInput(raw);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    if (parsed.value < 0 || parsed.value > 4) {
      setInputError(t('outOfRange'));
      return;
    }
    setAlpha(parsed.value);
    setInputError(null);
  };

  const handleReset = () => {
    setAlpha(2);
    syncAlphaInput(2);
    setGridN(6);
    setInputError(null);
  };

  // Left SVG: Isometric 3D Solid with Density Shading + Centroid vs Center of Mass
  const svgW = 380;
  const svgH = 300;
  const ox = 190;
  const oy = 180;
  const sXY = 110;
  const sZ = 110;

  const sortedVoxels = useMemo(() => {
    const list = result.voxels.filter((v) => v.occupied);
    list.sort((a, b) => a.i + a.j - (b.i + b.j) || a.k - b.k);
    return list;
  }, [result.voxels]);

  const toNorm = (x: number, y: number, z: number): [number, number, number] => [
    (x - spec.xMin) / (spec.xMax - spec.xMin),
    (y - spec.yMin) / (spec.yMax - spec.yMin),
    (z - spec.zMin) / (spec.zMax - spec.zMin)
  ];

  const [cu, cv, cw] = toNorm(result.centroidX, result.centroidY, result.centroidZ);
  const [mu, mv, mw] = toNorm(result.exactXBar, result.exactYBar, result.exactZBar);
  const centroidPt = isoProj(cu, cv, cw, ox, oy, sXY, sZ);
  const comPt = isoProj(mu, mv, mw, ox, oy, sXY, sZ);
  const comFloorPt = isoProj(mu, mv, 0, ox, oy, sXY, sZ);

  const p000 = isoProj(0, 0, 0, ox, oy, sXY, sZ);
  const p100 = isoProj(1, 0, 0, ox, oy, sXY, sZ);
  const p010 = isoProj(0, 1, 0, ox, oy, sXY, sZ);
  const p110 = isoProj(1, 1, 0, ox, oy, sXY, sZ);
  const p001 = isoProj(0, 0, 1, ox, oy, sXY, sZ);

  // Right SVG: Center of Mass Coordinates (x̄, ȳ, z̄) vs alpha ∈ [0, 4]
  const padL = 46;
  const padR = 22;
  const padT = 22;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const yAxisMax = spec.zMax;

  const trajectory = useMemo(() => {
    const steps = 40;
    const xPts: string[] = [];
    const yPts: string[] = [];
    const zPts: string[] = [];
    const toX = (a: number) => padL + (a / 4) * plotW;
    const toY = (val: number) => padT + plotH - (val / yAxisMax) * plotH;

    for (let k = 0; k <= steps; k += 1) {
      const a = (k / steps) * 4;
      const m = computeExactMoments3D(modelId, a);
      const cmd = k === 0 ? 'M' : 'L';
      xPts.push(`${cmd} ${roundSvg(toX(a))} ${roundSvg(toY(m.xBar))}`);
      yPts.push(`${cmd} ${roundSvg(toX(a))} ${roundSvg(toY(m.yBar))}`);
      zPts.push(`${cmd} ${roundSvg(toX(a))} ${roundSvg(toY(m.zBar))}`);
    }
    return {
      xPath: xPts.join(' '),
      yPath: yPts.join(' '),
      zPath: zPts.join(' ')
    };
  }, [modelId, padL, padT, plotW, plotH, yAxisMax]);

  const activeAlphaX = padL + (alpha / 4) * plotW;
  const activeXBarY = padT + plotH - (result.exactXBar / yAxisMax) * plotH;
  const activeYBarY = padT + plotH - (result.exactYBar / yAxisMax) * plotH;
  const activeZBarY = padT + plotH - (result.exactZBar / yAxisMax) * plotH;

  return (
    <section
      aria-labelledby="moments-3d-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
            {t('badge')}
          </span>
          <h2
            id="moments-3d-studio-heading"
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
                data-testid={`moments3d-model-${m.id}`}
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

      {/* Density & Domain Strip */}
      <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/50 md:grid-cols-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('densityLabel')}
          </div>
          <MathBlock tex={spec.densityTex} ariaLabel="3D density function formula" />
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('domainLabel')}
          </div>
          <MathBlock tex={spec.domainTex} ariaLabel="3D solid domain bounds" />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/30 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <label
            htmlFor="moments3d-alpha-slider"
            className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span>{t('alphaSliderLabel')}</span>
            <span className="font-mono text-rose-700 dark:text-rose-400">
              α = {formatNum(alpha, 2)}
            </span>
          </label>
          <input
            id="moments3d-alpha-slider"
            type="range"
            min={0}
            max={4}
            step={0.1}
            value={alpha}
            onChange={(e) => handleAlphaSlider(Number(e.target.value))}
            className="mt-2.5 w-full accent-rose-700"
          />
          <div className="mt-1 flex justify-between text-[10px] text-slate-500 dark:text-slate-400">
            <span>α = 0 ({t('uniformHint')})</span>
            <span>α = 4 ({t('steepHint')})</span>
          </div>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="moments3d-alpha-input"
            className="block text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            {t('alphaInputLabel')}
          </label>
          <input
            id="moments3d-alpha-input"
            type="text"
            inputMode="decimal"
            value={alphaInput}
            onChange={(e) => handleAlphaInputChange(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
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

        <div className="lg:col-span-3">
          <label
            htmlFor="moments3d-grid-slider"
            className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span>{t('gridLabel')}</span>
            <span className="font-mono text-teal-800 dark:text-teal-300">
              {gridN}³
            </span>
          </label>
          <input
            id="moments3d-grid-slider"
            type="range"
            min={4}
            max={10}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-2.5 w-full accent-teal-800"
          />
        </div>
      </div>

      {/* Dual Synchronized Visualizers */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Left: Isometric 3D Density Solid & Live Center of Mass Pin */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('solidSvgTitle')}
            </h3>
            <span className="font-mono text-[11px] text-rose-700 dark:text-rose-400">
              Δr = {formatNum(result.shiftFromCentroid, 4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={t('solidSvgAria')}
            className="mt-2 h-auto w-full"
          >
            {/* Back Axes */}
            <line
              x1={roundSvg(p000[0])}
              y1={roundSvg(p000[1])}
              x2={roundSvg(p100[0])}
              y2={roundSvg(p100[1])}
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1={roundSvg(p000[0])}
              y1={roundSvg(p000[1])}
              x2={roundSvg(p010[0])}
              y2={roundSvg(p010[1])}
              stroke="#94a3b8"
              strokeWidth="1"
            />
            <line
              x1={roundSvg(p000[0])}
              y1={roundSvg(p000[1])}
              x2={roundSvg(p001[0])}
              y2={roundSvg(p001[1])}
              stroke="#94a3b8"
              strokeWidth="1"
            />

            {/* Density-Shaded Translucent Voxels */}
            {sortedVoxels.map((v) => {
              const step = 1 / gridN;
              const u0 = v.i * step;
              const u1 = u0 + step;
              const v0 = v.j * step;
              const v1 = v0 + step;
              const w0 = v.k * step;
              const w1 = w0 + step;
              const cols = densityColor(v.density, result.maxDensity);

              const a = isoProj(u0, v0, w1, ox, oy, sXY, sZ);
              const b = isoProj(u1, v0, w1, ox, oy, sXY, sZ);
              const c = isoProj(u1, v1, w1, ox, oy, sXY, sZ);
              const d = isoProj(u0, v1, w1, ox, oy, sXY, sZ);
              const b0 = isoProj(u1, v0, w0, ox, oy, sXY, sZ);
              const c0 = isoProj(u1, v1, w0, ox, oy, sXY, sZ);
              const d0 = isoProj(u0, v1, w0, ox, oy, sXY, sZ);

              return (
                <g key={`${v.i}-${v.j}-${v.k}`}>
                  <polygon
                    points={ptsStr([a, b, c, d])}
                    fill={cols.top}
                    stroke="rgba(15, 23, 42, 0.14)"
                    strokeWidth="0.45"
                  />
                  <polygon
                    points={ptsStr([b, c, c0, b0])}
                    fill={cols.left}
                    stroke="rgba(15, 23, 42, 0.14)"
                    strokeWidth="0.45"
                  />
                  <polygon
                    points={ptsStr([d, c, c0, d0])}
                    fill={cols.right}
                    stroke="rgba(15, 23, 42, 0.14)"
                    strokeWidth="0.45"
                  />
                </g>
              );
            })}

            {/* Front base outline */}
            <polyline
              points={ptsStr([p100, p110, p010])}
              fill="none"
              stroke="#475569"
              strokeWidth="1"
            />

            {/* COM drop line to xy-plane */}
            <line
              x1={roundSvg(comPt[0])}
              y1={roundSvg(comPt[1])}
              x2={roundSvg(comFloorPt[0])}
              y2={roundSvg(comFloorPt[1])}
              stroke="#be123c"
              strokeWidth="1.8"
              strokeDasharray="3 3"
            />

            {/* Displacement Line from Centroid to COM */}
            <line
              x1={roundSvg(centroidPt[0])}
              y1={roundSvg(centroidPt[1])}
              x2={roundSvg(comPt[0])}
              y2={roundSvg(comPt[1])}
              stroke="#1e293b"
              strokeWidth="2.4"
            />

            {/* Geometric Centroid Marker (α = 0) */}
            <polygon
              points={ptsStr([
                [centroidPt[0], centroidPt[1] - 6],
                [centroidPt[0] + 6, centroidPt[1]],
                [centroidPt[0], centroidPt[1] + 6],
                [centroidPt[0] - 6, centroidPt[1]]
              ])}
              fill="#ffffff"
              stroke="#312e81"
              strokeWidth="2.2"
            />

            {/* Live Center of Mass Marker */}
            <circle
              cx={roundSvg(comPt[0])}
              cy={roundSvg(comPt[1])}
              r="7"
              fill="#be123c"
              stroke="#ffffff"
              strokeWidth="2"
            />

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
              <span className="h-3 w-3 rounded-full border-2 border-white bg-rose-700" />
              {t('legendCom')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rotate-45 border-2 border-indigo-900 bg-white" />
              {t('legendCentroid')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-8 rounded-xs bg-gradient-to-r from-sky-400 to-rose-600" />
              {t('legendDensityScale')}
            </span>
          </div>
        </div>

        {/* Right: Center of Mass Trajectory (x̄, ȳ, z̄) vs α */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('trajSvgTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              α ∈ [0, 4]
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={t('trajSvgAria')}
            className="mt-2 h-auto w-full"
          >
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

            <path d={trajectory.xPath} fill="none" stroke="#0369a1" strokeWidth="2.2" />
            <path
              d={trajectory.yPath}
              fill="none"
              stroke="#047857"
              strokeWidth="2.2"
              strokeDasharray="5 3"
            />
            <path d={trajectory.zPath} fill="none" stroke="#be123c" strokeWidth="2.6" />

            <line
              x1={roundSvg(activeAlphaX)}
              y1={roundSvg(padT)}
              x2={roundSvg(activeAlphaX)}
              y2={roundSvg(padT + plotH)}
              stroke="#475569"
              strokeWidth="1.4"
              strokeDasharray="3 3"
            />

            <circle cx={roundSvg(activeAlphaX)} cy={roundSvg(activeXBarY)} r="4.5" fill="#0369a1" />
            <circle cx={roundSvg(activeAlphaX)} cy={roundSvg(activeYBarY)} r="4.5" fill="#047857" />
            <circle cx={roundSvg(activeAlphaX)} cy={roundSvg(activeZBarY)} r="5" fill="#be123c" />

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
              x={roundSvg(padL + plotW / 2)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              2
            </text>
            <text
              x={roundSvg(padL + plotW)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              4
            </text>
            <text
              x={roundSvg(padL + plotW / 2)}
              y={roundSvg(svgH - 6)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
              textAnchor="middle"
            >
              α
            </text>
            <text
              x={roundSvg(padL - 8)}
              y={roundSvg(padT + 6)}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              {formatNum(yAxisMax, 1)}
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
          </svg>

          <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 bg-sky-700" />
              x̄(α) = {formatNum(result.exactXBar, 3)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 border-t-2 border-dashed border-emerald-700" />
              ȳ(α) = {formatNum(result.exactYBar, 3)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 bg-rose-700" />
              z̄(α) = {formatNum(result.exactZBar, 3)}
            </span>
          </div>
        </div>
      </div>

      {/* 4 Live Metric Cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.mass')}
          </div>
          <div
            data-testid="moments3d-mass-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {formatNum(result.exactMass, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            M_xy = {formatNum(result.exactMxy, 3)} | Vox M ={' '}
            {formatNum(result.voxelMass, 3)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.com')}
          </div>
          <div
            data-testid="moments3d-com-value"
            className="mt-1 font-mono text-base font-extrabold text-rose-700 dark:text-rose-400"
          >
            ({formatNum(result.exactXBar, 4)}, {formatNum(result.exactYBar, 4)},{' '}
            {formatNum(result.exactZBar, 4)})
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.shift')}: {formatNum(result.shiftFromCentroid, 4)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.inertiaZ')}
          </div>
          <div
            data-testid="moments3d-iz-value"
            className="mt-1 font-mono text-lg font-extrabold text-teal-800 dark:text-teal-300"
          >
            {formatNum(result.exactIz, 4)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            Iₓ = {formatNum(result.exactIx, 3)} | Iᵧ ={' '}
            {formatNum(result.exactIy, 3)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.gyration')}
          </div>
          <div
            data-testid="moments3d-rg-value"
            className="mt-1 font-mono text-lg font-extrabold text-indigo-800 dark:text-indigo-300"
          >
            {formatNum(result.radiusGyrationZ, 4)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.voxelErr')}: {formatNum(result.comAbsError, 4)}
          </div>
        </div>
      </div>

      {/* 4-Row Alpha Sensitivity Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[660px] border-collapse text-left text-xs">
          <caption className="bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
            {t('table.caption')}
          </caption>
          <thead className="border-y border-slate-200 bg-slate-100/70 text-[11px] uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th className="px-4 py-2.5">α</th>
              <th className="px-4 py-2.5">{t('table.mass')}</th>
              <th className="px-4 py-2.5">x̄</th>
              <th className="px-4 py-2.5">ȳ</th>
              <th className="px-4 py-2.5">z̄</th>
              <th className="px-4 py-2.5">{t('table.shift')}</th>
              <th className="px-4 py-2.5">I_z</th>
              <th className="px-4 py-2.5">R_z</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
            {result.alphaRows.map((row) => (
              <tr
                key={row.alpha}
                className="bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/40"
              >
                <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-slate-100">
                  {formatNum(row.alpha, 1)}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {formatNum(row.mass, 4)}
                </td>
                <td className="px-4 py-2.5 text-sky-800 dark:text-sky-300">
                  {formatNum(row.xBar, 4)}
                </td>
                <td className="px-4 py-2.5 text-emerald-800 dark:text-emerald-300">
                  {formatNum(row.yBar, 4)}
                </td>
                <td className="px-4 py-2.5 font-bold text-rose-700 dark:text-rose-400">
                  {formatNum(row.zBar, 4)}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {formatNum(row.shiftFromCentroid, 4)}
                </td>
                <td className="px-4 py-2.5 text-teal-800 dark:text-teal-300">
                  {formatNum(row.iz, 4)}
                </td>
                <td className="px-4 py-2.5 text-indigo-800 dark:text-indigo-300">
                  {formatNum(row.radiusGyrationZ, 4)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
