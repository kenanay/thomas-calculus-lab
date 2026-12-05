'use client';

import React, { useState } from 'react';
import {
  calculateMomentsState,
  MOMENTS_MODELS,
  MomentsModelId,
} from '@calculus/math-core';

interface MomentsStudioProps {
  readonly locale: 'tr' | 'en';
}

export function MomentsStudio({ locale }: MomentsStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<MomentsModelId>('moments-parabola-symmetric');
  const currentModel = MOMENTS_MODELS[modelId];

  const [a, setA] = useState<number>(currentModel.defaultA);
  const [b, setB] = useState<number>(currentModel.defaultB);
  const [probeX, setProbeX] = useState<number>(0.0);
  const [sliceCountN, setSliceCountN] = useState<number>(10);
  const [showStrips, setShowStrips] = useState<boolean>(true);

  const state = calculateMomentsState(
    modelId,
    a,
    b,
    probeX,
    sliceCountN
  );

  const handleModelChange = (newModelId: MomentsModelId) => {
    setModelId(newModelId);
    const m = MOMENTS_MODELS[newModelId];
    setA(m.defaultA);
    setB(m.defaultB);
    setProbeX(Number(((m.defaultA + m.defaultB) / 2).toFixed(2)));
    setSliceCountN(10);
  };

  const handleReset = () => {
    setA(currentModel.defaultA);
    setB(currentModel.defaultB);
    setProbeX(Number(((currentModel.defaultA + currentModel.defaultB) / 2).toFixed(2)));
    setSliceCountN(10);
    setShowStrips(true);
  };

  // 2D SVG Dimensions
  const plotWidth = 340;
  const plotHeight = 240;
  const padding = 35;

  const xMin = currentModel.minLimit;
  const xMax = currentModel.maxLimit;

  // Find max Y for scaling
  let maxYVal = 4.0;
  if (modelId === 'moments-triangle') maxYVal = 6.0;
  if (modelId === 'moments-variable-rod') maxYVal = 13.0;

  const mapX = (x: number) =>
    padding + ((x - xMin) / Math.max(0.001, xMax - xMin)) * (plotWidth - 2 * padding);
  const mapY = (y: number) =>
    plotHeight - padding - (y / Math.max(0.01, maxYVal * 1.15)) * (plotHeight - 2 * padding);

  // Sample top curve
  const steps = 60;
  const curvePoints: { x: number; y: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const xVal = state.a + (i / steps) * (state.b - state.a);
    const yVal = currentModel.topCurveFn(xVal);
    curvePoints.push({ x: xVal, y: yVal });
  }

  // Build SVG polygon for filled lamina
  const polygonPointsD = curvePoints.reduce((acc, pt, idx) => {
    const px = mapX(pt.x).toFixed(1);
    const py = mapY(pt.y).toFixed(1);
    return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
  }, '');
  const closedLaminaPathD = `${polygonPointsD} L ${mapX(state.b).toFixed(1)} ${mapY(0).toFixed(1)} L ${mapX(state.a).toFixed(1)} ${mapY(0).toFixed(1)} Z`;

  // Centroid coordinate on SVG
  const centroidPlotX = mapX(state.exactXBar);
  const centroidPlotY = mapY(state.exactYBar);

  // Probe coordinate on SVG
  const probePlotX = mapX(state.probeX);
  const probePlotY = mapY(state.probeTopY);

  // Convergence preview for N = 2, 4, 8, 16, 32
  const previewNs = [2, 4, 8, 16, 32];
  const convergenceData = previewNs.map((nVal) => {
    const subState = calculateMomentsState(modelId, state.a, state.b, state.probeX, nVal);
    const rawPct = state.exactYBar !== 0
      ? Math.min(100, (subState.approximateYBar / state.exactYBar) * 100)
      : Math.min(100, (subState.approximateArea / state.exactAreaOrMass) * 100);
    return {
      n: nVal,
      approxYBar: subState.approximateYBar,
      percent: Number(rawPct.toFixed(2)),
    };
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr ? 'İNTERAKTİF HESAPLAMA STÜDYOSU' : 'INTERACTIVE COMPUTATION STUDIO'}
          </span>
          <h2 className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Düzlemsel Levha Geometrisi, Momentler & Kütle Merkezi (Centroid)'
              : 'Planar Lamina Geometry, Moments & Centroid'}
          </h2>
        </div>

        <button
          type="button"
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
          {(Object.keys(MOMENTS_MODELS) as MomentsModelId[]).map((mId) => {
            const m = MOMENTS_MODELS[mId];
            const isSelected = modelId === mId;
            return (
              <button
                type="button"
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
                  {m.curveLatex}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6 text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Alt Sınır (a):' : 'Lower Bound (a):'}</span>
            <span className="font-mono text-emerald-400 font-bold">{a.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={currentModel.minLimit}
            max={Math.min(currentModel.maxLimit, b - 0.1)}
            step={0.1}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            aria-label={isTr ? 'İntegral alt sınırı a' : 'Lower bound a'}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Üst Sınır (b):' : 'Upper Bound (b):'}</span>
            <span className="font-mono text-emerald-400 font-bold">{b.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={Math.max(currentModel.minLimit, a + 0.1)}
            max={currentModel.maxLimit}
            step={0.1}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            aria-label={isTr ? 'İntegral üst sınırı b' : 'Upper bound b'}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Riemann Şerit Sayısı (N):' : 'Riemann Strips (N):'}</span>
            <span className="font-mono text-cyan-400 font-bold">{sliceCountN}</span>
          </div>
          <input
            type="range"
            min={2}
            max={40}
            step={1}
            value={sliceCountN}
            onChange={(e) => setSliceCountN(Number(e.target.value))}
            aria-label={isTr ? 'Riemann şerit sayısı N' : 'Riemann strip count N'}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Prob Konumu (x):' : 'Probe Position (x):'}</span>
            <span className="font-mono text-amber-400 font-bold">{state.probeX.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={state.a}
            max={state.b}
            step={0.05}
            value={state.probeX}
            onChange={(e) => setProbeX(Number(e.target.value))}
            aria-label={isTr ? 'Prob noktası konumu' : 'Probe position'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Visualizer Panels: Left = Lamina SVG; Right = Convergence & Pappus */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Left: 2D Lamina & Centroid */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-2 px-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Levha Geometrisi, Şeritler & Kütle Merkezi (Centroid)' : 'Lamina Geometry, Strips & Centroid'}
            </span>
            <label className="flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={showStrips}
                onChange={(e) => setShowStrips(e.target.checked)}
                className="rounded accent-cyan-500 cursor-pointer"
              />
              <span>{isTr ? 'Şeritleri Göster' : 'Show Strips'}</span>
            </label>
          </div>

          <svg
            viewBox={`0 0 ${plotWidth} ${plotHeight}`}
            className="w-full h-auto max-w-[340px] bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Düzlemsel levha ve kütle merkezi çizimi' : 'Planar lamina and centroid plot'}
          >
            {/* Grid & Axes */}
            <line x1={padding} y1={mapY(0)} x2={plotWidth - padding} y2={mapY(0)} stroke="#334155" strokeWidth="1" />
            <line x1={mapX(0)} y1={padding} x2={mapX(0)} y2={plotHeight - padding} stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />

            {/* Filled Lamina Area */}
            <path d={closedLaminaPathD} fill="#10b981" fillOpacity="0.22" />

            {/* Riemann Strips */}
            {showStrips &&
              state.slices.map((s) => {
                const rx = mapX(s.xMid - s.dx / 2);
                const ry = mapY(s.topY);
                const rw = mapX(s.xMid + s.dx / 2) - rx;
                const rh = mapY(0) - ry;
                return (
                  <rect
                    key={s.index}
                    x={rx}
                    y={ry}
                    width={Math.max(1, rw)}
                    height={Math.max(1, rh)}
                    fill="#38bdf8"
                    fillOpacity="0.25"
                    stroke="#0284c7"
                    strokeWidth="0.8"
                  />
                );
              })}

            {/* Boundary Top Curve */}
            <path d={polygonPointsD} fill="none" stroke="#10b981" strokeWidth="2.5" />

            {/* Probe Line & Point */}
            <line
              x1={probePlotX}
              y1={mapY(0)}
              x2={probePlotX}
              y2={probePlotY}
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <circle cx={probePlotX} cy={probePlotY} r="4" fill="#f59e0b" />

            {/* Centroid Point Crosshairs */}
            <line
              x1={centroidPlotX - 8}
              y1={centroidPlotY}
              x2={centroidPlotX + 8}
              y2={centroidPlotY}
              stroke="#e11d48"
              strokeWidth="2"
            />
            <line
              x1={centroidPlotX}
              y1={centroidPlotY - 8}
              x2={centroidPlotX}
              y2={centroidPlotY + 8}
              stroke="#e11d48"
              strokeWidth="2"
            />
            <circle cx={centroidPlotX} cy={centroidPlotY} r="5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />

            {/* Centroid Text Label */}
            <text
              x={centroidPlotX + 8}
              y={centroidPlotY - 6}
              fill="#fb7185"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="bold"
            >
              C({state.exactXBar.toFixed(2)}, {state.exactYBar.toFixed(2)})
            </text>
          </svg>

          {/* SVG Legend */}
          <div className="flex flex-wrap justify-center gap-3 text-[11px] font-mono mt-3">
            <div className="flex items-center gap-1 text-emerald-400">
              <span className="w-3 h-0.5 bg-emerald-400 inline-block" />
              <span>{isTr ? 'Üst Sınır f(x)' : 'Top Curve f(x)'}</span>
            </div>
            <div className="flex items-center gap-1 text-rose-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span>{isTr ? 'Ağırlık Merkezi (x̄, ȳ)' : 'Centroid (x̄, ȳ)'}</span>
            </div>
            <div className="flex items-center gap-1 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              <span>{isTr ? 'Prob' : 'Probe'}</span>
            </div>
          </div>
        </div>

        {/* Right: Convergence Table & Pappus Theorem */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-semibold text-slate-300">
                {isTr ? 'Riemann Şeritleri Yakınsama Tablosu' : 'Riemann Strip Convergence Table'}
              </span>
              <span className="text-[11px] font-mono text-cyan-400">
                ȳ_N → ȳ = {state.exactYBar.toFixed(4)}
              </span>
            </div>

            <div className="space-y-2 mb-6">
              {convergenceData.map((item) => (
                <div key={item.n} className="flex items-center gap-3 text-xs">
                  <span className="w-14 font-mono text-slate-400">N = {item.n}</span>
                  <div className="flex-1 bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                    <div
                      className="bg-cyan-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                  <span className="w-28 text-right font-mono text-cyan-300">
                    ȳ = {item.approxYBar.toFixed(4)} ({item.percent.toFixed(1)}%)
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs text-slate-300 mb-2">
              <div className="text-emerald-400 font-semibold mb-1 flex items-center gap-1">
                <span>📐</span>
                <span>{isTr ? 'Pappus Dönel Cisim Teoremi' : 'Theorem of Pappus'}</span>
              </div>
              <p className="leading-relaxed text-[11px] text-slate-300">
                {isTr
                  ? 'Düzlemsel bir levha kendisini kesmeyen bir eksen etrafında döndürüldüğünde oluşan cismin hacmi, levha alanı ile ağırlık merkezinin kat ettiği dairesel yolun çarpımıdır: V = 2π ȳ A.'
                  : 'The volume of a solid of revolution generated by revolving a planar lamina about an external axis equals the product of its area and the distance traveled by its centroid: V = 2π ȳ A.'}
              </p>
            </div>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-900/80 rounded-lg p-3 text-xs text-emerald-200 font-mono">
            <div>
              {isTr ? 'Pappus x-ekseni dönme hacmi:' : 'Pappus x-axis revolution volume:'}
            </div>
            <div className="text-sm font-bold text-emerald-300 mt-1">
              V = 2π · ({state.exactYBar.toFixed(4)}) · ({state.exactAreaOrMass.toFixed(4)}) = {state.exactPappusVolumeX.toFixed(4)}
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">
            {isTr ? 'Ağırlık Merkezi (x̄, ȳ)' : 'Centroid (x̄, ȳ)'}
          </div>
          <div className="font-mono text-base font-bold text-rose-400">
            ({state.exactXBar.toFixed(4)}, {state.exactYBar.toFixed(4)})
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            {modelId === 'moments-parabola-symmetric' && state.a === -2 && state.b === 2
              ? '(0.0000, 1.6000) (Altın)'
              : '(My/A, Mx/A)'}
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">
            {isTr ? 'Levha Alanı / Kütle' : 'Lamina Area / Mass'}
          </div>
          <div className="font-mono text-base font-bold text-emerald-400">
            {state.exactAreaOrMass.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            {modelId === 'moments-parabola-symmetric' && state.a === -2 && state.b === 2
              ? '32/3 ≈ 10.6667'
              : '∫ (f - g) dx'}
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">
            {isTr ? 'Eksen Momenti (Mx)' : 'x-Axis Moment (Mx)'}
          </div>
          <div className="font-mono text-base font-bold text-cyan-400">
            {state.exactMomentX.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            ½ ∫ (f² - g²) dx
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">
            {isTr ? 'Pappus Hacmi (Vx)' : 'Pappus Volume (Vx)'}
          </div>
          <div className="font-mono text-base font-bold text-amber-400">
            {state.exactPappusVolumeX.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            2π ȳ A
          </div>
        </div>
      </div>
    </div>
  );
}
