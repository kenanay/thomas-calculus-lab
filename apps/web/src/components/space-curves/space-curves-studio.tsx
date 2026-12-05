'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateSpaceCurve,
  getSpaceCurveModel,
  listSpaceCurveModels,
  type SpaceCurveModelId,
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

function projectIso3D(v: Vector3D): { x: number; y: number } {
  const cx = 290;
  const cy = 225;
  const scale = 22;
  const px = cx + (v.y - v.x * 0.65) * scale;
  const py = cy - (v.z * 0.72 - v.x * 0.36 - v.y * 0.22) * scale;
  return { x: px, y: py };
}

function buildSpaceCurvePath(
  modelId: SpaceCurveModelId,
  minT: number,
  maxT: number
): string {
  const steps = 64;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const tVal = minT + ((maxT - minT) * i) / steps;
    const ev = evaluateSpaceCurve({ modelId, parameterT: tVal });
    const p = projectIso3D(ev.positionR);
    pts.push(`${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function SpaceCurvesStudio() {
  const t = useTranslations('SpaceCurvesLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listSpaceCurveModels(), []);
  const [modelId, setModelId] = useState<SpaceCurveModelId>('circular-helix');
  const spec = useMemo(() => getSpaceCurveModel(modelId), [modelId]);

  const [parameterT, setParameterT] = useState<number>(spec.defaultT);
  const [textInput, setTextInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateSpaceCurve({
        modelId,
        parameterT
      }),
    [modelId, parameterT]
  );

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const formatVec = (v: Vector3D, digits = 2) =>
    `⟨${formatNum(v.x, digits)}; ${formatNum(v.y, digits)}; ${formatNum(v.z, digits)}⟩`;

  const applyParameterT = (nextVal: number) => {
    const clamped = Math.min(spec.maxT, Math.max(spec.minT, nextVal));
    setParameterT(clamped);
    setTextInput(formatNum(clamped, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: SpaceCurveModelId) => {
    const nextSpec = getSpaceCurveModel(nextId);
    setModelId(nextId);
    setParameterT(nextSpec.defaultT);
    setTextInput(
      locale === 'tr'
        ? nextSpec.defaultT.toFixed(2).replace('.', ',')
        : nextSpec.defaultT.toFixed(2)
    );
    setInputError(null);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseLocalizedNumber(textInput, locale);
    if (!parsed.ok || !Number.isFinite(parsed.value)) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyParameterT(parsed.value);
  };

  const handleReset = () => {
    applyParameterT(spec.defaultT);
  };

  const origin2D = projectIso3D({ x: 0, y: 0, z: 0 });
  const xAxis2D = projectIso3D({ x: 4.5, y: 0, z: 0 });
  const yAxis2D = projectIso3D({ x: 0, y: 4.5, z: 0 });
  const zAxis2D = projectIso3D({ x: 0, y: 0, z: 5.2 });

  const curvePath = useMemo(
    () => buildSpaceCurvePath(modelId, spec.minT, spec.maxT),
    [modelId, spec.minT, spec.maxT]
  );

  const pos2D = projectIso3D(result.positionR);
  const velTip2D = projectIso3D({
    x: result.positionR.x + result.unitTangentT.x * 1.8,
    y: result.positionR.y + result.unitTangentT.y * 1.8,
    z: result.positionR.z + result.unitTangentT.z * 1.8
  });

  const accScale =
    result.accelerationNorm > 1e-9 ? 1.4 / result.accelerationNorm : 0;
  const accTip2D = projectIso3D({
    x: result.positionR.x + result.accelerationA.x * accScale,
    y: result.positionR.y + result.accelerationA.y * accScale,
    z: result.positionR.z + result.accelerationA.z * accScale
  });

  return (
    <section
      aria-labelledby="space-curves-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="space-curves-studio-heading"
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
            ariaLabel="Vector-valued position and velocity equation"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.derivativeLatex}
            ariaLabel="Speed, unit tangent vector, and acceleration formula"
          />
        </div>
      </div>

      {/* Main Grid: Controls + 3D SVG Canvas */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between">
              <label
                htmlFor="space-curves-t-slider"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                {t('parameterLabel')}
              </label>
              <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                t = {formatNum(result.parameterT, 2)}
              </span>
            </div>

            <input
              id="space-curves-t-slider"
              type="range"
              min={spec.minT}
              max={spec.maxT}
              step={spec.stepT}
              value={result.parameterT}
              onChange={(e) => applyParameterT(Number(e.target.value))}
              className="mt-3 w-full accent-sky-600"
            />

            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{formatNum(spec.minT, 1)}</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => applyParameterT(result.parameterT - spec.stepT)}
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  -{formatNum(spec.stepT, 2)}
                </button>
                <button
                  type="button"
                  onClick={() => applyParameterT(result.parameterT + spec.stepT)}
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  +{formatNum(spec.stepT, 2)}
                </button>
              </div>
              <span>{formatNum(spec.maxT, 1)}</span>
            </div>

            <form onSubmit={handleTextSubmit} className="mt-4 flex gap-2">
              <div className="flex-1">
                <label htmlFor="space-curves-t-input" className="sr-only">
                  {t('inputAriaLabel')}
                </label>
                <input
                  id="space-curves-t-input"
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
              data-testid="metric-position-vector"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.positionVector')}
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                r(t) = {formatVec(result.positionR, 4)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                |r(t)| = {formatNum(result.positionNorm, 6)}
              </div>
            </div>

            <div
              data-testid="metric-velocity-speed"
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
              data-testid="metric-unit-tangent"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.unitTangent')}
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-sky-700 dark:text-sky-300">
                T(t) = {formatVec(result.unitTangentT, 4)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                r·v = {formatNum(result.dotRV, 6)}
              </div>
            </div>

            <div
              data-testid="metric-acceleration"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.acceleration')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                |a(t)| = {formatNum(result.accelerationNorm, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                v·a = {formatNum(result.dotVA, 6)}
              </div>
            </div>
          </div>
        </div>

        {/* Isometric 3D SVG Canvas */}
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
                  id="arrow-tangent"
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
                  id="arrow-accel"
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

              {/* Coordinate axes */}
              <line
                x1={origin2D.x}
                y1={origin2D.y}
                x2={xAxis2D.x}
                y2={xAxis2D.y}
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x={xAxis2D.x - 12}
                y={xAxis2D.y + 14}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                +x
              </text>

              <line
                x1={origin2D.x}
                y1={origin2D.y}
                x2={yAxis2D.x}
                y2={yAxis2D.y}
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x={yAxis2D.x + 6}
                y={yAxis2D.y + 4}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                +y
              </text>

              <line
                x1={origin2D.x}
                y1={origin2D.y}
                x2={zAxis2D.x}
                y2={zAxis2D.y}
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x={zAxis2D.x + 6}
                y={zAxis2D.y + 4}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                +z
              </text>

              {/* 3D Space Curve Path */}
              <path
                d={curvePath}
                fill="none"
                stroke="#818cf8"
                strokeWidth="2.5"
              />

              {/* Position vector from origin to r(t) */}
              <line
                x1={origin2D.x}
                y1={origin2D.y}
                x2={pos2D.x}
                y2={pos2D.y}
                stroke="#38bdf8"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />

              {/* Unit Tangent / Velocity Vector T(t) */}
              <line
                x1={pos2D.x}
                y1={pos2D.y}
                x2={velTip2D.x}
                y2={velTip2D.y}
                stroke="#34d399"
                strokeWidth="2.8"
                markerEnd="url(#arrow-tangent)"
              />
              <text
                x={velTip2D.x + 6}
                y={velTip2D.y - 4}
                fill="#6ee7b7"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                T(t)
              </text>

              {/* Acceleration Vector a(t) */}
              <line
                x1={pos2D.x}
                y1={pos2D.y}
                x2={accTip2D.x}
                y2={accTip2D.y}
                stroke="#f59e0b"
                strokeWidth="2.4"
                markerEnd="url(#arrow-accel)"
              />
              <text
                x={accTip2D.x - 24}
                y={accTip2D.y - 6}
                fill="#fcd34d"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                a(t)
              </text>

              {/* Moving particle r(t) */}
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
                y={pos2D.y + 14}
                fill="#7dd3fc"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                r(t)
              </text>
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{t('legend.curveAndPosition')}</span>
              <span>{t('legend.tangentVelocity')}</span>
              <span>{t('legend.accelerationVector')}</span>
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
                  {t('table.colSpeed')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colTangent')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colAccelNorm')}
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
                    <td className="px-3 py-2">
                      {formatVec(row.positionR, 2)}
                    </td>
                    <td className="px-3 py-2">{formatNum(row.speed, 4)}</td>
                    <td className="px-3 py-2">
                      {formatVec(row.unitTangentT, 3)}
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.accelerationNorm, 4)}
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
