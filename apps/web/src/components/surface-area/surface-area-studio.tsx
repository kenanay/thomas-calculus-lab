'use client';

import React, { useState } from 'react';
import {
  calculateSurfaceAreaState,
  SURFACE_AREA_MODELS,
  SurfaceAreaModelId,
} from '@calculus/math-core';

interface SurfaceAreaStudioProps {
  readonly locale: 'tr' | 'en';
}

export function SurfaceAreaStudio({ locale }: SurfaceAreaStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<SurfaceAreaModelId>('surface-sqrt-x-axis');
  const currentModel = SURFACE_AREA_MODELS[modelId];

  const [a, setA] = useState<number>(currentModel.defaultA);
  const [b, setB] = useState<number>(currentModel.defaultB);
  const [probeX, setProbeX] = useState<number>(1.5);
  const [bandCountN, setBandCountN] = useState<number>(10);
  const [showFrustumBands, setShowFrustumBands] = useState<boolean>(true);

  const state = calculateSurfaceAreaState(
    modelId,
    a,
    b,
    probeX,
    bandCountN
  );

  const handleModelChange = (newModelId: SurfaceAreaModelId) => {
    setModelId(newModelId);
    const m = SURFACE_AREA_MODELS[newModelId];
    setA(m.defaultA);
    setB(m.defaultB);
    setProbeX(Number(((m.defaultA + m.defaultB) / 2).toFixed(2)));
    setBandCountN(10);
  };

  const handleReset = () => {
    setA(currentModel.defaultA);
    setB(currentModel.defaultB);
    setProbeX(Number(((currentModel.defaultA + currentModel.defaultB) / 2).toFixed(2)));
    setBandCountN(10);
    setShowFrustumBands(true);
  };

  // 2D Profile Plot Dimensions
  const plotWidth = 340;
  const plotHeight = 240;
  const padding = 35;

  // Extents for current model
  const xMin = currentModel.minLimit;
  const xMax = currentModel.maxLimit;

  // Compute curve samples
  const samplePoints: { x: number; y: number }[] = [];
  const steps = 60;
  let minDep = Infinity;
  let maxDep = -Infinity;

  for (let i = 0; i <= steps; i++) {
    const xVal = xMin + (i / steps) * (xMax - xMin);
    const yVal = currentModel.curveFn(xVal);
    minDep = Math.min(minDep, yVal);
    maxDep = Math.max(maxDep, yVal);
    samplePoints.push({ x: xVal, y: yVal });
  }

  // Bounds for 2D profile
  let xRangeMin = 0;
  let xRangeMax = Math.max(2.5, xMax * 1.05);
  let yRangeMin = -0.5;
  let yRangeMax = Math.max(3.0, maxDep * 1.15);

  if (modelId === 'surface-line-cone') {
    xRangeMin = 0;
    xRangeMax = 3.2;
    yRangeMin = -0.5;
    yRangeMax = 3.2;
  } else if (modelId === 'surface-parabola-y-axis') {
    xRangeMin = 0;
    xRangeMax = 2.2;
    yRangeMin = -0.5;
    yRangeMax = 4.2;
  } else if (modelId === 'surface-gabriel-horn') {
    xRangeMin = 0.5;
    xRangeMax = 5.0;
    yRangeMin = -0.2;
    yRangeMax = 1.8;
  }

  const mapX = (x: number) =>
    padding + ((x - xRangeMin) / Math.max(0.01, xRangeMax - xRangeMin)) * (plotWidth - 2 * padding);
  const mapY = (y: number) =>
    plotHeight - padding - ((y - yRangeMin) / Math.max(0.01, yRangeMax - yRangeMin)) * (plotHeight - 2 * padding);

  const curvePathD = samplePoints.reduce((acc, pt, idx) => {
    const px = mapX(pt.x).toFixed(1);
    const py = mapY(pt.y).toFixed(1);
    return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
  }, '');

  // Active Integration Segment on curve
  const activeCurvePoints: { x: number; y: number }[] = [];
  const activeSteps = 40;
  for (let i = 0; i <= activeSteps; i++) {
    const xVal = state.a + (i / activeSteps) * (state.b - state.a);
    const yVal = currentModel.curveFn(xVal);
    activeCurvePoints.push({ x: xVal, y: yVal });
  }
  const activeSegmentPathD = activeCurvePoints.reduce((acc, pt, idx) => {
    const px = mapX(pt.x).toFixed(1);
    const py = mapY(pt.y).toFixed(1);
    return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
  }, '');

  // Probe Points
  const probePlotX = mapX(state.probeX);
  const probePlotY = mapY(state.probeY);

  // Convergence preview for N = 2, 4, 8, 16, 32
  const previewNs = [2, 4, 8, 16, 32];
  const convergenceData = previewNs.map((nVal) => {
    const subState = calculateSurfaceAreaState(modelId, state.a, state.b, state.probeX, nVal);
    const rawPct = Math.min(100, (subState.frustumSumArea / Math.max(0.001, state.exactSurfaceArea)) * 100);
    return {
      n: nVal,
      sum: subState.frustumSumArea,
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
              ? 'Kesik Koni Şerit Yakınsaması & Diferansiyel Yüzey Probu'
              : 'Conical Frustum Band Convergence & Differential Surface Probe'}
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
          {(Object.keys(SURFACE_AREA_MODELS) as SurfaceAreaModelId[]).map((mId) => {
            const m = SURFACE_AREA_MODELS[mId];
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
                  {m.formulaLatex}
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
            <span className="font-mono text-emerald-400 font-bold">{a.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={currentModel.minLimit}
            max={Math.min(currentModel.maxLimit, b - 0.1)}
            step={0.05}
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
            step={0.05}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            aria-label={isTr ? 'İntegral üst sınırı b' : 'Upper bound b'}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Kesik Koni Şerit Sayısı (N):' : 'Frustum Bands (N):'}</span>
            <span className="font-mono text-cyan-400 font-bold">{bandCountN}</span>
          </div>
          <input
            type="range"
            min={2}
            max={40}
            step={1}
            value={bandCountN}
            onChange={(e) => setBandCountN(Number(e.target.value))}
            aria-label={isTr ? 'Kesik koni şerit sayısı N' : 'Frustum band count N'}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Prob Noktası (x):' : 'Probe Point (x):'}</span>
            <span className="font-mono text-amber-400 font-bold">{state.probeX.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={state.a}
            max={state.b}
            step={0.02}
            value={state.probeX}
            onChange={(e) => setProbeX(Number(e.target.value))}
            aria-label={isTr ? 'Prob noktası konumu' : 'Probe position'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Visualizer Panels: Left = Curve Profile with Frustum Bands & Radius; Right = Convergence & Frustum Proof */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Left: 2D Curve Profile & Frustum Bands */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-2 px-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Profil Eğrisi & Kesik Koni Şeritleri' : 'Profile Curve & Frustum Bands'}
            </span>
            <label className="flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={showFrustumBands}
                onChange={(e) => setShowFrustumBands(e.target.checked)}
                className="rounded accent-cyan-500 cursor-pointer"
              />
              <span>{isTr ? 'Şeritleri Göster' : 'Show Bands'}</span>
            </label>
          </div>

          <svg
            viewBox={`0 0 ${plotWidth} ${plotHeight}`}
            className="w-full h-auto max-w-[340px] bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Dönel yüzey profil eğrisi ve kesik koni şeritleri' : 'Surface profile curve and frustum bands'}
          >
            {/* Grid & Axes */}
            <line x1={padding} y1={mapY(0)} x2={plotWidth - padding} y2={mapY(0)} stroke="#334155" strokeWidth="1" />
            <line x1={mapX(0)} y1={padding} x2={mapX(0)} y2={plotHeight - padding} stroke="#334155" strokeWidth="1" />

            {/* Inactive background curve */}
            <path d={curvePathD} fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Revolution Axis Highlight */}
            {currentModel.axisOfRevolution === 'x-axis' ? (
              <line
                x1={padding}
                y1={mapY(0)}
                x2={plotWidth - padding}
                y2={mapY(0)}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
            ) : (
              <line
                x1={mapX(0)}
                y1={padding}
                x2={mapX(0)}
                y2={plotHeight - padding}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
            )}

            {/* Frustum Bands Trapezoid in 2D profile */}
            {showFrustumBands &&
              state.bands.map((band) => (
                <polygon
                  key={`band-poly-${band.index}`}
                  points={`${mapX(band.xStart).toFixed(1)},${mapY(0).toFixed(1)} ${mapX(
                    band.xStart
                  ).toFixed(1)},${mapY(band.yStart).toFixed(1)} ${mapX(band.xEnd).toFixed(
                    1
                  )},${mapY(band.yEnd).toFixed(1)} ${mapX(band.xEnd).toFixed(1)},${mapY(0).toFixed(
                    1
                  )}`}
                  fill="rgba(6, 182, 212, 0.12)"
                  stroke="#06b6d4"
                  strokeWidth="1.2"
                />
              ))}

            {/* Active Integration Curve Segment */}
            <path d={activeSegmentPathD} fill="none" stroke="#10b981" strokeWidth="3" />

            {/* Radius line at Probe Point */}
            {currentModel.axisOfRevolution === 'x-axis' ? (
              <line
                x1={probePlotX.toFixed(1)}
                y1={mapY(0).toFixed(1)}
                x2={probePlotX.toFixed(1)}
                y2={probePlotY.toFixed(1)}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="2 2"
              />
            ) : (
              <line
                x1={mapX(0).toFixed(1)}
                y1={probePlotY.toFixed(1)}
                x2={probePlotX.toFixed(1)}
                y2={probePlotY.toFixed(1)}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="2 2"
              />
            )}

            {/* Probe Point */}
            <circle cx={probePlotX.toFixed(1)} cy={probePlotY.toFixed(1)} r={5} fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />

            {/* Axis boundary labels */}
            <text x={mapX(state.a)} y={plotHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              x={state.a.toFixed(1)}
            </text>
            <text x={mapX(state.b)} y={plotHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              x={state.b.toFixed(1)}
            </text>
          </svg>

          <div className="w-full mt-3 flex justify-between text-[11px] text-slate-400 font-mono px-2">
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-1 bg-emerald-500 rounded" />
              <span>{isTr ? 'Profil y = f(x)' : 'Curve y = f(x)'}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-1 bg-cyan-500 rounded" />
              <span>{isTr ? `Şeritler (N=${bandCountN})` : `Bands (N=${bandCountN})`}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-2.5 h-2.5 bg-amber-500 rounded-full" />
              <span>{isTr ? 'Yarıçap r(x)' : 'Radius r(x)'}</span>
            </span>
          </div>
        </div>

        {/* Right: Convergence Graph & Frustum Formula Proof */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-semibold text-slate-300">
                {isTr ? 'Kesik Koni Şerit Toplamı Yakınsama Tablosu' : 'Frustum Band Sum Convergence'}
              </span>
              <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                S_N → S ({isTr ? 'Kesin Yüzey Alanı' : 'Exact Area'})
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {convergenceData.map((item) => {
                const isActiveN = item.n === bandCountN;
                return (
                  <div key={`conv-${item.n}`} className="text-xs">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className={isActiveN ? 'font-bold text-cyan-400 font-mono' : 'text-slate-400 font-mono'}>
                        N = {item.n} {isActiveN ? '★' : ''}
                      </span>
                      <span className="font-mono text-slate-300">
                        {item.sum.toFixed(5)} ({item.percent.toFixed(2)}%)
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

          {/* Differential Element Box */}
          <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs">
            <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-1.5">
              {isTr ? 'Kesik Koni Yanal Alanı & Diferansiyel' : 'Frustum Lateral Area & Differential'}
            </div>
            <div className="font-mono text-slate-200 text-xs mb-1">
              dS = 2π r dL = 2π r √(1 + [f&apos;(x)]²) dx
            </div>
            <div className="text-[11px] text-slate-400 leading-relaxed">
              {isTr
                ? 'Silindir yanal alanı (2π r dx) eğikliği ihmal ettiği için yanlış sonuç verir! Gerçek kavisli alanda eğik uzunluk dL = √(dx² + dy²) kullanılmalıdır.'
                : 'Cylindrical bands (2π r dx) omit tilt and yield incorrect surface area! In curved revolution geometry, the slant height dL = √(dx² + dy²) is mandatory.'}
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Kesin Yüzey Alanı (S)' : 'Exact Surface Area (S)'}</div>
          <div className="font-mono text-base font-bold text-emerald-400">
            {state.exactSurfaceArea.toFixed(6)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            {modelId === 'surface-sqrt-x-axis' && state.a === 1 && state.b === 2
              ? '≈ 19.835809 (Altın)'
              : '∫ 2π r √(1+(f\')²) dx'}
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? `Şerit Toplamı (S_${bandCountN})` : `Frustum Sum (S_${bandCountN})`}</div>
          <div className="font-mono text-base font-bold text-cyan-400">
            {state.frustumSumArea.toFixed(6)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            ∑ 2π r_k^* ΔL_k
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Yaklaşım Hatası (|S - S_N|)' : 'Approximation Error'}</div>
          <div className="font-mono text-base font-bold text-rose-400">
            {state.frustumError.toExponential(3)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            N → ∞ iken sıfıra gider
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Prob Yarıçapı & dS Yoğunluğu' : 'Probe Radius & dS'}</div>
          <div className="font-mono text-base font-bold text-amber-400">
            r = {state.probeRadius.toFixed(3)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            dS/dx = {state.probeDifferentialArea.toFixed(3)}
          </div>
        </div>
      </div>
    </div>
  );
}
