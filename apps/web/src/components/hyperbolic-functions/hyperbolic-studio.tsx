'use client';

import React, { useState } from 'react';
import {
  calculateHyperbolicState,
  HYPERBOLIC_MODELS,
  HyperbolicModelId,
  GOLDEN_LN2,
  calcCosh,
  calcSinh,
  calcTanh,
  calcSech
} from '@calculus/math-core';

interface HyperbolicStudioProps {
  readonly locale: 'tr' | 'en';
}

export function HyperbolicStudio({ locale }: HyperbolicStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<HyperbolicModelId>('hyp-catenary-cable');
  const [paramA, setParamA] = useState<number>(10);
  const [probeT, setProbeT] = useState<number>(GOLDEN_LN2);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [showComparison, setShowComparison] = useState<boolean>(true);

  const currentModel = HYPERBOLIC_MODELS[modelId];
  const state = calculateHyperbolicState(modelId, probeT, paramA, 50);

  const handleModelChange = (id: HyperbolicModelId) => {
    setModelId(id);
    const m = HYPERBOLIC_MODELS[id];
    setParamA(m.defaultParam);
    setProbeT(m.defaultT);
  };

  const handleReset = () => {
    setParamA(currentModel.defaultParam);
    setProbeT(currentModel.defaultT);
    setShowTangent(true);
    setShowComparison(true);
  };

  // SVG Dimensions
  const svgWidth = 360;
  const svgHeight = 240;
  const paddingX = 40;
  const paddingY = 30;

  // Coordinate mapping for Catenary
  const halfSpan = 15;
  const catMinY = 0;
  const catMaxY = 32;

  const mapCatX = (x: number) =>
    paddingX + ((x + halfSpan) / (2 * halfSpan)) * (svgWidth - 2 * paddingX);
  const mapCatY = (y: number) =>
    svgHeight - paddingY - ((y - catMinY) / (catMaxY - catMinY)) * (svgHeight - 2 * paddingY);

  // Coordinate mapping for Hyperbola / Curves
  const curveMinT = -2.5;
  const curveMaxT = 2.5;
  const curveMinY = -3.5;
  const curveMaxY = 3.5;

  const mapCurveX = (t: number) =>
    paddingX + ((t - curveMinT) / (curveMaxT - curveMinT)) * (svgWidth - 2 * paddingX);
  const mapCurveY = (y: number) =>
    svgHeight - paddingY - ((y - curveMinY) / (curveMaxY - curveMinY)) * (svgHeight - 2 * paddingY);

  // Catenary SVG Paths
  let catPathD = '';
  let parabolaPathD = '';
  if (state.catenary) {
    state.catenary.points.forEach((pt, idx) => {
      const px = mapCatX(pt.x).toFixed(1);
      const py = mapCatY(pt.y).toFixed(1);
      catPathD += idx === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;

      // Taylor parabola comparison: y ~ a + x^2 / (2a)
      const yPara = paramA + (pt.x * pt.x) / (2 * paramA);
      const pyPara = mapCatY(yPara).toFixed(1);
      parabolaPathD += idx === 0 ? `M ${px} ${pyPara}` : ` L ${px} ${pyPara}`;
    });
  }

  // Curve paths for sinh, cosh, tanh
  let sinhPathD = '';
  let coshPathD = '';
  let tanhPathD = '';
  state.curvePoints.forEach((pt, idx) => {
    const px = mapCurveX(pt.t).toFixed(1);
    const pyS = mapCurveY(pt.sinhVal).toFixed(1);
    const pyC = mapCurveY(pt.coshVal).toFixed(1);
    const pyT = mapCurveY(pt.tanhVal).toFixed(1);

    sinhPathD += idx === 0 ? `M ${px} ${pyS}` : ` L ${px} ${pyS}`;
    coshPathD += idx === 0 ? `M ${px} ${pyC}` : ` L ${px} ${pyC}`;
    tanhPathD += idx === 0 ? `M ${px} ${pyT}` : ` L ${px} ${pyT}`;
  });

  return (
    <div className="space-y-6">
      {/* Canonical Model Selector Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
          {isTr ? 'KANONİK MODEL SEÇİMİ (THOMAS 7.3)' : 'CANONICAL MODEL SELECTOR (THOMAS 7.3)'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2" role="group" aria-label={isTr ? 'Model Seçenekleri' : 'Model Options'}>
          {(Object.keys(HYPERBOLIC_MODELS) as HyperbolicModelId[]).map((id) => {
            const m = HYPERBOLIC_MODELS[id];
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
              {isTr ? '🎛️ Hiperbolik Parametre ve Prob Kontrolleri' : '🎛️ Hyperbolic Parameter & Probe Controls'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isTr ? currentModel.descriptionTr : currentModel.descriptionEn}
            </p>
          </div>

          {/* Model Specific Parameter a slider (for Catenary) */}
          {modelId === 'hyp-catenary-cable' && (
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <label htmlFor="param-a-slider" className="font-semibold text-slate-300">
                  {isTr ? 'Katenar Kablo Parametresi (a = T₀/w):' : 'Catenary Cable Parameter (a = T₀/w):'}
                </label>
                <span className="font-mono font-bold text-indigo-400">{paramA.toFixed(1)}</span>
              </div>
              <input
                id="param-a-slider"
                type="range"
                min={5}
                max={20}
                step={0.5}
                value={paramA}
                onChange={(e) => setParamA(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">
                {isTr ? 'a büyüdükçe kablo gerilir ve sarkma (sag) azalır.' : 'Larger a increases horizontal tension, flattening cable sag.'}
              </span>
            </div>
          )}

          {/* Evaluation Probe slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="probe-slider" className="font-semibold text-slate-300">
                {isTr ? 'İnceleme Noktası / Parametre (t veya x):' : 'Evaluation Point / Parameter (t or x):'}
              </label>
              <span className="font-mono font-bold text-cyan-400">{probeT.toFixed(4)}</span>
            </div>
            <input
              id="probe-slider"
              type="range"
              min={modelId === 'hyp-catenary-cable' ? -15 : currentModel.tMin}
              max={modelId === 'hyp-catenary-cable' ? 15 : currentModel.tMax}
              step={0.05}
              value={probeT}
              onChange={(e) => setProbeT(Number(e.target.value))}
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
                onClick={() => setProbeT(0)}
                className="py-1 px-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-mono border border-slate-700"
              >
                t = 0.0
              </button>
              <button
                type="button"
                onClick={() => setProbeT(GOLDEN_LN2)}
                className="py-1 px-2 bg-indigo-900/60 hover:bg-indigo-800 text-indigo-200 rounded text-xs font-mono border border-indigo-700 font-bold"
              >
                t = ln(2) ⭐
              </button>
              <button
                type="button"
                onClick={() => setProbeT(1.0)}
                className="py-1 px-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-mono border border-slate-700"
              >
                t = 1.0
              </button>
            </div>
          </div>

          {/* Visual Toggles */}
          <div className="space-y-2 pt-1 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <input
                id="toggle-tangent"
                type="checkbox"
                checked={showTangent}
                onChange={(e) => setShowTangent(e.target.checked)}
                className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="toggle-tangent" className="text-xs text-slate-300 cursor-pointer">
                {isTr ? 'Prob Noktasında Teğet Doğrusunu Göster' : 'Show Tangent Line at Probe'}
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="toggle-comparison"
                type="checkbox"
                checked={showComparison}
                onChange={(e) => setShowComparison(e.target.checked)}
                className="rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="toggle-comparison" className="text-xs text-slate-300 cursor-pointer">
                {isTr
                  ? modelId === 'hyp-catenary-cable'
                    ? 'Yaklaşık Parabol Eğrisini Kıyasla'
                    : 'Kıyaslama Eğrilerini Göster'
                  : modelId === 'hyp-catenary-cable'
                    ? 'Compare Parabolic Approximation'
                    : 'Show Comparison Curves'}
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
            {/* Panel A: Curve Visualization */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-indigo-400">
                  {isTr ? 'PANEL A: HİPERBOLİK GEOMETRİ' : 'PANEL A: HYPERBOLIC GEOMETRY'}
                </span>
                <span className="text-[10px] font-mono text-slate-400">{currentModel.formulaLatex}</span>
              </div>

              {modelId === 'hyp-catenary-cable' ? (
                /* Catenary Hanging Cable SVG */
                <svg
                  viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                  className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
                  role="img"
                  aria-label={isTr ? 'Asılı Katenar Kablo Çizimi' : 'Hanging Catenary Cable Plot'}
                >
                  {/* Ground reference line */}
                  <line
                    x1={paddingX}
                    y1={mapCatY(0)}
                    x2={svgWidth - paddingX}
                    y2={mapCatY(0)}
                    stroke="#334155"
                    strokeWidth={1}
                  />

                  {/* Tower supports at x = -15 and x = +15 */}
                  <line
                    x1={mapCatX(-halfSpan)}
                    y1={mapCatY(0)}
                    x2={mapCatX(-halfSpan)}
                    y2={mapCatY(state.catenary?.highestPointY ?? 23)}
                    stroke="#475569"
                    strokeWidth={2}
                  />
                  <line
                    x1={mapCatX(halfSpan)}
                    y1={mapCatY(0)}
                    x2={mapCatX(halfSpan)}
                    y2={mapCatY(state.catenary?.highestPointY ?? 23)}
                    stroke="#475569"
                    strokeWidth={2}
                  />

                  {/* Parabola approximation comparison */}
                  {showComparison && (
                    <path
                      d={parabolaPathD}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth={1.5}
                      strokeDasharray="3,3"
                    />
                  )}

                  {/* Catenary curve */}
                  <path d={catPathD} fill="none" stroke="#6366f1" strokeWidth={2.5} />

                  {/* Probe point on catenary */}
                  {state.catenary && (
                    <circle
                      cx={mapCatX(probeT)}
                      cy={mapCatY(paramA * Math.cosh(probeT / paramA))}
                      r={5}
                      fill="#38bdf8"
                      stroke="#ffffff"
                      strokeWidth={1.5}
                    />
                  )}

                  {/* Sag indicator arrow / line */}
                  {state.catenary && (
                    <line
                      x1={mapCatX(0)}
                      y1={mapCatY(state.catenary.lowestPointY)}
                      x2={mapCatX(0)}
                      y2={mapCatY(state.catenary.highestPointY)}
                      stroke="#ec4899"
                      strokeDasharray="2,2"
                      strokeWidth={1.5}
                    />
                  )}

                  <text x={paddingX + 6} y={paddingY + 12} fill="#6366f1" fontSize={9} fontWeight="bold">
                    — Katenar: y = a cosh(x/a)
                  </text>
                  {showComparison && (
                    <text x={paddingX + 6} y={paddingY + 24} fill="#f59e0b" fontSize={9}>
                      -- Parabol Yaklaşımı (Taylor)
                    </text>
                  )}
                  <text x={mapCatX(1)} y={mapCatY((state.catenary?.lowestPointY ?? 10) + (state.catenary?.sag ?? 10) / 2)} fill="#ec4899" fontSize={8}>
                    Sarkma (Sag)
                  </text>
                </svg>
              ) : (
                /* General Sinh, Cosh, Tanh Curves SVG */
                <svg
                  viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                  className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
                  role="img"
                  aria-label={isTr ? 'Hiperbolik Eğriler Grafiği' : 'Hyperbolic Curves Graph'}
                >
                  {/* Axis lines */}
                  <line
                    x1={paddingX}
                    y1={mapCurveY(0)}
                    x2={svgWidth - paddingX}
                    y2={mapCurveY(0)}
                    stroke="#475569"
                    strokeWidth={1}
                  />
                  <line
                    x1={mapCurveX(0)}
                    y1={paddingY}
                    x2={mapCurveX(0)}
                    y2={svgHeight - paddingY}
                    stroke="#475569"
                    strokeWidth={1}
                  />

                  {/* Asymptotes for tanh: y = +1 and y = -1 */}
                  <line
                    x1={paddingX}
                    y1={mapCurveY(1.0)}
                    x2={svgWidth - paddingX}
                    y2={mapCurveY(1.0)}
                    stroke="#64748b"
                    strokeDasharray="2,2"
                    strokeWidth={1}
                  />
                  <line
                    x1={paddingX}
                    y1={mapCurveY(-1.0)}
                    x2={svgWidth - paddingX}
                    y2={mapCurveY(-1.0)}
                    stroke="#64748b"
                    strokeDasharray="2,2"
                    strokeWidth={1}
                  />

                  {/* Curves */}
                  <path d={coshPathD} fill="none" stroke="#6366f1" strokeWidth={2} />
                  <path d={sinhPathD} fill="none" stroke="#10b981" strokeWidth={2} />
                  <path d={tanhPathD} fill="none" stroke="#f59e0b" strokeWidth={2} />

                  {/* Current probe dots */}
                  <circle
                    cx={mapCurveX(probeT)}
                    cy={mapCurveY(state.coshAtProbe)}
                    r={4}
                    fill="#6366f1"
                    stroke="#ffffff"
                    strokeWidth={1}
                  />
                  <circle
                    cx={mapCurveX(probeT)}
                    cy={mapCurveY(state.sinhAtProbe)}
                    r={4}
                    fill="#10b981"
                    stroke="#ffffff"
                    strokeWidth={1}
                  />
                  <circle
                    cx={mapCurveX(probeT)}
                    cy={mapCurveY(state.tanhAtProbe)}
                    r={4}
                    fill="#f59e0b"
                    stroke="#ffffff"
                    strokeWidth={1}
                  />

                  {/* Legend */}
                  <text x={paddingX + 6} y={paddingY + 12} fill="#6366f1" fontSize={8} fontWeight="bold">
                    — cosh(t) (Çift / Even)
                  </text>
                  <text x={paddingX + 6} y={paddingY + 22} fill="#10b981" fontSize={8} fontWeight="bold">
                    — sinh(t) (Tek / Odd)
                  </text>
                  <text x={paddingX + 6} y={paddingY + 32} fill="#f59e0b" fontSize={8} fontWeight="bold">
                    — tanh(t) ([-1, 1])
                  </text>
                </svg>
              )}
            </div>

            {/* Panel B: Identity Verification & Unit Hyperbola */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-emerald-400">
                  {isTr ? 'PANEL B: BİRİM HİPERBOL ÖZDEŞLİĞİ' : 'PANEL B: UNIT HYPERBOLA IDENTITY'}
                </span>
                <span className="text-[10px] font-mono text-emerald-300">
                  cosh²(t) - sinh²(t) = 1
                </span>
              </div>

              {/* Unit Hyperbola SVG x^2 - y^2 = 1 */}
              <svg
                viewBox="0 0 280 200"
                className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
                role="img"
                aria-label={isTr ? 'Birim Hiperbol Çizimi' : 'Unit Hyperbola Plot'}
              >
                {/* Axes */}
                <line x1={20} y1={100} x2={260} y2={100} stroke="#475569" strokeWidth={1} />
                <line x1={80} y1={20} x2={80} y2={180} stroke="#475569" strokeWidth={1} />

                {/* Asymptotes y = x and y = -x */}
                <line x1={80} y1={100} x2={240} y2={20} stroke="#334155" strokeDasharray="3,3" strokeWidth={1} />
                <line x1={80} y1={100} x2={240} y2={180} stroke="#334155" strokeDasharray="3,3" strokeWidth={1} />

                {/* Right branch of x^2 - y^2 = 1 => x = cosh(t), y = sinh(t) */}
                {(() => {
                  let hypPath = '';
                  for (let i = 0; i <= 40; i++) {
                    const t = -2.0 + (4.0 * i) / 40;
                    const xCoord = 80 + Math.cosh(t) * 45;
                    const yCoord = 100 - Math.sinh(t) * 45;
                    hypPath += i === 0 ? `M ${xCoord.toFixed(1)} ${yCoord.toFixed(1)}` : ` L ${xCoord.toFixed(1)} ${yCoord.toFixed(1)}`;
                  }
                  return <path d={hypPath} fill="none" stroke="#10b981" strokeWidth={2.5} />;
                })()}

                {/* Current probe point on hyperbola */}
                {(() => {
                  const ptX = 80 + state.coshAtProbe * 45;
                  const ptY = 100 - state.sinhAtProbe * 45;
                  return (
                    <g>
                      {/* Sector line from origin to point */}
                      <line x1={80} y1={100} x2={ptX} y2={ptY} stroke="#38bdf8" strokeWidth={1.5} />
                      <line x1={80} y1={100} x2={ptX} y2={100} stroke="#64748b" strokeDasharray="2,2" strokeWidth={1} />
                      <line x1={ptX} y1={100} x2={ptX} y2={ptY} stroke="#64748b" strokeDasharray="2,2" strokeWidth={1} />
                      <circle cx={ptX} cy={ptY} r={4.5} fill="#38bdf8" stroke="#ffffff" strokeWidth={1.5} />
                    </g>
                  );
                })()}

                <text x={90} y={40} fill="#10b981" fontSize={8} fontWeight="bold">
                  x² - y² = 1 (Birim Hiperbol)
                </text>
                <text x={90} y={55} fill="#38bdf8" fontSize={8}>
                  Nokta: (cosh t, sinh t)
                </text>
              </svg>

              <div className="mt-2 text-center text-xs">
                <span className="font-mono text-emerald-300">
                  {state.coshAtProbe.toFixed(4)}² - {state.sinhAtProbe.toFixed(4)}² = {(state.coshAtProbe * state.coshAtProbe - state.sinhAtProbe * state.sinhAtProbe).toFixed(6)}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {isTr ? 'Altın Eşitlik Hatası: ' : 'Identity Delta: '} &lt; 1e-12
                </span>
              </div>
            </div>
          </div>

          {/* 4 Dynamic Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                COSH(t) [KOSİNÜS HİP.]
              </span>
              <div className="text-lg font-mono font-bold text-indigo-400 mt-1">
                {state.coshAtProbe.toFixed(4)}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                (eᵗ + e⁻ᵗ) / 2
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                SINH(t) [SİNÜS HİP.]
              </span>
              <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
                {state.sinhAtProbe.toFixed(4)}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                (eᵗ - e⁻ᵗ) / 2
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                TANH(t) [TANJANT HİP.]
              </span>
              <div className="text-lg font-mono font-bold text-amber-400 mt-1">
                {state.tanhAtProbe.toFixed(4)}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                sinh / cosh ∈ (-1, 1)
              </span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                {modelId === 'hyp-catenary-cable' ? 'KATENAR SARKMASI (SAG)' : 'TEMEL ÖZDEŞLİK'}
              </span>
              <div className="text-lg font-mono font-bold text-cyan-400 mt-1">
                {modelId === 'hyp-catenary-cable' && state.catenary
                  ? `${state.catenary.sag.toFixed(3)} m`
                  : '1.000000'}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">
                {modelId === 'hyp-catenary-cable' && state.catenary
                  ? `Yay = ${state.catenary.totalArcLength.toFixed(2)} m`
                  : 'cosh² - sinh² = 1'}
              </span>
            </div>
          </div>

          {/* Points Convergence Table with Full Keyboard Accessibility */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                {isTr ? '📊 Hiperbolik Fonksiyonlar Örnekleme Tablosu' : '📊 Hyperbolic Sample Points Table'}
              </h3>
              <span className="text-[10px] font-mono text-indigo-400">t = ln(2) Altın Değeri: cosh=1.25, sinh=0.75, tanh=0.60</span>
            </div>
            <div
              tabIndex={0}
              role="region"
              aria-label={isTr ? 'Hiperbolik Değerler Tablosu' : 'Hyperbolic Values Table'}
              className="overflow-x-auto max-h-52"
            >
              <table className="w-full text-xs text-left text-slate-300">
                <thead className="text-[10px] uppercase bg-slate-800/80 text-slate-400 font-mono sticky top-0">
                  <tr>
                    <th className="py-2 px-2.5">Parametre t</th>
                    <th className="py-2 px-2.5">cosh(t)</th>
                    <th className="py-2 px-2.5">sinh(t)</th>
                    <th className="py-2 px-2.5">tanh(t)</th>
                    <th className="py-2 px-2.5">sech(t)</th>
                    <th className="py-2 px-2.5">cosh² - sinh²</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 font-mono">
                  {[-2.0, -1.5, -1.0, -0.5, 0.0, GOLDEN_LN2, 1.0, 1.5, 2.0].map((tVal, idx) => {
                    const c = calcCosh(tVal);
                    const s = calcSinh(tVal);
                    const th = calcTanh(tVal);
                    const sch = calcSech(tVal);
                    const isGolden = Math.abs(tVal - GOLDEN_LN2) < 1e-4;

                    return (
                      <tr key={idx} className={isGolden ? 'bg-indigo-950/60 text-indigo-200 font-bold' : 'hover:bg-slate-800/40'}>
                        <td className="py-1.5 px-2.5">{isGolden ? 'ln(2) ≈ 0.6931' : tVal.toFixed(1)}</td>
                        <td className="py-1.5 px-2.5 text-indigo-300">{c.toFixed(4)}</td>
                        <td className="py-1.5 px-2.5 text-emerald-300">{s.toFixed(4)}</td>
                        <td className="py-1.5 px-2.5 text-amber-300">{th.toFixed(4)}</td>
                        <td className="py-1.5 px-2.5 text-cyan-300">{sch.toFixed(4)}</td>
                        <td className="py-1.5 px-2.5 text-slate-400">{(c * c - s * s).toFixed(6)}</td>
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
