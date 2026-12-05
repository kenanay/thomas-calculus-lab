'use client';

import React, { useState } from 'react';
import {
  IMPROPER_INTEGRAL_MODELS,
  calculateImproperIntegralsState,
  generateImproperVisualGeometry,
  type ImproperIntegralModelId
} from '@calculus/math-core';

interface ImproperIntegralsStudioProps {
  locale: 'tr' | 'en';
}

export function ImproperIntegralsStudio({ locale }: ImproperIntegralsStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<ImproperIntegralModelId>('type-1-p-integral');
  const currentModel = IMPROPER_INTEGRAL_MODELS[modelId];

  const [p, setP] = useState<number>(currentModel.defaultP);
  const [cutoff, setCutoff] = useState<number>(currentModel.defaultCutoff);

  const state = calculateImproperIntegralsState(modelId, p, cutoff);
  const geom = generateImproperVisualGeometry(modelId, p, cutoff);

  const handleModelChange = (newId: ImproperIntegralModelId) => {
    setModelId(newId);
    const m = IMPROPER_INTEGRAL_MODELS[newId];
    setP(m.defaultP);
    setCutoff(m.defaultCutoff);
  };

  const handleReset = () => {
    setP(currentModel.defaultP);
    setCutoff(currentModel.defaultCutoff);
  };

  // SVG coordinate transformation
  const svgWidth = 640;
  const svgHeight = 280;
  const padding = { top: 20, right: 30, bottom: 40, left: 55 };
  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  const toSvgX = (xVal: number) => {
    const range = geom.maxX - geom.minX || 1;
    return padding.left + ((xVal - geom.minX) / range) * plotWidth;
  };

  const toSvgY = (yVal: number) => {
    const range = geom.maxY - geom.minY || 1;
    return padding.top + plotHeight - ((yVal - geom.minY) / range) * plotHeight;
  };

  // Build SVG path string for curve
  const curvePath = geom.curvePoints.reduce((acc, pt, idx) => {
    const sx = toSvgX(pt.x);
    const sy = toSvgY(pt.y);
    return idx === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
  }, '');

  // Shaded polygon points
  const fillPathSvg = geom.fillPath.split(' ').map((token, idx, arr) => {
    if (token === 'M' || token === 'L') {
      const nextX = parseFloat(arr[idx + 1] ?? '0');
      const nextY = parseFloat(arr[idx + 2] ?? '0');
      return `${token} ${toSvgX(nextX)} ${toSvgY(nextY)}`;
    }
    if (token === 'Z') return 'Z';
    return '';
  }).filter(Boolean).join(' ');

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="improper-studio-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? 'İNTERAKTİF HAS OLMAYAN İNTEGRAL STÜDYOSU' : 'INTERACTIVE IMPROPER INTEGRALS STUDIO'}
          </span>
          <h2 id="improper-studio-title" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Sonsuz Sınırlar, Düşey Asimptotlar ve Kesme Sınırı Analizi'
              : 'Infinite Limits, Vertical Asymptotes & Cutoff Analysis'}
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
        aria-label={isTr ? 'Has Olmayan İntegral Modelleri' : 'Improper Integral Models'}
        className="flex gap-2 border-b border-slate-800 mb-6 overflow-x-auto pb-1"
      >
        {Object.values(IMPROPER_INTEGRAL_MODELS).map((m) => {
          const isSelected = modelId === m.id;
          return (
            <button
              key={m.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              id={`improper-tab-${m.id}`}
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

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {currentModel.type === 'type-1'
                ? isTr
                  ? 'Kesme Üst Sınırı (R):'
                  : 'Upper Cutoff Limit (R):'
                : isTr
                ? 'Asimptot Yaklaşma Mesafesi (ε):'
                : 'Asymptote Proximity (ε):'}
            </span>
            <span className="font-mono text-cyan-300 font-bold text-sm">
              {currentModel.type === 'type-1' ? cutoff.toFixed(1) : cutoff.toFixed(4)}
            </span>
          </div>
          <input
            id="cutoff-slider"
            type="range"
            min={currentModel.minCutoff}
            max={currentModel.maxCutoff}
            step={currentModel.type === 'type-1' ? 1.0 : 0.005}
            value={cutoff}
            onChange={(e) => setCutoff(parseFloat(e.target.value))}
            aria-label={isTr ? 'Kesme sınırı sürgüsü' : 'Cutoff slider'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>{currentModel.minCutoff}</span>
            <span>{currentModel.type === 'type-1' ? 'R → ∞' : 'ε → 0⁺'}</span>
            <span>{currentModel.maxCutoff}</span>
          </div>
        </div>

        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Üs Parametresi (p):' : 'Power Parameter (p):'}
            </span>
            <span className="font-mono text-purple-300 font-bold text-sm">{p.toFixed(2)}</span>
          </div>
          <input
            id="power-slider"
            type="range"
            min={currentModel.minP}
            max={currentModel.maxP}
            step={0.1}
            value={p}
            onChange={(e) => setP(parseFloat(e.target.value))}
            aria-label={isTr ? 'Üs parametresi sürgüsü' : 'Power slider'}
            className="w-full accent-purple-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>p = {currentModel.minP}</span>
            <span>{currentModel.type === 'type-1' ? 'Eşik: p = 1' : 'Eşik: p = 1'}</span>
            <span>p = {currentModel.maxP}</span>
          </div>
        </div>

        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60 flex flex-col justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-mono block">
              {isTr ? 'YAKINSAKLIK DURUMU' : 'CONVERGENCE STATUS'}
            </span>
            <div className={`text-xl font-bold font-mono mt-1 ${state.evalResult.converges ? 'text-emerald-400' : 'text-rose-400'}`}>
              {state.evalResult.converges
                ? isTr
                  ? '✓ YAKINSAK (Sonlu Alan)'
                  : '✓ CONVERGENT (Finite Area)'
                : isTr
                ? '∞ IRAKSAK (Sonsuz Alan)'
                : '∞ DIVERGENT (Infinite Area)'}
            </div>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
            {state.evalResult.limitValue !== null
              ? `Limit: ${state.evalResult.limitValue.toFixed(4)}`
              : 'Limit: +∞'}
          </span>
        </div>
      </div>

      {/* Dynamic SVG Plot */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6">
        <div className="flex justify-between items-center mb-2 px-1 text-xs text-slate-400">
          <span className="font-semibold">{isTr ? 'Eğri ve Kesme Bölgesi Alanı' : 'Curve & Cutoff Region Area'}</span>
          <span className="font-mono text-[11px] text-slate-500">
            {currentModel.type === 'type-1' ? `R = ${cutoff.toFixed(1)}` : `ε = ${cutoff.toFixed(4)}`}
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto min-w-[560px] max-h-[340px]"
            role="img"
            aria-label={isTr ? 'Has olmayan integral görsel grafiği' : 'Improper integral visual plot'}
          >
            {/* Shaded Area under curve */}
            <path
              d={fillPathSvg}
              fill="rgba(56, 189, 248, 0.2)"
              stroke="none"
            />

            {/* True function curve */}
            <path
              d={curvePath}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />

            {/* Cutoff vertical indicator */}
            <line
              x1={toSvgX(geom.cutoffX)}
              y1={padding.top}
              x2={toSvgX(geom.cutoffX)}
              y2={padding.top + plotHeight}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="4,4"
            />

            {/* Axes */}
            <line
              x1={padding.left}
              y1={toSvgY(0)}
              x2={padding.left + plotWidth}
              y2={toSvgY(0)}
              stroke="#475569"
              strokeWidth="1.5"
            />
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={padding.top + plotHeight}
              stroke="#475569"
              strokeWidth="1.5"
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
              {geom.minX.toFixed(1)}
            </text>
            <text
              x={toSvgX(geom.cutoffX)}
              y={svgHeight - 10}
              fill="#f59e0b"
              fontSize="11"
              fontFamily="monospace"
              textAnchor="middle"
              fontWeight="bold"
            >
              {currentModel.type === 'type-1' ? `R=${cutoff.toFixed(1)}` : `ε=${cutoff.toFixed(3)}`}
            </text>
            <text
              x={padding.left + plotWidth}
              y={svgHeight - 10}
              fill="#94a3b8"
              fontSize="11"
              fontFamily="monospace"
              textAnchor="middle"
            >
              {currentModel.type === 'type-1' ? '→ ∞' : '1.0'}
            </text>
            <text
              x={15}
              y={toSvgY(geom.maxY)}
              fill="#94a3b8"
              fontSize="11"
              fontFamily="monospace"
            >
              {geom.maxY.toFixed(1)}
            </text>
          </svg>
        </div>
      </div>

      {/* Real-time Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'KESME İNTEGRALİ (I_cutoff)' : 'CUTOFF INTEGRAL (I_cutoff)'}
          </span>
          <div className="text-xl font-bold font-mono text-cyan-300">
            {state.evalResult.cutoffIntegral.toFixed(6)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            {currentModel.type === 'type-1' ? `∫₁^{${cutoff.toFixed(1)}} f(x)dx` : `∫_{${cutoff.toFixed(3)}}¹ f(x)dx`}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'TEORİK LİMİT DEĞERİ' : 'THEORETICAL LIMIT'}
          </span>
          <div className="text-xl font-bold font-mono text-emerald-400">
            {state.evalResult.limitValue !== null ? state.evalResult.limitValue.toFixed(6) : '∞ (Iraksak)'}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            {state.evalResult.converges ? 'Analitik Has Olmayan Sonuç' : 'Iraksak'}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'KALAN KUYRUK ALANI (KALINTI)' : 'REMAINING TAIL AREA (RESIDUAL)'}
          </span>
          <div className="text-xl font-bold font-mono text-amber-300">
            {state.evalResult.residual !== null
              ? state.evalResult.residual < 1e-4
                ? '< 10⁻⁴'
                : state.evalResult.residual.toExponential(2)
              : isTr
              ? 'Tanımsız'
              : 'Undefined'}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            |Limit - I_cutoff|
          </span>
        </div>
      </div>

      {/* Cutoff Sweep Table */}
      <div className="mt-6">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
          {isTr ? 'Kademeli Kesme Sınırı Tarama Tablosu' : 'Progressive Cutoff Sweep Table'}
        </h3>
        <div
          tabIndex={0}
          role="region"
          aria-label={isTr ? 'Has olmayan integral kesme tarama tablosu' : 'Improper integral cutoff sweep table'}
          className="bg-slate-950 rounded-lg border border-slate-800 overflow-x-auto"
        >
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-800/80 text-slate-300 border-b border-slate-700">
              <tr>
                <th scope="col" className="p-2.5">
                  {currentModel.type === 'type-1' ? 'Kesme Sınırı (R)' : 'Asimptot Mesafesi (ε)'}
                </th>
                <th scope="col" className="p-2.5 text-cyan-300">Hesaplanan İntegral</th>
                <th scope="col" className="p-2.5 text-emerald-300">Teorik Limit</th>
                <th scope="col" className="p-2.5 text-amber-300">Kalan Alan (Kalıntı)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300">
              {state.sweep.map((row) => (
                <tr key={`sweep-${row.cutoff}`}>
                  <td className="p-2.5 font-bold text-cyan-400">
                    {currentModel.type === 'type-1' ? row.cutoff.toFixed(1) : row.cutoff.toFixed(4)}
                  </td>
                  <td className="p-2.5">{row.integralValue.toFixed(6)}</td>
                  <td className="p-2.5 text-emerald-300">
                    {state.evalResult.limitValue !== null ? state.evalResult.limitValue.toFixed(6) : '∞'}
                  </td>
                  <td className="p-2.5 text-amber-300">
                    {row.residual !== null
                      ? row.residual < 1e-4
                        ? '< 10⁻⁴'
                        : row.residual.toExponential(2)
                      : isTr
                      ? 'Iraksak (+∞)'
                      : 'Divergent (+∞)'}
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
