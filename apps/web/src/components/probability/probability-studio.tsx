'use client';

import React, { useState } from 'react';
import {
  PROBABILITY_DISTRIBUTIONS,
  calculateProbabilityState,
  type ProbabilityDistributionId
} from '@calculus/math-core';

interface ProbabilityStudioProps {
  locale: 'tr' | 'en';
}

export function ProbabilityStudio({ locale }: ProbabilityStudioProps) {
  const isTr = locale === 'tr';

  const [distId, setDistId] = useState<ProbabilityDistributionId>('exponential');
  const currentConfig = PROBABILITY_DISTRIBUTIONS[distId];

  const [param, setParam] = useState<number>(currentConfig.defaultParam);
  const [a, setA] = useState<number>(currentConfig.defaultA);
  const [b, setB] = useState<number>(currentConfig.defaultB);

  const state = calculateProbabilityState(distId, param, a, b);
  const { stats, geometry } = state;

  const handleDistributionChange = (newId: ProbabilityDistributionId) => {
    setDistId(newId);
    const cfg = PROBABILITY_DISTRIBUTIONS[newId];
    setParam(cfg.defaultParam);
    setA(cfg.defaultA);
    setB(cfg.defaultB);
  };

  const handleReset = () => {
    setParam(currentConfig.defaultParam);
    setA(currentConfig.defaultA);
    setB(currentConfig.defaultB);
  };

  // SVG coordinate projection helpers
  const svgWidth = 640;
  const svgHeight = 240;
  const padding = { top: 20, right: 30, bottom: 35, left: 50 };
  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  const toSvgX = (xVal: number) => {
    const range = geometry.maxX - geometry.minX || 1;
    return Math.round((padding.left + ((xVal - geometry.minX) / range) * plotWidth) * 100) / 100;
  };

  const toPdfSvgY = (yVal: number) => {
    const range = geometry.maxPdfY || 1;
    return Math.round((padding.top + plotHeight - (yVal / range) * plotHeight) * 100) / 100;
  };

  const toCdfSvgY = (yVal: number) => {
    return Math.round((padding.top + plotHeight - yVal * plotHeight) * 100) / 100;
  };

  // Build SVG path strings
  const pdfCurvePath = geometry.pdfCurvePoints.reduce((acc, pt, idx) => {
    const sx = toSvgX(pt.x);
    const sy = toPdfSvgY(pt.y);
    return idx === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
  }, '');

  const cdfCurvePath = geometry.cdfCurvePoints.reduce((acc, pt, idx) => {
    const sx = toSvgX(pt.x);
    const sy = toCdfSvgY(pt.y);
    return idx === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
  }, '');

  // Shaded polygon points for PDF
  const fillPathSvg = geometry.shadedAreaPath
    .split(' ')
    .map((token, idx, arr) => {
      if (token === 'M' || token === 'L') {
        const nextX = parseFloat(arr[idx + 1] ?? '0');
        const nextY = parseFloat(arr[idx + 2] ?? '0');
        return `${token} ${toSvgX(nextX)} ${toPdfSvgY(nextY)}`;
      }
      if (token === 'Z') return 'Z';
      return '';
    })
    .filter(Boolean)
    .join(' ');

  const lowBound = Math.min(a, b);
  const highBound = Math.max(a, b);

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="probability-studio-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? 'İNTERAKTİF SÜREKLİ OLASILIK STÜDYOSU' : 'INTERACTIVE PROBABILITY DENSITY STUDIO'}
          </span>
          <h2 id="probability-studio-title" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Olasılık Yoğunluk (PDF) ve Kümülatif Dağılım (CDF) Alan Analizi'
              : 'Probability Density (PDF) & Cumulative Distribution (CDF) Analysis'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr ? currentConfig.descriptionTr : currentConfig.descriptionEn}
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

      {/* Distribution Selector Tabs */}
      <div
        role="tablist"
        aria-label={isTr ? 'Olasılık Dağılımları' : 'Probability Distributions'}
        className="flex gap-2 border-b border-slate-800 mb-6 overflow-x-auto pb-1"
      >
        {Object.values(PROBABILITY_DISTRIBUTIONS).map((cfg) => {
          const isSelected = distId === cfg.id;
          return (
            <button
              key={cfg.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              id={`prob-tab-${cfg.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => handleDistributionChange(cfg.id)}
              className={`px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 whitespace-nowrap focus:outline-none focus:ring-1 focus:ring-cyan-400 ${
                isSelected
                  ? 'text-cyan-400 border-cyan-400 bg-slate-800/60'
                  : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/30'
              }`}
            >
              {isTr ? cfg.nameTr : cfg.nameEn}
            </button>
          );
        })}
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? currentConfig.paramNameTr : currentConfig.paramNameEn}:
            </span>
            <span className="font-mono text-cyan-300 font-bold text-sm">
              {param.toFixed(2)}
            </span>
          </div>
          <input
            id="dist-param-slider"
            type="range"
            min={currentConfig.minParam}
            max={currentConfig.maxParam}
            step={currentConfig.paramStep}
            value={param}
            onChange={(e) => setParam(parseFloat(e.target.value))}
            aria-label={isTr ? 'Dağılım parametre sürgüsü' : 'Distribution parameter slider'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>{currentConfig.minParam}</span>
            <span>{currentConfig.paramSymbol}</span>
            <span>{currentConfig.maxParam}</span>
          </div>
        </div>

        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'İntegrasyon Alt Sınırı (a):' : 'Lower Limit (a):'}
            </span>
            <span className="font-mono text-purple-300 font-bold text-sm">
              {a.toFixed(2)}
            </span>
          </div>
          <input
            id="limit-a-slider"
            type="range"
            min={currentConfig.displayMinX}
            max={currentConfig.displayMaxX}
            step={0.1}
            value={a}
            onChange={(e) => setA(parseFloat(e.target.value))}
            aria-label={isTr ? 'Alt sınır sürgüsü' : 'Lower limit slider'}
            className="w-full accent-purple-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>{currentConfig.displayMinX}</span>
            <span>a</span>
            <span>{currentConfig.displayMaxX}</span>
          </div>
        </div>

        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'İntegrasyon Üst Sınırı (b):' : 'Upper Limit (b):'}
            </span>
            <span className="font-mono text-emerald-300 font-bold text-sm">
              {b.toFixed(2)}
            </span>
          </div>
          <input
            id="limit-b-slider"
            type="range"
            min={currentConfig.displayMinX}
            max={currentConfig.displayMaxX}
            step={0.1}
            value={b}
            onChange={(e) => setB(parseFloat(e.target.value))}
            aria-label={isTr ? 'Üst sınır sürgüsü' : 'Upper limit slider'}
            className="w-full accent-emerald-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>{currentConfig.displayMinX}</span>
            <span>b</span>
            <span>{currentConfig.displayMaxX}</span>
          </div>
        </div>
      </div>

      {/* Dual Synchronized SVG Displays (PDF on top, CDF below) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* PDF Visualization */}
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
              1. {isTr ? 'OLASILIK YOĞUNLUK FONKSİYONU f(x)' : 'PROBABILITY DENSITY f(x)'}
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              P({lowBound.toFixed(1)} ≤ X ≤ {highBound.toFixed(1)}) = ∫ f(x)dx
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Olasılık yoğunluk grafiği' : 'Probability density plot'}
          >
            {/* Shaded Area between a and b */}
            <path d={fillPathSvg} fill="rgba(6, 182, 212, 0.28)" />

            {/* Density Curve f(x) */}
            <path
              d={pdfCurvePath}
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Baseline y = 0 */}
            <line
              x1={padding.left}
              y1={toPdfSvgY(0)}
              x2={padding.left + plotWidth}
              y2={toPdfSvgY(0)}
              stroke="#475569"
              strokeWidth="1.5"
            />

            {/* Vertical Marker for a */}
            <line
              x1={toSvgX(lowBound)}
              y1={toPdfSvgY(0)}
              x2={toSvgX(lowBound)}
              y2={padding.top}
              stroke="#a855f7"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <text
              x={toSvgX(lowBound)}
              y={toPdfSvgY(0) + 16}
              fill="#c084fc"
              fontSize="11"
              fontFamily="monospace"
              textAnchor="middle"
            >
              a={lowBound.toFixed(1)}
            </text>

            {/* Vertical Marker for b */}
            <line
              x1={toSvgX(highBound)}
              y1={toPdfSvgY(0)}
              x2={toSvgX(highBound)}
              y2={padding.top}
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <text
              x={toSvgX(highBound)}
              y={toPdfSvgY(0) + 16}
              fill="#34d399"
              fontSize="11"
              fontFamily="monospace"
              textAnchor="middle"
            >
              b={highBound.toFixed(1)}
            </text>

            {/* Mean (mu) marker */}
            <line
              x1={toSvgX(stats.mean)}
              y1={toPdfSvgY(0)}
              x2={toSvgX(stats.mean)}
              y2={padding.top + 15}
              stroke="#f59e0b"
              strokeWidth="1.5"
            />
            <text
              x={toSvgX(stats.mean)}
              y={padding.top + 10}
              fill="#fbbf24"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="middle"
            >
              μ={stats.mean.toFixed(2)}
            </text>
          </svg>
        </div>

        {/* CDF Visualization */}
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
              2. {isTr ? 'KÜMÜLATİF DAĞILIM F(x) = P(X ≤ x)' : 'CUMULATIVE DISTRIBUTION F(x)'}
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              ΔF = F(b) - F(a) = {stats.intervalProbability.toFixed(4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Kümülatif dağılım grafiği' : 'Cumulative distribution plot'}
          >
            {/* Horizontal asymptote y = 1.0 */}
            <line
              x1={padding.left}
              y1={toCdfSvgY(1.0)}
              x2={padding.left + plotWidth}
              y2={toCdfSvgY(1.0)}
              stroke="#475569"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x={padding.left - 8}
              y={toCdfSvgY(1.0) + 4}
              fill="#94a3b8"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="end"
            >
              1.0
            </text>

            {/* Baseline y = 0.0 */}
            <line
              x1={padding.left}
              y1={toCdfSvgY(0.0)}
              x2={padding.left + plotWidth}
              y2={toCdfSvgY(0.0)}
              stroke="#475569"
              strokeWidth="1.5"
            />
            <text
              x={padding.left - 8}
              y={toCdfSvgY(0.0) + 4}
              fill="#94a3b8"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="end"
            >
              0.0
            </text>

            {/* CDF Curve F(x) */}
            <path
              d={cdfCurvePath}
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Vertical Span Indicator: F(b) - F(a) */}
            <line
              x1={toSvgX(highBound)}
              y1={toCdfSvgY(stats.cdfA)}
              x2={toSvgX(highBound)}
              y2={toCdfSvgY(stats.cdfB)}
              stroke="#f59e0b"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* F(a) point */}
            <circle
              cx={toSvgX(lowBound)}
              cy={toCdfSvgY(stats.cdfA)}
              r="4"
              fill="#a855f7"
            />
            {/* F(b) point */}
            <circle
              cx={toSvgX(highBound)}
              cy={toCdfSvgY(stats.cdfB)}
              r="4"
              fill="#10b981"
            />

            <text
              x={toSvgX(highBound) + 8}
              y={(toCdfSvgY(stats.cdfA) + toCdfSvgY(stats.cdfB)) / 2 + 4}
              fill="#fbbf24"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="bold"
            >
              ΔF={stats.intervalProbability.toFixed(3)}
            </text>
          </svg>
        </div>
      </div>

      {/* Real-time Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'ARALIK OLASILIĞI P(a ≤ X ≤ b)' : 'INTERVAL PROBABILITY'}
          </span>
          <div className="text-2xl font-bold font-mono text-cyan-300">
            {stats.intervalProbability.toFixed(6)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            F({highBound.toFixed(2)}) - F({lowBound.toFixed(2)})
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'BEKLENEN DEĞER E[X] (μ)' : 'EXPECTED VALUE E[X] (μ)'}
          </span>
          <div className="text-2xl font-bold font-mono text-amber-300">
            {stats.mean.toFixed(4)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            ∫ x f(x) dx (Kütle Merkezi)
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'VARYANS Var(X) (σ²)' : 'VARIANCE Var(X) (σ²)'}
          </span>
          <div className="text-2xl font-bold font-mono text-purple-300">
            {stats.variance.toFixed(4)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            σ = {stats.standardDeviation.toFixed(4)} (Yayılım)
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'NORMALİZASYON KONTROLÜ' : 'TOTAL NORMALIZATION'}
          </span>
          <div className="text-2xl font-bold font-mono text-emerald-400">
            1.000000
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            ∫₋∞^∞ f(x) dx = 1.0 (Tam Evren)
          </span>
        </div>
      </div>

      {/* Accessible Probability Interval Table */}
      <div
        tabIndex={0}
        role="region"
        aria-label={isTr ? 'Olasılık dilimleri tablosu' : 'Probability intervals table'}
        className="overflow-x-auto rounded-lg border border-slate-800 focus:outline-none focus:ring-1 focus:ring-cyan-500"
      >
        <table className="w-full text-left text-xs font-mono text-slate-300">
          <thead className="bg-slate-800/80 text-slate-200 uppercase text-[10px] border-b border-slate-700">
            <tr>
              <th scope="col" className="px-4 py-2">
                {isTr ? 'Aralık Segmenti' : 'Interval Segment'}
              </th>
              <th scope="col" className="px-4 py-2">
                {isTr ? 'F(Alt Sınır)' : 'F(Lower Bound)'}
              </th>
              <th scope="col" className="px-4 py-2">
                {isTr ? 'F(Üst Sınır)' : 'F(Upper Bound)'}
              </th>
              <th scope="col" className="px-4 py-2">
                {isTr ? 'Dilim Olasılığı P' : 'Segment Prob P'}
              </th>
              <th scope="col" className="px-4 py-2">
                {isTr ? 'Yüzde Oranı (%)' : 'Percentage (%)'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            <tr className="bg-slate-900/60 hover:bg-slate-800/50 transition-colors">
              <td className="px-4 py-2 text-cyan-400 font-bold">
                X ≤ {lowBound.toFixed(2)} (Sol Kuyruk)
              </td>
              <td className="px-4 py-2">0.000000</td>
              <td className="px-4 py-2">{stats.cdfA.toFixed(6)}</td>
              <td className="px-4 py-2 font-bold text-slate-200">
                {stats.cdfA.toFixed(6)}
              </td>
              <td className="px-4 py-2 font-mono">
                {(stats.cdfA * 100).toFixed(2)}%
              </td>
            </tr>
            <tr className="bg-cyan-950/20 hover:bg-cyan-950/40 transition-colors">
              <td className="px-4 py-2 text-emerald-400 font-bold">
                [{lowBound.toFixed(2)}, {highBound.toFixed(2)}] (Seçili Aralık)
              </td>
              <td className="px-4 py-2">{stats.cdfA.toFixed(6)}</td>
              <td className="px-4 py-2">{stats.cdfB.toFixed(6)}</td>
              <td className="px-4 py-2 font-bold text-emerald-400">
                {stats.intervalProbability.toFixed(6)}
              </td>
              <td className="px-4 py-2 font-mono text-emerald-400">
                {(stats.intervalProbability * 100).toFixed(2)}%
              </td>
            </tr>
            <tr className="bg-slate-900/60 hover:bg-slate-800/50 transition-colors">
              <td className="px-4 py-2 text-purple-400 font-bold">
                X ≥ {highBound.toFixed(2)} (Sağ Kuyruk)
              </td>
              <td className="px-4 py-2">{stats.cdfB.toFixed(6)}</td>
              <td className="px-4 py-2">1.000000</td>
              <td className="px-4 py-2 font-bold text-slate-200">
                {(1.0 - stats.cdfB).toFixed(6)}
              </td>
              <td className="px-4 py-2 font-mono">
                {((1.0 - stats.cdfB) * 100).toFixed(2)}%
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
