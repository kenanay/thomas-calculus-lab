'use client';

import React, { useState } from 'react';

interface AiBridgeCardProps {
  locale: 'tr' | 'en';
}

export function ImproperIntegralsAiBridgeCard({ locale }: AiBridgeCardProps) {
  const isTr = locale === 'tr';

  // Heavy-tailed distribution degrees of freedom (\nu) and gradient clip threshold
  const [nu, setNu] = useState<number>(2.5);
  const [clipThreshold, setClipThreshold] = useState<number>(5.0);

  // Theoretical properties of Student-t / heavy-tailed tails:
  // Density: p(x) ~ x^(-(\nu + 1))
  // Density integral: \int x^(-(\nu+1)) dx converges for \nu > 0 (always valid pdf)
  // Mean integral: converges for \nu > 1
  // Variance integral: \int x^2 * x^(-(\nu+1)) dx = \int x^(1 - \nu) dx converges iff \nu > 2!
  const isVarianceFinite = nu > 2.0;

  // Unclipped gradient variance approximation ~ R^(2 - \nu) if \nu <= 2
  const unclippedVariance = isVarianceFinite
    ? nu / (nu - 2.0)
    : Math.pow(100.0, 2.0 - nu) * 5.0; // simulated blowup

  const effectiveVariance = isVarianceFinite
    ? unclippedVariance
    : Math.min(unclippedVariance, clipThreshold * clipThreshold);

  const isGradientStable = isVarianceFinite || clipThreshold <= 10.0;

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="improper-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & OLASILIK KUYRUKLARI KÖPRÜSÜ'
              : 'AI & PROBABILITY TAILS INTEGRABILITY BRIDGE'}
          </span>
          <h2 id="improper-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Ağır Kuyruklu Dağılımlar, Bölüşüm Fonksiyonu (Z) ve Gradyan Kırpma'
              : 'Heavy-Tailed Distributions, Partition Functions (Z) & Gradient Clipping'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Derin üretken modellerde (VAE, Enerji Tabanlı Modeller) durum uzayının integrali Z = ∫ e^(-E(x))dx sonsuz uzayda has olmayan bir integraldir. Cauchy ve Student-t gibi kalın kuyruklu dağılımlarda yoğunluk integrali yakınsak olsa bile varyans integrali (ν ≤ 2 için) sonsuza ıraksar. Yapay zekâda gradyan patlamasını (exploding gradient) önleyen "Gradient Clipping", has olmayan integrali sonlu bir R kesme sınırıyla regüle etmenin doğrudan karşılığıdır.'
              : 'In Deep Generative Models (VAEs, Energy-Based Models), partition functions Z = ∫ e^(-E(x))dx are improper integrals over infinite domains. For heavy-tailed distributions (such as Student-t with ν ≤ 2), the variance integral diverges to infinity despite density integrability. "Gradient Clipping" in deep learning is the direct computational equivalent of imposing a finite cutoff R on an improper integral.'}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Kuyruk Kalınlığı / Serbestlik Derecesi (ν):' : 'Tail Heaviness / Degrees of Freedom (ν):'}
            </span>
            <span className="font-mono text-cyan-300 font-bold text-xs">{nu.toFixed(1)}</span>
          </div>
          <input
            id="ai-nu-slider"
            type="range"
            min={1.0}
            max={4.0}
            step={0.1}
            value={nu}
            onChange={(e) => setNu(parseFloat(e.target.value))}
            aria-label={isTr ? 'Serbestlik derecesi sürgüsü' : 'Degrees of freedom slider'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>ν = 1 (Cauchy - Sonsuz Varyans)</span>
            <span>ν = 2 (Kritik Eşik)</span>
            <span>ν = 4 (Gauss Benzeri)</span>
          </div>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Gradyan Kırpma Eşiği (R_clip):' : 'Gradient Clipping Threshold (R_clip):'}
            </span>
            <span className="font-mono text-amber-300 font-bold text-xs">{clipThreshold.toFixed(1)}</span>
          </div>
          <input
            id="ai-clip-slider"
            type="range"
            min={1.0}
            max={20.0}
            step={0.5}
            value={clipThreshold}
            onChange={(e) => setClipThreshold(parseFloat(e.target.value))}
            aria-label={isTr ? 'Kırpma eşiği sürgüsü' : 'Clipping threshold slider'}
            className="w-full accent-amber-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 block mt-1">
            {isTr ? 'Sonsuz kuyruktaki gradyan patlamasını sınırlayan kesme tavanı' : 'Cutoff threshold capping unbounded stochastic gradient norms'}
          </span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'BÖLÜŞÜM İNTEGRALİ (Z)' : 'PARTITION INTEGRAL (Z)'}
          </span>
          <div className="text-xl font-bold font-mono text-emerald-400">
            {isTr ? '✓ YAKINSAK (1.0)' : '✓ CONVERGENT (1.0)'}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            ∫ p(x) dx = 1.0 (Sonlu)
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'VARYANS İNTEGRALİ (E[X²])' : 'VARIANCE INTEGRAL (E[X²])'}
          </span>
          <div className={`text-xl font-bold font-mono ${isVarianceFinite ? 'text-cyan-300' : 'text-rose-400'}`}>
            {isVarianceFinite
              ? unclippedVariance.toFixed(2)
              : isTr
              ? '∞ IRAKSAK'
              : '∞ DIVERGENT'}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            {isVarianceFinite ? 'ν > 2 Şartı Sağlandı' : 'ν ≤ 2 (Has Olmayan Iraksaklık)'}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'EFEKTİF GRADYAN NORMU' : 'EFFECTIVE GRADIENT NORM'}
          </span>
          <div className="text-xl font-bold font-mono text-purple-300">
            {effectiveVariance.toFixed(2)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            {isVarianceFinite ? 'Doğal Olarak Sınırlı' : 'Kırpma ile Regüle Edildi'}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'EĞİTİM KARARLILIĞI' : 'TRAINING STABILITY'}
          </span>
          <div className={`text-sm font-bold font-mono ${isGradientStable ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isGradientStable
              ? isTr
                ? '✓ KARARLI EĞİTİM'
                : '✓ STABLE TRAINING'
              : isTr
              ? '⚠️ GRADYAN PATLAMASI'
              : '⚠️ EXPLODING GRADIENTS'}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            {isGradientStable
              ? isTr
                ? 'Kırpma eşiği güvenli'
                : 'Clipping protects weights'
              : isTr
              ? 'Kırpma eşiğini düşürün'
              : 'Lower clipping threshold'}
          </span>
        </div>
      </div>
    </section>
  );
}
