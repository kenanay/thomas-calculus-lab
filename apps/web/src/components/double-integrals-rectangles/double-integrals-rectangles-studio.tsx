'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateDoubleRectIntegral,
  evaluateInnerSliceArea,
  getDoubleRectModel,
  listDoubleRectModels,
  type DoubleRectModelId,
  type DoubleRectOrder,
  type DoubleRectSampleRule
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

function tileFill(height: number, minH: number, maxH: number): string {
  const maxAbs = Math.max(Math.abs(minH), Math.abs(maxH), 1e-6);
  const norm = Math.min(1, Math.abs(height) / maxAbs);
  const alpha = (0.14 + norm * 0.68).toFixed(2);
  if (height >= 0) {
    return `rgba(14, 165, 233, ${alpha})`;
  }
  return `rgba(225, 29, 72, ${alpha})`;
}

export function DoubleIntegralsRectanglesStudio() {
  const t = useTranslations('DoubleIntegralsRectanglesLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listDoubleRectModels(), []);
  const [modelId, setModelId] = useState<DoubleRectModelId>(
    'thomas-ex1-paraboloid-volume'
  );
  const spec = useMemo(() => getDoubleRectModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [gridX, setGridX] = useState<number>(4);
  const [gridY, setGridY] = useState<number>(4);
  const [order, setOrder] = useState<DoubleRectOrder>('dy-dx');
  const [sampleRule, setSampleRule] =
    useState<DoubleRectSampleRule>('midpoint');
  const [sliceFraction, setSliceFraction] = useState<number>(0.5);
  const [sliceInput, setSliceInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateDoubleRectIntegral({
        modelId,
        gridX,
        gridY,
        order,
        sampleRule,
        sliceFraction
      }),
    [modelId, gridX, gridY, order, sampleRule, sliceFraction]
  );

  const syncSliceInput = (
    nextSpec: typeof spec,
    nextOrder: DoubleRectOrder,
    nextFrac: number
  ) => {
    const lo = nextOrder === 'dy-dx' ? nextSpec.xMin : nextSpec.yMin;
    const hi = nextOrder === 'dy-dx' ? nextSpec.xMax : nextSpec.yMax;
    const val = lo + nextFrac * (hi - lo);
    setSliceInput(
      locale === 'tr'
        ? val.toFixed(2).replace('.', ',')
        : val.toFixed(2)
    );
  };

  const handleModelChange = (nextId: DoubleRectModelId) => {
    const nextSpec = getDoubleRectModel(nextId);
    setModelId(nextId);
    setGridX(nextId === 'ai-2d-density-marginal' ? 8 : 4);
    setGridY(nextId === 'ai-2d-density-marginal' ? 8 : 4);
    setSliceFraction(0.5);
    syncSliceInput(nextSpec, order, 0.5);
    setInputError(null);
  };

  const handleOrderChange = (nextOrder: DoubleRectOrder) => {
    setOrder(nextOrder);
    syncSliceInput(spec, nextOrder, sliceFraction);
    setInputError(null);
  };

  const handleReset = () => {
    setGridX(modelId === 'ai-2d-density-marginal' ? 8 : 4);
    setGridY(modelId === 'ai-2d-density-marginal' ? 8 : 4);
    setOrder('dy-dx');
    setSampleRule('midpoint');
    setSliceFraction(0.5);
    syncSliceInput(spec, 'dy-dx', 0.5);
    setInputError(null);
  };

  const handleSliceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseLocalizedNumber(sliceInput, locale);
    if (!parsed.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    const lo = order === 'dy-dx' ? spec.xMin : spec.yMin;
    const hi = order === 'dy-dx' ? spec.xMax : spec.yMax;
    const clamped = Math.min(hi, Math.max(lo, parsed.value));
    const frac = (clamped - lo) / Math.max(1e-9, hi - lo);
    setSliceFraction(frac);
    setSliceInput(formatNum(clamped, 2));
    setInputError(null);
  };

  const tileGridSvg = useMemo(() => {
    const left = 42;
    const right = 304;
    const top = 28;
    const bottom = 262;
    const xSpan = Math.max(1e-6, spec.xMax - spec.xMin);
    const ySpan = Math.max(1e-6, spec.yMax - spec.yMin);

    const toSvg = (x: number, y: number) => ({
      x: left + ((x - spec.xMin) / xSpan) * (right - left),
      y: bottom - ((y - spec.yMin) / ySpan) * (bottom - top)
    });

    const rects = result.tiles.map((tile) => {
      const p0 = toSvg(tile.x0, tile.y1);
      const p1 = toSvg(tile.x1, tile.y0);
      const sp = toSvg(tile.sampleX, tile.sampleY);
      return {
        key: `${tile.i}-${tile.j}`,
        x: p0.x,
        y: p0.y,
        w: Math.max(1, p1.x - p0.x),
        h: Math.max(1, p1.y - p0.y),
        sx: sp.x,
        sy: sp.y,
        height: tile.height,
        fill: tileFill(tile.height, result.minHeight, result.maxHeight)
      };
    });

    const sliceLine =
      order === 'dy-dx'
        ? {
            x1: toSvg(result.sliceCoord, spec.yMin).x,
            y1: top,
            x2: toSvg(result.sliceCoord, spec.yMax).x,
            y2: bottom
          }
        : {
            x1: left,
            y1: toSvg(spec.xMin, result.sliceCoord).y,
            x2: right,
            y2: toSvg(spec.xMax, result.sliceCoord).y
          };

    return { left, right, top, bottom, rects, sliceLine };
  }, [spec, result, order]);

  const sliceProfileSvg = useMemo(() => {
    const left = 42;
    const right = 304;
    const top = 28;
    const bottom = 262;
    const loCoord = order === 'dy-dx' ? spec.xMin : spec.yMin;
    const hiCoord = order === 'dy-dx' ? spec.xMax : spec.yMax;
    const n = 56;

    const pts: { c: number; a: number }[] = [];
    let aMin = 0;
    let aMax = 0;
    for (let i = 0; i <= n; i++) {
      const c = loCoord + ((hiCoord - loCoord) * i) / n;
      const a = evaluateInnerSliceArea(spec.id, order, c);
      pts.push({ c, a });
      aMin = Math.min(aMin, a);
      aMax = Math.max(aMax, a);
    }

    const span = Math.max(0.5, aMax - aMin);
    const lo = aMin - span * 0.16;
    const hi = aMax + span * 0.16;

    const toSvg = (c: number, a: number) => ({
      x: left + ((c - loCoord) / Math.max(1e-6, hiCoord - loCoord)) * (right - left),
      y: bottom - ((a - lo) / (hi - lo)) * (bottom - top)
    });

    const zeroY = toSvg(loCoord, 0).y;
    const curvePath = pts
      .map((p, i) => {
        const pt = toSvg(p.c, p.a);
        return `${i === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`;
      })
      .join(' ');

    const first = toSvg(loCoord, pts[0]!.a);
    const last = toSvg(hiCoord, pts[pts.length - 1]!.a);
    const areaPath = `${curvePath} L ${roundSvg(last.x)} ${roundSvg(zeroY)} L ${roundSvg(first.x)} ${roundSvg(zeroY)} Z`;
    const activePt = toSvg(result.sliceCoord, result.sliceAreaValue);

    return { left, right, top, bottom, zeroY, curvePath, areaPath, activePt };
  }, [spec, order, result.sliceCoord, result.sliceAreaValue]);

  return (
    <section
      aria-labelledby="double-rect-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="double-rect-studio-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {t('resetButton')}
        </button>
      </div>

      {/* Model Selector */}
      <div
        role="group"
        aria-label={t('modelSelectorLabel')}
        className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {models.map((m) => {
          const active = m.id === modelId;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleModelChange(m.id)}
              className={`rounded-2xl border p-3 text-left transition ${
                active
                  ? 'border-sky-600 bg-sky-50/80 text-slate-900 shadow-xs dark:border-sky-400 dark:bg-sky-950/40 dark:text-white'
                  : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <div className="text-xs font-bold">
                {t(`models.${m.id}.name`)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                {m.shortLabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Formulas + Fubini Order & Sample Rule */}
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            {t('integrandLabel')}
          </div>
          <MathBlock
            tex={`${spec.formulaTex}   |   ${spec.boundsTex}`}
            ariaLabel={t('integrandLabel')}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={order === 'dy-dx'}
              onClick={() => handleOrderChange('dy-dx')}
              className={`rounded-xl border px-2.5 py-1 text-xs font-bold transition ${
                order === 'dy-dx'
                  ? 'border-emerald-600 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {t('orderDyDx')}
            </button>
            <button
              type="button"
              aria-pressed={order === 'dx-dy'}
              onClick={() => handleOrderChange('dx-dy')}
              className={`rounded-xl border px-2.5 py-1 text-xs font-bold transition ${
                order === 'dx-dy'
                  ? 'border-indigo-600 bg-indigo-100 text-indigo-900 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200'
                  : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {t('orderDxDy')}
            </button>
          </div>

          <div className="flex flex-wrap gap-1">
            {(['midpoint', 'lower-left', 'upper-right'] as const).map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={sampleRule === r}
                onClick={() => setSampleRule(r)}
                className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                  sampleRule === r
                    ? 'border-sky-600 bg-sky-100 text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                    : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {t(`rules.${r}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dual Visuals */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {/* Left: 2D Height-Tile Heatmap & Fubini Slice Line */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('tileGridTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              {gridX}×{gridY} (ΔA = {formatNum(result.cellArea, 4)})
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('tileGridAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            {tileGridSvg.rects.map((tile) => (
              <g key={tile.key}>
                <rect
                  x={roundSvg(tile.x)}
                  y={roundSvg(tile.y)}
                  width={roundSvg(tile.w)}
                  height={roundSvg(tile.h)}
                  fill={tile.fill}
                  stroke="#94a3b8"
                  strokeWidth="0.8"
                />
                <circle
                  cx={roundSvg(tile.sx)}
                  cy={roundSvg(tile.sy)}
                  r="2.2"
                  fill="#0f172a"
                />
              </g>
            ))}

            {/* Fubini Slice Line */}
            <line
              x1={roundSvg(tileGridSvg.sliceLine.x1)}
              y1={roundSvg(tileGridSvg.sliceLine.y1)}
              x2={roundSvg(tileGridSvg.sliceLine.x2)}
              y2={roundSvg(tileGridSvg.sliceLine.y2)}
              stroke={order === 'dy-dx' ? '#059669' : '#4f46e5'}
              strokeWidth="3"
              strokeDasharray="6 3"
            />

            <text x="14" y="18" fontSize="10" fontWeight="700" fill="#0284c7">
              ■ f ≥ 0
            </text>
            <text x="64" y="18" fontSize="10" fontWeight="700" fill="#e11d48">
              ■ f &lt; 0
            </text>
            <text
              x="124"
              y="18"
              fontSize="10"
              fontWeight="700"
              fill={order === 'dy-dx' ? '#059669' : '#4f46e5'}
            >
              -- {order === 'dy-dx' ? 'x = const (dy)' : 'y = const (dx)'}
            </text>
          </svg>
        </div>

        {/* Right: 1D Fubini Cross-Sectional Area Curve */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {order === 'dy-dx' ? t('sliceAreaTitleX') : t('sliceAreaTitleY')}
            </h3>
            <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
              {order === 'dy-dx' ? 'A(x)' : 'B(y)'} ={' '}
              {formatNum(result.sliceAreaValue, 4)}
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('sliceAreaAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            <line
              x1={roundSvg(sliceProfileSvg.left)}
              y1={roundSvg(sliceProfileSvg.zeroY)}
              x2={roundSvg(sliceProfileSvg.right)}
              y2={roundSvg(sliceProfileSvg.zeroY)}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <path
              d={sliceProfileSvg.areaPath}
              fill={
                order === 'dy-dx'
                  ? 'rgba(16, 185, 129, 0.22)'
                  : 'rgba(79, 70, 229, 0.2)'
              }
            />
            <path
              d={sliceProfileSvg.curvePath}
              fill="none"
              stroke={order === 'dy-dx' ? '#059669' : '#4f46e5'}
              strokeWidth="2.4"
            />
            <line
              x1={roundSvg(sliceProfileSvg.activePt.x)}
              y1={roundSvg(sliceProfileSvg.zeroY)}
              x2={roundSvg(sliceProfileSvg.activePt.x)}
              y2={roundSvg(sliceProfileSvg.activePt.y)}
              stroke="#e11d48"
              strokeWidth="2.4"
            />
            <circle
              cx={roundSvg(sliceProfileSvg.activePt.x)}
              cy={roundSvg(sliceProfileSvg.activePt.y)}
              r="5"
              fill="#e11d48"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text
              x="14"
              y="18"
              fontSize="10"
              fontWeight="700"
              fill={order === 'dy-dx' ? '#059669' : '#4f46e5'}
            >
              {order === 'dy-dx'
                ? '∫ A(x) dx = ∬ f(x,y) dA'
                : '∫ B(y) dy = ∬ f(x,y) dA'}
            </text>
          </svg>
        </div>
      </div>

      {/* Grid Resolution & Slice Controls */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40 lg:grid-cols-2">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="dr-mx-slider">{t('gridXLabel')}</label>
              <span className="font-mono">{gridX}</span>
            </div>
            <input
              id="dr-mx-slider"
              type="range"
              min={2}
              max={12}
              step={1}
              value={gridX}
              onChange={(e) => setGridX(Number(e.target.value))}
              className="mt-1 w-full accent-sky-700"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="dr-ny-slider">{t('gridYLabel')}</label>
              <span className="font-mono">{gridY}</span>
            </div>
            <input
              id="dr-ny-slider"
              type="range"
              min={2}
              max={12}
              step={1}
              value={gridY}
              onChange={(e) => setGridY(Number(e.target.value))}
              className="mt-1 w-full accent-sky-700"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <form
            onSubmit={handleSliceSubmit}
            className="flex flex-wrap items-end gap-2"
          >
            <div className="min-w-[140px] flex-1">
              <label
                htmlFor="dr-slice-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {order === 'dy-dx' ? t('sliceInputX') : t('sliceInputY')}
              </label>
              <input
                id="dr-slice-input"
                type="text"
                inputMode="decimal"
                value={sliceInput}
                onChange={(e) => setSliceInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-sky-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-800"
            >
              {t('applySliceButton')}
            </button>
          </form>
          {inputError ? (
            <p role="alert" className="mt-2 text-xs font-semibold text-rose-700">
              {inputError}
            </p>
          ) : null}
        </div>
      </div>

      {/* 4 Live Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            {t('metrics.exactIntegral')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.exactIntegral, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            |I(dy dx) - I(dx dy)| = {formatNum(result.fubiniDiff, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/50 dark:bg-sky-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300">
            {t('metrics.riemannSum')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.riemannSum, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            |Hata| = {formatNum(result.absError, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-indigo-800 dark:text-indigo-300">
            {t('metrics.averageValue')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.averageValue, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            Alan(R) = {formatNum(result.totalArea, 4)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            {t('metrics.activeSlice')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.sliceAreaValue, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            {order === 'dy-dx' ? 'x' : 'y'} = {formatNum(result.sliceCoord, 3)}
          </div>
        </div>
      </div>

      {/* Grid Refinement Convergence Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-800/60">
            <tr>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.grid')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.cellArea')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.midpoint')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.absError')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.lowerLeft')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.upperRight')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
            {result.convergenceRows.map((row) => (
              <tr key={row.gridN}>
                <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                  {row.gridN}×{row.gridN}
                </td>
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                  {formatNum(row.cellArea, 5)}
                </td>
                <td className="px-3 py-2 font-semibold text-emerald-700 dark:text-emerald-300">
                  {formatNum(row.midpointSum, 6)}
                </td>
                <td className="px-3 py-2 text-rose-700 dark:text-rose-300">
                  {formatNum(row.absError, 6)}
                </td>
                <td className="px-3 py-2 text-slate-600 dark:text-slate-400">
                  {formatNum(row.lowerLeftSum, 6)}
                </td>
                <td className="px-3 py-2 text-slate-600 dark:text-slate-400">
                  {formatNum(row.upperRightSum, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
