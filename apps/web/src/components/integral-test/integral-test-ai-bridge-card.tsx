'use client';

import React from 'react';
import { type IntegralTestSimulationResult } from '@calculus/math-core';

interface IntegralTestAiBridgeCardProps {
  locale: 'tr' | 'en';
  result: IntegralTestSimulationResult;
}

export function IntegralTestAiBridgeCard({
  locale,
  result,
}: IntegralTestAiBridgeCardProps) {
  const isTr = locale === 'tr';

  return (
    <section
      className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border border-indigo-500/30 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="integral-test-ai-bridge-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b border-indigo-500/20 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase tracking-wider">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ VE DERİN ÖĞRENME' : 'BRIDGE · AI & DEEP LEARNING'}
          </span>
          <h2
            id="integral-test-ai-bridge-heading"
            className="text-xl font-bold text-slate-100 mt-2"
          >
            {isTr
              ? 'Robbins–Monro SGD Öğrenme Oranı Teoremi, Power-Law (Zipf) Kuyruk Kesmesi ve İntegral Kalan Kıskacı'
              : 'Robbins–Monro SGD Step-Size Theorem, Power-Law (Zipf) Tail Truncation & Integral Remainder Bounds'}
          </h2>
        </div>
        <span className="text-xs font-mono text-indigo-300 bg-indigo-950/70 px-3 py-1 rounded-lg border border-indigo-800/60">
          ∑ η_n = ∞, &nbsp; ∑ η_n² &lt; ∞
        </span>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed mb-5">
        {isTr ? (
          <>
            Thomas’ Calculus 10.3’teki <strong>İntegral Testi (Teorem 9)</strong>,{' '}
            <strong>p-Serisi Eşiği (p &gt; 1)</strong> ve{' '}
            <strong>İntegral Kalan Kestirimi</strong>, stokastik optimizasyon ve büyük dil
            modellerinin (LLM) ölçeklenme yasalarında doğrudan kullanılır.{' '}
            <strong>Stochastic Gradient Descent (SGD)</strong> algoritmasının gürültülü gradyanlar
            altında küresel minimuma yakınsamasını garanti eden ünlü{' '}
            <em>Robbins–Monro Teoremi (1951)</em>, öğrenme oranı dizisi{' '}
            <code className="text-indigo-300">η_n = 1 / n^q</code> için tam olarak{' '}
            <strong>p-Serisi İntegral Testine</strong> dayanır.
          </>
        ) : (
          <>
            The <strong>Integral Test (Theorem 9)</strong>, the{' '}
            <strong>p-Series Threshold (p &gt; 1)</strong>, and the{' '}
            <strong>Integral Remainder Estimate</strong> in Thomas’ Calculus 10.3 directly govern
            stochastic optimization and Neural Scaling Laws. The celebrated{' '}
            <em>Robbins–Monro Theorem (1951)</em> for <strong>Stochastic Gradient Descent (SGD)</strong>{' '}
            relies directly on the p-Series Integral Test to choose step sizes{' '}
            <code className="text-indigo-300">η_n = 1 / n^q</code>.
          </>
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">
            {isTr ? '1. Robbins–Monro SGD Koşulları' : '1. Robbins–Monro SGD Conditions'}
          </div>
          <div className="text-xs font-mono text-slate-200 mb-2">
            ∑ η_n = ∞ &nbsp; &amp; &nbsp; ∑ η_n² &lt; ∞ ⟺ 0.5 &lt; q ≤ 1
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Parametrelerin her uzaklıktaki hedefe ulaşabilmesi için ∑ η_n = ∞ (q ≤ 1), stokastik varyans gürültüsünün sönümlenmesi için ∑ η_n² = ∑ 1/n^(2q) < ∞ (2q > 1 ⟹ q > 0.5) gerekir. Klasik η_n = 1/n seçimi (p = 2 kareler serisi) her iki koşulu da sağlar!'
              : 'Reaching any optimum requires ∑ η_n = ∞ (q ≤ 1), while quenching stochastic variance requires ∑ η_n² = ∑ 1/n^(2q) < ∞ (2q > 1 ⟹ q > 0.5). The classic schedule η_n = 1/n (giving p = 2 for squared steps) satisfies both!'}
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            {isTr ? '2. Power-Law / Zipf Kuyruk Kesmesi' : '2. Power-Law / Zipf Tail Truncation'}
          </div>
          <div className="text-xs font-mono text-slate-200 mb-2">
            R_N ≈ ∫_N^∞ x^(-p) dx = N^(1-p) / (p - 1)
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'PCA/SVD spektral özdeğerleri veya kelime/token frekansları λ_n ∝ n^(-p) güç yasasını izlediğinde, ilk N bileşeni tutup kuyruğu kesmenin (truncation) kaybettirdiği enerji İntegral Kalan Kestirimi ile kesin olarak sınırlandırılır.'
              : 'When PCA/SVD eigenvalues or token frequencies follow a power law λ_n ∝ n^(-p), the energy lost by truncating after N components is tightly bounded by the Integral Remainder Estimate.'}
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            {isTr ? '3. Aktif Simülasyon Kalan Özeti' : '3. Live Simulation Remainder Summary'}
          </div>
          <div className="text-xs font-mono text-amber-300 mb-2">
            {result.sumLowerBound !== null && result.sumUpperBound !== null
              ? `${result.sumLowerBound.toFixed(4)} ≤ S ≤ ${result.sumUpperBound.toFixed(4)}`
              : isTr
              ? 'Kuyruk İntegrali Iraksak (∞)'
              : 'Tail Integral Diverges (∞)'}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {isTr ? result.aiIntegralBridge.descriptionTr : result.aiIntegralBridge.descriptionEn}
          </p>
        </div>
      </div>
    </section>
  );
}

