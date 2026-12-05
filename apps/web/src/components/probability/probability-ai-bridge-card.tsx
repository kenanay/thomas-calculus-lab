'use client';

import React, { useState } from 'react';

interface AiBridgeCardProps {
  locale: 'tr' | 'en';
}

export function ProbabilityAiBridgeCard({ locale }: AiBridgeCardProps) {
  const isTr = locale === 'tr';

  // Model parameter sigma (standard deviation) and sample count
  const [modelSigma, setModelSigma] = useState<number>(1.0);
  const [sampleVariance, setSampleVariance] = useState<number>(1.2);

  // Theoretical Gaussian log-likelihood on empirical samples with variance s_v:
  // E[log N(0, sigma^2)] = -0.5 * log(2 * pi * sigma^2) - s_v / (2 * sigma^2)
  const logSigma = Math.log(modelSigma * modelSigma);
  const avgLogLikelihood =
    -0.5 * Math.log(2 * Math.PI) - 0.5 * logSigma - sampleVariance / (2 * modelSigma * modelSigma);

  const nllLoss = -avgLogLikelihood;

  // Variance collapse occurs when model_sigma is extremely small (< 0.25)
  const isVarianceCollapsed = modelSigma < 0.25;
  const isOptimal = Math.abs(modelSigma * modelSigma - sampleVariance) < 0.15;

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="prob-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & DERİN ÖĞRENME KÖPRÜSÜ'
              : 'AI & DEEP GENERATIVE LEARNING BRIDGE'}
          </span>
          <h2 id="prob-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Maksimum Olabilirlik (MLE), Negatif Log-Olabilirlik (NLL) ve Varyans Çöküşü'
              : 'Maximum Likelihood Estimation (MLE), Negative Log-Likelihood & Variance Collapse'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Derin üretken modellerde (VAE, Diffusion, Normalizing Flows) ağ parametreleri veri olasılık yoğunluğunu maksimize eden log-olabilirlik integraliyle eğitilir. Sürekli kayıp fonksiyonu olan Negatif Log-Olabilirlik (NLL = -E[log p_θ(x)]), sürekli çapraz entropi integraline eşdeğerdir. Model varyansı (σ) sıfıra yaklaşırken olasılık yoğunluğu bir Dirac deltasına dönüşür ve aşırı uyum (overfitting / variance collapse) patlamasına yol açar.'
              : 'In Deep Generative Models (VAEs, Diffusion Models, Normalizing Flows), weights are optimized by maximizing empirical log-likelihood integrals. The Negative Log-Likelihood (NLL = -E[log p_θ(x)]) loss function corresponds directly to continuous cross-entropy. As model variance (σ) collapses toward zero, density concentrates into a singular Dirac delta, causing catastrophic overfitting.'}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Model Varyans Parametresi (σ_model):' : 'Model Variance Parameter (σ_model):'}
            </span>
            <span className="font-mono text-cyan-300 font-bold text-xs">{modelSigma.toFixed(2)}</span>
          </div>
          <input
            id="ai-sigma-slider"
            type="range"
            min={0.15}
            max={2.5}
            step={0.05}
            value={modelSigma}
            onChange={(e) => setModelSigma(parseFloat(e.target.value))}
            aria-label={isTr ? 'Model standart sapma sürgüsü' : 'Model standard deviation slider'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>0.15 (Varyans Çöküşü Riski)</span>
            <span>σ* = √s_v ≈ {Math.sqrt(sampleVariance).toFixed(2)}</span>
            <span>2.50 (Aşırı Yayılım)</span>
          </div>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Veri Örneklem Varyansı (s_v = E[X²]):' : 'Empirical Data Variance (s_v = E[X²]):'}
            </span>
            <span className="font-mono text-amber-300 font-bold text-xs">{sampleVariance.toFixed(2)}</span>
          </div>
          <input
            id="ai-variance-slider"
            type="range"
            min={0.5}
            max={3.0}
            step={0.1}
            value={sampleVariance}
            onChange={(e) => setSampleVariance(parseFloat(e.target.value))}
            aria-label={isTr ? 'Veri varyansı sürgüsü' : 'Data variance slider'}
            className="w-full accent-amber-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 block mt-1">
            {isTr
              ? 'Modelin yakalaması gereken gerçek veri yayılımı'
              : 'Ground-truth dispersion the parametric model aims to capture'}
          </span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'ORTALAMA LOG-OLABİLİRLİK' : 'AVG LOG-LIKELIHOOD'}
          </span>
          <div className={`text-xl font-bold font-mono ${avgLogLikelihood > -2.0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {avgLogLikelihood.toFixed(3)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            E[log p_θ(x)] (Maksimum Hedef)
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'NLL LOSS (KAYIP)' : 'NLL LOSS'}
          </span>
          <div className="text-xl font-bold font-mono text-cyan-300">
            {nllLoss.toFixed(3)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            -E[log p_θ(x)] (Minimum Hedef)
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'KL IRAKSAMASI FARKI' : 'KL GAP APPROX'}
          </span>
          <div className="text-xl font-bold font-mono text-purple-300">
            {Math.abs(avgLogLikelihood - (-0.5 * (1 + Math.log(2 * Math.PI * sampleVariance)))).toFixed(3)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            D_KL(p_data || p_model) ≥ 0
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'AŞIRI UYUM / ÇÖKÜŞ DURUMU' : 'OVERFITTING STATUS'}
          </span>
          <div className={`text-xs font-bold font-mono ${isVarianceCollapsed ? 'text-rose-400' : isOptimal ? 'text-emerald-400' : 'text-amber-300'}`}>
            {isVarianceCollapsed
              ? isTr
                ? '⚠ DİRAK DELTA ÇÖKÜŞÜ'
                : '⚠ DIRAC COLLAPSE'
              : isOptimal
              ? isTr
                ? '✓ OPTİMAL MLE UYUMU'
                : '✓ OPTIMAL MLE FIT'
              : isTr
              ? 'ALT OPTİMAL DÜZEY'
              : 'SUBOPTIMAL'}
          </div>
          <span className="text-[10px] text-slate-400 block mt-1">
            {isVarianceCollapsed
              ? isTr
                ? 'σ çok küçük; Dirac tekilliği oluşuyor'
                : 'σ too small; singular density spike'
              : isOptimal
              ? isTr
                ? 'Model varyansı veriyle eşleşti'
                : 'Model variance matches data'
              : isTr
              ? 'Daha iyi bir σ değeri bulunabilir'
              : 'Adjust σ towards optimal'}
          </span>
        </div>
      </div>
    </section>
  );
}
