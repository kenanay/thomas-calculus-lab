'use client';

import React, { useState, useMemo } from 'react';
import type { OptimizationModelId } from '@calculus/math-core';
import {
  evaluateAppliedOptimization,
  getOptimizationModelMeta,
  OPTIMIZATION_MODELS,
} from '@calculus/math-core';

type OptimizationStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 560;
const PLOT_HEIGHT = 360;
const MARGIN = { top: 25, right: 30, bottom: 45, left: 65 };

export function OptimizationStudio({ locale }: OptimizationStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<OptimizationModelId>('box-folding');
  const meta = getOptimizationModelMeta(modelId);

  const [xVal, setXVal] = useState<number>(meta.defaultX);

  const handleModelChange = (newId: OptimizationModelId) => {
    setModelId(newId);
    const newMeta = getOptimizationModelMeta(newId);
    setXVal(newMeta.defaultX);
  };

  const evalResult = useMemo(() => {
    return evaluateAppliedOptimization(modelId, xVal);
  }, [modelId, xVal]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // Scales for plotting
  const { xScale, yScale } = useMemo(() => {
    if (!currentEval || currentEval.curve.length === 0) {
      return {
        xScale: (x: number) => x,
        yScale: (y: number) => y,
      };
    }

    const dMin = currentEval.domainMin;
    const dMax = currentEval.domainMax;

    let minY = Infinity;
    let maxY = -Infinity;
    for (const pt of currentEval.curve) {
      if (pt.y < minY) minY = pt.y;
      if (pt.y > maxY) maxY = pt.y;
    }

    // Add 10% vertical padding
    const yPad = (maxY - minY) * 0.1 || 10;
    const yMin = Math.max(0, minY - yPad);
    const yMax = maxY + yPad;

    const plotW = PLOT_WIDTH - MARGIN.left - MARGIN.right;
    const plotH = PLOT_HEIGHT - MARGIN.top - MARGIN.bottom;

    const xSc = (x: number) => MARGIN.left + ((x - dMin) / (dMax - dMin)) * plotW;
    const ySc = (y: number) => MARGIN.top + (1 - (y - yMin) / (yMax - yMin)) * plotH;

    return { xScale: xSc, yScale: ySc, yMinVal: yMin, yMaxVal: yMax };
  }, [currentEval]);

  // Curve path SVG
  const curvePathD = useMemo(() => {
    if (!currentEval || currentEval.curve.length === 0) return '';
    return currentEval.curve
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, xScale, yScale]);

  // Tangent line segment
  const tangentSegment = useMemo(() => {
    if (!currentEval) return null;
    const x0 = currentEval.currentX;
    const y0 = currentEval.currentEval.fVal;
    const slope = currentEval.tangentSlope;

    const deltaX = (currentEval.domainMax - currentEval.domainMin) * 0.15;
    const x1 = Math.max(currentEval.domainMin, x0 - deltaX);
    const x2 = Math.min(currentEval.domainMax, x0 + deltaX);
    const y1 = y0 + slope * (x1 - x0);
    const y2 = y0 + slope * (x2 - x0);

    return {
      x1: xScale(x1),
      y1: yScale(y1),
      x2: xScale(x2),
      y2: yScale(y2),
    };
  }, [currentEval, xScale, yScale]);

  const handleSnapToOptimum = () => {
    if (currentEval) {
      setXVal(currentEval.optimalState.optimalX);
    }
  };

  const handleReset = () => {
    setXVal(meta.defaultX);
  };

  return (
    <section
      className="applied-optimization-studio-section rounded-2xl border border-slate-700/60 bg-slate-900/80 p-5 shadow-2xl backdrop-blur-md"
      aria-labelledby="optimization-studio-title"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/60 pb-4">
        <div>
          <span className="source-tag text-xs font-bold text-amber-400">
            {isTr ? 'İNTERAKTİF OPTİMİZASYON ATÖLYESİ' : 'INTERACTIVE OPTIMIZATION STUDIO'}
          </span>
          <h3 id="optimization-studio-title" className="text-xl font-bold text-slate-100">
            {isTr ? meta.nameTr : meta.nameEn}
          </h3>
          <p className="text-xs text-slate-300">
            {isTr ? meta.descriptionTr : meta.descriptionEn}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-lg border border-amber-500/40 bg-amber-500/20 px-3 py-1.5 text-xs font-bold text-amber-200 transition-all hover:bg-amber-500/30"
            onClick={handleSnapToOptimum}
          >
            {isTr ? '🎯 Optimum Değere Kilitle' : '🎯 Snap to Optimum'}
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-all hover:bg-slate-700"
            onClick={handleReset}
          >
            {isTr ? 'Varsayılanlara Sıfırla' : 'Reset to Default'}
          </button>
        </div>
      </div>

      {/* Model Selection Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {OPTIMIZATION_MODELS.map((m) => {
          const isSelected = m.id === modelId;
          return (
            <button
              key={m.id}
              type="button"
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                isSelected
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200 shadow-md'
                  : 'border-slate-800 bg-slate-800/40 text-slate-300 hover:border-slate-700'
              }`}
              onClick={() => handleModelChange(m.id)}
            >
              {isTr ? m.nameTr : m.nameEn}
            </button>
          );
        })}
      </div>

      {/* Main Studio Interactive Grid */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left: Geometrical Visualization SVG */}
        <div className="rounded-xl border border-slate-700/60 bg-slate-950/60 p-4 flex flex-col items-center justify-center">
          <div className="w-full flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {isTr ? 'Fiziksel / Geometrik Tasarım' : 'Physical / Geometric Diagram'}
            </span>
            <span className="font-mono text-xs text-amber-400">
              {meta.variableSymbol} = {xVal.toFixed(2)} {meta.unit}
            </span>
          </div>

          <svg
            viewBox="0 0 320 280"
            className="w-full max-w-[320px] h-[280px] overflow-visible"
            role="img"
            aria-label={isTr ? 'Fiziksel optimizasyon diyagramı' : 'Physical optimization diagram'}
          >
            {/* Box Folding Model */}
            {modelId === 'box-folding' && (() => {
              // Sheet: 220x220 square centered at (160, 140)
              const sheetSize = 200;
              const x0 = 160 - sheetSize / 2;
              const y0 = 140 - sheetSize / 2;
              // Cut corner size scaled proportionally (L = 24 => sheetSize = 200 => scale = 200/24)
              const scale = sheetSize / 24.0;
              const cutPx = Math.max(5, Math.min(sheetSize / 2 - 5, xVal * scale));
              const basePx = sheetSize - 2 * cutPx;

              return (
                <g>
                  {/* Outer Sheet background */}
                  <rect
                    x={x0}
                    y={y0}
                    width={sheetSize}
                    height={sheetSize}
                    fill="#334155"
                    stroke="#64748b"
                    strokeWidth="2"
                    rx="4"
                  />

                  {/* 4 Corner Cutouts (Dashed red) */}
                  {/* Top-Left */}
                  <rect x={x0} y={y0} width={cutPx} height={cutPx} fill="#f43f5e" fillOpacity="0.4" stroke="#f43f5e" strokeDasharray="3,3" />
                  {/* Top-Right */}
                  <rect x={x0 + sheetSize - cutPx} y={y0} width={cutPx} height={cutPx} fill="#f43f5e" fillOpacity="0.4" stroke="#f43f5e" strokeDasharray="3,3" />
                  {/* Bottom-Left */}
                  <rect x={x0} y={y0 + sheetSize - cutPx} width={cutPx} height={cutPx} fill="#f43f5e" fillOpacity="0.4" stroke="#f43f5e" strokeDasharray="3,3" />
                  {/* Bottom-Right */}
                  <rect x={x0 + sheetSize - cutPx} y={y0 + sheetSize - cutPx} width={cutPx} height={cutPx} fill="#f43f5e" fillOpacity="0.4" stroke="#f43f5e" strokeDasharray="3,3" />

                  {/* Folded Base (Yellow inner rect) */}
                  <rect
                    x={x0 + cutPx}
                    y={y0 + cutPx}
                    width={basePx}
                    height={basePx}
                    fill="#fbbf24"
                    fillOpacity="0.25"
                    stroke="#fbbf24"
                    strokeWidth="2"
                  />

                  {/* Cut dimension labels */}
                  <text x={x0 + cutPx / 2} y={y0 + cutPx / 2 + 4} fill="#f43f5e" fontSize="10" textAnchor="middle" fontWeight="bold">
                    {xVal.toFixed(1)}
                  </text>
                  <text x={160} y={144} fill="#fbbf24" fontSize="12" textAnchor="middle" fontWeight="bold">
                    {isTr ? 'Taban: ' : 'Base: '}{(24 - 2 * xVal).toFixed(1)} cm
                  </text>
                  <text x={160} y={y0 - 8} fill="#94a3b8" fontSize="11" textAnchor="middle">
                    L = 24.0 cm
                  </text>
                </g>
              );
            })()}

            {/* Cylindrical Can Model */}
            {modelId === 'cylindrical-can' && (() => {
              const r = xVal;
              const h = 1000.0 / (Math.PI * r * r);
              // Scale for visualization
              const cx = 160;
              const cy = 140;
              const rPx = Math.min(80, Math.max(20, r * 9));
              const hPx = Math.min(160, Math.max(30, h * 9));

              return (
                <g>
                  {/* Can Body */}
                  <rect
                    x={cx - rPx}
                    y={cy - hPx / 2}
                    width={rPx * 2}
                    height={hPx}
                    fill="#0284c7"
                    fillOpacity="0.2"
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  {/* Top Ellipse */}
                  <ellipse
                    cx={cx}
                    cy={cy - hPx / 2}
                    rx={rPx}
                    ry={rPx * 0.3}
                    fill="#38bdf8"
                    fillOpacity="0.4"
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  {/* Bottom Ellipse */}
                  <ellipse
                    cx={cx}
                    cy={cy + hPx / 2}
                    rx={rPx}
                    ry={rPx * 0.3}
                    fill="#0284c7"
                    fillOpacity="0.3"
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  {/* Radius Indicator */}
                  <line x1={cx} y1={cy - hPx / 2} x2={cx + rPx} y2={cy - hPx / 2} stroke="#f59e0b" strokeWidth="2" />
                  <text x={cx + rPx / 2} y={cy - hPx / 2 - 8} fill="#f59e0b" fontSize="11" fontWeight="bold" textAnchor="middle">
                    r = {r.toFixed(2)} cm
                  </text>
                  {/* Height Indicator */}
                  <line x1={cx - rPx - 15} y1={cy - hPx / 2} x2={cx - rPx - 15} y2={cy + hPx / 2} stroke="#a855f7" strokeWidth="1.5" />
                  <text x={cx - rPx - 20} y={cy + 4} fill="#a855f7" fontSize="11" fontWeight="bold" textAnchor="end">
                    h = {h.toFixed(2)} cm
                  </text>
                </g>
              );
            })()}

            {/* Fermat Lifeguard Model */}
            {modelId === 'fermat-lifeguard' && (() => {
              const d = 50.0;
              const xPos = Math.max(0, Math.min(d, xVal));
              const scaleX = 260 / d;
              const pxX = 30 + xPos * scaleX;

              return (
                <g>
                  {/* Sand Beach (top) */}
                  <rect x="20" y="30" width="280" height="100" fill="#d97706" fillOpacity="0.2" />
                  {/* Water Ocean (bottom) */}
                  <rect x="20" y="130" width="280" height="120" fill="#0284c7" fillOpacity="0.25" />

                  {/* Shoreline */}
                  <line x1="20" y1="130" x2="300" y2="130" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4,4" />
                  <text x="30" y="124" fill="#38bdf8" fontSize="10" fontWeight="bold">
                    {isTr ? 'Kıyı Çizgisi (y = 0)' : 'Shoreline (y = 0)'}
                  </text>

                  {/* Lifeguard Start A(0, 20) */}
                  <circle cx="30" cy="50" r="5" fill="#ef4444" />
                  <text x="30" y="42" fill="#ef4444" fontSize="11" fontWeight="bold">A (Karada v₁ = 5 m/s)</text>

                  {/* Drowning Swimmer B(50, -30) */}
                  <circle cx="290" cy="220" r="5" fill="#ef4444" />
                  <text x="290" y="240" fill="#ef4444" fontSize="11" fontWeight="bold" textAnchor="end">B (Suda v₂ = 2 m/s)</text>

                  {/* Path Land */}
                  <line x1="30" y1="50" x2={pxX} y2="130" stroke="#f59e0b" strokeWidth="3" />
                  {/* Path Water */}
                  <line x1={pxX} y1="130" x2="290" y2="220" stroke="#06b6d4" strokeWidth="3" />

                  {/* Entry Point */}
                  <circle cx={pxX} cy="130" r="5" fill="#10b981" />
                  <text x={pxX} y="145" fill="#10b981" fontSize="11" fontWeight="bold" textAnchor="middle">
                    x = {xPos.toFixed(1)}m
                  </text>
                </g>
              );
            })()}

            {/* River Fence Model */}
            {modelId === 'river-fence' && (() => {
              const xSide = Math.max(1, Math.min(49, xVal));
              const yBase = 100 - 2 * xSide;
              const scaleY = 120 / 50.0;
              const scaleX = 180 / 100.0;

              const pxW = yBase * scaleX;
              const pxH = xSide * scaleY;
              const startX = 160 - pxW / 2;
              const startY = 200 - pxH;

              return (
                <g>
                  {/* River (bottom) */}
                  <rect x="20" y="200" width="280" height="60" fill="#0284c7" fillOpacity="0.4" />
                  <text x="160" y="235" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle">
                    {isTr ? 'DOĞAL NEHİR SINIRI (ÇİT GEREKMEZ)' : 'RIVER BOUNDARY (NO FENCE)'}
                  </text>

                  {/* Enclosed Field */}
                  <rect x={startX} y={startY} width={pxW} height={pxH} fill="#10b981" fillOpacity="0.2" />

                  {/* 3 Fenced Sides */}
                  {/* Left */}
                  <line x1={startX} y1="200" x2={startX} y2={startY} stroke="#f59e0b" strokeWidth="3" />
                  {/* Top */}
                  <line x1={startX} y1={startY} x2={startX + pxW} y2={startY} stroke="#f59e0b" strokeWidth="3" />
                  {/* Right */}
                  <line x1={startX + pxW} y1={startY} x2={startX + pxW} y2="200" stroke="#f59e0b" strokeWidth="3" />

                  {/* Dimension labels */}
                  <text x={startX - 8} y={startY + pxH / 2} fill="#f59e0b" fontSize="11" fontWeight="bold" textAnchor="end">
                    x = {xSide.toFixed(1)}m
                  </text>
                  <text x={160} y={startY - 6} fill="#f59e0b" fontSize="11" fontWeight="bold" textAnchor="middle">
                    y = {yBase.toFixed(1)}m
                  </text>
                  <text x={160} y={startY + pxH / 2} fill="#10b981" fontSize="13" fontWeight="bold" textAnchor="middle">
                    Alan: {(xSide * yBase).toFixed(1)} m²
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Right: Live Function Curve SVG */}
        <div className="rounded-xl border border-slate-700/60 bg-slate-950/60 p-4 flex flex-col items-center justify-center">
          <div className="w-full flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {isTr ? 'Hedef Fonksiyon Eğrisi' : 'Objective Function Curve'}
            </span>
            <span className="font-mono text-xs text-emerald-400">
              f({meta.variableSymbol}) = {currentEval?.currentEval.fVal.toFixed(2)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label={isTr ? 'Optimizasyon hedef fonksiyon grafiği' : 'Optimization objective function plot'}
          >
            {/* Grid Lines */}
            <line
              x1={MARGIN.left}
              y1={MARGIN.top}
              x2={MARGIN.left}
              y2={PLOT_HEIGHT - MARGIN.bottom}
              stroke="#475569"
              strokeWidth="1.5"
            />
            <line
              x1={MARGIN.left}
              y1={PLOT_HEIGHT - MARGIN.bottom}
              x2={PLOT_WIDTH - MARGIN.right}
              y2={PLOT_HEIGHT - MARGIN.bottom}
              stroke="#475569"
              strokeWidth="1.5"
            />

            {/* Axes Labels */}
            <text
              x={PLOT_WIDTH - MARGIN.right}
              y={PLOT_HEIGHT - MARGIN.bottom + 25}
              fill="#94a3b8"
              fontSize="12"
              textAnchor="end"
              fontWeight="bold"
            >
              {meta.variableName} ({meta.unit})
            </text>
            <text
              x={MARGIN.left - 10}
              y={MARGIN.top - 5}
              fill="#94a3b8"
              fontSize="12"
              textAnchor="start"
              fontWeight="bold"
            >
              {isTr ? meta.targetQuantityTr : meta.targetQuantityEn}
            </text>

            {/* Objective Curve */}
            <path d={curvePathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

            {/* Tangent Line */}
            {tangentSegment && (
              <line
                x1={tangentSegment.x1}
                y1={tangentSegment.y1}
                x2={tangentSegment.x2}
                y2={tangentSegment.y2}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="4,4"
              />
            )}

            {/* Optimal Point Marker (Gold) */}
            {currentEval && (
              <g>
                <circle
                  cx={xScale(currentEval.optimalState.optimalX)}
                  cy={yScale(currentEval.optimalState.optimalValue)}
                  r="6"
                  fill="#fbbf24"
                  stroke="#78350f"
                  strokeWidth="2"
                />
                <text
                  x={xScale(currentEval.optimalState.optimalX)}
                  y={yScale(currentEval.optimalState.optimalValue) - 10}
                  fill="#fbbf24"
                  fontSize="11"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  Optimum ({currentEval.optimalState.optimalX.toFixed(2)}, {currentEval.optimalState.optimalValue.toFixed(1)})
                </text>
              </g>
            )}

            {/* Current Probe Marker (Cyan) */}
            {currentEval && (
              <g>
                <circle
                  cx={xScale(currentEval.currentX)}
                  cy={yScale(currentEval.currentEval.fVal)}
                  r="7"
                  fill="#06b6d4"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="mt-5 rounded-xl border border-slate-700/60 bg-slate-800/40 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label htmlFor="opt-x-slider" className="text-xs font-bold uppercase tracking-wider text-slate-300">
            {meta.variableName} ({meta.variableSymbol}):
          </label>
          <span className="font-mono text-sm font-bold text-amber-300">
            {xVal.toFixed(2)} {meta.unit}
          </span>
        </div>
        <input
          id="opt-x-slider"
          type="range"
          min={currentEval?.domainMin ?? meta.defaultDomainMin}
          max={currentEval?.domainMax ?? meta.defaultDomainMax}
          step={(meta.defaultDomainMax - meta.defaultDomainMin) / 200}
          value={xVal}
          onChange={(e) => setXVal(parseFloat(e.target.value))}
          className="w-full accent-amber-400 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
          <span>Min: {meta.defaultDomainMin.toFixed(1)} {meta.unit}</span>
          <span>Hedef: {isTr ? meta.goal === 'maximize' ? 'Maksimum' : 'Minimum' : meta.goal}</span>
          <span>Max: {meta.defaultDomainMax.toFixed(1)} {meta.unit}</span>
        </div>
      </div>

      {/* Calculus 6-Step Summary Card */}
      {currentEval && (
        <div className="mt-5 rounded-xl border border-slate-700/60 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              {isTr ? 'Kalkülüs 6-Adım Optimizasyon Çözüm Özeti' : 'Kalkülüs 6-Step Optimization Solution Summary'}
            </h4>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                currentEval.currentEval.isLocalExtremum
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              {currentEval.currentEval.isLocalExtremum
                ? isTr ? '✓ Optimum Kritik Noktadasınız' : '✓ At Optimum Critical Point'
                : isTr ? "Teğet Eğimi f'(x) ≠ 0" : "Tangent Slope f'(x) ≠ 0"}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
            <div className="rounded-lg bg-slate-950/60 p-3 border border-slate-800">
              <span className="text-slate-400 block text-[11px]">{isTr ? 'Hedef Değeri:' : 'Objective Value:'}</span>
              <span className="text-base font-bold text-slate-100">
                {currentEval.currentEval.fVal.toFixed(2)}
              </span>
            </div>
            <div className="rounded-lg bg-slate-950/60 p-3 border border-slate-800">
              <span className="text-slate-400 block text-[11px]">{isTr ? "1. Türev (Eğim f'):" : "1st Derivative (f'):"}</span>
              <span className="text-base font-bold text-amber-400">
                {currentEval.currentEval.fPrime.toFixed(4)}
              </span>
            </div>
            <div className="rounded-lg bg-slate-950/60 p-3 border border-slate-800">
              <span className="text-slate-400 block text-[11px]">{isTr ? "2. Türev Testi (f''):" : "2nd Derivative (f''):"}</span>
              <span
                className={`text-base font-bold ${
                  currentEval.currentEval.fDoublePrime < 0 ? 'text-sky-300' : 'text-emerald-300'
                }`}
              >
                {currentEval.currentEval.fDoublePrime.toFixed(2)}{' '}
                <span className="text-xs font-normal">
                  ({currentEval.currentEval.fDoublePrime < 0
                    ? isTr ? 'Aşağı Konkav ⟹ Tepe' : 'Concave Down ⟹ Max'
                    : isTr ? 'Yukarı Konkav ⟹ Çukur' : 'Concave Up ⟹ Min'})
                </span>
              </span>
            </div>
          </div>

          <div className="mt-3 text-xs text-slate-300">
            <span className="font-bold text-slate-200">
              {isTr ? 'Teorik Optimum Bağıntısı: ' : 'Theoretical Optimal Invariant: '}
            </span>
            <span className="text-amber-300 font-mono">
              {isTr ? currentEval.optimalState.theoreticalRatioTextTr : currentEval.optimalState.theoreticalRatioTextEn}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
