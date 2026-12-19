'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateExtremaSurfaceZ,
  evaluateMultivariableExtrema,
  getMultivariableExtremaModel,
  listMultivariableExtremaModels,
  type MultivariableCriticalClassification,
  type MultivariableExtremaModelId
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

function markerColor(kind: MultivariableCriticalClassification): string {
  switch (kind) {
    case 'local-min':
      return '#059669';
    case 'local-max':
      return '#4f46e5';
    case 'saddle':
      return '#e11d48';
    case 'inconclusive':
      return '#d97706';
    case 'not-critical':
      return '#0284c7';
  }
}

function classificationBadgeClasses(kind: MultivariableCriticalClassification): string {
  switch (kind) {
    case 'local-min':
      return 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800';
    case 'local-max':
      return 'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-800';
    case 'saddle':
      return 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800';
    case 'inconclusive':
      return 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800';
    case 'not-critical':
      return 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700';
  }
}

function principalEigenvectors(
  fxx: number,
  fxy: number,
  fyy: number,
  lambdaMax: number
): { vMax: [number, number]; vMin: [number, number] } {
  if (Math.abs(fxy) < 1e-10) {
    if (fxx >= fyy) {
      return { vMax: [1, 0], vMin: [0, 1] };
    }
    return { vMax: [0, 1], vMin: [1, 0] };
  }
  const vx = fxy;
  const vy = lambdaMax - fxx;
  const n = Math.hypot(vx, vy) || 1;
  const ux = vx / n;
  const uy = vy / n;
  return {
    vMax: [ux, uy],
    vMin: [-uy, ux]
  };
}

export function MultivariableExtremaStudio() {
  const t = useTranslations('MultivariableExtremaLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listMultivariableExtremaModels(), []);
  const [modelId, setModelId] = useState<MultivariableExtremaModelId>(
    'thomas-cubic-min-and-saddle'
  );
  const spec = useMemo(() => getMultivariableExtremaModel(modelId), [modelId]);

  const [x, setX] = useState<number>(spec.defaultX);
  const [y, setY] = useState<number>(spec.defaultY);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [xInput, setXInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [yInput, setYInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () => evaluateMultivariableExtrema({ modelId, x, y }),
    [modelId, x, y]
  );

  const applyPoint = (nextX: number, nextY: number) => {
    const cx = Math.min(spec.maxCoord, Math.max(spec.minCoord, nextX));
    const cy = Math.min(spec.maxCoord, Math.max(spec.minCoord, nextY));
    setX(cx);
    setY(cy);
    setXInput(formatNum(cx, 2));
    setYInput(formatNum(cy, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: MultivariableExtremaModelId) => {
    const nextSpec = getMultivariableExtremaModel(nextId);
    setModelId(nextId);
    setX(nextSpec.defaultX);
    setY(nextSpec.defaultY);
    setXInput(
      locale === 'tr'
        ? nextSpec.defaultX.toFixed(2).replace('.', ',')
        : nextSpec.defaultX.toFixed(2)
    );
    setYInput(
      locale === 'tr'
        ? nextSpec.defaultY.toFixed(2).replace('.', ',')
        : nextSpec.defaultY.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    applyPoint(spec.defaultX, spec.defaultY);
  };

  const handlePointSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const px = parseLocalizedNumber(xInput, locale);
    const py = parseLocalizedNumber(yInput, locale);
    if (!px.ok || !py.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyPoint(px.value, py.value);
  };

  const surface3DSvg = useMemo(() => {
    const coordMid = 0.5 * (spec.minCoord + spec.maxCoord);
    const coordHalf = Math.max(1e-6, 0.5 * (spec.maxCoord - spec.minCoord));
    const zSpan = Math.max(1e-6, spec.zDisplayMax - spec.zDisplayMin);

    const project3D = (px: number, py: number, pz: number) => {
      const nx = (px - coordMid) / coordHalf;
      const ny = (py - coordMid) / coordHalf;
      const nz = Math.max(
        -1.25,
        Math.min(1.25, ((pz - spec.zDisplayMin) / zSpan) * 2 - 1)
      );
      return {
        x: 168 + (nx - ny) * 86,
        y: 166 + (nx + ny) * 38 - nz * 68
      };
    };

    const gridN = 8;
    const fineN = 22;
    const wirePaths: string[] = [];

    for (let i = 0; i <= gridN; i++) {
      const fixed =
        spec.minCoord + ((spec.maxCoord - spec.minCoord) * i) / gridN;
      const segX: string[] = [];
      const segY: string[] = [];
      for (let j = 0; j <= fineN; j++) {
        const v = spec.minCoord + ((spec.maxCoord - spec.minCoord) * j) / fineN;
        const p1 = project3D(
          fixed,
          v,
          evaluateExtremaSurfaceZ(spec.id, fixed, v)
        );
        const p2 = project3D(
          v,
          fixed,
          evaluateExtremaSurfaceZ(spec.id, v, fixed)
        );
        segX.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(p1.x)} ${roundSvg(p1.y)}`);
        segY.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(p2.x)} ${roundSvg(p2.y)}`);
      }
      wirePaths.push(segX.join(' '), segY.join(' '));
    }

    const basePoly = [
      project3D(spec.minCoord, spec.minCoord, spec.zDisplayMin),
      project3D(spec.maxCoord, spec.minCoord, spec.zDisplayMin),
      project3D(spec.maxCoord, spec.maxCoord, spec.zDisplayMin),
      project3D(spec.minCoord, spec.maxCoord, spec.zDisplayMin)
    ]
      .map((c) => `${roundSvg(c.x)},${roundSvg(c.y)}`)
      .join(' ');

    const cpMarkers = result.criticalPointTable.map((cp) => ({
      ...cp,
      pt: project3D(cp.x, cp.y, cp.z),
      base: project3D(cp.x, cp.y, spec.zDisplayMin)
    }));

    const activePt = project3D(result.x, result.y, result.z);

    return { wirePaths, basePoly, cpMarkers, activePt };
  }, [spec, result]);

  const curvature2DSvg = useMemo(() => {
    const left = 42;
    const right = 306;
    const top = 28;
    const bottom = 262;
    const radius = 0.7;
    const samples = 56;
    const { vMax, vMin } = principalEigenvectors(
      result.fxx,
      result.fxy,
      result.fyy,
      result.lambdaMax
    );

    const ptsMax: { s: number; z: number }[] = [];
    const ptsMin: { s: number; z: number }[] = [];
    let zMin = result.z;
    let zMax = result.z;

    for (let i = 0; i <= samples; i++) {
      const s = -radius + (2 * radius * i) / samples;
      const z1 = evaluateExtremaSurfaceZ(
        spec.id,
        result.x + s * vMax[0],
        result.y + s * vMax[1]
      );
      const z2 = evaluateExtremaSurfaceZ(
        spec.id,
        result.x + s * vMin[0],
        result.y + s * vMin[1]
      );
      ptsMax.push({ s, z: z1 });
      ptsMin.push({ s, z: z2 });
      zMin = Math.min(zMin, z1, z2);
      zMax = Math.max(zMax, z1, z2);
    }

    const span = Math.max(0.5, zMax - zMin);
    const lo = zMin - span * 0.18;
    const hi = zMax + span * 0.18;

    const toSvg = (s: number, val: number) => ({
      x: left + ((s + radius) / (2 * radius)) * (right - left),
      y: bottom - ((val - lo) / (hi - lo)) * (bottom - top)
    });

    const pathMax = ptsMax
      .map((p, i) => {
        const pt = toSvg(p.s, p.z);
        return `${i === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`;
      })
      .join(' ');
    const pathMin = ptsMin
      .map((p, i) => {
        const pt = toSvg(p.s, p.z);
        return `${i === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`;
      })
      .join(' ');
    const center = toSvg(0, result.z);

    return { left, right, top, bottom, pathMax, pathMin, center };
  }, [spec.id, result]);

  return (
    <section
      aria-labelledby="multivariable-extrema-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="multivariable-extrema-studio-heading"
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
          onClick={handleReset}
          className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {t('resetButton')}
        </button>
      </div>

      {/* Model Selector */}
      <div
        role="group"
        aria-label={t('modelSelectorLabel')}
        className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {models.map((m) => {
          const active = m.id === modelId;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleModelChange(m.id)}
              className={`rounded-2xl border p-3 text-left transition ${
                active
                  ? 'border-sky-600 bg-sky-50/80 text-slate-900 shadow-xs dark:border-sky-400 dark:bg-sky-950/40 dark:text-white'
                  : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <div className="text-xs font-bold">
                {t(`models.${m.id}.name`)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                {m.surfaceLabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Formula + Classification Status */}
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            {t('surfaceFormulaLabel')}
          </div>
          <MathBlock
            tex={`${spec.formulaTex}   |   ${spec.gradientTex}`}
            ariaLabel={t('surfaceFormulaLabel')}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              {t('activeClassificationLabel')}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${classificationBadgeClasses(result.classification)}`}
              >
                {t(`classifications.${result.classification}`)}
              </span>
              <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
                |∇f| = {formatNum(result.gradNorm, 4)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {result.criticalPointTable.map((cp) => (
              <button
                key={cp.id}
                type="button"
                onClick={() => applyPoint(cp.x, cp.y)}
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                ({formatNum(cp.x, 1)}, {formatNum(cp.y, 1)}) ·{' '}
                {t(`shortClass.${cp.classification}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dual Visuals: 3D Surface Critical Points & 2D Principal Curvature Slices */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('surface3DTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              z = {formatNum(result.z, 4)}
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('surface3DAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            <polygon
              points={surface3DSvg.basePoly}
              fill="rgba(148, 163, 184, 0.12)"
              stroke="rgba(100, 116, 139, 0.45)"
              strokeWidth="1"
            />
            {surface3DSvg.wirePaths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke="rgba(56, 189, 248, 0.52)"
                strokeWidth="1"
              />
            ))}

            {/* Critical Point Pins */}
            {surface3DSvg.cpMarkers.map((cp) => (
              <g key={cp.id}>
                <line
                  x1={roundSvg(cp.base.x)}
                  y1={roundSvg(cp.base.y)}
                  x2={roundSvg(cp.pt.x)}
                  y2={roundSvg(cp.pt.y)}
                  stroke={markerColor(cp.classification)}
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={roundSvg(cp.pt.x)}
                  cy={roundSvg(cp.pt.y)}
                  r="5.5"
                  fill={markerColor(cp.classification)}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </g>
            ))}

            {/* Active Probe Ring */}
            <circle
              cx={roundSvg(surface3DSvg.activePt.x)}
              cy={roundSvg(surface3DSvg.activePt.y)}
              r="9"
              fill="none"
              stroke="#0f172a"
              strokeWidth="2"
              strokeDasharray="3 2"
            />

            <text x="12" y="18" fontSize="10" fontWeight="700" fill="#059669">
              ● Min
            </text>
            <text x="58" y="18" fontSize="10" fontWeight="700" fill="#4f46e5">
              ● Max
            </text>
            <text x="108" y="18" fontSize="10" fontWeight="700" fill="#e11d48">
              ● Saddle
            </text>
            <text x="168" y="18" fontSize="10" fontWeight="700" fill="#d97706">
              ● D=0
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('curvature2DTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              λ = ({formatNum(result.lambdaMax, 2)}, {formatNum(result.lambdaMin, 2)})
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('curvature2DAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            <line
              x1={roundSvg(curvature2DSvg.left)}
              y1={roundSvg(curvature2DSvg.bottom)}
              x2={roundSvg(curvature2DSvg.right)}
              y2={roundSvg(curvature2DSvg.bottom)}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <line
              x1={roundSvg(curvature2DSvg.center.x)}
              y1={roundSvg(curvature2DSvg.top)}
              x2={roundSvg(curvature2DSvg.center.x)}
              y2={roundSvg(curvature2DSvg.bottom)}
              stroke="rgba(148, 163, 184, 0.5)"
              strokeDasharray="3 3"
            />

            {/* Principal Max Eigenvalue Slice */}
            <path
              d={curvature2DSvg.pathMax}
              fill="none"
              stroke="#059669"
              strokeWidth="2.4"
            />
            {/* Principal Min Eigenvalue Slice */}
            <path
              d={curvature2DSvg.pathMin}
              fill="none"
              stroke="#e11d48"
              strokeWidth="2.4"
              strokeDasharray="6 4"
            />

            <circle
              cx={roundSvg(curvature2DSvg.center.x)}
              cy={roundSvg(curvature2DSvg.center.y)}
              r="5"
              fill={markerColor(result.classification)}
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            <text x="14" y="18" fontSize="10" fontWeight="700" fill="#059669">
              ― v_max (λ_max = {formatNum(result.lambdaMax, 2)})
            </text>
            <text x="172" y="18" fontSize="10" fontWeight="700" fill="#e11d48">
              -- v_min (λ_min = {formatNum(result.lambdaMin, 2)})
            </text>
          </svg>
        </div>
      </div>

      {/* Sliders & Localized Input */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40 lg:grid-cols-2">
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="extrema-x-slider">{t('xSliderLabel')}</label>
              <span className="font-mono">{formatNum(x, 2)}</span>
            </div>
            <input
              id="extrema-x-slider"
              type="range"
              min={spec.minCoord}
              max={spec.maxCoord}
              step={0.1}
              value={x}
              onChange={(e) => applyPoint(Number(e.target.value), y)}
              className="mt-1 w-full accent-sky-700"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="extrema-y-slider">{t('ySliderLabel')}</label>
              <span className="font-mono">{formatNum(y, 2)}</span>
            </div>
            <input
              id="extrema-y-slider"
              type="range"
              min={spec.minCoord}
              max={spec.maxCoord}
              step={0.1}
              value={y}
              onChange={(e) => applyPoint(x, Number(e.target.value))}
              className="mt-1 w-full accent-sky-700"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <form
            onSubmit={handlePointSubmit}
            className="flex flex-wrap items-end gap-2"
          >
            <div className="min-w-[100px] flex-1">
              <label
                htmlFor="extrema-x-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('xInputLabel')}
              </label>
              <input
                id="extrema-x-input"
                type="text"
                inputMode="decimal"
                value={xInput}
                onChange={(e) => setXInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="min-w-[100px] flex-1">
              <label
                htmlFor="extrema-y-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('yInputLabel')}
              </label>
              <input
                id="extrema-y-input"
                type="text"
                inputMode="decimal"
                value={yInput}
                onChange={(e) => setYInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-sky-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-800"
            >
              {t('applyButton')}
            </button>
          </form>

          {inputError ? (
            <p role="alert" className="mt-2 text-xs font-semibold text-rose-700">
              {inputError}
            </p>
          ) : null}
        </div>
      </div>

      {/* 4 Live Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/50 dark:bg-sky-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300">
            {t('metrics.valueAndGrad')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.z, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            ∇f = &lt;{formatNum(result.fx, 2)}, {formatNum(result.fy, 2)}&gt;
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            {t('metrics.discriminant')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.discriminantD, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            f_xx = {formatNum(result.fxx, 2)}, f_xy = {formatNum(result.fxy, 2)}
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/50 dark:bg-rose-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-rose-800 dark:text-rose-300">
            {t('metrics.eigenvalues')}
          </div>
          <div className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.lambdaMax, 3)} / {formatNum(result.lambdaMin, 3)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            tr(H) = {formatNum(result.traceH, 2)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            {t('metrics.hessianMatrix')}
          </div>
          <div className="mt-1 font-mono text-xs font-bold text-slate-900 dark:text-white">
            [{formatNum(result.fxx, 2)}, {formatNum(result.fxy, 2)}]
            <br />[{formatNum(result.fxy, 2)}, {formatNum(result.fyy, 2)}]
          </div>
        </div>
      </div>

      {/* Critical Point Classification Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-800/60">
            <tr>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.point')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.value')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.fxx')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.discriminant')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.eigenvalues')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.classification')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
            {result.criticalPointTable.map((cp) => (
              <tr key={cp.id}>
                <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                  ({formatNum(cp.x, 2)}, {formatNum(cp.y, 2)})
                </td>
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                  {formatNum(cp.z, 6)}
                </td>
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                  {formatNum(cp.fxx, 2)}
                </td>
                <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                  {formatNum(cp.discriminantD, 6)}
                </td>
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                  ({formatNum(cp.lambdaMax, 2)}, {formatNum(cp.lambdaMin, 2)})
                </td>
                <td className="px-3 py-2 font-sans">
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-bold ${classificationBadgeClasses(cp.classification)}`}
                  >
                    {t(`classifications.${cp.classification}`)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
