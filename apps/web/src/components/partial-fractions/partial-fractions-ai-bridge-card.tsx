'use client';

import React, { useState } from 'react';

type PartialFractionsAiBridgeCardProps = Readonly<{
  locale: 'tr' | 'en';
}>;

export function PartialFractionsAiBridgeCard({ locale }: PartialFractionsAiBridgeCardProps) {
  const isTr = locale === 'tr';

  // Interactive pole parameters for State-Space Model (SSM)
  const [poleDecay, setPoleDecay] = useState<number>(-0.8); // real part (decay rate)
  const [poleFreq, setPoleFreq] = useState<number>(2.0); // imaginary part (oscillation frequency)
  const [ssmOrder, setSsmOrder] = useState<number>(4); // state order N

  // Calculate modal time response h(t) = e^(decay * t) * cos(freq * t)
  const t_sample = 1.0;
  const decayFactor = Math.exp(poleDecay * t_sample);
  const oscillation = Math.cos(poleFreq * t_sample);
  const impulseResponse = decayFactor * oscillation;

  // Stability assessment
  const isStable = poleDecay < 0;

  // Computational complexity comparison
  const attentionCost = ssmOrder * ssmOrder * 1024; // O(N^2)
  const ssmDiagonalCost = ssmOrder * 1024; // O(N) via partial fraction modal diagonalization

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="partial-fractions-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & SİSTEM DİNAMİĞİ KÖPRÜSÜ'
              : 'AI & SYSTEM DYNAMICS BRIDGE'}
          </span>
          <h2 id="partial-fractions-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Basit Kesirler Ayrışımı, Transfer Fonksiyonları ve State-Space Modelleri (S4, Mamba)'
              : 'Partial Fraction Decomposition, Transfer Functions & State-Space Models (S4, Mamba)'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Modern derin öğrenme State-Space Modellerinde (SSM, S4, Mamba), girdi dizileri sürekli diferansiyel sistemlerle h\'(t) = Ah(t) + Bx(t) işlenir. Laplace uzayındaki rasyonel transfer fonksiyonu H(s) = P(s)/Q(s), basit kesirler ayrışımı ile H(s) = ∑ R_k / (s - p_k) haline getirilir. Her bir basit kesir kutbu (pole) zamanda bağımsız bir üstel sönüm modunu e^{p_k t} temsil eder; böylece N×N matris çarpımları O(N) doğrusal karmaşıklıkla paralel konvolüsyona dönüştürülür.'
              : 'In continuous deep learning State-Space Models (SSMs, S4, Mamba), sequential representations evolve via differential equations h\'(t) = Ah(t) + Bx(t). In the Laplace domain, the rational transfer function H(s) = P(s)/Q(s) is decomposed into partial fractions H(s) = ∑ R_k / (s - p_k). Each partial fraction pole acts as an independent exponential decay mode e^{p_k t}, transforming expensive N×N matrix transformations into fast O(N) parallel convolutions.'}
          </p>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Sönümleme Katsayısı Re(p):' : 'Decay Rate Re(p):'}
            </span>
            <span className="font-mono text-cyan-300 font-bold text-xs">{poleDecay.toFixed(2)}</span>
          </div>
          <input
            id="ssm-decay-slider"
            type="range"
            min={-2.0}
            max={0.2}
            step={0.1}
            value={poleDecay}
            onChange={(e) => setPoleDecay(parseFloat(e.target.value))}
            aria-label={isTr ? 'Kutup sönümleme katsayısı' : 'Pole decay rate'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 block mt-1">
            {isStable
              ? (isTr ? '✓ Kararlı Sönüm (Re(p) < 0)' : '✓ Stable Decay (Re(p) < 0)')
              : (isTr ? '⚠️ Kararsız Patlama (Re(p) > 0)' : '⚠️ Unstable Exploding (Re(p) > 0)')}
          </span>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Salınım Frekansı Im(p):' : 'Oscillation Freq Im(p):'}
            </span>
            <span className="font-mono text-purple-300 font-bold text-xs">{poleFreq.toFixed(1)} rad/s</span>
          </div>
          <input
            id="ssm-freq-slider"
            type="range"
            min={0.0}
            max={5.0}
            step={0.5}
            value={poleFreq}
            onChange={(e) => setPoleFreq(parseFloat(e.target.value))}
            aria-label={isTr ? 'Salınım frekansı' : 'Oscillation frequency'}
            className="w-full accent-purple-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 block mt-1">
            {isTr ? 'Karmaşık Eşlenik Karesel Çarpan (s² + ω²)' : 'Complex Conjugate Quadratic (s² + ω²)'}
          </span>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Gizli Durum Boyutu (N):' : 'Hidden State Dim (N):'}
            </span>
            <span className="font-mono text-amber-300 font-bold text-xs">{ssmOrder}</span>
          </div>
          <input
            id="ssm-order-slider"
            type="range"
            min={2}
            max={16}
            step={2}
            value={ssmOrder}
            onChange={(e) => setSsmOrder(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'Gizli durum boyutu' : 'Hidden state dimension'}
            className="w-full accent-amber-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 block mt-1">
            {isTr ? `${ssmOrder} Adet Bağımsız Basit Kesir Kutbu` : `${ssmOrder} Independent Partial Fraction Poles`}
          </span>
        </div>
      </div>

      {/* Real-time Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'TEMEL KUTUP KONUMU' : 'FUNDAMENTAL POLE'}
          </span>
          <div className="text-xl font-bold font-mono text-cyan-300">
            p = {poleDecay.toFixed(2)} ± {poleFreq.toFixed(1)}i
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            1 / ((s - {poleDecay.toFixed(1)})² + {Math.pow(poleFreq, 2).toFixed(1)})
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'DARBE YANITI h(t=1)' : 'IMPULSE RESPONSE h(t=1)'}
          </span>
          <div className="text-xl font-bold font-mono text-amber-300">
            {impulseResponse.toFixed(4)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            h(t) = e^({poleDecay.toFixed(2)}t) cos({poleFreq.toFixed(1)}t)
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'DİNAMİK KARARLILIK' : 'DYNAMIC STABILITY'}
          </span>
          <div className={`text-xl font-bold font-mono ${isStable ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isStable
              ? (isTr ? 'KARARLI' : 'STABLE')
              : (isTr ? 'KARARSIZ' : 'UNSTABLE')}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            {isTr ? 'Sol Yarı Düzlem: Re(p) < 0' : 'Left Half-Plane: Re(p) < 0'}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'MAMBA HESAPLAMA KAZANCI' : 'MAMBA SPEEDUP'}
          </span>
          <div className="text-xl font-bold font-mono text-emerald-400">
            {(attentionCost / ssmDiagonalCost).toFixed(0)}× Hızlı
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            O(N) Modal Ayrışım vs O(N²)
          </span>
        </div>
      </div>
    </section>
  );
}
