'use client';

import React from 'react';
import type { RatioRootSimulationResult } from '@calculus/math-core';

interface RatioRootTestsAiBridgeCardProps {
  locale: 'tr' | 'en';
  result: RatioRootSimulationResult;
}

export function RatioRootTestsAiBridgeCard({
  locale,
  result,
}: RatioRootTestsAiBridgeCardProps) {
  const isTr = locale === 'tr';

  return (
    <aside
      className="bg-gradient-to-br from-indigo-950/90 via-slate-900 to-emerald-950/80 border border-indigo-500/40 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="ratio-root-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/40">
          {isTr
            ? 'KÖPRÜ · YAPAY ZEKÂ VE DERİN ÖĞRENME'
            : 'BRIDGE · AI & DEEP LEARNING'}
        </span>
        <span className="text-xs font-mono text-emerald-300">
          ρ(W) = lim ‖W^n‖^(1/n) &lt; 1, &nbsp; ∑ |a_n| &lt; ∞
        </span>
      </div>

      <h3
        id="ratio-root-ai-bridge-title"
        className="text-lg md:text-xl font-bold text-white mb-2"
      >
        {isTr
          ? 'Seri Kararlılığı (Series Stability), Spektral Yarıçap ρ(W) ve Derin Ağlarda Gradyan Patlaması Eşiği'
          : 'Series Stability, Spectral Radius ρ(W), and the Exploding/Vanishing Gradient Threshold in Deep Networks'}
      </h3>

      <p className="text-sm text-slate-300 leading-relaxed mb-4">
        {isTr ? (
          <>
            Thomas’ Calculus 10.5’teki <strong>Oran Testi (Teorem 13)</strong> ve{' '}
            <strong>Kök Testi (Teorem 14)</strong>, tekrarlayan sinir ağları (RNN), durum
            uzayı modelleri (SSM / Mamba) ve sonsuz ufuklu doğrusal dinamik sistemlerde{' '}
            <strong>Seri Kararlılığının (Series Stability)</strong> matematiksel temelidir.
            Bir ağırlık matrisi <code className="text-emerald-300">W</code> üzerinden{' '}
            <code className="text-emerald-300">n</code> katman geriye yayılan gradyan
            normu <code className="text-emerald-300">a_n = ‖W^n g_0‖</code> incelendiğinde,
            Gelfand formülüyle kök limiti{' '}
            <code className="text-emerald-300">lim ‖W^n‖^(1/n) = ρ(W)</code> (spektral
            yarıçap) tam olarak Kök Testindeki <code className="text-emerald-300">ρ</code>{' '}
            değerini verir.
          </>
        ) : (
          <>
            The <strong>Ratio Test (Theorem 13)</strong> and{' '}
            <strong>Root Test (Theorem 14)</strong> in Thomas’ Calculus 10.5 form the
            mathematical foundation of <strong>Series Stability</strong> in Recurrent
            Neural Networks (RNNs), State-Space Models (SSMs), and infinite-horizon
            dynamical systems. When backpropagating through{' '}
            <code className="text-emerald-300">n</code> steps of a transition matrix{' '}
            <code className="text-emerald-300">W</code>, Gelfand’s spectral radius formula{' '}
            <code className="text-emerald-300">lim ‖W^n‖^(1/n) = ρ(W)</code> is literally
            the Root Test limit <code className="text-emerald-300">ρ</code>.
          </>
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '1. Mutlak Yakınsama & Kararlılık (ρ < 1)'
              : '1. Absolute Convergence & Stability (ρ < 1)'}
          </div>
          <div className="font-mono text-emerald-300 mb-1">
            ρ &lt; 1 ⟹ ∑ |a_n| &lt; ∞ ⟹ ∑ a_n yakınsar
          </div>
          <p className="text-slate-400">
            {isTr
              ? 'Teorem 12 uyarınca işaretler nasıl salınırsa salınsın, ρ < 1 olduğunda üstel sönümleme baskındır ve kümülatif seri kararlı bir limite mutlak yakınsar.'
              : 'By Theorem 12, regardless of sign oscillations, ρ < 1 guarantees exponential damping so the cumulative series converges absolutely to a stable finite state.'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '2. Gradyan Patlaması (ρ > 1) vs Kararsız Sınır (ρ = 1)'
              : '2. Exploding Gradients (ρ > 1) vs Edge of Chaos (ρ = 1)'}
          </div>
          <div className="font-mono text-amber-300 mb-1">
            ρ &gt; 1 (Patlama) &nbsp;|&nbsp; ρ = 1 (Alt-üstel Kuyruk)
          </div>
          <p className="text-slate-400">
            {isTr
              ? 'ρ > 1 olduğunda terimler üstel büyür (exploding gradients). ρ = 1 sınırında ise üstel testler kararsız kalır; kararlılık polinom derecesine (p-serisi p > 1) bağlıdır.'
              : 'When ρ > 1, terms grow exponentially (exploding gradients). At the boundary ρ = 1, exponential tests are inconclusive and stability depends on polynomial decay (p > 1).'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '3. Aktif Simülasyon Kararlılık Durumu'
              : '3. Active Simulation Stability Status'}
          </div>
          <div className="font-mono text-emerald-300 mb-1">
            ρ = {result.limitRho.toFixed(4)}{' '}
            {result.limitRho < 1
              ? '< 1'
              : result.limitRho > 1
              ? '> 1'
              : '= 1'}
          </div>
          <p className="text-slate-400">
            {result.verdict === 'absolutely-convergent'
              ? isTr
                ? `Asimptotik oran/kök limiti ρ = ${result.limitRho.toFixed(4)} < 1 olduğundan seri üstel hızla mutlak yakınsar (Geometrik kuyruk sınırı ≈ ${
                    result.geometricTailBound !== null
                      ? result.geometricTailBound.toFixed(4)
                      : '0.0000'
                  }).`
                : `Since asymptotic ratio/root limit ρ = ${result.limitRho.toFixed(4)} < 1, the series converges absolutely at an exponential rate.`
              : result.verdict === 'divergent'
              ? isTr
                ? `ρ = ${result.limitRho.toFixed(4)} > 1 olduğundan terimler üstel olarak büyür ve seri ıraksar.`
                : `Since ρ = ${result.limitRho.toFixed(4)} > 1, terms grow without bound and the series diverges.`
              : isTr
              ? 'ρ = 1.0000 sınırında Oran ve Kök Testi kararsızdır; polinom kuyruk analizi (p-serisi) gerekir.'
              : 'At ρ = 1.0000, both Ratio and Root Tests are inconclusive; polynomial tail analysis (p-series) is required.'}
          </p>
        </div>
      </div>
    </aside>
  );
}

