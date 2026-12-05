'use client';

import React, { useState } from 'react';
import {
  calculateCylindricalShellState,
  CYLINDRICAL_SHELL_MODELS,
  CylindricalShellModelId,
} from '@calculus/math-core';

interface CylindricalShellsStudioProps {
  readonly locale: 'tr' | 'en';
}

export function CylindricalShellsStudio({ locale }: CylindricalShellsStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<CylindricalShellModelId>('shell-cubic-y-axis');
  const currentModel = CYLINDRICAL_SHELL_MODELS[modelId];

  const [a, setA] = useState<number>(currentModel.defaultA);
  const [b, setB] = useState<number>(currentModel.defaultB);
  const [probeT, setProbeT] = useState<number>(1.0);
  const [shellCountN, setShellCountN] = useState<number>(16);
  const [unrollProgress, setUnrollProgress] = useState<number>(0);

  const state = calculateCylindricalShellState(
    modelId,
    a,
    b,
    probeT,
    shellCountN,
    unrollProgress
  );

  const handleModelChange = (newModelId: CylindricalShellModelId) => {
    setModelId(newModelId);
    const m = CYLINDRICAL_SHELL_MODELS[newModelId];
    setA(m.defaultA);
    setB(m.defaultB);
    setProbeT(Number(((m.defaultA + m.defaultB) / 2).toFixed(2)));
    setShellCountN(16);
    setUnrollProgress(0);
  };

  const handleReset = () => {
    setA(currentModel.defaultA);
    setB(currentModel.defaultB);
    setProbeT(Number(((currentModel.defaultA + currentModel.defaultB) / 2).toFixed(2)));
    setShellCountN(16);
    setUnrollProgress(0);
  };

  // 2D Plot Coordinate Mapping
  const plotWidth = 320;
  const plotHeight = 220;
  const padding = 35;

  const tMin = currentModel.minLimit;
  const tMax = currentModel.maxLimit;
  const yMax = modelId === 'shell-cubic-y-axis' ? 1.6 : modelId === 'shell-horizontal-dy' ? 1.2 : 2.5;

  const mapX = (t: number) =>
    padding + ((t - tMin) / Math.max(0.1, tMax - tMin)) * (plotWidth - 2 * padding);
  const mapY = (val: number) =>
    plotHeight - padding - (val / yMax) * (plotHeight - 2 * padding);

  // Generate 2D curve points
  const steps = 60;
  const curvePoints: string[] = [];
  const basePoints: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = tMin + (i / steps) * (tMax - tMin);
    const yTop = currentModel.curveFn(t);
    const yBase = currentModel.baselineFn(t);
    curvePoints.push(`${mapX(t).toFixed(1)},${mapY(yTop).toFixed(1)}`);
    basePoints.push(`${mapX(t).toFixed(1)},${mapY(yBase).toFixed(1)}`);
  }

  // Shaded integration region
  const regionSteps = 40;
  const regionTop: string[] = [];
  const regionBottom: string[] = [];
  for (let i = 0; i <= regionSteps; i++) {
    const t = state.a + (i / regionSteps) * (state.b - state.a);
    const yt = currentModel.curveFn(t);
    const yb = currentModel.baselineFn(t);
    regionTop.push(`${mapX(t).toFixed(1)},${mapY(yt).toFixed(1)}`);
    regionBottom.unshift(`${mapX(t).toFixed(1)},${mapY(yb).toFixed(1)}`);
  }
  const regionPath = regionTop.length > 0 ? `M ${regionTop.join(' L ')} L ${regionBottom.join(' L ')} Z` : '';

  // Axis of revolution in 2D plot
  const axisPlotX = mapX(currentModel.axisValue);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-6">
      {/* Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-1">
            {isTr ? 'İNTERAKTİF DENEY ALANI' : 'INTERACTIVE LAB STUDIO'}
          </span>
          <h2 className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Silindirik Kabuk Yöntemi & Açılan Şerit Görselleştiricisi'
              : 'Cylindrical Shell Method & Unrolling Strip Visualizer'}
          </h2>
        </div>

        <button
          onClick={handleReset}
          className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
          aria-label={isTr ? 'Varsayılan parametrelere sıfırla' : 'Reset to default parameters'}
        >
          {isTr ? '↺ Sıfırla' : '↺ Reset'}
        </button>
      </div>

      {/* Model Selector Tabs */}
      <div className="mb-6">
        <label className="text-xs font-semibold text-slate-400 block mb-2">
          {isTr ? 'Kanonik Problem Modeli Seçimi:' : 'Select Canonical Problem Model:'}
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {(Object.keys(CYLINDRICAL_SHELL_MODELS) as CylindricalShellModelId[]).map((id) => {
            const m = CYLINDRICAL_SHELL_MODELS[id];
            const isSelected = modelId === id;
            return (
              <button
                key={id}
                onClick={() => handleModelChange(id)}
                className={`p-3 text-left rounded-lg text-xs font-medium border transition-all ${
                  isSelected
                    ? 'bg-blue-950/60 border-blue-500 text-blue-200 shadow-md shadow-blue-950/50'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <div className="font-bold mb-1">{isTr ? m.nameTr : m.nameEn}</div>
                <div className="font-mono text-[11px] text-slate-400">{m.formulaLatex}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6 text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Alt Sınır (a):' : 'Lower Bound (a):'}</span>
            <span className="font-mono text-blue-400 font-bold">{state.a.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={currentModel.minLimit}
            max={state.b - 0.2}
            step={0.05}
            value={state.a}
            onChange={(e) => setA(Number(e.target.value))}
            aria-label={isTr ? 'Alt integral sınırı a' : 'Lower bound a'}
            className="w-full accent-blue-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Üst Sınır (b):' : 'Upper Bound (b):'}</span>
            <span className="font-mono text-blue-400 font-bold">{state.b.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={state.a + 0.2}
            max={currentModel.maxLimit}
            step={0.05}
            value={state.b}
            onChange={(e) => setB(Number(e.target.value))}
            aria-label={isTr ? 'Üst integral sınırı b' : 'Upper bound b'}
            className="w-full accent-blue-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Kabuk Probu (t):' : 'Shell Probe (t):'}</span>
            <span className="font-mono text-amber-400 font-bold">{state.probeT.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={state.a}
            max={state.b}
            step={0.05}
            value={state.probeT}
            onChange={(e) => setProbeT(Number(e.target.value))}
            aria-label={isTr ? 'Kabuk probu t pozisyonu' : 'Shell probe t position'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Kabuk Sayısı (N):' : 'Shell Count (N):'}</span>
            <span className="font-mono text-emerald-400 font-bold">{shellCountN}</span>
          </div>
          <input
            type="range"
            min={4}
            max={48}
            step={2}
            value={shellCountN}
            onChange={(e) => setShellCountN(Number(e.target.value))}
            aria-label={isTr ? 'Kabuk sayısı N' : 'Shell count N'}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Kabuğu Aç (Unroll):' : 'Unroll Shell:'}</span>
            <span className="font-mono text-rose-400 font-bold">{(unrollProgress * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={unrollProgress}
            onChange={(e) => setUnrollProgress(Number(e.target.value))}
            aria-label={isTr ? 'Kabuk açılma oranı' : 'Unroll shell progress'}
            className="w-full accent-rose-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Visual Canvas: 2D Curve + 3D Concentric Shell Unrolling */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Panel 1: 2D Curve & Vertical Slice */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs font-bold text-slate-300">
              {isTr ? '2D Profil Eğrisi & Düşey Kabuk Şeridi' : '2D Profile Curve & Vertical Shell Strip'}
            </h3>
            <span className="text-[11px] font-mono text-slate-400">
              {currentModel.axisOfRevolution}
            </span>
          </div>

          <div className="relative flex justify-center">
            <svg
              viewBox={`0 0 ${plotWidth} ${plotHeight}`}
              className="w-full max-w-[340px] h-[220px]"
              role="img"
              aria-label={isTr ? '2D eğri ve kabuk şeridi grafiği' : '2D curve and shell strip plot'}
            >
              {/* Axes */}
              <line
                x1={padding}
                y1={mapY(0)}
                x2={plotWidth - padding}
                y2={mapY(0)}
                stroke="#475569"
                strokeWidth="1.5"
              />
              <line
                x1={mapX(0)}
                y1={plotHeight - padding}
                x2={mapX(0)}
                y2={padding}
                stroke="#475569"
                strokeWidth="1.5"
              />

              {/* Axis of revolution (dashed amber line) */}
              <line
                x1={axisPlotX}
                y1={padding - 10}
                x2={axisPlotX}
                y2={plotHeight - padding + 15}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <text
                x={axisPlotX}
                y={padding - 12}
                fill="#f59e0b"
                fontSize="9"
                textAnchor="middle"
                fontFamily="monospace"
              >
                {isTr ? 'Dönme Ekseni' : 'Rotation Axis'}
              </text>

              {/* Shaded Area between bounds [a, b] */}
              {regionPath && (
                <path d={regionPath} fill="rgba(59, 130, 246, 0.25)" stroke="none" />
              )}

              {/* Function Curve */}
              <polyline
                points={curvePoints.join(' ')}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Baseline Curve (if any) */}
              {modelId === 'shell-horizontal-dy' && (
                <polyline
                  points={basePoints.join(' ')}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
              )}

              {/* Probe vertical slice line (Shell height h(x)) */}
              <line
                x1={mapX(state.probeT)}
                y1={mapY(currentModel.baselineFn(state.probeT))}
                x2={mapX(state.probeT)}
                y2={mapY(currentModel.curveFn(state.probeT))}
                stroke="#ec4899"
                strokeWidth="3.5"
              />

              {/* Radius indicator arrow from axis to probe */}
              <line
                x1={axisPlotX}
                y1={mapY(currentModel.curveFn(state.probeT) / 2)}
                x2={mapX(state.probeT)}
                y2={mapY(currentModel.curveFn(state.probeT) / 2)}
                stroke="#fbbf24"
                strokeWidth="1.5"
                markerEnd="url(#arrow)"
              />

              {/* Integration Limits markers */}
              <line
                x1={mapX(state.a)}
                y1={mapY(0) - 4}
                x2={mapX(state.a)}
                y2={mapY(0) + 4}
                stroke="#60a5fa"
                strokeWidth="2"
              />
              <text
                x={mapX(state.a)}
                y={mapY(0) + 14}
                fill="#60a5fa"
                fontSize="10"
                textAnchor="middle"
              >
                a={state.a.toFixed(1)}
              </text>

              <line
                x1={mapX(state.b)}
                y1={mapY(0) - 4}
                x2={mapX(state.b)}
                y2={mapY(0) + 4}
                stroke="#60a5fa"
                strokeWidth="2"
              />
              <text
                x={mapX(state.b)}
                y={mapY(0) + 14}
                fill="#60a5fa"
                fontSize="10"
                textAnchor="middle"
              >
                b={state.b.toFixed(1)}
              </text>
            </svg>
          </div>

          <div className="mt-2 text-[11px] text-slate-400 flex justify-between">
            <span>
              <strong className="text-amber-400">{isTr ? 'Yarıçap r(x):' : 'Radius r(x):'}</strong>{' '}
              {state.probeRadius.toFixed(2)}
            </span>
            <span>
              <strong className="text-pink-400">{isTr ? 'Yükseklik h(x):' : 'Height h(x):'}</strong>{' '}
              {state.probeHeight.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Panel 2: 3D Concentric Shell & Unrolling Rectangular Sheet */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs font-bold text-slate-300">
              {isTr
                ? '3D Eşmerkezli Silindirik Kabuk & Düzlemsel Açılım'
                : '3D Concentric Shell & Unrolled Rectangular Sheet'}
            </h3>
            <span className="text-[11px] font-mono text-rose-400">
              ΔV = 2πr · h · Δx
            </span>
          </div>

          <div className="relative flex justify-center items-center">
            <svg
              viewBox="-160 -110 320 220"
              className="w-full max-w-[340px] h-[220px]"
              role="img"
              aria-label={isTr ? '3D kabuk ve açılım animasyonu' : '3D shell and unrolling animation'}
            >
              {/* Rotation Axis (dashed) */}
              <line
                x1="-130"
                y1="-90"
                x2="-130"
                y2="90"
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />

              {/* Interpolation between 3D Elliptical Cylinder and Flat Rectangle */}
              {(() => {
                const u = state.unrollProgress; // 0 = cylinder, 1 = flat sheet
                const rPix = Math.max(15, (state.probeRadius / 4) * 80);
                const hPix = Math.max(20, (state.probeHeight / 2) * 80);
                const circumPix = 2 * Math.PI * rPix * 0.45;

                // When u = 0, draw 3D cylinder ellipse
                // When u = 1, draw flat rectangle sheet of width circumPix, height hPix
                const rx = rPix * (1 - 0.7 * u);
                const ry = rPix * 0.35 * (1 - u);

                const rectWidth = circumPix * u;
                const rectX = -rx + (1 - u) * 0;

                return (
                  <g>
                    {/* Concentric shell ghost rings in background */}
                    {state.slices.slice(0, 8).map((s, idx) => {
                      const grx = (s.radius / 4) * 80;
                      const gry = grx * 0.35;
                      const gh = (s.height / 2) * 80;
                      return (
                        <g key={idx} opacity="0.15">
                          <ellipse
                            cx="0"
                            cy={-gh / 2}
                            rx={grx}
                            ry={gry}
                            fill="none"
                            stroke="#38bdf8"
                            strokeWidth="1"
                          />
                          <ellipse
                            cx="0"
                            cy={gh / 2}
                            rx={grx}
                            ry={gry}
                            fill="none"
                            stroke="#38bdf8"
                            strokeWidth="1"
                          />
                        </g>
                      );
                    })}

                    {/* Unrolling transition cylinder / flat sheet */}
                    {u < 0.95 ? (
                      <g>
                        {/* Cylinder Body Shading */}
                        <path
                          d={`M ${-rx} ${-hPix / 2} A ${rx} ${ry} 0 0 0 ${rx} ${-hPix / 2} L ${rx} ${hPix / 2} A ${rx} ${ry} 0 0 1 ${-rx} ${hPix / 2} Z`}
                          fill="rgba(236, 72, 153, 0.25)"
                          stroke="#ec4899"
                          strokeWidth="2"
                        />

                        {/* Top Ellipse Cap */}
                        <ellipse
                          cx="0"
                          cy={-hPix / 2}
                          rx={rx}
                          ry={Math.max(1, ry)}
                          fill="rgba(244, 114, 182, 0.35)"
                          stroke="#f472b6"
                          strokeWidth="2"
                        />

                        {/* Bottom Ellipse Rim */}
                        <ellipse
                          cx="0"
                          cy={hPix / 2}
                          rx={rx}
                          ry={Math.max(1, ry)}
                          fill="none"
                          stroke="#db2777"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                      </g>
                    ) : null}

                    {/* Unrolled flat sheet extending to the right */}
                    {u > 0.05 && (
                      <g opacity={Math.min(1, u * 1.5)}>
                        <rect
                          x={rectX}
                          y={-hPix / 2}
                          width={rectWidth}
                          height={hPix}
                          fill="rgba(244, 63, 94, 0.3)"
                          stroke="#f43f5e"
                          strokeWidth="2"
                          rx="4"
                        />
                        {/* Width Label (2*pi*r) */}
                        <text
                          x={rectX + rectWidth / 2}
                          y={-hPix / 2 - 8}
                          fill="#f43f5e"
                          fontSize="9"
                          textAnchor="middle"
                          fontFamily="monospace"
                        >
                          2πr ≈ {state.probeCircumference.toFixed(2)}
                        </text>

                        {/* Height Label (h) */}
                        <text
                          x={rectX + rectWidth + 8}
                          y={0}
                          fill="#ec4899"
                          fontSize="9"
                          textAnchor="start"
                          fontFamily="monospace"
                        >
                          h ≈ {state.probeHeight.toFixed(2)}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })()}
            </svg>
          </div>

          <div className="mt-2 p-2 bg-slate-900 rounded text-center text-xs text-rose-300 font-mono">
            dV = (2\pi r) \cdot h \cdot dt = 2\pi({state.probeRadius.toFixed(2)})({state.probeHeight.toFixed(2)})dt = {state.probeDifferentialVolume.toFixed(4)}\,dt
          </div>
        </div>
      </div>

      {/* Metrics Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[11px] text-slate-400 block mb-1">
            {isTr ? 'Kesin Analitik Hacim (V):' : 'Exact Analytical Volume (V):'}
          </span>
          <div className="text-base font-bold font-mono text-blue-400">
            {state.exactVolume.toFixed(6)}
          </div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[11px] text-slate-400 block mb-1">
            {isTr ? 'Simpson Sayısal Hacim:' : 'Simpson Numerical Volume:'}
          </span>
          <div className="text-base font-bold font-mono text-cyan-400">
            {state.numericalVolume.toFixed(6)}
          </div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[11px] text-slate-400 block mb-1">
            {isTr ? `Ayrık Kabuk Toplamı (N=${shellCountN}):` : `Discrete Shell Sum (N=${shellCountN}):`}
          </span>
          <div className="text-base font-bold font-mono text-emerald-400">
            {state.discreteShellSum.toFixed(6)}
          </div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[11px] text-slate-400 block mb-1">
            {isTr ? 'Ayrıklaştırma Hatası (|ΔV|):' : 'Discretization Error (|ΔV|):'}
          </span>
          <div className="text-base font-bold font-mono text-amber-400">
            {state.error.toExponential(3)}
          </div>
        </div>
      </div>
    </div>
  );
}
