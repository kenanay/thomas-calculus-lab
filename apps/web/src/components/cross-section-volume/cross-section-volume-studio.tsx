'use client';

import React, { useState } from 'react';
import {
  CROSS_SECTION_MODELS,
  type CrossSectionModelId,
  calculateCrossSectionVolumeState,
} from '@calculus/math-core';

interface CrossSectionVolumeStudioProps {
  readonly locale: 'tr' | 'en';
}

export function CrossSectionVolumeStudio({ locale }: CrossSectionVolumeStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<CrossSectionModelId>('disk-revolution-sqrt');
  const config = CROSS_SECTION_MODELS[modelId];

  const [a, setA] = useState<number>(config.defaultA);
  const [b, setB] = useState<number>(config.defaultB);
  const [numSlices, setNumSlices] = useState<number>(10);
  const [slicePos, setSlicePos] = useState<number>((config.defaultA + config.defaultB) / 2);

  const state = calculateCrossSectionVolumeState(modelId, a, b, numSlices, slicePos);

  const handleModelChange = (newModelId: CrossSectionModelId) => {
    setModelId(newModelId);
    const newConfig = CROSS_SECTION_MODELS[newModelId];
    setA(newConfig.defaultA);
    setB(newConfig.defaultB);
    setSlicePos((newConfig.defaultA + newConfig.defaultB) / 2);
  };

  const handleReset = () => {
    setA(config.defaultA);
    setB(config.defaultB);
    setNumSlices(10);
    setSlicePos((config.defaultA + config.defaultB) / 2);
  };

  // Profile plot bounds
  const plotWidth = 460;
  const plotHeight = 220;
  const padding = 35;
  const minX = config.minBound;
  const maxX = config.maxBound;
  const maxY = modelId === 'washer-revolution-parabola' ? 5.5 : 3.0;
  const minY = modelId === 'cross-section-square' ? -2.5 : (modelId === 'washer-revolution-parabola' ? -0.5 : -1.0);

  const scaleX = (val: number) => padding + ((val - minX) / (maxX - minX)) * (plotWidth - 2 * padding);
  const scaleY = (val: number) => plotHeight - padding - ((val - minY) / (maxY - minY)) * (plotHeight - 2 * padding);

  // SVG path for outer curve
  const outerPathD = state.curvePoints.map((pt, i) => {
    const px = scaleX(pt.t);
    const py = scaleY(pt.yOuter);
    return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
  }).join(' ');

  // SVG path for inner curve if applicable
  const innerPathD = state.curvePoints
    .filter((pt) => pt.yInner !== undefined)
    .map((pt, i) => {
      const px = scaleX(pt.t);
      const py = scaleY(pt.yInner!);
      return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
    }).join(' ');

  // Shaded region between a and b
  const regionPoints = state.curvePoints.filter((pt) => pt.t >= state.a && pt.t <= state.b);
  let shadedPathD = '';
  if (regionPoints.length > 0) {
    const forward = regionPoints.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(pt.t).toFixed(1)} ${scaleY(pt.yOuter).toFixed(1)}`).join(' ');
    const backward = regionPoints
      .slice()
      .reverse()
      .map((pt) => {
        const bottomY = pt.yInner !== undefined ? pt.yInner : 0;
        return `L ${scaleX(pt.t).toFixed(1)} ${scaleY(bottomY).toFixed(1)}`;
      }).join(' ');
    shadedPathD = `${forward} ${backward} Z`;
  }

  // Cross-section visualizer parameters (right panel)
  const probeOuterR = Math.max(0, state.activeSliceOuterR);
  const probeInnerR = Math.max(0, state.activeSliceInnerR);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8">
      {/* Header & Model Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-blue-950 text-blue-400 border border-blue-800/60 uppercase tracking-wider">
            {isTr ? 'İnteraktif Laboratuvar' : 'Interactive Laboratory'}
          </span>
          <h2 className="text-xl font-bold text-slate-100 mt-2">
            {isTr ? config.nameTr : config.nameEn}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isTr ? config.methodTr : config.methodEn}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="model-select" className="text-xs font-medium text-slate-300">
            {isTr ? 'Model Seçimi:' : 'Select Model:'}
          </label>
          <select
            id="model-select"
            value={modelId}
            onChange={(e) => handleModelChange(e.target.value as CrossSectionModelId)}
            className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 font-medium"
            aria-label={isTr ? 'Hacim hesaplama modeli seçimi' : 'Volume calculation model selector'}
          >
            {(Object.keys(CROSS_SECTION_MODELS) as CrossSectionModelId[]).map((id) => (
              <option key={id} value={id}>
                {isTr ? CROSS_SECTION_MODELS[id].nameTr : CROSS_SECTION_MODELS[id].nameEn}
              </option>
            ))}
          </select>

          <button
            onClick={handleReset}
            className="px-3 py-2 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
            aria-label={isTr ? 'Varsayılan parametrelere sıfırla' : 'Reset to default parameters'}
          >
            {isTr ? 'Sıfırla' : 'Reset'}
          </button>
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 bg-slate-950/60 p-4 rounded-lg border border-slate-800">
        <div>
          <label htmlFor="slider-a" className="block text-xs font-semibold text-slate-300 mb-1">
            {isTr ? `Alt Sınır (a = ${a.toFixed(1)})` : `Lower Bound (a = ${a.toFixed(1)})`}
          </label>
          <input
            id="slider-a"
            type="range"
            min={config.minBound}
            max={b - 0.2}
            step={config.stepBound}
            value={a}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setA(val);
              if (slicePos < val) setSlicePos(val);
            }}
            className="w-full accent-blue-500 cursor-pointer"
            aria-label={isTr ? 'Alt sınır a sürgüsü' : 'Lower bound a slider'}
          />
        </div>

        <div>
          <label htmlFor="slider-b" className="block text-xs font-semibold text-slate-300 mb-1">
            {isTr ? `Üst Sınır (b = ${b.toFixed(1)})` : `Upper Bound (b = ${b.toFixed(1)})`}
          </label>
          <input
            id="slider-b"
            type="range"
            min={a + 0.2}
            max={config.maxBound}
            step={config.stepBound}
            value={b}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setB(val);
              if (slicePos > val) setSlicePos(val);
            }}
            className="w-full accent-blue-500 cursor-pointer"
            aria-label={isTr ? 'Üst sınır b sürgüsü' : 'Upper bound b slider'}
          />
        </div>

        <div>
          <label htmlFor="slider-slices" className="block text-xs font-semibold text-slate-300 mb-1">
            {isTr ? `Dilim Sayısı (N = ${numSlices})` : `Slice Count (N = ${numSlices})`}
          </label>
          <input
            id="slider-slices"
            type="range"
            min="2"
            max="40"
            step="1"
            value={numSlices}
            onChange={(e) => setNumSlices(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-500 cursor-pointer"
            aria-label={isTr ? 'Riemann silindir dilim sayısı' : 'Riemann cylinder slice count'}
          />
        </div>

        <div>
          <label htmlFor="slider-probe" className="block text-xs font-semibold text-slate-300 mb-1">
            {isTr ? `Kesit Konumu (x = ${state.slicePosition.toFixed(2)})` : `Cross-Section Probe (x = ${state.slicePosition.toFixed(2)})`}
          </label>
          <input
            id="slider-probe"
            type="range"
            min={a}
            max={b}
            step="0.05"
            value={state.slicePosition}
            onChange={(e) => setSlicePos(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
            aria-label={isTr ? 'İncelenen kesit düzlemi konumu' : 'Probe cross-section plane position'}
          />
        </div>
      </div>

      {/* Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Left 2 Cols: 2D Curve & Region Profile */}
        <div className="lg:col-span-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs font-bold text-slate-300">
              {isTr ? '2B Profil Eğrisi ve Entegrasyon Bölgesi' : '2D Profile Curve & Integration Region'}
            </h3>
            <span className="text-[11px] font-mono text-slate-400">
              {config.outerCurveLatex}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${plotWidth} ${plotHeight}`}
            className="w-full h-56 bg-slate-950/80 rounded border border-slate-900"
            role="img"
            aria-label={isTr ? '2B profil eğrisi ve dönel katı bölgesi' : '2D profile curve and revolution solid region'}
          >
            {/* Coordinate axes */}
            <line
              x1={padding}
              y1={scaleY(0)}
              x2={plotWidth - padding}
              y2={scaleY(0)}
              stroke="#475569"
              strokeWidth="1.5"
            />
            <line
              x1={scaleX(0)}
              y1={padding}
              x2={scaleX(0)}
              y2={plotHeight - padding}
              stroke="#475569"
              strokeWidth="1.5"
            />

            {/* Shaded area between bounds */}
            {shadedPathD && (
              <path d={shadedPathD} fill="#3b82f6" fillOpacity="0.25" stroke="none" />
            )}

            {/* Outer Curve */}
            <path d={outerPathD} fill="none" stroke="#60a5fa" strokeWidth="2.5" />

            {/* Inner Curve (if applicable) */}
            {innerPathD && (
              <path d={innerPathD} fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 2" />
            )}

            {/* Boundary lines */}
            <line
              x1={scaleX(state.a)}
              y1={padding}
              x2={scaleX(state.a)}
              y2={plotHeight - padding}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1={scaleX(state.b)}
              y1={padding}
              x2={scaleX(state.b)}
              y2={plotHeight - padding}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Probe Slice Line */}
            <line
              x1={scaleX(state.slicePosition)}
              y1={scaleY(state.activeSliceOuterR)}
              x2={scaleX(state.slicePosition)}
              y2={scaleY(state.activeSliceInnerR)}
              stroke="#fbbf24"
              strokeWidth="3"
            />

            {/* Labels */}
            <text x={scaleX(state.a) - 6} y={plotHeight - 12} fill="#94a3b8" fontSize="10">a</text>
            <text x={scaleX(state.b) - 6} y={plotHeight - 12} fill="#94a3b8" fontSize="10">b</text>
            <text x={scaleX(state.slicePosition) - 8} y={plotHeight - 12} fill="#fbbf24" fontSize="10" fontWeight="bold">x*</text>
          </svg>

          <div className="flex justify-between items-center text-[11px] text-slate-500 mt-2 px-1">
            <span>{isTr ? `Entegrasyon Değişkeni: ${config.integrationVariable}` : `Variable: ${config.integrationVariable}`}</span>
            <span>{isTr ? `Dönme Ekseni: ${config.axisOfRotation ?? 'Yok'}` : `Axis: ${config.axisOfRotation ?? 'None'}`}</span>
          </div>
        </div>

        {/* Right Col: Cross-Section Geometry at Probe Position */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xs font-bold text-slate-300">
                {isTr ? 'x = x* Noktasındaki Kesit Geometrisi' : 'Cross-Section at x = x*'}
              </h3>
              <span className="text-[11px] font-mono text-amber-400">
                A(x*) = {state.activeSliceArea.toFixed(4)}
              </span>
            </div>

            <svg
              viewBox="0 0 200 170"
              className="w-full h-44 bg-slate-950/80 rounded border border-slate-900"
              role="img"
              aria-label={isTr ? 'Tekil kesit alanı geometrisi' : 'Single cross-section area geometry'}
            >
              <g transform="translate(100, 85)">
                {config.sectionType === 'disk' && (
                  <>
                    <circle
                      cx="0"
                      cy="0"
                      r={Math.min(65, Math.max(5, probeOuterR * 26))}
                      fill="#3b82f6"
                      fillOpacity="0.3"
                      stroke="#60a5fa"
                      strokeWidth="2"
                    />
                    <line x1="0" y1="0" x2={Math.min(65, probeOuterR * 26)} y2="0" stroke="#fbbf24" strokeWidth="2" />
                    <text x={Math.min(30, probeOuterR * 12)} y="-5" fill="#fbbf24" fontSize="10">
                      R = {probeOuterR.toFixed(2)}
                    </text>
                  </>
                )}

                {config.sectionType === 'washer' && (
                  <>
                    {/* Outer Circle */}
                    <circle
                      cx="0"
                      cy="0"
                      r={Math.min(70, Math.max(10, probeOuterR * 14))}
                      fill="#3b82f6"
                      fillOpacity="0.25"
                      stroke="#60a5fa"
                      strokeWidth="2"
                    />
                    {/* Inner Circle (Hole) */}
                    <circle
                      cx="0"
                      cy="0"
                      r={Math.min(50, Math.max(4, probeInnerR * 14))}
                      fill="#020617"
                      stroke="#f43f5e"
                      strokeWidth="1.5"
                      strokeDasharray="3 2"
                    />
                    <text x="0" y="5" fill="#94a3b8" fontSize="9" textAnchor="middle">
                      {isTr ? 'Boşluk (Delik)' : 'Hole'}
                    </text>
                  </>
                )}

                {config.sectionType === 'square' && (
                  <>
                    {/* Square cross-section */}
                    <rect
                      x={-Math.min(60, probeOuterR * 25)}
                      y={-Math.min(60, probeOuterR * 25)}
                      width={Math.min(120, probeOuterR * 50)}
                      height={Math.min(120, probeOuterR * 50)}
                      fill="#10b981"
                      fillOpacity="0.25"
                      stroke="#34d399"
                      strokeWidth="2"
                    />
                    <text x="0" y="4" fill="#34d399" fontSize="10" textAnchor="middle">
                      s = {(2 * probeOuterR).toFixed(2)}
                    </text>
                  </>
                )}
              </g>
            </svg>
          </div>

          <div className="text-[11px] text-slate-400 mt-2 bg-slate-900/80 p-2.5 rounded border border-slate-800">
            <p>
              <strong>{isTr ? 'Kesit Formülü:' : 'Cross-Section:'}</strong>{' '}
              <span className="font-mono text-slate-200">{config.crossSectionAreaLatex}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Discrete Cylinder Slices Overview */}
      <div className="mt-6 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <h3 className="text-xs font-bold text-emerald-400 mb-2">
          {isTr ? `Riemann Silindirik Dilimleri (N = ${state.numSlices})` : `Riemann Cylindrical Slices (N = ${state.numSlices})`}
        </h3>
        <div className="overflow-x-auto">
          <div className="flex gap-2 min-w-[500px] py-1">
            {state.slices.map((slice) => {
              const heightPct = Math.min(100, Math.max(15, (slice.crossArea / (state.activeSliceArea || 1)) * 40));
              return (
                <div
                  key={slice.index}
                  className="flex-1 bg-slate-900/90 border border-slate-800 rounded p-2 text-center flex flex-col justify-end"
                  style={{ minHeight: '80px' }}
                >
                  <div
                    className="w-full bg-emerald-500/30 border-t-2 border-emerald-400 rounded-sm mb-1"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-[9px] font-mono text-slate-400 block">
                    #{slice.index}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-slate-200 block">
                    ΔV: {slice.sliceVolume.toFixed(3)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Primary Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <span className="text-xs font-medium text-slate-400 block mb-1">
            {isTr ? 'Analitik Kesin Hacim' : 'Exact Analytical Volume'}
          </span>
          <span className="text-xl font-bold font-mono text-emerald-400">
            {state.analyticalVolume.toFixed(6)}
          </span>
          <span className="text-[10px] text-slate-500 block mt-1">
            ∫ A(x) dx
          </span>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <span className="text-xs font-medium text-slate-400 block mb-1">
            {isTr ? 'Simpson Sayısal Hacmi' : 'Simpson Numerical Volume'}
          </span>
          <span className="text-xl font-bold font-mono text-blue-400">
            {state.numericalVolume.toFixed(6)}
          </span>
          <span className="text-[10px] text-slate-500 block mt-1">
            n = 200 kompozit kural
          </span>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <span className="text-xs font-medium text-slate-400 block mb-1">
            {isTr ? `Riemann Toplamı (N=${state.numSlices})` : `Riemann Sum (N=${state.numSlices})`}
          </span>
          <span className="text-xl font-bold font-mono text-amber-400">
            {state.riemannSumVolume.toFixed(6)}
          </span>
          <span className="text-[10px] text-slate-500 block mt-1">
            Σ A(x_i*) Δx
          </span>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <span className="text-xs font-medium text-slate-400 block mb-1">
            {isTr ? 'Bağıl Hata Payı' : 'Relative Error'}
          </span>
          <span className="text-xl font-bold font-mono text-rose-400">
            %{state.relativeErrorPercent.toFixed(3)}
          </span>
          <span className="text-[10px] text-slate-500 block mt-1">
            |V_r - V_e| / V_e
          </span>
        </div>
      </div>
    </div>
  );
}
