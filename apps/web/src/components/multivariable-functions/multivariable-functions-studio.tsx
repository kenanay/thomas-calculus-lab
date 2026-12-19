'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateMultivariableFunction,
  evaluateMultivariablePoint,
  getMultivariableModel,
  listMultivariableModels,
  type MultivariableModelId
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

function buildSaddleContourPaths(
  level: number,
  maxCoord: number,
  toContourSvg: (x: number, y: number) => { x: number; y: number }
): string[] {
  const paths: string[] = [];
  const samples = 40;

  if (Math.abs(level) < 1e-6) {
    const a1 = toContourSvg(-maxCoord, -maxCoord);
    const a2 = toContourSvg(maxCoord, maxCoord);
    const b1 = toContourSvg(-maxCoord, maxCoord);
    const b2 = toContourSvg(maxCoord, -maxCoord);
    paths.push(
      `M ${roundSvg(a1.x)} ${roundSvg(a1.y)} L ${roundSvg(a2.x)} ${roundSvg(a2.y)}`,
      `M ${roundSvg(b1.x)} ${roundSvg(b1.y)} L ${roundSvg(b2.x)} ${roundSvg(b2.y)}`
    );
    return paths;
  }

  if (level > 0) {
    const maxY = Math.sqrt(Math.max(0, maxCoord * maxCoord - level));
    if (maxY < 1e-4) return paths;
    for (const sign of [-1, 1]) {
      const seg: string[] = [];
      for (let i = 0; i <= samples; i++) {
        const yVal = -maxY + (2 * maxY * i) / samples;
        const xVal = sign * Math.sqrt(yVal * yVal + level);
        const pt = toContourSvg(xVal, yVal);
        seg.push(`${i === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`);
      }
      paths.push(seg.join(' '));
    }
    return paths;
  }

  const absC = Math.abs(level);
  const maxX = Math.sqrt(Math.max(0, maxCoord * maxCoord - absC));
  if (maxX < 1e-4) return paths;
  for (const sign of [-1, 1]) {
    const seg: string[] = [];
    for (let i = 0; i <= samples; i++) {
      const xVal = -maxX + (2 * maxX * i) / samples;
      const yVal = sign * Math.sqrt(xVal * xVal + absC);
      const pt = toContourSvg(xVal, yVal);
      seg.push(`${i === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`);
    }
    paths.push(seg.join(' '));
  }
  return paths;
}

export function MultivariableFunctionsStudio() {
  const t = useTranslations('MultivariableFunctionsLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listMultivariableModels(), []);
  const [modelId, setModelId] = useState<MultivariableModelId>(
    'thomas-paraboloid-dome'
  );
  const spec = useMemo(() => getMultivariableModel(modelId), [modelId]);

  const [coordX, setCoordX] = useState<number>(spec.defaultX);
  const [coordY, setCoordY] = useState<number>(spec.defaultY);
  const [xInput, setXInput] = useState<string>(
    locale === 'tr' ? '3,00' : '3.00'
  );
  const [yInput, setYInput] = useState<string>(
    locale === 'tr' ? '4,00' : '4.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateMultivariableFunction({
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

  const handleModelChange = (nextId: MultivariableModelId) => {
    const nextSpec = getMultivariableModel(nextId);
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

  const surfaceSvg = useMemo(() => {
    const project3D = (x: number, y: number, z: number) => {
      const nx = x / spec.maxCoord;
      const ny = y / spec.maxCoord;
      const zSpan = Math.max(1e-6, spec.zDisplayMax - spec.zDisplayMin);
      const nz = Math.max(
        -1.2,
        Math.min(1.2, ((z - spec.zDisplayMin) / zSpan) * 2 - 1)
      );
      return {
        x: 160 + (nx - ny) * 92,
        y: 162 + (nx + ny) * 42 - nz * 68
      };
    };

    const gridN = 10;
    const fineN = 28;
    const wirePaths: string[] = [];

    const buildLine = (isConstX: boolean, fixedVal: number) => {
      let currentSeg: string[] = [];
      for (let j = 0; j <= fineN; j++) {
        const varVal =
          spec.minCoord + ((spec.maxCoord - spec.minCoord) * j) / fineN;
        const xVal = isConstX ? fixedVal : varVal;
        const yVal = isConstX ? varVal : fixedVal;
        const ev = evaluateMultivariablePoint(modelId, xVal, yVal);
        if (ev.inDomain && ev.zValue !== null) {
          const pt = project3D(xVal, yVal, ev.zValue);
          currentSeg.push(
            `${currentSeg.length === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`
          );
        } else if (currentSeg.length > 1) {
          wirePaths.push(currentSeg.join(' '));
          currentSeg = [];
        } else {
          currentSeg = [];
        }
      }
      if (currentSeg.length > 1) {
        wirePaths.push(currentSeg.join(' '));
      }
    };

    for (let i = 0; i <= gridN; i++) {
      const fixed =
        spec.minCoord + ((spec.maxCoord - spec.minCoord) * i) / gridN;
      buildLine(true, fixed);
      buildLine(false, fixed);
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

    const probeBase = project3D(result.x, result.y, spec.zDisplayMin);
    const probeTop =
      result.inDomain && result.zValue !== null
        ? project3D(result.x, result.y, result.zValue)
        : null;

    return {
      wirePaths,
      basePoly,
      probeBase,
      probeTop
    };
  }, [modelId, spec, result]);

  const contourSvg = useMemo(() => {
    const center = { x: 160, y: 150 };
    const halfSpanPx = 112;
    const scale = halfSpanPx / spec.maxCoord;

    const toContour = (x: number, y: number) => ({
      x: center.x + x * scale,
      y: center.y - y * scale
    });

    const radialRings: { c: number; rPx: number }[] = [];
    const saddlePaths: { c: number; d: string }[] = [];

    if (modelId === 'hyperbolic-saddle-loss') {
      for (const c of spec.contourLevels) {
        for (const d of buildSaddleContourPaths(c, spec.maxCoord, toContour)) {
          saddlePaths.push({ c, d });
        }
      }
    } else {
      for (const c of spec.contourLevels) {
        let rMath = 0;
        if (modelId === 'thomas-paraboloid-dome') {
          rMath = Math.sqrt(Math.max(0, 100 - c));
        } else if (modelId === 'hemisphere-domain-disk') {
          rMath = Math.sqrt(Math.max(0, 25 - c * c));
        } else {
          rMath = Math.sqrt(4 + Math.exp(c));
        }
        if (rMath > 0 && rMath <= spec.maxCoord * 1.15) {
          radialRings.push({ c, rPx: rMath * scale });
        }
      }
    }

    let activeSaddlePaths: string[] = [];
    let activeRadialPx: number | null = null;
    if (result.inDomain && result.zValue !== null) {
      if (modelId === 'hyperbolic-saddle-loss') {
        activeSaddlePaths = buildSaddleContourPaths(
          result.zValue,
          spec.maxCoord,
          toContour
        );
      } else if (result.levelCurveRadius !== null) {
        activeRadialPx = result.levelCurveRadius * scale;
      }
    }

    return {
      center,
      halfSpanPx,
      scale,
      probe2D: toContour(result.x, result.y),
      radialRings,
      saddlePaths,
      activeSaddlePaths,
      activeRadialPx,
      hemisphereBoundaryPx: modelId === 'hemisphere-domain-disk' ? 5 * scale : null,
      logHoleBoundaryPx: modelId === 'logarithmic-open-halfplane' ? 2 * scale : null
    };
  }, [modelId, spec, result]);

  const statusText = t(`status.${result.pointStatus}`);
  const topologyText = t(`topology.${result.topologyKind}`);

  return (
    <section
      aria-labelledby="multivariable-functions-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="multivariable-functions-studio-heading"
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

      {/* Formula & Domain/Range Bar */}
      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.formulaLatex}
            ariaLabel="Multivariable function equation z equals f of x and y"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.domainRangeLatex}
            ariaLabel="Natural domain topology and range of the multivariable function"
          />
        </div>
      </div>

      {/* Controls + 4 Metric Cards */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="multivar-x-slider"
                    className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    {t('xSliderLabel')}
                  </label>
                  <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                    x = {formatNum(result.x, 2)}
                  </span>
                </div>
                <input
                  id="multivar-x-slider"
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
                    htmlFor="multivar-y-slider"
                    className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    {t('ySliderLabel')}
                  </label>
                  <span className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
                    y = {formatNum(result.y, 2)}
                  </span>
                </div>
                <input
                  id="multivar-y-slider"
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
                  htmlFor="multivar-x-input"
                  className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t('xInputLabel')}
                </label>
                <input
                  id="multivar-x-input"
                  type="text"
                  value={xInput}
                  onChange={(e) => setXInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label
                  htmlFor="multivar-y-input"
                  className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t('yInputLabel')}
                </label>
                <input
                  id="multivar-y-input"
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
              data-testid="metric-multivar-z"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.surfaceHeight')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                {result.zValue !== null
                  ? `z = ${formatNum(result.zValue, 6)}`
                  : t('metrics.undefinedOut')}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                ({formatNum(result.x, 2)}; {formatNum(result.y, 2)})
              </div>
            </div>

            <div
              data-testid="metric-multivar-domain"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.domainStatus')}
              </div>
              <div
                className={`mt-1 text-sm font-bold ${
                  result.inDomain
                    ? 'text-sky-700 dark:text-sky-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                {statusText}
              </div>
              <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                {topologyText}
              </div>
            </div>

            <div
              data-testid="metric-multivar-contour"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.activeContour')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                {result.activeContourLevel !== null
                  ? `c = ${formatNum(result.activeContourLevel, 4)}`
                  : '—'}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                {result.levelCurveRadius !== null
                  ? `R(c) = ${formatNum(result.levelCurveRadius, 4)}`
                  : t('metrics.hyperbolicContour')}
              </div>
            </div>

            <div
              data-testid="metric-multivar-margin"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.radiusAndMargin')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-purple-700 dark:text-purple-300">
                r = {formatNum(result.radius, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                {result.boundaryMargin !== null
                  ? `d(∂D) = ${formatNum(result.boundaryMargin, 4)}`
                  : 'd(∂D) = ∞'}
              </div>
            </div>
          </div>
        </div>

        {/* Dual Coupled Visualization: 3D Surface + 2D Level Curves Contour Map */}
        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Left Canvas: 3D Isometric Surface z = f(x, y) */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-3">
              <div className="mb-2 text-xs font-bold text-sky-300">
                {t('surfaceTitle')}
              </div>
              <svg
                viewBox="0 0 320 300"
                role="img"
                aria-label={t('surfaceCanvasAria')}
                className="h-auto w-full"
              >
                {/* Reference xy floor */}
                <polygon
                  points={surfaceSvg.basePoly}
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1"
                />

                {/* 3D Surface Wireframe Mesh */}
                {surfaceSvg.wirePaths.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke="#818cf8"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />
                ))}

                {/* Probe drop line & 3D point */}
                {surfaceSvg.probeTop ? (
                  <>
                    <line
                      x1={roundSvg(surfaceSvg.probeBase.x)}
                      y1={roundSvg(surfaceSvg.probeBase.y)}
                      x2={roundSvg(surfaceSvg.probeTop.x)}
                      y2={roundSvg(surfaceSvg.probeTop.y)}
                      stroke="#f59e0b"
                      strokeWidth="1.8"
                      strokeDasharray="4 3"
                    />
                    <circle
                      cx={roundSvg(surfaceSvg.probeBase.x)}
                      cy={roundSvg(surfaceSvg.probeBase.y)}
                      r="3.5"
                      fill="#94a3b8"
                    />
                    <circle
                      cx={roundSvg(surfaceSvg.probeTop.x)}
                      cy={roundSvg(surfaceSvg.probeTop.y)}
                      r="6"
                      fill="#38bdf8"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </>
                ) : (
                  <circle
                    cx={roundSvg(surfaceSvg.probeBase.x)}
                    cy={roundSvg(surfaceSvg.probeBase.y)}
                    r="5.5"
                    fill="#f43f5e"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                  />
                )}
              </svg>
            </div>

            {/* Right Canvas: 2D Domain & Level Curves (Contour Map) */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-3">
              <div className="mb-2 text-xs font-bold text-amber-300">
                {t('contourTitle')}
              </div>
              <svg
                viewBox="0 0 320 300"
                role="img"
                aria-label={t('contourCanvasAria')}
                className="h-auto w-full"
              >
                {/* Domain box & Axes */}
                <rect
                  x={roundSvg(contourSvg.center.x - contourSvg.halfSpanPx)}
                  y={roundSvg(contourSvg.center.y - contourSvg.halfSpanPx)}
                  width={roundSvg(contourSvg.halfSpanPx * 2)}
                  height={roundSvg(contourSvg.halfSpanPx * 2)}
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1"
                />
                <line
                  x1={roundSvg(contourSvg.center.x - contourSvg.halfSpanPx)}
                  y1={roundSvg(contourSvg.center.y)}
                  x2={roundSvg(contourSvg.center.x + contourSvg.halfSpanPx)}
                  y2={roundSvg(contourSvg.center.y)}
                  stroke="#475569"
                  strokeWidth="1"
                />
                <line
                  x1={roundSvg(contourSvg.center.x)}
                  y1={roundSvg(contourSvg.center.y - contourSvg.halfSpanPx)}
                  x2={roundSvg(contourSvg.center.x)}
                  y2={roundSvg(contourSvg.center.y + contourSvg.halfSpanPx)}
                  stroke="#475569"
                  strokeWidth="1"
                />

                {/* Closed Disk Boundary for Hemisphere (r = 5, included) */}
                {contourSvg.hemisphereBoundaryPx !== null ? (
                  <circle
                    cx={roundSvg(contourSvg.center.x)}
                    cy={roundSvg(contourSvg.center.y)}
                    r={roundSvg(contourSvg.hemisphereBoundaryPx)}
                    fill="#0ea5e9"
                    fillOpacity="0.14"
                    stroke="#34d399"
                    strokeWidth="2"
                  />
                ) : null}

                {/* Excluded Inner Disk for LogExterior (r <= 2, excluded) */}
                {contourSvg.logHoleBoundaryPx !== null ? (
                  <circle
                    cx={roundSvg(contourSvg.center.x)}
                    cy={roundSvg(contourSvg.center.y)}
                    r={roundSvg(contourSvg.logHoleBoundaryPx)}
                    fill="#f43f5e"
                    fillOpacity="0.22"
                    stroke="#fb7185"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                ) : null}

                {/* Family of Canonical Level Curves */}
                {contourSvg.radialRings.map((ring) => (
                  <circle
                    key={ring.c}
                    cx={roundSvg(contourSvg.center.x)}
                    cy={roundSvg(contourSvg.center.y)}
                    r={roundSvg(ring.rPx)}
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="1.2"
                  />
                ))}
                {contourSvg.saddlePaths.map((sp, idx) => (
                  <path
                    key={idx}
                    d={sp.d}
                    fill="none"
                    stroke={Math.abs(sp.c) < 1e-6 ? '#94a3b8' : '#64748b'}
                    strokeDasharray={Math.abs(sp.c) < 1e-6 ? '4 3' : undefined}
                    strokeWidth="1.3"
                  />
                ))}

                {/* Active Highlighted Level Curve Passing Through (x, y) */}
                {contourSvg.activeRadialPx !== null ? (
                  <circle
                    cx={roundSvg(contourSvg.center.x)}
                    cy={roundSvg(contourSvg.center.y)}
                    r={roundSvg(contourSvg.activeRadialPx)}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                  />
                ) : null}
                {contourSvg.activeSaddlePaths.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                  />
                ))}

                {/* Live Probe Point (x, y) */}
                <circle
                  cx={roundSvg(contourSvg.probe2D.x)}
                  cy={roundSvg(contourSvg.probe2D.y)}
                  r="6"
                  fill={result.inDomain ? '#38bdf8' : '#f43f5e'}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-950 px-4 py-2.5 text-xs text-slate-300">
            <span>{t('legend.surfaceMesh')}</span>
            <span>{t('legend.activeContour')}</span>
            <span>{t('legend.domainBoundary')}</span>
          </div>
        </div>
      </div>

      {/* Accessible 5-Row Domain & Height Sample Table */}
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
                  {t('table.colR')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colZ')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colStatus')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colMargin')}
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
                    <td className="px-3 py-2">{formatNum(row.radius, 4)}</td>
                    <td className="px-3 py-2">
                      {row.zValue !== null ? formatNum(row.zValue, 4) : '—'}
                    </td>
                    <td className="px-3 py-2 font-sans">
                      {t(`status.${row.pointStatus}`)}
                    </td>
                    <td className="px-3 py-2">
                      {row.boundaryMargin !== null
                        ? formatNum(row.boundaryMargin, 4)
                        : '∞'}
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
