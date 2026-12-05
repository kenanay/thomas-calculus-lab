'use client';

import React, { useState } from 'react';
import { simulatePinnEnergyConservation } from '@calculus/math-core';

interface WorkFluidAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function WorkFluidAiBridgeCard({ locale }: WorkFluidAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [stepCount, setStepCount] = useState<number>(24);
  const [springStiffnessK, setSpringStiffnessK] = useState<number>(800); // N/m
  const [initialDisplacementX, setInitialDisplacementX] = useState<number>(0.08); // m

  const simulation = simulatePinnEnergyConservation(stepCount, 4.0);

  // Scaled initial energy for display
  const exactE0 = 0.5 * springStiffnessK * initialDisplacementX * initialDisplacementX;

  // SVG Chart dimensions
  const svgWidth = 600;
  const svgHeight = 220;
  const paddingX = 50;
  const paddingY = 30;

  const maxEnergy = exactE0 * 1.5;
  const minEnergy = 0;

  const mapTimeX = (t: number) =>
    paddingX + (t / 4.0) * (svgWidth - 2 * paddingX);
  const mapEnergyY = (e: number) =>
    svgHeight - paddingY - ((e - minEnergy) / Math.max(0.1, maxEnergy - minEnergy)) * (svgHeight - 2 * paddingY);

  // Build SVG Paths
  const buildPath = (data: readonly number[]) => {
    return data.reduce((acc, val, idx) => {
      const t = simulation.timeSteps[idx] ?? 0;
      // Scale according to active exactE0 vs base 2.56
      const scaledVal = (val / 2.56) * exactE0;
      const px = mapTimeX(t).toFixed(1);
      const py = mapEnergyY(scaledVal).toFixed(1);
      return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
    }, '');
  };

  const truePathD = buildPath(simulation.trueHamiltonianEnergy);
  const pinnPathD = buildPath(simulation.pinnEnergy);
  const unconstrainedPathD = buildPath(simulation.unconstrainedNnEnergy);

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="pinn-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & NÖRAL FİZİK KÖPRÜSÜ'
              : 'AI & NEURAL PHYSICS SIMULATION BRIDGE'}
          </span>
          <h2 id="pinn-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Physics-Informed Neural Networks (PINN) & İş-Enerji Korunumu (Hamiltonian Mechanics)'
              : 'Physics-Informed Neural Networks (PINN) & Work-Energy Conservation'}
          </h2>
        </div>
        <span className="text-xs font-mono text-amber-300 bg-amber-950/80 border border-amber-800 px-2.5 py-1 rounded">
          {isTr ? 'Symplectic PINN & NVIDIA PhysX' : 'Symplectic PINN & NVIDIA PhysX'}
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed mb-6">
        {isTr ? (
          <>
            Klasik derin öğrenme modelleri yay salınımı, sıvı akışı veya robotik hareket simülasyonlarında saf veriyle eğitildiğinde,
            kalkülüsün korunum kanunlarını bilmez. Zaman adımları ilerledikçe yapay enerji birikmesi (patlama) veya yapay sönümlenme
            (energy drift) meydana gelir. <strong>Physics-Informed Neural Networks (PINN)</strong> mimarisi, yapay sinir ağının kayıp
            fonksiyonuna türevsel iş-enerji kuralını {'dW = F · dx'} ve Hamiltonyen mekanik enerji korunumunu
            {' L_physics = || dH/dt ||² = 0'} sert kısıt olarak ekler. Böylece nöral simülatör hiçbir zaman fizik dışı enerji üretmez.
          </>
        ) : (
          <>
            When standard neural networks simulate mechanical vibrations or fluid forces, unconstrained rollouts suffer from severe
            numerical energy drift (spurious explosion or non-physical dissipation). <strong>Physics-Informed Neural Networks (PINN)</strong>
            incorporate the differential work-energy relation {'dW = F · dx'} and Hamiltonian energy preservation
            {' L_physics = || dH/dt ||² = 0'} directly into the loss function, guaranteeing long-term physical realism.
          </>
        )}
      </p>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6 text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Zaman Adımı Çözünürlüğü (N):' : 'Time Step Resolution (N):'}</span>
            <span className="font-mono text-amber-400 font-bold">{stepCount}</span>
          </div>
          <input
            type="range"
            min={12}
            max={40}
            step={2}
            value={stepCount}
            onChange={(e) => setStepCount(Number(e.target.value))}
            aria-label={isTr ? 'Zaman adımı çözünürlüğü' : 'Time step resolution'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Yay Sabiti (k):' : 'Spring Stiffness (k):'}</span>
            <span className="font-mono text-amber-400 font-bold">{springStiffnessK} N/m</span>
          </div>
          <input
            type="range"
            min={400}
            max={1200}
            step={50}
            value={springStiffnessK}
            onChange={(e) => setSpringStiffnessK(Number(e.target.value))}
            aria-label={isTr ? 'Yay sabiti k' : 'Spring stiffness k'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Başlangıç Uzaması (x₀):' : 'Initial Displacement (x₀):'}</span>
            <span className="font-mono text-amber-400 font-bold">{(initialDisplacementX * 100).toFixed(0)} cm</span>
          </div>
          <input
            type="range"
            min={0.04}
            max={0.12}
            step={0.01}
            value={initialDisplacementX}
            onChange={(e) => setInitialDisplacementX(Number(e.target.value))}
            aria-label={isTr ? 'Başlangıç uzaması x0' : 'Initial displacement x0'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Energy Conservation Chart */}
      <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 mb-6 flex flex-col items-center">
        <div className="w-full max-w-[620px] overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'PINN iş ve enerji korunumu karşılaştırma grafiği' : 'PINN work and energy conservation chart'}
          >
            {/* Grid Lines */}
            <line x1={paddingX} y1={mapEnergyY(0)} x2={svgWidth - paddingX} y2={mapEnergyY(0)} stroke="#334155" />
            <line x1={paddingX} y1={paddingY} x2={paddingX} y2={svgHeight - paddingY} stroke="#334155" />

            {/* True Hamiltonian Energy (Flat reference line) */}
            <path d={truePathD} fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="4 2" />

            {/* PINN Energy (Preserved trajectory) */}
            <path d={pinnPathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

            {/* Unconstrained Neural Network (Drifting trajectory) */}
            <path d={unconstrainedPathD} fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="2 2" />

            {/* Axis Labels */}
            <text x={svgWidth - 45} y={mapEnergyY(0) + 16} fill="#94a3b8" fontSize="10" fontFamily="monospace">
              t (s)
            </text>
            <text x={paddingX} y={paddingY - 10} fill="#94a3b8" fontSize="10" fontFamily="monospace">
              E (J)
            </text>

            <text x={paddingX + 10} y={mapEnergyY(exactE0) - 8} fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold">
              E₀ = {exactE0.toFixed(3)} J (Tam Korunum)
            </text>
          </svg>
        </div>

        <div className="w-full max-w-[620px] mt-3 flex flex-wrap justify-between text-[11px] font-mono px-2">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="inline-block w-3 h-1 bg-emerald-500 rounded" />
            <span>{isTr ? 'Fiziksel Referans (H = Sabit)' : 'True Hamiltonian (H = const)'}</span>
          </span>
          <span className="flex items-center gap-1.5 text-sky-400">
            <span className="inline-block w-3 h-1 bg-sky-400 rounded" />
            <span>{isTr ? 'PINN (Fizik Kısıtlı Nöral Ağ)' : 'PINN (Physics-Constrained NN)'}</span>
          </span>
          <span className="flex items-center gap-1.5 text-rose-400">
            <span className="inline-block w-3 h-1 bg-rose-500 rounded" />
            <span>{isTr ? 'Kısıtsız Standart YSA (Sürüklenme)' : 'Vanilla NN (Unphysical Drift)'}</span>
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Toplam Mekanik Enerji (E₀)' : 'Total Mechanical Energy'}</div>
          <div className="font-mono text-base font-bold text-emerald-400">
            {exactE0.toFixed(3)} J
          </div>
          <div className="text-[10px] text-slate-300 font-mono">½ k x₀² = W_total</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'PINN Enerji Sapması' : 'PINN Energy Drift'}</div>
          <div className="font-mono text-base font-bold text-sky-400">
            %{simulation.energyDriftPercentPinn}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">||dH/dt||² → 0</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Kısıtsız YSA Sapması' : 'Vanilla NN Drift'}</div>
          <div className="font-mono text-base font-bold text-rose-400">
            %{simulation.energyDriftPercentUnconstrained}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">{isTr ? 'Fizik dışı enerji artışı' : 'Unphysical gain'}</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Maksimum Geri Çağırıcı Kuvvet' : 'Max Restoring Force'}</div>
          <div className="font-mono text-base font-bold text-amber-400">
            {(springStiffnessK * initialDisplacementX).toFixed(1)} N
          </div>
          <div className="text-[10px] text-slate-300 font-mono">F = k · x₀</div>
        </div>
      </div>
    </section>
  );
}
