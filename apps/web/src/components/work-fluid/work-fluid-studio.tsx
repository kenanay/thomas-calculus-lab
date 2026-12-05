'use client';

import React, { useState } from 'react';
import {
  calculateWorkFluidState,
  WORK_FLUID_MODELS,
  WorkFluidModelId,
} from '@calculus/math-core';

interface WorkFluidStudioProps {
  readonly locale: 'tr' | 'en';
}

export function WorkFluidStudio({ locale }: WorkFluidStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<WorkFluidModelId>('work-spring-hooke');
  const currentModel = WORK_FLUID_MODELS[modelId];

  const [a, setA] = useState<number>(currentModel.defaultA);
  const [b, setB] = useState<number>(currentModel.defaultB);
  const [probeX, setProbeX] = useState<number>(0.065);
  const [sliceCountN, setSliceCountN] = useState<number>(10);
  const [showSlices, setShowSlices] = useState<boolean>(true);

  const state = calculateWorkFluidState(
    modelId,
    a,
    b,
    probeX,
    sliceCountN
  );

  const handleModelChange = (newModelId: WorkFluidModelId) => {
    setModelId(newModelId);
    const m = WORK_FLUID_MODELS[newModelId];
    setA(m.defaultA);
    setB(m.defaultB);
    setProbeX(Number(((m.defaultA + m.defaultB) / 2).toFixed(3)));
    setSliceCountN(10);
  };

  const handleReset = () => {
    setA(currentModel.defaultA);
    setB(currentModel.defaultB);
    setProbeX(Number(((currentModel.defaultA + currentModel.defaultB) / 2).toFixed(3)));
    setSliceCountN(10);
    setShowSlices(true);
  };

  // 2D Plot Dimensions
  const plotWidth = 340;
  const plotHeight = 240;
  const padding = 35;

  // Domain range
  const xMin = currentModel.minLimit;
  const xMax = currentModel.maxLimit;

  // Sample integrand curve
  const samplePoints: { x: number; y: number }[] = [];
  const steps = 50;
  let maxIntegrand = 0;

  for (let i = 0; i <= steps; i++) {
    const xVal = xMin + (i / steps) * (xMax - xMin);
    const yVal = currentModel.integrandFn(xVal);
    maxIntegrand = Math.max(maxIntegrand, yVal);
    samplePoints.push({ x: xVal, y: yVal });
  }

  const mapX = (x: number) =>
    padding + ((x - xMin) / Math.max(0.001, xMax - xMin)) * (plotWidth - 2 * padding);
  const mapY = (y: number) =>
    plotHeight - padding - (y / Math.max(0.01, maxIntegrand * 1.15)) * (plotHeight - 2 * padding);

  const curvePathD = samplePoints.reduce((acc, pt, idx) => {
    const px = mapX(pt.x).toFixed(1);
    const py = mapY(pt.y).toFixed(1);
    return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
  }, '');

  // Probe Coordinates
  const probePlotX = mapX(state.probeX);
  const probePlotY = mapY(state.probeIntegrandValue);

  // Convergence preview for N = 2, 4, 8, 16, 32
  const previewNs = [2, 4, 8, 16, 32];
  const convergenceData = previewNs.map((nVal) => {
    const subState = calculateWorkFluidState(modelId, state.a, state.b, state.probeX, nVal);
    const rawPct = Math.min(100, (subState.sliceSumValue / Math.max(0.001, state.exactValue)) * 100);
    return {
      n: nVal,
      sum: subState.sliceSumValue,
      percent: Number(rawPct.toFixed(2)),
    };
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-6">
      {/* Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr ? 'İNTERAKTİF HESAPLAMA STÜDYOSU' : 'INTERACTIVE COMPUTATION STUDIO'}
          </span>
          <h2 className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Riemann Katman Dilimleme & Kuvvet/Basınç Profili'
              : 'Riemann Slice Partition & Force/Pressure Profile'}
          </h2>
        </div>

        <button
          onClick={handleReset}
          className="px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition-colors flex items-center gap-1.5"
          aria-label={isTr ? 'Varsayılan parametrelere sıfırla' : 'Reset to default parameters'}
        >
          <span>↺</span>
          <span>{isTr ? 'Sıfırla' : 'Reset'}</span>
        </button>
      </div>

      {/* Model Selection Tabs */}
      <div className="mb-6">
        <label className="text-xs font-semibold text-slate-400 block mb-2">
          {isTr ? 'Kanonik Model Seçimi:' : 'Select Canonical Model:'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {(Object.keys(WORK_FLUID_MODELS) as WorkFluidModelId[]).map((mId) => {
            const m = WORK_FLUID_MODELS[mId];
            const isSelected = modelId === mId;
            return (
              <button
                key={mId}
                onClick={() => handleModelChange(mId)}
                className={`p-3 text-left rounded-lg border text-xs transition-all ${
                  isSelected
                    ? 'bg-emerald-950/60 border-emerald-500 text-emerald-100 shadow-lg'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="font-semibold mb-1">
                  {isTr ? m.shortLabelTr : m.shortLabelEn}
                </div>
                <div className="font-mono text-[11px] text-emerald-400/90 truncate">
                  {m.forceOrPressureLatex}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6 text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Alt Sınır (a):' : 'Lower Bound (a):'}</span>
            <span className="font-mono text-emerald-400 font-bold">
              {modelId === 'work-spring-hooke' ? `${(a * 100).toFixed(1)} cm` : `${a.toFixed(2)} m`}
            </span>
          </div>
          <input
            type="range"
            min={currentModel.minLimit}
            max={Math.min(currentModel.maxLimit, b - 0.005)}
            step={modelId === 'work-spring-hooke' ? 0.005 : 0.1}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            aria-label={isTr ? 'İntegral alt sınırı a' : 'Lower bound a'}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Üst Sınır (b):' : 'Upper Bound (b):'}</span>
            <span className="font-mono text-emerald-400 font-bold">
              {modelId === 'work-spring-hooke' ? `${(b * 100).toFixed(1)} cm` : `${b.toFixed(2)} m`}
            </span>
          </div>
          <input
            type="range"
            min={Math.max(currentModel.minLimit, a + 0.005)}
            max={currentModel.maxLimit}
            step={modelId === 'work-spring-hooke' ? 0.005 : 0.1}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            aria-label={isTr ? 'İntegral üst sınırı b' : 'Upper bound b'}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Riemann Dilim Sayısı (N):' : 'Riemann Slices (N):'}</span>
            <span className="font-mono text-cyan-400 font-bold">{sliceCountN}</span>
          </div>
          <input
            type="range"
            min={2}
            max={40}
            step={1}
            value={sliceCountN}
            onChange={(e) => setSliceCountN(Number(e.target.value))}
            aria-label={isTr ? 'Riemann dilim sayısı N' : 'Riemann slice count N'}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Prob Konumu (x/y):' : 'Probe Position (x/y):'}</span>
            <span className="font-mono text-amber-400 font-bold">
              {modelId === 'work-spring-hooke' ? `${(state.probeX * 100).toFixed(1)} cm` : `${state.probeX.toFixed(2)} m`}
            </span>
          </div>
          <input
            type="range"
            min={state.a}
            max={state.b}
            step={modelId === 'work-spring-hooke' ? 0.002 : 0.05}
            value={state.probeX}
            onChange={(e) => setProbeX(Number(e.target.value))}
            aria-label={isTr ? 'Prob noktası konumu' : 'Probe position'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Visualizer Panels: Left = Curve & Slices; Right = Convergence & Proof */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Left: 2D Force/Pressure Distribution & Riemann Slices */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-2 px-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Kuvvet / Basınç Dağılımı & Dilimler' : 'Force / Pressure Distribution & Slices'}
            </span>
            <label className="flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={showSlices}
                onChange={(e) => setShowSlices(e.target.checked)}
                className="rounded accent-cyan-500 cursor-pointer"
              />
              <span>{isTr ? 'Dilimleri Göster' : 'Show Slices'}</span>
            </label>
          </div>

          <svg
            viewBox={`0 0 ${plotWidth} ${plotHeight}`}
            className="w-full h-auto max-w-[340px] bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Değişken kuvvet grafiği ve Riemann dikdörtgenleri' : 'Variable force plot and Riemann rectangles'}
          >
            {/* Grid & Axes */}
            <line x1={padding} y1={mapY(0)} x2={plotWidth - padding} y2={mapY(0)} stroke="#334155" strokeWidth="1" />
            <line x1={mapX(xMin)} y1={padding} x2={mapX(xMin)} y2={plotHeight - padding} stroke="#334155" strokeWidth="1" />

            {/* Riemann Slices */}
            {showSlices &&
              state.slices.map((slice) => {
                const rx = mapX(slice.xStart);
                const rw = mapX(slice.xEnd) - rx;
                const ry = mapY(slice.sliceDensityOrForce);
                const rh = mapY(0) - ry;
                return (
                  <rect
                    key={`slice-rect-${slice.index}`}
                    x={rx.toFixed(1)}
                    y={ry.toFixed(1)}
                    width={Math.max(1, rw).toFixed(1)}
                    height={Math.max(0, rh).toFixed(1)}
                    fill="rgba(6, 182, 212, 0.16)"
                    stroke="#06b6d4"
                    strokeWidth="1"
                  />
                );
              })}

            {/* Continuous Force/Pressure Curve */}
            <path d={curvePathD} fill="none" stroke="#10b981" strokeWidth="2.5" />

            {/* Probe Line */}
            <line
              x1={probePlotX.toFixed(1)}
              y1={mapY(0).toFixed(1)}
              x2={probePlotX.toFixed(1)}
              y2={probePlotY.toFixed(1)}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="2 2"
            />
            <circle cx={probePlotX.toFixed(1)} cy={probePlotY.toFixed(1)} r={4.5} fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />

            {/* Boundary Labels */}
            <text x={mapX(state.a)} y={plotHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              a={modelId === 'work-spring-hooke' ? (state.a * 100).toFixed(0) : state.a.toFixed(1)}
            </text>
            <text x={mapX(state.b)} y={plotHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              b={modelId === 'work-spring-hooke' ? (state.b * 100).toFixed(0) : state.b.toFixed(1)}
            </text>
          </svg>

          <div className="w-full mt-3 flex justify-between text-[11px] text-slate-400 font-mono px-2">
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-1 bg-emerald-500 rounded" />
              <span>{isTr ? 'Kuvvet F(x)' : 'Force F(x)'}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-1 bg-cyan-500 rounded" />
              <span>{isTr ? `Dilimler (N=${sliceCountN})` : `Slices (N=${sliceCountN})`}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-2.5 h-2.5 bg-amber-500 rounded-full" />
              <span>{isTr ? 'Prob' : 'Probe'}</span>
            </span>
          </div>
        </div>

        {/* Right: Convergence Graph & Calculus Work/Force Invariants */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-semibold text-slate-300">
                {isTr ? 'Riemann Toplamı Yakınsama Tablosu' : 'Riemann Slice Sum Convergence'}
              </span>
              <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                W_N → W ({isTr ? 'Kesin Değer' : 'Exact Value'})
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {convergenceData.map((item) => {
                const isActiveN = item.n === sliceCountN;
                return (
                  <div key={`conv-${item.n}`} className="text-xs">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className={isActiveN ? 'font-bold text-cyan-400 font-mono' : 'text-slate-400 font-mono'}>
                        N = {item.n} {isActiveN ? '★' : ''}
                      </span>
                      <span className="font-mono text-slate-300">
                        {item.sum.toFixed(4)} ({item.percent.toFixed(2)}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className={`h-full transition-all duration-300 rounded-full ${
                          isActiveN ? 'bg-cyan-400' : 'bg-emerald-600/80'
                        }`}
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Differential Invariant Box */}
          <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs">
            <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-1.5">
              {isTr ? 'Değişken Kuvvet / Hidrostatik Diferansiyel' : 'Variable Force / Fluid Differential'}
            </div>
            <div className="font-mono text-slate-200 text-xs mb-1">
              {currentModel.category === 'work' ? 'dW = F(x) dx' : 'dF = P(y) dA = ρ g y w(y) dy'}
            </div>
            <div className="text-[11px] text-slate-400 leading-relaxed">
              {isTr
                ? 'Sabit kuvvet formülü (W = F·d) değişken kuvvetlerde kullanılamaz. Katman katman Riemann dilimlemesi ile sonsuz küçük limit W = ∫ F dx kesin sonucunu verir.'
                : 'Constant force W = F·d fails when force varies with position. Infinitesimal Riemann slicing converges strictly to the definite integral.'}
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">
            {isTr
              ? currentModel.category === 'work' ? 'Kesin İş (W)' : 'Kesin Sıvı Kuvveti (F)'
              : currentModel.category === 'work' ? 'Exact Work (W)' : 'Exact Fluid Force (F)'}
          </div>
          <div className="font-mono text-base font-bold text-emerald-400">
            {state.exactValue.toFixed(4)} {currentModel.unit}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            {modelId === 'work-spring-hooke' && state.a === 0.05 && state.b === 0.08
              ? '1.560000 J (Altın)'
              : '∫ F(x) dx'}
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">
            {isTr ? `Dilim Toplamı (${sliceCountN})` : `Slice Sum (${sliceCountN})`}
          </div>
          <div className="font-mono text-base font-bold text-cyan-400">
            {state.sliceSumValue.toFixed(4)} {currentModel.unit}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            ∑ F(x_mid) Δx
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Yaklaşım Hatası' : 'Approximation Error'}</div>
          <div className="font-mono text-base font-bold text-rose-400">
            {state.sliceError.toExponential(3)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            N → ∞ iken sıfır
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">
            {isTr ? 'Prob Noktası Şiddeti' : 'Probe Intensity'}
          </div>
          <div className="font-mono text-base font-bold text-amber-400">
            {state.probeIntegrandValue.toFixed(2)} {currentModel.category === 'work' ? 'N' : 'N/m'}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            {currentModel.category === 'work' ? 'F(x_prob)' : 'P(y) · w(y)'}
          </div>
        </div>
      </div>
    </div>
  );
}
