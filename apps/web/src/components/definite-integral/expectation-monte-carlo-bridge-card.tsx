'use client';

import React, { useState, useMemo } from 'react';
import {
  simulateMonteCarloIntegration,
  DEFINITE_INTEGRAL_MODELS,
  type DefiniteIntegralModelId,
} from '@calculus/math-core';

type BridgeProps = Readonly<{
  locale: string;
}>;

export function ExpectationMonteCarloBridgeCard({ locale }: BridgeProps) {
  const isTr = locale === 'tr';
  const [modelId, setModelId] = useState<DefiniteIntegralModelId>('polynomial-shifted');
  const [sampleCount, setSampleCount] = useState<number>(1000);
  const [seed, setSeed] = useState<number>(42);

  const model = DEFINITE_INTEGRAL_MODELS[modelId];

  const trial = useMemo(() => {
    return simulateMonteCarloIntegration(
      modelId,
      model.defaultA,
      model.defaultB,
      sampleCount,
      seed
    );
  }, [modelId, model.defaultA, model.defaultB, sampleCount, seed]);

  const handleResample = () => {
    setSeed((prev) => prev + 137);
  };

  return (
    <article
      className="bridge-card"
      aria-labelledby="integral-bridge-title"
    >
      <div className="bridge-header">
        <span className="bridge-tag">
          {isTr ? 'Yapay Zekâ ve Bilgisayar Bilimleri Köprüsü' : 'AI & Computer Science Bridge'}
        </span>
        <h2 id="integral-bridge-title" className="bridge-title">
          {isTr
            ? '🎲 Sürekli Beklenen Değer, Olasılık Yoğunlukları (PDF) ve Monte Carlo İntegrasyonu'
            : '🎲 Continuous Expectation, Probability Density Functions (PDF) & Monte Carlo Integration'}
        </h2>
      </div>

      <div className="bridge-content space-y-4">
        <p className="text-sm text-slate-300 leading-relaxed">
          {isTr ? (
            <>
              Kalkülüste sonlu Riemann toplamının belirli integrale evrilmesi (∑ f(c_k)Δx → ∫ f(x)dx), modern makine öğreniminde kesikli rastgele değişkenlerden sürekli olasılık uzaylarına geçişin temelini teşkil eder. Kesikli beklenti E[X] = ∑ x_i P(X = x_i) formülü, sürekli yoğunluk fonksiyonlarında p(x) ≥ 0 ve ∫ p(x)dx = 1 normalizasyon kuralıyla doğrudan <strong>E[g(X)] = ∫ g(x)p(x)dx</strong> integraline dönüşür.
            </>
          ) : (
            <>
              The transition from finite Riemann sums to definite integrals (∑ f(c_k)Δx → ∫ f(x)dx) provides the foundational bridge from discrete distributions to continuous probability theory in modern AI. Discrete expectation E[X] = ∑ x_i P(X = x_i) generalizes under the PDF normalization ∫ p(x)dx = 1 to the continuous integral <strong>E[g(X)] = ∫ g(x)p(x)dx</strong>.
            </>
          )}
        </p>

        {/* 3 Pillars of AI Integration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3">
            <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
              {isTr ? '1. Tekdüze Beklenen Değer' : '1. Uniform Expectation'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Fonksiyon ortalama değeri formülü av(f) = 1/(b-a) ∫ f(x)dx, X ~ U(a, b) tekdüze dağılımı altındaki beklenen değerdir.'
                : 'The average value formula av(f) = 1/(b-a) ∫ f(x)dx is exactly the expected value under a uniform distribution X ~ U(a, b).'}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
              {isTr ? '2. Monte Carlo Örneklemesi' : '2. Monte Carlo Sampling'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Yüksek boyutlu karmaşık integraller analitik çözülemez; N adet rassal nokta seçilerek (b-a)/N ∑ f(X_i) yaklaşımıyla O(1/√N) hatayla tahmin edilir.'
                : 'High-dimensional analytical integrals are intractable; they are estimated via N random samples (b-a)/N ∑ f(X_i) with O(1/√N) error convergence.'}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              {isTr ? '3. Derin Üretken Modeller' : '3. Deep Generative Models'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'VAE (Varyasyonel Otokodlayıcı) ELBO kaybı, Difüzyon ters-zaman integralleri ve Pekiştirmeli Öğrenme (RL) politika gradyanları Monte Carlo entegrasyonuna dayanır.'
                : 'Variational Autoencoders (VAE) ELBO loss, Diffusion reverse-time SDEs, and RL policy gradient objectives all rely on Monte Carlo integration.'}
            </p>
          </div>
        </div>

        {/* Interactive Monte Carlo Simulator */}
        <div className="mt-4 rounded-xl border border-slate-700 bg-slate-900/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div>
              <h4 className="text-sm font-semibold text-slate-200">
                {isTr ? 'Canlı Monte Carlo İntegrasyon Simülatörü' : 'Live Monte Carlo Integration Simulator'}
              </h4>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'Büyük Sayılar Yasası: Örneklem sayısı arttıkça rassal Riemann yaklaşımı kesin integrale kilitlenir.'
                  : 'Law of Large Numbers: As sample size increases, stochastic sampling converges to the exact integral.'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="mc-model-select" className="text-xs text-slate-400">
                {isTr ? 'Model:' : 'Model:'}
              </label>
              <select
                id="mc-model-select"
                value={modelId}
                onChange={(e) => setModelId(e.target.value as DefiniteIntegralModelId)}
                className="rounded border border-slate-600 bg-slate-800 px-2 py-1 text-xs text-slate-200"
              >
                <option value="polynomial-shifted">f(x) = x² - 1</option>
                <option value="linear-signed">f(x) = x</option>
                <option value="semicircle">f(x) = √(1 - x²)</option>
                <option value="trig-sine-cycle">f(x) = sin(x)</option>
              </select>

              <button
                type="button"
                onClick={handleResample}
                className="rounded bg-sky-600 px-3 py-1 text-xs font-medium text-white hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                {isTr ? '🎲 Yeniden Örnekle' : '🎲 Resample'}
              </button>
            </div>
          </div>

          {/* Quick preset buttons */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs text-slate-400">
              {isTr ? 'Örneklem Boyutu N:' : 'Sample Size N:'}
            </span>
            {[100, 500, 2000, 10000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setSampleCount(preset)}
                className={`rounded px-2.5 py-1 text-xs font-mono font-medium transition-colors ${
                  sampleCount === preset
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                N = {preset.toLocaleString(locale === 'tr' ? 'tr-TR' : 'en-US')}
              </button>
            ))}
          </div>

          {/* Live Slider */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <label htmlFor="mc-slider">
                {isTr ? 'Örneklem Sayısı Ayarı:' : 'Sample Count Slider:'}
              </label>
              <span className="font-mono text-sky-400">
                N = {sampleCount.toLocaleString(locale === 'tr' ? 'tr-TR' : 'en-US')}
              </span>
            </div>
            <input
              id="mc-slider"
              type="range"
              min="50"
              max="10000"
              step="50"
              value={sampleCount}
              onChange={(e) => setSampleCount(Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer"
            />
          </div>

          {/* Simulation Output Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-lg bg-slate-800/80 p-2.5 text-center">
              <div className="text-[11px] text-slate-400 uppercase">
                {isTr ? 'Monte Carlo Tahmini' : 'Monte Carlo Estimate'}
              </div>
              <div className="text-base font-mono font-bold text-sky-300 mt-0.5">
                {trial.estimatedIntegral.toFixed(5)}
              </div>
            </div>

            <div className="rounded-lg bg-slate-800/80 p-2.5 text-center">
              <div className="text-[11px] text-slate-400 uppercase">
                {isTr ? 'Kesin İntegral Değeri' : 'Exact Integral Value'}
              </div>
              <div className="text-base font-mono font-bold text-emerald-300 mt-0.5">
                {trial.exactIntegral.toFixed(5)}
              </div>
            </div>

            <div className="rounded-lg bg-slate-800/80 p-2.5 text-center">
              <div className="text-[11px] text-slate-400 uppercase">
                {isTr ? 'Mutlak Hata |Î - I|' : 'Absolute Error |Î - I|'}
              </div>
              <div className="text-base font-mono font-bold text-amber-300 mt-0.5">
                {trial.error.toFixed(5)}
              </div>
            </div>

            <div className="rounded-lg bg-slate-800/80 p-2.5 text-center">
              <div className="text-[11px] text-slate-400 uppercase">
                {isTr ? 'Asimptotik Yakınsama' : 'Asymptotic Bound'}
              </div>
              <div className="text-base font-mono font-bold text-purple-300 mt-0.5">
                𝒪(1/√{sampleCount})
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
