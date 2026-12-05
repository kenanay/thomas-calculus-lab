'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateProjectileMotion,
  getProjectileModel,
  listProjectileModels,
  type ProjectileModelId,
  type Vector3D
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

function projectProjectileIso(
  v: Vector3D,
  maxRangeX: number,
  maxHeightZ: number,
  maxDriftY: number
): { x: number; y: number } {
  const safeX = Math.max(12, maxRangeX);
  const safeZ = Math.max(10, maxHeightZ);
  const safeY = Math.max(8, Math.abs(maxDriftY));

  const nx = v.x / safeX;
  const nz = v.z / safeZ;
  const ny = v.y / safeY;

  const px = 62 + nx * 410 + ny * 38;
  const py = 310 - nz * 220 + ny * 26;
  return { x: px, y: py };
}

export function ProjectileMotionStudio() {
  const t = useTranslations('ProjectileMotionLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listProjectileModels(), []);
  const [modelId, setModelId] = useState<ProjectileModelId>('ideal-projectile-45');
  const spec = useMemo(() => getProjectileModel(modelId), [modelId]);

  const [parameterT, setParameterT] = useState<number>(spec.defaultT);
  const [initialSpeed, setInitialSpeed] = useState<number>(spec.defaultSpeed);
  const [launchAngleDeg, setLaunchAngleDeg] = useState<number>(
    spec.defaultAngleDeg
  );
  const [textInput, setTextInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateProjectileMotion({
        modelId,
        parameterT,
        initialSpeed: spec.isLaunchConfigurable ? initialSpeed : undefined,
        launchAngleDeg: spec.isLaunchConfigurable ? launchAngleDeg : undefined
      }),
    [modelId, parameterT, initialSpeed, launchAngleDeg, spec.isLaunchConfigurable]
  );

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const formatVec = (v: Vector3D, digits = 2) =>
    `⟨${formatNum(v.x, digits)}; ${formatNum(v.y, digits)}; ${formatNum(v.z, digits)}⟩`;

  const applyParameterT = (nextVal: number) => {
    const clamped = Math.min(result.flightTime, Math.max(0, nextVal));
    setParameterT(clamped);
    setTextInput(formatNum(clamped, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: ProjectileModelId) => {
    const nextSpec = getProjectileModel(nextId);
    setModelId(nextId);
    setInitialSpeed(nextSpec.defaultSpeed);
    setLaunchAngleDeg(nextSpec.defaultAngleDeg);
    setParameterT(nextSpec.defaultT);
    setTextInput(
      locale === 'tr'
        ? nextSpec.defaultT.toFixed(2).replace('.', ',')
        : nextSpec.defaultT.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    setInitialSpeed(spec.defaultSpeed);
    setLaunchAngleDeg(spec.defaultAngleDeg);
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
    curvePath,
    shadowPath,
    origin2D,
    groundEnd2D,
    pos2D,
    groundPos2D,
    velTip2D,
    gravTip2D,
    peak2D
  } = useMemo(() => {
    const steps = 60;
    const curvePts: string[] = [];
    const shadowPts: string[] = [];
    let peakRes = result.positionR;
    let bestZ = -Infinity;

    for (let i = 0; i <= steps; i++) {
      const tau = (result.flightTime * i) / steps;
      const ev = evaluateProjectileMotion({
        modelId,
        parameterT: tau,
        initialSpeed: spec.isLaunchConfigurable ? initialSpeed : undefined,
        launchAngleDeg: spec.isLaunchConfigurable ? launchAngleDeg : undefined
      });
      if (ev.positionR.z > bestZ) {
        bestZ = ev.positionR.z;
        peakRes = ev.positionR;
      }
      const p3 = projectProjectileIso(
        ev.positionR,
        result.horizontalRange,
        result.maxHeight,
        result.impactCrosswindDrift
      );
      const pGround = projectProjectileIso(
        { x: ev.positionR.x, y: ev.positionR.y, z: 0 },
        result.horizontalRange,
        result.maxHeight,
        result.impactCrosswindDrift
      );
      curvePts.push(`${i === 0 ? 'M' : 'L'} ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`);
      shadowPts.push(
        `${i === 0 ? 'M' : 'L'} ${pGround.x.toFixed(1)} ${pGround.y.toFixed(1)}`
      );
    }

    const proj = (pt: Vector3D) =>
      projectProjectileIso(
        pt,
        result.horizontalRange,
        result.maxHeight,
        result.impactCrosswindDrift
      );

    const o2 = proj({ x: 0, y: 0, z: 0 });
    const gEnd = proj({
      x: result.horizontalRange,
      y: result.impactCrosswindDrift,
      z: 0
    });
    const cur2 = proj(result.positionR);
    const curGround = proj({
      x: result.positionR.x,
      y: result.positionR.y,
      z: 0
    });

    const vScale = Math.max(0.25, result.horizontalRange / 120);
    const velTip = proj({
      x: result.positionR.x + (result.velocityV.x / (result.speed || 1)) * 8 * vScale,
      y: result.positionR.y + (result.velocityV.y / (result.speed || 1)) * 8 * vScale,
      z: result.positionR.z + (result.velocityV.z / (result.speed || 1)) * 4 * vScale
    });
    const gravTip = proj({
      x: result.positionR.x,
      y: result.positionR.y,
      z: Math.max(0, result.positionR.z - result.maxHeight * 0.28)
    });

    return {
      curvePath: curvePts.join(' '),
      shadowPath: shadowPts.join(' '),
      origin2D: o2,
      groundEnd2D: gEnd,
      pos2D: cur2,
      groundPos2D: curGround,
      velTip2D: velTip,
      gravTip2D: gravTip,
      peak2D: proj(peakRes)
    };
  }, [
    modelId,
    initialSpeed,
    launchAngleDeg,
    result.flightTime,
    result.horizontalRange,
    result.maxHeight,
    result.impactCrosswindDrift,
    result.positionR,
    result.velocityV,
    result.speed,
    spec.isLaunchConfigurable
  ]);

  return (
    <section
      aria-labelledby="projectile-motion-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="projectile-motion-studio-heading"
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
            tex={result.velocityIntegralLatex}
            ariaLabel="Velocity vector integral equation"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.positionIntegralLatex}
            ariaLabel="Position vector integral equation"
          />
        </div>
      </div>

      {/* Main Grid: Controls + 3D SVG Trajectory */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          {/* Time slider + numeric input */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between">
              <label
                htmlFor="projectile-t-slider"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                {t('parameterLabel')}
              </label>
              <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                t = {formatNum(result.parameterT, 2)} s
              </span>
            </div>

            <input
              id="projectile-t-slider"
              type="range"
              min={0}
              max={Number(result.flightTime.toFixed(2))}
              step={0.1}
              value={result.parameterT}
              onChange={(e) => applyParameterT(Number(e.target.value))}
              className="mt-3 w-full accent-sky-600"
            />

            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{formatNum(0, 1)}</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => applyParameterT(result.parameterT - 0.25)}
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  -{formatNum(0.25, 2)}
                </button>
                <button
                  type="button"
                  onClick={() => applyParameterT(result.parameterT + 0.25)}
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  +{formatNum(0.25, 2)}
                </button>
              </div>
              <span>{formatNum(result.flightTime, 2)} s</span>
            </div>

            <form onSubmit={handleTextSubmit} className="mt-4 flex gap-2">
              <div className="flex-1">
                <label htmlFor="projectile-t-input" className="sr-only">
                  {t('inputAriaLabel')}
                </label>
                <input
                  id="projectile-t-input"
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

            {/* Launch Speed & Angle Sliders (for configurable projectile scenarios) */}
            {result.isLaunchConfigurable ? (
              <div className="mt-4 space-y-3 border-t border-slate-200 pt-3 dark:border-slate-700">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="projectile-speed-slider"
                      className="font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t('initialSpeedLabel')}
                    </label>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                      v₀ = {formatNum(result.initialSpeed, 1)} m/s
                    </span>
                  </div>
                  <input
                    id="projectile-speed-slider"
                    type="range"
                    min={10}
                    max={40}
                    step={1}
                    value={initialSpeed}
                    onChange={(e) => setInitialSpeed(Number(e.target.value))}
                    className="mt-1.5 w-full accent-emerald-600"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="projectile-angle-slider"
                      className="font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t('launchAngleLabel')}
                    </label>
                    <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      α = {formatNum(result.launchAngleDeg, 0)}°
                    </span>
                  </div>
                  <input
                    id="projectile-angle-slider"
                    type="range"
                    min={15}
                    max={80}
                    step={5}
                    value={launchAngleDeg}
                    onChange={(e) => setLaunchAngleDeg(Number(e.target.value))}
                    className="mt-1.5 w-full accent-indigo-600"
                  />
                </div>
              </div>
            ) : (
              <p className="mt-3 border-t border-slate-200 pt-2.5 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300">
                {t('fixedIvpNote')}
              </p>
            )}
          </div>

          {/* 4 Diagnostic Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div
              data-testid="metric-projectile-position"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.positionVector')}
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                r(t) = {formatVec(result.positionR, 4)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                Δr(0→t) = {formatVec(result.deltaPositionIntegral, 2)}
              </div>
            </div>

            <div
              data-testid="metric-projectile-velocity"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.velocitySpeed')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                |v(t)| = {formatNum(result.speed, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                v(t) = {formatVec(result.velocityV, 2)}
              </div>
            </div>

            <div
              data-testid="metric-projectile-peak"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.maxHeightPeak')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                z_max = {formatNum(result.maxHeight, 6)} m
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                t_peak = {formatNum(result.peakTime, 4)} s
              </div>
            </div>

            <div
              data-testid="metric-projectile-range"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.rangeAndFlight')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                R = {formatNum(result.horizontalRange, 6)} m
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                T_flight = {formatNum(result.flightTime, 6)} s
              </div>
            </div>
          </div>
        </div>

        {/* Isometric 3D Projectile SVG Canvas */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-4">
            <svg
              viewBox="0 0 580 370"
              role="img"
              aria-label={t('canvasAria')}
              className="h-auto w-full"
            >
              <defs>
                <marker
                  id="arrow-proj-vel"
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
                  id="arrow-proj-grav"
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

              {/* Ground axes */}
              <line
                x1={40}
                y1={310}
                x2={530}
                y2={310}
                stroke="#475569"
                strokeWidth="1.5"
              />
              <line
                x1={62}
                y1={330}
                x2={62}
                y2={40}
                stroke="#475569"
                strokeWidth="1.5"
              />
              <text
                x={518}
                y={300}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                +x
              </text>
              <text
                x={70}
                y={50}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                +z
              </text>

              {/* Ground projection shadow (shows crosswind y-drift) */}
              <path
                d={shadowPath}
                fill="none"
                stroke="#64748b"
                strokeWidth="1.8"
                strokeDasharray="5 4"
              />

              {/* Drop line from projectile r(t) to ground */}
              <line
                x1={pos2D.x}
                y1={pos2D.y}
                x2={groundPos2D.x}
                y2={groundPos2D.y}
                stroke="#38bdf8"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />

              {/* Parabolic / 3D Trajectory */}
              <path
                d={curvePath}
                fill="none"
                stroke="#818cf8"
                strokeWidth="3"
              />

              {/* Origin & Peak Markers */}
              <circle cx={origin2D.x} cy={origin2D.y} r="4" fill="#94a3b8" />
              <circle cx={groundEnd2D.x} cy={groundEnd2D.y} r="4.5" fill="#cbd5e1" />
              <circle
                cx={peak2D.x}
                cy={peak2D.y}
                r="4.5"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.8"
              />

              {/* Velocity vector v(t) */}
              <line
                x1={pos2D.x}
                y1={pos2D.y}
                x2={velTip2D.x}
                y2={velTip2D.y}
                stroke="#34d399"
                strokeWidth="2.8"
                markerEnd="url(#arrow-proj-vel)"
              />
              <text
                x={velTip2D.x + 6}
                y={velTip2D.y - 4}
                fill="#6ee7b7"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                v(t)
              </text>

              {/* Gravity / Acceleration vector a(t) */}
              <line
                x1={pos2D.x}
                y1={pos2D.y}
                x2={gravTip2D.x}
                y2={gravTip2D.y}
                stroke="#f59e0b"
                strokeWidth="2.2"
                markerEnd="url(#arrow-proj-grav)"
              />
              <text
                x={gravTip2D.x + 6}
                y={gravTip2D.y + 4}
                fill="#fcd34d"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                a(t)
              </text>

              {/* Moving projectile r(t) */}
              <circle
                cx={pos2D.x}
                cy={pos2D.y}
                r="6.5"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text
                x={pos2D.x + 9}
                y={pos2D.y - 8}
                fill="#7dd3fc"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                r(t)
              </text>
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{t('legend.trajectory')}</span>
              <span>{t('legend.velocityVector')}</span>
              <span>{t('legend.gravityVector')}</span>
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
                  {t('table.colPosition')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colVelocity')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colSpeed')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colAccel')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {result.samples.map((row) => {
                const isActive = Math.abs(row.t - result.parameterT) < 0.05;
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
                    <td className="px-3 py-2">{formatVec(row.positionR, 2)}</td>
                    <td className="px-3 py-2">{formatVec(row.velocityV, 2)}</td>
                    <td className="px-3 py-2">{formatNum(row.speed, 4)}</td>
                    <td className="px-3 py-2">
                      {formatVec(row.accelerationA, 1)}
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
