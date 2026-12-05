'use client';

import React from 'react';
import type { LinearOdeModelId } from '@calculus/math-core';
import { computeLinearOdeAiMetrics } from '@calculus/math-core';

interface AiBridgeCardProps {
  modelId: LinearOdeModelId;
  locale: 'tr' | 'en';
}

export function FirstOrderLinearAiBridgeCard({
  modelId,
  locale,
}: AiBridgeCardProps) {
  const isTr = locale === 'tr';
  const metrics = computeLinearOdeAiMetrics(modelId);

  return (
    <section
      className="bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-800/40 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="ai-bridge-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-800/40 pb-4 mb-5">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ VE BİLGİSAYAR BİLİMLERİ KÖPRÜSÜ'
              : 'ARTIFICIAL INTELLIGENCE & COMPUTER SCIENCE BRIDGE'}
          </span>
          <h2 id="ai-bridge-heading" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Durum-Uzay Modelleri (SSM - S4 & Mamba), Paralel Associative Scan ve Sürekli Bellek'
              : 'State-Space Models (SSM - S4 & Mamba), Parallel Associative Scan & Continuous Memory'}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            Mamba / S4 Architecture
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            O(log L) Parallel Prefix Scan
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Sürekli Durum Diferansiyeli' : 'Continuous State ODE'}
          </span>
          <div className="text-sm font-mono text-indigo-300 font-semibold">
            <code>{"h'(t) = -A(t)h(t) + B(t)x(t)"}</code>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? '1. derece lineer ODE: A(t) sönümlenme/unutma matrisi, B(t) girdi projeksiyonudur.'
              : 'First-order linear ODE: A(t) is state decay/forgetting rate, B(t) is input projection.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'İntegral Çarpanı ile Paralel Çözüm' : 'Parallel Integrating Factor Scan'}
          </span>
          <div className="text-sm font-mono text-cyan-300 font-semibold">
            <code>{"v(t) = exp(∫ A(τ)dτ)"}</code>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Lineerlik sayesinde ardışık O(L) döngü yerine GPU üzerinde O(log₂ L) derinlikli paralel önek taraması.'
              : 'Linearity transforms serial O(L) RNN recurrence into GPU-friendly O(log₂ L) parallel associative prefix scan.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Hafıza Yarı Ömrü / Stabilite' : 'Memory Half-Life & Stability'}
          </span>
          <div className="text-sm font-mono text-amber-300 font-semibold">
            {metrics.effectiveMemoryHalfLife < 100
              ? `t½ ≈ ${metrics.effectiveMemoryHalfLife}`
              : 'Sonsuz Hafıza (A ≈ 0)'}
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {metrics.stabilityCondition}
          </p>
        </div>
      </div>

      <div className="space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-lg border border-slate-800">
        <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
          <span>⚡</span>
          <span>
            {isTr
              ? 'Neden Modern Derin Öğrenme Transformer Yerine 1. Derece Lineer ODE’lere Dönüyor?'
              : 'Why Modern Deep Learning Is Returning from Transformers to First-Order Linear ODEs'}
          </span>
        </h3>
        <p>
          {isTr
            ? 'Transformer modellerindeki öz-dikkat (Self-Attention) mekanizması girdi dizisi uzunluğu L büyüdükçe O(L²) bellek ve hesaplama maliyeti yaratır. Buna karşın 1. derece lineer diferansiyel denklemler (Thomas 9.2), integral çarpanı v(t) sayesinde tam olarak kapalı formda çözülebilir. Doğuştan gelen doğrusallık özelliği, iki durum dönüşümünün birleşimini birleşik bir matris-vektör çarpımına dönüştürür:'
            : 'The self-attention mechanism in Transformers scales with quadratic complexity O(L²) in memory and compute. By contrast, first-order linear differential equations (Thomas 9.2) are analytically solvable via integrating factors. Their inherent linearity enables combining sequential state transitions via associative operators:'}
        </p>
        <div className="bg-slate-900/90 p-3 rounded font-mono text-xs text-indigo-300 border border-indigo-900/40">
          <code>{"(A₂, b₂) ∘ (A₁, b₁) = (A₂ · A₁,  A₂ · b₁ + b₂)"}</code>
        </div>
        <p>
          {isTr
            ? 'Bu işlem birleşimli (associative) olduğu için, 2048 veya 1 milyar belirteçlik (token) uzun bir metin dizisi, adım adım tek tek beklenmek zorunda kalınmadan GPU çekirdeklerinde ikili ağaç biçiminde paralel taranır (Parallel Associative Scan). Böylece eğitim hızı katbekat artarken, çıkarım (inference) anında ise tam bir O(1) sabit bellekli lineer sistem olarak çalışır.'
            : 'Because this operation is strictly associative, a long sequence of 2048 or even millions of tokens can be computed in parallel across GPU threads in a binary tree hierarchy (Parallel Associative Scan), achieving O(log₂ L) span during training while retaining O(1) constant-memory recurrent inference.'}
        </p>
      </div>
    </section>
  );
}
