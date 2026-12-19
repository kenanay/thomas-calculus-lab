'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateDirectionalGradient,
  getDirectionalGradientModel,
  listDirectionalGradientModels,
  type DirectionalGradientModelId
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

function buildHyperbolaPaths(
  level: number,
  maxCoord: number,
  toSvg: (x: number, y: number) => { x: number; y: number }
): string[] {
  const paths: string[] = [];
  const samples = 36;
  if (Math.abs(level) < 1e-6) {
    const a1 = toSvg(-maxCoord, -maxCoord);
    const a2 = toSvg(maxCoord, maxCoord);
    const b1 = toSvg(-maxCoord, maxCoord);
    const b2 = toSvg(maxCoord, -maxCoord);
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
        const yv = -maxY + (2 * maxY * i) / samples;
        const xv = sign * Math.sqrt(yv * yv + level);
        const pt = toSvg(xv, yv);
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
      const xv = -maxX + (2 * maxX * i) / samples;
      const yv = sign * Math.sqrt(xv * xv + absC);
      const pt = toSvg(xv, yv);
      seg.push(`${i === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`);
    }
    paths.push(seg.join(' '));
  }
  return paths;
}

export function DirectionalGradientStudio() {
  const t = useTranslations('DirectionalGradientLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listDirectionalGradientModels(), []);
  const [modelId, setModelId] =
    useState<DirectionalGradientModelId>('elliptic-bowl-345');
  const spec = useMemo(() => getDirectionalGradientModel(modelId), [modelId]);

  const [coordX, setCoordX] = useState<number>(spec.defaultX);
  const [coordY, setCoordY] = useState<number>(spec.defaultY);
  const [angleDeg, setAngleDeg] = useState<number>(spec.defaultAngleDeg);
  const [angleInput, setAngleInput] = useState<string>(
    locale === 'tr' ? '0,0' : '0.0'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateDirectionalGradient({
        modelId,
        x: coordX,
        y: coordY,
        angleDeg
      }),
    [modelId, coordX, coordY, angleDeg]
  );

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const applyAngle = (deg: number) => {
    const norm = ((deg % 360) + 360) % 360;
    setAngleDeg(norm);
    setAngleInput(formatNum(norm, 1));
    setInputError(null);
  };

  const handleModelChange = (nextId: DirectionalGradientModelId) => {
    const nextSpec = getDirectionalGradientModel(nextId);
    setModelId(nextId);
    setCoordX(nextSpec.defaultX);
    setCoordY(nextSpec.defaultY);
    setAngleDeg(nextSpec.defaultAngleDeg);
    setAngleInput(
      locale === 'tr'
        ? nextSpec.defaultAngleDeg.toFixed(1).replace('.', ',')
        : nextSpec.defaultAngleDeg.toFixed(1)
    );
    setInputError(null);
  };

  const handleReset = () => {
    setCoordX(spec.defaultX);
    setCoordY(spec.defaultY);
    setAngleDeg(spec.defaultAngleDeg);
    setAngleInput(
      locale === 'tr'
        ? spec.defaultAngleDeg.toFixed(1).replace('.', ',')
        : spec.defaultAngleDeg.toFixed(1)
    );
    setInputError(null);
  };

  const handleAngleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseLocalizedNumber(angleInput, locale);
    if (!parsed.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyAngle(parsed.value);
  };

  const contourSvg = useMemo(() => {
    const cx = 290;
    const cy = 185;
    const halfSpan = 152;
    const scale = halfSpan / spec.maxCoord;

    const toSvg = (x: number, y: number) => ({
      x: cx + x * scale,
      y: cy - y * scale
    });

    const ellipses: { c: number; rx: number; ry: number }[] = [];
    const hyperbolas: { c: number; d: string }[] = [];
    let activeEllipse: { rx: number; ry: number } | null = null;
    let activeHyperbolas: string[] = [];

    if (modelId === 'elliptic-bowl-345') {
      for (const c of spec.contourLevels) {
        if (c > 0) {
          ellipses.push({
            c,
            rx: Math.sqrt(2 * c) * scale,
            ry: Math.sqrt(c) * scale
          });
        }
      }
      if (result.zValue > 1e-6) {
        activeEllipse = {
          rx: Math.sqrt(2 * result.zValue) * scale,
          ry: Math.sqrt(result.zValue) * scale
        };
      }
    } else if (modelId === 'thomas-ex3-ellipse-normal') {
      for (const c of spec.contourLevels) {
        if (c > 0) {
          ellipses.push({
            c,
            rx: Math.sqrt(c) * scale,
            ry: (Math.sqrt(c) / 2) * scale
          });
        }
      }
      if (result.zValue > 1e-6) {
        activeEllipse = {
          rx: Math.sqrt(result.zValue) * scale,
          ry: (Math.sqrt(result.zValue) / 2) * scale
        };
      }
    } else if (modelId === 'gaussian-peak-ascent') {
      for (const c of spec.contourLevels) {
        if (c > 0 && c < 4) {
          const r = Math.sqrt(-4 * Math.log(c / 4)) * scale;
          ellipses.push({ c, rx: r, ry: r });
        }
      }
      if (result.zValue > 1e-6 && result.zValue < 3.9999) {
        const r = Math.sqrt(-4 * Math.log(result.zValue / 4)) * scale;
        activeEllipse = { rx: r, ry: r };
      }
    } else {
      for (const c of spec.contourLevels) {
        for (const d of buildHyperbolaPaths(c, spec.maxCoord, toSvg)) {
          hyperbolas.push({ c, d });
        }
      }
      activeHyperbolas = buildHyperbolaPaths(
        result.zValue,
        spec.maxCoord,
        toSvg
      );
    }

    const p0 = toSvg(result.x, result.y);
    const uTip = {
      x: p0.x + result.unitDirU.x * 62,
      y: p0.y - result.unitDirU.y * 62
    };

    const gNorm = result.gradientNorm;
    const gxUnit = gNorm > 1e-9 ? result.gradient.x / gNorm : 0;
    const gyUnit = gNorm > 1e-9 ? result.gradient.y / gNorm : 0;
    const gLen = gNorm > 1e-9 ? Math.min(84, Math.max(36, gNorm * 12)) : 0;

    const gradTip = {
      x: p0.x + gxUnit * gLen,
      y: p0.y - gyUnit * gLen
    };
    const descentTip = {
      x: p0.x - gxUnit * (gLen * 0.75),
      y: p0.y + gyUnit * (gLen * 0.75)
    };

    // Level-curve tangent segment orthogonal to gradient: (-gyUnit, gxUnit)
    const tanLen = 58;
    const tanStart = {
      x: p0.x - gyUnit * tanLen,
      y: p0.y - gxUnit * tanLen
    };
    const tanEnd = {
      x: p0.x + gyUnit * tanLen,
      y: p0.y + gxUnit * tanLen
    };

    return {
      cx,
      cy,
      halfSpan,
      ellipses,
      hyperbolas,
      activeEllipse,
      activeHyperbolas,
      p0,
      uTip,
      gradTip,
      descentTip,
      tanStart,
      tanEnd,
      hasGrad: gNorm > 1e-9
    };
  }, [modelId, spec, result]);

  return (
    <section
      aria-labelledby="directional-gradient-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="directional-gradient-studio-heading"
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
            ariaLabel="Scalar field f of x and y equation"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.gradientLatex}
            ariaLabel="Gradient vector and directional derivative formula"
          />
        </div>
      </div>

      {/* Main Grid: Controls + 2D Contour & Gradient Canvas */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="dgrad-angle-slider"
                    className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    {t('angleSliderLabel')}
                  </label>
                  <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                    α = {formatNum(result.angleDeg, 1)}°
                  </span>
                </div>
                <input
                  id="dgrad-angle-slider"
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={result.angleDeg}
                  onChange={(e) => applyAngle(Number(e.target.value))}
                  className="mt-2 w-full accent-sky-600"
                />
              </div>

              {/* 3 One-Click Direction Presets */}
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => applyAngle(result.steepestAscentAngleDeg)}
                  className="rounded-xl border border-emerald-300 bg-emerald-50 px-2 py-1.5 text-[11px] font-bold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                >
                  {t('snapAscent')}
                </button>
                <button
                  type="button"
                  onClick={() => applyAngle(result.steepestDescentAngleDeg)}
                  className="rounded-xl border border-rose-300 bg-rose-50 px-2 py-1.5 text-[11px] font-bold text-rose-900 transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
                >
                  {t('snapDescent')}
                </button>
                <button
                  type="button"
                  onClick={() => applyAngle(result.tangentAngleDeg)}
                  className="rounded-xl border border-amber-300 bg-amber-50 px-2 py-1.5 text-[11px] font-bold text-amber-900 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
                >
                  {t('snapTangent')}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="dgrad-x-slider"
                      className="font-semibold text-slate-700 dark:text-slate-200"
                    >
                      x₀
                    </label>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {formatNum(result.x, 2)}
                    </span>
                  </div>
                  <input
                    id="dgrad-x-slider"
                    type="range"
                    min={spec.minCoord}
                    max={spec.maxCoord}
                    step={0.5}
                    value={result.x}
                    onChange={(e) => setCoordX(Number(e.target.value))}
                    className="mt-1 w-full accent-indigo-600"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="dgrad-y-slider"
                      className="font-semibold text-slate-700 dark:text-slate-200"
                    >
                      y₀
                    </label>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {formatNum(result.y, 2)}
                    </span>
                  </div>
                  <input
                    id="dgrad-y-slider"
                    type="range"
                    min={spec.minCoord}
                    max={spec.maxCoord}
                    step={0.5}
                    value={result.y}
                    onChange={(e) => setCoordY(Number(e.target.value))}
                    className="mt-1 w-full accent-indigo-600"
                  />
                </div>
              </div>
            </div>

            <form onSubmit={handleAngleSubmit} className="mt-4 flex gap-2">
              <div className="flex-1">
                <label htmlFor="dgrad-angle-input" className="sr-only">
                  {t('angleInputAria')}
                </label>
                <input
                  id="dgrad-angle-input"
                  type="text"
                  value={angleInput}
                  onChange={(e) => setAngleInput(e.target.value)}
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
              data-testid="metric-dgrad-du"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.directionalDeriv')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                D_u f = {formatNum(result.directionalDeriv, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                num: {formatNum(result.directionalDerivNumeric, 4)}
              </div>
            </div>

            <div
              data-testid="metric-dgrad-grad"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.gradientVec')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                |∇f| = {formatNum(result.gradientNorm, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                ∇f = ⟨{formatNum(result.gradient.x, 2)};{' '}
                {formatNum(result.gradient.y, 2)}⟩
              </div>
            </div>

            <div
              data-testid="metric-dgrad-extrema"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.ascentDescent')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-rose-700 dark:text-rose-300">
                min = {formatNum(result.maxDescentRate, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                max = +{formatNum(result.maxAscentRate, 4)}
              </div>
            </div>

            <div
              data-testid="metric-dgrad-ortho"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.angleAndOrtho')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                φ = {formatNum(result.anglePhiDeg, 1)}°
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                ∇f · t = {formatNum(result.levelTangentDotGrad, 2)}
              </div>
            </div>
          </div>
        </div>

        {/* 2D Contour Map with Gradient Arrow & Direction Slider Vector */}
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
                  id="arrow-dgrad-grad"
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
                  id="arrow-dgrad-descent"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#fb7185" />
                </marker>
                <marker
                  id="arrow-dgrad-u"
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

              {/* Coordinate Frame */}
              <rect
                x={roundSvg(contourSvg.cx - contourSvg.halfSpan)}
                y={roundSvg(contourSvg.cy - contourSvg.halfSpan)}
                width={roundSvg(contourSvg.halfSpan * 2)}
                height={roundSvg(contourSvg.halfSpan * 2)}
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="1"
              />
              <line
                x1={roundSvg(contourSvg.cx - contourSvg.halfSpan)}
                y1={roundSvg(contourSvg.cy)}
                x2={roundSvg(contourSvg.cx + contourSvg.halfSpan)}
                y2={roundSvg(contourSvg.cy)}
                stroke="#475569"
                strokeWidth="1"
              />
              <line
                x1={roundSvg(contourSvg.cx)}
                y1={roundSvg(contourSvg.cy - contourSvg.halfSpan)}
                x2={roundSvg(contourSvg.cx)}
                y2={roundSvg(contourSvg.cy + contourSvg.halfSpan)}
                stroke="#475569"
                strokeWidth="1"
              />

              {/* Family of Level Curves */}
              {contourSvg.ellipses.map((el) => (
                <ellipse
                  key={el.c}
                  cx={roundSvg(contourSvg.cx)}
                  cy={roundSvg(contourSvg.cy)}
                  rx={roundSvg(el.rx)}
                  ry={roundSvg(el.ry)}
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1.2"
                />
              ))}
              {contourSvg.hyperbolas.map((hp, idx) => (
                <path
                  key={idx}
                  d={hp.d}
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1.2"
                />
              ))}

              {/* Active Level Curve Through (x0, y0) */}
              {contourSvg.activeEllipse ? (
                <ellipse
                  cx={roundSvg(contourSvg.cx)}
                  cy={roundSvg(contourSvg.cy)}
                  rx={roundSvg(contourSvg.activeEllipse.rx)}
                  ry={roundSvg(contourSvg.activeEllipse.ry)}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.4"
                />
              ) : null}
              {contourSvg.activeHyperbolas.map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.4"
                />
              ))}

              {/* Level-Curve Tangent Line (Orthogonal to Gradient) */}
              {contourSvg.hasGrad ? (
                <line
                  x1={roundSvg(contourSvg.tanStart.x)}
                  y1={roundSvg(contourSvg.tanStart.y)}
                  x2={roundSvg(contourSvg.tanEnd.x)}
                  y2={roundSvg(contourSvg.tanEnd.y)}
                  stroke="#fcd34d"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />
              ) : null}

              {/* Steepest Descent Vector (-grad f) */}
              {contourSvg.hasGrad ? (
                <>
                  <line
                    x1={roundSvg(contourSvg.p0.x)}
                    y1={roundSvg(contourSvg.p0.y)}
                    x2={roundSvg(contourSvg.descentTip.x)}
                    y2={roundSvg(contourSvg.descentTip.y)}
                    stroke="#fb7185"
                    strokeWidth="2.2"
                    strokeDasharray="5 3"
                    markerEnd="url(#arrow-dgrad-descent)"
                  />
                  <text
                    x={roundSvg(contourSvg.descentTip.x + 6)}
                    y={roundSvg(contourSvg.descentTip.y + 12)}
                    fill="#fda4af"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    -∇f
                  </text>
                </>
              ) : null}

              {/* Gradient Vector (+grad f) */}
              {contourSvg.hasGrad ? (
                <>
                  <line
                    x1={roundSvg(contourSvg.p0.x)}
                    y1={roundSvg(contourSvg.p0.y)}
                    x2={roundSvg(contourSvg.gradTip.x)}
                    y2={roundSvg(contourSvg.gradTip.y)}
                    stroke="#34d399"
                    strokeWidth="3"
                    markerEnd="url(#arrow-dgrad-grad)"
                  />
                  <text
                    x={roundSvg(contourSvg.gradTip.x + 6)}
                    y={roundSvg(contourSvg.gradTip.y - 4)}
                    fill="#6ee7b7"
                    fontSize="12"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    ∇f
                  </text>
                </>
              ) : null}

              {/* Selected Unit Direction Vector u(alpha) */}
              <line
                x1={roundSvg(contourSvg.p0.x)}
                y1={roundSvg(contourSvg.p0.y)}
                x2={roundSvg(contourSvg.uTip.x)}
                y2={roundSvg(contourSvg.uTip.y)}
                stroke="#38bdf8"
                strokeWidth="2.8"
                markerEnd="url(#arrow-dgrad-u)"
              />
              <text
                x={roundSvg(contourSvg.uTip.x + 6)}
                y={roundSvg(contourSvg.uTip.y - 4)}
                fill="#7dd3fc"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                u(α)
              </text>

              {/* Probe Point (x0, y0) */}
              <circle
                cx={roundSvg(contourSvg.p0.x)}
                cy={roundSvg(contourSvg.p0.y)}
                r="6"
                fill="#ffffff"
                stroke="#0ea5e9"
                strokeWidth="2.2"
              />
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{t('legend.gradientArrow')}</span>
              <span>{t('legend.descentArrow')}</span>
              <span>{t('legend.directionAndContour')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible 5-Row Directional Angle Table */}
      <div className="mt-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('table.title')}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colAngle')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colU')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colDu')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colPhi')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {result.samples.map((row) => {
                const isActive = Math.abs(row.angleDeg - result.angleDeg) < 1e-4;
                return (
                  <tr
                    key={row.angleDeg}
                    className={
                      isActive
                        ? 'bg-sky-50/80 font-bold text-sky-900 dark:bg-sky-950/40 dark:text-sky-200'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2">{formatNum(row.angleDeg, 1)}°</td>
                    <td className="px-3 py-2">
                      ⟨{formatNum(row.ux, 3)}; {formatNum(row.uy, 3)}⟩
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.directionalDeriv, 4)}
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.angleBetweenDeg, 1)}°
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
