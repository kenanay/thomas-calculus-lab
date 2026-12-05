'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateSpaceArcLength,
  evaluateSpaceCurvePosition,
  getSpaceArcLengthModel,
  listSpaceArcLengthModels,
  type SpaceArcLengthModelId,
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

export function SpaceArcLengthStudio() {
  const t = useTranslations('SpaceArcLengthLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listSpaceArcLengthModels(), []);
  const [modelId, setModelId] = useState<SpaceArcLengthModelId>('helix-345');
  const spec = useMemo(() => getSpaceArcLengthModel(modelId), [modelId]);

  const [parameterT, setParameterT] = useState<number>(spec.defaultT);
  const [polygonSegments, setPolygonSegments] = useState<number>(
    spec.defaultSegments
  );
  const [textInput, setTextInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateSpaceArcLength({
        modelId,
        parameterT,
        polygonSegments
      }),
    [modelId, parameterT, polygonSegments]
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

  const handleModelChange = (nextId: SpaceArcLengthModelId) => {
    const nextSpec = getSpaceArcLengthModel(nextId);
    setModelId(nextId);
    setParameterT(nextSpec.defaultT);
    setPolygonSegments(nextSpec.defaultSegments);
    setTextInput(
      locale === 'tr'
        ? nextSpec.defaultT.toFixed(2).replace('.', ',')
        : nextSpec.defaultT.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    setParameterT(spec.defaultT);
    setPolygonSegments(spec.defaultSegments);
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
    smoothPath,
    polygonalPath,
    chordNodes,
    origin2D,
    endPoint2D,
    tangentTip2D
  } = useMemo(() => {
    const smoothSteps = 64;
    const smooth3D: Vector3D[] = [];
    for (let i = 0; i <= smoothSteps; i++) {
      smooth3D.push(
        evaluateSpaceCurvePosition(modelId, (result.parameterT * i) / smoothSteps)
      );
    }

    const chord3D: Vector3D[] = [];
    for (let k = 0; k <= result.polygonSegments; k++) {
      chord3D.push(
        evaluateSpaceCurvePosition(
          modelId,
          (result.parameterT * k) / result.polygonSegments
        )
      );
    }

    const allRaw = [
      isoRaw({ x: 0, y: 0, z: 0 }),
      ...smooth3D.map(isoRaw),
      ...chord3D.map(isoRaw)
    ];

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
    const scale = Math.min(430 / spanU, 250 / spanW);
    const midU = (minU + maxU) / 2;
    const midW = (minW + maxW) / 2;

    const toSvg = (v: Vector3D) => {
      const r = isoRaw(v);
      return {
        x: 290 + (r.u - midU) * scale,
        y: 185 + (r.w - midW) * scale
      };
    };

    const sPath = smooth3D
      .map((pt, i) => {
        const s = toSvg(pt);
        return `${i === 0 ? 'M' : 'L'} ${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
      })
      .join(' ');

    const nodes = chord3D.map(toSvg);
    const pPath = nodes
      .map((s, i) => `${i === 0 ? 'M' : 'L'} ${s.x.toFixed(1)} ${s.y.toFixed(1)}`)
      .join(' ');

    const endPt = toSvg(result.positionR);
    const tRawEnd = isoRaw({
      x: result.positionR.x + result.unitTangentT.x,
      y: result.positionR.y + result.unitTangentT.y,
      z: result.positionR.z + result.unitTangentT.z
    });
    const tRawStart = isoRaw(result.positionR);
    const du = tRawEnd.u - tRawStart.u;
    const dw = tRawEnd.w - tRawStart.w;
    const dLen = Math.hypot(du, dw) || 1;
    const tTip = {
      x: endPt.x + (du / dLen) * 52,
      y: endPt.y + (dw / dLen) * 52
    };

    return {
      smoothPath: sPath,
      polygonalPath: pPath,
      chordNodes: nodes,
      origin2D: toSvg({ x: 0, y: 0, z: 0 }),
      endPoint2D: endPt,
      tangentTip2D: tTip
    };
  }, [modelId, result.parameterT, result.polygonSegments, result.positionR, result.unitTangentT]);

  return (
    <section
      aria-labelledby="space-arc-length-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="space-arc-length-studio-heading"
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
            ariaLabel="Space curve equation and speed ds/dt"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.integralLatex}
            ariaLabel="Arc length integral and polygonal chord approximation"
          />
        </div>
      </div>

      {/* Main Grid: Controls + Isometric SVG */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between">
              <label
                htmlFor="space-arc-t-slider"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                {t('parameterLabel')}
              </label>
              <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                t = {formatNum(result.parameterT, 2)}
              </span>
            </div>

            <input
              id="space-arc-t-slider"
              type="range"
              min={spec.minT}
              max={spec.maxT}
              step={spec.stepT}
              value={result.parameterT}
              onChange={(e) => applyParameterT(Number(e.target.value))}
              className="mt-3 w-full accent-sky-600"
            />

            <form onSubmit={handleTextSubmit} className="mt-3 flex gap-2">
              <div className="flex-1">
                <label htmlFor="space-arc-t-input" className="sr-only">
                  {t('inputAriaLabel')}
                </label>
                <input
                  id="space-arc-t-input"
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

            {/* Polygonal Segments n Slider */}
            <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-700">
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="space-arc-segments-slider"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t('segmentsLabel')}
                </label>
                <span className="font-mono font-bold text-amber-700 dark:text-amber-300">
                  n = {result.polygonSegments}
                </span>
              </div>
              <input
                id="space-arc-segments-slider"
                type="range"
                min={2}
                max={64}
                step={2}
                value={polygonSegments}
                onChange={(e) => setPolygonSegments(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-600"
              />
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div
              data-testid="metric-arc-exact"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.exactArcLength')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                s(t) = {formatNum(result.exactArcLength, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                ds/dt = {formatNum(result.speedDsDt, 6)}
              </div>
            </div>

            <div
              data-testid="metric-arc-polygonal"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.polygonalChordSum')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                L_n = {formatNum(result.polygonalLength, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                n = {result.polygonSegments}
              </div>
            </div>

            <div
              data-testid="metric-arc-error"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.chordError')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                Δ_n = {formatNum(result.approximationError, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                {formatNum(result.relativeAccuracyPct, 4)}%
              </div>
            </div>

            <div
              data-testid="metric-arc-tangent"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.unitTangent')}
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                T = {formatVec(result.unitTangentT, 3)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                r(t) = {formatVec(result.positionR, 2)}
              </div>
            </div>
          </div>
        </div>

        {/* Isometric 3D Smooth Curve + Polygonal Chords Canvas */}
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
                  id="arrow-arc-tangent"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
                </marker>
              </defs>

              {/* Smooth Exact 3D Space Curve */}
              <path
                d={smoothPath}
                fill="none"
                stroke="#818cf8"
                strokeWidth="3.2"
                strokeOpacity="0.85"
              />

              {/* Inscribed Polygonal Chord Approximation */}
              <path
                d={polygonalPath}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.2"
                strokeDasharray="6 3"
              />

              {/* Polygonal Vertices */}
              {chordNodes.map((pt, idx) => (
                <circle
                  key={`${idx}-${pt.x.toFixed(1)}`}
                  cx={pt.x}
                  cy={pt.y}
                  r="3.2"
                  fill="#fbbf24"
                />
              ))}

              {/* Start Marker r(0) */}
              <circle cx={origin2D.x} cy={origin2D.y} r="5" fill="#94a3b8" />
              <text
                x={origin2D.x + 8}
                y={origin2D.y + 14}
                fill="#cbd5e1"
                fontSize="11"
                fontFamily="monospace"
              >
                r(0)
              </text>

              {/* Unit Tangent d r / d s */}
              <line
                x1={endPoint2D.x}
                y1={endPoint2D.y}
                x2={tangentTip2D.x}
                y2={tangentTip2D.y}
                stroke="#34d399"
                strokeWidth="2.8"
                markerEnd="url(#arrow-arc-tangent)"
              />
              <text
                x={tangentTip2D.x + 6}
                y={tangentTip2D.y - 4}
                fill="#6ee7b7"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                T = dr/ds
              </text>

              {/* Endpoint r(t) */}
              <circle
                cx={endPoint2D.x}
                cy={endPoint2D.y}
                r="6"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text
                x={endPoint2D.x + 9}
                y={endPoint2D.y + 14}
                fill="#7dd3fc"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                r(t)
              </text>
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{t('legend.smoothCurve')}</span>
              <span>{t('legend.polygonalChords')}</span>
              <span>{t('legend.unitTangent')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible 5-Row Convergence Table */}
      <div className="mt-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('table.title')}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colSegments')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colPolygonal')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colExact')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colError')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colAccuracy')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {result.convergenceRows.map((row) => {
                const isActive = row.segments === result.polygonSegments;
                return (
                  <tr
                    key={row.segments}
                    className={
                      isActive
                        ? 'bg-sky-50/80 font-bold text-sky-900 dark:bg-sky-950/40 dark:text-sky-200'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2">{row.segments}</td>
                    <td className="px-3 py-2">
                      {formatNum(row.polygonalLength, 6)}
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.exactArcLength, 6)}
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.absoluteError, 6)}
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.relativeAccuracyPct, 4)}%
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
