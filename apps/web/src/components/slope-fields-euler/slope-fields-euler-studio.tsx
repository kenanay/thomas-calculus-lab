'use client';

import React, { useState, useMemo } from 'react';
import {
  SLOPE_FIELD_MODELS,
  type SlopeFieldModelId,
  runEulerSimulation,
  computeNeuralOdeMetrics,
  generateSlopeFieldVisualGeometry,
  type EulerSimulationResult,
  type NeuralOdeBridgeMetrics,
  type SvgSlopeSegment,
  type SvgCoordinate,
  type EulerStep
} from '@calculus/math-core';

interface StudioProps {
  locale: 'tr' | 'en';
  onSimulationChange?: (sim: EulerSimulationResult, metrics: NeuralOdeBridgeMetrics) => void;
}

export function SlopeFieldsEulerStudio({ locale, onSimulationChange }: StudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<SlopeFieldModelId>('exponential');
  const currentModel = SLOPE_FIELD_MODELS[modelId];

  const [y0, setY0] = useState<number>(currentModel.defaultY0);
  const [h, setH] = useState<number>(currentModel.defaultH);
  const [xEnd, setXEnd] = useState<number>(currentModel.defaultXEnd);

  // Switch model handler with sensible defaults
  const handleModelChange = (newModelId: SlopeFieldModelId) => {
    const nextCfg = SLOPE_FIELD_MODELS[newModelId];
    setModelId(newModelId);
    setY0(nextCfg.defaultY0);
    setH(nextCfg.defaultH);
    setXEnd(nextCfg.defaultXEnd);
  };

  const handleReset = () => {
    setY0(currentModel.defaultY0);
    setH(currentModel.defaultH);
    setXEnd(currentModel.defaultXEnd);
  };

  const simulation = useMemo(() => {
    return runEulerSimulation(modelId, currentModel.defaultX0, y0, xEnd, h);
  }, [modelId, currentModel.defaultX0, y0, xEnd, h]);

  const metrics = useMemo(() => {
    return computeNeuralOdeMetrics(simulation);
  }, [simulation]);

  // Inform parent if callback provided
  React.useEffect(() => {
    onSimulationChange?.(simulation, metrics);
  }, [simulation, metrics, onSimulationChange]);

  const geometry = useMemo(() => {
    return generateSlopeFieldVisualGeometry(simulation, 640, 380, 42);
  }, [simulation]);

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="euler-studio-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr ? 'İNTERAKTİF SAYISAL VE GEOMETRİK ODE STÜDYOSU' : 'INTERACTIVE NUMERICAL & GEOMETRIC ODE STUDIO'}
          </span>
          <h2 id="euler-studio-title" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Eğim Alanı ve Euler Yöntemi Simülatörü'
              : 'Slope Field & Euler’s Method Simulator'}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          <svg className="w-3.5 h-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          {isTr ? 'Varsayılanlara Sıfırla' : 'Reset Defaults'}
        </button>
      </div>

      {/* Model Selection Tabs */}
      <div className="mb-6">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
          {isTr ? 'Diferansiyel Denklem Modeli Seçin' : 'Select Differential Equation Model'}
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2" role="radiogroup" aria-label={isTr ? 'ODE Modelleri' : 'ODE Models'}>
          {(Object.keys(SLOPE_FIELD_MODELS) as SlopeFieldModelId[]).map((id) => {
            const m = SLOPE_FIELD_MODELS[id];
            const isSelected = modelId === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleModelChange(id)}
                className={`p-3 text-left rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500/80 text-amber-300 shadow-sm'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-bold truncate">{isTr ? m.nameTr : m.nameEn}</div>
                <div className="text-xs font-mono text-slate-400 mt-1">{m.odeLatex}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-950/70 p-5 rounded-xl border border-slate-800/80 mb-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="input-y0" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Başlangıç Değeri (y₀)' : 'Initial Value (y₀)'}
            </label>
            <span className="text-xs font-mono font-bold text-amber-400">{y0.toFixed(2)}</span>
          </div>
          <input
            id="input-y0"
            type="range"
            min={modelId === 'logistic' ? '0.05' : modelId === 'wave' ? '-1.0' : '0.1'}
            max={modelId === 'logistic' ? '1.1' : modelId === 'wave' ? '1.0' : '3.0'}
            step="0.05"
            value={y0}
            onChange={(e) => setY0(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <span className="text-[11px] text-slate-400 mt-1 block">
            {isTr ? `x₀ = ${currentModel.defaultX0} noktasında başlangıç` : `IVP at x₀ = ${currentModel.defaultX0}`}
          </span>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="input-h" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Adım Boyutu (h)' : 'Step Size (h)'}
            </label>
            <span className="text-xs font-mono font-bold text-amber-400">{h.toFixed(2)}</span>
          </div>
          <input
            id="input-h"
            type="range"
            min="0.05"
            max="0.80"
            step="0.05"
            value={h}
            onChange={(e) => setH(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <span className="text-[11px] text-slate-400 mt-1 block">
            {isTr ? `Adım sayısı: ${simulation.steps.length - 1}` : `Total steps: ${simulation.steps.length - 1}`}
          </span>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="input-xend" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Hedef Bitiş (x_bitiş)' : 'End Point (x_end)'}
            </label>
            <span className="text-xs font-mono font-bold text-amber-400">{xEnd.toFixed(2)}</span>
          </div>
          <input
            id="input-xend"
            type="range"
            min="1.0"
            max={modelId === 'wave' ? '6.5' : '4.5'}
            step="0.25"
            value={xEnd}
            onChange={(e) => setXEnd(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <span className="text-[11px] text-slate-400 mt-1 block">
            {isTr ? 'Sayısal integrasyon aralığı sonu' : 'Endpoint of numerical integration'}
          </span>
        </div>
      </div>

      {/* SVG Slope Field & Trajectories Visualization */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-3 px-2">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-slate-400 rounded" />
              <span>{isTr ? 'Eğim Alanı Çizgileri' : 'Slope Field Ticks'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-amber-400 rounded" />
              <span className="text-amber-300 font-semibold">{isTr ? 'Euler Sayısal Yolu' : 'Euler Numerical Path'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-emerald-400 border-t border-dashed border-emerald-400" />
              <span className="text-emerald-300 font-semibold">{isTr ? 'Tam Analitik Çözüm' : 'Exact Analytic Solution'}</span>
            </div>
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            {currentModel.odeLatex}
          </span>
        </div>

        <div className="relative w-full aspect-[16/10] max-h-[420px] overflow-hidden rounded-lg bg-slate-900/60 border border-slate-800/60">
          <svg
            viewBox={geometry.viewBox}
            className="w-full h-full select-none"
            role="img"
            aria-label={
              isTr
                ? `Eğim alanı ve Euler yöntemi simülasyonu grafiği: ${currentModel.nameTr}`
                : `Slope field and Euler method simulation plot: ${currentModel.nameEn}`
            }
          >
            {/* Axis grid lines */}
            <line
              x1={0}
              y1={geometry.originSvg.cy}
              x2={geometry.width}
              y2={geometry.originSvg.cy}
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1={geometry.originSvg.cx}
              y1={0}
              x2={geometry.originSvg.cx}
              y2={geometry.height}
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* Slope Field Segments */}
            {geometry.segments.map((seg: SvgSlopeSegment, idx: number) => (
              <line
                key={`seg-${idx}`}
                x1={seg.x1}
                y1={seg.y1}
                x2={seg.x2}
                y2={seg.y2}
                stroke="#64748b"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity={0.5}
              />
            ))}

            {/* Exact Analytic Curve */}
            <path
              d={geometry.exactPathData}
              fill="none"
              stroke="#34d399"
              strokeWidth="2.5"
              strokeDasharray="6 3"
              opacity={0.9}
            />

            {/* Euler Numerical Polyline */}
            <polyline
              points={geometry.eulerPolylinePoints}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Euler Node Dots */}
            {geometry.eulerPoints.map((pt: SvgCoordinate, i: number) => (
              <circle
                key={`node-${i}`}
                cx={pt.cx}
                cy={pt.cy}
                r={i === 0 || i === geometry.eulerPoints.length - 1 ? 5 : 3}
                fill={i === 0 ? '#38bdf8' : i === geometry.eulerPoints.length - 1 ? '#f87171' : '#fbbf24'}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Euler Yaklaşımı y(x_son)' : 'Euler y(x_end)'}
          </span>
          <div className="text-xl font-bold font-mono text-amber-400">
            {simulation.finalNum.toFixed(4)}
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Analitik Değer y(x_son)' : 'Analytic y(x_end)'}
          </span>
          <div className="text-xl font-bold font-mono text-emerald-400">
            {simulation.finalExact.toFixed(4)}
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Küresel Mutlak Hata' : 'Global Absolute Error'}
          </span>
          <div className="text-xl font-bold font-mono text-rose-400">
            {simulation.globalAbsError.toFixed(4)}
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Bağıl Hata Yüzdesi' : 'Relative Error %'}
          </span>
          <div className="text-xl font-bold font-mono text-cyan-400">
            {simulation.globalRelErrorPercent.toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Steps Table */}
      <div className="mt-4">
        <h3 className="text-sm font-bold text-slate-200 mb-2 flex items-center justify-between">
          <span>{isTr ? 'Adım Adım Euler İntegrasyon Tablosu' : 'Step-by-Step Euler Numerical Table'}</span>
          <span className="text-xs font-normal text-slate-400">
            {isTr ? `Toplam ${simulation.steps.length} nokta` : `Total ${simulation.steps.length} points`}
          </span>
        </h3>

        <div
          tabIndex={0}
          role="region"
          aria-label={isTr ? 'Euler adımları sayısal tablosu' : 'Euler steps numerical table'}
          className="overflow-x-auto max-h-60 rounded-lg border border-slate-800 bg-slate-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
        >
          <table className="w-full text-xs text-left text-slate-300 font-mono">
            <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider sticky top-0 border-b border-slate-800">
              <tr>
                <th scope="col" className="px-3 py-2">n</th>
                <th scope="col" className="px-3 py-2">x_n</th>
                <th scope="col" className="px-3 py-2">y_n (Euler)</th>
                <th scope="col" className="px-3 py-2">Eğim f(x_n, y_n)</th>
                <th scope="col" className="px-3 py-2">y_exact</th>
                <th scope="col" className="px-3 py-2">Mutlak Hata</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {simulation.steps.map((st: EulerStep) => (
                <tr key={st.step} className="hover:bg-slate-900/40">
                  <td className="px-3 py-1.5 text-slate-400">{st.step}</td>
                  <td className="px-3 py-1.5">{st.x.toFixed(3)}</td>
                  <td className="px-3 py-1.5 text-amber-300 font-semibold">{st.yNum.toFixed(4)}</td>
                  <td className="px-3 py-1.5 text-slate-400">{st.slope.toFixed(4)}</td>
                  <td className="px-3 py-1.5 text-emerald-300">{st.yExact.toFixed(4)}</td>
                  <td className="px-3 py-1.5 text-rose-300">{st.absError.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
