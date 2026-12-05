'use client';

import React, { useState } from 'react';
import {
  calculateGrowthState,
  GROWTH_MODELS,
  GrowthModelId,
  evaluateGrowthFunctions
} from '@calculus/math-core';

interface GrowthStudioProps {
  readonly locale: 'tr' | 'en';
}

export function GrowthStudio({ locale }: GrowthStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<GrowthModelId>('exponential-vs-poly');
  const [probeX, setProbeX] = useState<number>(10);
  const [modelParam, setModelParam] = useState<number>(3); // e.g. k=3 for x^3
  const [useLogScale, setUseLogScale] = useState<boolean>(true);

  const currentModel = GROWTH_MODELS[modelId];
  const state = calculateGrowthState(modelId, probeX, modelParam, 50);

  const handleModelChange = (id: GrowthModelId) => {
    setModelId(id);
    const m = GROWTH_MODELS[id];
    setModelParam(m.defaultParam);
    setProbeX(m.defaultX);
  };

  const handleReset = () => {
    setModelParam(currentModel.defaultParam);
    setProbeX(currentModel.defaultX);
    setUseLogScale(true);
  };

  // SVG Chart Dimensions
  const svgWidth = 360;
  const svgHeight = 240;
  const paddingX = 40;
  const paddingY = 30;

  // Coordinate mapping for Curves (Panel A)
  const minX = currentModel.xMin;
  const maxX = currentModel.xMax;

  // Find max values in points for scaling
  let maxF = 1;
  let maxG = 1;
  state.points.forEach((p) => {
    if (Number.isFinite(p.fVal)) maxF = Math.max(maxF, p.fVal);
    if (Number.isFinite(p.gVal)) maxG = Math.max(maxG, p.gVal);
  });
  const maxVal = Math.max(maxF, maxG);

  const mapXtoPx = (x: number) =>
    paddingX + ((x - minX) / (maxX - minX)) * (svgWidth - 2 * paddingX);

  const mapYtoPx = (y: number) => {
    if (useLogScale) {
      // Log10 scaling
      const safeY = Math.max(1e-2, y);
      const logY = Math.log10(safeY);
      const maxLog = Math.log10(Math.max(10, maxVal));
      const minLog = -2;
      const norm = (logY - minLog) / (maxLog - minLog);
      return svgHeight - paddingY - Math.min(1, Math.max(0, norm)) * (svgHeight - 2 * paddingY);
    } else {
      // Linear scaling capped
      const norm = y / maxVal;
      return svgHeight - paddingY - Math.min(1, Math.max(0, norm)) * (svgHeight - 2 * paddingY);
    }
  };

  let fPathD = '';
  let gPathD = '';

  state.points.forEach((pt, idx) => {
    const px = mapXtoPx(pt.x).toFixed(1);
    const pyF = mapYtoPx(pt.fVal).toFixed(1);
    const pyG = mapYtoPx(pt.gVal).toFixed(1);

    fPathD += idx === 0 ? `M ${px} ${pyF}` : ` L ${px} ${pyF}`;
    gPathD += idx === 0 ? `M ${px} ${pyG}` : ` L ${px} ${pyG}`;
  });

  // Coordinate mapping for Ratio Curve (Panel B)
  let maxRatio = 1;
  state.points.forEach((p) => {
    if (Number.isFinite(p.ratio)) maxRatio = Math.max(maxRatio, p.ratio);
  });

  const mapRatioToPx = (r: number) => {
    if (useLogScale) {
      const safeR = Math.max(1e-3, r);
      const logR = Math.log10(safeR);
      const maxLogR = Math.log10(Math.max(10, maxRatio));
      const minLogR = -3;
      const norm = (logR - minLogR) / (maxLogR - minLogR);
      return svgHeight - paddingY - Math.min(1, Math.max(0, norm)) * (svgHeight - 2 * paddingY);
    } else {
      const norm = r / maxRatio;
      return svgHeight - paddingY - Math.min(1, Math.max(0, norm)) * (svgHeight - 2 * paddingY);
    }
  };

  let ratioPathD = '';
  state.points.forEach((pt, idx) => {
    const px = mapXtoPx(pt.x).toFixed(1);
    const pyR = mapRatioToPx(pt.ratio).toFixed(1);
    ratioPathD += idx === 0 ? `M ${px} ${pyR}` : ` L ${px} ${pyR}`;
  });

  return (
    <div className="space-y-6">
      {/* Canonical Model Selector Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
          {isTr ? 'KANONİK MODEL SEÇİMİ (THOMAS 7.4)' : 'CANONICAL MODEL SELECTOR (THOMAS 7.4)'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2" role="group" aria-label={isTr ? 'Model Seçenekleri' : 'Model Options'}>
          {(Object.keys(GROWTH_MODELS) as GrowthModelId[]).map((id) => {
            const m = GROWTH_MODELS[id];
            const isSelected = modelId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleModelChange(id)}
                className={`text-left p-3 rounded-lg border text-xs transition-all ${
                  isSelected
                    ? 'bg-indigo-950/80 border-indigo-500 text-indigo-200 shadow-md ring-1 ring-indigo-500'
                    : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="font-bold flex items-center justify-between">
                  <span>{isTr ? m.shortLabelTr : m.shortLabelEn}</span>
                  {isSelected && <span className="text-[10px] bg-indigo-500 text-white px-1.5 py-0.5 rounded">Aktif</span>}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">{isTr ? m.nameTr : m.nameEn}</div>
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
              {isTr ? '🎛️ Büyüme Oranı ve Limit Kontrolleri' : '🎛️ Growth Rate & Limit Controls'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isTr ? currentModel.descriptionTr : currentModel.descriptionEn}
            </p>
          </div>

          {/* Evaluation Probe slider x */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="probe-x-slider" className="font-semibold text-slate-300">
                {isTr ? 'İnceleme Noktası (x veya N):' : 'Evaluation Point (x or N):'}
              </label>
              <span className="font-mono font-bold text-indigo-400">{probeX.toFixed(0)}</span>
            </div>
            <input
              id="probe-x-slider"
              type="range"
              min={currentModel.xMin}
              max={currentModel.xMax}
              step={modelId === 'ai-attention-scaling' ? 128 : 1}
              value={probeX}
              onChange={(e) => setProbeX(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          {/* Model Specific Parameter slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="model-param-slider" className="font-semibold text-slate-300">
                {modelId === 'exponential-vs-poly'
                  ? (isTr ? 'Polinom Derecesi (k):' : 'Polynomial Degree (k):')
                  : modelId === 'log-vs-root'
                  ? (isTr ? 'Kök Kuvveti (a):' : 'Power Exponent (a):')
                  : modelId === 'same-rate-linear'
                  ? (isTr ? 'Sabit Terim (C):' : 'Constant Term (C):')
                  : (isTr ? 'Head Boyutu (d):' : 'Head Dimension (d):')}
              </label>
              <span className="font-mono font-bold text-cyan-400">
                {modelId === 'log-vs-root' ? modelParam.toFixed(2) : modelParam.toFixed(0)}
              </span>
            </div>
            <input
              id="model-param-slider"
              type="range"
              min={modelId === 'log-vs-root' ? 0.1 : 1}
              max={modelId === 'ai-attention-scaling' ? 128 : modelId === 'log-vs-root' ? 1.0 : 6}
              step={modelId === 'log-vs-root' ? 0.05 : 1}
              value={modelParam}
              onChange={(e) => setModelParam(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Golden Preset Buttons */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-slate-400 block">
              {isTr ? 'Hızlı Test ve Altın Değerler:' : 'Quick Presets & Golden Cases:'}
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => setProbeX(currentModel.defaultX)}
                className="py-1 px-2 bg-indigo-900/60 hover:bg-indigo-800 text-indigo-200 rounded text-xs font-mono border border-indigo-700 font-bold"
              >
                x = {currentModel.defaultX} ⭐
              </button>
              <button
                type="button"
                onClick={() => setProbeX(Math.round(currentModel.xMin + (currentModel.xMax - currentModel.xMin) * 0.25))}
                className="py-1 px-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-mono border border-slate-700"
              >
                x = {Math.round(currentModel.xMin + (currentModel.xMax - currentModel.xMin) * 0.25)}
              </button>
              <button
                type="button"
                onClick={() => setProbeX(Math.round(currentModel.xMin + (currentModel.xMax - currentModel.xMin) * 0.75))}
                className="py-1 px-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-mono border border-slate-700"
              >
                x = {Math.round(currentModel.xMin + (currentModel.xMax - currentModel.xMin) * 0.75)}
              </button>
            </div>
          </div>

          {/* Log Scale Toggle */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
            <input
              id="toggle-log-scale"
              type="checkbox"
              checked={useLogScale}
              onChange={(e) => setUseLogScale(e.target.checked)}
              className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="toggle-log-scale" className="text-xs text-slate-300 cursor-pointer">
              {isTr ? 'Y-Ekseninde Logaritmik Ölçek Kullan (log₁₀)' : 'Use Logarithmic Y-Axis Scale (log₁₀)'}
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
            {/* Panel A: Function Curves */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-indigo-400">
                  {isTr ? 'PANEL A: FONKSİYON GRAFİKLERİ' : 'PANEL A: FUNCTION CURVES'}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {currentModel.fFormulaLatex} vs {currentModel.gFormulaLatex}
                </span>
              </div>

              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
                role="img"
                aria-label={isTr ? 'Fonksiyon Büyüme Karşılaştırması Grafiği' : 'Function Growth Comparison Plot'}
              >
                {/* Axes */}
                <line x1={paddingX} y1={svgHeight - paddingY} x2={svgWidth - paddingX} y2={svgHeight - paddingY} stroke="#475569" strokeWidth={1} />
                <line x1={paddingX} y1={paddingY} x2={paddingX} y2={svgHeight - paddingY} stroke="#475569" strokeWidth={1} />

                {/* g(x) curve */}
                <path d={gPathD} fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="3,3" />

                {/* f(x) curve */}
                <path d={fPathD} fill="none" stroke="#6366f1" strokeWidth={2.5} />

                {/* Probe points */}
                <circle cx={mapXtoPx(probeX)} cy={mapYtoPx(state.fVal)} r={4.5} fill="#6366f1" stroke="#ffffff" strokeWidth={1.5} />
                <circle cx={mapXtoPx(probeX)} cy={mapYtoPx(state.gVal)} r={4.5} fill="#10b981" stroke="#ffffff" strokeWidth={1.5} />

                <text x={paddingX + 6} y={paddingY + 12} fill="#6366f1" fontSize={8} fontWeight="bold">
                  — f(x) ({currentModel.fFormulaLatex})
                </text>
                <text x={paddingX + 6} y={paddingY + 24} fill="#10b981" fontSize={8}>
                  -- g(x) ({currentModel.gFormulaLatex})
                </text>
              </svg>

              <div className="mt-2 text-center text-[11px] font-mono text-slate-400">
                f({probeX.toFixed(0)}) = {state.fVal > 1e6 ? state.fVal.toExponential(2) : state.fVal.toFixed(2)} | g({probeX.toFixed(0)}) = {state.gVal.toFixed(2)}
              </div>
            </div>

            {/* Panel B: Ratio f(x)/g(x) Curve */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-emerald-400">
                  {isTr ? 'PANEL B: BAĞIL ORAN f(x) / g(x)' : 'PANEL B: RELATIVE RATIO f(x) / g(x)'}
                </span>
                <span className="text-[10px] font-mono text-emerald-300">
                  {state.bigOSymbol}
                </span>
              </div>

              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
                role="img"
                aria-label={isTr ? 'Bağıl Oran Eğrisi' : 'Relative Ratio Plot'}
              >
                {/* Axes */}
                <line x1={paddingX} y1={svgHeight - paddingY} x2={svgWidth - paddingX} y2={svgHeight - paddingY} stroke="#475569" strokeWidth={1} />
                <line x1={paddingX} y1={paddingY} x2={paddingX} y2={svgHeight - paddingY} stroke="#475569" strokeWidth={1} />

                {/* Ratio curve */}
                <path d={ratioPathD} fill="none" stroke="#10b981" strokeWidth={2.5} />

                {/* Current probe point on ratio curve */}
                <circle
                  cx={mapXtoPx(probeX)}
                  cy={mapRatioToPx(state.ratio)}
                  r={4.5}
                  fill="#10b981"
                  stroke="#ffffff"
                  strokeWidth={1.5}
                />

                <text x={paddingX + 6} y={paddingY + 12} fill="#10b981" fontSize={8} fontWeight="bold">
                  — Oran f(x) / g(x)
                </text>
              </svg>

              <div className="mt-2 text-center text-xs">
                <span className="font-mono text-emerald-300 font-bold">
                  Oran: {state.ratio > 1e6 ? state.ratio.toExponential(3) : state.ratio.toFixed(4)}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {isTr ? 'Ters Oran g/f: ' : 'Inverse Ratio g/f: '}
                  {state.inverseRatio < 1e-4 ? '< 0.0001 (0\'a gider)' : state.inverseRatio.toFixed(4)}
                </span>
              </div>
            </div>
          </div>

          {/* 4 Dynamic Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                f(x) DEĞERİ
              </span>
              <div className="text-lg font-mono font-bold text-indigo-400 mt-1">
                {state.fVal > 1e6 ? state.fVal.toExponential(2) : state.fVal.toFixed(2)}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                {currentModel.fFormulaLatex}
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                g(x) DEĞERİ
              </span>
              <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
                {state.gVal > 1e6 ? state.gVal.toExponential(2) : state.gVal.toFixed(2)}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                {currentModel.gFormulaLatex}
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                BAĞIL ORAN (f / g)
              </span>
              <div className="text-lg font-mono font-bold text-amber-400 mt-1">
                {state.ratio > 1e5 ? state.ratio.toExponential(2) : state.ratio.toFixed(2)}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                {state.classification === 'f-faster' ? 'lim → ∞' : state.classification === 'g-faster' ? 'lim → 0' : 'lim → L'}
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                BÜYÜK-O SINIFI
              </span>
              <div className="text-sm font-mono font-bold text-cyan-400 mt-1 truncate">
                {state.bigOSymbol}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                {state.classification === 'f-faster' ? 'f daha hızlı' : state.classification === 'g-faster' ? 'g daha hızlı' : 'aynı hızda'}
              </span>
            </div>
          </div>

          {/* Points Sampling Table with Full Keyboard Accessibility */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                {isTr ? '📊 Bağıl Büyüme Oranları Örnekleme Tablosu' : '📊 Relative Growth Rates Sample Table'}
              </h3>
              <span className="text-[10px] font-mono text-indigo-400">
                {isTr ? currentModel.nameTr : currentModel.nameEn}
              </span>
            </div>
            <div
              tabIndex={0}
              role="region"
              aria-label={isTr ? 'Büyüme Oranları Tablosu' : 'Growth Rates Table'}
              className="overflow-x-auto max-h-52"
            >
              <table className="w-full text-xs text-left text-slate-300">
                <thead className="text-[10px] uppercase bg-slate-800/80 text-slate-400 font-mono sticky top-0">
                  <tr>
                    <th className="py-2 px-2.5">x (veya N)</th>
                    <th className="py-2 px-2.5">f(x)</th>
                    <th className="py-2 px-2.5">g(x)</th>
                    <th className="py-2 px-2.5">Oran f(x) / g(x)</th>
                    <th className="py-2 px-2.5">Ters Oran g / f</th>
                    <th className="py-2 px-2.5">Durum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 font-mono">
                  {[2, 5, 10, 20, 50, 100, 200].map((sampleX, idx) => {
                    const { fVal, gVal } = evaluateGrowthFunctions(modelId, sampleX, modelParam);
                    const r = gVal !== 0 ? fVal / gVal : 0;
                    const invR = fVal !== 0 ? gVal / fVal : 0;
                    const isCurrent = Math.abs(sampleX - probeX) < 1;

                    return (
                      <tr key={idx} className={isCurrent ? 'bg-indigo-950/60 text-indigo-200 font-bold' : 'hover:bg-slate-800/40'}>
                        <td className="py-1.5 px-2.5">{sampleX}</td>
                        <td className="py-1.5 px-2.5 text-indigo-300">{fVal > 1e6 ? fVal.toExponential(2) : fVal.toFixed(2)}</td>
                        <td className="py-1.5 px-2.5 text-emerald-300">{gVal.toFixed(2)}</td>
                        <td className="py-1.5 px-2.5 text-amber-300">{r > 1e5 ? r.toExponential(2) : r.toFixed(4)}</td>
                        <td className="py-1.5 px-2.5 text-cyan-300">{invR < 1e-4 ? '< 0.0001' : invR.toFixed(4)}</td>
                        <td className="py-1.5 px-2.5 text-slate-400">
                          {r > 1 ? 'f > g' : r < 1 ? 'g > f' : 'f ≈ g'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
