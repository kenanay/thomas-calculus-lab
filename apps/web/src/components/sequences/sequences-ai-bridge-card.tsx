'use client';

import React from 'react';
import type { SequenceSimulationResult } from '@calculus/math-core';
import { solveSequenceModel } from '@calculus/math-core';

interface AiBridgeCardProps {
  result?: SequenceSimulationResult;
  locale: 'tr' | 'en';
}

export function SequencesAiBridgeCard({ result, locale }: AiBridgeCardProps) {
  const isTr = locale === 'tr';
  const activeResult = result ?? solveSequenceModel('compound-euler', 35, 0.05, 1.0);
  const { aiOptimizationAnalog, epsilon, thresholdN } = activeResult;

  return (
    <section
      className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-800/40 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="ai-bridge-sequences-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-800/40 pb-4 mb-5">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ, İTERATİF OPTİMİZASYON VE DİZİ YAKINSAMASI KÖPRÜSÜ'
              : 'ARTIFICIAL INTELLIGENCE, ITERATIVE OPTIMIZATION & SEQUENCE CONVERGENCE BRIDGE'}
          </span>
          <h2 id="ai-bridge-sequences-heading" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Monoton Kayıp Dizileri (Teorem 6), Öğrenme Oranı Sıkıştırması ve Erken Durdurma Bütçesi'
              : 'Monotonic Loss Sequences (Theorem 6), Learning Rate Squeeze & Early Stopping Budgets'}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            Iterative Convergence
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            Monotonic Sequence Theorem
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Özyinelemeli Ağırlık Güncelleme Dizisi' : 'Recursive Weight Update Sequence'}
          </span>
          <div className="text-sm font-mono text-cyan-300 font-semibold">
            <code>θ_{'{n+1}'} = θ_n - η_n ∇L(θ_n)</code>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Her eğitim adımı n, parametre uzayında özyinelemeli bir {θ_n} dizisi ve {L_n} kayıp dizisi üretir.'
              : 'Every training step n generates a recursive parameter sequence {θ_n} and scalar loss sequence {L_n}.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Erken Durdurma (Early Stopping) Eşiği N(ε)' : 'Early-Stopping Threshold N(ε)'}
          </span>
          <div className="text-sm font-mono text-emerald-300 font-semibold">
            <span>
              N({epsilon}) = {thresholdN ?? '>500'} {isTr ? 'Adım' : 'Steps'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? '|a_n - L| < ε koşulunu sağlayan N tam sayısı, hedef toleransa ulaşmak için gereken minimum iterasyon bütçesidir.'
              : 'The integer N satisfying |a_n - L| < ε defines the exact minimum iteration budget to reach target accuracy.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Asimptotik Yakınsama Hızı Sınıfı' : 'Asymptotic Convergence Rate Class'}
          </span>
          <div className="text-sm font-mono text-amber-300 font-semibold">
            <span>{aiOptimizationAnalog.rateClass}</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Birinci mertebe yöntemler O(1/n) alt-doğrusal yakınsarken, Newton/Heron özyinelemesi kuadratik yakınsar.'
              : 'First-order gradient methods converge at O(1/n), whereas Newton/Heron recursion achieves quadratic convergence.'}
          </p>
        </div>
      </div>

      <div className="space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-lg border border-slate-800">
        <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
          <span>⚡</span>
          <span>
            {isTr
              ? 'Thomas Teorem 6 (Monoton Dizi Teoremi) Neden Derin Öğrenmenin Temel Güvencesidir?'
              : 'Why Thomas Theorem 6 (Monotonic Sequence Theorem) Guarantees Loss Convergence'}
          </span>
        </h3>
        <p>
          {isTr
            ? "Derin sinir ağlarında kayıp fonksiyonunun açık analitik limitini önceden bilmeyiz. Ancak Thomas Calculus Bölüm 10.1 Teorem 6 (Monoton Dizi Teoremi) çok güçlü bir varlık garantisi sunar: Bir gerçek sayı dizisi hem sınırlı (bounded) hem de monoton ise mutlaka bir sonlu limite yakınsar! MSE veya Cross-Entropy gibi kayıp fonksiyonları tanım gereği alttan sıfır ile sınırlıdır (L_n ≥ 0). Öğrenme oranı η ≤ 1/L_lip seçildiğinde her gradyan adımı kaybı azaltır (L_{n+1} ≤ L_n). Dolayısıyla kayıp dizisi {L_n} monoton azalan ve alttan sınırlı olduğundan yakınsaması matematiksel olarak garantilidir."
            : "In deep neural networks, the exact analytical minimum L* of the loss function is unknown beforehand. However, Thomas' Calculus Section 10.1 Theorem 6 (Monotonic Sequence Theorem) provides a foundational guarantee: every bounded, monotonic sequence of real numbers converges! Because loss functions like MSE and Cross-Entropy are bounded below by zero (L_n ≥ 0) and proper step sizes ensure monotonic descent (L_{n+1} ≤ L_n), the loss sequence {L_n} is guaranteed to converge to a finite limit."}
        </p>
        <p>
          {isTr
            ? 'Ayrıca modern LLM eğitimlerinde kullanılan Cosine Annealing öğrenme oranı çizelgeleri (η_n = cos(k·n)/n zarfı), Sıkıştırma Teoremi (Teorem 2) uyarınca salınımlı adımları sıfır koridoruna sıkıştırarak parametrelerin yerel minimum tabanına kararlı biçimde oturmasını sağlar.'
            : 'Furthermore, Cosine Annealing learning rate schedules mirror the Sandwich Theorem (Theorem 2): oscillatory updates are squeezed between decaying 1/n envelopes so parameters settle smoothly into the basin.'}
        </p>
      </div>
    </section>
  );
}

