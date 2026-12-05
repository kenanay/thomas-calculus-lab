'use client';

import React, { useState, useId } from 'react';
import type { SequenceModelId } from '@calculus/math-core';
import {
  SEQUENCE_MODELS,
  solveSequenceModel,
  generateSequenceVisualGeometry,
} from '@calculus/math-core';

interface StudioProps {
  locale: 'tr' | 'en';
}

export function SequencesStudio({ locale }: StudioProps) {
  const isTr = locale === 'tr';
  const maxNInputId = useId();
  const epsInputId = useId();
  const paramInputId = useId();

  const [selectedModelId, setSelectedModelId] =
    useState<SequenceModelId>('compound-euler');
  const [maxN, setMaxN] = useState<number>(35);
  const [epsilon, setEpsilon] = useState<number>(0.05);
  const [customParam, setCustomParam] = useState<number>(1.0);
  const [showEpsilonTube, setShowEpsilonTube] = useState<boolean>(true);
  const [showEnvelopes, setShowEnvelopes] = useState<boolean>(true);

  const model = SEQUENCE_MODELS[selectedModelId];

  const handleModelChange = (id: SequenceModelId) => {
    setSelectedModelId(id);
    const nextModel = SEQUENCE_MODELS[id];
    setMaxN(nextModel.defaultMaxN);
    setEpsilon(nextModel.defaultEpsilon);
    setCustomParam(nextModel.defaultParam);
  };

  const handleReset = () => {
    setMaxN(model.defaultMaxN);
    setEpsilon(model.defaultEpsilon);
    setCustomParam(model.defaultParam);
    setShowEpsilonTube(true);
    setShowEnvelopes(true);
  };

  const simulationResult = solveSequenceModel(
    selectedModelId,
    maxN,
    epsilon,
    customParam
  );

  const geometry = generateSequenceVisualGeometry(simulationResult);

  const modelKeys: SequenceModelId[] = [
    'compound-euler',
    'squeeze-damped',
    'nth-root-n',
    'heron-recursive',
  ];

  const insideCount = simulationResult.terms.filter((t) => t.withinEpsilon).length;

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="sequences-studio-heading"
    >
      {/* Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ SONSUZ DİZİLER VE ε-N KORİDORU STÜDYOSU'
              : 'INTERACTIVE INFINITE SEQUENCES & ε-N CORRIDOR STUDIO'}
          </span>
          <h2 id="sequences-studio-heading" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Dizi Terimleri {a_n}, ε-N Yakınsama Tüpü ve Sıkıştırma Teoremi'
              : 'Sequence Terms {a_n}, ε-N Convergence Tube & Sandwich Theorem'}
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
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
          {isTr ? 'Kanonik Dizi Modelini Seçin' : 'Select Canonical Sequence Model'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {modelKeys.map((key) => {
            const m = SEQUENCE_MODELS[key];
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
                  {m.formulaLatex}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Sliders & Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 mb-6">
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={maxNInputId} className="text-xs font-semibold text-slate-300">
              {isTr ? 'Terim Sayısı n_max' : 'Term Count n_max'} = {maxN}
            </label>
            <span className="text-xs font-mono text-emerald-400 font-bold">{maxN}</span>
          </div>
          <input
            id={maxNInputId}
            type="range"
            min="10"
            max="60"
            step="1"
            value={maxN}
            onChange={(e) => setMaxN(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={epsInputId} className="text-xs font-semibold text-slate-300">
              {isTr ? 'Hata Toleransı ε' : 'Error Tolerance ε'} = {epsilon.toFixed(2)}
            </label>
            <span className="text-xs font-mono text-amber-400 font-bold">
              {epsilon.toFixed(2)}
            </span>
          </div>
          <input
            id={epsInputId}
            type="range"
            min="0.01"
            max="0.25"
            step="0.01"
            value={epsilon}
            onChange={(e) => setEpsilon(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={paramInputId} className="text-xs font-semibold text-slate-300">
              {selectedModelId === 'compound-euler'
                ? isTr
                  ? 'Üs Parametresi x'
                  : 'Exponent Parameter x'
                : selectedModelId === 'squeeze-damped'
                  ? isTr
                    ? 'Salınım Frekansı k'
                    : 'Oscillation Frequency k'
                  : selectedModelId === 'nth-root-n'
                    ? isTr
                      ? 'Çarpan Katsayısı c'
                      : 'Scale Coefficient c'
                    : isTr
                      ? 'Karekök Hedefi S'
                      : 'Square Root Target S'}
            </label>
            <span className="text-xs font-mono text-cyan-400 font-bold">
              {customParam.toFixed(2)}
            </span>
          </div>
          <input
            id={paramInputId}
            type="range"
            min="0.5"
            max={selectedModelId === 'heron-recursive' ? '5.0' : '1.2'}
            step="0.1"
            value={customParam}
            onChange={(e) => setCustomParam(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Display Toggles */}
        <div className="md:col-span-3 flex flex-wrap items-center gap-6 pt-2 border-t border-slate-800 text-xs">
          <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300">
            <input
              type="checkbox"
              checked={showEpsilonTube}
              onChange={(e) => setShowEpsilonTube(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-emerald-500 focus:ring-emerald-500"
            />
            <span>
              {isTr
                ? 'ε-Tüpü Koridoru [L - ε, L + ε] ve N Eşiği'
                : 'Show ε-Tube Corridor [L - ε, L + ε] & Threshold N'}
            </span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300">
            <input
              type="checkbox"
              checked={showEnvelopes}
              onChange={(e) => setShowEnvelopes(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-emerald-500 focus:ring-emerald-500"
            />
            <span>
              {isTr
                ? 'Sıkıştırma (Sandwich) Zarf Eğrileri (±1/n)'
                : 'Show Sandwich Bounding Envelopes (±1/n)'}
            </span>
          </label>
        </div>
      </div>

      {/* Main Sequence Plot SVG */}
      <div className="mb-6 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 mb-3 gap-2 border-b border-slate-800 pb-2">
          <span className="font-semibold text-slate-200">
            {isTr
              ? 'Ayrık Dizi Grafiği (n, a_n) ve ε-N Yakınsama Şeridi'
              : 'Discrete Sequence Plot (n, a_n) & ε-N Convergence Band'}
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
              <span className="text-emerald-300">
                {isTr ? 'Tüp İçinde (|a_n - L| < ε)' : 'Inside ε-Tube (|a_n - L| < ε)'}
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              <span className="text-amber-300">
                {isTr ? 'Tüp Dışında (|a_n - L| ≥ ε)' : 'Outside ε-Tube (|a_n - L| ≥ ε)'}
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
              <span className="text-cyan-300">
                L = {simulationResult.limitL.toFixed(4)}
              </span>
            </span>
          </div>
        </div>

        <svg
          viewBox={geometry.viewBox}
          className="w-full h-auto select-none bg-slate-900/50 rounded-lg border border-slate-800 p-2"
          role="img"
          aria-label={isTr ? 'Sonsuz Dizi Yakınsama Grafiği' : 'Infinite Sequence Convergence Plot'}
        >
          {/* Axes */}
          <line x1="48" y1="288" x2="596" y2="288" stroke="#334155" strokeWidth="1.5" />
          <line x1="48" y1="22" x2="48" y2="288" stroke="#334155" strokeWidth="1.5" />
          <text x="585" y="306" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            n
          </text>
          <text x="18" y="24" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            a_n
          </text>

          {/* Epsilon Corridor Shaded Band */}
          {showEpsilonTube && (
            <g>
              <rect
                x="48"
                y={Math.min(geometry.epsUpperPy, geometry.epsLowerPy)}
                width="548"
                height={Math.max(2, Math.abs(geometry.epsLowerPy - geometry.epsUpperPy))}
                fill="#10b981"
                opacity="0.14"
              />
              <line
                x1="48"
                y1={geometry.epsUpperPy}
                x2="596"
                y2={geometry.epsUpperPy}
                stroke="#34d399"
                strokeWidth="1"
                strokeDasharray="3 3"
                opacity="0.7"
              />
              <line
                x1="48"
                y1={geometry.epsLowerPy}
                x2="596"
                y2={geometry.epsLowerPy}
                stroke="#34d399"
                strokeWidth="1"
                strokeDasharray="3 3"
                opacity="0.7"
              />
            </g>
          )}

          {/* Exact Limit Line y = L */}
          <line
            x1="48"
            y1={geometry.limitLinePy}
            x2="596"
            y2={geometry.limitLinePy}
            stroke="#22d3ee"
            strokeWidth="1.6"
            strokeDasharray="6 3"
          />
          <text
            x="520"
            y={Math.max(18, geometry.limitLinePy - 6)}
            fill="#67e8f9"
            fontSize="9.5"
            fontFamily="monospace"
            fontWeight="bold"
          >
            L = {simulationResult.limitL.toFixed(4)}
          </text>

          {/* Threshold N Vertical Line */}
          {showEpsilonTube && geometry.thresholdNPx !== null && (
            <g>
              <line
                x1={geometry.thresholdNPx}
                y1="22"
                x2={geometry.thresholdNPx}
                y2="288"
                stroke="#a855f7"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x={Math.min(535, geometry.thresholdNPx + 5)}
                y="36"
                fill="#d8b4fe"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="bold"
              >
                N(ε) = {simulationResult.thresholdN}
              </text>
            </g>
          )}

          {/* Squeeze Envelopes */}
          {showEnvelopes && geometry.lowerEnvelopePathD && geometry.upperEnvelopePathD && (
            <g>
              <path
                d={geometry.upperEnvelopePathD}
                fill="none"
                stroke="#f43f5e"
                strokeWidth="1.4"
                strokeDasharray="4 3"
                opacity="0.75"
              />
              <path
                d={geometry.lowerEnvelopePathD}
                fill="none"
                stroke="#f43f5e"
                strokeWidth="1.4"
                strokeDasharray="4 3"
                opacity="0.75"
              />
            </g>
          )}

          {/* Discrete Sequence Dots */}
          {geometry.termDots.map((dot) => (
            <circle
              key={dot.n}
              cx={dot.px}
              cy={dot.py}
              r="3.6"
              fill={dot.withinEpsilon ? '#10b981' : '#f59e0b'}
              stroke="#0f172a"
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      {/* Summary & Theorem 6 Diagnostic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="p-4 rounded-xl border bg-emerald-950/60 border-emerald-500/50 text-emerald-300">
          <span className="text-[10px] uppercase font-bold tracking-wider block text-emerald-400 mb-1">
            {isTr ? 'Analitik Limit Değeri (L)' : 'Analytical Limit (L)'}
          </span>
          <div className="font-mono font-bold text-base">
            L = {simulationResult.limitL.toFixed(4)}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {isTr ? model.theoremBadgeTr : model.theoremBadgeEn}
          </p>
        </div>

        <div className="p-4 rounded-xl border bg-purple-950/60 border-purple-500/50 text-purple-300">
          <span className="text-[10px] uppercase font-bold tracking-wider block text-purple-400 mb-1">
            {isTr ? 'ε-N Eşik İndisi N(ε)' : 'ε-N Threshold Index N(ε)'}
          </span>
          <div className="font-mono font-bold text-base">
            N({epsilon.toFixed(2)}) = {simulationResult.thresholdN ?? '>500'}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {isTr
              ? `${insideCount} / ${maxN} terim ε-koridoru içinde.`
              : `${insideCount} / ${maxN} terms inside ε-corridor.`}
          </p>
        </div>

        <div className="p-4 rounded-xl border bg-cyan-950/60 border-cyan-500/50 text-cyan-300">
          <span className="text-[10px] uppercase font-bold tracking-wider block text-cyan-400 mb-1">
            {isTr ? 'Monotonluk & Sınırlılık (Teorem 6)' : 'Monotonicity & Bounds (Theorem 6)'}
          </span>
          <div className="font-mono font-bold text-sm">
            [{simulationResult.lowerBound.toFixed(3)}, {simulationResult.upperBound.toFixed(3)}]
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {simulationResult.monotonicity === 'strictly-increasing'
              ? isTr
                ? 'Monoton Artan & Sınırlı (Teorem 6 ✓)'
                : 'Strictly Increasing & Bounded (Thm 6 ✓)'
              : simulationResult.monotonicity === 'strictly-decreasing'
                ? isTr
                  ? 'Monoton Azalan & Sınırlı (Teorem 6 ✓)'
                  : 'Strictly Decreasing & Bounded (Thm 6 ✓)'
                : simulationResult.monotonicity === 'eventually-decreasing'
                  ? isTr
                    ? 'n ≥ 3 İçin Monoton Azalan (Teorem 6 ✓)'
                    : 'Decreasing for n ≥ 3 (Thm 6 ✓)'
                  : isTr
                    ? 'Salınımlı Sıkışan Dizi (Teorem 2 ✓)'
                    : 'Oscillating Squeezed Sequence (Thm 2 ✓)'}
          </p>
        </div>

        <div className="p-4 rounded-xl border bg-amber-950/60 border-amber-500/50 text-amber-300">
          <span className="text-[10px] uppercase font-bold tracking-wider block text-amber-400 mb-1">
            {isTr ? 'Örnek Terim & Kalıntı Hatası' : 'Sample Term & Residual Error'}
          </span>
          <div className="font-mono font-bold text-sm">
            {(() => {
              const sampleIdx = Math.min(20, maxN) - 1;
              const samplePt = simulationResult.terms[sampleIdx]!;
              return `a_${samplePt.n} = ${samplePt.an.toFixed(4)}`;
            })()}
          </div>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">
            {(() => {
              const sampleIdx = Math.min(20, maxN) - 1;
              const samplePt = simulationResult.terms[sampleIdx]!;
              return `|a_${samplePt.n} - L| = ${samplePt.errorFromLimit.toFixed(4)}`;
            })()}
          </p>
        </div>
      </div>

      {/* Numerical Data Table */}
      <div
        tabIndex={0}
        role="region"
        aria-label={isTr ? 'Dizi Terimleri Sayısal Veri Tablosu' : 'Sequence Terms Numerical Data Table'}
        className="bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto focus:outline-none focus:ring-1 focus:ring-emerald-500"
      >
        <span className="text-xs font-semibold text-slate-300 block mb-2">
          {isTr
            ? 'Dizi Terimleri {a_n} ve ε-Koridoru Yakınsama Tablosu'
            : 'Sequence Terms {a_n} and ε-Corridor Convergence Table'}
        </span>
        <table className="w-full text-left text-xs font-mono text-slate-300">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-2 px-3">İndis n</th>
              <th className="py-2 px-3">Terim a_n</th>
              <th className="py-2 px-3">Limit L</th>
              <th className="py-2 px-3">Hata |a_n - L|</th>
              <th className="py-2 px-3">{isTr ? 'ε-Tüpü Durumu' : 'ε-Tube Status'}</th>
            </tr>
          </thead>
          <tbody>
            {simulationResult.terms
              .filter(
                (pt) =>
                  pt.n === 1 ||
                  pt.n === 3 ||
                  pt.n === 5 ||
                  pt.n === 10 ||
                  pt.n === 15 ||
                  pt.n === 20 ||
                  pt.n === 27 ||
                  pt.n === maxN
              )
              .map((pt) => (
                <tr key={pt.n} className="border-b border-slate-900/60 hover:bg-slate-900/40">
                  <td className="py-2 px-3 text-cyan-300 font-bold">n = {pt.n}</td>
                  <td className="py-2 px-3 font-bold text-emerald-300">{pt.an.toFixed(4)}</td>
                  <td className="py-2 px-3 text-slate-400">{simulationResult.limitL.toFixed(4)}</td>
                  <td className="py-2 px-3 text-amber-300">{pt.errorFromLimit.toFixed(4)}</td>
                  <td className="py-2 px-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        pt.withinEpsilon
                          ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800'
                          : 'bg-amber-950/60 text-amber-300 border border-amber-800'
                      }`}
                    >
                      {pt.withinEpsilon
                        ? isTr
                          ? '✓ Tüp İçinde (< ε)'
                          : '✓ Inside Tube (< ε)'
                        : isTr
                          ? 'Tüp Dışında (≥ ε)'
                          : 'Outside Tube (≥ ε)'}
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

