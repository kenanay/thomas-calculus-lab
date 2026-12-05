'use client';

import React, { useMemo, useState } from 'react';
import {
  ALTERNATING_SERIES_MODELS,
  buildAlternatingVisualGeometry,
  simulateAlternatingSeries,
  type AlternatingSeriesModelId,
} from '@calculus/math-core';
import { AlternatingSeriesAiBridgeCard } from './alternating-series-ai-bridge-card';

interface AlternatingSeriesStudioProps {
  locale: 'tr' | 'en';
}

export function AlternatingSeriesStudio({ locale }: AlternatingSeriesStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<AlternatingSeriesModelId>('alt-harmonic');
  const [paramP, setParamP] = useState<number>(1.0);
  const [maxN, setMaxN] = useState<number>(10);

  const activeMeta = ALTERNATING_SERIES_MODELS[modelId];

  const handleSelectModel = (newId: AlternatingSeriesModelId) => {
    const meta = ALTERNATING_SERIES_MODELS[newId];
    setModelId(newId);
    setParamP(meta.defaultParamP);
    setMaxN(10);
  };

  const handleReset = () => {
    setModelId('alt-harmonic');
    setParamP(ALTERNATING_SERIES_MODELS['alt-harmonic'].defaultParamP);
    setMaxN(10);
  };

  const simResult = useMemo(
    () =>
      simulateAlternatingSeries({
        modelId,
        paramP,
        maxN,
      }),
    [modelId, paramP, maxN]
  );

  const visualGeom = useMemo(
    () => buildAlternatingVisualGeometry(simResult, 720, 300),
    [simResult]
  );

  const modelKeys: AlternatingSeriesModelId[] = [
    'alt-harmonic',
    'alt-p-series',
    'alt-leibniz-pi4',
    'alt-nonmonotonic-trap',
  ];

  const renderClassBadge = () => {
    if (simResult.convergenceClass === 'conditionally-convergent') {
      return isTr
        ? 'Sınıf: Koşullu Yakınsak (Conditionally Convergent)'
        : 'Class: Conditionally Convergent';
    }
    if (simResult.convergenceClass === 'absolutely-convergent') {
      return isTr
        ? 'Sınıf: Mutlak Yakınsak (Absolutely Convergent)'
        : 'Class: Absolutely Convergent';
    }
    return isTr ? 'Sınıf: Iraksak (Divergent)' : 'Class: Divergent';
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="alternating-series-studio-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ ALTERNANSLI SERİ (TEOREM 15), KALAN KESTİRİMİ (TEOREM 16) VE KOŞULLU YAKINSAMA STÜDYOSU'
              : 'INTERACTIVE ALTERNATING SERIES (THM 15), ESTIMATION (THM 16) & CONDITIONAL CONVERGENCE STUDIO'}
          </span>
          <h2
            id="alternating-series-studio-heading"
            className="text-xl md:text-2xl font-bold text-slate-100"
          >
            {isTr
              ? 'Kısmi Toplamların Hedef L Çevresinde Salınımı ve |L - s_n| ≤ u_{n+1} Kıskacı'
              : 'Oscillation of Partial Sums Around Target L & |L - s_n| ≤ u_{n+1} Error Bracket'}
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
            ? 'Kanonik Alternanslı Seri Modelini Seçin'
            : 'Select Canonical Alternating Series Model'}
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {modelKeys.map((k) => {
            const m = ALTERNATING_SERIES_MODELS[k];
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
            htmlFor="alternating-n-slider"
            className="flex justify-between text-xs font-semibold text-slate-200 mb-1.5"
          >
            <span>
              {isTr
                ? `Kısmi Toplam Adım Sayısı N = ${simResult.maxN}`
                : `Partial Sum Step Count N = ${simResult.maxN}`}
            </span>
            <span className="font-mono text-emerald-400">N = {simResult.maxN}</span>
          </label>
          <input
            id="alternating-n-slider"
            type="range"
            min={4}
            max={24}
            step={1}
            value={maxN}
            onChange={(e) => setMaxN(Number(e.target.value))}
            aria-label={
              isTr ? 'Kısmi Toplam Adım Sayısı N' : 'Partial Sum Step Count N'
            }
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
            <span>4</span>
            <span>10</span>
            <span>24</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="alternating-p-slider"
            className="flex justify-between text-xs font-semibold text-slate-200 mb-1.5"
          >
            <span>
              {isTr ? activeMeta.paramLabelTr : activeMeta.paramLabelEn} ={' '}
              {simResult.paramP.toFixed(2)}
            </span>
            <span className="font-mono text-emerald-400">
              p = {simResult.paramP.toFixed(2)}
            </span>
          </label>
          <input
            id="alternating-p-slider"
            type="range"
            min={activeMeta.minParamP}
            max={activeMeta.maxParamP}
            step={activeMeta.stepParamP}
            value={simResult.paramP}
            onChange={(e) => setParamP(Number(e.target.value))}
            aria-label={isTr ? 'Model Parametresi p' : 'Model Parameter p'}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
            <span>{activeMeta.minParamP.toFixed(2)}</span>
            <span>{activeMeta.defaultParamP.toFixed(2)}</span>
            <span>{activeMeta.maxParamP.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            {isTr
              ? `Kısmi Toplam s_${simResult.maxN} & Hedef L`
              : `Partial Sum s_${simResult.maxN} & Target L`}
          </div>
          <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
            s_{simResult.maxN} = {simResult.partialSumAtMaxN.toFixed(4)}
          </div>
          <div className="text-[11px] font-mono text-slate-300 mt-0.5">
            {simResult.exactLimitL !== null
              ? `L = ${simResult.exactLimitL.toFixed(4)} (s_${simResult.maxN + 1} = ${simResult.nextPartialSumAtMaxN.toFixed(4)})`
              : isTr
              ? 'L = ∞ (Iraksak)'
              : 'L = ∞ (Divergent)'}
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            {isTr
              ? `Teorem 16 Hata Sınırı u_${simResult.maxN + 1}`
              : `Theorem 16 Error Bound u_${simResult.maxN + 1}`}
          </div>
          <div className="text-lg font-mono font-bold text-sky-400 mt-1">
            {simResult.theorem16ErrorBound !== null
              ? `u_${simResult.maxN + 1} = ${simResult.theorem16ErrorBound.toFixed(4)}`
              : isTr
              ? 'Geçersiz (Koşul 2 İhlali)'
              : 'N/A (Cond. 2 Violated)'}
          </div>
          <div className="text-[11px] text-slate-300 font-mono mt-0.5">
            {simResult.trueErrorAtMaxN !== null
              ? `|L - s_${simResult.maxN}| = ${simResult.trueErrorAtMaxN.toFixed(4)} ≤ u_${
                  simResult.maxN + 1
                }`
              : isTr
              ? 'u_n azalan değil'
              : 'u_n not decreasing'}
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            {isTr
              ? 'Teorem 15 (Leibniz) 3 Koşul Denetimi'
              : 'Theorem 15 (Leibniz) 3 Conditions Check'}
          </div>
          <div className="text-sm font-mono font-bold text-amber-300 mt-1">
            {simResult.leibnizConditionsHold
              ? isTr
                ? '✓ 3/3 Koşul Sağlandı'
                : '✓ 3/3 Conditions Met'
              : isTr
              ? '✗ Koşul 2 İhlal Edildi (u_n ≥ u_{n+1})'
              : '✗ Condition 2 Violated (u_n ≥ u_{n+1})'}
          </div>
          <div className="text-[11px] text-slate-300 font-mono mt-0.5">
            1) u_n &gt; 0 ✓ &nbsp; 2) u_n ≥ u_{'{'}n+1{'}'}{' '}
            {simResult.cond2Nonincreasing ? '✓' : '✗'} &nbsp; 3) u_n → 0 ✓
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            {isTr
              ? 'Yakınsama Sınıfı & Mutlak Toplam'
              : 'Convergence Class & Absolute Sum'}
          </div>
          <div
            className={`text-sm font-bold mt-1 ${
              simResult.convergenceClass === 'absolutely-convergent'
                ? 'text-emerald-300'
                : simResult.convergenceClass === 'conditionally-convergent'
                ? 'text-sky-300'
                : 'text-rose-400'
            }`}
          >
            {renderClassBadge()}
          </div>
          <div className="text-[11px] font-mono text-slate-300 mt-0.5">
            ∑ |a_n| (N={simResult.maxN}) = {simResult.absPartialSumAtMaxN.toFixed(4)}
          </div>
        </div>
      </div>

      {/* 2D SVG Alternating Partial Sums Zigzag & Odd/Even Bracketing Envelopes */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            {isTr
              ? 'Alternanslı Kısmi Toplamların (s_n) Hedef L Çevresinde Salınımı (Tek s_{2m-1} Üst Zarf & Çift s_{2m} Alt Zarf)'
              : 'Oscillation of Alternating Partial Sums (s_n) Around Target L (Odd s_{2m-1} Upper & Even s_{2m} Lower Envelopes)'}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-3 h-0.5 bg-emerald-400 inline-block" />
              {isTr ? 'Zikzak Kısmi Toplam s_n' : 'Zigzag Partial Sum s_n'}
            </span>
            <span className="flex items-center gap-1.5 text-sky-400">
              <span className="w-3 h-0.5 bg-sky-400 inline-block" />
              {isTr ? 'Tek İndis Üst Zarf s_{2m-1}' : 'Odd Upper Envelope s_{2m-1}'}
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-3 h-0.5 bg-amber-400 inline-block" />
              {isTr ? 'Çift İndis Alt Zarf s_{2m}' : 'Even Lower Envelope s_{2m}'}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${visualGeom.width} ${visualGeom.height}`}
          className="w-full h-auto bg-slate-950 rounded-lg border border-slate-900"
          role="img"
          aria-label={
            isTr
              ? `${activeMeta.titleTr} için s_n kısmi toplam salınımı ve hedef L grafiği`
              : `Alternating partial sum oscillation s_n and target L plot for ${activeMeta.titleEn}`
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

          {/* Target Sum L Line */}
          {visualGeom.limitLineY !== null && simResult.exactLimitL !== null && (
            <g>
              <line
                x1={visualGeom.paddingLeft}
                y1={visualGeom.limitLineY}
                x2={visualGeom.width - visualGeom.paddingRight}
                y2={visualGeom.limitLineY}
                stroke="#f43f5e"
                strokeWidth={1.6}
                strokeDasharray="6 4"
              />
              <text
                x={visualGeom.width - visualGeom.paddingRight - 6}
                y={visualGeom.limitLineY - 6}
                textAnchor="end"
                fill="#fda4af"
                fontSize={10}
                fontFamily="monospace"
              >
                L = {simResult.exactLimitL.toFixed(4)}
              </text>
            </g>
          )}

          {/* Odd Upper Envelope s_{2m-1} */}
          <path
            d={visualGeom.oddUpperEnvelopeD}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={1.3}
            strokeDasharray="4 3"
          />

          {/* Even Lower Envelope s_{2m} */}
          <path
            d={visualGeom.evenLowerEnvelopeD}
            fill="none"
            stroke="#fbbf24"
            strokeWidth={1.3}
            strokeDasharray="4 3"
          />

          {/* Main Zigzag Partial Sum Trajectory s_n */}
          <path
            d={visualGeom.zigzagPolylineD}
            fill="none"
            stroke="#10b981"
            strokeWidth={2.2}
          />

          {/* Points & X-axis labels */}
          {visualGeom.points.map((pt) => {
            const isOdd = pt.n % 2 === 1;
            return (
              <g key={`pt-${pt.n}`}>
                <circle
                  cx={pt.xSvg}
                  cy={pt.partialSumY}
                  r={3.5}
                  fill={isOdd ? '#38bdf8' : '#fbbf24'}
                  stroke="#0f172a"
                  strokeWidth={1}
                />
                {(pt.n === 1 || pt.n === simResult.maxN || pt.n % 4 === 0) && (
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
        </svg>
      </div>

      {/* Accessible Data Table Equivalent */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            {isTr
              ? 'Alternanslı Seri ve Kalan Kestirimi Tablosu (a_n, u_n, s_n, |L - s_n|, u_{n+1})'
              : 'Alternating Series & Remainder Estimation Table (a_n, u_n, s_n, |L - s_n|, u_{n+1})'}
          </h3>
          <span className="text-xs font-mono text-emerald-400">
            {activeMeta.latexExactSum}
          </span>
        </div>
        <div
          className="overflow-x-auto max-h-60"
          tabIndex={0}
          role="region"
          aria-label={
            isTr
              ? 'Alternanslı seri kısmi toplam ve hata sınırı sayısal veri tablosu'
              : 'Alternating series partial sum and error bound numerical data table'
          }
        >
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead className="bg-slate-900/90 text-slate-300 sticky top-0">
              <tr>
                <th className="py-2 px-3 border-b border-slate-800">n</th>
                <th className="py-2 px-3 border-b border-slate-800">
                  a_n = (-1)^(n-1) u_n
                </th>
                <th className="py-2 px-3 border-b border-slate-800">u_n = |a_n|</th>
                <th className="py-2 px-3 border-b border-slate-800">s_n</th>
                <th className="py-2 px-3 border-b border-slate-800">|L - s_n|</th>
                <th className="py-2 px-3 border-b border-slate-800">
                  u_(n+1) (Teorem 16 Sınırı)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {simResult.steps.map((step) => (
                <tr key={step.n} className="hover:bg-slate-900/50">
                  <td className="py-1.5 px-3 text-slate-400">n = {step.n}</td>
                  <td
                    className={`py-1.5 px-3 ${
                      step.an >= 0 ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    {step.an >= 0 ? `+${step.an.toFixed(4)}` : step.an.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-slate-300">
                    {step.un.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-sky-300">
                    {step.partialSumSn.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-amber-300">
                    {step.trueAbsError !== null
                      ? step.trueAbsError.toFixed(4)
                      : '—'}
                  </td>
                  <td className="py-1.5 px-3 text-emerald-300">
                    {step.nextUnBound.toFixed(4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI / Numerical Approximation Bridge Card */}
      <AlternatingSeriesAiBridgeCard locale={locale} result={simResult} />
    </section>
  );
}

