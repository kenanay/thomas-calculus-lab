'use client';

import React, { useMemo, useState } from 'react';
import {
  TAYLOR_CONVERGENCE_MODELS,
  buildTaylorConvergenceVisualGeometry,
  simulateTaylorConvergence,
  type TaylorConvergenceModelId,
} from '@calculus/math-core';
import { TaylorConvergenceAiBridgeCard } from './taylor-convergence-ai-bridge-card';

interface TaylorConvergenceStudioProps {
  locale: 'tr' | 'en';
}

export function TaylorConvergenceStudio({ locale }: TaylorConvergenceStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<TaylorConvergenceModelId>('remainder-exp');
  const [xValue, setXValue] = useState<number>(1.0);
  const [orderN, setOrderN] = useState<number>(6);

  const activeMeta = TAYLOR_CONVERGENCE_MODELS[modelId];

  const handleSelectModel = (newId: TaylorConvergenceModelId) => {
    const meta = TAYLOR_CONVERGENCE_MODELS[newId];
    setModelId(newId);
    setXValue(meta.defaultX);
    setOrderN(6);
  };

  const handleReset = () => {
    setModelId('remainder-exp');
    setXValue(TAYLOR_CONVERGENCE_MODELS['remainder-exp'].defaultX);
    setOrderN(6);
  };

  const simResult = useMemo(
    () =>
      simulateTaylorConvergence({
        modelId,
        xValue,
        orderN,
      }),
    [modelId, xValue, orderN]
  );

  const visualGeom = useMemo(
    () => buildTaylorConvergenceVisualGeometry(simResult, 720, 280),
    [simResult]
  );

  const modelKeys: TaylorConvergenceModelId[] = [
    'remainder-exp',
    'remainder-sin',
    'remainder-cos',
    'cauchy-nonanalytic-trap',
  ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="taylor-convergence-studio-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ TAYLOR TEOREMİ (TEOREM 23) VE KALAN KESTİRİMİ TEOREMİ (TEOREM 24) STÜDYOSU'
              : 'INTERACTIVE TAYLOR’S THEOREM (THM 23) & REMAINDER ESTIMATION THEOREM (THM 24) STUDIO'}
          </span>
          <h2
            id="taylor-convergence-studio-heading"
            className="text-xl md:text-2xl font-bold text-slate-100"
          >
            {isTr
              ? 'Taylor Kalan Terimi R_n(x), Teorik Üst Sınır M|x-a|^(n+1)/(n+1)! ve Gerçek Hata Karşılaştırması'
              : 'Comparing Taylor Remainder R_n(x), Theoretical Bound M|x-a|^(n+1)/(n+1)! & True Error'}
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
            ? 'Kanonik Taylor Yakınsama ve Kalan Modelini Seçin'
            : 'Select Canonical Taylor Convergence & Remainder Model'}
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {modelKeys.map((k) => {
            const m = TAYLOR_CONVERGENCE_MODELS[k];
            const isSelected = k === modelId;
            return (
              <button
                key={k}
                type="button"
                onClick={() => handleSelectModel(k)}
                aria-pressed={isSelected}
                className={`text-left p-3 rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-emerald-950/70 border-emerald-500 text-emerald-100 shadow-md'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                }`}
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-0.5">
                  {isTr ? m.categoryTr : m.categoryEn}
                </div>
                <div className="text-xs font-semibold leading-snug">
                  {isTr ? m.titleTr : m.titleEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/70 border border-slate-800 rounded-xl p-4 mb-6">
        <div>
          <label
            htmlFor="taylor-conv-x-slider"
            className="flex items-center justify-between text-xs font-semibold text-slate-200 mb-1.5"
          >
            <span>
              {isTr ? 'Değerlendirme Noktası (x)' : 'Evaluation Point (x)'}
            </span>
            <span className="font-mono text-emerald-300">
              x = {simResult.xValue.toFixed(2)} (a = {simResult.centerA})
            </span>
          </label>
          <input
            id="taylor-conv-x-slider"
            type="range"
            min={activeMeta.minX}
            max={activeMeta.maxX}
            step={activeMeta.stepX}
            value={xValue}
            onChange={(e) => setXValue(parseFloat(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
            <span>{activeMeta.minX.toFixed(2)}</span>
            <span>a = 0</span>
            <span>{activeMeta.maxX.toFixed(2)}</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="taylor-conv-order-slider"
            className="flex items-center justify-between text-xs font-semibold text-slate-200 mb-1.5"
          >
            <span>
              {isTr ? 'Taylor Mertebesi (n)' : 'Taylor Order (n)'}
            </span>
            <span className="font-mono text-emerald-300">n = {simResult.orderN}</span>
          </label>
          <input
            id="taylor-conv-order-slider"
            type="range"
            min={1}
            max={10}
            step={1}
            value={orderN}
            onChange={(e) => setOrderN(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
            <span>n = 1</span>
            <span>n = 6 (Altın Durum)</span>
            <span>n = 10</span>
          </div>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? 'Gerçek Kalan Hatası |R_n(x)| (Teorem 23)'
              : 'True Remainder Error |R_n(x)| (Theorem 23)'}
          </div>
          <div className="text-lg font-bold font-mono text-cyan-300 mt-1">
            |R_{simResult.orderN}({simResult.xValue.toFixed(2)})| ={' '}
            {simResult.trueAbsErrorAtN.toFixed(6)}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            P_{simResult.orderN}(x) = {simResult.polynomialAtN.toFixed(6)}, &nbsp;f(x) ={' '}
            {simResult.exactFx.toFixed(6)}
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? 'Teorem 24 Teorik Üst Sınırı (Bound_n)'
              : 'Theorem 24 Theoretical Upper Bound (Bound_n)'}
          </div>
          <div className="text-lg font-bold font-mono text-amber-300 mt-1">
            {simResult.theorem24BoundAtN !== null
              ? `Bound_${simResult.orderN} = ${simResult.theorem24BoundAtN.toFixed(6)}`
              : isTr
                ? 'Sınırsız Türev Büyümesi'
                : 'Unbounded Derivative Growth'}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            {Number.isFinite(simResult.derivativeBoundM)
              ? `M = ${simResult.derivativeBoundM.toFixed(4)} (|f^(n+1)(t)| ≤ M)`
              : isTr
                ? 'R_n(x) → 0 Sağlanmaz!'
                : 'R_n(x) → 0 Fails!'}
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? 'Teorem 23 Lagrange Ara Noktası c'
              : 'Theorem 23 Lagrange Intermediate Point c'}
          </div>
          <div className="text-lg font-bold font-mono text-indigo-300 mt-1">
            {simResult.lagrangeMidpointC !== null
              ? `c = ${simResult.lagrangeMidpointC.toFixed(4)}`
              : isTr
                ? 'a ile x Arasında c Varlığı'
                : 'Existence of c Between a and x'}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            R_n(x) = [f^(n+1)(c) / (n+1)!] (x - a)^(n+1)
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? 'Yakınsama Kararı (lim R_n(x) = 0?)'
              : 'Convergence Verdict (lim R_n(x) = 0?)'}
          </div>
          <div
            className={`inline-block mt-1.5 px-2.5 py-1 rounded text-xs font-bold ${
              simResult.convergesToFunction
                ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-700/60'
                : 'bg-rose-950/90 text-rose-300 border border-rose-700/60'
            }`}
          >
            {simResult.convergesToFunction
              ? isTr
                ? '✓ R_n(x) → 0: Seri f(x)’e Yakınsar'
                : '✓ R_n(x) → 0: Converges to f(x)'
              : isTr
                ? '✗ R_n(x) ↛ 0: Seri f(x)’e Yakınsamaz!'
                : '✗ R_n(x) ↛ 0: Does NOT Converge to f(x)!'}
          </div>
        </div>
      </div>

      {/* SVG Plot comparing True Error |R_k(x)| and Theorem 24 Theoretical Bound across k = 0..n */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold text-slate-200">
            {isTr
              ? `Mertebe k = 0..${simResult.orderN} Boyunca Gerçek Hata |R_k(x)| ve Teorem 24 Teorik Üst Sınırı Karşılaştırması`
              : `True Error |R_k(x)| vs. Theorem 24 Theoretical Upper Bound Across Orders k = 0..${simResult.orderN}`}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-amber-300">
              <span className="w-3 h-0.5 bg-amber-400 inline-block" />
              {isTr
                ? 'Teorem 24 Üst Sınırı M|x|^(k+1)/(k+1)!'
                : 'Theorem 24 Upper Bound M|x|^(k+1)/(k+1)!'}
            </span>
            <span className="flex items-center gap-1.5 text-cyan-300">
              <span className="w-3 h-0.5 bg-cyan-400 inline-block" />
              {isTr ? 'Gerçek Hata |R_k(x)| = |f(x) - P_k(x)|' : 'True Error |R_k(x)| = |f(x) - P_k(x)|'}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${visualGeom.width} ${visualGeom.height}`}
          className="w-full h-auto bg-slate-950 rounded-lg border border-slate-900"
          role="img"
          aria-label={
            isTr
              ? `Taylor kalan terimi |R_k(x)| ve Teorem 24 üst sınırı karşılaştırma grafiği`
              : `Taylor remainder |R_k(x)| and Theorem 24 upper bound comparison plot`
          }
        >
          {/* Baseline */}
          <line
            x1={visualGeom.paddingLeft}
            y1={visualGeom.height - visualGeom.paddingBottom}
            x2={visualGeom.width - visualGeom.paddingRight}
            y2={visualGeom.height - visualGeom.paddingBottom}
            stroke="#334155"
            strokeWidth={1.2}
          />

          {/* Theorem 24 Bound Polyline */}
          {visualGeom.boundErrorPolylineD && (
            <path
              d={visualGeom.boundErrorPolylineD}
              fill="none"
              stroke="#fbbf24"
              strokeWidth={2.2}
              strokeDasharray="6 3"
            />
          )}

          {/* True Error Polyline */}
          {visualGeom.trueErrorPolylineD && (
            <path
              d={visualGeom.trueErrorPolylineD}
              fill="none"
              stroke="#22d3ee"
              strokeWidth={2.4}
            />
          )}

          {/* Step Dots */}
          {visualGeom.points.map((pt) => (
            <g key={pt.k}>
              {pt.boundErrorY !== null && (
                <circle
                  cx={pt.xSvg}
                  cy={pt.boundErrorY}
                  r={4}
                  fill="#fbbf24"
                  stroke="#451a03"
                  strokeWidth={1.2}
                />
              )}
              <circle
                cx={pt.xSvg}
                cy={pt.trueErrorY}
                r={4}
                fill="#22d3ee"
                stroke="#083344"
                strokeWidth={1.2}
              />
              <text
                x={pt.xSvg}
                y={visualGeom.height - 10}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize={10}
                fontFamily="monospace"
              >
                k={pt.k}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Step-by-Step Remainder Comparison Table */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-bold text-slate-200 mb-3">
          {isTr
            ? `Taylor Kalan Terimi R_k(x) ve Teorem 24 Üst Sınır Doğrulama Tablosu (x = ${simResult.xValue.toFixed(2)}, k = 0..${simResult.orderN})`
            : `Taylor Remainder R_k(x) & Theorem 24 Bound Verification Table (x = ${simResult.xValue.toFixed(2)}, k = 0..${simResult.orderN})`}
        </h3>
        <div
          className="overflow-x-auto max-h-64 rounded-lg border border-slate-800"
          tabIndex={0}
          role="region"
          aria-label={
            isTr
              ? 'Taylor kalan terimi ve Teorem 24 üst sınırı tablosu'
              : 'Taylor remainder and Theorem 24 upper bound table'
          }
        >
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead className="bg-slate-900 text-slate-300 sticky top-0">
              <tr>
                <th className="py-2 px-3 border-b border-slate-800">k</th>
                <th className="py-2 px-3 border-b border-slate-800">P_k(x)</th>
                <th className="py-2 px-3 border-b border-slate-800">
                  R_k(x) = f(x) - P_k(x)
                </th>
                <th className="py-2 px-3 border-b border-slate-800">|R_k(x)|</th>
                <th className="py-2 px-3 border-b border-slate-800">
                  Bound_k (Thm 24)
                </th>
                <th className="py-2 px-3 border-b border-slate-800">
                  |R_k(x)| ≤ Bound_k?
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-slate-200">
              {simResult.steps.map((step) => (
                <tr key={step.k} className="hover:bg-slate-900/50">
                  <td className="py-1.5 px-3 text-emerald-300 font-bold">{step.k}</td>
                  <td className="py-1.5 px-3">{step.polynomialPk.toFixed(6)}</td>
                  <td className="py-1.5 px-3">{step.signedRemainderRk.toFixed(6)}</td>
                  <td className="py-1.5 px-3 text-cyan-300 font-semibold">
                    {step.trueAbsError.toFixed(6)}
                  </td>
                  <td className="py-1.5 px-3 text-amber-300">
                    {step.theorem24Bound !== null
                      ? step.theorem24Bound.toFixed(6)
                      : '—'}
                  </td>
                  <td className="py-1.5 px-3">
                    {step.theorem24Bound !== null ? (
                      <span className="text-emerald-300 font-semibold">
                        ✓ {isTr ? 'Sağlanır' : 'Holds'}
                      </span>
                    ) : (
                      <span className="text-rose-300 font-semibold">
                        ✗ R_k ↛ 0
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Bridge Card consuming the exact same simulation result */}
      <TaylorConvergenceAiBridgeCard locale={locale} result={simResult} />
    </section>
  );
}

