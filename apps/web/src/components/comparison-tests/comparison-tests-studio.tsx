'use client';

import React, { useId, useMemo, useState } from 'react';
import {
  COMPARISON_TEST_MODELS,
  buildComparisonTestVisualGeometry,
  simulateComparisonTest,
  type ComparisonTestModelId,
} from '@calculus/math-core';
import { ComparisonTestsAiBridgeCard } from './comparison-tests-ai-bridge-card';

interface ComparisonTestsStudioProps {
  locale: 'tr' | 'en';
}

export function ComparisonTestsStudio({ locale }: ComparisonTestsStudioProps) {
  const isTr = locale === 'tr';
  const maxNInputId = useId();
  const scaleKInputId = useId();

  const [selectedModelId, setSelectedModelId] =
    useState<ComparisonTestModelId>('direct-cosine-p2');
  const [maxN, setMaxN] = useState<number>(10);
  const [scaleK, setScaleK] = useState<number>(1.0);

  const model = COMPARISON_TEST_MODELS[selectedModelId];

  const handleModelChange = (newId: ComparisonTestModelId) => {
    const target = COMPARISON_TEST_MODELS[newId];
    setSelectedModelId(newId);
    setMaxN(target.defaultMaxN);
    setScaleK(target.defaultScaleK);
  };

  const handleReset = () => {
    setSelectedModelId('direct-cosine-p2');
    setMaxN(10);
    setScaleK(1.0);
  };

  const simulationResult = useMemo(
    () =>
      simulateComparisonTest({
        modelId: selectedModelId,
        scaleK,
        maxN,
      }),
    [selectedModelId, scaleK, maxN]
  );

  const visualGeometry = useMemo(
    () => buildComparisonTestVisualGeometry(simulationResult, 680, 340),
    [simulationResult]
  );

  const modelKeys: ComparisonTestModelId[] = [
    'direct-cosine-p2',
    'limit-rational-p2',
    'direct-log-harmonic',
    'limit-log-zero',
  ];

  return (
    <>
      <section
        className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100"
        aria-labelledby="comparison-tests-studio-heading"
      >
        {/* Studio Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              {isTr
                ? 'ETKİLEŞİMLİ DOĞRUDAN (TEOREM 10) VE LİMİT KARŞILAŞTIRMA (TEOREM 11) STÜDYOSU'
                : 'INTERACTIVE DIRECT (THEOREM 10) & LIMIT COMPARISON (THEOREM 11) STUDIO'}
            </span>
            <h2 id="comparison-tests-studio-heading" className="text-2xl font-bold text-slate-100">
              {isTr
                ? 'Hedef Seri a_n, Kıyaslama Serisi b_n ve Asimptotik Oran lim (a_n / b_n)'
                : 'Target Series a_n, Benchmark Series b_n & Asymptotic Ratio lim (a_n / b_n)'}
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
            {isTr
              ? 'Kanonik Karşılaştırma Testi Modelini Seçin'
              : 'Select Canonical Comparison Test Model'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {modelKeys.map((key) => {
              const m = COMPARISON_TEST_MODELS[key];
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
                    {m.targetSeriesLatex}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 mb-6">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor={maxNInputId} className="text-xs font-semibold text-slate-300">
                {isTr ? 'Karşılaştırma Adım Sayısı N' : 'Comparison Step Count N'} = {maxN}
              </label>
              <span className="text-xs font-mono text-emerald-400 font-bold">N = {maxN}</span>
            </div>
            <input
              id={maxNInputId}
              type="range"
              min="5"
              max="25"
              step="1"
              value={maxN}
              onChange={(e) => setMaxN(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor={scaleKInputId} className="text-xs font-semibold text-slate-300">
                {isTr ? 'Ölçek Çarpanı k' : 'Scale Factor k'} = {scaleK.toFixed(2)}
              </label>
              <span className="text-xs font-mono text-amber-400 font-bold">
                k = {scaleK.toFixed(2)}
              </span>
            </div>
            <input
              id={scaleKInputId}
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={scaleK}
              onChange={(e) => setScaleK(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        {/* KPI Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? `Hedef Kısmi Toplam s_${maxN}(a)` : `Target Partial Sum s_${maxN}(a)`}
            </span>
            <div className="text-lg font-mono font-bold text-sky-400 mt-1">
              s_{maxN}(a) = {simulationResult.partialSumTargetA.toFixed(4)}
            </div>
            <span className="text-[11px] text-slate-400">
              {simulationResult.isConvergent
                ? isTr
                  ? 'Karar: Yakınsak (Convergent)'
                  : 'Decision: Convergent'
                : isTr
                ? 'Karar: Iraksak (Divergent)'
                : 'Decision: Divergent'}
            </span>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr
                ? `Kıyaslama Kısmi Toplam s_${maxN}(b)`
                : `Benchmark Partial Sum s_${maxN}(b)`}
            </span>
            <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
              s_{maxN}(b) = {simulationResult.partialSumBenchmarkB.toFixed(4)}
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {model.benchmarkSeriesLatex}
            </span>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? `Terim Oranı a_${maxN}/b_${maxN} & Limit c` : `Term Ratio a_${maxN}/b_${maxN} & Limit c`}
            </span>
            <div className="text-lg font-mono font-bold text-amber-400 mt-1">
              a_{maxN}/b_{maxN} = {simulationResult.ratioAtMaxN.toFixed(4)}
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {Number.isFinite(simulationResult.limitRatioC)
                ? `lim (a_n / b_n) = ${simulationResult.limitRatioC.toFixed(4)}`
                : 'lim (a_n / b_n) = ∞'}
            </span>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? `Kesme Hatası Üst Sınırı (R_${maxN})` : `Truncation Error Upper Bound (R_${maxN})`}
            </span>
            <div className="text-lg font-mono font-bold text-purple-300 mt-1">
              {simulationResult.truncationErrorUpperBound !== null
                ? `R_${maxN} ≤ ${simulationResult.truncationErrorUpperBound.toFixed(4)}`
                : isTr
                ? 'R = ∞ (Iraksak)'
                : 'R = ∞ (Divergent)'}
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {simulationResult.aiComparisonBridge.asymptoticClass}
            </span>
          </div>
        </div>

        {/* SVG Chart: Target Series a_n vs Benchmark Series b_n */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-slate-300">
              {isTr
                ? 'Karşılaştırma Grafiği: Hedef Dizi Terimleri (a_n) ve Kıyaslama Zarfı (b_n)'
                : 'Comparison Chart: Target Terms (a_n) vs Benchmark Envelope (b_n)'}
            </span>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5 text-sky-300">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
                {isTr ? 'Hedef Terim a_n' : 'Target Term a_n'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                {isTr ? 'Kıyaslama Terimi b_n' : 'Benchmark Term b_n'}
              </span>
            </div>
          </div>

          <svg
            viewBox={visualGeometry.viewBox}
            className="w-full h-auto max-h-[360px] overflow-visible"
            role="img"
            aria-label={
              isTr
                ? 'Karşılaştırma testleri a_n ve b_n terimleri grafiği'
                : 'Comparison tests a_n and b_n terms chart'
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

            {/* Benchmark polyline b_n */}
            {visualGeometry.benchmarkPolylineD && (
              <path
                d={visualGeometry.benchmarkPolylineD}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
                strokeDasharray="5 3"
              />
            )}

            {/* Target polyline a_n */}
            {visualGeometry.targetPolylineD && (
              <path
                d={visualGeometry.targetPolylineD}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.4"
              />
            )}

            {/* Paired Dots & Vertical Comparison Connectors */}
            {visualGeometry.points.map((pt) => (
              <g key={`pair-${pt.n}`}>
                <line
                  x1={pt.px}
                  y1={pt.pyA}
                  x2={pt.px}
                  y2={pt.pyB}
                  stroke="#64748b"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle
                  cx={pt.px}
                  cy={pt.pyB}
                  r={3.5}
                  fill="#10b981"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <circle
                  cx={pt.px}
                  cy={pt.pyA}
                  r={4}
                  fill="#38bdf8"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {(pt.n === 1 ||
                  pt.n === 5 ||
                  pt.n === 10 ||
                  pt.n === simulationResult.maxN) && (
                  <text
                    x={pt.px}
                    y={visualGeometry.height - 10}
                    fill="#cbd5e1"
                    fontSize="10"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    n={pt.n}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* Accessible Data Table */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {isTr
                ? 'Terim Karşılaştırma ve Oran Tablosu (a_n, b_n, a_n/b_n, s_n)'
                : 'Term Comparison & Ratio Table (a_n, b_n, a_n/b_n, s_n)'}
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
                ? 'Karşılaştırma testleri terim ve oran tablosu'
                : 'Comparison tests term and ratio table'
            }
          >
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                  <th className="py-2 px-3">n</th>
                  <th className="py-2 px-3">a_n</th>
                  <th className="py-2 px-3">b_n</th>
                  <th className="py-2 px-3">a_n / b_n</th>
                  <th className="py-2 px-3">s_n(a)</th>
                  <th className="py-2 px-3">s_n(b)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200">
                {simulationResult.steps.slice(0, 15).map((row) => (
                  <tr key={row.n} className="hover:bg-slate-900/40">
                    <td className="py-1.5 px-3 text-slate-400">n = {row.n}</td>
                    <td className="py-1.5 px-3 text-sky-300">{row.an.toFixed(4)}</td>
                    <td className="py-1.5 px-3 text-emerald-300">{row.bn.toFixed(4)}</td>
                    <td className="py-1.5 px-3 text-amber-300 font-semibold">
                      {row.ratioAnBn.toFixed(4)}
                    </td>
                    <td className="py-1.5 px-3 text-slate-200">{row.snA.toFixed(4)}</td>
                    <td className="py-1.5 px-3 text-slate-400">{row.snB.toFixed(4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ComparisonTestsAiBridgeCard locale={locale} result={simulationResult} />
    </>
  );
}

