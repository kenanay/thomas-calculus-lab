'use client';

import React from 'react';
import type { AutonomousSimulationResult } from '@calculus/math-core';
import { solveAutonomousEquation } from '@calculus/math-core';

interface AiBridgeCardProps {
  result?: AutonomousSimulationResult;
  locale: 'tr' | 'en';
}

export function AutonomousEquationsAiBridgeCard({ result, locale }: AiBridgeCardProps) {
  const isTr = locale === 'tr';
  const activeResult = result ?? solveAutonomousEquation('verhulst-logistic', 20);
  const { equilibria } = activeResult;

  const stableCount = equilibria.filter((e) => e.stability === 'asymptotically-stable').length;
  const unstableCount = equilibria.filter((e) => e.stability === 'unstable').length;
  const semiStableCount = equilibria.filter((e) => e.stability === 'semi-stable').length;

  return (
    <section
      className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-800/40 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="ai-bridge-autonomous-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-800/40 pb-4 mb-5">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ VE DİNAMİK SİSTEMLER KÖPRÜSÜ'
              : 'ARTIFICIAL INTELLIGENCE & DYNAMICAL SYSTEMS BRIDGE'}
          </span>
          <h2 id="ai-bridge-autonomous-heading" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Gradyan Akışı (Gradient Flow), Çekiciler (Attractors) ve Optimizasyon Manzaraları'
              : 'Gradient Flow, Attractors & Loss Optimization Landscapes'}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            Continuous Optimization
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            Attractor Dynamics
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Sürekli Gradyan İnişi Otonom Eşdeğeri' : 'Continuous Gradient Descent Autonomous ODE'}
          </span>
          <div className="text-sm font-mono text-cyan-300 font-semibold">
            <code>dθ/dt = -∇L(θ)</code>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Sinir ağlarının parametre eğitimi, kayıp manzarası üzerinde otonom bir akıştır.'
              : 'Neural network weight training forms an autonomous dynamical flow along negative loss gradient.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Kararlı Denge Çekicileri (Attractors / Sinks)' : 'Stable Attractors (Local Minima)'}
          </span>
          <div className="text-sm font-mono text-emerald-300 font-semibold">
            <span>{stableCount} {isTr ? 'Kararlı Çekici (Sink)' : 'Stable Sink(s)'}</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Hessian pozitif tanımlı (∇²L ≻ 0) yerel minimumlar; çekim havzasındaki yörüngeler buraya akar.'
              : 'Hessian positive definite local minima; nearby trajectories converge reliably into the basin.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Kararsız ve Yarı-Kararlı İticiler' : 'Unstable & Semi-Stable Repellers'}
          </span>
          <div className="text-sm font-mono text-amber-300 font-semibold">
            <span>{unstableCount + semiStableCount} {isTr ? 'Eyer / Tepe Noktası' : 'Saddle / Peak(s)'}</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Eyer noktaları ve yerel maksimumlar; stokastik gürültü (SGD) sistemi bu noktalardan kaçırır.'
              : 'Saddles and maxima; stochastic gradient noise propels the state away along unstable manifolds.'}
          </p>
        </div>
      </div>

      <div className="space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-lg border border-slate-800">
        <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
          <span>⚡</span>
          <span>
            {isTr
              ? 'Faz Doğrusundan Derin Öğrenmeye: Kararlılık Analizi Neden Hayatidir?'
              : 'From Phase Lines to Deep Learning: Why Stability Analysis Matters'}
          </span>
        </h3>
        <p>
          {isTr
            ? "Modern makine öğreniminde milyarlarca parametreli derin modellerin eğitimi, Thomas Calculus Bölüm 9.4'te incelenen tek boyutlu faz doğrusu prensiplerinin yüksek boyutlu vektör uzaylarına genelleştirilmesidir. Bir otonom denklemde f(y*) = 0 denge noktasının kararlılığı türevinin işaretine (f'(y*) < 0 kararlı, f'(y*) > 0 kararsız) bağlıdır. Çok boyutlu uzayda ise bu rolü kayıp fonksiyonunun Hessian matrisi (∇²L) üstlenir."
            : "Training deep models with billions of parameters is the multidimensional extension of the phase line concepts taught in Thomas' Calculus Section 9.4. In an autonomous ODE, stability of equilibrium point f(y*) = 0 depends strictly on the eigenvalue / derivative sign (f'(y*) < 0 stable sink, f'(y*) > 0 unstable source). In multi-parameter machine learning, this role is governed by the eigenvalues of the Hessian matrix ∇²L."}
        </p>
        <p>
          {isTr
            ? "Yarı-kararlı denge noktaları (node), optimizasyondaki eğimsiz eyer platolarına (saddle plateaus) benzer. Düzgün lojistik veya Allee tipi ayrıştırıcılar, modelin hangi çekim havzasına (basin of attraction) düşeceğini belirleyen çatallanma (bifurcation) sınırlarıdır."
            : "Semi-stable nodes mirror zero-curvature saddle plateaus in loss landscapes. Bifurcation separatrix lines (like threshold M in Allee models) define the exact boundaries separating catastrophic failure basins from successful convergence basins."}
        </p>
      </div>
    </section>
  );
}
