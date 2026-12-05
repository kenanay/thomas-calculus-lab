'use client';

import React, { useState } from 'react';
import { simulateDifferentialAiBridge } from '@calculus/math-core';

interface DifferentialAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function DifferentialAiBridgeCard({ locale }: DifferentialAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [initialLr, setInitialLr] = useState<number>(0.1);
  const [decayRate, setDecayRate] = useState<number>(0.05);
  const [weightDecayLambda, setWeightDecayLambda] = useState<number>(0.10);
  const [epochs, setEpochs] = useState<number>(30);

  const simulation = simulateDifferentialAiBridge(
    initialLr,
    decayRate,
    weightDecayLambda,
    epochs
  );

  // SVG Chart dimensions
  const svgWidth = 280;
  const svgHeight = 160;
  const paddingX = 35;
  const paddingY = 25;

  // Chart 1: LR Decay
  const mapEpochX = (t: number) =>
    paddingX + (t / epochs) * (svgWidth - 2 * paddingX);
  const mapLrY = (lr: number) =>
    svgHeight - paddingY - (lr / Math.max(1e-4, initialLr)) * (svgHeight - 2 * paddingY);

  let lrExpPathD = '';
  let lrStepPathD = '';
  simulation.steps.forEach((pt, idx) => {
    const px = mapEpochX(pt.time).toFixed(1);
    const pyExp = mapLrY(pt.lrExp).toFixed(1);
    const pyStep = mapLrY(pt.lrStep).toFixed(1);

    lrExpPathD += idx === 0 ? `M ${px} ${pyExp}` : ` L ${px} ${pyExp}`;
    lrStepPathD += idx === 0 ? `M ${px} ${pyStep}` : ` L ${px} ${pyStep}`;
  });

  // Chart 2: Weight Norm
  const maxWeightNorm = 18.0;
  const mapWeightY = (w: number) =>
    svgHeight - paddingY - (Math.min(maxWeightNorm, w) / maxWeightNorm) * (svgHeight - 2 * paddingY);

  let weightDecayPathD = '';
  let weightNoDecayPathD = '';
  simulation.steps.forEach((pt, idx) => {
    const px = mapEpochX(pt.time).toFixed(1);
    const pyDecay = mapWeightY(pt.weightNormWithDecay).toFixed(1);
    const pyNoDecay = mapWeightY(pt.weightNormNoDecay).toFixed(1);

    weightDecayPathD += idx === 0 ? `M ${px} ${pyDecay}` : ` L ${px} ${pyDecay}`;
    weightNoDecayPathD += idx === 0 ? `M ${px} ${pyNoDecay}` : ` L ${px} ${pyNoDecay}`;
  });

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="diff-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & DERİN ÖĞRENME KÖPRÜSÜ'
              : 'AI & DEEP LEARNING CONTINUOUS DYNAMICS BRIDGE'}
          </span>
          <h2 id="diff-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Öğrenme Oranı Üstel Sönümlenmesi ve Weight Decay (L₂ Düzenlileştirme) Diferansiyel Akışı'
              : 'Learning Rate Exponential Decay & Weight Decay (L₂ Regularization) Continuous Gradient Flow'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Sinir ağlarında ağırlık çürümesi (Weight Decay) sürekli zamanda dw/dt = -λ w üstel diferansiyel denklemine karşılık gelir. Veri gradyanı olmadan ağırlıklar w(t) = w₀ e^{-λ t} şeklinde sönümlenerek aşırı öğrenmeyi (overfitting) ve ağırlık patlamasını engeller.'
              : 'Weight decay in neural networks maps in continuous time to the linear ODE dw/dt = -λ w. In the absence of data gradients, weights decay exponentially w(t) = w₀ e^{-λ t}, suppressing overfitting and exploding weight norms.'}
          </p>
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="initial-lr-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Başlangıç LR (η₀):' : 'Initial LR (η₀):'}
            </label>
            <span className="text-xs font-mono font-bold text-indigo-400">{initialLr.toFixed(2)}</span>
          </div>
          <input
            id="initial-lr-slider"
            type="range"
            min={0.01}
            max={0.5}
            step={0.01}
            value={initialLr}
            onChange={(e) => setInitialLr(Number(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </div>

        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="lr-decay-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'LR Sönüm Sabiti (γ):' : 'LR Decay Rate (γ):'}
            </label>
            <span className="text-xs font-mono font-bold text-emerald-400">{decayRate.toFixed(2)}</span>
          </div>
          <input
            id="lr-decay-slider"
            type="range"
            min={0.01}
            max={0.2}
            step={0.01}
            value={decayRate}
            onChange={(e) => setDecayRate(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="weight-decay-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Weight Decay (λ):' : 'Weight Decay (λ):'}
            </label>
            <span className="text-xs font-mono font-bold text-amber-400">{weightDecayLambda.toFixed(2)}</span>
          </div>
          <input
            id="weight-decay-slider"
            type="range"
            min={0.01}
            max={0.3}
            step={0.01}
            value={weightDecayLambda}
            onChange={(e) => setWeightDecayLambda(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="epoch-count-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Toplam Epoch (Adım):' : 'Total Epochs:'}
            </label>
            <span className="text-xs font-mono font-bold text-cyan-400">{epochs}</span>
          </div>
          <input
            id="epoch-count-slider"
            type="range"
            min={10}
            max={50}
            step={5}
            value={epochs}
            onChange={(e) => setEpochs(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Visual Charts & Comparisons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Panel 1: Learning Rate Decay Curve */}
        <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
              <span>📉</span> {isTr ? 'Öğrenme Oranı Sönümlenmesi (ηₜ = η₀ e⁻ᵞᵗ)' : 'Learning Rate Schedule (ηₜ = η₀ e⁻ᵞᵗ)'}
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">η_{epochs} = {simulation.finalLrExp.toFixed(4)}</span>
          </div>
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Öğrenme oranı üstel düşüş grafiği' : 'Learning rate decay schedule plot'}
          >
            {/* Axes */}
            <line x1={paddingX} y1={mapLrY(0)} x2={svgWidth - paddingX} y2={mapLrY(0)} stroke="#475569" strokeWidth="1" />
            <line x1={paddingX} y1={paddingY} x2={paddingX} y2={svgHeight - paddingY} stroke="#475569" strokeWidth="1" />

            {/* Step decay path (dashed gray) */}
            <path d={lrStepPathD} fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Exponential decay path (solid indigo) */}
            <path d={lrExpPathD} fill="none" stroke="#6366f1" strokeWidth="2.5" />

            {/* Axis text */}
            <text x={paddingX} y={paddingY - 8} fill="#94a3b8" fontSize="9">η</text>
            <text x={svgWidth - paddingX} y={mapLrY(0) + 16} fill="#94a3b8" fontSize="9" textAnchor="end">Epoch</text>
          </svg>
          <div className="flex justify-between text-[11px] text-slate-400 mt-2 px-1">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-0.5 bg-indigo-500 inline-block"></span>
              {isTr ? 'Üstel Sönüm' : 'Exponential Decay'}
            </span>
            <span className="flex items-center gap-1 text-slate-500">
              <span className="w-2.5 h-0.5 bg-slate-500 inline-block border-t border-dashed"></span>
              {isTr ? 'Adımlı (Step) Düşüş' : 'Step Decay'}
            </span>
          </div>
        </div>

        {/* Panel 2: Weight Norm Evolution (L2 Regularization) */}
        <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <span>🛡️</span> {isTr ? 'Ağırlık Normu ||w|| (Weight Decay Etkisi)' : 'Weight Norm ||w|| (Weight Decay Flow)'}
            </h3>
            <span className="text-[10px] text-emerald-400 font-mono font-bold">
              -%{simulation.normReductionPercent.toFixed(1)} {isTr ? 'Küçülme' : 'Shrinkage'}
            </span>
          </div>
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-950 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Ağırlık normu karşılaştırma grafiği' : 'Weight norm evolution plot'}
          >
            {/* Axes */}
            <line x1={paddingX} y1={mapWeightY(0)} x2={svgWidth - paddingX} y2={mapWeightY(0)} stroke="#475569" strokeWidth="1" />
            <line x1={paddingX} y1={paddingY} x2={paddingX} y2={svgHeight - paddingY} stroke="#475569" strokeWidth="1" />

            {/* Without weight decay (rose, drifting up) */}
            <path d={weightNoDecayPathD} fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 2" />

            {/* With weight decay (amber, decaying exponentially) */}
            <path d={weightDecayPathD} fill="none" stroke="#f59e0b" strokeWidth="2.5" />

            {/* Labels */}
            <text x={paddingX} y={paddingY - 8} fill="#94a3b8" fontSize="9">||w||</text>
            <text x={svgWidth - paddingX} y={mapWeightY(0) + 16} fill="#94a3b8" fontSize="9" textAnchor="end">Epoch</text>
          </svg>
          <div className="flex justify-between text-[11px] text-slate-400 mt-2 px-1">
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2.5 h-0.5 bg-amber-500 inline-block"></span>
              {isTr ? 'Weight Decay İle (||w|| = 10 e⁻ᵞᵗ)' : 'With Decay (||w|| = 10 e⁻ᵞᵗ)'}
            </span>
            <span className="flex items-center gap-1 text-rose-400">
              <span className="w-2.5 h-0.5 bg-rose-500 inline-block border-t border-dashed"></span>
              {isTr ? 'Decay Yok (Taşma Riski)' : 'No Decay (Drifting)'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
