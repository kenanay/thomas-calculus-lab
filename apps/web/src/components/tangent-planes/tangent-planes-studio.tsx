'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateTangentPlane,
  evaluateTangentPlaneSurfaceZ,
  getTangentPlaneModel,
  listTangentPlaneModels,
  type TangentPlaneModelId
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

export function TangentPlanesStudio() {
  const t = useTranslations('TangentPlanesLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listTangentPlaneModels(), []);
  const [modelId, setModelId] = useState<TangentPlaneModelId>(
    'thomas-paraboloid-linearization'
  );
  const spec = useMemo(() => getTangentPlaneModel(modelId), [modelId]);

  const [x0, setX0] = useState<number>(spec.defaultX0);
  const [y0, setY0] = useState<number>(spec.defaultY0);
  const [dx, setDx] = useState<number>(spec.defaultDx);
  const [dy, setDy] = useState<number>(spec.defaultDy);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [dxInput, setDxInput] = useState<string>(
    locale === 'tr' ? '0,20' : '0.20'
  );
  const [dyInput, setDyInput] = useState<string>(
    locale === 'tr' ? '0,10' : '0.10'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateTangentPlane({
        modelId,
        x0,
        y0,
        dx,
        dy
      }),
    [modelId, x0, y0, dx, dy]
  );

  const applyDeltas = (nextDx: number, nextDy: number) => {
    const cdx = Math.min(spec.maxDelta, Math.max(-spec.maxDelta, nextDx));
    const cdy = Math.min(spec.maxDelta, Math.max(-spec.maxDelta, nextDy));
    setDx(cdx);
    setDy(cdy);
    setDxInput(formatNum(cdx, 2));
    setDyInput(formatNum(cdy, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: TangentPlaneModelId) => {
    const nextSpec = getTangentPlaneModel(nextId);
    setModelId(nextId);
    setX0(nextSpec.defaultX0);
    setY0(nextSpec.defaultY0);
    setDx(nextSpec.defaultDx);
    setDy(nextSpec.defaultDy);
    setDxInput(
      locale === 'tr'
        ? nextSpec.defaultDx.toFixed(2).replace('.', ',')
        : nextSpec.defaultDx.toFixed(2)
    );
    setDyInput(
      locale === 'tr'
        ? nextSpec.defaultDy.toFixed(2).replace('.', ',')
        : nextSpec.defaultDy.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    setX0(spec.defaultX0);
    setY0(spec.defaultY0);
    applyDeltas(spec.defaultDx, spec.defaultDy);
  };

  const handleHalveStep = () => {
    applyDeltas(dx * 0.5, dy * 0.5);
  };

  const handleDeltaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pdx = parseLocalizedNumber(dxInput, locale);
    const pdy = parseLocalizedNumber(dyInput, locale);
    if (!pdx.ok || !pdy.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyDeltas(pdx.value, pdy.value);
  };

  const surface3DSvg = useMemo(() => {
    const project3D = (x: number, y: number, z: number) => {
      const nx = x / spec.maxCoord;
      const ny = y / spec.maxCoord;
      const zSpan = Math.max(1e-6, spec.zDisplayMax - spec.zDisplayMin);
      const nz = Math.max(
        -1.25,
        Math.min(1.25, ((z - spec.zDisplayMin) / zSpan) * 2 - 1)
      );
      return {
        x: 168 + (nx - ny) * 90,
        y: 164 + (nx + ny) * 40 - nz * 68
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
        const varVal =
          spec.minCoord + ((spec.maxCoord - spec.minCoord) * j) / fineN;
        const p1 = project3D(
          fixed,
          varVal,
          evaluateTangentPlaneSurfaceZ(spec.id, fixed, varVal)
        );
        const p2 = project3D(
          varVal,
          fixed,
          evaluateTangentPlaneSurfaceZ(spec.id, varVal, fixed)
        );
        segX.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(p1.x)} ${roundSvg(p1.y)}`);
        segY.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(p2.x)} ${roundSvg(p2.y)}`);
      }
      wirePaths.push(segX.join(' '), segY.join(' '));
    }

    const baseCorners = [
      project3D(spec.minCoord, spec.minCoord, spec.zDisplayMin),
      project3D(spec.maxCoord, spec.minCoord, spec.zDisplayMin),
      project3D(spec.maxCoord, spec.maxCoord, spec.zDisplayMin),
      project3D(spec.minCoord, spec.maxCoord, spec.zDisplayMin)
    ];
    const basePoly = baseCorners
      .map((c) => `${roundSvg(c.x)},${roundSvg(c.y)}`)
      .join(' ');

    const patchRadius = Math.max(
      0.75,
      Math.min(1.3, Math.max(Math.abs(result.dx), Math.abs(result.dy)) * 1.65)
    );
    const evalPlane = (x: number, y: number) =>
      result.z0 + result.fx * (x - result.x0) + result.fy * (y - result.y0);

    const patchCorners = [
      project3D(
        result.x0 - patchRadius,
        result.y0 - patchRadius,
        evalPlane(result.x0 - patchRadius, result.y0 - patchRadius)
      ),
      project3D(
        result.x0 + patchRadius,
        result.y0 - patchRadius,
        evalPlane(result.x0 + patchRadius, result.y0 - patchRadius)
      ),
      project3D(
        result.x0 + patchRadius,
        result.y0 + patchRadius,
        evalPlane(result.x0 + patchRadius, result.y0 + patchRadius)
      ),
      project3D(
        result.x0 - patchRadius,
        result.y0 + patchRadius,
        evalPlane(result.x0 - patchRadius, result.y0 + patchRadius)
      )
    ];
    const patchPoly = patchCorners
      .map((c) => `${roundSvg(c.x)},${roundSvg(c.y)}`)
      .join(' ');

    const p0 = project3D(result.x0, result.y0, result.z0);
    const p0Base = project3D(result.x0, result.y0, spec.zDisplayMin);

    const nMag = Math.max(1e-6, result.normalMagnitude);
    const zScaleNormal = (spec.zDisplayMax - spec.zDisplayMin) * 0.24;
    const xyScaleNormal = spec.maxCoord * 0.24;
    const normalTip = project3D(
      result.x0 + (result.normalUp[0] / nMag) * xyScaleNormal,
      result.y0 + (result.normalUp[1] / nMag) * xyScaleNormal,
      result.z0 + (result.normalUp[2] / nMag) * zScaleNormal
    );

    const p1True = project3D(result.x1, result.y1, result.trueZ);
    const p1Linear = project3D(result.x1, result.y1, result.linearApproxZ);

    return {
      wirePaths,
      basePoly,
      patchPoly,
      p0,
      p0Base,
      normalTip,
      p1True,
      p1Linear
    };
  }, [spec, result]);

  const profile2DSvg = useMemo(() => {
    const left = 42;
    const right = 304;
    const top = 26;
    const bottom = 262;
    const sMin = -0.5;
    const sMax = 1.5;
    const n = 60;

    const effDx = Math.abs(result.dx) + Math.abs(result.dy) < 1e-6 ? 0.2 : result.dx;
    const effDy = Math.abs(result.dx) + Math.abs(result.dy) < 1e-6 ? 0.0 : result.dy;

    const curveSamples: { s: number; z: number; l: number }[] = [];
    let zMin = result.z0;
    let zMax = result.z0;

    for (let i = 0; i <= n; i++) {
      const s = sMin + ((sMax - sMin) * i) / n;
      const z = evaluateTangentPlaneSurfaceZ(
        spec.id,
        result.x0 + s * effDx,
        result.y0 + s * effDy
      );
      const l = result.z0 + s * (result.fx * effDx + result.fy * effDy);
      curveSamples.push({ s, z, l });
      zMin = Math.min(zMin, z, l);
      zMax = Math.max(zMax, z, l);
    }

    const span = Math.max(0.4, zMax - zMin);
    const lo = zMin - span * 0.2;
    const hi = zMax + span * 0.2;

    const toSvg = (s: number, val: number) => ({
      x: left + ((s - sMin) / (sMax - sMin)) * (right - left),
      y: bottom - ((val - lo) / (hi - lo)) * (bottom - top)
    });

    const curvePath = curveSamples
      .map((pt, i) => {
        const p = toSvg(pt.s, pt.z);
        return `${i === 0 ? 'M' : 'L'} ${roundSvg(p.x)} ${roundSvg(p.y)}`;
      })
      .join(' ');

    const lineStart = toSvg(sMin, curveSamples[0]!.l);
    const lineEnd = toSvg(sMax, curveSamples[curveSamples.length - 1]!.l);
    const ptZero = toSvg(0, result.z0);
    const ptOneTrue = toSvg(
      1,
      evaluateTangentPlaneSurfaceZ(spec.id, result.x0 + effDx, result.y0 + effDy)
    );
    const ptOneLinear = toSvg(
      1,
      result.z0 + (result.fx * effDx + result.fy * effDy)
    );

    return {
      left,
      right,
      top,
      bottom,
      curvePath,
      lineStart,
      lineEnd,
      ptZero,
      ptOneTrue,
      ptOneLinear
    };
  }, [spec.id, result]);

  return (
    <section
      aria-labelledby="tangent-planes-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="tangent-planes-studio-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleHalveStep}
            className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
          >
            {t('halveStepButton')}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t('resetButton')}
          </button>
        </div>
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

      {/* Active Formulas */}
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            {t('surfaceFormulaLabel')}
          </div>
          <MathBlock
            tex={`${spec.formulaTex}   |   ${spec.partialsTex}`}
            ariaLabel={t('surfaceFormulaLabel')}
          />
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            {t('tangentPlaneEquationLabel')}
          </div>
          <MathBlock
            tex={result.planeEquationText}
            ariaLabel={t('tangentPlaneEquationLabel')}
          />
        </div>
      </div>

      {/* Dual Visuals: 3D Surface + Tangent Plane & 2D Ray Profile */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {/* Left: 3D Isometric Surface & Tangent Plane */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('surface3DTitle')}
            </h3>
            <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
              n = &lt;{formatNum(result.normalUp[0], 2)},{' '}
              {formatNum(result.normalUp[1], 2)}, 1&gt;
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('surface3DAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            {/* Base domain rectangle */}
            <polygon
              points={surface3DSvg.basePoly}
              fill="rgba(148, 163, 184, 0.12)"
              stroke="rgba(100, 116, 139, 0.45)"
              strokeWidth="1"
            />

            {/* Surface wireframe */}
            {surface3DSvg.wirePaths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke="rgba(56, 189, 248, 0.55)"
                strokeWidth="1"
              />
            ))}

            {/* Translucent Tangent Plane Patch */}
            <polygon
              points={surface3DSvg.patchPoly}
              fill="rgba(16, 185, 129, 0.28)"
              stroke="#059669"
              strokeWidth="1.8"
            />

            {/* Vertical drop line from P0 to domain plane */}
            <line
              x1={roundSvg(surface3DSvg.p0Base.x)}
              y1={roundSvg(surface3DSvg.p0Base.y)}
              x2={roundSvg(surface3DSvg.p0.x)}
              y2={roundSvg(surface3DSvg.p0.y)}
              stroke="#64748b"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* Normal Vector */}
            <line
              x1={roundSvg(surface3DSvg.p0.x)}
              y1={roundSvg(surface3DSvg.p0.y)}
              x2={roundSvg(surface3DSvg.normalTip.x)}
              y2={roundSvg(surface3DSvg.normalTip.y)}
              stroke="#0f766e"
              strokeWidth="2.4"
            />
            <circle
              cx={roundSvg(surface3DSvg.normalTip.x)}
              cy={roundSvg(surface3DSvg.normalTip.y)}
              r="3"
              fill="#0f766e"
            />

            {/* Error Bar between Linear Approx Q1 and True Surface P1 */}
            <line
              x1={roundSvg(surface3DSvg.p1Linear.x)}
              y1={roundSvg(surface3DSvg.p1Linear.y)}
              x2={roundSvg(surface3DSvg.p1True.x)}
              y2={roundSvg(surface3DSvg.p1True.y)}
              stroke="#e11d48"
              strokeWidth="2.6"
            />

            {/* Tangency Point P0 */}
            <circle
              cx={roundSvg(surface3DSvg.p0.x)}
              cy={roundSvg(surface3DSvg.p0.y)}
              r="4.5"
              fill="#059669"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            {/* Perturbed Linear Point Q1 */}
            <circle
              cx={roundSvg(surface3DSvg.p1Linear.x)}
              cy={roundSvg(surface3DSvg.p1Linear.y)}
              r="3.8"
              fill="#0284c7"
              stroke="#ffffff"
              strokeWidth="1.2"
            />
            {/* Perturbed True Point P1 */}
            <circle
              cx={roundSvg(surface3DSvg.p1True.x)}
              cy={roundSvg(surface3DSvg.p1True.y)}
              r="3.8"
              fill="#e11d48"
              stroke="#ffffff"
              strokeWidth="1.2"
            />

            <text
              x="12"
              y="18"
              fontSize="10"
              fontWeight="700"
              fill="#059669"
            >
              ■ L(x,y)
            </text>
            <text
              x="72"
              y="18"
              fontSize="10"
              fontWeight="700"
              fill="#0284c7"
            >
              ● Q₁(L)
            </text>
            <text
              x="130"
              y="18"
              fontSize="10"
              fontWeight="700"
              fill="#e11d48"
            >
              ● P₁(f) &amp; |E|
            </text>
          </svg>
        </div>

        {/* Right: 2D Ray Profile comparing True Surface vs Tangent Plane */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('profile2DTitle')}
            </h3>
            <span className="font-mono text-[11px] text-rose-700 dark:text-rose-300">
              |E| = {formatNum(result.absError, 6)}
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('profile2DAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            {/* Axes box */}
            <line
              x1={roundSvg(profile2DSvg.left)}
              y1={roundSvg(profile2DSvg.bottom)}
              x2={roundSvg(profile2DSvg.right)}
              y2={roundSvg(profile2DSvg.bottom)}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <line
              x1={roundSvg(profile2DSvg.left)}
              y1={roundSvg(profile2DSvg.top)}
              x2={roundSvg(profile2DSvg.left)}
              y2={roundSvg(profile2DSvg.bottom)}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />

            {/* Vertical guide at s = 0 and s = 1 */}
            <line
              x1={roundSvg(profile2DSvg.ptZero.x)}
              y1={roundSvg(profile2DSvg.top)}
              x2={roundSvg(profile2DSvg.ptZero.x)}
              y2={roundSvg(profile2DSvg.bottom)}
              stroke="rgba(16, 185, 129, 0.3)"
              strokeDasharray="3 3"
            />
            <line
              x1={roundSvg(profile2DSvg.ptOneTrue.x)}
              y1={roundSvg(profile2DSvg.top)}
              x2={roundSvg(profile2DSvg.ptOneTrue.x)}
              y2={roundSvg(profile2DSvg.bottom)}
              stroke="rgba(225, 29, 72, 0.25)"
              strokeDasharray="3 3"
            />

            {/* True Surface Slice Curve */}
            <path
              d={profile2DSvg.curvePath}
              fill="none"
              stroke="#0284c7"
              strokeWidth="2.4"
            />

            {/* Linear Approximation Line */}
            <line
              x1={roundSvg(profile2DSvg.lineStart.x)}
              y1={roundSvg(profile2DSvg.lineStart.y)}
              x2={roundSvg(profile2DSvg.lineEnd.x)}
              y2={roundSvg(profile2DSvg.lineEnd.y)}
              stroke="#059669"
              strokeWidth="2.2"
              strokeDasharray="6 4"
            />

            {/* Error bar at s = 1 */}
            <line
              x1={roundSvg(profile2DSvg.ptOneLinear.x)}
              y1={roundSvg(profile2DSvg.ptOneLinear.y)}
              x2={roundSvg(profile2DSvg.ptOneTrue.x)}
              y2={roundSvg(profile2DSvg.ptOneTrue.y)}
              stroke="#e11d48"
              strokeWidth="3"
            />

            {/* Markers */}
            <circle
              cx={roundSvg(profile2DSvg.ptZero.x)}
              cy={roundSvg(profile2DSvg.ptZero.y)}
              r="4.5"
              fill="#059669"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <circle
              cx={roundSvg(profile2DSvg.ptOneLinear.x)}
              cy={roundSvg(profile2DSvg.ptOneLinear.y)}
              r="4"
              fill="#059669"
            />
            <circle
              cx={roundSvg(profile2DSvg.ptOneTrue.x)}
              cy={roundSvg(profile2DSvg.ptOneTrue.y)}
              r="4"
              fill="#e11d48"
            />

            <text
              x={roundSvg(profile2DSvg.ptZero.x - 10)}
              y="280"
              fontSize="10"
              fill="#475569"
            >
              s=0
            </text>
            <text
              x={roundSvg(profile2DSvg.ptOneTrue.x - 10)}
              y="280"
              fontSize="10"
              fill="#be123c"
            >
              s=1
            </text>
            <text x="14" y="18" fontSize="10" fontWeight="700" fill="#0284c7">
              ― f(x₀+s·dx, y₀+s·dy)
            </text>
            <text x="165" y="18" fontSize="10" fontWeight="700" fill="#059669">
              -- L(s) = z₀ + s·dz
            </text>
          </svg>
        </div>
      </div>

      {/* Sliders & Localized Perturbation Form */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40 lg:grid-cols-2">
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="tp-x0-slider">{t('x0Label')}</label>
              <span className="font-mono">{formatNum(x0, 2)}</span>
            </div>
            <input
              id="tp-x0-slider"
              type="range"
              min={spec.minCoord}
              max={spec.maxCoord}
              step={0.1}
              value={x0}
              onChange={(e) => setX0(Number(e.target.value))}
              className="mt-1 w-full accent-sky-700"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="tp-y0-slider">{t('y0Label')}</label>
              <span className="font-mono">{formatNum(y0, 2)}</span>
            </div>
            <input
              id="tp-y0-slider"
              type="range"
              min={spec.minCoord}
              max={spec.maxCoord}
              step={0.1}
              value={y0}
              onChange={(e) => setY0(Number(e.target.value))}
              className="mt-1 w-full accent-sky-700"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="tp-dx-slider">{t('dxLabel')}</label>
                <span className="font-mono">{formatNum(dx, 2)}</span>
              </div>
              <input
                id="tp-dx-slider"
                type="range"
                min={-spec.maxDelta}
                max={spec.maxDelta}
                step={0.05}
                value={dx}
                onChange={(e) => applyDeltas(Number(e.target.value), dy)}
                className="mt-1 w-full accent-emerald-700"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="tp-dy-slider">{t('dyLabel')}</label>
                <span className="font-mono">{formatNum(dy, 2)}</span>
              </div>
              <input
                id="tp-dy-slider"
                type="range"
                min={-spec.maxDelta}
                max={spec.maxDelta}
                step={0.05}
                value={dy}
                onChange={(e) => applyDeltas(dx, Number(e.target.value))}
                className="mt-1 w-full accent-emerald-700"
              />
            </div>
          </div>

          <form
            onSubmit={handleDeltaSubmit}
            className="flex flex-wrap items-end gap-2"
          >
            <div className="min-w-[100px] flex-1">
              <label
                htmlFor="tp-dx-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('dxInputLabel')}
              </label>
              <input
                id="tp-dx-input"
                type="text"
                inputMode="decimal"
                value={dxInput}
                onChange={(e) => setDxInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="min-w-[100px] flex-1">
              <label
                htmlFor="tp-dy-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('dyInputLabel')}
              </label>
              <input
                id="tp-dy-input"
                type="text"
                inputMode="decimal"
                value={dyInput}
                onChange={(e) => setDyInput(e.target.value)}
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
            <p role="alert" className="text-xs font-semibold text-rose-700">
              {inputError}
            </p>
          ) : null}
        </div>
      </div>

      {/* 4 Live Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            {t('metrics.linearApprox')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.linearApproxZ, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            dz = {formatNum(result.differentialDz, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/50 dark:bg-sky-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300">
            {t('metrics.trueValue')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.trueZ, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            Δz = {formatNum(result.trueDeltaZ, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/50 dark:bg-rose-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-rose-800 dark:text-rose-300">
            {t('metrics.approxError')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.approxError, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.boundPrefix')} {formatNum(result.thomasErrorBound, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            {t('metrics.jacobianRow')}
          </div>
          <div className="mt-1 font-mono text-base font-extrabold text-slate-900 dark:text-white">
            [{formatNum(result.fx, 3)}, {formatNum(result.fy, 3)}]
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            |E|/‖Δx‖ = {formatNum(result.errorOverStep, 5)}
          </div>
        </div>
      </div>

      {/* Quadratic Error Shrinkage Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-800/60">
            <tr>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.scale')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.step')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.dz')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.deltaZ')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.error')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.ratio')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.bound')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
            {result.stepRows.map((row) => (
              <tr key={row.scale}>
                <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                  {formatNum(row.scale, 2)}×
                </td>
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                  ({formatNum(row.dx, 3)}, {formatNum(row.dy, 3)})
                </td>
                <td className="px-3 py-2 text-emerald-700 dark:text-emerald-300">
                  {formatNum(row.differentialDz, 6)}
                </td>
                <td className="px-3 py-2 text-sky-700 dark:text-sky-300">
                  {formatNum(row.trueDeltaZ, 6)}
                </td>
                <td className="px-3 py-2 text-rose-700 dark:text-rose-300">
                  {formatNum(row.approxError, 6)}
                </td>
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                  {formatNum(row.errorOverStep, 6)}
                </td>
                <td className="px-3 py-2 text-slate-600 dark:text-slate-400">
                  ≤ {formatNum(row.thomasErrorBound, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
