'use client';

import React, { useState, useMemo } from 'react';
import { compareGradientAccumulation } from '@calculus/math-core';

type GradientAccumulationBridgeCardProps = Readonly<{
  locale: string;
}>;

type PresetConfig = {
  id: string;
  labelTr: string;
  labelEn: string;
  totalTime: number;
  numSteps: number;
  initialState: number;
};

const PRESETS: readonly PresetConfig[] = [
  {
    id: 'coarse',
    labelTr: 'Kaba Adım (N = 5, Δt = 0.40)',
    labelEn: 'Coarse Steps (N = 5, Δt = 0.40)',
    totalTime: 2.0,
    numSteps: 5,
    initialState: 3.0,
  },
  {
    id: 'standard',
    labelTr: 'Standart Birikim (N = 10, Δt = 0.20)',
    labelEn: 'Standard Accumulation (N = 10, Δt = 0.20)',
    totalTime: 2.0,
    numSteps: 10,
    initialState: 3.0,
  },
  {
    id: 'fine',
    labelTr: 'Hassas Adım (N = 20, Δt = 0.10)',
    labelEn: 'Fine Resolution (N = 20, Δt = 0.10)',
    totalTime: 2.0,
    numSteps: 20,
    initialState: 3.0,
  },
];

export function GradientAccumulationBridgeCard({ locale }: GradientAccumulationBridgeCardProps) {
  const isTr = locale === 'tr';

  const [activePresetId, setActivePresetId] = useState<string>('standard');
  const [numSteps, setNumSteps] = useState<number>(10);
  const [totalTime, setTotalTime] = useState<number>(2.0);
  const [initialState, setInitialState] = useState<number>(3.0);

  const handleSelectPreset = (p: PresetConfig) => {
    setActivePresetId(p.id);
    setNumSteps(p.numSteps);
    setTotalTime(p.totalTime);
    setInitialState(p.initialState);
  };

  const simResult = useMemo(() => {
    return compareGradientAccumulation(totalTime, numSteps, initialState);
  }, [totalTime, numSteps, initialState]);

  const sim = simResult.ok ? simResult.value : null;
  const dt = totalTime / numSteps;

  return (
    <section
      className="ai-bridge-card rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 shadow-xl backdrop-blur-md"
      aria-labelledby="ai-antideriv-bridge-heading"
    >
      <header className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-sky-400/40 bg-sky-950/60 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-sky-300">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ & SÜREKLİ DERİNLİK (NEURAL ODE)' : 'BRIDGE · AI & CONTINUOUS-DEPTH (NEURAL ODE)'}
          </span>
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
            {isTr ? 'Doğrulanmış Euler / Analitik İkiz' : 'Verified Euler / Analytical Twin'}
          </span>
        </div>

        <h2 id="ai-antideriv-bridge-heading" className="mt-3 text-xl font-bold text-slate-100">
          {isTr
            ? 'Gradyanlardan Durum Kurtarma: Neural ODE ve Sürekli Derinlik'
            : 'State Recovery from Gradients: Neural ODEs and Continuous Depth'}
        </h2>
        <p className="mt-1.5 text-sm text-slate-300">
          {isTr
            ? 'Klasik derin ağlarda artık katmanlar (ResNet) ayrık adımlarla h_{t+1} = h_t + f(h_t, θ_t) durumunu günceller. Neural ODE mimarilerinde katman adımı sonsuz küçülerek türeve dönüşür: dh(t)/dt = f(h(t), t, θ). Nihai gizli durum h(T), başlangıç koşulu h(0) ile gradyanların ters türevinin (integralinin) toplamıdır.'
            : 'In standard deep networks (ResNet), hidden states update discretely: h_{t+1} = h_t + f(h_t, θ_t). In Neural ODEs, layer depth becomes continuous: dh(t)/dt = f(h(t), t, θ). The final representation h(T) is recovered by accumulating continuous vector-field increments through antiderivatives: h(T) = h(0) + ∫₀ᵀ f(h(t), t, θ) dt.'}
        </p>
      </header>

      {/* Preset Buttons */}
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label={isTr ? 'Hazır Senaryolar' : 'Preset Scenarios'}>
        {PRESETS.map((p) => {
          const isSelected = activePresetId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                isSelected
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30 ring-2 ring-sky-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
              onClick={() => handleSelectPreset(p)}
            >
              {isTr ? p.labelTr : p.labelEn}
            </button>
          );
        })}
      </div>

      {/* Interactive Sliders */}
      <div className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-slate-700/60 bg-slate-800/40 p-4 sm:grid-cols-3">
        <div>
          <label htmlFor="ai-bridge-steps" className="block text-xs font-medium text-slate-300">
            {isTr ? `Ayrık Adım Sayısı (N = ${numSteps})` : `Discrete Step Count (N = ${numSteps})`}
          </label>
          <input
            id="ai-bridge-steps"
            type="range"
            min={3}
            max={30}
            step={1}
            value={numSteps}
            onChange={(e) => {
              setActivePresetId('custom');
              setNumSteps(Number(e.target.value));
            }}
            className="mt-2 w-full accent-sky-400"
          />
          <span className="text-[11px] text-slate-400">
            Δt = {dt.toFixed(3)} s
          </span>
        </div>

        <div>
          <label htmlFor="ai-bridge-init" className="block text-xs font-medium text-slate-300">
            {isTr ? `Başlangıç Durumu w(0) = ${initialState.toFixed(1)}` : `Initial State w(0) = ${initialState.toFixed(1)}`}
          </label>
          <input
            id="ai-bridge-init"
            type="range"
            min={0}
            max={6}
            step={0.5}
            value={initialState}
            onChange={(e) => {
              setActivePresetId('custom');
              setInitialState(Number(e.target.value));
            }}
            className="mt-2 w-full accent-sky-400"
          />
          <span className="text-[11px] text-slate-400">
            {isTr ? 'IVP başlangıç değeri' : 'IVP anchor constant'}
          </span>
        </div>

        <div>
          <label htmlFor="ai-bridge-time" className="block text-xs font-medium text-slate-300">
            {isTr ? `Toplam Süre T = ${totalTime.toFixed(1)} s` : `Total Time T = ${totalTime.toFixed(1)} s`}
          </label>
          <input
            id="ai-bridge-time"
            type="range"
            min={1.0}
            max={3.0}
            step={0.2}
            value={totalTime}
            onChange={(e) => {
              setActivePresetId('custom');
              setTotalTime(Number(e.target.value));
            }}
            className="mt-2 w-full accent-sky-400"
          />
          <span className="text-[11px] text-slate-400">
            {isTr ? 'Entegrasyon ufku' : 'Integration horizon'}
          </span>
        </div>
      </div>

      {/* Metrics Cards */}
      {sim && (
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
            <span className="text-[11px] uppercase tracking-wide text-slate-400">
              {isTr ? 'Euler Nihai Durum' : 'Euler Final State'}
            </span>
            <div className="mt-1 font-mono text-lg font-bold text-sky-300">
              {sim.finalAccumulatedState.toFixed(4)}
            </div>
            <span className="text-[10px] text-slate-400">
              w(0) + ∑ g(t) Δt
            </span>
          </div>

          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
            <span className="text-[11px] uppercase tracking-wide text-slate-400">
              {isTr ? 'Analitik Doğru (Ters Türev)' : 'Analytical Truth'}
            </span>
            <div className="mt-1 font-mono text-lg font-bold text-emerald-300">
              {sim.finalTrueState.toFixed(4)}
            </div>
            <span className="text-[10px] text-slate-400">
              W(T) = T³ - 2T² + T + C
            </span>
          </div>

          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
            <span className="text-[11px] uppercase tracking-wide text-slate-400">
              {isTr ? 'Maksimum Ayrıklaştırma Hatası' : 'Max Discretization Error'}
            </span>
            <div className="mt-1 font-mono text-lg font-bold text-amber-300">
              {sim.maxError.toFixed(4)}
            </div>
            <span className="text-[10px] text-slate-400">
              O(Δt) birinci mertebe
            </span>
          </div>

          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
            <span className="text-[11px] uppercase tracking-wide text-slate-400">
              {isTr ? 'Hata Azaltma Oranı' : 'Error Convergence'}
            </span>
            <div className="mt-1 font-mono text-lg font-bold text-indigo-300">
              {(1.0 / dt).toFixed(1)}x
            </div>
            <span className="text-[10px] text-slate-400">
              {isTr ? 'Örnekleme sıklığı' : 'Sampling frequency'}
            </span>
          </div>
        </div>
      )}

      {/* Step by Step Accumulation Table */}
      {sim && (
        <div className="overflow-x-auto rounded-xl border border-slate-700/70 bg-slate-950/60">
          <table className="min-w-full text-left text-xs">
            <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-[11px] text-slate-400">
              <tr>
                <th scope="col" className="px-3 py-2">{isTr ? 'Adım (k)' : 'Step (k)'}</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Zaman t (s)' : 'Time t (s)'}</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Anlık Gradyan g(t)' : 'Instant Gradient g(t)'}</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Euler Birikimi w_k' : 'Euler Accumulation w_k'}</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Analitik Ters Türev W(t)' : 'Analytical Truth W(t)'}</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Mutlak Hata' : 'Absolute Error'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
              {sim.steps.map((st) => (
                <tr key={st.step} className={st.step % 2 === 0 ? 'bg-slate-900/30' : 'bg-transparent'}>
                  <td className="px-3 py-1.5 font-bold text-sky-400">{st.step}</td>
                  <td className="px-3 py-1.5">{st.time.toFixed(2)}</td>
                  <td className="px-3 py-1.5">{st.instantaneousGradient.toFixed(3)}</td>
                  <td className="px-3 py-1.5 font-semibold text-sky-200">{st.accumulatedState.toFixed(4)}</td>
                  <td className="px-3 py-1.5 text-emerald-300">{st.analyticalTrueState.toFixed(4)}</td>
                  <td className="px-3 py-1.5 text-amber-300">{st.error.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pedagogical Note */}
      <footer className="mt-4 rounded-lg bg-sky-950/40 p-3 text-xs leading-relaxed text-sky-200/90 border border-sky-800/40">
        <strong>{isTr ? 'Matematiksel ve Yapay Zekâ Özeti:' : 'Mathematical and AI Insight:'}</strong>{' '}
        {isTr
          ? 'Euler toplamı, Δt → 0 limitinde kesin ters türev fonksiyonu W(t) = t³ - 2t² + t + C ile özdeşleşir. Yapay zekâda Neural ODE modelleri (Chen vd., 2018), sabit katman ağırlıkları yerine türev alanını f(h, t, θ) parametreleştirir. Geriye yayılım (backpropagation) için hafızada tüm ara durumları tutmak yerine, Pontryagin adjoint duyarlılık yöntemiyle ters yönde diferansiyel denklem çözülerek hafıza karmaşıklığı O(1) seviyesine indirilir.'
          : 'As step size Δt → 0, the discrete Euler sum converges exactly to the analytical antiderivative W(t) = t³ - 2t² + t + C. Neural Ordinary Differential Equations (Chen et al., 2018) replace discrete layer stacks with continuous dynamics. By computing the reverse-time adjoint state trajectory, gradients can be obtained with O(1) memory footprint rather than caching activations for every depth step.'}
      </footer>
    </section>
  );
}
