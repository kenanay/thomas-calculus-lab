'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateDoubleGeneralSliceArea,
  evaluateDoubleGeneralTypeIBounds,
  evaluateDoubleIntegralGeneral,
  getDoubleGeneralModel,
  getDoubleGeneralModels,
  type DoubleGeneralMaskRule,
  type DoubleGeneralModelId,
  type DoubleGeneralOrder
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

function maskedTileFill(
  included: boolean,
  status: 'inside' | 'boundary' | 'outside',
  height: number,
  maxH: number
): string {
  if (!included) {
    return status === 'boundary'
      ? 'rgba(148, 163, 184, 0.16)'
      : 'rgba(148, 163, 184, 0.04)';
  }
  const denom = Math.max(Math.abs(maxH), 1e-6);
  const norm = Math.min(1, Math.max(0, height / denom));
  const alpha = (0.24 + norm * 0.62).toFixed(2);
  if (status === 'boundary') {
    return `rgba(245, 158, 11, ${alpha})`;
  }
  return `rgba(14, 165, 233, ${alpha})`;
}

const MASK_RULES: readonly DoubleGeneralMaskRule[] = [
  'midpoint-mask',
  'strict-inside',
  'any-overlap'
];

export function DoubleIntegralsGeneralStudio() {
  const t = useTranslations('DoubleIntegralsGeneralLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getDoubleGeneralModels(), []);
  const [modelId, setModelId] = useState<DoubleGeneralModelId>(
    'thomas-ex1-prism-triangle'
  );
  const spec = useMemo(() => getDoubleGeneralModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [gridN, setGridN] = useState<number>(8);
  const [order, setOrder] = useState<DoubleGeneralOrder>('dy-dx');
  const [maskRule, setMaskRule] =
    useState<DoubleGeneralMaskRule>('midpoint-mask');
  const [sliceFraction, setSliceFraction] = useState<number>(0.5);
  const [sliceInput, setSliceInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateDoubleIntegralGeneral({
        modelId,
        gridN,
        order,
        maskRule,
        sliceFraction
      }),
    [modelId, gridN, order, maskRule, sliceFraction]
  );

  const syncSliceInput = (
    nextSpec: typeof spec,
    nextOrder: DoubleGeneralOrder,
    nextFrac: number
  ) => {
    const lo = nextOrder === 'dy-dx' ? nextSpec.xMin : nextSpec.yMin;
    const hi = nextOrder === 'dy-dx' ? nextSpec.xMax : nextSpec.yMax;
    const val = lo + nextFrac * (hi - lo);
    setSliceInput(
      locale === 'tr' ? val.toFixed(2).replace('.', ',') : val.toFixed(2)
    );
  };

  const handleModelChange = (nextId: DoubleGeneralModelId) => {
    const nextSpec = getDoubleGeneralModel(nextId);
    const defaultGrid =
      nextId === 'thomas-ex4-order-reversal' ||
      nextId === 'ai-irregular-simplex-prob'
        ? 16
        : 8;
    setModelId(nextId);
    setGridN(defaultGrid);
    setSliceFraction(0.5);
    syncSliceInput(nextSpec, order, 0.5);
    setInputError(null);
  };

  const handleOrderChange = (nextOrder: DoubleGeneralOrder) => {
    setOrder(nextOrder);
    syncSliceInput(spec, nextOrder, sliceFraction);
    setInputError(null);
  };

  const handleSliceSlider = (nextFrac: number) => {
    setSliceFraction(nextFrac);
    syncSliceInput(spec, order, nextFrac);
    setInputError(null);
  };

  const handleSliceInputChange = (raw: string) => {
    setSliceInput(raw);
    const lo = order === 'dy-dx' ? spec.xMin : spec.yMin;
    const hi = order === 'dy-dx' ? spec.xMax : spec.yMax;
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    const minValid = lo + 0.05 * (hi - lo);
    const maxValid = lo + 0.95 * (hi - lo);
    if (parsed.value < minValid - 1e-6 || parsed.value > maxValid + 1e-6) {
      setInputError(t('outOfRange'));
      return;
    }
    const nextFrac = Math.min(0.95, Math.max(0.05, (parsed.value - lo) / (hi - lo)));
    setSliceFraction(nextFrac);
    setInputError(null);
  };

  const handleReset = () => {
    const defaultGrid =
      modelId === 'thomas-ex4-order-reversal' ||
      modelId === 'ai-irregular-simplex-prob'
        ? 16
        : 8;
    setGridN(defaultGrid);
    setOrder('dy-dx');
    setMaskRule('midpoint-mask');
    setSliceFraction(0.5);
    syncSliceInput(spec, 'dy-dx', 0.5);
    setInputError(null);
  };

  // Left SVG geometry (2D Masked Region + Analytical Boundary + Active Slice)
  const svgW = 380;
  const svgH = 300;
  const padL = 46;
  const padR = 20;
  const padT = 20;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const mapX = (x: number) =>
    padL + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * plotW;
  const mapY = (y: number) =>
    padT + plotH - ((y - spec.yMin) / (spec.yMax - spec.yMin)) * plotH;

  const regionBoundaryPath = useMemo(() => {
    const toX = (x: number) =>
      padL + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * plotW;
    const toY = (y: number) =>
      padT + plotH - ((y - spec.yMin) / (spec.yMax - spec.yMin)) * plotH;
    const steps = 64;
    const upperPts: string[] = [];
    const lowerPts: string[] = [];
    for (let k = 0; k <= steps; k += 1) {
      const frac = k / steps;
      const x = spec.xMin + frac * (spec.xMax - spec.xMin);
      const b = evaluateDoubleGeneralTypeIBounds(modelId, x);
      upperPts.push(`${roundSvg(toX(x))},${roundSvg(toY(b.upper))}`);
    }
    for (let k = steps; k >= 0; k -= 1) {
      const frac = k / steps;
      const x = spec.xMin + frac * (spec.xMax - spec.xMin);
      const b = evaluateDoubleGeneralTypeIBounds(modelId, x);
      lowerPts.push(`${roundSvg(toX(x))},${roundSvg(toY(b.lower))}`);
    }
    return `M ${upperPts[0]} L ${upperPts.slice(1).join(' L ')} L ${lowerPts.join(' L ')} Z`;
  }, [modelId, spec, padL, padT, plotW, plotH]);

  // Right SVG geometry (1D Cross-Sectional Slice Profile A(x) or B(y))
  const outerMin = order === 'dy-dx' ? spec.xMin : spec.yMin;
  const outerMax = order === 'dy-dx' ? spec.xMax : spec.yMax;
  const profileSamples = useMemo(() => {
    const count = 64;
    const pts: { coord: number; val: number }[] = [];
    let maxVal = 0.05;
    for (let k = 0; k <= count; k += 1) {
      const coord = outerMin + (k / count) * (outerMax - outerMin);
      const val = evaluateDoubleGeneralSliceArea(modelId, order, coord);
      if (val > maxVal) maxVal = val;
      pts.push({ coord, val });
    }
    return { pts, maxVal: maxVal * 1.12 };
  }, [modelId, order, outerMin, outerMax]);

  const mapProfX = (coord: number) =>
    padL + ((coord - outerMin) / (outerMax - outerMin)) * plotW;
  const mapProfY = (val: number) =>
    padT + plotH - (Math.max(0, val) / profileSamples.maxVal) * plotH;

  const profileLinePath = useMemo(() => {
    const toPX = (coord: number) =>
      padL + ((coord - outerMin) / (outerMax - outerMin)) * plotW;
    const toPY = (val: number) =>
      padT + plotH - (Math.max(0, val) / profileSamples.maxVal) * plotH;
    return profileSamples.pts
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(toPX(p.coord))} ${roundSvg(toPY(p.val))}`
      )
      .join(' ');
  }, [profileSamples, outerMin, outerMax, padL, padT, plotW, plotH]);

  const profileAreaPath = useMemo(() => {
    const baseY = roundSvg(padT + plotH);
    const startX = roundSvg(padL);
    const endX = roundSvg(padL + plotW);
    return `${profileLinePath} L ${endX} ${baseY} L ${startX} ${baseY} Z`;
  }, [profileLinePath, padL, padT, plotW, plotH]);

  const sliceAxisLabel = order === 'dy-dx' ? 'x' : 'y';
  const innerVarLabel = order === 'dy-dx' ? 'y' : 'x';
  const sliceFnName = order === 'dy-dx' ? 'A(x)' : 'B(y)';

  return (
    <section
      aria-labelledby="double-general-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
            {t('badge')}
          </span>
          <h2
            id="double-general-studio-heading"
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
          {t('reset')}
        </button>
      </div>

      {/* Model Presets */}
      <div className="mt-5">
        <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t('modelSelectorLabel')}
        </div>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => {
            const active = m.id === modelId;
            return (
              <button
                key={m.id}
                type="button"
                data-testid={`general-model-${m.id}`}
                aria-pressed={active}
                onClick={() => handleModelChange(m.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-teal-600 bg-teal-50/80 ring-2 ring-teal-500/20 dark:border-teal-400 dark:bg-teal-950/40'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {t(`models.${m.id}.name`)}
                </div>
                <div className="mt-1 font-mono text-[11px] text-teal-800 dark:text-teal-300">
                  {m.shortLabel}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  {t(`models.${m.id}.note`)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Formula & Iterated Bounds Strip */}
      <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/50 md:grid-cols-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {order === 'dy-dx' ? t('typeIBoundsLabel') : t('typeIIBoundsLabel')}
          </div>
          <MathBlock
            tex={order === 'dy-dx' ? spec.typeIBoundsTex : spec.typeIIBoundsTex}
            ariaLabel="Active region boundary inequalities"
          />
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('iteratedIntegralLabel')}
          </div>
          <MathBlock
            tex={
              order === 'dy-dx'
                ? spec.typeIIntegralTex
                : spec.typeIIIntegralTex
            }
            ariaLabel="Iterated integral formula for active order"
          />
        </div>
      </div>

      {/* Non-Elementary Order Reversal Alert */}
      {result.nonElementaryActiveOrder && (
        <div
          role="status"
          data-testid="general-non-elementary-banner"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100"
        >
          <div>
            <span className="font-bold">{t('nonElementaryTitle')}: </span>
            {t('nonElementaryBody')}
          </div>
          <button
            type="button"
            onClick={() => handleOrderChange('dy-dx')}
            className="rounded-xl bg-amber-700 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-amber-800"
          >
            {t('switchToDyDxCta')}
          </button>
        </div>
      )}

      {/* Controls Grid */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/30 lg:grid-cols-12">
        {/* Integration Order */}
        <div className="lg:col-span-4">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
            {t('orderLabel')}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(['dy-dx', 'dx-dy'] as const).map((ord) => {
              const active = order === ord;
              return (
                <button
                  key={ord}
                  type="button"
                  data-testid={`general-order-${ord}`}
                  aria-pressed={active}
                  onClick={() => handleOrderChange(ord)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {ord === 'dy-dx' ? t('orderDyDx') : t('orderDxDy')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Region Mask Rule */}
        <div className="lg:col-span-5">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
            {t('maskRuleLabel')}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {MASK_RULES.map((rule) => {
              const active = maskRule === rule;
              return (
                <button
                  key={rule}
                  type="button"
                  data-testid={`general-mask-${rule}`}
                  aria-pressed={active}
                  onClick={() => setMaskRule(rule)}
                  className={`rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition ${
                    active
                      ? 'border-teal-800 bg-teal-800 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {t(`maskRules.${rule}`)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Resolution */}
        <div className="lg:col-span-3">
          <label
            htmlFor="general-grid-slider"
            className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span>{t('gridLabel')}</span>
            <span className="font-mono text-teal-700 dark:text-teal-300">
              {gridN} × {gridN}
            </span>
          </label>
          <input
            id="general-grid-slider"
            type="range"
            min={4}
            max={24}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-3 w-full accent-teal-600"
          />
        </div>

        {/* Active Slice Control */}
        <div className="border-t border-slate-200 pt-3 dark:border-slate-800 lg:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-[220px] flex-1">
              <label
                htmlFor="general-slice-slider"
                className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                <span>
                  {t('sliceSliderLabel', { axis: sliceAxisLabel })}
                </span>
                <span className="font-mono text-amber-700 dark:text-amber-300">
                  {sliceAxisLabel}₀ = {formatNum(result.sliceCoord, 2)} |{' '}
                  {innerVarLabel} ∈ [{formatNum(result.sliceInnerMin, 2)},{' '}
                  {formatNum(result.sliceInnerMax, 2)}]
                </span>
              </label>
              <input
                id="general-slice-slider"
                type="range"
                min={0.05}
                max={0.95}
                step={0.01}
                value={sliceFraction}
                onChange={(e) => handleSliceSlider(Number(e.target.value))}
                className="mt-2 w-full accent-amber-600"
              />
            </div>

            <div className="w-40">
              <label
                htmlFor="general-slice-input"
                className="block text-[11px] font-bold text-slate-600 dark:text-slate-300"
              >
                {t('sliceInputLabel', { axis: sliceAxisLabel })}
              </label>
              <input
                id="general-slice-input"
                type="text"
                inputMode="decimal"
                value={sliceInput}
                onChange={(e) => handleSliceInputChange(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {inputError && (
                <p role="alert" className="mt-1 text-[11px] font-semibold text-rose-600">
                  {inputError}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Synchronized Dual SVG Visualizers */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Left: 2D Masked Region + Smooth Boundary + Active Slice */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('regionSvgTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              ΔA = {formatNum(result.cellArea, 4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={t('regionSvgAria')}
            className="mt-2 h-auto w-full"
          >
            {/* Bounding Grid Tiles */}
            {result.tiles.map((tile) => {
              const rx = mapX(tile.x0);
              const ry = mapY(tile.y1);
              const rw = mapX(tile.x1) - rx;
              const rh = mapY(tile.y0) - ry;
              return (
                <rect
                  key={`${tile.i}-${tile.j}`}
                  x={roundSvg(rx)}
                  y={roundSvg(ry)}
                  width={roundSvg(rw)}
                  height={roundSvg(rh)}
                  fill={maskedTileFill(
                    tile.included,
                    tile.status,
                    tile.height,
                    result.maxHeight
                  )}
                  stroke={
                    tile.included
                      ? 'rgba(15, 23, 42, 0.25)'
                      : 'rgba(148, 163, 184, 0.28)'
                  }
                  strokeWidth={tile.included ? '0.8' : '0.5'}
                  strokeDasharray={tile.included ? undefined : '2 2'}
                />
              );
            })}

            {/* True Smooth Analytical Boundary of R */}
            <path
              d={regionBoundaryPath}
              fill="none"
              stroke="#4f46e5"
              strokeWidth="2.4"
            />

            {/* Active Fubini Slice inside R */}
            {order === 'dy-dx' ? (
              <>
                <line
                  x1={roundSvg(mapX(result.sliceCoord))}
                  y1={roundSvg(mapY(result.sliceInnerMin))}
                  x2={roundSvg(mapX(result.sliceCoord))}
                  y2={roundSvg(mapY(result.sliceInnerMax))}
                  stroke="#d97706"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle
                  cx={roundSvg(mapX(result.sliceCoord))}
                  cy={roundSvg(mapY(result.sliceInnerMin))}
                  r="4"
                  fill="#d97706"
                />
                <circle
                  cx={roundSvg(mapX(result.sliceCoord))}
                  cy={roundSvg(mapY(result.sliceInnerMax))}
                  r="4"
                  fill="#b45309"
                />
              </>
            ) : (
              <>
                <line
                  x1={roundSvg(mapX(result.sliceInnerMin))}
                  y1={roundSvg(mapY(result.sliceCoord))}
                  x2={roundSvg(mapX(result.sliceInnerMax))}
                  y2={roundSvg(mapY(result.sliceCoord))}
                  stroke="#059669"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle
                  cx={roundSvg(mapX(result.sliceInnerMin))}
                  cy={roundSvg(mapY(result.sliceCoord))}
                  r="4"
                  fill="#059669"
                />
                <circle
                  cx={roundSvg(mapX(result.sliceInnerMax))}
                  cy={roundSvg(mapY(result.sliceCoord))}
                  r="4"
                  fill="#047857"
                />
              </>
            )}

            {/* Axes & Ticks */}
            <line
              x1={roundSvg(padL)}
              y1={roundSvg(padT + plotH)}
              x2={roundSvg(padL + plotW)}
              y2={roundSvg(padT + plotH)}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <line
              x1={roundSvg(padL)}
              y1={roundSvg(padT)}
              x2={roundSvg(padL)}
              y2={roundSvg(padT + plotH)}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <text
              x={roundSvg(padL)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              {formatNum(spec.xMin, 1)}
            </text>
            <text
              x={roundSvg(padL + plotW / 2)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              {formatNum((spec.xMin + spec.xMax) / 2, 1)}
            </text>
            <text
              x={roundSvg(padL + plotW)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              {formatNum(spec.xMax, 1)}
            </text>
            <text
              x={roundSvg(padL + plotW / 2)}
              y={roundSvg(svgH - 6)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
              textAnchor="middle"
            >
              x
            </text>
            <text
              x={roundSvg(padL - 8)}
              y={roundSvg(padT + plotH + 3)}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              {formatNum(spec.yMin, 1)}
            </text>
            <text
              x={roundSvg(padL - 8)}
              y={roundSvg(padT + 4)}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              {formatNum(spec.yMax, 1)}
            </text>
            <text
              x="14"
              y={roundSvg(padT + plotH / 2)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
              textAnchor="middle"
            >
              y
            </text>
          </svg>

          <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-sky-500/80" />
              {t('legendInside')} ({result.insideTiles})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-amber-500/80" />
              {t('legendBoundary')} ({result.boundaryTiles})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3.5 bg-indigo-600" />
              {t('legendCurve')}
            </span>
          </div>
        </div>

        {/* Right: 1D Cross-Sectional Area Profile A(x) or B(y) */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('profileSvgTitle', { fn: sliceFnName })}
            </h3>
            <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">
              ∫ {sliceFnName} d{sliceAxisLabel} ={' '}
              {formatNum(result.exactIntegral, 4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={t('profileSvgAria')}
            className="mt-2 h-auto w-full"
          >
            <path
              d={profileAreaPath}
              fill={
                order === 'dy-dx'
                  ? 'rgba(217, 119, 6, 0.18)'
                  : 'rgba(5, 150, 105, 0.18)'
              }
            />
            <path
              d={profileLinePath}
              fill="none"
              stroke={order === 'dy-dx' ? '#d97706' : '#059669'}
              strokeWidth="2.4"
            />
            <line
              x1={roundSvg(mapProfX(result.sliceCoord))}
              y1={roundSvg(mapProfY(0))}
              x2={roundSvg(mapProfX(result.sliceCoord))}
              y2={roundSvg(mapProfY(result.sliceAreaValue))}
              stroke="#4f46e5"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <circle
              cx={roundSvg(mapProfX(result.sliceCoord))}
              cy={roundSvg(mapProfY(result.sliceAreaValue))}
              r="5"
              fill="#4f46e5"
            />

            {/* Axes */}
            <line
              x1={roundSvg(padL)}
              y1={roundSvg(padT + plotH)}
              x2={roundSvg(padL + plotW)}
              y2={roundSvg(padT + plotH)}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <line
              x1={roundSvg(padL)}
              y1={roundSvg(padT)}
              x2={roundSvg(padL)}
              y2={roundSvg(padT + plotH)}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <text
              x={roundSvg(padL)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              {formatNum(outerMin, 1)}
            </text>
            <text
              x={roundSvg(padL + plotW)}
              y={roundSvg(padT + plotH + 16)}
              fontSize="10"
              fill="#64748b"
              textAnchor="middle"
            >
              {formatNum(outerMax, 1)}
            </text>
            <text
              x={roundSvg(padL + plotW / 2)}
              y={roundSvg(svgH - 6)}
              fontSize="11"
              fontWeight="bold"
              fill="#334155"
              textAnchor="middle"
            >
              {sliceAxisLabel}
            </text>
            <text
              x={roundSvg(padL - 6)}
              y={roundSvg(padT + 6)}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              {formatNum(profileSamples.maxVal, 2)}
            </text>
            <text
              x={roundSvg(padL - 6)}
              y={roundSvg(padT + plotH + 3)}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              0
            </text>
          </svg>

          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
            {t('profileFootnote', {
              fn: sliceFnName,
              axis: sliceAxisLabel,
              coord: formatNum(result.sliceCoord, 2),
              val: formatNum(result.sliceAreaValue, 4)
            })}
          </p>
        </div>
      </div>

      {/* 4 Live Metric Cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t('metrics.exactIntegral')}
          </div>
          <div
            data-testid="general-exact-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {formatNum(result.exactIntegral, 6)}
          </div>
          <div className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
            |I(dy dx) − I(dx dy)| = {formatNum(result.fubiniDiff, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t('metrics.maskedSum')}
          </div>
          <div
            data-testid="general-riemann-value"
            className="mt-1 font-mono text-lg font-extrabold text-teal-800 dark:text-teal-300"
          >
            {formatNum(result.riemannSum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            |S − I| = {formatNum(result.absError, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t('metrics.maskedArea')}
          </div>
          <div
            data-testid="general-area-value"
            className="mt-1 font-mono text-lg font-extrabold text-indigo-800 dark:text-indigo-300"
          >
            {formatNum(result.maskedArea, 4)} / {formatNum(result.exactArea, 4)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.tilesCount', {
              included: result.includedTiles,
              total: result.totalTiles
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t('metrics.sliceIntegral', { fn: sliceFnName })}
          </div>
          <div
            data-testid="general-slice-value"
            className="mt-1 font-mono text-lg font-extrabold text-amber-800 dark:text-amber-300"
          >
            {formatNum(result.sliceAreaValue, 4)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.avgValue')}: {formatNum(result.averageValue, 4)}
          </div>
        </div>
      </div>

      {/* 4-Grid Refinement & Inner/Outer Mask Bracketing Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[640px] border-collapse text-left text-xs">
          <caption className="bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
            {t('table.caption')}
          </caption>
          <thead className="border-y border-slate-200 bg-slate-100/70 text-[11px] uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th className="px-4 py-2.5">{t('table.grid')}</th>
              <th className="px-4 py-2.5">{t('table.includedTiles')}</th>
              <th className="px-4 py-2.5">{t('table.maskedArea')}</th>
              <th className="px-4 py-2.5">{t('table.strictSum')}</th>
              <th className="px-4 py-2.5">{t('table.midpointSum')}</th>
              <th className="px-4 py-2.5">{t('table.outerSum')}</th>
              <th className="px-4 py-2.5">{t('table.absError')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
            {result.convergenceRows.map((row) => (
              <tr
                key={row.gridN}
                className="bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/40"
              >
                <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-slate-100">
                  {row.gridN} × {row.gridN}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {row.includedMidpointTiles} / {row.totalTiles}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {formatNum(row.maskedArea, 4)}
                </td>
                <td className="px-4 py-2.5 text-sky-800 dark:text-sky-300">
                  {formatNum(row.strictInsideSum, 6)}
                </td>
                <td className="px-4 py-2.5 font-bold text-teal-800 dark:text-teal-300">
                  {formatNum(row.midpointSum, 6)}
                </td>
                <td className="px-4 py-2.5 text-amber-800 dark:text-amber-300">
                  {formatNum(row.anyOverlapSum, 6)}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {formatNum(row.absError, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
