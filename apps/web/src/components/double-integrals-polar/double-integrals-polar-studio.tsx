'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateDoubleIntegralPolar,
  evaluateDoublePolarIntegrand,
  evaluateDoublePolarRadialBounds,
  getDoublePolarModel,
  getDoublePolarModels,
  type DoublePolarModelId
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

function polarSectorPath(
  cx: number,
  cy: number,
  scale: number,
  r0: number,
  r1: number,
  t0: number,
  t1: number
): string {
  const r0Px = r0 * scale;
  const r1Px = r1 * scale;
  const x10 = cx + r1Px * Math.cos(t0);
  const y10 = cy - r1Px * Math.sin(t0);
  const x11 = cx + r1Px * Math.cos(t1);
  const y11 = cy - r1Px * Math.sin(t1);
  const largeArc = t1 - t0 > Math.PI ? 1 : 0;

  if (r0Px < 0.5) {
    return `M ${roundSvg(cx)} ${roundSvg(cy)} L ${roundSvg(x10)} ${roundSvg(y10)} A ${roundSvg(r1Px)} ${roundSvg(r1Px)} 0 ${largeArc} 0 ${roundSvg(x11)} ${roundSvg(y11)} Z`;
  }
  const x01 = cx + r0Px * Math.cos(t1);
  const y01 = cy - r0Px * Math.sin(t1);
  const x00 = cx + r0Px * Math.cos(t0);
  const y00 = cy - r0Px * Math.sin(t0);
  return `M ${roundSvg(x00)} ${roundSvg(y00)} L ${roundSvg(x10)} ${roundSvg(y10)} A ${roundSvg(r1Px)} ${roundSvg(r1Px)} 0 ${largeArc} 0 ${roundSvg(x11)} ${roundSvg(y11)} L ${roundSvg(x01)} ${roundSvg(y01)} A ${roundSvg(r0Px)} ${roundSvg(r0Px)} 0 ${largeArc} 1 ${roundSvg(x00)} ${roundSvg(y00)} Z`;
}

function sectorFill(
  weighted: number,
  maxWeighted: number,
  includeR: boolean
): string {
  const norm = Math.min(1, Math.max(0, weighted / Math.max(maxWeighted, 1e-6)));
  const alpha = (0.16 + norm * 0.68).toFixed(2);
  return includeR
    ? `rgba(14, 165, 233, ${alpha})`
    : `rgba(225, 29, 72, ${alpha})`;
}

export function DoubleIntegralsPolarStudio() {
  const t = useTranslations('DoubleIntegralsPolarLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getDoublePolarModels(), []);
  const [modelId, setModelId] = useState<DoublePolarModelId>(
    'thomas-ex1-disk-gaussian'
  );
  const spec = useMemo(() => getDoublePolarModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [nr, setNr] = useState<number>(8);
  const [nTheta, setNTheta] = useState<number>(16);
  const [includeJacobianR, setIncludeJacobianR] = useState<boolean>(true);
  const [rayAngleDeg, setRayAngleDeg] = useState<number>(45);
  const [angleInput, setAngleInput] = useState<string>(
    locale === 'tr' ? '45,0' : '45.0'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const maxDeg = Math.round((spec.thetaMax * 180) / Math.PI);

  const result = useMemo(
    () =>
      evaluateDoubleIntegralPolar({
        modelId,
        nr,
        nTheta,
        includeJacobianR,
        rayAngleDeg
      }),
    [modelId, nr, nTheta, includeJacobianR, rayAngleDeg]
  );

  const syncAngleInput = (deg: number) => {
    setAngleInput(
      locale === 'tr' ? deg.toFixed(1).replace('.', ',') : deg.toFixed(1)
    );
  };

  const handleModelChange = (nextId: DoublePolarModelId) => {
    const nextSpec = getDoublePolarModel(nextId);
    const nextMaxDeg = Math.round((nextSpec.thetaMax * 180) / Math.PI);
    const nextNr = nextId === 'ai-radial-gaussian-pdf' ? 16 : 8;
    const nextNt = nextId === 'ai-radial-gaussian-pdf' ? 32 : 16;
    const clampedDeg = Math.min(nextMaxDeg, Math.max(0, 45));
    setModelId(nextId);
    setNr(nextNr);
    setNTheta(nextNt);
    setRayAngleDeg(clampedDeg);
    syncAngleInput(clampedDeg);
    setInputError(null);
  };

  const handleAngleSlider = (deg: number) => {
    setRayAngleDeg(deg);
    syncAngleInput(deg);
    setInputError(null);
  };

  const handleAngleInputChange = (raw: string) => {
    setAngleInput(raw);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    if (parsed.value < 0 || parsed.value > maxDeg) {
      setInputError(t('outOfRange', { max: maxDeg }));
      return;
    }
    setRayAngleDeg(parsed.value);
    setInputError(null);
  };

  const handleReset = () => {
    const defaultNr = modelId === 'ai-radial-gaussian-pdf' ? 16 : 8;
    const defaultNt = modelId === 'ai-radial-gaussian-pdf' ? 32 : 16;
    setNr(defaultNr);
    setNTheta(defaultNt);
    setIncludeJacobianR(true);
    setRayAngleDeg(45);
    syncAngleInput(45);
    setInputError(null);
  };

  // Left SVG geometry: centered polar grid
  const svgW = 380;
  const svgH = 300;
  const cx = 190;
  const cy = 150;
  const scale = 112 / spec.rMaxDisplay;

  const boundaryCurvePath = useMemo(() => {
    const steps = 120;
    const pts: string[] = [];
    for (let k = 0; k <= steps; k += 1) {
      const th = spec.thetaMin + (k / steps) * (spec.thetaMax - spec.thetaMin);
      const b = evaluateDoublePolarRadialBounds(modelId, th);
      const x = cx + b.rMax * scale * Math.cos(th);
      const y = cy - b.rMax * scale * Math.sin(th);
      pts.push(`${k === 0 ? 'M' : 'L'} ${roundSvg(x)} ${roundSvg(y)}`);
    }
    return pts.join(' ');
  }, [modelId, spec, cx, cy, scale]);

  // Right SVG: Radial integrand comparison f(r, θ₀) vs r·f(r, θ₀) along active ray
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const radialProfile = useMemo(() => {
    const count = 64;
    const rLo = result.rayRMin;
    const rHi = Math.max(rLo + 0.05, result.rayRMax);
    const pts: { r: number; unweighted: number; weighted: number }[] = [];
    let maxY = 0.1;
    for (let k = 0; k <= count; k += 1) {
      const r = rLo + (k / count) * (rHi - rLo);
      const fVal = evaluateDoublePolarIntegrand(modelId, r);
      const wVal = r * fVal;
      if (fVal > maxY) maxY = fVal;
      if (wVal > maxY) maxY = wVal;
      pts.push({ r, unweighted: fVal, weighted: wVal });
    }
    return { rLo, rHi, pts, maxY: maxY * 1.12 };
  }, [modelId, result.rayRMin, result.rayRMax]);

  const weightedLinePath = useMemo(() => {
    const toX = (r: number) =>
      padL +
      ((r - radialProfile.rLo) / (radialProfile.rHi - radialProfile.rLo)) *
        plotW;
    const toY = (v: number) =>
      padT + plotH - (Math.max(0, v) / radialProfile.maxY) * plotH;
    return radialProfile.pts
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(toX(p.r))} ${roundSvg(toY(p.weighted))}`
      )
      .join(' ');
  }, [radialProfile, padL, padT, plotW, plotH]);

  const weightedAreaPath = useMemo(() => {
    const baseY = roundSvg(padT + plotH);
    const startX = roundSvg(padL);
    const endX = roundSvg(padL + plotW);
    return `${weightedLinePath} L ${endX} ${baseY} L ${startX} ${baseY} Z`;
  }, [weightedLinePath, padL, padT, plotW, plotH]);

  const unweightedLinePath = useMemo(() => {
    const toX = (r: number) =>
      padL +
      ((r - radialProfile.rLo) / (radialProfile.rHi - radialProfile.rLo)) *
        plotW;
    const toY = (v: number) =>
      padT + plotH - (Math.max(0, v) / radialProfile.maxY) * plotH;
    return radialProfile.pts
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(toX(p.r))} ${roundSvg(toY(p.unweighted))}`
      )
      .join(' ');
  }, [radialProfile, padL, padT, plotW, plotH]);

  const rayX0 = cx + result.rayRMin * scale * Math.cos(result.rayAngleRad);
  const rayY0 = cy - result.rayRMin * scale * Math.sin(result.rayAngleRad);
  const rayX1 = cx + result.rayRMax * scale * Math.cos(result.rayAngleRad);
  const rayY1 = cy - result.rayRMax * scale * Math.sin(result.rayAngleRad);

  return (
    <section
      aria-labelledby="double-polar-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-900 dark:bg-cyan-950/60 dark:text-cyan-200">
            {t('badge')}
          </span>
          <h2
            id="double-polar-studio-heading"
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
                data-testid={`polar-model-${m.id}`}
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

      {/* Formula & Polar Bounds */}
      <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/50 md:grid-cols-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('boundsLabel')}
          </div>
          <MathBlock tex={spec.boundsTex} ariaLabel="Polar region bounds" />
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('polarIntegralLabel')}
          </div>
          <MathBlock
            tex={spec.polarIntegralTex}
            ariaLabel="Polar double integral formula with r dr dtheta"
          />
        </div>
      </div>

      {/* Omit-r Trap Alert */}
      {!includeJacobianR && (
        <div
          role="status"
          data-testid="polar-omit-r-banner"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-300 bg-rose-50 p-4 text-xs text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100"
        >
          <div>
            <span className="font-bold">{t('omitRAlertTitle')}: </span>
            {t('omitRAlertBody', {
              pct: formatNum(result.omitRErrorPct, 1)
            })}
          </div>
          <button
            type="button"
            onClick={() => setIncludeJacobianR(true)}
            className="rounded-xl bg-teal-800 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-teal-900"
          >
            {t('restoreRCta')}
          </button>
        </div>
      )}

      {/* Controls */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/30 lg:grid-cols-12">
        {/* Jacobian r factor toggle */}
        <div className="lg:col-span-5">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
            {t('jacobianLabel')}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              data-testid="polar-jacobian-with-r"
              aria-pressed={includeJacobianR}
              onClick={() => setIncludeJacobianR(true)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                includeJacobianR
                  ? 'border-teal-800 bg-teal-800 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t('withRButton')}
            </button>
            <button
              type="button"
              data-testid="polar-jacobian-omit-r"
              aria-pressed={!includeJacobianR}
              onClick={() => setIncludeJacobianR(false)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                !includeJacobianR
                  ? 'border-rose-800 bg-rose-800 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t('omitRButton')}
            </button>
          </div>
        </div>

        {/* Radial count nr */}
        <div className="lg:col-span-3">
          <label
            htmlFor="polar-nr-slider"
            className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span>{t('nrLabel')}</span>
            <span className="font-mono text-teal-800 dark:text-teal-300">
              nᵣ = {nr}
            </span>
          </label>
          <input
            id="polar-nr-slider"
            type="range"
            min={3}
            max={16}
            step={1}
            value={nr}
            onChange={(e) => setNr(Number(e.target.value))}
            className="mt-3 w-full accent-teal-800"
          />
        </div>

        {/* Angular count nTheta */}
        <div className="lg:col-span-4">
          <label
            htmlFor="polar-ntheta-slider"
            className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span>{t('nThetaLabel')}</span>
            <span className="font-mono text-indigo-800 dark:text-indigo-300">
              n_θ = {nTheta}
            </span>
          </label>
          <input
            id="polar-ntheta-slider"
            type="range"
            min={6}
            max={36}
            step={2}
            value={nTheta}
            onChange={(e) => setNTheta(Number(e.target.value))}
            className="mt-3 w-full accent-indigo-700"
          />
        </div>

        {/* Active Ray Angle θ₀ */}
        <div className="border-t border-slate-200 pt-3 dark:border-slate-800 lg:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-[220px] flex-1">
              <label
                htmlFor="polar-angle-slider"
                className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                <span>{t('raySliderLabel')}</span>
                <span className="font-mono text-amber-800 dark:text-amber-300">
                  θ₀ = {formatNum(result.rayAngleDeg, 1)}° | r ∈ [
                  {formatNum(result.rayRMin, 2)}, {formatNum(result.rayRMax, 2)}]
                </span>
              </label>
              <input
                id="polar-angle-slider"
                type="range"
                min={0}
                max={maxDeg}
                step={5}
                value={rayAngleDeg}
                onChange={(e) => handleAngleSlider(Number(e.target.value))}
                className="mt-2 w-full accent-amber-700"
              />
            </div>

            <div className="w-40">
              <label
                htmlFor="polar-angle-input"
                className="block text-[11px] font-bold text-slate-600 dark:text-slate-300"
              >
                {t('rayInputLabel')}
              </label>
              <input
                id="polar-angle-input"
                type="text"
                inputMode="decimal"
                value={angleInput}
                onChange={(e) => handleAngleInputChange(e.target.value)}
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
      </div>

      {/* Dual Synchronized SVG Visualizers */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Left: Polar Sector Grid in xy-plane */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('polarSvgTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              {nr * nTheta} {t('sectorsUnit')}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={t('polarSvgAria')}
            className="mt-2 h-auto w-full"
          >
            {/* Reference Circles & Axes */}
            {[0.5, 1, 1.5, 2].map((rad) => (
              <circle
                key={rad}
                cx={roundSvg(cx)}
                cy={roundSvg(cy)}
                r={roundSvg(rad * scale)}
                fill="none"
                stroke="rgba(148, 163, 184, 0.25)"
                strokeWidth="0.7"
                strokeDasharray="3 3"
              />
            ))}
            <line
              x1="40"
              y1={roundSvg(cy)}
              x2="340"
              y2={roundSvg(cy)}
              stroke="#64748b"
              strokeWidth="0.9"
            />
            <line
              x1={roundSvg(cx)}
              y1="20"
              x2={roundSvg(cx)}
              y2="280"
              stroke="#64748b"
              strokeWidth="0.9"
            />

            {/* Polar Sector Patches */}
            {result.patches.map((p) => {
              const weighted = includeJacobianR ? p.fVal * p.rMid : p.fVal;
              return (
                <path
                  key={`${p.i}-${p.j}`}
                  d={polarSectorPath(
                    cx,
                    cy,
                    scale,
                    p.r0,
                    p.r1,
                    p.theta0,
                    p.theta1
                  )}
                  fill={sectorFill(weighted, result.maxWeightedVal, includeJacobianR)}
                  stroke="rgba(15, 23, 42, 0.28)"
                  strokeWidth="0.65"
                />
              );
            })}

            {/* Outer Boundary Curve */}
            <path
              d={boundaryCurvePath}
              fill="none"
              stroke="#4338ca"
              strokeWidth="2.2"
            />

            {/* Active Polar Ray at θ₀ */}
            <line
              x1={roundSvg(rayX0)}
              y1={roundSvg(rayY0)}
              x2={roundSvg(rayX1)}
              y2={roundSvg(rayY1)}
              stroke="#b45309"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx={roundSvg(rayX0)} cy={roundSvg(rayY0)} r="3.8" fill="#b45309" />
            <circle cx={roundSvg(rayX1)} cy={roundSvg(rayY1)} r="4.2" fill="#92400e" />

            <text x="346" y={roundSvg(cy + 4)} fontSize="11" fontWeight="bold" fill="#334155">
              x
            </text>
            <text x={roundSvg(cx + 8)} y="24" fontSize="11" fontWeight="bold" fill="#334155">
              y
            </text>
            <text
              x={roundSvg(cx + scale + 2)}
              y={roundSvg(cy + 14)}
              fontSize="9"
              fill="#64748b"
            >
              r=1
            </text>
            <text
              x={roundSvg(cx + 2 * scale + 2)}
              y={roundSvg(cy + 14)}
              fontSize="9"
              fill="#64748b"
            >
              r=2
            </text>
          </svg>

          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
            {t('polarSvgFootnote', {
              ratio: formatNum(result.outerToInnerAreaRatio, 1)
            })}
          </p>
        </div>

        {/* Right: Radial Profile comparing f(r, θ₀) vs r·f(r, θ₀) */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('radialSvgTitle')}
            </h3>
            <span className="font-mono text-[11px] text-teal-800 dark:text-teal-300">
              I(θ₀) = {formatNum(result.rayIntegralValue, 4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={t('radialSvgAria')}
            className="mt-2 h-auto w-full"
          >
            <path d={weightedAreaPath} fill="rgba(14, 165, 233, 0.22)" />
            <path
              d={unweightedLinePath}
              fill="none"
              stroke="#e11d48"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <path
              d={weightedLinePath}
              fill="none"
              stroke="#0369a1"
              strokeWidth="2.6"
            />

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
              {formatNum(radialProfile.rLo, 2)}
            </text>
            <text
              x={roundSvg(padL + plotW)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              {formatNum(radialProfile.rHi, 2)}
            </text>
            <text
              x={roundSvg(padL + plotW / 2)}
              y={roundSvg(svgH - 6)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
              textAnchor="middle"
            >
              r
            </text>
            <text
              x={roundSvg(padL - 6)}
              y={roundSvg(padT + 6)}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              {formatNum(radialProfile.maxY, 2)}
            </text>
            <text
              x={roundSvg(padL - 6)}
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
              {t('legendWeighted')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 border-t-2 border-dashed border-rose-600" />
              {t('legendUnweighted')}
            </span>
          </div>
        </div>
      </div>

      {/* 4 Live Metric Cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.exactIntegral')}
          </div>
          <div
            data-testid="polar-exact-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {formatNum(result.exactIntegral, 6)}
          </div>
          <div className="mt-1 text-[11px] text-emerald-800 dark:text-emerald-300">
            Area(R) = {formatNum(result.exactArea, 4)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {includeJacobianR ? t('metrics.sumWithR') : t('metrics.sumOmitR')}
          </div>
          <div
            data-testid="polar-sum-value"
            className={`mt-1 font-mono text-lg font-extrabold ${
              includeJacobianR
                ? 'text-teal-800 dark:text-teal-300'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {formatNum(result.polarSum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            |S − I| = {formatNum(result.absError, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.areaRatio')}
          </div>
          <div
            data-testid="polar-ratio-value"
            className="mt-1 font-mono text-lg font-extrabold text-indigo-800 dark:text-indigo-300"
          >
            {formatNum(result.outerToInnerAreaRatio, 2)}×
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            ΔA: {formatNum(result.innerMostPatchArea, 4)} →{' '}
            {formatNum(result.outerMostPatchArea, 4)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.rayIntegral')}
          </div>
          <div
            data-testid="polar-ray-value"
            className="mt-1 font-mono text-lg font-extrabold text-amber-800 dark:text-amber-300"
          >
            {formatNum(result.rayIntegralValue, 4)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            θ₀ = {formatNum(result.rayAngleDeg, 1)}°, r_max ={' '}
            {formatNum(result.rayRMax, 2)}
          </div>
        </div>
      </div>

      {/* 4-Row Polar Sector Convergence & Omit-r Trap Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[640px] border-collapse text-left text-xs">
          <caption className="bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
            {t('table.caption')}
          </caption>
          <thead className="border-y border-slate-200 bg-slate-100/70 text-[11px] uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th className="px-4 py-2.5">{t('table.mesh')}</th>
              <th className="px-4 py-2.5">{t('table.sectors')}</th>
              <th className="px-4 py-2.5">{t('table.sumWithR')}</th>
              <th className="px-4 py-2.5">{t('table.errWithR')}</th>
              <th className="px-4 py-2.5">{t('table.sumOmitR')}</th>
              <th className="px-4 py-2.5">{t('table.errOmitR')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
            {result.convergenceRows.map((row) => (
              <tr
                key={`${row.nr}-${row.nTheta}`}
                className="bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/40"
              >
                <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-slate-100">
                  {row.nr} × {row.nTheta}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {row.totalSectors}
                </td>
                <td className="px-4 py-2.5 font-bold text-teal-800 dark:text-teal-300">
                  {formatNum(row.polarSumWithR, 6)}
                </td>
                <td className="px-4 py-2.5 text-emerald-800 dark:text-emerald-300">
                  {formatNum(row.absErrorWithR, 6)}
                </td>
                <td className="px-4 py-2.5 text-rose-700 dark:text-rose-400">
                  {formatNum(row.polarSumWithoutR, 6)}
                </td>
                <td className="px-4 py-2.5 text-rose-700 dark:text-rose-400">
                  {formatNum(row.omitRError, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
