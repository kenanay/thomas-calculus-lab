'use client';

import React from 'react';
import type { TaylorConvergenceSimulationResult } from '@calculus/math-core';

interface TaylorConvergenceAiBridgeCardProps {
  locale: 'tr' | 'en';
  result: TaylorConvergenceSimulationResult;
}

export function TaylorConvergenceAiBridgeCard({
  locale,
  result,
}: TaylorConvergenceAiBridgeCardProps) {
  const isTr = locale === 'tr';

  return (
    <aside
      className="bg-gradient-to-br from-indigo-950/90 via-slate-900 to-emerald-950/80 border border-indigo-500/40 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="taylor-convergence-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/40">
          {isTr
            ? 'KÖPRÜ · YAKLAŞIM GEÇERLİLİĞİ VE KARARLILIĞI'
            : 'BRIDGE · APPROXIMATION VALIDITY AND STABILITY'}
        </span>
        <span className="text-xs font-mono text-emerald-300">
          |R_n(x)| ≤ M |x - a|^(n+1) / (n + 1)!
        </span>
      </div>

      <h3
        id="taylor-convergence-ai-bridge-title"
        className="text-lg md:text-xl font-bold text-white mb-2"
      >
        {isTr
          ? 'Yaklaşım Geçerliliği ve Kararlılığı (Approximation Validity and Stability), Donanım ε_mach Sertifikasyonu ve Güven Bölgesi (Trust-Region) Sınırları'
          : 'Approximation Validity and Stability, Hardware ε_mach Certification & Trust-Region Error Bounds'}
      </h3>

      <p className="text-sm text-slate-300 leading-relaxed mb-4">
        {isTr ? (
          <>
            Thomas’ Calculus 10.9’daki{' '}
            <strong>Taylor Teoremi (Teorem 23)</strong> ve{' '}
            <strong>Kalan Kestirimi Teoremi (Teorem 24)</strong>, yapay zekâ hızlandırıcılarında
            (FP16 / BF16 / FP32 çekirdekleri) ve pekiştirmeli öğrenmede (TRPO / PPO güven
            bölgesi optimizasyonu) kullanılan yerel polinom modellerinin{' '}
            <strong>geçerlilik ve kararlılık garantisini</strong> verir.
          </>
        ) : (
          <>
            <strong>Taylor’s Theorem (Theorem 23)</strong> and the{' '}
            <strong>Remainder Estimation Theorem (Theorem 24)</strong> in Thomas’ Calculus 10.9
            provide the rigorous <strong>validity and stability guarantees</strong> for hardware
            FP16/BF16/FP32 polynomial kernels and Trust-Region optimization (TRPO/PPO) in modern AI.
          </>
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '1. Teorem 24: Donanım ε_mach Mertebe Seçimi'
              : '1. Theorem 24: Hardware ε_mach Order Selection'}
          </div>
          <div className="font-mono text-emerald-300 mb-1">
            M |x - a|^(n+1) / (n+1)! &lt; ε_mach
          </div>
          <p className="text-slate-400">
            {isTr
              ? 'Bir GPU çekirdeğinde gerçek f(x) değerini bilmeden P_n(x) polinomunun kaçıncı mertebede kesileceğine Teorem 24 karar verir: teorik üst sınır hedef duyarlılığın (ör. FP16 için 10⁻⁴, FP32 için 10⁻⁷) altına düştüğü an kesin doğruluk garanti edilir!'
              : 'Theorem 24 determines the exact polynomial order n needed in a GPU kernel without knowing f(x) in advance: once the theoretical bound drops below target precision (e.g., 10⁻⁴ for FP16, 10⁻⁷ for FP32), accuracy is guaranteed!'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '2. Güven Bölgesi (Trust-Region) & Kübik Kalan'
              : '2. Trust-Region Optimization & Cubic Remainder'}
          </div>
          <div className="font-mono text-amber-300 mb-1">
            |L(θ) - P₂(θ)| = |R₂(Δθ)| ≤ (M/6) ‖Δθ‖³
          </div>
          <p className="text-slate-400">
            {isTr
              ? 'İkinci mertebe veya doğal gradyan (TRPO) adımlarında kuadratik model P₂(θ) yalnızca adım boyu ‖Δθ‖ yeterince küçükken geçerlidir. Teorem 24, adım büyüdüğünde kalan terimin ‖Δθ‖³ hızıyla patlayarak eğitimi kararsızlaştıracağını gösterir.'
              : 'In second-order or natural gradient (TRPO) updates, the quadratic model P₂(θ) is valid only inside a trust radius ‖Δθ‖ ≤ δ. Theorem 24 proves that outside this radius, the remainder grows as ‖Δθ‖³ and destabilizes training.'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '3. Canlı Stüdyo Kalan Sertifikasyonu'
              : '3. Live Studio Remainder Certification'}
          </div>
          <div className="font-mono text-cyan-300 mb-1">
            |R_{result.orderN}| = {result.trueAbsErrorAtN.toFixed(6)}{' '}
            {result.theorem24BoundAtN !== null
              ? `≤ ${result.theorem24BoundAtN.toFixed(6)}`
              : '(R_n ↛ 0)'}
          </div>
          <p className="text-slate-400">
            {result.theorem24BoundAtN !== null ? (
              isTr ? (
                <>
                  <code className="text-emerald-300">x = {result.xValue.toFixed(2)}</code>,{' '}
                  <code className="text-emerald-300">n = {result.orderN}</code> için gerçek hata{' '}
                  <code className="text-emerald-300">
                    |R_n| = {result.trueAbsErrorAtN.toFixed(6)}
                  </code>
                  , Teorem 24 teorik üst sınırı{' '}
                  <code className="text-emerald-300">
                    {result.theorem24BoundAtN.toFixed(6)}
                  </code>{' '}
                  altında sertifikalandırılmıştır.
                </>
              ) : (
                <>
                  At <code className="text-emerald-300">x = {result.xValue.toFixed(2)}</code>,{' '}
                  <code className="text-emerald-300">n = {result.orderN}</code>, the true error{' '}
                  <code className="text-emerald-300">
                    |R_n| = {result.trueAbsErrorAtN.toFixed(6)}
                  </code>{' '}
                  is certified below the Theorem 24 bound{' '}
                  <code className="text-emerald-300">
                    {result.theorem24BoundAtN.toFixed(6)}
                  </code>
                  .
                </>
              )
            ) : isTr ? (
              <>
                Cauchy karşı-örneğinde <code className="text-rose-300">P_n(x) = 0</code> olduğu
                halde kalan terim{' '}
                <code className="text-rose-300">
                  |R_n(x)| = {result.trueAbsErrorAtN.toFixed(6)} &gt; 0
                </code>{' '}
                sıfıra gitmez; seri fonksiyona yakınsamaz!
              </>
            ) : (
              <>
                In the Cauchy counterexample, although{' '}
                <code className="text-rose-300">P_n(x) = 0</code>, the remainder{' '}
                <code className="text-rose-300">
                  |R_n(x)| = {result.trueAbsErrorAtN.toFixed(6)} &gt; 0
                </code>{' '}
                does not vanish, so the series fails to converge to f(x)!
              </>
            )}
          </p>
        </div>
      </div>
    </aside>
  );
}

