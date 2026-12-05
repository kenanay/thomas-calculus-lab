'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateQuadricSurface,
  getQuadricSurfaceModel,
  listQuadricSurfaceModels,
  type QuadricSurfaceModelId,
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
  const cy = 205;
  const scale = 23;
  const px = cx + (v.y - v.x * 0.65) * scale;
  const py = cy - (v.z - v.x * 0.36 - v.y * 0.22) * scale;
  return { x: px, y: py };
}

function buildEllipseLoopPath(
  semiA: number,
  semiB: number,
  zHeight: number
): string {
  const steps = 36;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const theta = (2 * Math.PI * i) / steps;
    const x = semiA * Math.cos(theta);
    const y = semiB * Math.sin(theta);
    const p = projectIso3D({ x, y, z: zHeight });
    pts.push(`${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function buildMeridianPath(
  modelId: QuadricSurfaceModelId,
  semiA: number,
  semiB: number,
  semiC: number,
  inXZPlane: boolean
): string {
  const steps = 28;
  const pts: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const u = -1 + (2 * i) / steps;
    let x = 0;
    let y = 0;
    let z = 0;

    if (modelId === 'ellipsoid-level-surface') {
      const phi = Math.PI * u;
      if (inXZPlane) {
        x = semiA * Math.cos(phi);
        z = semiC * Math.sin(phi) * 0.75;
      } else {
        y = semiB * Math.cos(phi);
        z = semiC * Math.sin(phi) * 0.75;
      }
    } else if (modelId === 'elliptic-paraboloid-bowl') {
      const t = u * 2.4;
      if (inXZPlane) {
        x = t;
        z = (t * t) / (semiA * semiA);
      } else {
        y = t * 1.2;
        z = (y * y) / (semiB * semiB);
      }
    } else if (modelId === 'hyperbolic-paraboloid-saddle') {
      const t = u * 2.4;
      if (inXZPlane) {
        x = t;
        z = -(t * t) / (semiA * semiA);
      } else {
        y = t;
        z = (t * t) / (semiB * semiB);
      }
    } else {
      z = u * 2.4;
      const scale = Math.sqrt(1 + (z * z) / (semiC * semiC));
      if (inXZPlane) {
        x = semiA * scale;
      } else {
        y = semiB * scale;
      }
    }

    const p = projectIso3D({ x, y, z });
    pts.push(`${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function QuadricSurfacesStudio() {
  const t = useTranslations('QuadricSurfacesLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listQuadricSurfaceModels(), []);
  const [modelId, setModelId] = useState<QuadricSurfaceModelId>(
    'ellipsoid-level-surface'
  );
  const spec = useMemo(() => getQuadricSurfaceModel(modelId), [modelId]);

  const [parameterS, setParameterS] = useState<number>(spec.defaultS);
  const [textInput, setTextInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateQuadricSurface({
        modelId,
        parameterS
      }),
    [modelId, parameterS]
  );

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const applyParameterS = (nextVal: number) => {
    const clamped = Math.min(spec.maxS, Math.max(spec.minS, nextVal));
    setParameterS(clamped);
    setTextInput(formatNum(clamped, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: QuadricSurfaceModelId) => {
    const nextSpec = getQuadricSurfaceModel(nextId);
    setModelId(nextId);
    setParameterS(nextSpec.defaultS);
    setTextInput(
      locale === 'tr'
        ? nextSpec.defaultS.toFixed(2).replace('.', ',')
        : nextSpec.defaultS.toFixed(2)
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
    applyParameterS(parsed.value);
  };

  const handleReset = () => {
    applyParameterS(spec.defaultS);
  };

  const origin2D = projectIso3D({ x: 0, y: 0, z: 0 });
  const xAxis2D = projectIso3D({ x: 4.5, y: 0, z: 0 });
  const yAxis2D = projectIso3D({ x: 0, y: 4.5, z: 0 });
  const zAxis2D = projectIso3D({ x: 0, y: 0, z: 4.2 });

  const wireframeZLevels = [-1.5, -0.75, 0, 0.75, 1.5];
  const wireframeLoops = wireframeZLevels.map((zLev) => {
    const row = evaluateQuadricSurface({ modelId, parameterS: zLev });
    return {
      key: zLev,
      path: buildEllipseLoopPath(
        row.traceSemiAxisA,
        row.traceSemiAxisB,
        row.surfaceZ * 0.75
      )
    };
  });

  const activeTracePath = buildEllipseLoopPath(
    result.traceSemiAxisA,
    result.traceSemiAxisB,
    result.surfaceZ * 0.75
  );

  const meridianXZ = buildMeridianPath(
    modelId,
    result.semiAxisA,
    result.semiAxisB,
    result.semiAxisC,
    true
  );
  const meridianYZ = buildMeridianPath(
    modelId,
    result.semiAxisA,
    result.semiAxisB,
    result.semiAxisC,
    false
  );

  const activeCenter2D = projectIso3D({
    x: 0,
    y: 0,
    z: result.surfaceZ * 0.75
  });
  const activeVertexA2D = projectIso3D({
    x: result.traceSemiAxisA,
    y: 0,
    z: result.surfaceZ * 0.75
  });

  return (
    <section
      aria-labelledby="quadric-surfaces-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="quadric-surfaces-studio-heading"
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
            ariaLabel="Standard quadric surface equation"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.traceLatex}
            ariaLabel="Cross-sectional trace semi-axes and area formula"
          />
        </div>
      </div>

      {/* Main Grid: Controls + 3D SVG Canvas */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between">
              <label
                htmlFor="quadric-surfaces-s-slider"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                {t('parameterLabel')}
              </label>
              <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                s = {formatNum(result.parameterS, 2)}
              </span>
            </div>

            <input
              id="quadric-surfaces-s-slider"
              type="range"
              min={spec.minS}
              max={spec.maxS}
              step={spec.stepS}
              value={result.parameterS}
              onChange={(e) => applyParameterS(Number(e.target.value))}
              className="mt-3 w-full accent-sky-600"
            />

            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{formatNum(spec.minS, 1)}</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => applyParameterS(result.parameterS - spec.stepS)}
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  -{formatNum(spec.stepS, 2)}
                </button>
                <button
                  type="button"
                  onClick={() => applyParameterS(result.parameterS + spec.stepS)}
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  +{formatNum(spec.stepS, 2)}
                </button>
              </div>
              <span>{formatNum(spec.maxS, 1)}</span>
            </div>

            <form onSubmit={handleTextSubmit} className="mt-4 flex gap-2">
              <div className="flex-1">
                <label htmlFor="quadric-surfaces-s-input" className="sr-only">
                  {t('inputAriaLabel')}
                </label>
                <input
                  id="quadric-surfaces-s-input"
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
              data-testid="metric-trace-scale"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.traceScale')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                z = {formatNum(result.surfaceZ, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                k(s) = {formatNum(result.traceScaleK, 6)}
              </div>
            </div>

            <div
              data-testid="metric-trace-axes"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.traceAxes')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                a(s) = {formatNum(result.traceSemiAxisA, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                b(s) = {formatNum(result.traceSemiAxisB, 6)}
              </div>
            </div>

            <div
              data-testid="metric-trace-area"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.traceArea')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                A(s) = {formatNum(result.traceArea, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                (a, b, c) = ({formatNum(result.semiAxisA, 1)};{' '}
                {formatNum(result.semiAxisB, 1)}; {formatNum(result.semiAxisC, 1)})
              </div>
            </div>

            <div
              data-testid="metric-curvature-signature"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.curvatureSignature')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                K = {formatNum(result.gaussianCurvatureProduct, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                (λ_x, λ_y) = ({formatNum(result.eigenvalueLambdaX, 2)};{' '}
                {formatNum(result.eigenvalueLambdaY, 2)})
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

              {/* Wireframe horizontal loops */}
              {wireframeLoops.map((loop) => (
                <path
                  key={loop.key}
                  d={loop.path}
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.35)"
                  strokeWidth="1.2"
                />
              ))}

              {/* Principal meridians (xz and yz traces) */}
              <path
                d={meridianXZ}
                fill="none"
                stroke="#818cf8"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <path
                d={meridianYZ}
                fill="none"
                stroke="#34d399"
                strokeWidth="2"
                strokeDasharray="5 3"
              />

              {/* Highlighted active cross-sectional trace at parameter s */}
              <path
                d={activeTracePath}
                fill="rgba(56, 189, 248, 0.18)"
                stroke="#38bdf8"
                strokeWidth="2.8"
              />

              {/* Semi-axis radius segment on active trace */}
              <line
                x1={activeCenter2D.x}
                y1={activeCenter2D.y}
                x2={activeVertexA2D.x}
                y2={activeVertexA2D.y}
                stroke="#f59e0b"
                strokeWidth="2.2"
              />
              <circle
                cx={activeCenter2D.x}
                cy={activeCenter2D.y}
                r="4.5"
                fill="#f59e0b"
              />
              <circle
                cx={activeVertexA2D.x}
                cy={activeVertexA2D.y}
                r="5.5"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x={activeVertexA2D.x + 8}
                y={activeVertexA2D.y - 6}
                fill="#7dd3fc"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                a(s)
              </text>
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{t('legend.activeTrace')}</span>
              <span>{t('legend.meridians')}</span>
              <span>{t('legend.semiAxes')}</span>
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
                  {t('table.colS')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colZ')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colScaleK')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colAxes')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colArea')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {result.samples.map((row) => {
                const isActive = Math.abs(row.s - result.parameterS) < 1e-6;
                return (
                  <tr
                    key={row.s}
                    className={
                      isActive
                        ? 'bg-sky-50/80 font-bold text-sky-900 dark:bg-sky-950/40 dark:text-sky-200'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2">{formatNum(row.s, 2)}</td>
                    <td className="px-3 py-2">{formatNum(row.surfaceZ, 4)}</td>
                    <td className="px-3 py-2">
                      {formatNum(row.traceScaleK, 4)}
                    </td>
                    <td className="px-3 py-2">
                      ({formatNum(row.traceSemiAxisA, 4)};{' '}
                      {formatNum(row.traceSemiAxisB, 4)})
                    </td>
                    <td className="px-3 py-2">{formatNum(row.traceArea, 4)}</td>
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
