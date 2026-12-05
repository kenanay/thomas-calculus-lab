'use client';

import React, { useState } from 'react';
import {
  NUMERICAL_INTEGRATION_MODELS,
  calculateNumericalIntegrationState,
  generateVisualGeometry,
  type NumericalIntegrationModelId
} from '@calculus/math-core';

interface NumericalIntegrationStudioProps {
  locale: 'tr' | 'en';
}

export function NumericalIntegrationStudio({ locale }: NumericalIntegrationStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<NumericalIntegrationModelId>('reciprocal-function');
  const currentModel = NUMERICAL_INTEGRATION_MODELS[modelId];

  const [a, setA] = useState<number>(currentModel.defaultA);
  const [b, setB] = useState<number>(currentModel.defaultB);
  const [n, setN] = useState<number>(currentModel.defaultN);
  const [selectedMethod, setSelectedMethod] = useState<'trapezoid' | 'simpson' | 'midpoint' | 'all'>('all');

  const state = calculateNumericalIntegrationState(modelId, a, b, n);
  const geom = generateVisualGeometry(modelId, a, b, n);

  const handleModelChange = (newId: NumericalIntegrationModelId) => {
    setModelId(newId);
    const m = NUMERICAL_INTEGRATION_MODELS[newId];
    setA(m.defaultA);
    setB(m.defaultB);
    setN(m.defaultN);
  };

  const handleReset = () => {
    setA(currentModel.defaultA);
    setB(currentModel.defaultB);
    setN(currentModel.defaultN);
  };

  // SVG coordinate transformation
  const svgWidth = 640;
  const svgHeight = 280;
  const padding = { top: 20, right: 30, bottom: 40, left: 55 };
  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  const toSvgX = (xVal: number) => {
    return padding.left + ((xVal - a) / (b - a)) * plotWidth;
  };

  const toSvgY = (yVal: number) => {
    const range = geom.maxY - geom.minY || 1;
    return padding.top + plotHeight - ((yVal - geom.minY) / range) * plotHeight;
  };

  // Build SVG path string for the true function curve
  const curvePath = geom.curvePoints.reduce((acc, pt, idx) => {
    const sx = toSvgX(pt.x);
    const sy = toSvgY(pt.y);
    return idx === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
  }, '');

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="num-integ-studio-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? 'İNTERAKTİF SAYISAL KUADRATÜR STÜDYOSU' : 'INTERACTIVE NUMERICAL QUADRATURE STUDIO'}
          </span>
          <h2 id="num-integ-studio-title" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Trapez ve Simpson Yöntemleri: Alan Yaklaşımı ve Hata Yakınsaması'
              : 'Trapezoidal & Simpson Rules: Area Approximation & Error Convergence'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr ? currentModel.descriptionTr : currentModel.descriptionEn}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors focus:ring-2 focus:ring-cyan-500 focus:outline-none"
        >
          {isTr ? '↻ Varsayılanlara Sıfırla' : '↻ Reset to Defaults'}
        </button>
      </div>

      {/* Model Selector Tabs */}
      <div
        role="tablist"
        aria-label={isTr ? 'Kanonik İntegral Modelleri' : 'Canonical Integral Models'}
        className="flex gap-2 border-b border-slate-800 mb-6 overflow-x-auto pb-1"
      >
        {Object.values(NUMERICAL_INTEGRATION_MODELS).map((m) => {
          const isSelected = modelId === m.id;
          return (
            <button
              key={m.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              id={`model-tab-${m.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => handleModelChange(m.id)}
              className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 whitespace-nowrap focus:outline-none focus:ring-1 focus:ring-cyan-400 ${
                isSelected
                  ? 'text-cyan-400 border-cyan-400 bg-slate-800/60'
                  : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/30'
              }`}
            >
              {isTr ? m.nameTr : m.nameEn}
            </button>
          );
        })}
      </div>

      {/* Controls: Method selection and subintervals slider */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Alt Aralık Sayısı (n - çift tamsayı):' : 'Subintervals (n - even integer):'}
            </span>
            <span className="font-mono text-cyan-300 font-bold text-sm">{n}</span>
          </div>
          <input
            id="subintervals-slider"
            type="range"
            min={2}
            max={32}
            step={2}
            value={n}
            onChange={(e) => setN(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'Alt aralık sayısı sürgüsü' : 'Subintervals count slider'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>n = 2</span>
            <span>h = {((b - a) / n).toFixed(4)}</span>
            <span>n = 32</span>
          </div>
        </div>

        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60">
          <span className="text-xs font-semibold text-slate-300 block mb-2">
            {isTr ? 'Görselleştirilecek Kuadratür Katmanı:' : 'Visualized Quadrature Layer:'}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setSelectedMethod('all')}
              className={`py-1 px-2 text-xs font-medium rounded border transition-colors ${
                selectedMethod === 'all'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
            >
              {isTr ? 'Tümü (Karşılaştır)' : 'All (Compare)'}
            </button>
            <button
              type="button"
              onClick={() => setSelectedMethod('trapezoid')}
              className={`py-1 px-2 text-xs font-medium rounded border transition-colors ${
                selectedMethod === 'trapezoid'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
            >
              {isTr ? 'Trapez T_n' : 'Trapezoid T_n'}
            </button>
            <button
              type="button"
              onClick={() => setSelectedMethod('simpson')}
              className={`py-1 px-2 text-xs font-medium rounded border transition-colors ${
                selectedMethod === 'simpson'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
            >
              {isTr ? 'Simpson S_n' : 'Simpson S_n'}
            </button>
            <button
              type="button"
              onClick={() => setSelectedMethod('midpoint')}
              className={`py-1 px-2 text-xs font-medium rounded border transition-colors ${
                selectedMethod === 'midpoint'
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
            >
              {isTr ? 'Orta Nokta M_n' : 'Midpoint M_n'}
            </button>
          </div>
        </div>

        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60 flex flex-col justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-mono block">
              {isTr ? 'ANALİTİK REFERANS DEĞER' : 'ANALYTIC REFERENCE VALUE'}
            </span>
            <div className="text-xl font-bold font-mono text-cyan-300 mt-1">
              {state.exactValue.toFixed(6)}
            </div>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
            {currentModel.formulaLatex}
          </span>
        </div>
      </div>

      {/* Dynamic SVG Plot */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6">
        <div className="flex justify-between items-center mb-2 px-1 text-xs text-slate-400">
          <span className="font-semibold">{isTr ? 'Kuadratür Alan Dilimleri & Fonksiyon Grafiği' : 'Quadrature Strips & Function Curve'}</span>
          <span className="font-mono text-[11px] text-slate-500">[a, b] = [{a.toFixed(2)}, {b.toFixed(2)}], n = {n}</span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto min-w-[560px] max-h-[340px]"
            role="img"
            aria-label={isTr ? 'Sayısal integrasyon geometrik grafiği' : 'Numerical integration geometric plot'}
          >
            {/* Background Grid */}
            <line
              x1={padding.left}
              y1={toSvgY(0)}
              x2={padding.left + plotWidth}
              y2={toSvgY(0)}
              stroke="#334155"
              strokeWidth="1.5"
            />
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={padding.top + plotHeight}
              stroke="#334155"
              strokeWidth="1.5"
            />

            {/* Trapezoid visual polygons */}
            {(selectedMethod === 'trapezoid' || selectedMethod === 'all') &&
              geom.trapezoids.map((trap) => {
                const sx0 = toSvgX(trap.x0);
                const sx1 = toSvgX(trap.x1);
                const sy0 = toSvgY(trap.y0);
                const sy1 = toSvgY(trap.y1);
                const sBase = toSvgY(0);
                const points = `${sx0},${sBase} ${sx0},${sy0} ${sx1},${sy1} ${sx1},${sBase}`;
                return (
                  <polygon
                    key={`trap-${trap.index}`}
                    points={points}
                    fill="rgba(245, 158, 11, 0.15)"
                    stroke="#f59e0b"
                    strokeWidth="1"
                    strokeDasharray={selectedMethod === 'all' ? '2,2' : undefined}
                  />
                );
              })}

            {/* Simpson parabolic strips */}
            {(selectedMethod === 'simpson' || selectedMethod === 'all') &&
              geom.parabolicStrips.map((strip) => {
                const sxStart = toSvgX(strip.xStart);
                const sxEnd = toSvgX(strip.xEnd);
                const sBase = toSvgY(0);

                let d = `M ${sxStart} ${sBase}`;
                strip.arcPoints.forEach((pt) => {
                  d += ` L ${toSvgX(pt.x)} ${toSvgY(pt.y)}`;
                });
                d += ` L ${sxEnd} ${sBase} Z`;

                return (
                  <path
                    key={`strip-${strip.index}`}
                    d={d}
                    fill={selectedMethod === 'simpson' ? 'rgba(16, 185, 129, 0.25)' : 'none'}
                    stroke="#10b981"
                    strokeWidth="1.5"
                  />
                );
              })}

            {/* True function curve */}
            <path
              d={curvePath}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />

            {/* X-axis partition markers */}
            {geom.trapezoids.map((t, idx) => (
              <g key={`x-marker-${idx}`}>
                <line
                  x1={toSvgX(t.x0)}
                  y1={toSvgY(0)}
                  x2={toSvgX(t.x0)}
                  y2={toSvgY(t.y0)}
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="3,3"
                />
                <circle
                  cx={toSvgX(t.x0)}
                  cy={toSvgY(t.y0)}
                  r="3"
                  fill="#38bdf8"
                />
              </g>
            ))}
            {/* Last point */}
            <circle
              cx={toSvgX(b)}
              cy={toSvgY(evaluateNumericalIntegrand(modelId, b))}
              r="3"
              fill="#38bdf8"
            />

            {/* Axis Labels */}
            <text
              x={padding.left}
              y={svgHeight - 10}
              fill="#94a3b8"
              fontSize="11"
              fontFamily="monospace"
              textAnchor="middle"
            >
              x₀={a.toFixed(2)}
            </text>
            <text
              x={padding.left + plotWidth}
              y={svgHeight - 10}
              fill="#94a3b8"
              fontSize="11"
              fontFamily="monospace"
              textAnchor="middle"
            >
              x_n={b.toFixed(2)}
            </text>
            <text
              x={15}
              y={toSvgY(geom.maxY)}
              fill="#94a3b8"
              fontSize="11"
              fontFamily="monospace"
            >
              {geom.maxY.toFixed(2)}
            </text>
            <text
              x={15}
              y={toSvgY(0)}
              fill="#94a3b8"
              fontSize="11"
              fontFamily="monospace"
            >
              0
            </text>
          </svg>
        </div>
      </div>

      {/* Metric Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] text-amber-400 font-mono uppercase font-bold">
              {isTr ? 'TRAPEZ KURALI (T_n)' : 'TRAPEZOIDAL RULE (T_n)'}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">O(h²)</span>
          </div>
          <div className="text-xl font-bold font-mono text-amber-300">
            {state.trapezoid.value.toFixed(6)}
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
            <span>
              {isTr ? 'Hata:' : 'Error:'}{' '}
              {state.trapezoid.error < 1e-4 ? '< 10⁻⁴' : state.trapezoid.error.toExponential(2)}
            </span>
            <span>
              {isTr ? 'Sınır:' : 'Bound:'}{' '}
              {state.trapezoid.bound < 1e-4 ? '< 10⁻⁴' : state.trapezoid.bound.toExponential(2)}
            </span>
          </div>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] text-emerald-400 font-mono uppercase font-bold">
              {isTr ? 'SIMPSON 1/3 KURALI (S_n)' : 'SIMPSON\'S RULE (S_n)'}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">O(h⁴)</span>
          </div>
          <div className="text-xl font-bold font-mono text-emerald-300">
            {state.simpson.value.toFixed(6)}
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
            <span>
              {isTr ? 'Hata:' : 'Error:'}{' '}
              {state.simpson.error < 1e-4 ? '< 10⁻⁴' : state.simpson.error.toExponential(2)}
            </span>
            <span>
              {isTr ? 'Sınır:' : 'Bound:'}{' '}
              {state.simpson.bound < 1e-4 ? '< 10⁻⁴' : state.simpson.bound.toExponential(2)}
            </span>
          </div>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] text-purple-400 font-mono uppercase font-bold">
              {isTr ? 'ORTA NOKTA KURALI (M_n)' : 'MIDPOINT RULE (M_n)'}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">O(h²)</span>
          </div>
          <div className="text-xl font-bold font-mono text-purple-300">
            {state.midpoint.value.toFixed(6)}
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
            <span>
              {isTr ? 'Hata:' : 'Error:'}{' '}
              {state.midpoint.error < 1e-4 ? '< 10⁻⁴' : state.midpoint.error.toExponential(2)}
            </span>
            <span>
              {isTr ? 'Sınır:' : 'Bound:'}{' '}
              {state.midpoint.bound < 1e-4 ? '< 10⁻⁴' : state.midpoint.bound.toExponential(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Accessible Convergence Table */}
      <div className="mt-6">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
          {isTr ? 'Hata Yakınsama Tablosu (Log-Log Eğilimi)' : 'Error Convergence Table (Log-Log Slope)'}
        </h3>
        <div
          tabIndex={0}
          role="region"
          aria-label={isTr ? 'Kuadratür yakınsama hata tablosu' : 'Quadrature convergence error table'}
          className="bg-slate-950 rounded-lg border border-slate-800 overflow-x-auto"
        >
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-800/80 text-slate-300 border-b border-slate-700">
              <tr>
                <th scope="col" className="p-2.5">n</th>
                <th scope="col" className="p-2.5">h (Δx)</th>
                <th scope="col" className="p-2.5 text-amber-300">Trapez T_n</th>
                <th scope="col" className="p-2.5 text-amber-300">|E_T|</th>
                <th scope="col" className="p-2.5 text-emerald-300">Simpson S_n</th>
                <th scope="col" className="p-2.5 text-emerald-300">|E_S|</th>
                <th scope="col" className="p-2.5 text-purple-300">Orta Nokta M_n</th>
                <th scope="col" className="p-2.5 text-purple-300">|E_M|</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300">
              {state.convergenceData.map((row) => (
                <tr key={`conv-${row.n}`} className={row.n === n ? 'bg-cyan-950/30' : ''}>
                  <td className="p-2.5 font-bold text-cyan-400">{row.n}</td>
                  <td className="p-2.5 text-slate-400">{row.h.toFixed(4)}</td>
                  <td className="p-2.5">{row.trapezoidVal.toFixed(6)}</td>
                  <td className="p-2.5 text-amber-300">
                    {row.trapezoidError < 1e-4 ? '< 10⁻⁴' : row.trapezoidError.toExponential(2)}
                  </td>
                  <td className="p-2.5">{row.simpsonVal.toFixed(6)}</td>
                  <td className="p-2.5 text-emerald-300 font-bold">
                    {row.simpsonError < 1e-4 ? '< 10⁻⁴' : row.simpsonError.toExponential(2)}
                  </td>
                  <td className="p-2.5">{row.midpointVal.toFixed(6)}</td>
                  <td className="p-2.5 text-purple-300">
                    {row.midpointError < 1e-4 ? '< 10⁻⁴' : row.midpointError.toExponential(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function evaluateNumericalIntegrand(modelId: NumericalIntegrationModelId, x: number): number {
  switch (modelId) {
    case 'reciprocal-function':
      return 1 / x;
    case 'trigonometric-sine':
      return Math.sin(x);
    case 'gaussian-error':
      return Math.exp(-x * x);
    case 'cubic-polynomial-exact':
      return x * x * x - 2 * x * x + 3;
    default:
      return 0;
  }
}
