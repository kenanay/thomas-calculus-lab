'use client';

import React from 'react';
import type { TaylorMaclaurinSimulationResult } from '@calculus/math-core';

interface TaylorMaclaurinAiBridgeCardProps {
  locale: 'tr' | 'en';
  result: TaylorMaclaurinSimulationResult;
}

export function TaylorMaclaurinAiBridgeCard({
  locale,
  result,
}: TaylorMaclaurinAiBridgeCardProps) {
  const isTr = locale === 'tr';

  return (
    <aside
      className="bg-gradient-to-br from-indigo-950/90 via-slate-900 to-emerald-950/80 border border-indigo-500/40 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="taylor-maclaurin-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/40">
          {isTr
            ? 'KÖPRÜ · YAPAY ZEKÂ HESAPLAMASINDA FONKSİYON YAKLAŞIMLARI'
            : 'BRIDGE · FUNCTION APPROXIMATIONS IN AI COMPUTING'}
        </span>
        <span className="text-xs font-mono text-emerald-300">
          P_n(x) = ∑ [f^(k)(a) / k!] (x - a)^k
        </span>
      </div>

      <h3
        id="taylor-maclaurin-ai-bridge-title"
        className="text-lg md:text-xl font-bold text-white mb-2"
      >
        {isTr
          ? 'Yapay Zekâ Hesaplamasında Fonksiyon Yaklaşımları (Function Approximations in AI Computing), RoPE/Softmax Çekirdekleri ve İkinci Mertebe Hessian Taylor Açılımı'
          : 'Function Approximations in AI Computing, RoPE/Softmax Hardware Kernels & Second-Order Hessian Taylor Expansion'}
      </h3>

      <p className="text-sm text-slate-300 leading-relaxed mb-4">
        {isTr ? (
          <>
            Thomas’ Calculus 10.8’deki{' '}
            <strong>Taylor ve Maclaurin Serileri</strong> ile{' '}
            <strong>n. Mertebe Taylor Polinomları P_n(x)</strong>, modern yapay zekâ
            hızlandırıcılarının (GPU / TPU özel fonksiyon birimleri) ve büyük dil
            modellerinin (LLM) hem ileri geçişteki aşkın çekirdeklerini (
            <code className="text-emerald-300">exp(x)</code> Softmax,{' '}
            <code className="text-emerald-300">sin(x)/cos(x)</code> RoPE döner konumsal
            gömme) hem de ikinci mertebe kayıp yüzeyi optimizasyonunu doğrudan inşa eder.
          </>
        ) : (
          <>
            <strong>Taylor and Maclaurin Series</strong> and{' '}
            <strong>Order-n Taylor Polynomials P_n(x)</strong> in Thomas’ Calculus 10.8
            directly power both hardware transcendental kernels on AI accelerators (
            <code className="text-emerald-300">exp(x)</code> in Softmax,{' '}
            <code className="text-emerald-300">sin(x)/cos(x)</code> in RoPE rotary position
            embeddings) and second-order loss-landscape optimization in deep learning.
          </>
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '1. GPU Aşkın Çekirdekleri: Softmax & RoPE'
              : '1. GPU Transcendental Kernels: Softmax & RoPE'}
          </div>
          <div className="font-mono text-emerald-300 mb-1">
            exp(x) ≈ P_n(x), &nbsp; sin/cos(x) ≈ P_n(x)
          </div>
          <p className="text-slate-400">
            {isTr
              ? 'Donanım FMA (Fused Multiply-Add) boru hatları yalnızca toplama ve çarpma yapar. Aralık indirgemesi (range reduction) sonrasında exp(x), sin(x) ve cos(x) değerleri doğrudan a = 0 merkezli Maclaurin polinomları P_n(x) ile nanonaniyeler içinde hesaplanır.'
              : 'Hardware FMA pipelines natively execute only additions and multiplications. After range reduction, exp(x), sin(x), and cos(x) are evaluated in nanoseconds via Maclaurin polynomials P_n(x) centered at a = 0.'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '2. Kayıp Yüzeyi 2. Mertebe Taylor Polinomu (Hessian)'
              : '2. Loss Landscape Order-2 Taylor Polynomial (Hessian)'}
          </div>
          <div className="font-mono text-amber-300 mb-1">
            L(θ) ≈ L(θ₀) + gᵀΔθ + ½ Δθᵀ H Δθ
          </div>
          <p className="text-slate-400">
            {isTr
              ? 'SGD 1. mertebe Taylor doğrusallaştırması P₁(θ) kullanırken, Newton, K-FAC, L-BFGS ve budama (Optimal Brain Surgeon) algoritmaları 2. türev f\'\'(a)/2! terimini (Hessian matrisi) ekleyerek yerel eğriliği yakalar.'
              : 'While SGD uses the order-1 Taylor linearization P₁(θ), Newton, K-FAC, L-BFGS, and Optimal Brain Surgeon pruning add the second-order term f\'\'(a)/2! (Hessian curvature) to model the local loss basin.'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '3. Canlı Stüdyo Taylor Yaklaşım Tanısı'
              : '3. Live Studio Taylor Approximation Diagnostic'}
          </div>
          <div className="font-mono text-cyan-300 mb-1">
            n = {result.orderN} (Derece {result.actualDegreeAtN}) ⟹ |f - P_n| ={' '}
            {result.absErrorAtN.toFixed(4)}
          </div>
          <p className="text-slate-400">
            {isTr ? (
              <>
                <code className="text-emerald-300">a = {result.centerA}</code> merkezli{' '}
                <code className="text-emerald-300">n = {result.orderN}</code>. mertebe
                Taylor polinomu{' '}
                <code className="text-emerald-300">x = {result.xValue.toFixed(2)}</code>{' '}
                noktasında{' '}
                <code className="text-emerald-300">
                  P_{result.orderN}(x) = {result.polynomialAtN.toFixed(4)}
                </code>{' '}
                verir (gerçek değer{' '}
                <code className="text-emerald-300">f(x) = {result.exactFx.toFixed(4)}</code>
                ).
              </>
            ) : (
              <>
                Centered at <code className="text-emerald-300">a = {result.centerA}</code>,
                the order-<code className="text-emerald-300">{result.orderN}</code> Taylor
                polynomial at{' '}
                <code className="text-emerald-300">x = {result.xValue.toFixed(2)}</code>{' '}
                evaluates to{' '}
                <code className="text-emerald-300">
                  P_{result.orderN}(x) = {result.polynomialAtN.toFixed(4)}
                </code>{' '}
                (exact <code className="text-emerald-300">f(x) = {result.exactFx.toFixed(4)}</code>
                ).
              </>
            )}
          </p>
        </div>
      </div>
    </aside>
  );
}

