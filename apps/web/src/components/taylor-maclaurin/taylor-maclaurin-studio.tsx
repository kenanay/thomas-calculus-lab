'use client';

import React, { useMemo, useState } from 'react';
import {
  TAYLOR_MACLAURIN_MODELS,
  buildTaylorMaclaurinVisualGeometry,
  simulateTaylorMaclaurin,
  type TaylorMaclaurinModelId,
} from '@calculus/math-core';
import { TaylorMaclaurinAiBridgeCard } from './taylor-maclaurin-ai-bridge-card';

interface TaylorMaclaurinStudioProps {
  locale: 'tr' | 'en';
}

export function TaylorMaclaurinStudio({ locale }: TaylorMaclaurinStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<TaylorMaclaurinModelId>('maclaurin-exp');
  const [xValue, setXValue] = useState<number>(1.0);
  const [orderN, setOrderN] = useState<number>(6);

  const activeMeta = TAYLOR_MACLAURIN_MODELS[modelId];

  const handleSelectModel = (newId: TaylorMaclaurinModelId) => {
    const meta = TAYLOR_MACLAURIN_MODELS[newId];
    setModelId(newId);
    setXValue(meta.defaultX);
    setOrderN(6);
  };

  const handleReset = () => {
    setModelId('maclaurin-exp');
    setXValue(TAYLOR_MACLAURIN_MODELS['maclaurin-exp'].defaultX);
    setOrderN(6);
  };

  const simResult = useMemo(
    () =>
      simulateTaylorMaclaurin({
        modelId,
        xValue,
        orderN,
      }),
    [modelId, xValue, orderN]
  );

  const visualGeom = useMemo(
    () => buildTaylorMaclaurinVisualGeometry(simResult, 720, 300),
    [simResult]
  );

  const modelKeys: TaylorMaclaurinModelId[] = [
    'maclaurin-exp',
    'maclaurin-sin',
    'maclaurin-cos',
    'shifted-taylor-invx',
  ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="taylor-maclaurin-studio-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ TAYLOR VE MACLAURIN POLİNOMU P_n(x) VE TÜREV EŞLEŞTİRME STÜDYOSU'
              : 'INTERACTIVE TAYLOR & MACLAURIN POLYNOMIAL P_n(x) & DERIVATIVE MATCHING STUDIO'}
          </span>
          <h2
            id="taylor-maclaurin-studio-heading"
            className="text-xl md:text-2xl font-bold text-slate-100"
          >
            {isTr
              ? 'Taylor Mertebesini Artırma, Sinüs/Üstel/Kosinüs Yaklaşım Hatası ve Mertebe vs. Derece'
              : 'Increasing Taylor Order n, Sine/Exponential/Cosine Approximation Error & Order vs. Degree'}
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
            ? 'Kanonik Taylor / Maclaurin Modelini Seçin'
            : 'Select Canonical Taylor / Maclaurin Model'}
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {modelKeys.map((k) => {
            const m = TAYLOR_MACLAURIN_MODELS[k];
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
            htmlFor="taylor-x-slider"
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
            id="taylor-x-slider"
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
            <span>a = {activeMeta.centerA}</span>
            <span>{activeMeta.maxX.toFixed(2)}</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="taylor-order-slider"
            className="flex items-center justify-between text-xs font-semibold text-slate-200 mb-1.5"
          >
            <span>
              {isTr ? 'Taylor Polinomu Mertebesi (n)' : 'Taylor Polynomial Order (n)'}
            </span>
            <span className="font-mono text-emerald-300">
              n = {simResult.orderN} (
              {isTr
                ? `Cebirsel Derece = ${simResult.actualDegreeAtN}`
                : `Algebraic Degree = ${simResult.actualDegreeAtN}`}
              )
            </span>
          </label>
          <input
            id="taylor-order-slider"
            type="range"
            min={1}
            max={12}
            step={1}
            value={orderN}
            onChange={(e) => setOrderN(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
            <span>n = 1 (Lineer)</span>
            <span>n = 6 (Altın Durum)</span>
            <span>n = 12</span>
          </div>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr ? 'Merkez & Mertebe vs Derece' : 'Center & Order vs. Degree'}
          </div>
          <div className="text-lg font-bold font-mono text-emerald-300 mt-1">
            a = {simResult.centerA}, &nbsp; n = {simResult.orderN}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            {isTr
              ? `Polinom Derecesi: ${simResult.actualDegreeAtN} (I = ${simResult.intervalNotation})`
              : `Polynomial Degree: ${simResult.actualDegreeAtN} (I = ${simResult.intervalNotation})`}
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? `Taylor Polinomu P_${simResult.orderN}(x)`
              : `Taylor Polynomial P_${simResult.orderN}(x)`}
          </div>
          <div className="text-lg font-bold font-mono text-cyan-300 mt-1">
            P_{simResult.orderN}({simResult.xValue.toFixed(2)}) ={' '}
            {simResult.polynomialAtN.toFixed(4)}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            {isTr ? 'Hedef Fonksiyon' : 'Exact Target'} f({simResult.xValue.toFixed(2)}) ={' '}
            {simResult.exactFx.toFixed(4)}
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? 'Mutlak Yaklaşım Hatası |f(x) - P_n(x)|'
              : 'Absolute Approximation Error |f(x) - P_n(x)|'}
          </div>
          <div className="text-lg font-bold font-mono text-amber-300 mt-1">
            |R_{simResult.orderN}({simResult.xValue.toFixed(2)})| ={' '}
            {simResult.absErrorAtN.toFixed(4)}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            {isTr
              ? `Hassas Hata: ${simResult.absErrorAtN.toExponential(2)}`
              : `Exact Error: ${simResult.absErrorAtN.toExponential(2)}`}
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? 'Merkezde Türev Eşleşmesi (x = a)'
              : 'Derivative Matching at Center (x = a)'}
          </div>
          <div className="text-lg font-bold font-mono text-indigo-300 mt-1">
            f&apos;(a) = {simResult.firstDerivativeAtA.toFixed(2)}, &nbsp;f&apos;&apos;(a) ={' '}
            {simResult.secondDerivativeAtA.toFixed(2)}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            P_n^(k)(a) = f^(k)(a) &nbsp;(k = 0..{simResult.orderN})
          </div>
        </div>
      </div>

      {/* SVG Plot comparing f(x) and P_n(x) */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold text-slate-200">
            {isTr
              ? `Hedef Fonksiyon f(x) ve ${simResult.orderN}. Mertebe Taylor Polinomu P_${simResult.orderN}(x) Karşılaştırması`
              : `Target Function f(x) vs. Order-${simResult.orderN} Taylor Polynomial P_${simResult.orderN}(x)`}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-300">
              <span className="w-3 h-0.5 bg-emerald-400 inline-block" />
              {isTr ? 'Hedef f(x)' : 'Exact f(x)'}
            </span>
            <span className="flex items-center gap-1.5 text-cyan-300">
              <span className="w-3 h-0.5 bg-cyan-400 inline-block" />
              P_{simResult.orderN}(x)
            </span>
            <span className="flex items-center gap-1.5 text-amber-300">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              x = {simResult.xValue.toFixed(2)}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${visualGeom.width} ${visualGeom.height}`}
          className="w-full h-auto bg-slate-950 rounded-lg border border-slate-900"
          role="img"
          aria-label={
            isTr
              ? `Taylor polinomu P_${simResult.orderN}(x) ve hedef fonksiyon f(x) yaklaşım grafiği`
              : `Taylor polynomial P_${simResult.orderN}(x) and target function f(x) approximation plot`
          }
        >
          {/* Axes */}
          <line
            x1={visualGeom.paddingLeft}
            y1={visualGeom.zeroAxisY}
            x2={visualGeom.width - visualGeom.paddingRight}
            y2={visualGeom.zeroAxisY}
            stroke="#334155"
            strokeWidth={1.2}
          />
          <line
            x1={visualGeom.centerAxisX}
            y1={visualGeom.paddingTop}
            x2={visualGeom.centerAxisX}
            y2={visualGeom.height - visualGeom.paddingBottom}
            stroke="#475569"
            strokeWidth={1.2}
            strokeDasharray="4 4"
          />

          {/* Exact Curve f(x) */}
          <path
            d={visualGeom.exactCurvePathD}
            fill="none"
            stroke="#34d399"
            strokeWidth={2.6}
          />

          {/* Taylor Polynomial Curve P_n(x) */}
          <path
            d={visualGeom.polyCurvePathD}
            fill="none"
            stroke="#22d3ee"
            strokeWidth={2.1}
            strokeDasharray="6 3"
          />

          {/* Vertical error segment at selected x */}
          <line
            x1={visualGeom.markerXSvg}
            y1={visualGeom.markerExactYSvg}
            x2={visualGeom.markerXSvg}
            y2={visualGeom.markerPolyYSvg}
            stroke="#f59e0b"
            strokeWidth={2}
          />

          {/* Marker dots */}
          <circle
            cx={visualGeom.markerXSvg}
            cy={visualGeom.markerExactYSvg}
            r={5}
            fill="#10b981"
            stroke="#022c22"
            strokeWidth={1.5}
          />
          <circle
            cx={visualGeom.markerXSvg}
            cy={visualGeom.markerPolyYSvg}
            r={4.5}
            fill="#22d3ee"
            stroke="#083344"
            strokeWidth={1.5}
          />

          <text
            x={visualGeom.centerAxisX + 6}
            y={visualGeom.paddingTop + 14}
            fill="#94a3b8"
            fontSize={11}
            fontFamily="monospace"
          >
            x = a = {simResult.centerA}
          </text>
          <text
            x={visualGeom.markerXSvg + 6}
            y={visualGeom.height - visualGeom.paddingBottom - 8}
            fill="#fcd34d"
            fontSize={11}
            fontFamily="monospace"
          >
            x = {simResult.xValue.toFixed(2)}
          </text>
        </svg>
      </div>

      {/* Step-by-Step Taylor Coefficient & Order Table */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-bold text-slate-200 mb-3">
          {isTr
            ? `Mertebe Adımı k, Türev f^(k)(a), Taylor Katsayısı c_k = f^(k)(a)/k! ve P_k(x) Tablosu (k = 0..${simResult.orderN})`
            : `Order Step k, Derivative f^(k)(a), Taylor Coefficient c_k = f^(k)(a)/k! & P_k(x) Table (k = 0..${simResult.orderN})`}
        </h3>
        <div
          className="overflow-x-auto max-h-64 rounded-lg border border-slate-800"
          tabIndex={0}
          role="region"
          aria-label={
            isTr
              ? 'Taylor ve Maclaurin serisi mertebe adım tablosu'
              : 'Taylor and Maclaurin series order steps table'
          }
        >
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead className="bg-slate-900 text-slate-300 sticky top-0">
              <tr>
                <th className="py-2 px-3 border-b border-slate-800">k</th>
                <th className="py-2 px-3 border-b border-slate-800">f^(k)(a)</th>
                <th className="py-2 px-3 border-b border-slate-800">k!</th>
                <th className="py-2 px-3 border-b border-slate-800">
                  c_k = f^(k)(a)/k!
                </th>
                <th className="py-2 px-3 border-b border-slate-800">c_k(x-a)^k</th>
                <th className="py-2 px-3 border-b border-slate-800">P_k(x)</th>
                <th className="py-2 px-3 border-b border-slate-800">
                  {isTr ? 'Cebirsel Derece' : 'Algebraic Degree'}
                </th>
                <th className="py-2 px-3 border-b border-slate-800">|f(x) - P_k(x)|</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-slate-200">
              {simResult.steps.map((step) => (
                <tr key={step.k} className="hover:bg-slate-900/50">
                  <td className="py-1.5 px-3 text-emerald-300 font-bold">{step.k}</td>
                  <td className="py-1.5 px-3">{step.derivativeAtA.toFixed(4)}</td>
                  <td className="py-1.5 px-3">{step.factorialK}</td>
                  <td className="py-1.5 px-3 text-indigo-300">{step.ck.toFixed(5)}</td>
                  <td className="py-1.5 px-3">{step.termValue.toFixed(4)}</td>
                  <td className="py-1.5 px-3 text-cyan-300 font-semibold">
                    {step.polynomialPk.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-amber-300">{step.actualDegree}</td>
                  <td className="py-1.5 px-3">{step.absError.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Bridge Card consuming the exact same simulation result */}
      <TaylorMaclaurinAiBridgeCard locale={locale} result={simResult} />
    </section>
  );
}

