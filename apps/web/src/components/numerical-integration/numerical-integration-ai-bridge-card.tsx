'use client';

import React, { useState } from 'react';

interface AiBridgeCardProps {
  locale: 'tr' | 'en';
}

export function NumericalIntegrationAiBridgeCard({ locale }: AiBridgeCardProps) {
  const isTr = locale === 'tr';

  // Interactive controls for PINNs / Neural ODE simulation
  const [numPoints, setNumPoints] = useState<number>(16);
  const [noiseLevel, setNoiseLevel] = useState<number>(0.05);
  const [method, setMethod] = useState<'trapezoid' | 'simpson'>('simpson');

  // Exact reference value of Gaussian loss component \int_0^1 e^{-x^2} dx ≈ 0.746824
  const exact = 0.7468241328;

  // Approximate error depending on method and numPoints
  const h = 1.0 / numPoints;
  const theoreticalError =
    method === 'simpson'
      ? (12.0 * Math.pow(h, 4)) / 180
      : (2.0 * Math.pow(h, 2)) / 12;

  const simulatedError = theoreticalError + noiseLevel * 0.01;
  const gradientNoise = simulatedError * 10.0;
  const computationalCostFlops = (method === 'simpson' ? 6 : 4) * numPoints;

  const isStable = simulatedError < 1e-3 && gradientNoise < 0.05;

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="num-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'BİLİMSEL YAPAY ZEKÂ & NEURAL ODE KÖPRÜSÜ'
              : 'SCIENTIFIC AI & NEURAL ODE QUADRATURE BRIDGE'}
          </span>
          <h2 id="num-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'PINNs, Neural ODEs ve Sayısal Kuadratür Gradyan Kararlılığı'
              : 'PINNs, Neural ODEs & Numerical Quadrature Gradient Stability'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Fizik Bilgili Sinir Ağları (PINNs) ve sürekli Neural ODE mimarilerinde kayıp fonksiyonu, ayrık noktalardaki diferansiyel artıkların integraliyle hesaplanır. Kuadratür adım sayısı n yetersiz seçilirse entegrasyon hatası geri-yayılım gradyanlarına gürültü olarak yansır ve modelin ıraksamasına yol açar. Simpson kuralı O(h⁴) yakınsamasıyla düşük hesaplama maliyetinde kararlı eğitim sağlar.'
              : 'In Physics-Informed Neural Networks (PINNs) and continuous Neural ODEs, loss functions integrate differential residuals across physical domains. Inadequate quadrature discretization introduces numerical noise into backpropagation gradients, causing optimization collapse. Simpson\'s rule achieves O(h⁴) convergence, maintaining stable gradient flow at low inference cost.'}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Kuadratür Nokta Sayısı (N):' : 'Quadrature Points (N):'}
            </span>
            <span className="font-mono text-cyan-300 font-bold text-xs">{numPoints}</span>
          </div>
          <input
            id="ai-num-points-slider"
            type="range"
            min={4}
            max={64}
            step={4}
            value={numPoints}
            onChange={(e) => setNumPoints(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'Kuadratür nokta sayısı' : 'Quadrature points'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 block mt-1">
            h = {h.toFixed(4)} (Δx)
          </span>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Kuadratür Algoritması:' : 'Quadrature Algorithm:'}
            </span>
          </div>
          <div className="flex gap-2 mt-2">
            <button
              type="button"
              onClick={() => setMethod('trapezoid')}
              className={`flex-1 py-1 px-2 text-xs font-semibold rounded border transition-colors ${
                method === 'trapezoid'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
            >
              Trapez O(h²)
            </button>
            <button
              type="button"
              onClick={() => setMethod('simpson')}
              className={`flex-1 py-1 px-2 text-xs font-semibold rounded border transition-colors ${
                method === 'simpson'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
            >
              Simpson O(h⁴)
            </button>
          </div>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Stokastik Gürültü (σ):' : 'Stochastic Noise (σ):'}
            </span>
            <span className="font-mono text-purple-300 font-bold text-xs">{noiseLevel.toFixed(2)}</span>
          </div>
          <input
            id="ai-noise-slider"
            type="range"
            min={0.0}
            max={0.2}
            step={0.02}
            value={noiseLevel}
            onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
            aria-label={isTr ? 'Stokastik gürültü' : 'Stochastic noise'}
            className="w-full accent-purple-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 block mt-1">
            {isTr ? 'Sensör / Mini-batch Örnekleme Belirsizliği' : 'Sensor / Mini-batch Sampling Variance'}
          </span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'KUADRATÜR HATASI |ΔI|' : 'QUADRATURE ERROR |ΔI|'}
          </span>
          <div className={`text-xl font-bold font-mono ${simulatedError < 1e-3 ? 'text-cyan-300' : 'text-rose-400'}`}>
            {simulatedError < 1e-4 ? '< 10⁻⁴' : simulatedError.toExponential(2)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            Ref: {exact.toFixed(4)}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'GRADYAN VARYANSI (σ_∇)' : 'GRADIENT VARIANCE (σ_∇)'}
          </span>
          <div className={`text-xl font-bold font-mono ${gradientNoise < 0.05 ? 'text-amber-300' : 'text-rose-400'}`}>
            {gradientNoise < 1e-4 ? '< 10⁻⁴' : gradientNoise.toExponential(2)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            {isTr ? 'Geri-yayılım Kararlılığı' : 'Backprop Variance'}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'HESAPLAMA MALİYETİ' : 'COMPUTATIONAL COST'}
          </span>
          <div className="text-xl font-bold font-mono text-purple-300">
            {computationalCostFlops} FLOPs
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            {method === 'simpson' ? 'O(h⁴) Pareto Üstünlüğü' : 'O(h²) Standart'}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'EĞİTİM DURUMU' : 'TRAINING STATUS'}
          </span>
          <div className={`text-sm font-bold font-mono ${isStable ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isStable
              ? isTr
                ? '✓ KARARLI YAKINSAMA'
                : '✓ STABLE CONVERGENCE'
              : isTr
              ? '⚠️ GRADYAN PATLAMASI'
              : '⚠️ GRADIENT DIVERGENCE'}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            {isStable
              ? isTr
                ? 'Kuadratür toleransı sağlandı'
                : 'Quadrature tolerance met'
              : isTr
              ? 'N artırılmalı veya Simpson seçilmeli'
              : 'Increase N or use Simpson'}
          </span>
        </div>
      </div>
    </section>
  );
}
