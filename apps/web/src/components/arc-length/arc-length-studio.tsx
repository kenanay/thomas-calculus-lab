'use client';

import React, { useState } from 'react';
import {
  calculateArcLengthState,
  ARC_LENGTH_MODELS,
  ArcLengthModelId,
} from '@calculus/math-core';

interface ArcLengthStudioProps {
  readonly locale: 'tr' | 'en';
}

export function ArcLengthStudio({ locale }: ArcLengthStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<ArcLengthModelId>('arc-power-three-halves');
  const currentModel = ARC_LENGTH_MODELS[modelId];

  const [a, setA] = useState<number>(currentModel.defaultA);
  const [b, setB] = useState<number>(currentModel.defaultB);
  const [probeT, setProbeT] = useState<number>(0.5);
  const [chordCountN, setChordCountN] = useState<number>(8);
  const [showDifferentialTriangle, setShowDifferentialTriangle] = useState<boolean>(true);

  const state = calculateArcLengthState(
    modelId,
    a,
    b,
    probeT,
    chordCountN
  );

  const handleModelChange = (newModelId: ArcLengthModelId) => {
    setModelId(newModelId);
    const m = ARC_LENGTH_MODELS[newModelId];
    setA(m.defaultA);
    setB(m.defaultB);
    setProbeT(Number(((m.defaultA + m.defaultB) / 2).toFixed(2)));
    setChordCountN(8);
  };

  const handleReset = () => {
    setA(currentModel.defaultA);
    setB(currentModel.defaultB);
    setProbeT(Number(((currentModel.defaultA + currentModel.defaultB) / 2).toFixed(2)));
    setChordCountN(8);
    setShowDifferentialTriangle(true);
  };

  // 2D Plot Dimensions
  const plotWidth = 340;
  const plotHeight = 240;
  const padding = 35;

  // Extents for current model
  const tMin = currentModel.minLimit;
  const tMax = currentModel.maxLimit;

  // Compute dependent range
  const samplePoints: { x: number; y: number }[] = [];
  const steps = 60;
  let minDep = Infinity;
  let maxDep = -Infinity;

  for (let i = 0; i <= steps; i++) {
    const t = tMin + (i / steps) * (tMax - tMin);
    const dep = currentModel.curveFn(t);
    minDep = Math.min(minDep, dep);
    maxDep = Math.max(maxDep, dep);

    if (currentModel.variable === 'x') {
      samplePoints.push({ x: t, y: dep });
    } else {
      samplePoints.push({ x: dep, y: t });
    }
  }

  // Bounds for X and Y in the 2D SVG
  let xRangeMin = currentModel.variable === 'x' ? tMin : Math.min(0, minDep);
  let xRangeMax = currentModel.variable === 'x' ? tMax : maxDep * 1.1;
  let yRangeMin = currentModel.variable === 'x' ? Math.min(-1.2, minDep) : tMin;
  let yRangeMax = currentModel.variable === 'x' ? Math.max(1.5, maxDep * 1.1) : tMax;

  if (modelId === 'arc-power-three-halves') {
    xRangeMin = 0;
    xRangeMax = 1.2;
    yRangeMin = -1.2;
    yRangeMax = 3.0;
  } else if (modelId === 'arc-parabola-polygon') {
    xRangeMin = 0;
    xRangeMax = 1.2;
    yRangeMin = 0;
    yRangeMax = 1.5;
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
    const t = state.a + (i / activeSteps) * (state.b - state.a);
    const dep = currentModel.curveFn(t);
    if (currentModel.variable === 'x') {
      activeCurvePoints.push({ x: t, y: dep });
    } else {
      activeCurvePoints.push({ x: dep, y: t });
    }
  }
  const activeSegmentPathD = activeCurvePoints.reduce((acc, pt, idx) => {
    const px = mapX(pt.x).toFixed(1);
    const py = mapY(pt.y).toFixed(1);
    return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
  }, '');

  // Probe Coordinates
  const probeX = currentModel.variable === 'x' ? state.probeT : state.probeDep;
  const probeY = currentModel.variable === 'x' ? state.probeDep : state.probeT;
  const probePlotX = mapX(probeX);
  const probePlotY = mapY(probeY);

  // Tangent Differential Triangle
  const dtTriangle = 0.15;
  const triX1 = probeX;
  const triY1 = probeY;
  let triX2 = probeX;
  let triY2 = probeY;
  let triX3 = probeX;
  let triY3 = probeY;

  if (currentModel.variable === 'x') {
    triX2 = probeX + dtTriangle;
    triY2 = probeY;
    triX3 = probeX + dtTriangle;
    triY3 = probeY + state.probeDerivative * dtTriangle;
  } else {
    triY2 = probeY + dtTriangle;
    triX2 = probeX;
    triY3 = probeY + dtTriangle;
    triX3 = probeX + state.probeDerivative * dtTriangle;
  }

  // Chord convergence bars (N=2, 4, 8, 16, 32)
  const previewNs = [2, 4, 8, 16, 32];
  const convergenceData = previewNs.map((nVal) => {
    const chords = calculateArcLengthState(modelId, state.a, state.b, state.probeT, nVal);
    return {
      n: nVal,
      sum: chords.chordSumLength,
      percent: Math.min(100, (chords.chordSumLength / Math.max(0.001, state.exactLength)) * 100),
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
              ? 'Çokgen Kiriş Yakınsaması & Teğetsel Diferansiyel Üçgen'
              : 'Polygonal Chord Convergence & Tangent Differential Triangle'}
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
          {(Object.keys(ARC_LENGTH_MODELS) as ArcLengthModelId[]).map((mId) => {
            const m = ARC_LENGTH_MODELS[mId];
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
            <span>{isTr ? 'Çokgen Kiriş Sayısı (N):' : 'Polygon Chords (N):'}</span>
            <span className="font-mono text-cyan-400 font-bold">{chordCountN}</span>
          </div>
          <input
            type="range"
            min={1}
            max={40}
            step={1}
            value={chordCountN}
            onChange={(e) => setChordCountN(Number(e.target.value))}
            aria-label={isTr ? 'Çokgen kiriş sayısı N' : 'Polygon chord count N'}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Prob Noktası (t):' : 'Probe Point (t):'}</span>
            <span className="font-mono text-amber-400 font-bold">{state.probeT.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={state.a}
            max={state.b}
            step={0.02}
            value={state.probeT}
            onChange={(e) => setProbeT(Number(e.target.value))}
            aria-label={isTr ? 'Prob noktası konumu' : 'Probe position'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Visualizer Panels: Left = Curve with Chords & Triangle; Right = Convergence & Calculus Invariants */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Left: 2D Curve & Inscribed Polygon Chords */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-2 px-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Eğri & Kiriş Çokgeni Yaklaşımı' : 'Curve & Inscribed Polygon Chords'}
            </span>
            <label className="flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={showDifferentialTriangle}
                onChange={(e) => setShowDifferentialTriangle(e.target.checked)}
                className="rounded accent-amber-500 cursor-pointer"
              />
              <span>{isTr ? 'Diferansiyel Üçgen' : 'Diff Triangle'}</span>
            </label>
          </div>

          <svg
            viewBox={`0 0 ${plotWidth} ${plotHeight}`}
            className="w-full h-auto max-w-[340px] bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Yay uzunluğu eğrisi ve kiriş çokgeni' : 'Arc length curve and polygon chords'}
          >
            {/* Grid & Axes */}
            <line x1={padding} y1={mapY(0)} x2={plotWidth - padding} y2={mapY(0)} stroke="#334155" strokeWidth="1" />
            <line x1={mapX(0)} y1={padding} x2={mapX(0)} y2={plotHeight - padding} stroke="#334155" strokeWidth="1" />

            {/* Inactive background curve */}
            <path d={curvePathD} fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Active Integration Curve Segment */}
            <path d={activeSegmentPathD} fill="none" stroke="#10b981" strokeWidth="3" />

            {/* Polygon Chords */}
            {state.chords.map((chord) => (
              <line
                key={`chord-${chord.index}`}
                x1={mapX(chord.xStart).toFixed(1)}
                y1={mapY(chord.yStart).toFixed(1)}
                x2={mapX(chord.xEnd).toFixed(1)}
                y2={mapY(chord.yEnd).toFixed(1)}
                stroke="#06b6d4"
                strokeWidth="2"
              />
            ))}

            {/* Chord Vertices */}
            {state.chords.map((chord) => (
              <circle
                key={`vertex-${chord.index}`}
                cx={mapX(chord.xStart).toFixed(1)}
                cy={mapY(chord.yStart).toFixed(1)}
                r={2.5}
                fill="#38bdf8"
              />
            ))}
            {state.chords.length > 0 && state.chords[state.chords.length - 1] && (
              <circle
                cx={mapX(state.chords[state.chords.length - 1]!.xEnd).toFixed(1)}
                cy={mapY(state.chords[state.chords.length - 1]!.yEnd).toFixed(1)}
                r={2.5}
                fill="#38bdf8"
              />
            )}

            {/* Differential Triangle at probe point */}
            {showDifferentialTriangle && (
              <g>
                {/* dx side */}
                <line
                  x1={mapX(triX1).toFixed(1)}
                  y1={mapY(triY1).toFixed(1)}
                  x2={mapX(triX2).toFixed(1)}
                  y2={mapY(triY2).toFixed(1)}
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeDasharray="2 2"
                />
                {/* dy side */}
                <line
                  x1={mapX(triX2).toFixed(1)}
                  y1={mapY(triY2).toFixed(1)}
                  x2={mapX(triX3).toFixed(1)}
                  y2={mapY(triY3).toFixed(1)}
                  stroke="#f87171"
                  strokeWidth="2"
                  strokeDasharray="2 2"
                />
                {/* dL hypotenuse */}
                <line
                  x1={mapX(triX1).toFixed(1)}
                  y1={mapY(triY1).toFixed(1)}
                  x2={mapX(triX3).toFixed(1)}
                  y2={mapY(triY3).toFixed(1)}
                  stroke="#fb923c"
                  strokeWidth="2.5"
                />
              </g>
            )}

            {/* Probe Point */}
            <circle cx={probePlotX.toFixed(1)} cy={probePlotY.toFixed(1)} r={5} fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />

            {/* Axis boundary labels */}
            <text x={mapX(state.a)} y={plotHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              {currentModel.variable}={state.a.toFixed(1)}
            </text>
            <text x={mapX(state.b)} y={plotHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              {currentModel.variable}={state.b.toFixed(1)}
            </text>
          </svg>

          <div className="w-full mt-3 flex justify-between text-[11px] text-slate-400 font-mono px-2">
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-1 bg-emerald-500 rounded" />
              <span>{isTr ? 'Gerçek Eğri' : 'Actual Curve'}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-3 h-1 bg-cyan-500 rounded" />
              <span>{isTr ? `Kirişler (N=${chordCountN})` : `Chords (N=${chordCountN})`}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-2.5 h-2.5 bg-amber-500 rounded-full" />
              <span>{isTr ? 'Prob' : 'Probe'}</span>
            </span>
          </div>
        </div>

        {/* Right: Convergence Graph & Calculus Proof Step */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-semibold text-slate-300">
                {isTr ? 'Riemann Kiriş Toplamı Yakınsama Tablosu' : 'Riemann Chord Sum Convergence'}
              </span>
              <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                S_N ≤ L ({isTr ? 'Alttan Yakınsama' : 'Lower Bound'})
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {convergenceData.map((item) => {
                const isActiveN = item.n === chordCountN;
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
              {isTr ? 'Diferansiyel Eleman & Pisagor Kanıtı' : 'Differential Element & Proof'}
            </div>
            <div className="font-mono text-slate-200 text-xs mb-1">
              dL = √(dx² + dy²) = √(1 + [f&apos;(x)]²) dx
            </div>
            <div className="text-[11px] text-slate-400 leading-relaxed">
              {isTr
                ? 'Ortalama Değer Teoremi gereği her kiriş üzerinde dy = f\'(c_k) dx olur. Limit N → ∞ durumunda kiriş toplamı tam yay integrali L\'ye eşitlenir.'
                : 'By the Mean Value Theorem, dy = f\'(c_k) dx on each chord. As N → ∞, the chord sum strictly converges to the arc length integral L.'}
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Kesin Yay Uzunluğu (L)' : 'Exact Arc Length (L)'}</div>
          <div className="font-mono text-base font-bold text-emerald-400">
            {state.exactLength.toFixed(6)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            {modelId === 'arc-power-three-halves' && state.a === 0 && state.b === 1 ? '13/6 (Altın Durum)' : '∫ √(1+(f\')²) dt'}
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? `Kiriş Toplamı (S_${chordCountN})` : `Chord Sum (S_${chordCountN})`}</div>
          <div className="font-mono text-base font-bold text-cyan-400">
            {state.chordSumLength.toFixed(6)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            ∑ √((Δx)² + (Δy)²)
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Yaklaşım Hatası (|L - S_N|)' : 'Approximation Deficit'}</div>
          <div className="font-mono text-base font-bold text-rose-400">
            {state.chordError.toExponential(3)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            S_N ≤ L ({isTr ? 'alttan açık' : 'underestimation'})
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Prob Teğet Eğimi & dL' : 'Probe Slope & dL'}</div>
          <div className="font-mono text-base font-bold text-amber-400">
            f&apos; = {state.probeDerivative.toFixed(3)}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            √(1+(f&apos;)²) = {state.probeIntegrand.toFixed(3)}
          </div>
        </div>
      </div>
    </div>
  );
}
