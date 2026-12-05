'use client';

import React from 'react';
import { type InfiniteSeriesSimulationResult } from '@calculus/math-core';

interface InfiniteSeriesAiBridgeCardProps {
  locale: 'tr' | 'en';
  result: InfiniteSeriesSimulationResult;
}

export function InfiniteSeriesAiBridgeCard({
  locale,
  result,
}: InfiniteSeriesAiBridgeCardProps) {
  const isTr = locale === 'tr';

  return (
    <section
      className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border border-indigo-500/30 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="infinite-series-ai-bridge-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b border-indigo-500/20 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase tracking-wider">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ VE DERİN ÖĞRENME' : 'BRIDGE · AI & DEEP LEARNING'}
          </span>
          <h2
            id="infinite-series-ai-bridge-heading"
            className="text-xl font-bold text-slate-100 mt-2"
          >
            {isTr
              ? 'Pekiştirmeli Öğrenmede (RL) İndirgenmiş Ödül Serisi, EMA Ağırlıkları ve Kesme Hatası (Truncation Error)'
              : 'Discounted Return Series in Reinforcement Learning (RL), EMA Weights & Truncation Error'}
          </h2>
        </div>
        <span className="text-xs font-mono text-indigo-300 bg-indigo-950/70 px-3 py-1 rounded-lg border border-indigo-800/60">
          G_t = ∑ γ^k R_(t+k+1)
        </span>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed mb-5">
        {isTr ? (
          <>
            Thomas’ Calculus 10.2’deki <strong>Geometrik Seri</strong> ve{' '}
            <strong>Kısmi Toplamlar Dizisi</strong>, modern yapay zekâda doğrudan iki temel direği
            oluşturur: <strong>Reinforcement Learning (Pekiştirmeli Öğrenme)</strong> içindeki{' '}
            <em>Bellman İndirgenmiş Getiri (Discounted Return)</em> toplamı ve{' '}
            <strong>Adam / RMSProp / Momentum</strong> optimizasyonlarındaki{' '}
            <em>Exponential Moving Average (EMA — Üstel Hareketli Ortalama)</em> ağırlık serisi.
            Sonsuz ufuklu bir seriyi bilgisayarda <code className="text-indigo-300">N</code> adımda
            kestiğimizde ortaya çıkan <strong>Truncation Error (Kesme Hatası)</strong>{' '}
            <code className="text-indigo-300">R_N = |S - s_N|</code> ile ölçülür.
          </>
        ) : (
          <>
            The <strong>Geometric Series</strong> and <strong>Sequence of Partial Sums</strong> in
            Thomas’ Calculus 10.2 directly underpin two core pillars in modern AI:{' '}
            <em>Bellman Discounted Return</em> in <strong>Reinforcement Learning (RL)</strong> and{' '}
            <em>Exponential Moving Average (EMA)</em> weight normalization in{' '}
            <strong>Adam / RMSProp / Momentum</strong> optimizers. Truncating an infinite horizon
            after <code className="text-indigo-300">N</code> steps introduces an exact{' '}
            <strong>Truncation Error (Accumulated Approximation Error)</strong>{' '}
            <code className="text-indigo-300">R_N = |S - s_N|</code>.
          </>
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">
            {isTr ? '1. RL Bellman İndirgenmiş Getiri' : '1. RL Bellman Discounted Return'}
          </div>
          <div className="text-xs font-mono text-slate-200 mb-2">
            G_t = ∑_(k=0)^∞ γ^k R_(t+k+1) ≤ R_max / (1 - γ)
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Ödüller |R| ≤ R_max ile sınırlı olduğunda γ ∈ [0, 1) indirim faktörü (discount factor) serinin kesinlikle yakınsamasını sağlar. γ = 1 seçilirse sabit pozitif ödüller harmonik/doğrusal seri gibi ıraksar.'
              : 'When rewards are bounded by |R| ≤ R_max, discount factor γ ∈ [0, 1) guarantees geometric series convergence. Choosing γ = 1 causes undiscounted constant rewards to diverge.'}
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            {isTr ? '2. Adam Optimizasyonu & Bias Correction' : '2. Adam Optimizer & Bias Correction'}
          </div>
          <div className="text-xs font-mono text-slate-200 mb-2">
            m_N = (1 - β₁) ∑_(k=1)^N β₁^(N-k) g_k
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Adam algoritmasındaki 1. ve 2. moment tahminlerinde ağırlıkların kısmi toplamı s_N = 1 - β^N olur. Sonsuz toplam S = 1 olduğundan, başlangıçtaki kesme yanlılığını (truncation bias) düzeltmek için m_N / (1 - β₁^N) bölümü yapılır!'
              : 'In Adam’s moment estimates, the partial sum of weights is s_N = 1 - β^N. Since the infinite geometric sum is S = 1, Adam divides by (1 - β₁^N) to eliminate finite-step truncation bias!'}
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            {isTr ? '3. Aktif Simülasyon Köprü Özeti' : '3. Live Simulation Bridge Summary'}
          </div>
          <div className="text-xs font-mono text-amber-300 mb-2">
            {result.aiSeriesBridge.bellmanReturnHorizon !== null
              ? `Etkin Ufuk 1/(1-γ) = ${result.aiSeriesBridge.bellmanReturnHorizon.toFixed(2)} adım`
              : isTr
              ? 'Sonlu Ufuk Kesmesi Zorunlu'
              : 'Finite-Horizon Truncation Required'}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {isTr ? result.aiSeriesBridge.descriptionTr : result.aiSeriesBridge.descriptionEn}
          </p>
        </div>
      </div>
    </section>
  );
}

