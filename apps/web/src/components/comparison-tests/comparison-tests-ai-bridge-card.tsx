'use client';

import React from 'react';
import { type ComparisonTestSimulationResult } from '@calculus/math-core';

interface ComparisonTestsAiBridgeCardProps {
  locale: 'tr' | 'en';
  result: ComparisonTestSimulationResult;
}

export function ComparisonTestsAiBridgeCard({
  locale,
  result,
}: ComparisonTestsAiBridgeCardProps) {
  const isTr = locale === 'tr';

  return (
    <section
      className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border border-indigo-500/30 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="comparison-tests-ai-bridge-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b border-indigo-500/20 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase tracking-wider">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ VE DERİN ÖĞRENME' : 'BRIDGE · AI & DEEP LEARNING'}
          </span>
          <h2
            id="comparison-tests-ai-bridge-heading"
            className="text-xl font-bold text-slate-100 mt-2"
          >
            {isTr
              ? 'Sayısal Çekirdeklerde Kesme Hatası Üst Sınırı (Bounding Truncation Error) ve Asimptotik Θ(b_n) Eşdeğerliği'
              : 'Bounding Truncation Error in Numerical Kernels & Asymptotic Θ(b_n) Equivalence'}
          </h2>
        </div>
        <span className="text-xs font-mono text-indigo-300 bg-indigo-950/70 px-3 py-1 rounded-lg border border-indigo-800/60">
          R_N^(a) ≤ R_N^(b), &nbsp; a_n = Θ(b_n)
        </span>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed mb-5">
        {isTr ? (
          <>
            Thomas’ Calculus 10.4’teki <strong>Doğrudan Karşılaştırma Testi (Teorem 10)</strong> ve{' '}
            <strong>Limit Karşılaştırma Testi (Teorem 11)</strong>, bilgisayar bilimlerinde{' '}
            <em>Asimptotik Karmaşıklık Analizi (Big-O / Big-Theta)</em> ve sayısal yapay zekâ
            çekirdeklerinde <strong>Bounding Truncation Error (Kesme Hatasını Üstten Sınırlama)</strong>{' '}
            yönteminin temelidir. Analitik toplamı bilinmeyen karmaşık bir seriyi <code className="text-indigo-300">N</code>{' '}
            adımda kestiğimizde, geri kalan kuyruk hatasını her terimi üstten sınırlayan bilinen bir{' '}
            <code className="text-indigo-300">b_n</code> referans serisiyle garanti altına alırız.
          </>
        ) : (
          <>
            The <strong>Direct Comparison Test (Theorem 10)</strong> and{' '}
            <strong>Limit Comparison Test (Theorem 11)</strong> in Thomas’ Calculus 10.4 form the
            mathematical backbone of <em>Asymptotic Complexity Analysis (Big-O / Big-Theta)</em> and{' '}
            <strong>Bounding Truncation Error</strong> in numerical AI kernels. When truncating an
            intractable infinite series after <code className="text-indigo-300">N</code> terms, a
            dominating benchmark series <code className="text-indigo-300">b_n</code> provides a
            rigorous upper bound on the remaining tail error.
          </>
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">
            {isTr ? '1. Kesme Hatası Üst Sınırı (Teorem 10a)' : '1. Truncation Error Bound (Theorem 10a)'}
          </div>
          <div className="text-xs font-mono text-slate-200 mb-2">
            0 ≤ a_n ≤ b_n ⟹ R_N^(a) = ∑_(n=N+1)^∞ a_n ≤ R_N^(b)
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Salınımlı veya doğrusal olmayan bir çekirdek terimi a_n ≤ b_n ile üstten zarflandığında, N adım sonrasındaki toplam kesme hatası R_N^(a) doğrudan referans serinin kolayca hesaplanan kuyruk integrali R_N^(b) ile sınırlandırılır.'
              : 'When an oscillating or nonlinear kernel term satisfies a_n ≤ b_n, its N-step truncation error R_N^(a) is strictly bounded above by the easily computed tail R_N^(b) of the benchmark series.'}
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            {isTr ? '2. Asimptotik Θ(b_n) ve Pertürbasyon' : '2. Asymptotic Θ(b_n) & Perturbation'}
          </div>
          <div className="text-xs font-mono text-slate-200 mb-2">
            lim_(n→∞) (a_n / b_n) = c &gt; 0 ⟺ a_n = Θ(b_n)
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTr
              ? 'Limit Karşılaştırma Testi (Teorem 11), düşük dereceli gürültü ve pertürbasyon terimlerinin (ör. n³ + n + 1 içindeki n + 1) uzun vadeli yakınsama kararlılığını değiştiremeyeceğini kanıtlar.'
              : 'The Limit Comparison Test (Theorem 11) proves that lower-order noise and perturbation terms (such as n + 1 inside n³ + n + 1) cannot alter long-term convergence stability.'}
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            {isTr ? '3. Aktif Simülasyon Kuyruk Garantisi' : '3. Live Simulation Tail Guarantee'}
          </div>
          <div className="text-xs font-mono text-amber-300 mb-2">
            {result.aiComparisonBridge.asymptoticClass}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {isTr
              ? result.aiComparisonBridge.descriptionTr
              : result.aiComparisonBridge.descriptionEn}
          </p>
        </div>
      </div>
    </section>
  );
}

