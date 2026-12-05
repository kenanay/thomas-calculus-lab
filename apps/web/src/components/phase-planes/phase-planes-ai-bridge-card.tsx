'use client';

import React from 'react';
import type { PhasePlaneSimulationResult } from '@calculus/math-core';
import { solvePhasePlaneSystem } from '@calculus/math-core';

interface AiBridgeCardProps {
  result?: PhasePlaneSimulationResult;
  locale: 'tr' | 'en';
}

export function PhasePlanesAiBridgeCard({ result, locale }: AiBridgeCardProps) {
  const isTr = locale === 'tr';
  const activeResult = result ?? solvePhasePlaneSystem('lotka-volterra', 10, 5);
  const { equilibria, aiGameAnalog } = activeResult;

  const centerOrSpiralCount = equilibria.filter(
    (e) => e.stability === 'neutral-center' || e.stability === 'spiral-sink'
  ).length;
  const saddleCount = equilibria.filter((e) => e.stability === 'saddle').length;

  return (
    <section
      className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-800/40 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="ai-bridge-phase-planes-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-800/40 pb-4 mb-5">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ, MİN-MAX OYUNLARI VE FAZ PORTRELERİ KÖPRÜSÜ'
              : 'ARTIFICIAL INTELLIGENCE, MIN-MAX GAMES & PHASE PORTRAITS BRIDGE'}
          </span>
          <h2 id="ai-bridge-phase-planes-heading" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'GAN Min-Max Dinamikleri, Dönel Vektör Alanları ve Limit Döngüleri'
              : 'GAN Min-Max Dynamics, Rotational Vector Fields & Limit Cycles'}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            Min-Max Game Dynamics
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            Rotational Phase Flows
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Eşzamanlı Min-Max Gradyan Sistemi' : 'Simultaneous Min-Max Gradient Flow'}
          </span>
          <div className="text-sm font-mono text-cyan-300 font-semibold">
            <code>dx/dt = -∇ₓV(x,y), dy/dt = +∇ᵧV(x,y)</code>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Üretici (x) ve Ayırt Edici (y) ağların çekişmeli eğitimi 2B otonom bir faz düzlemi sistemidir.'
              : 'Adversarial training of Generator (x) and Discriminator (y) forms a coupled 2D autonomous phase system.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Dönel ve Sarmal Odaklar (Centers & Spirals)' : 'Rotational & Spiral Foci'}
          </span>
          <div className="text-sm font-mono text-emerald-300 font-semibold">
            <span>
              {centerOrSpiralCount}{' '}
              {isTr ? 'Salınımlı Odak · Curl =' : 'Oscillatory Focus · Curl ='}{' '}
              {aiGameAnalog.rotationalCurlMetric.toFixed(2)}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Sanal özdeğerler (λ = ±iω) saf gradyan inişini Lotka–Volterra gibi kapalı yörüngelere hapseder.'
              : 'Purely imaginary eigenvalues trap naive gradient descent-ascent into closed Lotka–Volterra limit cycles.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Eyer Noktaları ve Ayrıştırıcılar (Saddles)' : 'Saddle Points & Separatrices'}
          </span>
          <div className="text-sm font-mono text-amber-300 font-semibold">
            <span>
              {saddleCount} {isTr ? 'Eyer Noktası (det(J) < 0)' : 'Saddle Point(s) (det(J) < 0)'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Sönümleme (Extra-Gradient / Consensus) eklenerek sönümsüz merkezler kararlı sarmal çekiciye dönüştürülür.'
              : 'Adding friction/damping (Extra-Gradient or Consensus Optimization) converts neutral centers into spiral sinks.'}
          </p>
        </div>
      </div>

      <div className="space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-lg border border-slate-800">
        <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
          <span>⚡</span>
          <span>
            {isTr
              ? 'Lotka–Volterra Av–Avcı Döngüsünden GAN Eğitim Kararsızlığına'
              : 'From Lotka–Volterra Predator-Prey Cycles to GAN Training Instability'}
          </span>
        </h3>
        <p>
          {isTr
            ? "Tek bir kayıp fonksiyonunu minimize ederken (dθ/dt = -∇L) vektör alanı korunumludur (curl = 0) ve yörüngeler doğrudan vadi tabanına iner. Ancak Thomas Calculus Bölüm 9.5'te incelenen Lotka–Volterra av-avcı sisteminde olduğu gibi iki değişken birbirine zıt çıkarlarla bağlandığında (av çoğalmak isterken avcı avı tüketir; GAN'da üretici ayırt ediciyi yanıltmaya çalışırken ayırt edici yakalamaya çalışır), Jacobian matrisinin izi sıfır (tr(J) = 0), determinantı pozitif (det(J) > 0) olur."
            : "When minimizing a single scalar loss (dθ/dt = -∇L), the vector field is conservative (curl-free) and trajectories descend directly into valleys. However, when two agents interact with opposing objectives—like rabbits and foxes in Thomas' Calculus Section 9.5 or Generator and Discriminator in a GAN—the Jacobian matrix has zero trace (tr(J) = 0) and positive determinant (det(J) > 0)."}
        </p>
        <p>
          {isTr
            ? 'Bu durumda sistem Nash dengesine yakınsamak yerine denge noktası etrafında kapalı yörüngeler (limit cycles) çizerek sonsuza dek salınır (mode collapse / cycling). Sönümlü sarkaç modelindeki sürtünme terimi (-γy) gibi optimizasyona Symplectic / Extra-Gradient sönümlemesi eklendiğinde özdeğerlerin reel kısmı negatifleşir (α < 0) ve yörünge sarmal çizerek dengeye oturur.'
            : 'Instead of converging to the Nash equilibrium, trajectories orbit endlessly in closed periodic cycles (mode cycling). Just as mechanical friction (-γy) in the damped pendulum turns a neutral center into an asymptotically stable spiral sink, Extra-Gradient and Consensus Regularization shift eigenvalues into the left half-plane (Re(λ) < 0) to guarantee convergence.'}
        </p>
      </div>
    </section>
  );
}

