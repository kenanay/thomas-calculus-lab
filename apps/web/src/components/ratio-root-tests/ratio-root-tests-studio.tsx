'use client';

import React, { useMemo, useState } from 'react';
import {
  RATIO_ROOT_MODELS,
  buildRatioRootVisualGeometry,
  simulateRatioRootTest,
  type RatioRootModelId,
} from '@calculus/math-core';
import { RatioRootTestsAiBridgeCard } from './ratio-root-tests-ai-bridge-card';

interface RatioRootTestsStudioProps {
  locale: 'tr' | 'en';
}

export function RatioRootTestsStudio({ locale }: RatioRootTestsStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<RatioRootModelId>('ratio-factorial-exp');
  const [paramX, setParamX] = useState<number>(2.0);
  const [maxN, setMaxN] = useState<number>(10);

  const activeMeta = RATIO_ROOT_MODELS[modelId];

  const handleSelectModel = (newId: RatioRootModelId) => {
    const meta = RATIO_ROOT_MODELS[newId];
    setModelId(newId);
    setParamX(meta.defaultParamX);
    setMaxN(10);
  };

  const handleReset = () => {
    setModelId('ratio-factorial-exp');
    setParamX(RATIO_ROOT_MODELS['ratio-factorial-exp'].defaultParamX);
    setMaxN(10);
  };

  const simResult = useMemo(
    () =>
      simulateRatioRootTest({
        modelId,
        paramX,
        maxN,
      }),
    [modelId, paramX, maxN]
  );

  const visualGeom = useMemo(
    () => buildRatioRootVisualGeometry(simResult, 720, 300),
    [simResult]
  );

  const modelKeys: RatioRootModelId[] = [
    'ratio-factorial-exp',
    'ratio-poly-exp',
    'root-nth-power',
    'inconclusive-p-series',
  ];

  const renderVerdictBadge = () => {
    if (simResult.verdict === 'absolutely-convergent') {
      return isTr
        ? 'Karar: Mutlak Yakınsak (Absolutely Convergent)'
        : 'Verdict: Absolutely Convergent';
    }
    if (simResult.verdict === 'divergent') {
      return isTr ? 'Karar: Iraksak (Divergent)' : 'Verdict: Divergent';
    }
    if (simResult.verdict === 'inconclusive-convergent') {
      return isTr
        ? 'Karar: ρ = 1 Test Kararsız (p > 1 Yakınsak)'
        : 'Verdict: ρ = 1 Inconclusive (p > 1 Converges)';
    }
    return isTr
      ? 'Karar: ρ = 1 Test Kararsız (p ≤ 1 Iraksak)'
      : 'Verdict: ρ = 1 Inconclusive (p ≤ 1 Diverges)';
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="ratio-root-studio-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ MUTLAK YAKINSAMA (TEOREM 12), ORAN (TEOREM 13) VE KÖK TESTİ (TEOREM 14) STÜDYOSU'
              : 'INTERACTIVE ABSOLUTE CONVERGENCE (THM 12), RATIO (THM 13) & ROOT TEST (THM 14) STUDIO'}
          </span>
          <h2
            id="ratio-root-studio-heading"
            className="text-xl md:text-2xl font-bold text-slate-100"
          >
            {isTr
              ? 'Ardışık Oran r_n = |a_{n+1}/a_n|, n. Kök q_n = |a_n|^(1/n) ve Kritik Eşik ρ = 1'
              : 'Consecutive Ratio r_n = |a_{n+1}/a_n|, n-th Root q_n = |a_n|^(1/n) & Critical Threshold ρ = 1'}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            {isTr ? activeMeta.theoremNoteTr : activeMeta.theoremNoteEn}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600 transition-colors"
        >
          {isTr ? 'Varsayılanlara Sıfırla' : 'Reset to Defaults'}
        </button>
      </div>

      {/* Canonical Model Selector */}
      <div className="mb-6">
        <span className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
          {isTr
            ? 'Kanonik Mutlak Yakınsama / Oran / Kök Testi Modelini Seçin'
            : 'Select Canonical Absolute Convergence / Ratio / Root Test Model'}
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {modelKeys.map((k) => {
            const m = RATIO_ROOT_MODELS[k];
            const isSelected = k === modelId;
            return (
              <button
                key={k}
                type="button"
                onClick={() => handleSelectModel(k)}
                aria-pressed={isSelected}
                className={`text-left p-3 rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-emerald-950/70 border-emerald-400 text-slate-100 shadow-md'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="text-[11px] font-mono text-emerald-400 mb-0.5">
                  {isTr ? m.categoryTr : m.categoryEn}
                </div>
                <div className="text-xs font-bold leading-snug">
                  {isTr ? m.titleTr : m.titleEn}
                </div>
                <div className="text-[11px] font-mono text-slate-300 mt-1">
                  {m.latexSeries}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/70 border border-slate-800 rounded-lg p-4 mb-6">
        <div>
          <label
            htmlFor="ratio-root-n-slider"
            className="flex justify-between text-xs font-semibold text-slate-200 mb-1.5"
          >
            <span>
              {isTr
                ? `Terim Adım Sayısı N = ${simResult.maxN}`
                : `Number of Terms N = ${simResult.maxN}`}
            </span>
            <span className="font-mono text-emerald-400">N = {simResult.maxN}</span>
          </label>
          <input
            id="ratio-root-n-slider"
            type="range"
            min={5}
            max={25}
            step={1}
            value={maxN}
            onChange={(e) => setMaxN(Number(e.target.value))}
            aria-label={isTr ? 'Terim Adım Sayısı N' : 'Number of Terms N'}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
            <span>5</span>
            <span>10</span>
            <span>25</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="ratio-root-x-slider"
            className="flex justify-between text-xs font-semibold text-slate-200 mb-1.5"
          >
            <span>
              {isTr ? activeMeta.paramLabelTr : activeMeta.paramLabelEn} ={' '}
              {simResult.paramX.toFixed(2)}
            </span>
            <span className="font-mono text-emerald-400">
              x = {simResult.paramX.toFixed(2)}
            </span>
          </label>
          <input
            id="ratio-root-x-slider"
            type="range"
            min={activeMeta.minParamX}
            max={activeMeta.maxParamX}
            step={activeMeta.stepParamX}
            value={simResult.paramX}
            onChange={(e) => setParamX(Number(e.target.value))}
            aria-label={isTr ? 'Model Parametresi x' : 'Model Parameter x'}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
            <span>{activeMeta.minParamX.toFixed(2)}</span>
            <span>{activeMeta.defaultParamX.toFixed(2)}</span>
            <span>{activeMeta.maxParamX.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            {isTr
              ? `İşaretli Kısmi Toplam s_${simResult.maxN}`
              : `Signed Partial Sum s_${simResult.maxN}`}
          </div>
          <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
            s_{simResult.maxN} = {simResult.signedPartialSumAtMaxN.toFixed(4)}
          </div>
          <div className="text-[11px] font-mono text-slate-300 mt-0.5">
            |S_{simResult.maxN}| = ∑ |a_n| = {simResult.absPartialSumAtMaxN.toFixed(4)}
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            {isTr
              ? `Oran Testi Değeri r_${simResult.maxN} = |a_${simResult.maxN + 1}/a_${simResult.maxN}|`
              : `Ratio Test Value r_${simResult.maxN} = |a_${simResult.maxN + 1}/a_${simResult.maxN}|`}
          </div>
          <div className="text-lg font-mono font-bold text-sky-400 mt-1">
            r_{simResult.maxN} = {simResult.ratioAtMaxN.toFixed(4)}
          </div>
          <div className="text-[11px] text-slate-300 font-mono mt-0.5">
            {isTr ? 'Teorem 13: lim |a_{n+1}/a_n|' : 'Theorem 13: lim |a_{n+1}/a_n|'}
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            {isTr
              ? `Kök Testi Değeri q_${simResult.maxN} = |a_${simResult.maxN}|^(1/${simResult.maxN})`
              : `Root Test Value q_${simResult.maxN} = |a_${simResult.maxN}|^(1/${simResult.maxN})`}
          </div>
          <div className="text-lg font-mono font-bold text-amber-400 mt-1">
            q_{simResult.maxN} = {simResult.rootAtMaxN.toFixed(4)}
          </div>
          <div className="text-[11px] text-slate-300 font-mono mt-0.5">
            {isTr ? 'Teorem 14: lim |a_n|^(1/n)' : 'Theorem 14: lim |a_n|^(1/n)'}
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            {isTr
              ? 'Asimptotik Limit ρ ve Test Kararı'
              : 'Asymptotic Limit ρ & Test Verdict'}
          </div>
          <div
            className={`text-lg font-mono font-bold mt-1 ${
              simResult.verdict === 'absolutely-convergent'
                ? 'text-emerald-300'
                : simResult.verdict === 'divergent'
                ? 'text-rose-400'
                : 'text-amber-300'
            }`}
          >
            ρ = {simResult.limitRho.toFixed(4)}
          </div>
          <div
            className={`text-[11px] font-semibold mt-0.5 ${
              simResult.isConvergent ? 'text-emerald-300' : 'text-rose-400'
            }`}
          >
            {renderVerdictBadge()}
          </div>
        </div>
      </div>

      {/* 2D SVG Ratio & Root Convergence vs Critical Threshold ρ = 1 */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            {isTr
              ? 'Oran (r_n = |a_{n+1}/a_n|) ve Kök (q_n = |a_n|^(1/n)) Dizilerinin ρ = 1 Kritik Eşiğine Göre Yakınsaması'
              : 'Ratio (r_n = |a_{n+1}/a_n|) & Root (q_n = |a_n|^(1/n)) Convergence Against Critical Threshold ρ = 1'}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-sky-400">
              <span className="w-3 h-0.5 bg-sky-400 inline-block" />
              {isTr ? 'Oran r_n = |a_{n+1}/a_n|' : 'Ratio r_n = |a_{n+1}/a_n|'}
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-3 h-0.5 bg-amber-400 inline-block" />
              {isTr ? 'Kök q_n = |a_n|^(1/n)' : 'Root q_n = |a_n|^(1/n)'}
            </span>
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="w-3 h-0.5 bg-rose-400 inline-block border-t border-dashed" />
              {isTr ? 'Kritik Eşik ρ = 1.0' : 'Critical Threshold ρ = 1.0'}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${visualGeom.width} ${visualGeom.height}`}
          className="w-full h-auto bg-slate-950 rounded-lg border border-slate-900"
          role="img"
          aria-label={
            isTr
              ? `${activeMeta.titleTr} için r_n oranı, q_n kökü ve ρ = 1 kritik eşik grafiği`
              : `Ratio r_n, Root q_n, and critical threshold ρ = 1 plot for ${activeMeta.titleEn}`
          }
        >
          {/* Baseline */}
          <line
            x1={visualGeom.paddingLeft}
            y1={visualGeom.height - visualGeom.paddingBottom}
            x2={visualGeom.width - visualGeom.paddingRight}
            y2={visualGeom.height - visualGeom.paddingBottom}
            stroke="#334155"
            strokeWidth={1}
          />

          {/* Critical Threshold ρ = 1.0 */}
          <line
            x1={visualGeom.paddingLeft}
            y1={visualGeom.criticalRhoOneY}
            x2={visualGeom.width - visualGeom.paddingRight}
            y2={visualGeom.criticalRhoOneY}
            stroke="#fb7185"
            strokeWidth={1.5}
            strokeDasharray="6 4"
          />
          <text
            x={visualGeom.width - visualGeom.paddingRight - 6}
            y={visualGeom.criticalRhoOneY - 5}
            textAnchor="end"
            fill="#fda4af"
            fontSize={10}
            fontFamily="monospace"
          >
            ρ = 1.0 (Kritik Eşik / Threshold)
          </text>

          {/* Asymptotic Limit ρ Line */}
          <line
            x1={visualGeom.paddingLeft}
            y1={visualGeom.limitRhoY}
            x2={visualGeom.width - visualGeom.paddingRight}
            y2={visualGeom.limitRhoY}
            stroke="#34d399"
            strokeWidth={1.2}
            strokeDasharray="3 3"
          />

          {/* Subtle |a_n| Magnitude Bars at Bottom */}
          {visualGeom.points.map((pt) => {
            const barWidth = Math.max(
              6,
              Math.min(
                20,
                (visualGeom.width - visualGeom.paddingLeft - visualGeom.paddingRight) /
                  (simResult.maxN * 2.2)
              )
            );
            return (
              <g key={`bar-${pt.n}`}>
                <rect
                  x={pt.xSvg - barWidth / 2}
                  y={pt.absTermBarTopY}
                  width={barWidth}
                  height={pt.absTermBarHeight}
                  fill="rgba(16, 185, 129, 0.22)"
                  stroke="#10b981"
                  strokeWidth={0.8}
                />
                {(pt.n === 1 || pt.n === simResult.maxN || pt.n % 5 === 0) && (
                  <text
                    x={pt.xSvg}
                    y={visualGeom.height - 12}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize={10}
                    fontFamily="monospace"
                  >
                    n={pt.n}
                  </text>
                )}
              </g>
            );
          })}

          {/* Root Test Polyline q_n */}
          <path
            d={visualGeom.rootPolylineD}
            fill="none"
            stroke="#fbbf24"
            strokeWidth={2}
          />

          {/* Ratio Test Polyline r_n */}
          <path
            d={visualGeom.ratioPolylineD}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={2.2}
          />

          {/* Dots */}
          {visualGeom.points.map((pt) => (
            <g key={`dots-${pt.n}`}>
              <circle
                cx={pt.xSvg}
                cy={pt.rootY}
                r={3}
                fill="#fbbf24"
                stroke="#0f172a"
                strokeWidth={1}
              />
              <circle
                cx={pt.xSvg}
                cy={pt.ratioY}
                r={3.5}
                fill="#38bdf8"
                stroke="#0f172a"
                strokeWidth={1}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Accessible Data Table Equivalent */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            {isTr
              ? 'Mutlak Yakınsama, Oran ve Kök Testi Tablosu (a_n, |a_n|, r_n, q_n, s_n)'
              : 'Absolute Convergence, Ratio & Root Test Table (a_n, |a_n|, r_n, q_n, s_n)'}
          </h3>
          <span className="text-xs font-mono text-emerald-400">
            {activeMeta.latexTestExpression}
          </span>
        </div>
        <div
          className="overflow-x-auto max-h-60"
          tabIndex={0}
          role="region"
          aria-label={
            isTr
              ? 'Mutlak yakınsama, oran ve kök testi sayısal veri tablosu'
              : 'Absolute convergence, ratio and root test numerical data table'
          }
        >
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead className="bg-slate-900/90 text-slate-300 sticky top-0">
              <tr>
                <th className="py-2 px-3 border-b border-slate-800">n</th>
                <th className="py-2 px-3 border-b border-slate-800">a_n</th>
                <th className="py-2 px-3 border-b border-slate-800">|a_n|</th>
                <th className="py-2 px-3 border-b border-slate-800">
                  r_n = |a_(n+1)/a_n|
                </th>
                <th className="py-2 px-3 border-b border-slate-800">
                  q_n = |a_n|^(1/n)
                </th>
                <th className="py-2 px-3 border-b border-slate-800">s_n (Signed)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {simResult.steps.map((step) => (
                <tr key={step.n} className="hover:bg-slate-900/50">
                  <td className="py-1.5 px-3 text-slate-400">n = {step.n}</td>
                  <td className="py-1.5 px-3 text-emerald-300">
                    {step.an.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-slate-300">
                    {step.absAn.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-sky-300">
                    {step.ratioRn.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-amber-300">
                    {step.rootQn.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-slate-100">
                    {step.signedPartialSum.toFixed(4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI / Deep Learning Bridge Card */}
      <RatioRootTestsAiBridgeCard locale={locale} result={simResult} />
    </section>
  );
}

