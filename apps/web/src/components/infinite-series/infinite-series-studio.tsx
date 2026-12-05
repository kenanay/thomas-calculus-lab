'use client';

import React, { useId, useMemo, useState } from 'react';
import {
  INFINITE_SERIES_MODELS,
  buildInfiniteSeriesVisualGeometry,
  simulateInfiniteSeries,
  type InfiniteSeriesModelId,
} from '@calculus/math-core';
import { InfiniteSeriesAiBridgeCard } from './infinite-series-ai-bridge-card';

interface InfiniteSeriesStudioProps {
  locale: 'tr' | 'en';
}

export function InfiniteSeriesStudio({ locale }: InfiniteSeriesStudioProps) {
  const isTr = locale === 'tr';
  const maxNInputId = useId();
  const scaleAInputId = useId();
  const paramRInputId = useId();

  const [selectedModelId, setSelectedModelId] =
    useState<InfiniteSeriesModelId>('geometric-series');
  const [maxN, setMaxN] = useState<number>(15);
  const [scaleA, setScaleA] = useState<number>(1.0);
  const [paramR, setParamR] = useState<number>(0.5);

  const model = INFINITE_SERIES_MODELS[selectedModelId];

  const handleModelChange = (newId: InfiniteSeriesModelId) => {
    const target = INFINITE_SERIES_MODELS[newId];
    setSelectedModelId(newId);
    setMaxN(target.defaultMaxN);
    setScaleA(target.defaultScaleA);
    setParamR(target.defaultParamR);
  };

  const handleReset = () => {
    setSelectedModelId('geometric-series');
    setMaxN(15);
    setScaleA(1.0);
    setParamR(0.5);
  };

  const simulationResult = useMemo(
    () =>
      simulateInfiniteSeries({
        modelId: selectedModelId,
        scaleA,
        paramR,
        maxN,
      }),
    [selectedModelId, scaleA, paramR, maxN]
  );

  const visualGeometry = useMemo(
    () => buildInfiniteSeriesVisualGeometry(simulationResult, 680, 340),
    [simulationResult]
  );

  const modelKeys: InfiniteSeriesModelId[] = [
    'geometric-series',
    'telescoping-series',
    'harmonic-divergent',
    'nth-term-divergent',
  ];

  const term10 = simulationResult.terms.find((t) => t.n === 10) ??
    simulationResult.terms[simulationResult.terms.length - 1];

  return (
    <>
      <section
        className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100"
        aria-labelledby="infinite-series-studio-heading"
      >
        {/* Studio Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              {isTr
                ? 'ETKİLEŞİMLİ KISMİ TOPLAMLAR {s_n} VE SONSUZ SERİLER STÜDYOSU'
                : 'INTERACTIVE PARTIAL SUMS {s_n} & INFINITE SERIES STUDIO'}
            </span>
            <h2 id="infinite-series-studio-heading" className="text-2xl font-bold text-slate-100">
              {isTr
                ? 'Kısmi Toplam Çubukları, Geometrik/Teleskopik Yakınsama ve Teorem 7'
                : 'Partial Sum Bars, Geometric/Telescoping Convergence & Theorem 7'}
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              {isTr ? model.descriptionTr : model.descriptionEn}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {isTr ? 'Varsayılanlara Sıfırla' : 'Reset Defaults'}
            </button>
          </div>
        </div>

        {/* Model Selection Tabs */}
        <div className="mb-6">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
            {isTr ? 'Kanonik Sonsuz Seri Modelini Seçin' : 'Select Canonical Infinite Series Model'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {modelKeys.map((key) => {
              const m = INFINITE_SERIES_MODELS[key];
              const isSelected = selectedModelId === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleModelChange(key)}
                  className={`p-3 rounded-lg text-left transition-all border ${
                    isSelected
                      ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200 shadow-md ring-1 ring-emerald-500/50'
                      : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  <span className="text-[10px] font-bold tracking-wider uppercase block text-emerald-400 mb-0.5">
                    {isTr ? m.categoryTr : m.categoryEn}
                  </span>
                  <div className="text-xs font-bold truncate">
                    {isTr ? m.titleTr : m.titleEn}
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400/90 mt-1 truncate">
                    {m.seriesLatex}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 mb-6">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor={maxNInputId} className="text-xs font-semibold text-slate-300">
                {isTr ? 'Kısmi Toplam Adımı N' : 'Partial Sum Steps N'} = {maxN}
              </label>
              <span className="text-xs font-mono text-emerald-400 font-bold">N = {maxN}</span>
            </div>
            <input
              id={maxNInputId}
              type="range"
              min="5"
              max="35"
              step="1"
              value={maxN}
              onChange={(e) => setMaxN(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor={scaleAInputId} className="text-xs font-semibold text-slate-300">
                {isTr ? 'İlk Terim / Çarpan a' : 'First Term / Scale a'} = {scaleA.toFixed(2)}
              </label>
              <span className="text-xs font-mono text-amber-400 font-bold">
                a = {scaleA.toFixed(2)}
              </span>
            </div>
            <input
              id={scaleAInputId}
              type="range"
              min="0.4"
              max="2.0"
              step="0.1"
              value={scaleA}
              onChange={(e) => setScaleA(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor={paramRInputId} className="text-xs font-semibold text-slate-300">
                {selectedModelId === 'geometric-series'
                  ? isTr
                    ? `Ortak Çarpan r = ${paramR.toFixed(2)}`
                    : `Common Ratio r = ${paramR.toFixed(2)}`
                  : isTr
                  ? `Referans Oran r = ${paramR.toFixed(2)}`
                  : `Reference Ratio r = ${paramR.toFixed(2)}`}
              </label>
              <span className="text-xs font-mono text-sky-400 font-bold">
                r = {paramR.toFixed(2)}
              </span>
            </div>
            <input
              id={paramRInputId}
              type="range"
              min="-0.8"
              max="1.15"
              step="0.05"
              value={paramR}
              onChange={(e) => setParamR(parseFloat(e.target.value))}
              className="w-full accent-sky-400 cursor-pointer"
            />
          </div>
        </div>

        {/* KPI Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? 'Gerçek Sonsuz Toplam (S)' : 'Exact Infinite Sum (S)'}
            </span>
            <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
              {simulationResult.exactSumS !== null
                ? `S = ${simulationResult.exactSumS.toFixed(4)}`
                : isTr
                ? 'S = ∞ (Iraksak)'
                : 'S = ∞ (Divergent)'}
            </div>
            <span className="text-[11px] text-slate-400">
              {simulationResult.isConvergent
                ? isTr
                  ? 'Yakınsak Seri (Convergent)'
                  : 'Convergent Series'
                : isTr
                ? 'Iraksak Seri (Divergent)'
                : 'Divergent Series'}
            </span>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr
                ? `Kısmi Toplam s_${term10?.n ?? maxN} & s_${maxN}`
                : `Partial Sum s_${term10?.n ?? maxN} & s_${maxN}`}
            </span>
            <div className="text-lg font-mono font-bold text-sky-400 mt-1">
              {term10 ? `s_${term10.n} = ${term10.sn.toFixed(4)}` : ''}
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              s_{maxN} = {simulationResult.partialSumAtMaxN.toFixed(4)}
            </span>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? 'Kesme Hatası R_n = |S - s_n|' : 'Truncation Error R_n = |S - s_n|'}
            </span>
            <div className="text-lg font-mono font-bold text-amber-400 mt-1">
              {term10 && term10.truncationError !== null
                ? `R_${term10.n} = ${term10.truncationError.toFixed(4)}`
                : isTr
                ? 'Tanımsız (Iraksak)'
                : 'Undefined (Divergent)'}
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {simulationResult.truncationErrorAtMaxN !== null
                ? `R_${maxN} = ${simulationResult.truncationErrorAtMaxN.toFixed(4)}`
                : 'lim s_n → ∞'}
            </span>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? 'Teorem 7 (n. Terim Testi)' : 'Theorem 7 (n-th Term Test)'}
            </span>
            <div className="text-sm font-mono font-bold text-purple-300 mt-1">
              {Number.isFinite(simulationResult.limitTermAn)
                ? `lim a_n = ${simulationResult.limitTermAn.toFixed(4)}`
                : 'lim |a_n| = ∞'}
            </div>
            <span className="text-[11px] text-slate-400">
              {simulationResult.theorem7ForcesDivergence
                ? isTr
                  ? 'lim a_n ≠ 0 ⟹ Kesin Iraksak!'
                  : 'lim a_n ≠ 0 ⟹ Diverges!'
                : isTr
                ? 'lim a_n = 0 (Teorem 7 Kararsız)'
                : 'lim a_n = 0 (Theorem 7 Inconclusive)'}
            </span>
          </div>
        </div>

        {/* SVG Chart: Term Bars a_n + Partial Sum Curve s_n + Exact Sum Asymptote S */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-slate-300">
              {isTr
                ? 'Görsel Simülasyon: Terim Çubukları (a_n) ve Kısmi Toplamlar Eğrisi (s_n)'
                : 'Visual Simulation: Term Bars (a_n) & Partial Sums Trajectory (s_n)'}
            </span>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5 text-sky-300">
                <span className="w-3 h-3 rounded-sm bg-sky-500/60 border border-sky-400 inline-block" />
                {isTr ? 'Terim a_n' : 'Term a_n'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-300">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                {isTr ? 'Kısmi Toplam s_n' : 'Partial Sum s_n'}
              </span>
              {simulationResult.exactSumS !== null && (
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="w-4 h-0.5 bg-emerald-400 inline-block" />
                  {isTr
                    ? `Gerçek Toplam S = ${simulationResult.exactSumS.toFixed(4)}`
                    : `Exact Sum S = ${simulationResult.exactSumS.toFixed(4)}`}
                </span>
              )}
            </div>
          </div>

          <svg
            viewBox={visualGeometry.viewBox}
            className="w-full h-auto max-h-[360px] overflow-visible"
            role="img"
            aria-label={
              isTr
                ? 'Sonsuz serinin terim çubukları ve kısmi toplamlar grafiği'
                : 'Infinite series term bars and partial sums chart'
            }
          >
            {/* Zero baseline */}
            <line
              x1={48}
              y1={visualGeometry.zeroLinePy}
              x2={visualGeometry.width - 20}
              y2={visualGeometry.zeroLinePy}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <text
              x={14}
              y={visualGeometry.zeroLinePy + 4}
              fill="#94a3b8"
              fontSize="10"
              fontFamily="monospace"
            >
              y=0
            </text>

            {/* Exact Sum Line S */}
            {visualGeometry.exactSumLinePy !== null && simulationResult.exactSumS !== null && (
              <g>
                <line
                  x1={48}
                  y1={visualGeometry.exactSumLinePy}
                  x2={visualGeometry.width - 20}
                  y2={visualGeometry.exactSumLinePy}
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                <text
                  x={visualGeometry.width - 140}
                  y={Math.max(16, visualGeometry.exactSumLinePy - 6)}
                  fill="#34d399"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  S = {simulationResult.exactSumS.toFixed(4)}
                </text>
              </g>
            )}

            {/* Term Bars a_n */}
            {visualGeometry.termBars.map((bar) => (
              <rect
                key={`bar-${bar.n}`}
                x={bar.barX}
                y={bar.barY}
                width={bar.barW}
                height={bar.barH}
                fill="rgba(56, 189, 248, 0.35)"
                stroke="#38bdf8"
                strokeWidth="1"
                rx="1.5"
              />
            ))}

            {/* Partial Sum Polyline s_n */}
            {visualGeometry.partialSumPolylineD && (
              <path
                d={visualGeometry.partialSumPolylineD}
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.2"
              />
            )}

            {/* Partial Sum Dots s_n */}
            {visualGeometry.termBars.map((bar) => (
              <g key={`dot-${bar.n}`}>
                <circle
                  cx={bar.dotPx}
                  cy={bar.dotPy}
                  r={4}
                  fill="#f59e0b"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                {(bar.n === 1 || bar.n === 5 || bar.n === 10 || bar.n === simulationResult.maxN) && (
                  <text
                    x={bar.dotPx}
                    y={visualGeometry.height - 10}
                    fill="#cbd5e1"
                    fontSize="10"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    n={bar.n}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* Accessible Data Table for Partial Sums */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {isTr
                ? 'Kısmi Toplamlar ve Kesme Hatası Tablosu ({a_n}, {s_n}, R_n)'
                : 'Partial Sums & Truncation Error Table ({a_n}, {s_n}, R_n)'}
            </h3>
            <span className="text-xs font-mono text-emerald-400">
              {isTr ? model.theoremBadgeTr : model.theoremBadgeEn}
            </span>
          </div>
          <div
            className="overflow-x-auto max-h-60 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            tabIndex={0}
            role="region"
            aria-label={
              isTr
                ? 'Kısmi toplamlar ve kesme hatası tablosu'
                : 'Partial sums and truncation error table'
            }
          >
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                  <th className="py-2 px-3">n</th>
                  <th className="py-2 px-3">{isTr ? 'Terim a_n' : 'Term a_n'}</th>
                  <th className="py-2 px-3">{isTr ? 'Kısmi Toplam s_n' : 'Partial Sum s_n'}</th>
                  <th className="py-2 px-3">
                    {isTr ? 'Kesme Hatası |S - s_n|' : 'Truncation Error |S - s_n|'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200">
                {simulationResult.terms.slice(0, 15).map((row) => (
                  <tr key={row.n} className="hover:bg-slate-900/40">
                    <td className="py-1.5 px-3 text-slate-400">n = {row.n}</td>
                    <td className="py-1.5 px-3 text-sky-300">{row.an.toFixed(4)}</td>
                    <td className="py-1.5 px-3 text-amber-300 font-semibold">
                      {row.sn.toFixed(4)}
                    </td>
                    <td className="py-1.5 px-3 text-emerald-300">
                      {row.truncationError !== null
                        ? row.truncationError.toFixed(4)
                        : isTr
                        ? 'Iraksak (∞)'
                        : 'Divergent (∞)'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <InfiniteSeriesAiBridgeCard locale={locale} result={simulationResult} />
    </>
  );
}

