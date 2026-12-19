'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateAccelerationComponents,
  evaluateAccelerationTrajectoryPoint,
  getAccelerationModel,
  listAccelerationModels,
  type AccelerationModelId,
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

function isoRaw(v: Vector3D): { u: number; w: number } {
  return {
    u: v.y - v.x * 0.65,
    w: -(v.z * 0.72 - v.x * 0.36 - v.y * 0.22)
  };
}

function roundSvg(val: number): string {
  return val.toFixed(2);
}

export function AccelerationComponentsStudio() {
  const t = useTranslations('AccelerationComponentsLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listAccelerationModels(), []);
  const [modelId, setModelId] = useState<AccelerationModelId>(
    'twisted-cubic-motion'
  );
  const spec = useMemo(() => getAccelerationModel(modelId), [modelId]);

  const [parameterT, setParameterT] = useState<number>(spec.defaultT);
  const [textInput, setTextInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateAccelerationComponents({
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

  const handleModelChange = (nextId: AccelerationModelId) => {
    const nextSpec = getAccelerationModel(nextId);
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
    curvePath,
    pos2D,
    aTTip2D,
    aNTip2D,
    aTotalTip2D,
    binormalTip2D,
    osculatingPlanePolygon
  } = useMemo(() => {
    const steps = 68;
    const curve3D: Vector3D[] = [];
    for (let i = 0; i <= steps; i++) {
      const tau = spec.minT + ((spec.maxT - spec.minT) * i) / steps;
      curve3D.push(evaluateAccelerationTrajectoryPoint(modelId, tau));
    }

    const allRaw = [...curve3D.map(isoRaw), isoRaw(result.positionR)];
    let minU = Infinity;
    let maxU = -Infinity;
    let minW = Infinity;
    let maxW = -Infinity;
    for (const pt of allRaw) {
      if (pt.u < minU) minU = pt.u;
      if (pt.u > maxU) maxU = pt.u;
      if (pt.w < minW) minW = pt.w;
      if (pt.w > maxW) maxW = pt.w;
    }

    const spanU = Math.max(1e-6, maxU - minU);
    const spanW = Math.max(1e-6, maxW - minW);
    const scale = Math.min(370 / spanU, 215 / spanW);
    const midU = (minU + maxU) / 2;
    const midW = (minW + maxW) / 2;

    const toSvg = (v: Vector3D) => {
      const r = isoRaw(v);
      return {
        x: 290 + (r.u - midU) * scale,
        y: 192 + (r.w - midW) * scale
      };
    };

    const cPath = curve3D
      .map((pt, i) => {
        const s = toSvg(pt);
        return `${i === 0 ? 'M' : 'L'} ${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
      })
      .join(' ');

    const p0 = toSvg(result.positionR);
    const rawOrigin = isoRaw(result.positionR);

    const screenDelta = (dir3D: Vector3D, lenPx: number) => {
      const rawTip = isoRaw({
        x: result.positionR.x + dir3D.x,
        y: result.positionR.y + dir3D.y,
        z: result.positionR.z + dir3D.z
      });
      const du = rawTip.u - rawOrigin.u;
      const dw = rawTip.w - rawOrigin.w;
      const mag = Math.hypot(du, dw) || 1;
      return {
        dx: (du / mag) * lenPx,
        dy: (dw / mag) * lenPx
      };
    };

    const maxComp = Math.max(1, Math.abs(result.aTangential), result.aNormal);
    const atLenPx = (result.aTangential / maxComp) * 68;
    const anLenPx = Math.max(16, (result.aNormal / maxComp) * 68);

    const dT = screenDelta(result.unitTangentT, 1);
    const dN = screenDelta(result.unitNormalN, 1);
    const dB = screenDelta(result.unitBinormalB, 48);

    const atTip = {
      x: p0.x + dT.dx * atLenPx,
      y: p0.y + dT.dy * atLenPx
    };
    const anTip = {
      x: p0.x + dN.dx * anLenPx,
      y: p0.y + dN.dy * anLenPx
    };
    const aTip = {
      x: p0.x + dT.dx * atLenPx + dN.dx * anLenPx,
      y: p0.y + dT.dy * atLenPx + dN.dy * anLenPx
    };
    const bTip = {
      x: p0.x + dB.dx,
      y: p0.y + dB.dy
    };

    const padT = 56;
    const padN = 48;
    const c1 = {
      x: p0.x - dT.dx * 24 - dN.dx * 16,
      y: p0.y - dT.dy * 24 - dN.dy * 16
    };
    const c2 = {
      x: p0.x + dT.dx * padT - dN.dx * 16,
      y: p0.y + dT.dy * padT - dN.dy * 16
    };
    const c3 = {
      x: p0.x + dT.dx * padT + dN.dx * padN,
      y: p0.y + dT.dy * padT + dN.dy * padN
    };
    const c4 = {
      x: p0.x - dT.dx * 24 + dN.dx * padN,
      y: p0.y - dT.dy * 24 + dN.dy * padN
    };
    const oscPoly = [c1, c2, c3, c4]
      .map((c) => `${roundSvg(c.x)},${roundSvg(c.y)}`)
      .join(' ');

    return {
      curvePath: cPath,
      pos2D: p0,
      aTTip2D: atTip,
      aNTip2D: anTip,
      aTotalTip2D: aTip,
      binormalTip2D: bTip,
      osculatingPlanePolygon: oscPoly
    };
  }, [modelId, spec.minT, spec.maxT, result]);

  return (
    <section
      aria-labelledby="acceleration-components-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="acceleration-components-studio-heading"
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
            ariaLabel="Space trajectory position, velocity, and acceleration equations"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.decompositionLatex}
            ariaLabel="Tangential acceleration, normal acceleration, curvature, and torsion expressions"
          />
        </div>
      </div>

      {/* Main Grid: Controls + Isometric TNB & Acceleration SVG */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between">
              <label
                htmlFor="accel-comp-t-slider"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                {t('parameterLabel')}
              </label>
              <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                t = {formatNum(result.parameterT, 2)}
              </span>
            </div>

            <input
              id="accel-comp-t-slider"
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
                <label htmlFor="accel-comp-t-input" className="sr-only">
                  {t('inputAriaLabel')}
                </label>
                <input
                  id="accel-comp-t-input"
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
              data-testid="metric-accel-tangential"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.tangentialComponent')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                a_T = {formatNum(result.aTangential, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                T = {formatVec(result.unitTangentT, 3)}
              </div>
            </div>

            <div
              data-testid="metric-accel-normal"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.normalComponent')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-purple-700 dark:text-purple-300">
                a_N = {formatNum(result.aNormal, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                N = {formatVec(result.unitNormalN, 3)}
              </div>
            </div>

            <div
              data-testid="metric-accel-total"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.totalAccelAndSpeed')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                |a| = {formatNum(result.accelNorm, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                |v| = {formatNum(result.speed, 4)} · a·B = {formatNum(result.binormalLeakageAB, 2)}
              </div>
            </div>

            <div
              data-testid="metric-tnb-torsion"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.torsionAndBinormal')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                τ = {formatNum(result.torsionTau, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                B = {formatVec(result.unitBinormalB, 3)}
              </div>
            </div>
          </div>
        </div>

        {/* Isometric 3D TNB Frame & Acceleration Parallelogram SVG */}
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
                  id="arrow-at"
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
                  id="arrow-an"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#c084fc" />
                </marker>
                <marker
                  id="arrow-atot"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
                </marker>
                <marker
                  id="arrow-binormal"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
                </marker>
              </defs>

              {/* Translucent Osculating Plane (spanned by T and N) */}
              <polygon
                points={osculatingPlanePolygon}
                fill="#1e293b"
                fillOpacity="0.65"
                stroke="#475569"
                strokeWidth="1"
              />

              {/* 3D Trajectory Curve */}
              <path
                d={curvePath}
                fill="none"
                stroke="#818cf8"
                strokeWidth="2.8"
              />

              {/* Orthogonal Decomposition Rectangle Edges */}
              <line
                x1={roundSvg(aTTip2D.x)}
                y1={roundSvg(aTTip2D.y)}
                x2={roundSvg(aTotalTip2D.x)}
                y2={roundSvg(aTotalTip2D.y)}
                stroke="#94a3b8"
                strokeWidth="1.3"
                strokeDasharray="4 3"
              />
              <line
                x1={roundSvg(aNTip2D.x)}
                y1={roundSvg(aNTip2D.y)}
                x2={roundSvg(aTotalTip2D.x)}
                y2={roundSvg(aTotalTip2D.y)}
                stroke="#94a3b8"
                strokeWidth="1.3"
                strokeDasharray="4 3"
              />

              {/* Binormal Vector B = T x N */}
              <line
                x1={roundSvg(pos2D.x)}
                y1={roundSvg(pos2D.y)}
                x2={roundSvg(binormalTip2D.x)}
                y2={roundSvg(binormalTip2D.y)}
                stroke="#38bdf8"
                strokeWidth="2.2"
                markerEnd="url(#arrow-binormal)"
              />
              <text
                x={roundSvg(binormalTip2D.x + 6)}
                y={roundSvg(binormalTip2D.y - 4)}
                fill="#7dd3fc"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                B
              </text>

              {/* Tangential Acceleration a_T * T */}
              {Math.abs(result.aTangential) > 1e-4 ? (
                <>
                  <line
                    x1={roundSvg(pos2D.x)}
                    y1={roundSvg(pos2D.y)}
                    x2={roundSvg(aTTip2D.x)}
                    y2={roundSvg(aTTip2D.y)}
                    stroke="#34d399"
                    strokeWidth="2.8"
                    markerEnd="url(#arrow-at)"
                  />
                  <text
                    x={roundSvg(aTTip2D.x + 6)}
                    y={roundSvg(aTTip2D.y - 4)}
                    fill="#6ee7b7"
                    fontSize="12"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    a_T·T
                  </text>
                </>
              ) : null}

              {/* Normal Acceleration a_N * N */}
              <line
                x1={roundSvg(pos2D.x)}
                y1={roundSvg(pos2D.y)}
                x2={roundSvg(aNTip2D.x)}
                y2={roundSvg(aNTip2D.y)}
                stroke="#c084fc"
                strokeWidth="2.8"
                markerEnd="url(#arrow-an)"
              />
              <text
                x={roundSvg(aNTip2D.x + 6)}
                y={roundSvg(aNTip2D.y + 12)}
                fill="#e9d5ff"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                a_N·N
              </text>

              {/* Resultant Acceleration a = a_T*T + a_N*N */}
              <line
                x1={roundSvg(pos2D.x)}
                y1={roundSvg(pos2D.y)}
                x2={roundSvg(aTotalTip2D.x)}
                y2={roundSvg(aTotalTip2D.y)}
                stroke="#f59e0b"
                strokeWidth="3"
                markerEnd="url(#arrow-atot)"
              />
              <text
                x={roundSvg(aTotalTip2D.x + 6)}
                y={roundSvg(aTotalTip2D.y - 4)}
                fill="#fcd34d"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                a(t)
              </text>

              {/* Moving Particle r(t) */}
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
              <span>{t('legend.tangentialAndNormal')}</span>
              <span>{t('legend.totalInOsculating')}</span>
              <span>{t('legend.binormalAxis')}</span>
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
                  {t('table.colSpeed')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colAT')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colAN')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colAccelNorm')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colTorsion')}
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
                    <td className="px-3 py-2">{formatNum(row.speed, 4)}</td>
                    <td className="px-3 py-2">
                      {formatNum(row.aTangential, 4)}
                    </td>
                    <td className="px-3 py-2">{formatNum(row.aNormal, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.accelNorm, 4)}</td>
                    <td className="px-3 py-2">
                      {formatNum(row.torsionTau, 4)}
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
