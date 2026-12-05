'use client';

import React from 'react';
import type { AlternatingSeriesSimulationResult } from '@calculus/math-core';

interface AlternatingSeriesAiBridgeCardProps {
  locale: 'tr' | 'en';
  result: AlternatingSeriesSimulationResult;
}

export function AlternatingSeriesAiBridgeCard({
  locale,
  result,
}: AlternatingSeriesAiBridgeCardProps) {
  const isTr = locale === 'tr';

  return (
    <aside
      className="bg-gradient-to-br from-indigo-950/90 via-slate-900 to-emerald-950/80 border border-indigo-500/40 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="alternating-series-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/40">
          {isTr
            ? 'KÖPRÜ · YAPAY ZEKÂ VE SAYISAL YAKLAŞIM'
            : 'BRIDGE · AI & NUMERICAL APPROXIMATION'}
        </span>
        <span className="text-xs font-mono text-emerald-300">
          |R_n| = |L - s_n| ≤ u_{'{'}n+1{'}'}, &nbsp; s_{'{'}2m{'}'} ≤ L ≤ s_{'{'}2m+1{'}'}
        </span>
      </div>

      <h3
        id="alternating-series-ai-bridge-title"
        className="text-lg md:text-xl font-bold text-white mb-2"
      >
        {isTr
          ? 'Alternanslı Sayısal Yaklaşım (Alternating Numerical Approximation), Tek-Terim Hata Sınırı ve Paralel GPU Toplama Sırası'
          : 'Alternating Numerical Approximation, Single-Term Error Bounds & Parallel GPU Reduction Order'}
      </h3>

      <p className="text-sm text-slate-300 leading-relaxed mb-4">
        {isTr ? (
          <>
            Thomas’ Calculus 10.6’daki{' '}
            <strong>Alternanslı Seri Kestirim Teoremi (Teorem 16)</strong> ve{' '}
            <strong>Yeniden Düzenleme Teoremi (Teorem 17)</strong>, modern yapay zekâ
            hızlandırıcılarında (GPU / TPU) kullanılan hızlı fonksiyon yaklaşımlarının
            (ör. <code className="text-emerald-300">GELU</code>,{' '}
            <code className="text-emerald-300">erf(x)</code>,{' '}
            <code className="text-emerald-300">sin/cos</code> ve{' '}
            <code className="text-emerald-300">ln(1+x)</code> serileri) ve paralel kayan
            nokta toplamalarının temelini oluşturur.
          </>
        ) : (
          <>
            The <strong>Alternating Series Estimation Theorem (Theorem 16)</strong> and{' '}
            <strong>Rearrangement Theorem (Theorem 17)</strong> in Thomas’ Calculus 10.6
            underpin fast transcendental kernels (<code className="text-emerald-300">GELU</code>,{' '}
            <code className="text-emerald-300">erf(x)</code>,{' '}
            <code className="text-emerald-300">sin/cos</code>,{' '}
            <code className="text-emerald-300">ln(1+x)</code>) and parallel floating-point
            reductions on modern AI accelerators (GPUs/TPUs).
          </>
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '1. Teorem 16: Tek Terimle Kesin Hata Garantisi'
              : '1. Theorem 16: Free Single-Term Error Guarantee'}
          </div>
          <div className="font-mono text-emerald-300 mb-1">
            |L - s_n| ≤ u_{'{'}n+1{'}'}
          </div>
          <p className="text-slate-400">
            {isTr
              ? 'Pozitif terimli serilerde kalan hatayı sınırlamak için sonsuz kuyruk integrali gerekirken, alternanslı bir seride hata doğrudan atılan ilk terim u_{n+1} ile üstten sınırlanır!'
              : 'Unlike positive series that require tail integrals, an alternating series bounds its entire infinite remainder using only the first discarded term u_{n+1}!'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '2. Teorem 17 & GPU Paralel Toplama Sırası'
              : '2. Theorem 17 & GPU Parallel Reduction Order'}
          </div>
          <div className="font-mono text-amber-300 mb-1">
            ∑ |a_n| &lt; ∞ ⟺ Sıradan Bağımsız Toplam
          </div>
          <p className="text-slate-400">
            {isTr
              ? 'Koşullu yakınsak serilerde (∑ |a_n| = ∞) pozitif ve negatif terimlerin sırasını değiştirmek toplamı değiştirir (Riemann). GPU paralel ağaç toplamalarında deterministik sonuç için mutlak sönümleme ve Kahan toplaması kritik önem taşır.'
              : 'In conditionally convergent series (∑ |a_n| = ∞), changing summation order alters the sum. In GPU tree reductions, absolute damping and Kahan summation prevent order-dependent drift.'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '3. Aktif Simülasyon Kıskaç Garantisi'
              : '3. Active Simulation Bracketing Guarantee'}
          </div>
          <div className="font-mono text-emerald-300 mb-1">
            {result.theorem16ErrorBound !== null && result.trueErrorAtMaxN !== null
              ? `|R_${result.maxN}| = ${result.trueErrorAtMaxN.toFixed(4)} ≤ u_${
                  result.maxN + 1
                } = ${result.theorem16ErrorBound.toFixed(4)}`
              : isTr
              ? 'Koşul 2 İhlali (Iraksak)'
              : 'Condition 2 Violated (Divergent)'}
          </div>
          <p className="text-slate-400">
            {result.leibnizConditionsHold && result.theorem16ErrorBound !== null
              ? isTr
                ? `Gerçek toplam L = ${result.exactLimitL?.toFixed(4)}, ardışık s_${
                    result.maxN
                  } = ${result.partialSumAtMaxN.toFixed(4)} ve s_${
                    result.maxN + 1
                  } = ${result.nextPartialSumAtMaxN.toFixed(4)} kısmi toplamları arasına sıkışmıştır.`
                : `True sum L = ${result.exactLimitL?.toFixed(4)} is strictly bracketed between consecutive partial sums s_${
                    result.maxN
                  } = ${result.partialSumAtMaxN.toFixed(4)} and s_${
                    result.maxN + 1
                  } = ${result.nextPartialSumAtMaxN.toFixed(4)}.`
              : isTr
              ? 'u_n terimleri monoton azalan olmadığı için Teorem 15 ve Teorem 16 kıskacı geçersizdir.'
              : 'Because u_n is not nonincreasing, Theorems 15 and 16 do not apply.'}
          </p>
        </div>
      </div>
    </aside>
  );
}

