'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateAreaDoubleIntegration,
  evaluateAreaDoubleStripLength,
  evaluateAreaDoubleTypeIBounds,
  evaluateAreaDoubleTypeIIBounds,
  getAreaDoubleModel,
  getAreaDoubleModels,
  type AreaDoubleFillMode,
  type AreaDoubleModelId,
  type AreaDoubleOrder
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

function tileColor(
  included: boolean,
  status: 'inside' | 'boundary' | 'outside'
): string {
  if (!included) {
    return status === 'boundary'
      ? 'rgba(148, 163, 184, 0.18)'
      : 'rgba(148, 163, 184, 0.04)';
  }
  if (status === 'boundary') {
    return 'rgba(245, 158, 11, 0.56)';
  }
  return 'rgba(14, 165, 233, 0.62)';
}

const FILL_MODES: readonly AreaDoubleFillMode[] = [
  'midpoint',
  'inner-tiles',
  'outer-cover'
];

export function AreaDoubleIntegrationStudio() {
  const t = useTranslations('AreaDoubleIntegrationLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getAreaDoubleModels(), []);
  const [modelId, setModelId] = useState<AreaDoubleModelId>(
    'thomas-ex1-parabola-lens'
  );
  const spec = useMemo(() => getAreaDoubleModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [gridN, setGridN] = useState<number>(12);
  const [order, setOrder] = useState<AreaDoubleOrder>('dy-dx');
  const [fillMode, setFillMode] = useState<AreaDoubleFillMode>('midpoint');
  const [stripFraction, setStripFraction] = useState<number>(0.5);
  const [stripInput, setStripInput] = useState<string>(
    locale === 'tr' ? '0,00' : '0.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateAreaDoubleIntegration({
        modelId,
        gridN,
        order,
        fillMode,
        stripFraction
      }),
    [modelId, gridN, order, fillMode, stripFraction]
  );

  const syncStripInput = (
    nextSpec: typeof spec,
    nextOrder: AreaDoubleOrder,
    nextFrac: number
  ) => {
    const lo = nextOrder === 'dy-dx' ? nextSpec.xMin : nextSpec.yMin;
    const hi = nextOrder === 'dy-dx' ? nextSpec.xMax : nextSpec.yMax;
    const val = lo + nextFrac * (hi - lo);
    setStripInput(
      locale === 'tr' ? val.toFixed(2).replace('.', ',') : val.toFixed(2)
    );
  };

  const handleModelChange = (nextId: AreaDoubleModelId) => {
    const nextSpec = getAreaDoubleModel(nextId);
    const defaultGrid = nextId === 'thomas-ex1-parabola-lens' ? 12 : 16;
    const defaultOrder = nextSpec.recommendedOrder;
    setModelId(nextId);
    setGridN(defaultGrid);
    setOrder(defaultOrder);
    setStripFraction(0.5);
    syncStripInput(nextSpec, defaultOrder, 0.5);
    setInputError(null);
  };

  const handleOrderChange = (nextOrder: AreaDoubleOrder) => {
    setOrder(nextOrder);
    syncStripInput(spec, nextOrder, stripFraction);
    setInputError(null);
  };

  const handleStripSlider = (nextFrac: number) => {
    setStripFraction(nextFrac);
    syncStripInput(spec, order, nextFrac);
    setInputError(null);
  };

  const handleStripInputChange = (raw: string) => {
    setStripInput(raw);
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
    const nextFrac = Math.min(
      0.95,
      Math.max(0.05, (parsed.value - lo) / (hi - lo))
    );
    setStripFraction(nextFrac);
    setInputError(null);
  };

  const handleReset = () => {
    const defaultGrid = modelId === 'thomas-ex1-parabola-lens' ? 12 : 16;
    setGridN(defaultGrid);
    setOrder(spec.recommendedOrder);
    setFillMode('midpoint');
    setStripFraction(0.5);
    syncStripInput(spec, spec.recommendedOrder, 0.5);
    setInputError(null);
  };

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

  const regionOutlinePath = useMemo(() => {
    const toX = (x: number) =>
      padL + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * plotW;
    const toY = (y: number) =>
      padT + plotH - ((y - spec.yMin) / (spec.yMax - spec.yMin)) * plotH;
    const steps = 64;

    if (modelId === 'thomas-ex2-horizontal-strip') {
      const rightPts: string[] = [];
      const leftPts: string[] = [];
      for (let k = 0; k <= steps; k += 1) {
        const y = spec.yMin + (k / steps) * (spec.yMax - spec.yMin);
        const b = evaluateAreaDoubleTypeIIBounds(modelId, y);
        rightPts.push(`${roundSvg(toX(b.upper))},${roundSvg(toY(y))}`);
      }
      for (let k = steps; k >= 0; k -= 1) {
        const y = spec.yMin + (k / steps) * (spec.yMax - spec.yMin);
        const b = evaluateAreaDoubleTypeIIBounds(modelId, y);
        leftPts.push(`${roundSvg(toX(b.lower))},${roundSvg(toY(y))}`);
      }
      return `M ${rightPts[0]} L ${rightPts.slice(1).join(' L ')} L ${leftPts.join(' L ')} Z`;
    }

    const upperPts: string[] = [];
    const lowerPts: string[] = [];
    for (let k = 0; k <= steps; k += 1) {
      const x = spec.xMin + (k / steps) * (spec.xMax - spec.xMin);
      const b = evaluateAreaDoubleTypeIBounds(modelId, x);
      upperPts.push(`${roundSvg(toX(x))},${roundSvg(toY(b.upper))}`);
    }
    for (let k = steps; k >= 0; k -= 1) {
      const x = spec.xMin + (k / steps) * (spec.xMax - spec.xMin);
      const b = evaluateAreaDoubleTypeIBounds(modelId, x);
      lowerPts.push(`${roundSvg(toX(x))},${roundSvg(toY(b.lower))}`);
    }
    return `M ${upperPts[0]} L ${upperPts.slice(1).join(' L ')} L ${lowerPts.join(' L ')} Z`;
  }, [modelId, spec, padL, padT, plotW, plotH]);

  const outerMin = order === 'dy-dx' ? spec.xMin : spec.yMin;
  const outerMax = order === 'dy-dx' ? spec.xMax : spec.yMax;
  const stripProfile = useMemo(() => {
    const count = 64;
    const pts: { coord: number; len: number }[] = [];
    let maxLen = 0.1;
    for (let k = 0; k <= count; k += 1) {
      const coord = outerMin + (k / count) * (outerMax - outerMin);
      const len = evaluateAreaDoubleStripLength(modelId, order, coord);
      if (len > maxLen) maxLen = len;
      pts.push({ coord, len });
    }
    return { pts, maxLen: maxLen * 1.12 };
  }, [modelId, order, outerMin, outerMax]);

  const mapProfX = (coord: number) =>
    padL + ((coord - outerMin) / (outerMax - outerMin)) * plotW;
  const mapProfY = (val: number) =>
    padT + plotH - (Math.max(0, val) / stripProfile.maxLen) * plotH;

  const profileLinePath = useMemo(() => {
    const toPX = (coord: number) =>
      padL + ((coord - outerMin) / (outerMax - outerMin)) * plotW;
    const toPY = (val: number) =>
      padT + plotH - (Math.max(0, val) / stripProfile.maxLen) * plotH;
    return stripProfile.pts
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(toPX(p.coord))} ${roundSvg(toPY(p.len))}`
      )
      .join(' ');
  }, [stripProfile, outerMin, outerMax, padL, padT, plotW, plotH]);

  const profileAreaPath = useMemo(() => {
    const baseY = roundSvg(padT + plotH);
    const startX = roundSvg(padL);
    const endX = roundSvg(padL + plotW);
    return `${profileLinePath} L ${endX} ${baseY} L ${startX} ${baseY} Z`;
  }, [profileLinePath, padL, padT, plotW, plotH]);

  const stripAxis = order === 'dy-dx' ? 'x' : 'y';
  const innerAxis = order === 'dy-dx' ? 'y' : 'x';
  const stripFnLabel = order === 'dy-dx' ? 'L(x)' : 'W(y)';

  return (
    <section
      aria-labelledby="area-double-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
            {t('badge')}
          </span>
          <h2
            id="area-double-studio-heading"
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

      {/* Model Selector */}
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
                data-testid={`area-model-${m.id}`}
                aria-pressed={active}
                onClick={() => handleModelChange(m.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-teal-700 bg-teal-50/80 ring-2 ring-teal-500/20 dark:border-teal-400 dark:bg-teal-950/40'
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

      {/* Region & Iterated Area Formula Strip */}
      <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/50 md:grid-cols-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('regionInequalityLabel')}
          </div>
          <MathBlock
            tex={spec.regionTex}
            ariaLabel="Region R boundary inequalities"
          />
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t('areaIntegralLabel')}
          </div>
          <MathBlock
            tex={order === 'dy-dx' ? spec.typeIAreaTex : spec.typeIIAreaTex}
            ariaLabel="Double integral for area in active strip order"
          />
        </div>
      </div>

      {/* Split-Region Efficiency Alert */}
      {result.splitRequiredActiveOrder && (
        <div
          role="status"
          data-testid="area-split-banner"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100"
        >
          <div>
            <span className="font-bold">{t('splitAlertTitle')}: </span>
            {t('splitAlertBody')}
          </div>
          <button
            type="button"
            onClick={() => handleOrderChange(spec.recommendedOrder)}
            className="rounded-xl bg-amber-800 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-amber-900"
          >
            {spec.recommendedOrder === 'dx-dy'
              ? t('switchToDxDyCta')
              : t('switchToDyDxCta')}
          </button>
        </div>
      )}

      {/* Controls */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/30 lg:grid-cols-12">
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
                  data-testid={`area-order-${ord}`}
                  aria-pressed={active}
                  onClick={() => handleOrderChange(ord)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-indigo-700 bg-indigo-700 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {ord === 'dy-dx' ? t('orderDyDx') : t('orderDxDy')}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
            {t('fillModeLabel')}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {FILL_MODES.map((mode) => {
              const active = fillMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  data-testid={`area-fill-${mode}`}
                  aria-pressed={active}
                  onClick={() => setFillMode(mode)}
                  className={`rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition ${
                    active
                      ? 'border-teal-800 bg-teal-800 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {t(`fillModes.${mode}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="area-grid-slider"
            className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span>{t('gridLabel')}</span>
            <span className="font-mono text-teal-800 dark:text-teal-300">
              {gridN} × {gridN}
            </span>
          </label>
          <input
            id="area-grid-slider"
            type="range"
            min={4}
            max={28}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-3 w-full accent-teal-800"
          />
        </div>

        <div className="border-t border-slate-200 pt-3 dark:border-slate-800 lg:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-[220px] flex-1">
              <label
                htmlFor="area-strip-slider"
                className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                <span>{t('stripSliderLabel', { axis: stripAxis })}</span>
                <span className="font-mono text-amber-800 dark:text-amber-300">
                  {stripAxis}₀ = {formatNum(result.stripCoord, 2)} | {innerAxis} ∈ [
                  {formatNum(result.stripMin, 2)}, {formatNum(result.stripMax, 2)}]
                </span>
              </label>
              <input
                id="area-strip-slider"
                type="range"
                min={0.05}
                max={0.95}
                step={0.01}
                value={stripFraction}
                onChange={(e) => handleStripSlider(Number(e.target.value))}
                className="mt-2 w-full accent-amber-700"
              />
            </div>

            <div className="w-40">
              <label
                htmlFor="area-strip-input"
                className="block text-[11px] font-bold text-slate-600 dark:text-slate-300"
              >
                {t('stripInputLabel', { axis: stripAxis })}
              </label>
              <input
                id="area-strip-input"
                type="text"
                inputMode="decimal"
                value={stripInput}
                onChange={(e) => handleStripInputChange(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {inputError && (
                <p
                  role="alert"
                  className="mt-1 text-[11px] font-semibold text-rose-700 dark:text-rose-400"
                >
                  {inputError}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Dual Synchronized SVG Visualizations */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Left: 2D Area Tiles & Active Strip */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('tileSvgTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              ΔA = {formatNum(result.cellArea, 4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={t('tileSvgAria')}
            className="mt-2 h-auto w-full"
          >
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
                  fill={tileColor(tile.included, tile.status)}
                  stroke={
                    tile.included
                      ? 'rgba(15, 23, 42, 0.25)'
                      : 'rgba(148, 163, 184, 0.26)'
                  }
                  strokeWidth={tile.included ? '0.75' : '0.5'}
                  strokeDasharray={tile.included ? undefined : '2 2'}
                />
              );
            })}

            <path
              d={regionOutlinePath}
              fill="none"
              stroke="#4338ca"
              strokeWidth="2.4"
            />

            {order === 'dy-dx' ? (
              <>
                <line
                  x1={roundSvg(mapX(result.stripCoord))}
                  y1={roundSvg(mapY(result.stripMin))}
                  x2={roundSvg(mapX(result.stripCoord))}
                  y2={roundSvg(mapY(result.stripMax))}
                  stroke="#b45309"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle
                  cx={roundSvg(mapX(result.stripCoord))}
                  cy={roundSvg(mapY(result.stripMin))}
                  r="4"
                  fill="#b45309"
                />
                <circle
                  cx={roundSvg(mapX(result.stripCoord))}
                  cy={roundSvg(mapY(result.stripMax))}
                  r="4"
                  fill="#92400e"
                />
              </>
            ) : (
              <>
                <line
                  x1={roundSvg(mapX(result.stripMin))}
                  y1={roundSvg(mapY(result.stripCoord))}
                  x2={roundSvg(mapX(result.stripMax))}
                  y2={roundSvg(mapY(result.stripCoord))}
                  stroke="#047857"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle
                  cx={roundSvg(mapX(result.stripMin))}
                  cy={roundSvg(mapY(result.stripCoord))}
                  r="4"
                  fill="#047857"
                />
                <circle
                  cx={roundSvg(mapX(result.stripMax))}
                  cy={roundSvg(mapY(result.stripCoord))}
                  r="4"
                  fill="#065f46"
                />
              </>
            )}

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
              <span className="h-0.5 w-3.5 bg-indigo-700" />
              {t('legendCurve')}
            </span>
          </div>
        </div>

        {/* Right: 1D Strip-Length Profile L(x) or W(y) */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('profileSvgTitle', { fn: stripFnLabel })}
            </h3>
            <span className="font-mono text-[11px] text-indigo-800 dark:text-indigo-300">
              ∫ {stripFnLabel} d{stripAxis} = {formatNum(result.exactArea, 4)}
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
                  ? 'rgba(180, 83, 9, 0.18)'
                  : 'rgba(4, 120, 87, 0.18)'
              }
            />
            <path
              d={profileLinePath}
              fill="none"
              stroke={order === 'dy-dx' ? '#b45309' : '#047857'}
              strokeWidth="2.4"
            />
            <line
              x1={roundSvg(mapProfX(result.stripCoord))}
              y1={roundSvg(mapProfY(0))}
              x2={roundSvg(mapProfX(result.stripCoord))}
              y2={roundSvg(mapProfY(result.stripLength))}
              stroke="#4338ca"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <circle
              cx={roundSvg(mapProfX(result.stripCoord))}
              cy={roundSvg(mapProfY(result.stripLength))}
              r="5"
              fill="#4338ca"
            />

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
              {stripAxis}
            </text>
            <text
              x={roundSvg(padL - 6)}
              y={roundSvg(padT + 6)}
              fontSize="10"
              fill="#64748b"
              textAnchor="end"
            >
              {formatNum(stripProfile.maxLen, 2)}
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
              fn: stripFnLabel,
              axis: stripAxis,
              coord: formatNum(result.stripCoord, 2),
              val: formatNum(result.stripLength, 4)
            })}
          </p>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.exactArea')}
          </div>
          <div
            data-testid="area-exact-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {formatNum(result.exactArea, 6)}
          </div>
          <div className="mt-1 text-[11px] text-emerald-800 dark:text-emerald-300">
            {t('metrics.fillRatio', {
              pct: formatNum(result.fillRatio * 100, 1)
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.tiledArea')}
          </div>
          <div
            data-testid="area-tiled-value"
            className="mt-1 font-mono text-lg font-extrabold text-teal-800 dark:text-teal-300"
          >
            {formatNum(result.tiledArea, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.tilesCount', {
              included: result.includedTiles,
              total: result.totalTiles
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.uniformDensity')}
          </div>
          <div
            data-testid="area-density-value"
            className="mt-1 font-mono text-lg font-extrabold text-indigo-800 dark:text-indigo-300"
          >
            {formatNum(result.exactUniformDensity, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.tiledDensity', {
              est: formatNum(result.estimatedUniformDensity, 6)
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metrics.stripLength', { fn: stripFnLabel })}
          </div>
          <div
            data-testid="area-strip-value"
            className="mt-1 font-mono text-lg font-extrabold text-amber-800 dark:text-amber-300"
          >
            {formatNum(result.stripLength, 4)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
            {t('metrics.avgField', {
              field: spec.companionFieldLabel,
              val: formatNum(result.companionAverageExact, 4)
            })}
          </div>
        </div>
      </div>

      {/* 4-Grid Area Tiling & Normalization Convergence Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[660px] border-collapse text-left text-xs">
          <caption className="bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
            {t('table.caption')}
          </caption>
          <thead className="border-y border-slate-200 bg-slate-100/70 text-[11px] uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <tr>
              <th className="px-4 py-2.5">{t('table.grid')}</th>
              <th className="px-4 py-2.5">{t('table.cellArea')}</th>
              <th className="px-4 py-2.5">{t('table.innerArea')}</th>
              <th className="px-4 py-2.5">{t('table.midArea')}</th>
              <th className="px-4 py-2.5">{t('table.outerArea')}</th>
              <th className="px-4 py-2.5">{t('table.bracket')}</th>
              <th className="px-4 py-2.5">{t('table.densityEst')}</th>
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
                  {formatNum(row.cellArea, 4)}
                </td>
                <td className="px-4 py-2.5 text-sky-800 dark:text-sky-300">
                  {formatNum(row.innerArea, 6)}
                </td>
                <td className="px-4 py-2.5 font-bold text-teal-800 dark:text-teal-300">
                  {formatNum(row.midpointArea, 6)}
                </td>
                <td className="px-4 py-2.5 text-amber-800 dark:text-amber-300">
                  {formatNum(row.outerArea, 6)}
                </td>
                <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                  {formatNum(row.bracketWidth, 4)}
                </td>
                <td className="px-4 py-2.5 text-indigo-800 dark:text-indigo-300">
                  {formatNum(row.estimatedUniformDensity, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
