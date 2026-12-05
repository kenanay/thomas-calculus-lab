'use client';

import React, { useState } from 'react';
import {
  calculateLogarithmState,
  LOGARITHM_MODELS,
  LogarithmModelId,
  RiemannRule,
} from '@calculus/math-core';

interface LogarithmStudioProps {
  readonly locale: 'tr' | 'en';
}

export function LogarithmStudio({ locale }: LogarithmStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<LogarithmModelId>('log-integral-ln2');
  const currentModel = LOGARITHM_MODELS[modelId];

  const [xVal, setXVal] = useState<number>(currentModel.defaultX);
  const [stripCountN, setStripCountN] = useState<number>(16);
  const [rule, setRule] = useState<RiemannRule>('midpoint');
  const [showStrips, setShowStrips] = useState<boolean>(true);

  const state = calculateLogarithmState(
    modelId,
    xVal,
    stripCountN,
    rule
  );

  const handleModelChange = (newModelId: LogarithmModelId) => {
    setModelId(newModelId);
    const m = LOGARITHM_MODELS[newModelId];
    setXVal(m.defaultX);
    setStripCountN(16);
    setRule('midpoint');
  };

  const handleReset = () => {
    setXVal(currentModel.defaultX);
    setStripCountN(16);
    setRule('midpoint');
    setShowStrips(true);
  };

  // SVG Chart dimensions
  const svgWidth = 360;
  const svgHeight = 240;
  const paddingX = 40;
  const paddingY = 30;

  // Panel A (Integrand 1/t) coordinate mapping
  const tMin = 0.1;
  const tMax = Math.max(currentModel.maxX, 5.0);
  const fMax = modelId === 'log-integral-fractional' ? 5.5 : 3.0;

  const mapTx = (t: number) =>
    paddingX + ((t - tMin) / (tMax - tMin)) * (svgWidth - 2 * paddingX);
  const mapFy = (y: number) =>
    svgHeight - paddingY - (Math.max(0, Math.min(fMax, y)) / fMax) * (svgHeight - 2 * paddingY);

  // Panel B (Logarithm ln(t)) coordinate mapping
  const lnYMin = -2.5;
  const lnYMax = 2.5;
  const mapLnY = (y: number) =>
    svgHeight - paddingY - ((y - lnYMin) / (lnYMax - lnYMin)) * (svgHeight - 2 * paddingY);

  // Generate smooth curve for integrand
  const integrandSamples = 120;
  let integrandPathD = '';
  for (let i = 0; i <= integrandSamples; i++) {
    const t = tMin + (i / integrandSamples) * (tMax - tMin);
    const y = currentModel.integrandFn(t);
    const px = mapTx(t).toFixed(1);
    const py = mapFy(y).toFixed(1);
    integrandPathD += i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
  }

  // Generate shaded area path from 1 to xVal
  const aBound = 1.0;
  const bBound = state.x;
  const startT = Math.min(aBound, bBound);
  const endT = Math.max(aBound, bBound);

  const areaSamples = 60;
  let areaPathD = `M ${mapTx(startT).toFixed(1)} ${mapFy(0).toFixed(1)}`;
  for (let i = 0; i <= areaSamples; i++) {
    const t = startT + (i / areaSamples) * (endT - startT);
    const y = currentModel.integrandFn(t);
    areaPathD += ` L ${mapTx(t).toFixed(1)} ${mapFy(y).toFixed(1)}`;
  }
  areaPathD += ` L ${mapTx(endT).toFixed(1)} ${mapFy(0).toFixed(1)} Z`;

  // Generate smooth curve for ln(t)
  let lnPathD = '';
  for (let i = 0; i <= integrandSamples; i++) {
    const t = tMin + (i / integrandSamples) * (tMax - tMin);
    const y = currentModel.exactIntegralFn(t);
    const px = mapTx(t).toFixed(1);
    const py = mapLnY(y).toFixed(1);
    lnPathD += i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
  }

  // Tangent line on ln(t) at probe xVal
  const slope = state.derivativeAtX;
  const tangentDx = 0.8;
  const tTan1 = Math.max(0.1, state.x - tangentDx);
  const tTan2 = Math.min(tMax, state.x + tangentDx);
  const yTan1 = state.exactValue + slope * (tTan1 - state.x);
  const yTan2 = state.exactValue + slope * (tTan2 - state.x);

  return (
    <div className="space-y-6">
      {/* Model Selection Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
        <label htmlFor="logarithm-model-select" className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
          {isTr ? 'KANONİK MODEL SEÇİMİ (THOMAS 7.1)' : 'CANONICAL MODEL SELECTOR (THOMAS 7.1)'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2" role="group" aria-label={isTr ? 'Model Seçenekleri' : 'Model Options'}>
          {(Object.keys(LOGARITHM_MODELS) as LogarithmModelId[]).map((id) => {
            const m = LOGARITHM_MODELS[id];
            const isSelected = modelId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleModelChange(id)}
                className={`p-3 rounded-lg text-left transition-all border ${
                  isSelected
                    ? 'bg-indigo-950/80 border-indigo-500 text-indigo-100 shadow-md ring-1 ring-indigo-500'
                    : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="text-xs font-bold font-mono text-indigo-400">
                  {isTr ? m.shortLabelTr : m.shortLabelEn}
                </div>
                <div className="text-xs mt-1 font-semibold truncate">
                  {isTr ? m.nameTr : m.nameEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-slate-200">
              {isTr ? '🎛️ İntegrasyon ve Dilim Kontrolleri' : '🎛️ Integration & Slice Controls'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isTr ? currentModel.descriptionTr : currentModel.descriptionEn}
            </p>
          </div>

          {/* Upper bound slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="x-limit-slider" className="font-semibold text-slate-300">
                {isTr ? 'Üst İntegral Sınırı (x):' : 'Upper Integration Bound (x):'}
              </label>
              <span className="font-mono font-bold text-indigo-400">{xVal.toFixed(2)}</span>
            </div>
            <input
              id="x-limit-slider"
              type="range"
              min={currentModel.minX}
              max={currentModel.maxX}
              step={currentModel.stepX}
              value={xVal}
              onChange={(e) => setXVal(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>{currentModel.minX.toFixed(2)}</span>
              <span>1.0 (Başlangıç)</span>
              <span>{currentModel.maxX.toFixed(2)}</span>
            </div>
          </div>

          {/* Riemann Strips slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="strips-count-slider" className="font-semibold text-slate-300">
                {isTr ? 'Riemann Dilim Sayısı (N):' : 'Riemann Strip Count (N):'}
              </label>
              <span className="font-mono font-bold text-cyan-400">{stripCountN}</span>
            </div>
            <input
              id="strips-count-slider"
              type="range"
              min={2}
              max={32}
              step={2}
              value={stripCountN}
              onChange={(e) => setStripCountN(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Rule Selector */}
          <div className="space-y-1.5">
            <label htmlFor="riemann-rule-select" className="text-xs font-semibold text-slate-300 block">
              {isTr ? 'Örnekleme Kuralı:' : 'Sampling Rule:'}
            </label>
            <select
              id="riemann-rule-select"
              value={rule}
              onChange={(e) => setRule(e.target.value as RiemannRule)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-slate-200"
            >
              <option value="midpoint">{isTr ? 'Orta Nokta (Midpoint)' : 'Midpoint Rule'}</option>
              <option value="left">{isTr ? 'Sol Uç Nokta (Left Endpoint)' : 'Left Endpoint'}</option>
              <option value="right">{isTr ? 'Sağ Uç Nokta (Right Endpoint)' : 'Right Endpoint'}</option>
              <option value="trapezoid">{isTr ? 'Yamuk Kuralı (Trapezoid)' : 'Trapezoidal Rule'}</option>
            </select>
          </div>

          {/* Show Strips Checkbox */}
          <div className="flex items-center gap-2 pt-1">
            <input
              id="toggle-strips-checkbox"
              type="checkbox"
              checked={showStrips}
              onChange={(e) => setShowStrips(e.target.checked)}
              className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="toggle-strips-checkbox" className="text-xs text-slate-300 cursor-pointer">
              {isTr ? 'Riemann Dikdörtgen Dilimlerini Göster' : 'Show Riemann Rectangle Strips'}
            </label>
          </div>

          {/* Reset button */}
          <button
            type="button"
            onClick={handleReset}
            className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition-colors border border-slate-700"
          >
            {isTr ? '↺ Parametreleri Sıfırla' : '↺ Reset Parameters'}
          </button>
        </div>

        {/* Visual Charts Column (Side-by-Side Dual SVG) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Panel A: Integrand 1/t & Area */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-indigo-400">
                  {isTr ? 'PANEL A: İNTEGRAND EĞRİSİ & ALAN' : 'PANEL A: INTEGRAND & ACCUMULATION'}
                </span>
                <span className="text-[10px] font-mono text-slate-400">{currentModel.integrandLatex}</span>
              </div>
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
                role="img"
                aria-label={isTr ? '1/t eğrisi ve birikimli alan grafiği' : '1/t curve and accumulation area plot'}
              >
                {/* Axes */}
                <line
                  x1={paddingX}
                  y1={mapFy(0)}
                  x2={svgWidth - paddingX}
                  y2={mapFy(0)}
                  stroke="#475569"
                  strokeWidth="1.5"
                />
                <line
                  x1={mapTx(1.0)}
                  y1={paddingY}
                  x2={mapTx(1.0)}
                  y2={svgHeight - paddingY}
                  stroke="#64748b"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Shaded Area under f(t) */}
                <path
                  d={areaPathD}
                  fill={state.isReversed ? 'rgba(244, 63, 94, 0.25)' : 'rgba(99, 102, 241, 0.3)'}
                  stroke={state.isReversed ? '#f43f5e' : '#6366f1'}
                  strokeWidth="1"
                />

                {/* Riemann Strips */}
                {showStrips &&
                  state.strips.map((s) => {
                    const xLeft = mapTx(s.tStart);
                    const xRight = mapTx(s.tEnd);
                    const width = Math.max(1, xRight - xLeft);
                    const yTop = mapFy(s.height);
                    const yBase = mapFy(0);
                    const height = Math.max(1, yBase - yTop);

                    return (
                      <rect
                        key={s.index}
                        x={xLeft}
                        y={yTop}
                        width={width}
                        height={height}
                        fill={s.isNegative ? 'rgba(251, 146, 60, 0.35)' : 'rgba(34, 211, 238, 0.25)'}
                        stroke={s.isNegative ? '#fb923c' : '#22d3ee'}
                        strokeWidth="0.8"
                      />
                    );
                  })}

                {/* Integrand Curve f(t) */}
                <path d={integrandPathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

                {/* Vertical Limit Line at xVal */}
                <line
                  x1={mapTx(state.x)}
                  y1={mapFy(0)}
                  x2={mapTx(state.x)}
                  y2={mapFy(state.integrandAtX)}
                  stroke="#f59e0b"
                  strokeWidth="2"
                />

                {/* Marker at (x, f(x)) */}
                <circle
                  cx={mapTx(state.x)}
                  cy={mapFy(state.integrandAtX)}
                  r="4.5"
                  fill="#f59e0b"
                  stroke="#fff"
                  strokeWidth="1.5"
                />

                {/* Axis Labels */}
                <text x={mapTx(1.0)} y={mapFy(0) + 14} fill="#94a3b8" fontSize="10" textAnchor="middle">
                  t = 1.0
                </text>
                <text x={mapTx(state.x)} y={mapFy(0) + 24} fill="#f59e0b" fontSize="10" textAnchor="middle" fontWeight="bold">
                  x = {state.x.toFixed(2)}
                </text>
                <text x={svgWidth - paddingX} y={mapFy(0) - 6} fill="#94a3b8" fontSize="10" textAnchor="end">
                  t
                </text>
              </svg>
              <div className="flex justify-between text-[11px] text-slate-400 mt-2 px-1">
                <span>{state.isReversed ? (isTr ? '⚠️ Negatif Alan (x < 1)' : '⚠️ Negative Area (x < 1)') : (isTr ? '✓ Pozitif Biriken Alan' : '✓ Positive Area')}</span>
                <span className="font-mono text-amber-400">f({state.x.toFixed(2)}) = {state.integrandAtX.toFixed(4)}</span>
              </div>
            </div>

            {/* Panel B: The Logarithm Curve y = ln(t) */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-emerald-400">
                  {isTr ? 'PANEL B: DOĞAL LOGARİTMA EĞRİSİ' : 'PANEL B: LOGARITHM FUNCTION CURVE'}
                </span>
                <span className="text-[10px] font-mono text-slate-400">y = ln(t)</span>
              </div>
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
                role="img"
                aria-label={isTr ? 'y = ln(t) fonksiyon grafiği ve teğet eğimi' : 'y = ln(t) function graph and tangent'}
              >
                {/* Horizontal y = 0 axis */}
                <line
                  x1={paddingX}
                  y1={mapLnY(0)}
                  x2={svgWidth - paddingX}
                  y2={mapLnY(0)}
                  stroke="#475569"
                  strokeWidth="1.5"
                />

                {/* Vertical t = 1 line where ln(1) = 0 */}
                <line
                  x1={mapTx(1.0)}
                  y1={paddingY}
                  x2={mapTx(1.0)}
                  y2={svgHeight - paddingY}
                  stroke="#64748b"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Function Curve ln(t) */}
                <path d={lnPathD} fill="none" stroke="#10b981" strokeWidth="2.5" />

                {/* Tangent line at probe xVal */}
                <line
                  x1={mapTx(tTan1)}
                  y1={mapLnY(yTan1)}
                  x2={mapTx(tTan2)}
                  y2={mapLnY(yTan2)}
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                />

                {/* Live dot at (x, ln(x)) */}
                <circle
                  cx={mapTx(state.x)}
                  cy={mapLnY(state.exactValue)}
                  r="5"
                  fill="#10b981"
                  stroke="#fff"
                  strokeWidth="1.5"
                />

                {/* Point (1, 0) */}
                <circle
                  cx={mapTx(1.0)}
                  cy={mapLnY(0)}
                  r="3.5"
                  fill="#94a3b8"
                />

                {/* Axis Labels */}
                <text x={mapTx(1.0)} y={mapLnY(0) + 14} fill="#94a3b8" fontSize="10" textAnchor="middle">
                  (1, 0)
                </text>
                <text x={mapTx(state.x)} y={mapLnY(state.exactValue) - 8} fill="#34d399" fontSize="10" textAnchor="middle" fontWeight="bold">
                  ln({state.x.toFixed(2)}) = {state.exactValue.toFixed(3)}
                </text>
              </svg>
              <div className="flex justify-between text-[11px] text-slate-400 mt-2 px-1">
                <span>{isTr ? 'FTC Türevi (Teğet Eğimi):' : 'FTC Derivative (Tangent):'}</span>
                <span className="font-mono text-emerald-400">d/dx = 1/{state.x.toFixed(2)} = {state.derivativeAtX.toFixed(4)}</span>
              </div>
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
              <span className="text-[10px] text-slate-400 block font-semibold">
                {isTr ? 'İNTEGRAL ALAN DEĞERİ' : 'INTEGRAL AREA VALUE'}
              </span>
              <span className="text-base font-mono font-bold text-indigo-400">
                {state.exactValue.toFixed(6)}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                ln({state.x.toFixed(2)})
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
              <span className="text-[10px] text-slate-400 block font-semibold">
                {isTr ? 'FTC TÜREVİ f(x)' : 'FTC DERIVATIVE f(x)'}
              </span>
              <span className="text-base font-mono font-bold text-emerald-400">
                {state.derivativeAtX.toFixed(6)}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                d/dx [∫₁ˣ (1/t) dt]
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
              <span className="text-[10px] text-slate-400 block font-semibold">
                {isTr ? 'SAYISAL SIMPSON (N=64)' : 'NUMERICAL SIMPSON (N=64)'}
              </span>
              <span className="text-base font-mono font-bold text-cyan-400">
                {state.simpsonValue.toFixed(6)}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5 font-mono">
                Hata: {state.simpsonError.toExponential(2)}
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
              <span className="text-[10px] text-slate-400 block font-semibold">
                {isTr ? 'EULER SABİTİ e' : 'EULER CONSTANT e'}
              </span>
              <span className="text-base font-mono font-bold text-amber-400">
                2.718282
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                ln(e) = 1.000000
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Convergence Table & Algebraic Properties */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Riemann Convergence Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              {isTr ? '📊 Riemann ve Simpson Yakınsama Tablosu' : '📊 Riemann & Simpson Convergence Table'}
            </h3>
            <span className="text-[10px] font-mono text-indigo-400">x = {state.x.toFixed(2)}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-300">
              <thead className="text-[10px] uppercase bg-slate-800/80 text-slate-400 font-mono">
                <tr>
                  <th className="py-2 px-2">N</th>
                  <th className="py-2 px-2">{isTr ? 'Sol Toplam' : 'Left Sum'}</th>
                  <th className="py-2 px-2">{isTr ? 'Sağ Toplam' : 'Right Sum'}</th>
                  <th className="py-2 px-2">{isTr ? 'Yamuk' : 'Trapezoid'}</th>
                  <th className="py-2 px-2">Simpson</th>
                  <th className="py-2 px-2">{isTr ? 'Hata' : 'Error'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px]">
                {state.convergenceRows.map((row) => (
                  <tr key={row.n} className="hover:bg-slate-800/40">
                    <td className="py-1.5 px-2 font-bold text-indigo-400">{row.n}</td>
                    <td className="py-1.5 px-2">{row.leftSum.toFixed(5)}</td>
                    <td className="py-1.5 px-2">{row.rightSum.toFixed(5)}</td>
                    <td className="py-1.5 px-2 text-cyan-400">{row.trapezoidSum.toFixed(5)}</td>
                    <td className="py-1.5 px-2 font-bold text-emerald-400">{row.simpsonSum.toFixed(5)}</td>
                    <td className="py-1.5 px-2 text-slate-500">{row.simpsonError.toExponential(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Algebraic Rules Verification */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg space-y-3">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              {isTr ? '📐 Kalkülüsle İspatlanan Cebirsel Kurallar' : '📐 Algebraic Rules Proved by Calculus'}
            </h3>
            <span className="text-[10px] text-emerald-400 font-mono">✓ Doğrulandı</span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50 flex justify-between items-center">
              <div>
                <span className="font-semibold text-slate-200 block">
                  ln(a · b) = ln(a) + ln(b)
                </span>
                <span className="text-[10px] text-slate-400">
                  ln(2 · 3) = {state.properties.productLhs.toFixed(6)} | ln(2)+ln(3) = {state.properties.productRhs.toFixed(6)}
                </span>
              </div>
              <span className="font-mono text-xs text-emerald-400">
                {state.properties.productDiff < 1e-14 ? 'Δ < 1e-14' : `Δ = ${state.properties.productDiff.toExponential(1)}`}
              </span>
            </div>

            <div className="bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50 flex justify-between items-center">
              <div>
                <span className="font-semibold text-slate-200 block">
                  ln(a / b) = ln(a) - ln(b)
                </span>
                <span className="text-[10px] text-slate-400">
                  ln(2 / 3) = {state.properties.quotientLhs.toFixed(6)} | ln(2)-ln(3) = {state.properties.quotientRhs.toFixed(6)}
                </span>
              </div>
              <span className="font-mono text-xs text-emerald-400">
                {state.properties.quotientDiff < 1e-14 ? 'Δ < 1e-14' : `Δ = ${state.properties.quotientDiff.toExponential(1)}`}
              </span>
            </div>

            <div className="bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50 flex justify-between items-center">
              <div>
                <span className="font-semibold text-slate-200 block">
                  ln(1 / a) = -ln(a)
                </span>
                <span className="text-[10px] text-slate-400">
                  ln(1 / 2) = {state.properties.reciprocalLhs.toFixed(6)} | -ln(2) = {state.properties.reciprocalRhs.toFixed(6)}
                </span>
              </div>
              <span className="font-mono text-xs text-emerald-400">
                {state.properties.reciprocalDiff < 1e-14 ? 'Δ < 1e-14' : `Δ = ${state.properties.reciprocalDiff.toExponential(1)}`}
              </span>
            </div>

            <div className="bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50 flex justify-between items-center">
              <div>
                <span className="font-semibold text-slate-200 block">
                  ln(aʳ) = r · ln(a)
                </span>
                <span className="text-[10px] text-slate-400">
                  ln(2^2.5) = {state.properties.powerLhs.toFixed(6)} | 2.5·ln(2) = {state.properties.powerRhs.toFixed(6)}
                </span>
              </div>
              <span className="font-mono text-xs text-emerald-400">
                {state.properties.powerDiff < 1e-14 ? 'Δ < 1e-14' : `Δ = ${state.properties.powerDiff.toExponential(1)}`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
