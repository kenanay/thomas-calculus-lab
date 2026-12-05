'use client';

import React, { useState, useMemo, useCallback } from 'react';
import {
  calculateSubstitutionState,
  SUBSTITUTION_MODELS,
  type SubstitutionModelId,
} from '@calculus/math-core';

type StudioProps = Readonly<{
  locale: string;
}>;

export function SubstitutionStudio({ locale }: StudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<SubstitutionModelId>('sub-poly-root');
  const model = SUBSTITUTION_MODELS[modelId];

  const [x, setX] = useState<number>(model.defaultX);
  const [constC, setConstC] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<number>(1);

  const handleModelChange = (newModelId: SubstitutionModelId) => {
    setModelId(newModelId);
    setX(SUBSTITUTION_MODELS[newModelId].defaultX);
    setActiveStep(1);
  };

  const handleReset = () => {
    setModelId('sub-poly-root');
    setX(SUBSTITUTION_MODELS['sub-poly-root'].defaultX);
    setConstC(0);
    setActiveStep(1);
  };

  const a = model.defaultA;
  const b = model.defaultB;
  const currentX = Math.min(Math.max(x, a), b);

  // Math core calculation
  const state = useMemo(() => {
    return calculateSubstitutionState(modelId, currentX, constC);
  }, [modelId, currentX, constC]);

  // SVG dimensions
  const svgW = 580;
  const svgH = 190;
  const pad = { top: 18, right: 25, bottom: 28, left: 45 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  // Sampling curve for x-space
  const sampleSteps = 60;
  const xSamples = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i <= sampleSteps; i++) {
      arr.push(a + (i / sampleSteps) * (b - a));
    }
    return arr;
  }, [a, b]);

  const fSamples = useMemo(() => xSamples.map((pt) => model.evaluateIntegrand(pt)), [xSamples, model]);
  const minF = Math.min(0, ...fSamples);
  const maxF = Math.max(1, ...fSamples);
  const rangeF = maxF - minF || 1;

  const scaleX = useCallback(
    (pt: number) => pad.left + ((pt - a) / (b - a)) * plotW,
    [a, b, plotW, pad.left]
  );

  const scaleY = useCallback(
    (val: number) => pad.top + plotH - ((val - minF) / rangeF) * plotH,
    [minF, rangeF, plotH, pad.top]
  );

  const fPathD = useMemo(() => {
    return xSamples.reduce((acc, pt, i) => {
      const px = scaleX(pt).toFixed(1);
      const py = scaleY(fSamples[i]!).toFixed(1);
      return i === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
    }, '');
  }, [xSamples, fSamples, scaleX, scaleY]);

  // Sampling for antiderivative curve F(x)
  const capitalFSamples = useMemo(
    () => xSamples.map((pt) => model.evaluateAntiderivative(pt, constC)),
    [xSamples, model, constC]
  );
  const minCapF = Math.min(0, ...capitalFSamples);
  const maxCapF = Math.max(1, ...capitalFSamples);
  const rangeCapF = maxCapF - minCapF || 1;

  const scaleCapFY = useCallback(
    (val: number) => pad.top + plotH - ((val - minCapF) / rangeCapF) * plotH,
    [minCapF, rangeCapF, plotH, pad.top]
  );

  const capFPathD = useMemo(() => {
    return xSamples.reduce((acc, pt, i) => {
      const px = scaleX(pt).toFixed(1);
      const py = scaleCapFY(capitalFSamples[i]!).toFixed(1);
      return i === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
    }, '');
  }, [xSamples, capitalFSamples, scaleX, scaleCapFY]);

  return (
    <section
      className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-md"
      aria-labelledby="sub-studio-title"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-0.5 text-xs font-semibold text-emerald-400">
            Thomas 13e §5.5
          </span>
          <h2 id="sub-studio-title" className="text-xl font-bold text-slate-100 mt-1">
            {isTr
              ? '🔬 Belirsiz İntegraller ve Değişken Değiştirme (u-İkamesi) Stüdyosu'
              : '🔬 Indefinite Integrals & Substitution Method (u-Sub) Studio'}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {isTr ? model.descriptionTr : model.descriptionEn}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
        >
          {isTr ? '↺ Varsayılanlara Sıfırla' : '↺ Reset Defaults'}
        </button>
      </div>

      {/* Control Bar */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
        {/* Model Selection */}
        <div>
          <label htmlFor="sub-model-select" className="block text-xs font-medium text-slate-400 mb-1">
            {isTr ? 'Kanonik İkame Modeli:' : 'Canonical Model:'}
          </label>
          <select
            id="sub-model-select"
            value={modelId}
            onChange={(e) => handleModelChange(e.target.value as SubstitutionModelId)}
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 focus:border-emerald-500 focus:outline-none"
          >
            {(Object.keys(SUBSTITUTION_MODELS) as SubstitutionModelId[]).map((id) => (
              <option key={id} value={id}>
                {isTr ? SUBSTITUTION_MODELS[id].nameTr : SUBSTITUTION_MODELS[id].nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Dynamic x Slider */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="sub-x-slider" className="text-xs font-medium text-slate-400">
              {isTr ? `x Değeri: ${currentX.toFixed(2)}` : `x Value: ${currentX.toFixed(2)}`}
            </label>
            <span className="text-xs font-mono text-emerald-400">
              u = {state.u.toFixed(2)}
            </span>
          </div>
          <input
            id="sub-x-slider"
            type="range"
            min={a}
            max={b}
            step={0.01}
            value={currentX}
            onChange={(e) => setX(parseFloat(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        {/* Constant C Selector */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="sub-const-c-slider" className="text-xs font-medium text-slate-400">
              {isTr ? `İntegral Sabiti +C: ${constC.toFixed(1)}` : `Constant of Integration +C: ${constC.toFixed(1)}`}
            </label>
            <span className="text-xs text-slate-500 font-mono">F(x) + C</span>
          </div>
          <input
            id="sub-const-c-slider"
            type="range"
            min="-2.0"
            max="2.0"
            step="0.5"
            value={constC}
            onChange={(e) => setConstC(parseFloat(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Metrics Readout Cards */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'İç Değişken u = g(x)' : 'Substituted u = g(x)'}
          </div>
          <div className="text-lg font-bold font-mono text-sky-400 mt-0.5">
            {state.u.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            {model.uDefinitionLatex}
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? "Diferansiyel g'(x)" : "Differential g'(x)"}
          </div>
          <div className="text-lg font-bold font-mono text-amber-400 mt-0.5">
            {state.uDerivative.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            du = g&apos;(x) dx
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'İntegrand f(x)' : 'Integrand f(x)'}
          </div>
          <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">
            {state.integrandValue.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            Orijinal Fonksiyon
          </div>
        </div>

        <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'Ters Türev F(x) + C' : 'Antiderivative F(x) + C'}
          </div>
          <div className="text-lg font-bold font-mono text-purple-400 mt-0.5">
            {state.antiderivativeValue.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            {"|F'_sayısal - f| < 10⁻⁵"}
          </div>
        </div>
      </div>

      {/* 5-Step Substitution Guide */}
      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            {isTr ? '📋 5 Aşamalı Değişken Değiştirme Algoritması' : '📋 5-Step Substitution Algorithm'}
          </h3>
          <span className="text-xs text-emerald-400 font-semibold">
            {isTr ? `Seçili Aşama: ${activeStep} / 5` : `Active Step: ${activeStep} / 5`}
          </span>
        </div>

        {/* Step buttons */}
        <div className="grid grid-cols-5 gap-1 mb-3" role="tablist" aria-label={isTr ? 'İkame adımları' : 'Substitution steps'}>
          {state.steps.map((st) => (
            <button
              key={st.stepNumber}
              type="button"
              role="tab"
              aria-selected={activeStep === st.stepNumber}
              onClick={() => setActiveStep(st.stepNumber)}
              className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
                activeStep === st.stepNumber
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {isTr ? `Adım ${st.stepNumber}` : `Step ${st.stepNumber}`}
            </button>
          ))}
        </div>

        {/* Active step display */}
        {(() => {
          const cur = state.steps[activeStep - 1]!;
          return (
            <div className="rounded-lg bg-slate-900 border border-slate-800 p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-400">
                  {isTr ? cur.titleTr : cur.titleEn}
                </span>
                <span className="text-xs font-mono text-amber-400 font-semibold">
                  {cur.mathLatex}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {isTr ? cur.explanationTr : cur.explanationEn}
              </p>
            </div>
          );
        })()}
      </div>

      {/* Dual Curve Visualization */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Integrand f(x) and marker */}
        <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="text-xs font-semibold text-emerald-400">
              {isTr ? '1. Orijinal İntegrand: y = f(x)' : '1. Original Integrand: y = f(x)'}
            </span>
            <span className="text-xs font-mono text-slate-400">
              {model.originalLatex}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto"
            role="img"
            aria-label={isTr ? 'İntegrand f(x) eğrisi grafiği' : 'Integrand f(x) curve graph'}
          >
            {/* Zero axis */}
            <line
              x1={pad.left}
              y1={scaleY(0)}
              x2={pad.left + plotW}
              y2={scaleY(0)}
              stroke="#334155"
              strokeWidth={1.5}
            />

            {/* Curve f(x) */}
            <path
              d={fPathD}
              fill="none"
              stroke="#10b981"
              strokeWidth={2.5}
            />

            {/* Vertical marker at currentX */}
            <line
              x1={scaleX(currentX)}
              y1={scaleY(0)}
              x2={scaleX(currentX)}
              y2={scaleY(state.integrandValue)}
              stroke="#38bdf8"
              strokeWidth={2.5}
            />

            <circle
              cx={scaleX(currentX)}
              cy={scaleY(state.integrandValue)}
              r={5}
              fill="#38bdf8"
            />

            {/* Labels */}
            <text
              x={scaleX(currentX)}
              y={pad.top + 12}
              fill="#38bdf8"
              fontSize={11}
              textAnchor="middle"
              fontWeight="bold"
            >
              x = {currentX.toFixed(2)}
            </text>
            <text
              x={pad.left + plotW}
              y={scaleY(0) + 16}
              fill="#94a3b8"
              fontSize={11}
              textAnchor="end"
            >
              x
            </text>
            <text
              x={pad.left - 6}
              y={pad.top + 12}
              fill="#10b981"
              fontSize={11}
              textAnchor="end"
            >
              f(x)
            </text>
          </svg>
        </div>

        {/* Right: Antiderivative Family F(x) + C */}
        <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="text-xs font-semibold text-purple-400">
              {isTr ? '2. Ters Türev Eğrisi: y = F(x) + C' : '2. Antiderivative Curve: y = F(x) + C'}
            </span>
            <span className="text-xs font-mono text-slate-400">
              {model.antiderivativeXLatex}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto"
            role="img"
            aria-label={isTr ? 'Ters türev F(x) + C eğrisi grafiği' : 'Antiderivative F(x) + C curve graph'}
          >
            {/* Zero axis */}
            <line
              x1={pad.left}
              y1={scaleCapFY(0)}
              x2={pad.left + plotW}
              y2={scaleCapFY(0)}
              stroke="#334155"
              strokeWidth={1.5}
            />

            {/* Curve F(x) + C */}
            <path
              d={capFPathD}
              fill="none"
              stroke="#a855f7"
              strokeWidth={2.5}
            />

            <circle
              cx={scaleX(currentX)}
              cy={scaleCapFY(state.antiderivativeValue)}
              r={5}
              fill="#f59e0b"
            />

            {/* Labels */}
            <text
              x={scaleX(currentX)}
              y={scaleCapFY(state.antiderivativeValue) - 8}
              fill="#f59e0b"
              fontSize={11}
              textAnchor="middle"
              fontWeight="bold"
            >
              F({currentX.toFixed(2)}) = {state.antiderivativeValue.toFixed(2)}
            </text>
            <text
              x={pad.left + plotW}
              y={scaleCapFY(0) + 16}
              fill="#94a3b8"
              fontSize={11}
              textAnchor="end"
            >
              x
            </text>
            <text
              x={pad.left - 6}
              y={pad.top + 12}
              fill="#a855f7"
              fontSize={11}
              textAnchor="end"
            >
              F(x)
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
