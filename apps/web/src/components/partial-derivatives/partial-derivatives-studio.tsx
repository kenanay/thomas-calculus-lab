'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluatePartialDerivatives,
  evaluatePartialSurfaceZ,
  getPartialDerivativeModel,
  listPartialDerivativeModels,
  type PartialDerivativeModelId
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

function buildSliceGeometry(
  minVal: number,
  maxVal: number,
  activeU: number,
  activeZ: number,
  slope: number,
  evalFn: (u: number) => number
) {
  const left = 36;
  const right = 296;
  const top = 26;
  const bottom = 264;
  const n = 56;
  const pts: { u: number; z: number }[] = [];

  let zMin = activeZ;
  let zMax = activeZ;
  for (let i = 0; i <= n; i++) {
    const u = minVal + ((maxVal - minVal) * i) / n;
    const z = evalFn(u);
    pts.push({ u, z });
    if (z < zMin) zMin = z;
    if (z > zMax) zMax = z;
  }

  const zSpan = Math.max(1.5, zMax - zMin);
  const pad = zSpan * 0.18;
  const lo = zMin - pad;
  const hi = zMax + pad;

  const toPlot = (u: number, z: number) => ({
    x: left + ((u - minVal) / (maxVal - minVal)) * (right - left),
    y:
      bottom -
      (Math.max(0, Math.min(1, (z - lo) / (hi - lo))) * (bottom - top))
  });

  const curvePath = pts
    .map((p, i) => {
      const s = toPlot(p.u, p.z);
      return `${i === 0 ? 'M' : 'L'} ${roundSvg(s.x)} ${roundSvg(s.y)}`;
    })
    .join(' ');

  const du = (maxVal - minVal) * 0.22;
  const t1 = toPlot(activeU - du, activeZ - slope * du);
  const t2 = toPlot(activeU + du, activeZ + slope * du);
  const activePt = toPlot(activeU, activeZ);
  const zeroY = lo <= 0 && hi >= 0 ? toPlot(minVal, 0).y : null;

  return {
    left,
    right,
    top,
    bottom,
    curvePath,
    tangentLine: { x1: t1.x, y1: t1.y, x2: t2.x, y2: t2.y },
    activePt,
    zeroY
  };
}

export function PartialDerivativesStudio() {
  const t = useTranslations('PartialDerivativesLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listPartialDerivativeModels(), []);
  const [modelId, setModelId] = useState<PartialDerivativeModelId>(
    'thomas-cubic-paraboloid'
  );
  const spec = useMemo(() => getPartialDerivativeModel(modelId), [modelId]);

  const [coordX, setCoordX] = useState<number>(spec.defaultX);
  const [coordY, setCoordY] = useState<number>(spec.defaultY);
  const [xInput, setXInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [yInput, setYInput] = useState<string>(
    locale === 'tr' ? '2,00' : '2.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluatePartialDerivatives({
        modelId,
        x: coordX,
        y: coordY
      }),
    [modelId, coordX, coordY]
  );

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const applyCoords = (nextX: number, nextY: number) => {
    const cx = Math.min(spec.maxCoord, Math.max(spec.minCoord, nextX));
    const cy = Math.min(spec.maxCoord, Math.max(spec.minCoord, nextY));
    setCoordX(cx);
    setCoordY(cy);
    setXInput(formatNum(cx, 2));
    setYInput(formatNum(cy, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: PartialDerivativeModelId) => {
    const nextSpec = getPartialDerivativeModel(nextId);
    setModelId(nextId);
    setCoordX(nextSpec.defaultX);
    setCoordY(nextSpec.defaultY);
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
    setCoordX(spec.defaultX);
    setCoordY(spec.defaultY);
    setXInput(
      locale === 'tr'
        ? spec.defaultX.toFixed(2).replace('.', ',')
        : spec.defaultX.toFixed(2)
    );
    setYInput(
      locale === 'tr'
        ? spec.defaultY.toFixed(2).replace('.', ',')
        : spec.defaultY.toFixed(2)
    );
    setInputError(null);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const px = parseLocalizedNumber(xInput, locale);
    const py = parseLocalizedNumber(yInput, locale);
    if (!px.ok || !py.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyCoords(px.value, py.value);
  };

  const sliceXGeom = useMemo(
    () =>
      buildSliceGeometry(
        spec.minCoord,
        spec.maxCoord,
        result.x,
        result.z,
        result.fx,
        (u) => evaluatePartialSurfaceZ(modelId, u, result.y)
      ),
    [modelId, spec.minCoord, spec.maxCoord, result]
  );

  const sliceYGeom = useMemo(
    () =>
      buildSliceGeometry(
        spec.minCoord,
        spec.maxCoord,
        result.y,
        result.z,
        result.fy,
        (u) => evaluatePartialSurfaceZ(modelId, result.x, u)
      ),
    [modelId, spec.minCoord, spec.maxCoord, result]
  );

  return (
    <section
      aria-labelledby="partial-derivatives-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="partial-derivatives-studio-heading"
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
            ariaLabel="Surface equation z equals f of x and y"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.partialsLatex}
            ariaLabel="First-order partial derivatives, mixed Clairaut derivatives, and Laplacian"
          />
        </div>
      </div>

      {/* Controls + Dual Vertical Slice SVGs */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="partial-x-slider"
                    className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    {t('xSliderLabel')}
                  </label>
                  <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                    x₀ = {formatNum(result.x, 2)}
                  </span>
                </div>
                <input
                  id="partial-x-slider"
                  type="range"
                  min={spec.minCoord}
                  max={spec.maxCoord}
                  step={spec.stepCoord}
                  value={result.x}
                  onChange={(e) => applyCoords(Number(e.target.value), result.y)}
                  className="mt-2 w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="partial-y-slider"
                    className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    {t('ySliderLabel')}
                  </label>
                  <span className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
                    y₀ = {formatNum(result.y, 2)}
                  </span>
                </div>
                <input
                  id="partial-y-slider"
                  type="range"
                  min={spec.minCoord}
                  max={spec.maxCoord}
                  step={spec.stepCoord}
                  value={result.y}
                  onChange={(e) => applyCoords(result.x, Number(e.target.value))}
                  className="mt-2 w-full accent-indigo-600"
                />
              </div>
            </div>

            <form
              onSubmit={handleTextSubmit}
              className="mt-4 grid grid-cols-3 gap-2"
            >
              <div>
                <label
                  htmlFor="partial-x-input"
                  className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t('xInputLabel')}
                </label>
                <input
                  id="partial-x-input"
                  type="text"
                  value={xInput}
                  onChange={(e) => setXInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label
                  htmlFor="partial-y-input"
                  className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t('yInputLabel')}
                </label>
                <input
                  id="partial-y-input"
                  type="text"
                  value={yInput}
                  onChange={(e) => setYInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-sky-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-800"
                >
                  {t('applyButton')}
                </button>
              </div>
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
              data-testid="metric-partial-fx"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.fxSlope')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                f_x = {formatNum(result.fx, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                num: {formatNum(result.fxNumeric, 4)} · f_xx ={' '}
                {formatNum(result.fxx, 2)}
              </div>
            </div>

            <div
              data-testid="metric-partial-fy"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.fySlope')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                f_y = {formatNum(result.fy, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                num: {formatNum(result.fyNumeric, 4)} · f_yy ={' '}
                {formatNum(result.fyy, 2)}
              </div>
            </div>

            <div
              data-testid="metric-partial-clairaut"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.clairautMixed')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                f_xy = {formatNum(result.fxy, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                f_yx = {formatNum(result.fyx, 4)} · |Δ| ={' '}
                {formatNum(result.clairautResidual, 2)}
              </div>
            </div>

            <div
              data-testid="metric-partial-laplacian"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.laplacianPde')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-purple-700 dark:text-purple-300">
                Δf = {formatNum(result.laplacian, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                z = {formatNum(result.z, 4)}
                {result.isHarmonic ? ` · ${t('metrics.harmonicBadge')}` : ''}
              </div>
            </div>
          </div>
        </div>

        {/* Dual Coupled Vertical Slice SVGs */}
        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Left SVG: Slice y = y0 (slope = f_x) */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-3">
              <div className="mb-2 text-xs font-bold text-emerald-300">
                {t('sliceXTitle')} (y₀ = {formatNum(result.y, 2)})
              </div>
              <svg
                viewBox="0 0 320 300"
                role="img"
                aria-label={t('sliceXAria')}
                className="h-auto w-full"
              >
                <rect
                  x={roundSvg(sliceXGeom.left)}
                  y={roundSvg(sliceXGeom.top)}
                  width={roundSvg(sliceXGeom.right - sliceXGeom.left)}
                  height={roundSvg(sliceXGeom.bottom - sliceXGeom.top)}
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1"
                />
                {sliceXGeom.zeroY !== null ? (
                  <line
                    x1={roundSvg(sliceXGeom.left)}
                    y1={roundSvg(sliceXGeom.zeroY)}
                    x2={roundSvg(sliceXGeom.right)}
                    y2={roundSvg(sliceXGeom.zeroY)}
                    stroke="#475569"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                ) : null}
                <path
                  d={sliceXGeom.curvePath}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.6"
                />
                <line
                  x1={roundSvg(sliceXGeom.tangentLine.x1)}
                  y1={roundSvg(sliceXGeom.tangentLine.y1)}
                  x2={roundSvg(sliceXGeom.tangentLine.x2)}
                  y2={roundSvg(sliceXGeom.tangentLine.y2)}
                  stroke="#34d399"
                  strokeWidth="2.6"
                />
                <circle
                  cx={roundSvg(sliceXGeom.activePt.x)}
                  cy={roundSvg(sliceXGeom.activePt.y)}
                  r="6"
                  fill="#34d399"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Right SVG: Slice x = x0 (slope = f_y) */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-3">
              <div className="mb-2 text-xs font-bold text-amber-300">
                {t('sliceYTitle')} (x₀ = {formatNum(result.x, 2)})
              </div>
              <svg
                viewBox="0 0 320 300"
                role="img"
                aria-label={t('sliceYAria')}
                className="h-auto w-full"
              >
                <rect
                  x={roundSvg(sliceYGeom.left)}
                  y={roundSvg(sliceYGeom.top)}
                  width={roundSvg(sliceYGeom.right - sliceYGeom.left)}
                  height={roundSvg(sliceYGeom.bottom - sliceYGeom.top)}
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1"
                />
                {sliceYGeom.zeroY !== null ? (
                  <line
                    x1={roundSvg(sliceYGeom.left)}
                    y1={roundSvg(sliceYGeom.zeroY)}
                    x2={roundSvg(sliceYGeom.right)}
                    y2={roundSvg(sliceYGeom.zeroY)}
                    stroke="#475569"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                ) : null}
                <path
                  d={sliceYGeom.curvePath}
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="2.6"
                />
                <line
                  x1={roundSvg(sliceYGeom.tangentLine.x1)}
                  y1={roundSvg(sliceYGeom.tangentLine.y1)}
                  x2={roundSvg(sliceYGeom.tangentLine.x2)}
                  y2={roundSvg(sliceYGeom.tangentLine.y2)}
                  stroke="#f59e0b"
                  strokeWidth="2.6"
                />
                <circle
                  cx={roundSvg(sliceYGeom.activePt.x)}
                  cy={roundSvg(sliceYGeom.activePt.y)}
                  r="6"
                  fill="#f59e0b"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-950 px-4 py-2.5 text-xs text-slate-300">
            <span>{t('legend.xSlice')}</span>
            <span>{t('legend.ySlice')}</span>
            <span>{t('legend.clairautNote')}</span>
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
                  {t('table.colPoint')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colZ')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colFx')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colFy')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colFxy')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colLaplacian')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {result.samples.map((row) => {
                const isActive =
                  Math.abs(row.x - result.x) < 1e-6 &&
                  Math.abs(row.y - result.y) < 1e-6;
                return (
                  <tr
                    key={`${row.x}_${row.y}`}
                    className={
                      isActive
                        ? 'bg-sky-50/80 font-bold text-sky-900 dark:bg-sky-950/40 dark:text-sky-200'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2">
                      ({formatNum(row.x, 2)}; {formatNum(row.y, 2)})
                    </td>
                    <td className="px-3 py-2">{formatNum(row.z, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.fx, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.fy, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.fxy, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.laplacian, 4)}</td>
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
