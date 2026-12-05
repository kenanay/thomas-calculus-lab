'use client';

import React, { useState } from 'react';
import {
  calculateDifferentialState,
  DIFFERENTIAL_MODELS,
  DifferentialModelId,
} from '@calculus/math-core';

interface DifferentialStudioProps {
  readonly locale: 'tr' | 'en';
}

export function DifferentialStudio({ locale }: DifferentialStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<DifferentialModelId>('diff-carbon-dating');
  const currentModel = DIFFERENTIAL_MODELS[modelId];

  const [y0, setY0] = useState<number>(currentModel.defaultY0);
  const [param, setParam] = useState<number>(currentModel.defaultParam);
  const [probeT, setProbeT] = useState<number>(
    modelId === 'diff-carbon-dating' ? 5730 : currentModel.defaultTMax / 2
  );
  const [eulerStepsN, setEulerStepsN] = useState<number>(20);
  const [showSlopeField, setShowSlopeField] = useState<boolean>(true);
  const [showEulerPath, setShowEulerPath] = useState<boolean>(true);

  const state = calculateDifferentialState(
    modelId,
    y0,
    param,
    probeT,
    eulerStepsN
  );

  const handleModelChange = (newModelId: DifferentialModelId) => {
    setModelId(newModelId);
    const m = DIFFERENTIAL_MODELS[newModelId];
    setY0(m.defaultY0);
    setParam(m.defaultParam);
    setProbeT(newModelId === 'diff-carbon-dating' ? 5730 : m.defaultTMax / 2);
    setEulerStepsN(20);
  };

  const handleReset = () => {
    setY0(currentModel.defaultY0);
    setParam(currentModel.defaultParam);
    setProbeT(modelId === 'diff-carbon-dating' ? 5730 : currentModel.defaultTMax / 2);
    setEulerStepsN(20);
    setShowSlopeField(true);
    setShowEulerPath(true);
  };

  // SVG dimensions
  const svgWidth = 360;
  const svgHeight = 240;
  const paddingX = 40;
  const paddingY = 30;

  const tMin = currentModel.tMin;
  const tMax = state.tMax;
  const yMin = currentModel.yMin;
  const yMax = currentModel.yMax;

  const mapTx = (t: number) =>
    paddingX + ((t - tMin) / Math.max(1e-4, tMax - tMin)) * (svgWidth - 2 * paddingX);
  const mapYy = (y: number) =>
    svgHeight - paddingY - ((y - yMin) / Math.max(1e-4, yMax - yMin)) * (svgHeight - 2 * paddingY);

  // Analytical curve path
  let exactPathD = '';
  state.trajectory.forEach((pt, idx) => {
    const px = mapTx(pt.t).toFixed(1);
    const py = mapYy(pt.y).toFixed(1);
    exactPathD += idx === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
  });

  // Euler polygonal path
  let eulerPathD = '';
  state.eulerSteps.forEach((pt, idx) => {
    const px = mapTx(pt.t).toFixed(1);
    const py = mapYy(pt.yEuler).toFixed(1);
    eulerPathD += idx === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
  });

  // Vector length in SVG pixels
  const segLen = 9;

  return (
    <div className="space-y-6">
      {/* Canonical Model Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
          {isTr ? 'KANONİK MODEL SEÇİMİ (THOMAS 7.2)' : 'CANONICAL MODEL SELECTOR (THOMAS 7.2)'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2" role="group" aria-label={isTr ? 'Model Seçenekleri' : 'Model Options'}>
          {(Object.keys(DIFFERENTIAL_MODELS) as DifferentialModelId[]).map((id) => {
            const m = DIFFERENTIAL_MODELS[id];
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
              {isTr ? '🎛️ Diferansiyel Denklem Parametreleri' : '🎛️ Differential Equation Controls'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isTr ? currentModel.descriptionTr : currentModel.descriptionEn}
            </p>
          </div>

          {/* Initial Value y0 slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="y0-slider" className="font-semibold text-slate-300">
                {isTr ? 'Başlangıç Değeri (y₀):' : 'Initial Value (y₀):'}
              </label>
              <span className="font-mono font-bold text-indigo-400">{y0.toFixed(1)}</span>
            </div>
            <input
              id="y0-slider"
              type="range"
              min={modelId === 'diff-carbon-dating' ? 20 : modelId === 'diff-newtons-cooling' ? 40 : 1}
              max={modelId === 'diff-carbon-dating' ? 100 : modelId === 'diff-newtons-cooling' ? 100 : 500}
              step={modelId === 'diff-carbon-dating' ? 5 : 1}
              value={y0}
              onChange={(e) => setY0(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          {/* Probe Time slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="probe-time-slider" className="font-semibold text-slate-300">
                {isTr ? 'Ölçüm / Prob Zamanı (t):' : 'Probe Time (t):'}
              </label>
              <span className="font-mono font-bold text-cyan-400">
                {probeT.toFixed(0)} {isTr ? currentModel.tLabelTr.split('(')[1]?.replace(')', '') : 'units'}
              </span>
            </div>
            <input
              id="probe-time-slider"
              type="range"
              min={0}
              max={currentModel.defaultTMax}
              step={modelId === 'diff-carbon-dating' ? 573 : 1}
              value={probeT}
              onChange={(e) => setProbeT(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Euler Steps slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="euler-steps-slider" className="font-semibold text-slate-300">
                {isTr ? 'Euler Sayısal Basamak Sayısı (N):' : 'Euler Numerical Step Count (N):'}
              </label>
              <span className="font-mono font-bold text-amber-400">{eulerStepsN}</span>
            </div>
            <input
              id="euler-steps-slider"
              type="range"
              min={5}
              max={40}
              step={5}
              value={eulerStepsN}
              onChange={(e) => setEulerStepsN(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block">
              {isTr ? `Adım boyutu h = Δt = ${state.stepSizeH.toFixed(2)}` : `Step size h = Δt = ${state.stepSizeH.toFixed(2)}`}
            </span>
          </div>

          {/* Visual Toggles */}
          <div className="space-y-2 pt-1 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <input
                id="toggle-slope-field"
                type="checkbox"
                checked={showSlopeField}
                onChange={(e) => setShowSlopeField(e.target.checked)}
                className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="toggle-slope-field" className="text-xs text-slate-300 cursor-pointer">
                {isTr ? 'Eğim Alanı Çizgilerini Göster (Slope Field)' : 'Show Slope Field Vectors'}
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="toggle-euler-path"
                type="checkbox"
                checked={showEulerPath}
                onChange={(e) => setShowEulerPath(e.target.checked)}
                className="rounded border-slate-700 text-amber-600 focus:ring-amber-500"
              />
              <label htmlFor="toggle-euler-path" className="text-xs text-slate-300 cursor-pointer">
                {isTr ? 'Euler Sayısal Yörüngesini Göster' : 'Show Euler Numerical Path'}
              </label>
            </div>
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
            {/* Panel A: Slope Field & Solution Trajectory */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-indigo-400">
                  {isTr ? 'PANEL A: EĞİM ALANI & ÇÖZÜM EĞRİSİ' : 'PANEL A: SLOPE FIELD & TRAJECTORY'}
                </span>
                <span className="text-[10px] font-mono text-slate-400">{currentModel.odeLatex}</span>
              </div>
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
                role="img"
                aria-label={isTr ? 'Eğim alanı ve diferansiyel denklem çözüm grafiği' : 'Slope field and differential equation solution plot'}
              >
                {/* Axes */}
                <line x1={paddingX} y1={mapYy(yMin)} x2={svgWidth - paddingX} y2={mapYy(yMin)} stroke="#475569" strokeWidth="1.5" />
                <line x1={mapTx(tMin)} y1={paddingY} x2={mapTx(tMin)} y2={svgHeight - paddingY} stroke="#475569" strokeWidth="1.5" />

                {/* Slope field vectors */}
                {showSlopeField &&
                  state.slopeVectors.map((vec, idx) => {
                    const cx = mapTx(vec.t);
                    const cy = mapYy(vec.y);
                    const dx = segLen * Math.cos(vec.angle);
                    const dy = -segLen * Math.sin(vec.angle);

                    return (
                      <line
                        key={idx}
                        x1={cx - dx}
                        y1={cy - dy}
                        x2={cx + dx}
                        y2={cy + dy}
                        stroke="#334155"
                        strokeWidth="1.2"
                      />
                    );
                  })}

                {/* Euler Numerical Path (dashed orange) */}
                {showEulerPath && (
                  <path d={eulerPathD} fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 2" />
                )}

                {/* Analytical Exact Curve (cyan solid) */}
                <path d={exactPathD} fill="none" stroke="#06b6d4" strokeWidth="2.5" />

                {/* Marker at probe point */}
                <circle
                  cx={mapTx(state.probeT)}
                  cy={mapYy(state.exactAtProbe)}
                  r="5"
                  fill="#06b6d4"
                  stroke="#fff"
                  strokeWidth="1.5"
                />

                {/* Axis Labels */}
                <text x={svgWidth - paddingX} y={mapYy(yMin) - 6} fill="#94a3b8" fontSize="10" textAnchor="end">
                  {isTr ? currentModel.tLabelTr.split(' ')[0] : 't'}
                </text>
                <text x={paddingX + 6} y={paddingY + 8} fill="#94a3b8" fontSize="10">
                  {isTr ? currentModel.yLabelTr.split(' ')[0] : 'y'}
                </text>
              </svg>
              <div className="flex justify-between text-[11px] text-slate-400 mt-2 px-1">
                <span className="flex items-center gap-1 text-cyan-400">
                  <span className="w-2.5 h-0.5 bg-cyan-400 inline-block"></span>
                  {isTr ? 'Analitik Tam Çözüm' : 'Analytical Exact'}
                </span>
                <span className="flex items-center gap-1 text-amber-400">
                  <span className="w-2.5 h-0.5 bg-amber-400 inline-block border-t border-dashed"></span>
                  {isTr ? 'Euler Sayısal Basamakları' : 'Euler Numerical'}
                </span>
              </div>
            </div>

            {/* Panel B: Euler Error Evolution */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-amber-400">
                  {isTr ? 'PANEL B: EULER YAKINSAMA & HATA PROFİLİ' : 'PANEL B: EULER ERROR PROFILE'}
                </span>
                <span className="text-[10px] font-mono text-slate-400">|y_euler - y_exact|</span>
              </div>
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
                role="img"
                aria-label={isTr ? 'Euler sayısal hata grafiği' : 'Euler numerical error plot'}
              >
                {/* Horizontal baseline */}
                <line x1={paddingX} y1={svgHeight - paddingY} x2={svgWidth - paddingX} y2={svgHeight - paddingY} stroke="#475569" strokeWidth="1.5" />
                <line x1={paddingX} y1={paddingY} x2={paddingX} y2={svgHeight - paddingY} stroke="#475569" strokeWidth="1.5" />

                {/* Error path */}
                {(() => {
                  const maxErr = Math.max(1e-4, ...state.eulerSteps.map((s) => s.error));
                  let errD = '';
                  state.eulerSteps.forEach((s, idx) => {
                    const px = mapTx(s.t).toFixed(1);
                    const py = (svgHeight - paddingY - (s.error / maxErr) * (svgHeight - 2 * paddingY)).toFixed(1);
                    errD += idx === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
                  });
                  return <path d={errD} fill="none" stroke="#f43f5e" strokeWidth="2" />;
                })()}

                {/* Labels */}
                <text x={paddingX + 6} y={paddingY + 8} fill="#f43f5e" fontSize="9">Hata / Error</text>
                <text x={svgWidth - paddingX} y={svgHeight - paddingY + 16} fill="#94a3b8" fontSize="9" textAnchor="end">Zaman t</text>
              </svg>
              <div className="flex justify-between text-[11px] text-slate-400 mt-2 px-1">
                <span>{isTr ? 'Prob Noktasında Hata:' : 'Error at Probe:'}</span>
                <span className="font-mono text-rose-400">{state.errorAtProbe.toFixed(4)}</span>
              </div>
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
              <span className="text-[10px] text-slate-400 block font-semibold">
                {isTr ? 'ANALİTİK TAM DEĞER' : 'EXACT ANALYTICAL'}
              </span>
              <span className="text-base font-mono font-bold text-cyan-400">
                {state.exactAtProbe.toFixed(3)}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                y({state.probeT.toFixed(0)})
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
              <span className="text-[10px] text-slate-400 block font-semibold">
                {isTr ? 'EULER SAYISAL' : 'EULER NUMERICAL'}
              </span>
              <span className="text-base font-mono font-bold text-amber-400">
                {state.eulerAtProbe.toFixed(3)}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                h = {state.stepSizeH.toFixed(2)}
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
              <span className="text-[10px] text-slate-400 block font-semibold">
                {isTr ? 'MUTLAK HATA' : 'ABSOLUTE ERROR'}
              </span>
              <span className="text-base font-mono font-bold text-rose-400">
                {state.errorAtProbe.toFixed(4)}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                |y_euler - y_exact|
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
              <span className="text-[10px] text-slate-400 block font-semibold">
                {modelId === 'diff-carbon-dating'
                  ? (isTr ? 'YARILANMA ÖMRÜ (t₁/₂)' : 'HALF-LIFE (t₁/₂)')
                  : (isTr ? 'KARAKTERİSTİK SÜRE' : 'CHARACTERISTIC TIME')}
              </span>
              <span className="text-base font-mono font-bold text-emerald-400">
                {state.halfLifeOrDoublingTime.toFixed(1)}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                {modelId === 'diff-carbon-dating' ? (isTr ? '5730 Yıl' : '5730 Years') : 'ln(2) / k'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison & Euler Steps Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            {isTr ? '📊 Euler Sayısal Entegrasyon Basamakları ve Yakınsama Tablosu' : '📊 Euler Numerical Steps & Convergence Table'}
          </h3>
          <span className="text-[10px] font-mono text-indigo-400">N = {state.eulerSteps.length - 1} Adım</span>
        </div>
        <div
          tabIndex={0}
          role="region"
          aria-label={isTr ? 'Euler Basamakları Tablosu' : 'Euler Steps Table'}
          className="overflow-x-auto max-h-56"
        >
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="text-[10px] uppercase bg-slate-800/80 text-slate-400 font-mono sticky top-0">
              <tr>
                <th className="py-2 px-2.5">Adım / Step</th>
                <th className="py-2 px-2.5">Zaman t</th>
                <th className="py-2 px-2.5">Euler yₙ</th>
                <th className="py-2 px-2.5">Analitik y(t)</th>
                <th className="py-2 px-2.5">Mutlak Hata</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono text-[11px]">
              {state.eulerSteps.slice(0, 12).map((s) => (
                <tr key={s.step} className="hover:bg-slate-800/40">
                  <td className="py-1.5 px-2.5 font-bold text-indigo-400">{s.step}</td>
                  <td className="py-1.5 px-2.5">{s.t.toFixed(1)}</td>
                  <td className="py-1.5 px-2.5 text-amber-400">{s.yEuler.toFixed(4)}</td>
                  <td className="py-1.5 px-2.5 text-cyan-400">{s.yExact.toFixed(4)}</td>
                  <td className="py-1.5 px-2.5 text-slate-400">{s.error.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
