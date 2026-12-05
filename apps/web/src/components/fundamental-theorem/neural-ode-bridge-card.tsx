'use client';

import React, { useState, useMemo } from 'react';
import { simulateNeuralODE } from '@calculus/math-core';

type BridgeProps = Readonly<{
  locale: string;
}>;

export function NeuralODEBridgeCard({ locale }: BridgeProps) {
  const isTr = locale === 'tr';
  const [initialZ, setInitialZ] = useState<number>(1.0);
  const [stepCount, setStepCount] = useState<number>(30);
  const [timeT, setTimeT] = useState<number>(2.0);

  const simulation = useMemo(() => {
    return simulateNeuralODE([0, timeT], initialZ, stepCount);
  }, [timeT, initialZ, stepCount]);

  // SVG dimensions for trajectory graph
  const svgW = 560;
  const svgH = 160;
  const pad = { top: 16, right: 24, bottom: 28, left: 44 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const zValues = simulation.trajectory.map((p) => p.z);
  const minZ = Math.min(...zValues, -0.5);
  const maxZ = Math.max(...zValues, 1.5);
  const rangeZ = maxZ - minZ || 1;

  const toSvgX = (t: number) => pad.left + (t / timeT) * plotW;
  const toSvgY = (z: number) => pad.top + plotH - ((z - minZ) / rangeZ) * plotH;

  const pathD = simulation.trajectory.reduce((acc, pt, i) => {
    const sx = toSvgX(pt.t).toFixed(1);
    const sy = toSvgY(pt.z).toFixed(1);
    return i === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
  }, '');

  return (
    <article
      className="bridge-card"
      aria-labelledby="ftc-bridge-title"
    >
      <div className="bridge-header">
        <span className="bridge-tag">
          {isTr ? 'Yapay Zekâ ve Bilgisayar Bilimleri Köprüsü' : 'AI & Computer Science Bridge'}
        </span>
        <h2 id="ftc-bridge-title" className="bridge-title">
          {isTr
            ? '🧠 Sürekli Birikim, ResNet Sınırı ve Nöral Diferansiyel Denklemler (Neural ODEs)'
            : '🧠 Continuous Flow, ResNet Limits & Neural Ordinary Differential Equations (Neural ODEs)'}
        </h2>
      </div>

      <div className="bridge-content space-y-4">
        <p className="text-sm text-slate-300 leading-relaxed">
          {isTr ? (
            <>
              Kalkülüsün Temel Teoremi (FTC), birikimin türevinin anlık hıza eşit olduğunu (<strong>d/dx ∫ f(t)dt = f(x)</strong>) ve toplam durum değişiminin bu hızların integral toplamı olduğunu kanıtlar. Modern derin öğrenmede artık katmanlı ağlar (ResNet: <strong>h_(t+1) = h_t + f(h_t, θ_t)</strong>), katman derinliği sonsuza giderken (Δt → 0) doğrudan sürekli bir diferansiyel denkleme dönüşür: <strong>dz(t)/dt = f(z(t), t, θ)</strong>. FTC sayesinde son katman çıktısı, diferansiyel alanın tam birikimidir: <strong>z(T) = z(0) + ∫₀ᵀ f(z(t), t, θ) dt</strong>.
            </>
          ) : (
            <>
              The Fundamental Theorem of Calculus proves that the derivative of accumulation is the instantaneous rate (<strong>d/dx ∫ f(t)dt = f(x)</strong>) and net state evolution is the integral of that vector field. In modern deep learning, Residual Networks (ResNet: <strong>h_(t+1) = h_t + f(h_t, θ_t)</strong>) generalize in the infinite-depth limit (Δt → 0) to continuous-time ordinary differential equations: <strong>dz(t)/dt = f(z(t), t, θ)</strong>. By FTC, the final feature representation is the exact accumulation: <strong>z(T) = z(0) + ∫₀ᵀ f(z(t), t, θ) dt</strong>.
            </>
          )}
        </p>

        {/* 3 Pillars of AI Integration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3">
            <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
              {isTr ? '1. Sürekli Derinlik (Continuous Depth)' : '1. Continuous Depth'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Sabit sayıda ayrık katman yerine zaman boyutu sürekli [0, T] aralığına yayılır; ağ derinliği dinamik çözücü hassasiyetine (RK4 / Dormand-Prince) uyarlanır.'
                : 'Replaces fixed discrete layers with a continuous time interval [0, T]; network depth dynamically adapts to solver precision (RK4 / Dormand-Prince).'}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
              {isTr ? '2. Bitişik Durum (Adjoint Sensitivity)' : '2. Adjoint Sensitivity Method'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? "Geriye yayılım ara katman aktivasyonlarını bellekte tutmak yerine, bitişik durum a(t) = ∂L/∂z(t) dif. denklemini geriye doğru çözerek O(1) sabit bellek karmaşıklığı sağlar."
                : 'Instead of caching all activations, backpropagation solves an adjoint ODE a(t) = ∂L/∂z(t) backwards in time, yielding O(1) constant memory complexity.'}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              {isTr ? '3. Sürekli Akışlar (Continuous Flows)' : '3. Continuous Normalizing Flows'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Değişken değiştirme kuralı ve Jacobi izi formülü (Tr(∂f/∂z)) ile karmaşık üretici olasılık dağılımları diferansiyel akışlarla tam tersinir dönüştürülür.'
                : 'Instantaneous change of variables via Jacobian trace Tr(∂f/∂z) enables reversible density estimation in generative modeling.'}
            </p>
          </div>
        </div>

        {/* Interactive Neural ODE Flow Simulator */}
        <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">
                {isTr
                  ? '⚡ Canlı Nöral ODE Simülatörü: dz/dt = -0.5z + sin(t)'
                  : '⚡ Live Neural ODE Simulator: dz/dt = -0.5z + sin(t)'}
              </h3>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'RK4 sayısal çözücüsü ile FTC sürekli durum birikimini inceleyin.'
                  : 'Explore continuous state accumulation via 4th-order Runge-Kutta integration.'}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-sky-400">
                z(0) = {initialZ.toFixed(2)}
              </span>
              <span className="text-emerald-400">
                z(T) = {simulation.finalZ.toFixed(4)}
              </span>
              <span className="text-amber-400">
                Δz = {simulation.accumulatedFlow.toFixed(4)}
              </span>
            </div>
          </div>

          {/* Interactive controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label htmlFor="node-initial-z" className="block text-slate-400 mb-1">
                {isTr ? `Başlangıç Durumu z(0): ${initialZ.toFixed(2)}` : `Initial State z(0): ${initialZ.toFixed(2)}`}
              </label>
              <input
                id="node-initial-z"
                type="range"
                min="-1.0"
                max="2.0"
                step="0.1"
                value={initialZ}
                onChange={(e) => setInitialZ(parseFloat(e.target.value))}
                className="w-full accent-sky-400"
              />
            </div>

            <div>
              <label htmlFor="node-time-span" className="block text-slate-400 mb-1">
                {isTr ? `Derinlik Süresi T: ${timeT.toFixed(1)} sn` : `Time Span / Depth T: ${timeT.toFixed(1)} s`}
              </label>
              <input
                id="node-time-span"
                type="range"
                min="0.5"
                max="4.0"
                step="0.1"
                value={timeT}
                onChange={(e) => setTimeT(parseFloat(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>

            <div>
              <label htmlFor="node-steps" className="block text-slate-400 mb-1">
                {isTr ? `RK4 Adım Sayısı N: ${stepCount}` : `RK4 Solver Steps N: ${stepCount}`}
              </label>
              <input
                id="node-steps"
                type="range"
                min="10"
                max="60"
                step="5"
                value={stepCount}
                onChange={(e) => setStepCount(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          {/* Trajectory SVG */}
          <div className="bg-slate-950/80 rounded-lg p-2 border border-slate-800">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-auto"
              role="img"
              aria-label={
                isTr
                  ? 'Nöral diferansiyel denklem yörünge grafiği'
                  : 'Neural ODE trajectory state flow graph'
              }
            >
              {/* Grid line at z = 0 */}
              <line
                x1={pad.left}
                y1={toSvgY(0)}
                x2={pad.left + plotW}
                y2={toSvgY(0)}
                stroke="#334155"
                strokeDasharray="3 3"
              />

              {/* Trajectory Path */}
              <path
                d={pathD}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={2.5}
              />

              {/* Data points */}
              {simulation.trajectory.map((p, idx) => (
                <circle
                  key={idx}
                  cx={toSvgX(p.t)}
                  cy={toSvgY(p.z)}
                  r={idx === 0 || idx === simulation.trajectory.length - 1 ? 4.5 : 1.5}
                  fill={idx === 0 ? '#38bdf8' : idx === simulation.trajectory.length - 1 ? '#34d399' : '#94a3b8'}
                />
              ))}

              {/* Axis labels */}
              <text
                x={pad.left + plotW / 2}
                y={svgH - 6}
                fill="#94a3b8"
                fontSize={10}
                textAnchor="middle"
              >
                {isTr ? 'Zaman / Katman Derinliği (t)' : 'Time / Continuous Depth (t)'}
              </text>
              <text
                x={pad.left - 6}
                y={pad.top + 10}
                fill="#94a3b8"
                fontSize={10}
                textAnchor="end"
              >
                z(t)
              </text>
            </svg>
          </div>
        </div>
      </div>
    </article>
  );
}
