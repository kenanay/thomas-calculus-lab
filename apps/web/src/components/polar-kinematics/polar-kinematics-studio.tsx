'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluatePolarKinematics,
  evaluatePolarTrajectoryXY,
  getPolarKinematicsModel,
  listPolarKinematicsModels,
  type PolarKinematicsModelId,
  type PolarVector2D
} from '@calculus/math-core';
import { parseLocalizedNumber } from '@calculus/localization';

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

function roundSvg(val: number): string {
  return val.toFixed(2);
}

export function PolarKinematicsStudio() {
  const t = useTranslations('PolarKinematicsLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listPolarKinematicsModels(), []);
  const [modelId, setModelId] = useState<PolarKinematicsModelId>(
    'archimedean-radar-spiral'
  );
  const spec = useMemo(() => getPolarKinematicsModel(modelId), [modelId]);

  const [parameterT, setParameterT] = useState<number>(spec.defaultT);
  const [textInput, setTextInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluatePolarKinematics({
        modelId,
        parameterT
      }),
    [modelId, parameterT]
  );

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const applyParameterT = (nextVal: number) => {
    const clamped = Math.min(spec.maxT, Math.max(spec.minT, nextVal));
    setParameterT(clamped);
    setTextInput(formatNum(clamped, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: PolarKinematicsModelId) => {
    const nextSpec = getPolarKinematicsModel(nextId);
    setModelId(nextId);
    setParameterT(nextSpec.defaultT);
    setTextInput(
      locale === 'tr'
        ? nextSpec.defaultT.toFixed(2).replace('.', ',')
        : nextSpec.defaultT.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    setParameterT(spec.defaultT);
    setTextInput(
      locale === 'tr'
        ? spec.defaultT.toFixed(2).replace('.', ',')
        : spec.defaultT.toFixed(2)
    );
    setInputError(null);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseLocalizedNumber(textInput, locale);
    if (!parsed.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyParameterT(parsed.value);
  };

  const {
    origin2D,
    ringRadiiPx,
    spokeLines,
    curvePath,
    sweptSectorPath,
    pos2D,
    urTip2D,
    uThetaTip2D,
    velTip2D,
    accTip2D
  } = useMemo(() => {
    const steps = 96;
    const curvePts: PolarVector2D[] = [];
    for (let i = 0; i <= steps; i++) {
      const tau = spec.minT + ((spec.maxT - spec.minT) * i) / steps;
      curvePts.push(evaluatePolarTrajectoryXY(modelId, tau));
    }

    const sweptSteps = 44;
    const sweptPts: PolarVector2D[] = [];
    for (let i = 0; i <= sweptSteps; i++) {
      const tau = spec.minT + ((result.parameterT - spec.minT) * i) / sweptSteps;
      sweptPts.push(evaluatePolarTrajectoryXY(modelId, tau));
    }

    const allPts: PolarVector2D[] = [
      { x: 0, y: 0 },
      ...curvePts,
      result.positionXY
    ];

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let maxR = 1;
    for (const pt of allPts) {
      if (pt.x < minX) minX = pt.x;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.y > maxY) maxY = pt.y;
      const rr = Math.hypot(pt.x, pt.y);
      if (rr > maxR) maxR = rr;
    }

    const padX = Math.max(0.8, (maxX - minX) * 0.22);
    const padY = Math.max(0.8, (maxY - minY) * 0.22);
    const spanX = Math.max(1e-6, maxX - minX + 2 * padX);
    const spanY = Math.max(1e-6, maxY - minY + 2 * padY);
    const scale = Math.min(460 / spanX, 290 / spanY);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    const toSvg = (pt: PolarVector2D) => ({
      x: 290 + (pt.x - midX) * scale,
      y: 190 - (pt.y - midY) * scale
    });

    const origin = toSvg({ x: 0, y: 0 });
    const rings = [0.33, 0.66, 1.0].map((frac) => maxR * frac * scale);

    const spokes = [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      const outer = toSvg({
        x: maxR * 1.05 * Math.cos(rad),
        y: maxR * 1.05 * Math.sin(rad)
      });
      return {
        deg,
        x1: origin.x,
        y1: origin.y,
        x2: outer.x,
        y2: outer.y
      };
    });

    const cPath = curvePts
      .map((pt, i) => {
        const s = toSvg(pt);
        return `${i === 0 ? 'M' : 'L'} ${roundSvg(s.x)} ${roundSvg(s.y)}`;
      })
      .join(' ');

    const sectorPath =
      result.parameterT > spec.minT + 1e-6
        ? [
            `M ${roundSvg(origin.x)} ${roundSvg(origin.y)}`,
            ...sweptPts.map((pt) => {
              const s = toSvg(pt);
              return `L ${roundSvg(s.x)} ${roundSvg(s.y)}`;
            }),
            'Z'
          ].join(' ')
        : '';

    const p0 = toSvg(result.positionXY);

    const unitTip = (u: PolarVector2D, lenPx: number) => ({
      x: p0.x + u.x * lenPx,
      y: p0.y - u.y * lenPx
    });

    const scaledVecTip = (v: PolarVector2D, maxLenPx: number) => {
      const mag = Math.hypot(v.x, v.y);
      if (mag < 1e-6) return p0;
      const len = Math.min(maxLenPx, Math.max(24, mag * 14));
      return {
        x: p0.x + (v.x / mag) * len,
        y: p0.y - (v.y / mag) * len
      };
    };

    return {
      origin2D: origin,
      ringRadiiPx: rings,
      spokeLines: spokes,
      curvePath: cPath,
      sweptSectorPath: sectorPath,
      pos2D: p0,
      urTip2D: unitTip(result.unitRadialUr, 44),
      uThetaTip2D: unitTip(result.unitTransverseUTheta, 44),
      velTip2D: scaledVecTip(result.velocityXY, 72),
      accTip2D: scaledVecTip(result.accelerationXY, 76)
    };
  }, [modelId, spec.minT, spec.maxT, result]);

  return (
    <section
      aria-labelledby="polar-kinematics-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="polar-kinematics-studio-heading"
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
          {t('resetButton')}
        </button>
      </div>

      {/* Model Selector */}
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t('modelSelectorLabel')}
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => {
            const active = m.id === modelId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModelChange(m.id)}
                aria-pressed={active}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-sky-600 bg-sky-50/80 text-slate-900 shadow-xs dark:border-sky-400 dark:bg-sky-950/50 dark:text-white'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200'
                }`}
              >
                <div className="text-xs font-bold">
                  {t(`models.${m.id}.title`)}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  {t(`models.${m.id}.desc`)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Formula Bar */}
      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.formulaLatex}
            ariaLabel="Polar trajectory r(t) and theta(t) equations"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.polarEquationsLatex}
            ariaLabel="Polar velocity, radial acceleration, transverse Coriolis acceleration, and Kepler areal rate equations"
          />
        </div>
      </div>

      {/* Main Grid: Controls + 2D Polar Radar & Kepler SVG */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between">
              <label
                htmlFor="polar-kinematics-t-slider"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                {t('parameterLabel')}
              </label>
              <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                t = {formatNum(result.parameterT, 2)} · r ={' '}
                {formatNum(result.r, 2)}
              </span>
            </div>

            <input
              id="polar-kinematics-t-slider"
              type="range"
              min={spec.minT}
              max={spec.maxT}
              step={spec.stepT}
              value={result.parameterT}
              onChange={(e) => applyParameterT(Number(e.target.value))}
              className="mt-3 w-full accent-sky-600"
            />

            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{formatNum(spec.minT, 2)}</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    applyParameterT(result.parameterT - spec.stepT)
                  }
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  -{formatNum(spec.stepT, 2)}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyParameterT(result.parameterT + spec.stepT)
                  }
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  +{formatNum(spec.stepT, 2)}
                </button>
              </div>
              <span>{formatNum(spec.maxT, 2)}</span>
            </div>

            <form onSubmit={handleTextSubmit} className="mt-4 flex gap-2">
              <div className="flex-1">
                <label htmlFor="polar-kinematics-t-input" className="sr-only">
                  {t('inputAriaLabel')}
                </label>
                <input
                  id="polar-kinematics-t-input"
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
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
              <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
                {inputError}
              </p>
            ) : null}
          </div>

          {/* 4 Diagnostic Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div
              data-testid="metric-polar-velocity"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.velocityPolar')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                |v| = {formatNum(result.speed, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                v_r = {formatNum(result.vRadial, 3)} · v_θ ={' '}
                {formatNum(result.vTransverse, 3)}
              </div>
            </div>

            <div
              data-testid="metric-polar-radial-accel"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.radialAccel')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                a_r = {formatNum(result.aRadial, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                r̈ = {formatNum(result.rDoubleDot, 3)} · -rθ̇² ={' '}
                {formatNum(result.centripetalTerm, 3)}
              </div>
            </div>

            <div
              data-testid="metric-polar-transverse-accel"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.transverseAccel')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-purple-700 dark:text-purple-300">
                a_θ = {formatNum(result.aTransverse, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                2ṙθ̇ = {formatNum(result.coriolisTerm, 3)} · θ ={' '}
                {formatNum(result.thetaRad, 2)} rad
              </div>
            </div>

            <div
              data-testid="metric-polar-areal-kepler"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.arealRateKepler')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                dA/dt = {formatNum(result.arealVelocityDaDt, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                |a| = {formatNum(result.accelNorm, 6)} · h ={' '}
                {formatNum(result.angularMomentumH, 3)}
              </div>
            </div>
          </div>
        </div>

        {/* 2D Polar Radar Grid, Swept Area Sector & Moving Basis SVG */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-4">
            <svg
              viewBox="0 0 580 380"
              role="img"
              aria-label={t('canvasAria')}
              className="h-auto w-full"
            >
              <defs>
                <marker
                  id="arrow-polar-ur"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
                </marker>
                <marker
                  id="arrow-polar-utheta"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#a78bfa" />
                </marker>
                <marker
                  id="arrow-polar-vel"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
                </marker>
                <marker
                  id="arrow-polar-acc"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
                </marker>
              </defs>

              {/* Concentric Polar Range Rings */}
              {ringRadiiPx.map((rad, idx) => (
                <circle
                  key={idx}
                  cx={roundSvg(origin2D.x)}
                  cy={roundSvg(origin2D.y)}
                  r={roundSvg(rad)}
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              ))}

              {/* Radial Spokes */}
              {spokeLines.map((sp) => (
                <line
                  key={sp.deg}
                  x1={roundSvg(sp.x1)}
                  y1={roundSvg(sp.y1)}
                  x2={roundSvg(sp.x2)}
                  y2={roundSvg(sp.y2)}
                  stroke="#1e293b"
                  strokeWidth="1"
                />
              ))}

              {/* Swept Polar Sector (Kepler II Area) */}
              {sweptSectorPath ? (
                <path
                  d={sweptSectorPath}
                  fill="#0ea5e9"
                  fillOpacity="0.16"
                  stroke="#38bdf8"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              ) : null}

              {/* Full Polar Trajectory Curve */}
              <path
                d={curvePath}
                fill="none"
                stroke="#818cf8"
                strokeWidth="2.8"
              />

              {/* Radial Position Ray O -> P */}
              <line
                x1={roundSvg(origin2D.x)}
                y1={roundSvg(origin2D.y)}
                x2={roundSvg(pos2D.x)}
                y2={roundSvg(pos2D.y)}
                stroke="#94a3b8"
                strokeWidth="1.5"
                strokeDasharray="5 3"
              />

              {/* Focus / Polar Origin O */}
              <circle
                cx={roundSvg(origin2D.x)}
                cy={roundSvg(origin2D.y)}
                r="4.5"
                fill="#fbbf24"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x={roundSvg(origin2D.x + 8)}
                y={roundSvg(origin2D.y + 14)}
                fill="#fde68a"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                O
              </text>

              {/* Moving Radial Basis Vector u_r */}
              <line
                x1={roundSvg(pos2D.x)}
                y1={roundSvg(pos2D.y)}
                x2={roundSvg(urTip2D.x)}
                y2={roundSvg(urTip2D.y)}
                stroke="#38bdf8"
                strokeWidth="2.2"
                markerEnd="url(#arrow-polar-ur)"
              />
              <text
                x={roundSvg(urTip2D.x + 6)}
                y={roundSvg(urTip2D.y - 4)}
                fill="#7dd3fc"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                u_r
              </text>

              {/* Moving Transverse Basis Vector u_theta */}
              <line
                x1={roundSvg(pos2D.x)}
                y1={roundSvg(pos2D.y)}
                x2={roundSvg(uThetaTip2D.x)}
                y2={roundSvg(uThetaTip2D.y)}
                stroke="#a78bfa"
                strokeWidth="2.2"
                markerEnd="url(#arrow-polar-utheta)"
              />
              <text
                x={roundSvg(uThetaTip2D.x + 6)}
                y={roundSvg(uThetaTip2D.y - 4)}
                fill="#ddd6fe"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                u_θ
              </text>

              {/* Polar Velocity Vector v(t) */}
              <line
                x1={roundSvg(pos2D.x)}
                y1={roundSvg(pos2D.y)}
                x2={roundSvg(velTip2D.x)}
                y2={roundSvg(velTip2D.y)}
                stroke="#34d399"
                strokeWidth="2.8"
                markerEnd="url(#arrow-polar-vel)"
              />
              <text
                x={roundSvg(velTip2D.x + 6)}
                y={roundSvg(velTip2D.y - 4)}
                fill="#6ee7b7"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                v(t)
              </text>

              {/* Polar Acceleration Vector a(t) */}
              <line
                x1={roundSvg(pos2D.x)}
                y1={roundSvg(pos2D.y)}
                x2={roundSvg(accTip2D.x)}
                y2={roundSvg(accTip2D.y)}
                stroke="#f59e0b"
                strokeWidth="3"
                markerEnd="url(#arrow-polar-acc)"
              />
              <text
                x={roundSvg(accTip2D.x + 6)}
                y={roundSvg(accTip2D.y + 12)}
                fill="#fcd34d"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                a(t)
              </text>

              {/* Moving Particle P(r, theta) */}
              <circle
                cx={roundSvg(pos2D.x)}
                cy={roundSvg(pos2D.y)}
                r="6"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="2"
              />
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{t('legend.movingBasis')}</span>
              <span>{t('legend.velocityAndAccel')}</span>
              <span>{t('legend.sweptSector')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible 5-Row Sample Table */}
      <div className="mt-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('table.title')}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colT')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colR')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colSpeed')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colAR')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colATheta')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colDaDt')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {result.samples.map((row) => {
                const isActive = Math.abs(row.t - result.parameterT) < 1e-6;
                return (
                  <tr
                    key={row.t}
                    className={
                      isActive
                        ? 'bg-sky-50/80 font-bold text-sky-900 dark:bg-sky-950/40 dark:text-sky-200'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2">{formatNum(row.t, 2)}</td>
                    <td className="px-3 py-2">{formatNum(row.r, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.speed, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.aRadial, 4)}</td>
                    <td className="px-3 py-2">
                      {formatNum(row.aTransverse, 4)}
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.arealVelocityDaDt, 4)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
