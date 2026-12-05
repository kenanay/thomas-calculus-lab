'use client';

import React from 'react';
import type { NeuralOdeBridgeMetrics, EulerSimulationResult } from '@calculus/math-core';

interface AiBridgeCardProps {
  locale: 'tr' | 'en';
  metrics: NeuralOdeBridgeMetrics;
  simulation: EulerSimulationResult;
}

export function SlopeFieldsEulerAiBridgeCard({ locale, metrics, simulation }: AiBridgeCardProps) {
  const isTr = locale === 'tr';

  return (
    <section
      className="bg-slate-900 border border-indigo-900/40 rounded-xl p-6 shadow-xl my-8 relative overflow-hidden"
      aria-labelledby="neural-ode-bridge-title"
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-5">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            {isTr ? 'YAPAY ZEKÂ & DERİN ÖĞRENME KÖPRÜSÜ' : 'AI & DEEP LEARNING BRIDGE'}
          </span>
          <h2 id="neural-ode-bridge-title" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Neural ODEs, ResNet ve Sürekli Zamanlı Dinamik Modeller'
              : 'Neural ODEs, ResNet Architecture & Continuous-Time Dynamic Models'}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 text-xs font-semibold rounded-full border ${
              metrics.isStable
                ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/80'
                : 'bg-rose-950/60 text-rose-400 border-rose-800/80 animate-pulse'
            }`}
          >
            {metrics.isStable
              ? isTr
                ? '✓ Sayısal Olarak Kararlı'
                : '✓ Numerically Stable'
              : isTr
                ? '⚠ Sertlik / Patlama Riski'
                : '⚠ Stiff / Divergence Risk'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/70 border border-slate-800/80 rounded-lg p-4">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Eşdeğer ResNet Katmanı' : 'Equivalent ResNet Depth'}
          </span>
          <div className="text-2xl font-bold text-indigo-300 font-mono">
            {metrics.equivalentResNetLayers}{' '}
            <span className="text-xs text-slate-400 font-sans font-normal">
              {isTr ? 'artık blok' : 'residual blocks'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'h step boyutu her ResNet katmanındaki aktivite güncelleme çarpanıdır.'
              : 'Step size h represents the continuous layer scaling factor.'}
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800/80 rounded-lg p-4">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Yerel Taylor Kesme Sınırı' : 'Local Taylor Truncation Bound'}
          </span>
          <div className="text-2xl font-bold text-amber-400 font-mono">
            ~{metrics.localTaylorResidualBound.toFixed(4)}
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'O(h²) yerel artık hatası: Her katmanda f(x, y) eğriliğinden kaynaklanan kayıp.'
              : 'O(h²) local residual error introduced per discretized step.'}
          </p>
        </div>

        <div className="bg-slate-950/70 border border-slate-800/80 rounded-lg p-4">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Küresel Birikimli Hata' : 'Global Accumulated Error'}
          </span>
          <div className="text-2xl font-bold text-cyan-300 font-mono">
            {simulation.globalRelErrorPercent.toFixed(2)}%
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'N adım birikimiyle küresel hata O(h) birinci dereceye ölçeklenir.'
              : 'Over N steps, local O(h²) errors sum up to global O(h) truncation error.'}
          </p>
        </div>
      </div>

      <div className="space-y-4 text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-5 rounded-lg border border-slate-800/50">
        <h3 className="font-semibold text-slate-200 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400" />
          {isTr
            ? 'ResNet Katmanlarından Neural ODEs Sürekliliğine'
            : 'From Residual Networks (ResNet) to Continuous Neural ODEs'}
        </h3>
        <p>
          {isTr ? (
            <>
              Geleneksel derin artık ağlarda (ResNet) katman geçişi{' '}
              <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded font-mono">
                h_{'{t+1}'} = h_t + f(h_t, \theta_t)
              </code>{' '}
              şeklindedir. Bu denklem, adım boyutu{' '}
              <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded font-mono">Δt = 1</code> olan
              bir Euler sayısal integrasyonudur. Adım boyutu sıfıra gittiğinde (katman sayısı sonsuza yaklaştığında),
              ayrık ağ mimarisi sürekli bir diferansiyel denkleme dönüşür:{' '}
              <code className="text-cyan-300 bg-slate-900 px-1 py-0.5 rounded font-mono">
                dh(t)/dt = f(h(t), t, \theta)
              </code>
              .
            </>
          ) : (
            <>
              In standard Deep Residual Networks (ResNet), the hidden state skip connection is{' '}
              <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded font-mono">
                h_{'{t+1}'} = h_t + f(h_t, \theta_t)
              </code>
              . This is literally an Euler step with step size{' '}
              <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded font-mono">Δt = 1</code>. Taking
              the infinitesimal limit as layers tend to infinity yields continuous-time Neural ODEs:{' '}
              <code className="text-cyan-300 bg-slate-900 px-1 py-0.5 rounded font-mono">
                dh(t)/dt = f(h(t), t, \theta)
              </code>
              .
            </>
          )}
        </p>

        <h3 className="font-semibold text-slate-200 flex items-center gap-2 pt-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          {isTr
            ? 'Sayısal Kararsızlık ve Sertlik (Stiffness) Patlaması'
            : 'Numerical Stiffness and Gradient / Simulation Explosion'}
        </h3>
        <p>
          {isTr ? (
            <>
              Eğer adım boyutu <code className="text-amber-300 font-mono">h</code> sistemin özdeğerlerine göre çok
              büyük seçilirse, açık Euler integratörü kararsızlık bölgesine girer ve sayısal değerler hızla sonsuza
              patlar. Robotik simülasyonlarında ve fizik tabanlı yapay zekâda (PINNs) bu nedenle Runge-Kutta veya
              örtük (implicit) çözücüler tercih edilir.
            </>
          ) : (
            <>
              When step size <code className="text-amber-300 font-mono">h</code> is too large relative to the
              system Jacobian eigenvalues, the explicit Euler solver departs its stability domain, causing explosive
              divergence. In robotics engines and Physics-Informed Neural Networks (PINNs), adaptive Runge-Kutta or
              implicit solvers are employed to guarantee bounded errors.
            </>
          )}
        </p>
      </div>
    </section>
  );
}
