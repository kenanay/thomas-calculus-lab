'use client';

import React, { useId, useMemo, useState } from 'react';
import {
  INTEGRAL_TEST_MODELS,
  buildIntegralTestVisualGeometry,
  simulateIntegralTest,
  type IntegralTestModelId,
} from '@calculus/math-core';
import { IntegralTestAiBridgeCard } from './integral-test-ai-bridge-card';

interface IntegralTestStudioProps {
  locale: 'tr' | 'en';
}

export function IntegralTestStudio({ locale }: IntegralTestStudioProps) {
  const isTr = locale === 'tr';
  const maxNInputId = useId();
  const paramPInputId = useId();

  const [selectedModelId, setSelectedModelId] =
    useState<IntegralTestModelId>('p-series');
  const [maxN, setMaxN] = useState<number>(10);
  const [paramP, setParamP] = useState<number>(2.0);

  const model = INTEGRAL_TEST_MODELS[selectedModelId];

  const handleModelChange = (newId: IntegralTestModelId) => {
    const target = INTEGRAL_TEST_MODELS[newId];
    setSelectedModelId(newId);
    setMaxN(target.defaultMaxN);
    setParamP(target.defaultParamP);
  };

  const handleReset = () => {
    setSelectedModelId('p-series');
    setMaxN(10);
    setParamP(2.0);
  };

  const simulationResult = useMemo(
    () =>
      simulateIntegralTest({
        modelId: selectedModelId,
        paramP,
        maxN,
      }),
    [selectedModelId, paramP, maxN]
  );

  const visualGeometry = useMemo(
    () => buildIntegralTestVisualGeometry(simulationResult, 680, 340),
    [simulationResult]
  );

  const modelKeys: IntegralTestModelId[] = [
    'p-series',
    'atan-cauchy',
    'log-harmonic',
    'exp-damped',
  ];

  return (
    <>
      <section
        className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100"
        aria-labelledby="integral-test-studio-heading"
      >
        {/* Studio Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              {isTr
                ? 'ETKİLEŞİMLİ İNTEGRAL TESTİ (TEOREM 9) VE KALAN KESTİRİMİ STÜDYOSU'
                : 'INTERACTIVE INTEGRAL TEST (THEOREM 9) & REMAINDER ESTIMATE STUDIO'}
            </span>
            <h2 id="integral-test-studio-heading" className="text-2xl font-bold text-slate-100">
              {isTr
                ? 'Seri Dikdörtgenleri, ∫₁^∞ f(x) dx Karşılaştırması ve Kalan Kıskacı'
                : 'Series Rectangles, ∫₁^∞ f(x) dx Comparison & Remainder Bounds'}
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
            {isTr ? 'Kanonik İntegral Testi Modelini Seçin' : 'Select Canonical Integral Test Model'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {modelKeys.map((key) => {
              const m = INTEGRAL_TEST_MODELS[key];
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 mb-6">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor={maxNInputId} className="text-xs font-semibold text-slate-300">
                {isTr ? 'Kısmi Toplam Terim Sayısı n' : 'Partial Sum Term Count n'} = {maxN}
              </label>
              <span className="text-xs font-mono text-emerald-400 font-bold">n = {maxN}</span>
            </div>
            <input
              id={maxNInputId}
              type="range"
              min="4"
              max="25"
              step="1"
              value={maxN}
              onChange={(e) => setMaxN(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor={paramPInputId} className="text-xs font-semibold text-slate-300">
                {selectedModelId === 'p-series'
                  ? isTr
                    ? `p-Serisi Üssü p = ${paramP.toFixed(2)}`
                    : `p-Series Exponent p = ${paramP.toFixed(2)}`
                  : isTr
                  ? `Model Parametresi c = ${paramP.toFixed(2)}`
                  : `Model Parameter c = ${paramP.toFixed(2)}`}
              </label>
              <span className="text-xs font-mono text-amber-400 font-bold">
                p = {paramP.toFixed(2)}
              </span>
            </div>
            <input
              id={paramPInputId}
              type="range"
              min="0.5"
              max="3.5"
              step="0.1"
              value={paramP}
              onChange={(e) => setParamP(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        {/* KPI Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? 'Has Olmayan İntegral ∫₁^∞ f(x)dx' : 'Improper Integral ∫₁^∞ f(x)dx'}
            </span>
            <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
              {simulationResult.improperIntegralFrom1 !== null
                ? `I = ${simulationResult.improperIntegralFrom1.toFixed(4)}`
                : isTr
                ? 'I = ∞ (Iraksak)'
                : 'I = ∞ (Divergent)'}
            </div>
            <span className="text-[11px] text-slate-400">
              {simulationResult.isConvergent
                ? isTr
                  ? 'Teorem 9: Seri Yakınsak!'
                  : 'Theorem 9: Series Converges!'
                : isTr
                ? 'Teorem 9: Seri Iraksak!'
                : 'Theorem 9: Series Diverges!'}
            </span>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? `Kısmi Toplam (s_${maxN})` : `Partial Sum (s_${maxN})`}
            </span>
            <div className="text-lg font-mono font-bold text-sky-400 mt-1">
              s_{maxN} = {simulationResult.partialSumSn.toFixed(4)}
            </div>
            <span className="text-[11px] text-slate-400">
              {isTr
                ? `Hipotez: Pozitif, Sürekli, Azalan (x ≥ ${simulationResult.hypothesesSatisfied.decreasingFromN})`
                : `Hypotheses: Positive, Continuous, Decreasing (x ≥ ${simulationResult.hypothesesSatisfied.decreasingFromN})`}
            </span>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? `Kalan Kıskacı (R_${maxN})` : `Remainder Bounds (R_${maxN})`}
            </span>
            <div className="text-sm font-mono font-bold text-amber-400 mt-1">
              {simulationResult.remainderLowerBound !== null &&
              simulationResult.remainderUpperBound !== null
                ? `[${simulationResult.remainderLowerBound.toFixed(4)}, ${simulationResult.remainderUpperBound.toFixed(4)}]`
                : isTr
                ? 'Tanımsız (Iraksak)'
                : 'Undefined (Divergent)'}
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              ∫_(n+1)^∞ f dx ≤ R_n ≤ ∫_n^∞ f dx
            </span>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3.5">
            <span className="text-[11px] text-slate-400 uppercase font-semibold block">
              {isTr ? 'Gerçek Toplam S Kıskacı' : 'True Sum S Bounds'}
            </span>
            <div className="text-sm font-mono font-bold text-purple-300 mt-1">
              {simulationResult.sumLowerBound !== null &&
              simulationResult.sumUpperBound !== null
                ? `${simulationResult.sumLowerBound.toFixed(4)} ≤ S ≤ ${simulationResult.sumUpperBound.toFixed(4)}`
                : 'S = ∞'}
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {simulationResult.sumMidpointEstimate !== null
                ? `S_mid ≈ ${simulationResult.sumMidpointEstimate.toFixed(4)}`
                : 'lim s_n → ∞'}
            </span>
          </div>
        </div>

        {/* SVG Chart: Continuous Curve y = f(x) & Series Rectangles a_n */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-slate-300">
              {isTr
                ? 'Geometrik Karşılaştırma: Seri Dikdörtgenleri (a_n) ve Sürekli y = f(x) Eğrisi'
                : 'Geometric Comparison: Series Rectangles (a_n) & Continuous Curve y = f(x)'}
            </span>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5 text-sky-300">
                <span className="w-3 h-3 rounded-sm bg-sky-500/40 border border-sky-400 inline-block" />
                {isTr ? 'Seri Kutusu a_n = f(n)' : 'Series Box a_n = f(n)'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <span className="w-4 h-0.5 bg-emerald-400 inline-block" />
                {isTr ? 'Sürekli Eğri y = f(x)' : 'Continuous Curve y = f(x)'}
              </span>
            </div>
          </div>

          <svg
            viewBox={visualGeometry.viewBox}
            className="w-full h-auto max-h-[360px] overflow-visible"
            role="img"
            aria-label={
              isTr
                ? 'İntegral testi dikdörtgenleri ve sürekli f(x) eğrisi grafiği'
                : 'Integral test rectangles and continuous f(x) curve chart'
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

            {/* Unit-width Rectangles [n, n+1] of height a_n */}
            {visualGeometry.boxes.map((box) => (
              <rect
                key={`rect-${box.n}`}
                x={box.rectX}
                y={box.rectY}
                width={box.rectW}
                height={box.rectH}
                fill="rgba(56, 189, 248, 0.25)"
                stroke="#38bdf8"
                strokeWidth="1"
              />
            ))}

            {/* Continuous Curve y = f(x) */}
            {visualGeometry.curvePathD && (
              <path
                d={visualGeometry.curvePathD}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.4"
              />
            )}

            {/* Corner Dots at (n, f(n)) */}
            {visualGeometry.boxes.map((box) => (
              <g key={`pt-${box.n}`}>
                <circle
                  cx={box.dotPx}
                  cy={box.dotPy}
                  r={3.5}
                  fill="#f59e0b"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {(box.n === 1 ||
                  box.n === 5 ||
                  box.n === 10 ||
                  box.n === simulationResult.maxN) && (
                  <text
                    x={box.dotPx}
                    y={visualGeometry.height - 10}
                    fill="#cbd5e1"
                    fontSize="10"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    n={box.n}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* Accessible Remainder Estimate Data Table */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {isTr
                ? 'İntegral Kalan Kestirimi ve Toplam Sınırları Tablosu (s_n, R_n, [S_min, S_max])'
                : 'Integral Remainder Estimate & Sum Bounds Table (s_n, R_n, [S_min, S_max])'}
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
                ? 'İntegral kalan kestirimi ve toplam sınırları tablosu'
                : 'Integral remainder estimate and sum bounds table'
            }
          >
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                  <th className="py-2 px-3">n</th>
                  <th className="py-2 px-3">a_n = f(n)</th>
                  <th className="py-2 px-3">s_n</th>
                  <th className="py-2 px-3">
                    {isTr ? 'Kalan [R_alt, R_üst]' : 'Remainder [R_low, R_high]'}
                  </th>
                  <th className="py-2 px-3">
                    {isTr ? 'Toplam Kıskacı [S_alt, S_üst]' : 'Sum Bound [S_low, S_high]'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200">
                {simulationResult.steps.slice(0, 15).map((row) => (
                  <tr key={row.n} className="hover:bg-slate-900/40">
                    <td className="py-1.5 px-3 text-slate-400">n = {row.n}</td>
                    <td className="py-1.5 px-3 text-sky-300">{row.an.toFixed(4)}</td>
                    <td className="py-1.5 px-3 text-amber-300 font-semibold">
                      {row.sn.toFixed(4)}
                    </td>
                    <td className="py-1.5 px-3 text-emerald-300">
                      {row.remLower !== null && row.remUpper !== null
                        ? `[${row.remLower.toFixed(4)}, ${row.remUpper.toFixed(4)}]`
                        : isTr
                        ? 'Iraksak (∞)'
                        : 'Divergent (∞)'}
                    </td>
                    <td className="py-1.5 px-3 text-purple-300">
                      {row.sumLower !== null && row.sumUpper !== null
                        ? `[${row.sumLower.toFixed(4)}, ${row.sumUpper.toFixed(4)}]`
                        : 'S = ∞'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <IntegralTestAiBridgeCard locale={locale} result={simulationResult} />
    </>
  );
}

