'use client';

import React, { useState, useMemo } from 'react';
import type {
  RiemannLimitModelId,
  SigmaSeriesId,
} from '@calculus/math-core';
import {
  RIEMANN_LIMIT_MODELS,
  SIGMA_SERIES_MODELS,
  calculateRiemannLimit,
  calculateSigmaSeries,
  getRiemannLimitMeta,
  getSigmaSeriesMeta,
} from '@calculus/math-core';

type SigmaStudioProps = Readonly<{
  locale: string;
}>;

const SVG_WIDTH = 760;
const SVG_HEIGHT = 380;
const PADDING = { top: 35, right: 30, bottom: 45, left: 60 };

export function SigmaStudio({ locale }: SigmaStudioProps) {
  const isTr = locale === 'tr';

  // Mode: Series or Riemann Limit
  const [activeMode, setActiveMode] = useState<'series' | 'riemann'>('series');

  // Series selection
  const [selectedSeriesId, setSelectedSeriesId] = useState<SigmaSeriesId>('linear-integers');
  const currentSeriesMeta = getSigmaSeriesMeta(selectedSeriesId);
  const [seriesN, setSeriesN] = useState<number>(currentSeriesMeta.defaultN);

  // Riemann limit selection
  const [selectedRiemannId, setSelectedRiemannId] = useState<RiemannLimitModelId>('riemann-parabola');
  const currentRiemannMeta = getRiemannLimitMeta(selectedRiemannId);
  const [riemannN, setRiemannN] = useState<number>(10);

  // Handle series switch
  const handleSelectSeries = (id: SigmaSeriesId) => {
    setSelectedSeriesId(id);
    const meta = getSigmaSeriesMeta(id);
    setSeriesN(meta.defaultN);
  };

  // Handle Riemann model switch
  const handleSelectRiemann = (id: RiemannLimitModelId) => {
    setSelectedRiemannId(id);
    setRiemannN(10);
  };

  const handleReset = () => {
    setActiveMode('series');
    setSelectedSeriesId('linear-integers');
    setSeriesN(10);
    setSelectedRiemannId('riemann-parabola');
    setRiemannN(10);
  };

  // Math evaluations
  const seriesResult = useMemo(() => {
    return calculateSigmaSeries(selectedSeriesId, seriesN);
  }, [selectedSeriesId, seriesN]);

  const riemannResult = useMemo(() => {
    return calculateRiemannLimit(selectedRiemannId, riemannN);
  }, [selectedRiemannId, riemannN]);

  // SVG dimensions for Series Mode
  const { plotW, plotH, maxTermVal, maxPartialSum } = useMemo(() => {
    const pw = SVG_WIDTH - PADDING.left - PADDING.right;
    const ph = SVG_HEIGHT - PADDING.top - PADDING.bottom;
    const maxVal = Math.max(1, ...seriesResult.terms.map((t) => t.value));
    const maxPartial = Math.max(1, seriesResult.iteratedSum);
    return { plotW: pw, plotH: ph, maxTermVal: maxVal, maxPartialSum: maxPartial };
  }, [seriesResult]);

  return (
    <section
      className="sigma-studio rounded-2xl border border-slate-700/60 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-md"
      aria-labelledby="sigma-studio-heading"
    >
      {/* Studio Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
              {isTr ? 'İNTERAKTİF SİGMA ATÖLYESİ' : 'INTERACTIVE SIGMA STUDIO'}
            </span>
            <span className="text-xs text-slate-400">Thomas Ch. 5.2</span>
          </div>
          <h2 id="sigma-studio-heading" className="mt-1 text-xl font-bold text-slate-100">
            {isTr
              ? 'Sigma Notasyonu ve Riemann Toplamlarının Limiti'
              : 'Sigma Notation & Limits of Finite Sums'}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            {isTr
              ? 'Tek tek terim bloklarını toplayarak kapalı formülleri ve n sonsuza giderken Riemann toplamının analitik integrale yakınsamasını inceleyin.'
              : 'Sum discrete terms to verify algebraic closed forms and observe Riemann sums converging strictly to analytical integrals as n -> inf.'}
          </p>
        </div>

        {/* Mode Toggle Buttons */}
        <div className="flex rounded-xl bg-slate-800 p-1" role="group" aria-label={isTr ? 'Atölye Modu' : 'Studio Mode'}>
          <button
            type="button"
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeMode === 'series'
                ? 'bg-amber-500 text-slate-950 shadow-md ring-2 ring-amber-300'
                : 'text-slate-300 hover:text-white'
            }`}
            onClick={() => setActiveMode('series')}
          >
            {isTr ? '∑ Sigma Serileri' : '∑ Sigma Series'}
          </button>
          <button
            type="button"
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeMode === 'riemann'
                ? 'bg-sky-500 text-white shadow-md ring-2 ring-sky-300'
                : 'text-slate-300 hover:text-white'
            }`}
            onClick={() => setActiveMode('riemann')}
          >
            {isTr ? 'lim R_n (Riemann Limiti)' : 'lim R_n (Riemann Limits)'}
          </button>
        </div>
      </div>

      {/* SERIES MODE CONTROLS */}
      {activeMode === 'series' && (
        <>
          {/* Series Tabs */}
          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label={isTr ? 'Sigma Serisi Seçimi' : 'Sigma Series Selection'}>
            {SIGMA_SERIES_MODELS.map((m) => {
              const isSelected = selectedSeriesId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 ring-2 ring-amber-300'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                  onClick={() => handleSelectSeries(m.id)}
                >
                  {isTr ? m.nameTr : m.nameEn}
                </button>
              );
            })}
          </div>

          {/* Formula Banner */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/50 bg-slate-800/40 px-4 py-2.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-amber-400">{currentSeriesMeta.formulaLatex}</span>
              <span className="text-slate-500">=</span>
              <span className="font-semibold text-emerald-400">{currentSeriesMeta.closedFormLatex}</span>
            </div>
            <div className="text-slate-400">
              {isTr ? currentSeriesMeta.descriptionTr : currentSeriesMeta.descriptionEn}
            </div>
          </div>
        </>
      )}

      {/* RIEMANN LIMIT MODE CONTROLS */}
      {activeMode === 'riemann' && (
        <>
          {/* Riemann Model Tabs */}
          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label={isTr ? 'Riemann Modeli Seçimi' : 'Riemann Model Selection'}>
            {RIEMANN_LIMIT_MODELS.map((m) => {
              const isSelected = selectedRiemannId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25 ring-2 ring-sky-300'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                  onClick={() => handleSelectRiemann(m.id)}
                >
                  {isTr ? m.nameTr : m.nameEn}
                </button>
              );
            })}
          </div>

          {/* Riemann Formula Banner */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-700/50 bg-sky-950/30 px-4 py-2.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-sky-300">{currentRiemannMeta.functionLatex}</span>
              <span className="text-slate-400">üzerinde {currentRiemannMeta.intervalLatex}</span>
              <span className="text-slate-500">|</span>
              <span className="font-mono font-bold text-amber-300">{currentRiemannMeta.rationalSumLatex}</span>
            </div>
            <div className="font-semibold text-emerald-300">
              {isTr ? 'Analitik Kesin Alan:' : 'Exact Analytical Area:'} A = {currentRiemannMeta.exactArea.toFixed(5)}
            </div>
          </div>
        </>
      )}

      {/* Grid Layout: Visual Canvas & Controls */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Visual Canvas Column */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-700/70 bg-slate-950/70 p-3 shadow-inner lg:col-span-8">
          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              className="w-full h-auto min-w-[500px]"
              role="img"
              aria-label={
                activeMode === 'series'
                  ? isTr
                    ? 'Sigma terim blokları ve kümülatif toplam grafiği'
                    : 'Sigma term blocks and cumulative sum graph'
                  : isTr
                  ? 'Riemann toplamı yakınsama eğrisi'
                  : 'Riemann sum convergence curve'
              }
            >
              {/* Background grid */}
              <rect width={SVG_WIDTH} height={SVG_HEIGHT} fill="#0b1120" rx={12} />

              {/* Grid Lines */}
              <g stroke="#1e293b" strokeDasharray="3 3">
                {[0.25, 0.5, 0.75, 1.0].map((frac) => (
                  <line
                    key={frac}
                    x1={PADDING.left}
                    y1={PADDING.top + frac * plotH}
                    x2={PADDING.left + plotW}
                    y2={PADDING.top + frac * plotH}
                  />
                ))}
              </g>

              {/* X and Y Axes */}
              <line
                x1={PADDING.left}
                y1={PADDING.top + plotH}
                x2={PADDING.left + plotW}
                y2={PADDING.top + plotH}
                stroke="#64748b"
                strokeWidth={2}
              />
              <line
                x1={PADDING.left}
                y1={PADDING.top}
                x2={PADDING.left}
                y2={PADDING.top + plotH}
                stroke="#64748b"
                strokeWidth={2}
              />

              {/* SERIES MODE: RENDER TERM BARS */}
              {activeMode === 'series' && (
                <g>
                  {seriesResult.terms.map((term) => {
                    const barWidth = Math.max(4, (plotW / seriesResult.n) * 0.75);
                    const gap = (plotW / seriesResult.n) * 0.25;
                    const x = PADDING.left + (term.index - 1) * (barWidth + gap) + gap / 2;
                    const barHeight = (term.value / maxTermVal) * plotH;
                    const y = PADDING.top + plotH - barHeight;

                    return (
                      <g key={term.index}>
                        <rect
                          x={x}
                          y={y}
                          width={barWidth}
                          height={barHeight}
                          fill="#f59e0b"
                          fillOpacity={0.7}
                          stroke="#d97706"
                          strokeWidth={1.5}
                          rx={3}
                        >
                          <title>{`k = ${term.index}: a_${term.index} = ${term.value}, Toplam = ${term.partialSum}`}</title>
                        </rect>
                        {seriesResult.n <= 20 && (
                          <text
                            x={x + barWidth / 2}
                            y={PADDING.top + plotH + 16}
                            fill="#94a3b8"
                            fontSize={10}
                            fontFamily="monospace"
                            textAnchor="middle"
                          >
                            {term.index}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Cumulative Sum Line */}
                  {seriesResult.terms.length > 1 && (
                    <path
                      d={seriesResult.terms
                        .map((term, idx) => {
                          const x = PADDING.left + ((term.index - 0.5) / seriesResult.n) * plotW;
                          const y = PADDING.top + (1 - term.partialSum / maxPartialSum) * plotH;
                          return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                        })
                        .join(' ')}
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth={2.5}
                    />
                  )}
                </g>
              )}

              {/* RIEMANN LIMIT MODE: RENDER ASYMPTOTIC CONVERGENCE */}
              {activeMode === 'riemann' && (
                <g>
                  {/* Asymptote horizontal line (Limit) */}
                  {(() => {
                    const yLim = PADDING.top + (1 - riemannResult.exactArea / (riemannResult.exactArea * 1.5)) * plotH;
                    return (
                      <g>
                        <line
                          x1={PADDING.left}
                          y1={yLim}
                          x2={PADDING.left + plotW}
                          y2={yLim}
                          stroke="#10b981"
                          strokeWidth={2}
                          strokeDasharray="5 4"
                        />
                        <text
                          x={PADDING.left + plotW - 10}
                          y={yLim - 8}
                          fill="#34d399"
                          fontSize={11}
                          fontFamily="monospace"
                          fontWeight="bold"
                          textAnchor="end"
                        >
                          {`Limit = ${riemannResult.exactArea.toFixed(5)}`}
                        </text>
                      </g>
                    );
                  })()}

                  {/* Convergence Points */}
                  {riemannResult.convergenceSteps.map((step, idx) => {
                    const x = PADDING.left + (idx / (riemannResult.convergenceSteps.length - 1)) * plotW;
                    const y = PADDING.top + (1 - step.rnValue / (riemannResult.exactArea * 1.5)) * plotH;

                    return (
                      <g key={step.n}>
                        <circle cx={x} cy={y} r={5} fill="#38bdf8" stroke="#0284c7" strokeWidth={2} />
                        <text
                          x={x}
                          y={PADDING.top + plotH + 16}
                          fill="#94a3b8"
                          fontSize={10}
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          {`n=${step.n}`}
                        </text>
                        <text
                          x={x}
                          y={y - 10}
                          fill="#e2e8f0"
                          fontSize={10}
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          {step.rnValue.toFixed(4)}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}
            </svg>
          </div>

          {/* Visual Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
            {activeMode === 'series' ? (
              <>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-amber-500" />
                  <span>{isTr ? 'Terim Büyüklüğü a_k' : 'Term Magnitude a_k'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1 w-4 rounded bg-sky-400" />
                  <span>{isTr ? 'Kümülatif Kısmi Toplam S_k' : 'Cumulative Partial Sum S_k'}</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span>{isTr ? 'Hesaplanan R_n Değeri' : 'Calculated R_n Value'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-0.5 w-4 border-b-2 border-dashed border-emerald-400" />
                  <span>{isTr ? 'Analitik Asimptot (n -> ∞ Limiti)' : 'Analytical Asymptote (Limit)'}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          {/* Slider n Card */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {activeMode === 'series'
                ? isTr ? 'Terim Sayısı (n)' : 'Term Count (n)'
                : isTr ? 'Bölüntü Sayısı (n)' : 'Partition Count (n)'}
            </h3>

            <div className="mt-3">
              <div className="flex justify-between text-xs font-mono text-slate-300">
                <label htmlFor="sigma-n-slider">
                  {isTr ? 'n Değeri:' : 'Value of n:'}
                </label>
                <span className="font-bold text-amber-400">
                  {activeMode === 'series' ? seriesN : riemannN}
                </span>
              </div>
              <input
                id="sigma-n-slider"
                type="range"
                min={1}
                max={50}
                step={1}
                value={activeMode === 'series' ? seriesN : riemannN}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (activeMode === 'series') setSeriesN(val);
                  else setRiemannN(val);
                }}
                className="mt-1.5 w-full accent-amber-400"
              />

              {/* Quick Presets */}
              <div className="mt-2.5 flex justify-between gap-1">
                {[5, 10, 20, 50].map((presetN) => (
                  <button
                    key={presetN}
                    type="button"
                    onClick={() => {
                      if (activeMode === 'series') setSeriesN(presetN);
                      else setRiemannN(presetN);
                    }}
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-bold ${
                      (activeMode === 'series' ? seriesN : riemannN) === presetN
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    n={presetN}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Button */}
            <button
              id="sigma-reset-btn"
              type="button"
              onClick={handleReset}
              className="mt-4 w-full rounded-lg border border-slate-600 bg-slate-700/50 py-2 text-xs font-bold text-slate-200 transition-colors hover:bg-slate-600"
            >
              {isTr ? 'Varsayılanlara Sıfırla' : 'Reset to Defaults'}
            </button>
          </div>

          {/* Analytical Calculation Card */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              {activeMode === 'series'
                ? isTr ? 'Cebirsel Doğrulama Özeti' : 'Algebraic Verification Summary'
                : isTr ? 'Riemann Limiti Özeti' : 'Riemann Limit Summary'}
            </span>

            {activeMode === 'series' ? (
              <div className="mt-2 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-slate-300">
                  <span>{isTr ? 'İteratif Döngü Toplamı:' : 'Iterative Loop Sum:'}</span>
                  <span className="font-bold text-amber-300">
                    {seriesResult.iteratedSum.toLocaleString(isTr ? 'tr-TR' : 'en-US')}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>{isTr ? 'Kapalı Formül Değeri:' : 'Closed Form Formula:'}</span>
                  <span className="font-bold text-emerald-300">
                    {seriesResult.closedFormSum.toLocaleString(isTr ? 'tr-TR' : 'en-US')}
                  </span>
                </div>
                <div className="mt-3 rounded-lg bg-slate-900/80 p-2.5 text-center text-xs">
                  {seriesResult.matchesClosedForm ? (
                    <span className="font-bold text-emerald-400">
                      {isTr ? '✓ TAM MUTABAKAT: Döngü = Kapalı Formül' : '✓ EXACT MATCH: Loop = Formula'}
                    </span>
                  ) : (
                    <span className="font-bold text-rose-400">
                      {isTr ? '✗ Uyuşmazlık Mevcut' : '✗ Discrepancy Detected'}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-2 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-slate-300">
                  <span>{isTr ? `Hesaplanan R_${riemannN}:` : `Calculated R_${riemannN}:`}</span>
                  <span className="font-bold text-sky-300">
                    {riemannResult.currentRn.toFixed(5)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>{isTr ? 'Analitik Kesin Alan:' : 'Exact Analytical Area:'}</span>
                  <span className="font-bold text-emerald-300">
                    {riemannResult.exactArea.toFixed(5)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>{isTr ? 'Mutlak Limit Hatası:' : 'Absolute Limit Error:'}</span>
                  <span className="font-bold text-amber-300">
                    {riemannResult.absoluteError.toFixed(5)}
                  </span>
                </div>
                <div className="mt-3 rounded-lg bg-slate-900/80 p-2 text-center text-[11px] text-slate-300">
                  <span>lim (n → ∞) R_n = </span>
                  <span className="font-bold text-emerald-400">{riemannResult.limitValue.toFixed(5)}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TABLES SECTION */}
      {activeMode === 'series' ? (
        /* Term Expansion Table */
        <div className="mt-6">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            {isTr
              ? `Adım Adım Terim Ayrıştırma Tablosu (${seriesResult.terms.length} Terim)`
              : `Step-by-Step Term Expansion Table (${seriesResult.terms.length} Terms)`}
          </h3>
          <div
            tabIndex={0}
            role="region"
            aria-label={isTr ? 'Adım adım terim ayrıştırma tablosu' : 'Step-by-step term expansion table'}
            className="max-h-60 overflow-y-auto rounded-xl border border-slate-700/70 bg-slate-950/60"
          >
            <table className="min-w-full text-left text-xs">
              <thead className="sticky top-0 border-b border-slate-800 bg-slate-900 font-mono text-[11px] text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-2">{isTr ? 'İndeks (k)' : 'Index (k)'}</th>
                  <th scope="col" className="px-4 py-2">{isTr ? 'Terim Değeri (a_k)' : 'Term Value (a_k)'}</th>
                  <th scope="col" className="px-4 py-2">{isTr ? 'Kısmi Toplam (S_k)' : 'Partial Sum (S_k)'}</th>
                  <th scope="col" className="px-4 py-2">{isTr ? 'Genel Toplama Oranı' : 'Share of Total'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
                {seriesResult.terms.map((term) => {
                  const share = ((term.value / seriesResult.iteratedSum) * 100).toFixed(1);
                  return (
                    <tr key={term.index} className={term.index % 2 === 0 ? 'bg-slate-900/30' : 'bg-transparent'}>
                      <td className="px-4 py-1.5 font-bold text-amber-400">{term.index}</td>
                      <td className="px-4 py-1.5 text-sky-300">{term.value}</td>
                      <td className="px-4 py-1.5 font-bold text-emerald-300">{term.partialSum}</td>
                      <td className="px-4 py-1.5 text-slate-400">%{share}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Riemann Limits Table */
        <div className="mt-6">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            {isTr
              ? 'n Sonsuza Giderken Riemann Toplamı Asimptotik Yakınsama Tablosu'
              : 'Asymptotic Riemann Sum Convergence Table as n -> infinity'}
          </h3>
          <div
            tabIndex={0}
            role="region"
            aria-label={isTr ? 'Riemann toplamı yakınsama tablosu' : 'Riemann sum convergence table'}
            className="max-h-60 overflow-y-auto rounded-xl border border-slate-700/70 bg-slate-950/60"
          >
            <table className="min-w-full text-left text-xs">
              <thead className="sticky top-0 border-b border-slate-800 bg-slate-900 font-mono text-[11px] text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-2">n</th>
                  <th scope="col" className="px-4 py-2">{isTr ? 'Hesaplanan R_n' : 'Calculated R_n'}</th>
                  <th scope="col" className="px-4 py-2">{isTr ? 'Kesin Alan (Limit)' : 'Exact Area (Limit)'}</th>
                  <th scope="col" className="px-4 py-2">{isTr ? 'Mutlak Hata |R_n - A|' : 'Absolute Error'}</th>
                  <th scope="col" className="px-4 py-2">{isTr ? 'O(1/n) Katkısı' : 'O(1/n) Term'}</th>
                  <th scope="col" className="px-4 py-2">{isTr ? 'O(1/n²) Katkısı' : 'O(1/n²) Term'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
                {riemannResult.convergenceSteps.map((step) => (
                  <tr key={step.n} className={step.n === riemannN ? 'bg-sky-950/40' : 'bg-transparent'}>
                    <td className="px-4 py-1.5 font-bold text-amber-400">{step.n}</td>
                    <td className="px-4 py-1.5 font-bold text-sky-300">{step.rnValue.toFixed(5)}</td>
                    <td className="px-4 py-1.5 text-emerald-300">{step.exactArea.toFixed(5)}</td>
                    <td className="px-4 py-1.5 text-rose-300">{step.absoluteError.toFixed(6)}</td>
                    <td className="px-4 py-1.5 text-slate-400">{step.asymptoticTerm1.toFixed(6)}</td>
                    <td className="px-4 py-1.5 text-slate-400">{step.asymptoticTerm2.toFixed(6)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
