'use client';

import React, { useState } from 'react';
import { simulateLogAiBridge } from '@calculus/math-core';

interface LogarithmAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function LogarithmAiBridgeCard({ locale }: LogarithmAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [tokenCount, setTokenCount] = useState<number>(25);
  const [baseProb, setBaseProb] = useState<number>(0.05);
  const [logitOffset, setLogitOffset] = useState<number>(800);

  // Generate sequence probabilities
  const probabilities = Array.from({ length: tokenCount }, (_, i) => {
    // slight variation around baseProb
    const factor = 0.8 + 0.4 * ((i % 5) / 4);
    return Math.max(1e-6, Math.min(0.99, baseProb * factor));
  });

  // Generate extreme logits to test numerical stability
  const baseLogits = [0.5, 2.3, -1.9, 4.8, 1.2];
  const rawLogits = baseLogits.map((val) => val + logitOffset);

  const simulation = simulateLogAiBridge(probabilities, rawLogits);

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="log-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & BİLGİ KURAMI KÖPRÜSÜ'
              : 'AI & INFORMATION THEORY BRIDGE'}
          </span>
          <h2 id="log-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Log-Likelihood, Çapraz Entropi Kaybı ve Sayısal Log-Sum-Exp Kararlılık Hilesi'
              : 'Log-Likelihood, Cross-Entropy Loss and the Numerical Log-Sum-Exp Stability Trick'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? "Derin öğrenme ve LLM'lerde (Büyük Dil Modelleri) bağımsız token olasılıklarının çarpımı P = ∏ pᵢ hızla sıfıra çöker (underflow). Doğal logaritmanın ln(ab) = ln a + ln b kalkülüs özelliği, çarpımları toplamlara çevirerek gradyan inişini mümkün kılar."
              : 'In deep learning and LLMs, multiplying independent token probabilities P = ∏ pᵢ rapidly underflows to zero in IEEE floating point. Calculus integral property ln(ab) = ln a + ln b converts catastrophic products into stable sums.'}
          </p>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="token-count-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Token / Olay Sayısı (N):' : 'Token / Event Count (N):'}
            </label>
            <span className="text-xs font-mono font-bold text-indigo-400">{tokenCount}</span>
          </div>
          <input
            id="token-count-slider"
            type="range"
            min={5}
            max={60}
            step={5}
            value={tokenCount}
            onChange={(e) => setTokenCount(Number(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
          <span className="text-[10px] text-slate-400">
            {isTr ? 'Zincirleme olasılık dizisi uzunluğu' : 'Chained probability sequence length'}
          </span>
        </div>

        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="base-prob-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Ortalama Token Olasılığı (p):' : 'Mean Token Probability (p):'}
            </label>
            <span className="text-xs font-mono font-bold text-emerald-400">{baseProb.toFixed(2)}</span>
          </div>
          <input
            id="base-prob-slider"
            type="range"
            min={0.01}
            max={0.5}
            step={0.01}
            value={baseProb}
            onChange={(e) => setBaseProb(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <span className="text-[10px] text-slate-400">
            {isTr ? 'Her bir kelimenin tahmin edilme ihtimali' : 'Prediction probability of each token'}
          </span>
        </div>

        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="logit-shift-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Logit Büyüklük Kayması (z):' : 'Logit Magnitude Offset (z):'}
            </label>
            <span className="text-xs font-mono font-bold text-amber-400">+{logitOffset}</span>
          </div>
          <input
            id="logit-shift-slider"
            type="range"
            min={0}
            max={1000}
            step={100}
            value={logitOffset}
            onChange={(e) => setLogitOffset(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <span className="text-[10px] text-slate-400">
            {isTr ? 'Softmax öncesi ham logit skoru (Taşma testi)' : 'Raw logit score before Softmax (Overflow probe)'}
          </span>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Underflow vs Log-Likelihood */}
        <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700">
          <h3 className="text-sm font-semibold text-indigo-300 mb-2 flex items-center gap-2">
            <span>📉</span> {isTr ? 'Çarpımsal Olasılık vs. Log-Likelihood' : 'Multiplicative Probability vs. Log-Likelihood'}
          </h3>
          <div className="space-y-3 text-xs">
            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-slate-400 block">{isTr ? 'Düz Çarpım P = ∏ pᵢ:' : 'Direct Product P = ∏ pᵢ:'}</span>
                <span className="text-slate-500 text-[10px]">{isTr ? '64-bit IEEE Kayan Nokta' : '64-bit IEEE Floating Point'}</span>
              </div>
              <div className="text-right">
                <span className={`font-mono font-bold ${simulation.isUnderflow ? 'text-rose-400' : 'text-slate-200'}`}>
                  {simulation.isUnderflow ? '0.000000 (UNDERFLOW ⚠️)' : simulation.naiveProduct.toExponential(4)}
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-slate-400 block">{isTr ? 'Log-Likelihood ln(P) = ∑ ln(pᵢ):' : 'Log-Likelihood ln(P) = ∑ ln(pᵢ):'}</span>
                <span className="text-slate-500 text-[10px]">{isTr ? 'Kalkülüs İntegral Kararlılığı' : 'Calculus Integral Stability'}</span>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-emerald-400">
                  {simulation.logLikelihood.toFixed(4)}
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-slate-400 block">{isTr ? 'Çapraz Entropi Kaybı (NLL Loss):' : 'Cross-Entropy (NLL Loss):'}</span>
                <span className="text-slate-500 text-[10px]">ℒ = - (1/N) ∑ ln(pᵢ)</span>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-cyan-400">
                  {simulation.crossEntropyLoss.toFixed(4)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Overflow vs Log-Sum-Exp */}
        <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700">
          <h3 className="text-sm font-semibold text-amber-300 mb-2 flex items-center gap-2">
            <span>🛡️</span> {isTr ? 'Softmax Taşması vs. Log-Sum-Exp Hilesi' : 'Softmax Overflow vs. Log-Sum-Exp Trick'}
          </h3>
          <div className="space-y-3 text-xs">
            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-slate-400 block">{isTr ? 'Düz Üstel Toplam ∑ exp(zᵢ):' : 'Naive Exp Sum ∑ exp(zᵢ):'}</span>
                <span className="text-slate-500 text-[10px]">{isTr ? 'Ham Logitler z ≈ ' + (logitOffset + 4.8).toFixed(1) : 'Raw Logits z ≈ ' + (logitOffset + 4.8).toFixed(1)}</span>
              </div>
              <div className="text-right">
                <span className={`font-mono font-bold ${simulation.isOverflow ? 'text-rose-400' : 'text-slate-200'}`}>
                  {simulation.isOverflow ? 'Infinity (OVERFLOW 💥)' : simulation.naiveExpSum.toExponential(4)}
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-slate-400 block">Log-Sum-Exp = c + ln(∑ exp(zᵢ - c)):</span>
                <span className="text-slate-500 text-[10px]">c = max(zᵢ) = {simulation.maxLogit.toFixed(1)}</span>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-amber-400">
                  {simulation.stabilizedLogSumExp.toFixed(4)}
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-slate-400 block">{isTr ? 'Softmax Olasılıkları Toplamı:' : 'Softmax Probabilities Sum:'}</span>
                <span className="text-slate-500 text-[10px]">∑ pᵢ = ∑ exp(zᵢ - LSE)</span>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-emerald-400">
                  {simulation.normalizedProbabilities.reduce((a, b) => a + b, 0).toFixed(6)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
