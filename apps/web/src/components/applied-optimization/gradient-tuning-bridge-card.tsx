'use client';

import React, { useState, useMemo } from 'react';
import type { OptimizationModelId } from '@calculus/math-core';
import { simulateGradientDescentOptimization } from '@calculus/math-core';

type GradientTuningBridgeCardProps = Readonly<{
  locale: string;
}>;

type PresetScenario = {
  id: string;
  labelTr: string;
  labelEn: string;
  modelId: OptimizationModelId;
  initialX: number;
  learningRate: number;
  maxSteps: number;
};

const PRESETS: readonly PresetScenario[] = [
  {
    id: 'box-ascent',
    labelTr: 'Kutu Hacim Tırmanışı (Ascent: x₀ = 1.0, α = 0.003)',
    labelEn: 'Box Volume Ascent (x₀ = 1.0, α = 0.003)',
    modelId: 'box-folding',
    initialX: 1.0,
    learningRate: 0.003,
    maxSteps: 15,
  },
  {
    id: 'can-descent',
    labelTr: 'Silindir Maliyet İnişi (Descent: r₀ = 10.0, α = 0.008)',
    labelEn: 'Can Cost Descent (r₀ = 10.0, α = 0.008)',
    modelId: 'cylindrical-can',
    initialX: 10.0,
    learningRate: 0.008,
    maxSteps: 15,
  },
  {
    id: 'river-ascent',
    labelTr: 'Çit Alanı Tırmanışı (Ascent: x₀ = 5.0, α = 0.15)',
    labelEn: 'Fence Area Ascent (x₀ = 5.0, α = 0.15)',
    modelId: 'river-fence',
    initialX: 5.0,
    learningRate: 0.15,
    maxSteps: 15,
  },
  {
    id: 'overshoot-demo',
    labelTr: 'Yüksek Öğrenme Oranı Salınımı (Overshoot: α = 0.012)',
    labelEn: 'High Learning Rate Overshoot (α = 0.012)',
    modelId: 'box-folding',
    initialX: 1.0,
    learningRate: 0.012,
    maxSteps: 15,
  },
];

export function GradientTuningBridgeCard({ locale }: GradientTuningBridgeCardProps) {
  const isTr = locale === 'tr';

  const [activePreset, setActivePreset] = useState<PresetScenario>(PRESETS[0]!);
  const [learningRate, setLearningRate] = useState<number>(activePreset.learningRate);
  const [initialX, setInitialX] = useState<number>(activePreset.initialX);

  const handleSelectPreset = (p: PresetScenario) => {
    setActivePreset(p);
    setLearningRate(p.learningRate);
    setInitialX(p.initialX);
  };

  const simResult = useMemo(() => {
    return simulateGradientDescentOptimization(
      activePreset.modelId,
      initialX,
      learningRate,
      activePreset.maxSteps
    );
  }, [activePreset.modelId, initialX, learningRate, activePreset.maxSteps]);

  const sim = simResult.ok ? simResult.value : null;

  return (
    <section
      className="ai-bridge-card rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 shadow-xl backdrop-blur-md"
      aria-labelledby="ai-opt-bridge-heading"
    >
      <header className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-sky-400/40 bg-sky-950/60 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-sky-300">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ & SAYISAL OPTİMİZASYON' : 'BRIDGE · AI & NUMERICAL OPTIMIZATION'}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              sim?.converged
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
            }`}
          >
            {sim?.converged
              ? isTr ? '✓ Analitik Çözüme Yakınsadı' : '✓ Converged to Analytical Optimum'
              : isTr ? 'İlerliyor / Salınıyor' : 'Progressing / Oscillating'}
          </span>
        </div>

        <h3 id="ai-opt-bridge-heading" className="mt-2 text-xl font-bold text-slate-100">
          {isTr
            ? 'YAPAY ZEKÂ KÖPRÜSÜ: KADAMELİ İNİŞ (GRADIENT DESCENT) VE KISITLI TASARIM'
            : 'AI BRIDGE: PROJECTED GRADIENT DESCENT & CONSTRAINED TUNING'}
        </h3>
        <p className="mt-1 text-xs text-slate-300 leading-relaxed">
          {isTr
            ? "Kalkülüste f'(x) = 0 cebirsel olarak çözülür. Ancak milyarlarca parametreli yapay sinir ağlarında kapalı form denklemleri çözülemez; bunun yerine kademeli gradyan adımları (Gradient Descent: x_{t+1} = x_t ± α f'(x_t)) ve kutu kısıtlarına izdüşüm (Projected GD) kullanılır. Aşağıda analitik optimum ile sayısal gradyan adımlarının yarışını canlı izleyin."
            : "In classical calculus, f'(x) = 0 is solved algebraically. For billion-parameter neural networks, closed forms are intractable; iterative updates (Gradient Descent: x_{t+1} = x_t ± α f'(x_t)) with constraint projection (PGD) are employed. Observe the race between analytical calculus and numerical gradient steps below."}
        </p>
      </header>

      {/* Preset Buttons */}
      <div className="mb-5">
        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
          {isTr ? 'Optimizasyon Senaryoları:' : 'Optimization Scenarios:'}
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const isSelected = p.id === activePreset.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200 shadow-md'
                    : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-600'
                }`}
                onClick={() => handleSelectPreset(p)}
              >
                {isTr ? p.labelTr : p.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Analytical Solution */}
        <div className="rounded-xl border border-slate-700 bg-slate-800/40 p-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              {isTr ? '1. Analitik Kalkülüs Çözümü' : '1. Analytical Calculus Solution'}
            </h4>
            <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 text-[11px] font-bold text-cyan-200">
              {isTr ? 'KESİN KÖK (f\' = 0)' : 'EXACT ROOT (f\' = 0)'}
            </span>
          </div>

          <div className="mt-3 space-y-2 font-mono text-xs">
            <div className="text-slate-400">
              <span>{isTr ? 'Hedef Değişken x*: ' : 'Target Optimal x*: '}</span>
              <span className="text-cyan-300 font-bold">{sim?.optimalX.toFixed(4)}</span>
            </div>
            <div className="text-slate-400">
              <span>{isTr ? 'Optimizasyon Yönü: ' : 'Goal Direction: '}</span>
              <span className="text-slate-200 font-semibold">
                {sim?.goal === 'maximize'
                  ? isTr ? 'Tırmanış / Maksimizasyon (Ascent)' : 'Ascent / Maximization'
                  : isTr ? 'İniş / Minimizasyon (Descent)' : 'Descent / Minimization'}
              </span>
            </div>
            <div className="text-slate-400">
              <span>{isTr ? 'Thomas Formülü: ' : 'Thomas Invariant: '}</span>
              <span className="text-emerald-400">
                {activePreset.modelId === 'box-folding'
                  ? 'x* = L / 6 = 4.0 cm'
                  : activePreset.modelId === 'cylindrical-can'
                    ? 'h* = 2r* (Çap = Yükseklik)'
                    : activePreset.modelId === 'river-fence'
                      ? 'y* = 2x* = 50 m'
                      : 'Snell Yasası: sin(θ₁)/v₁ = sin(θ₂)/v₂'}
              </span>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-slate-300">
            {isTr
              ? "Türev alınır, f'(x) = 0 eşitlenir ve tek adımda global tepe/çukur analitik olarak elde edilir."
              : "By taking the symbolic derivative and setting f'(x) = 0, the exact global optimum is identified in a single step."}
          </p>
        </div>

        {/* Numerical Gradient Descent */}
        <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
              {isTr ? '2. Sayısal Gradyan Adımları (AI / PGD)' : '2. Numerical Gradient Steps (AI / PGD)'}
            </h4>
            <span className="rounded bg-sky-500/30 px-1.5 py-0.5 text-[11px] font-bold text-sky-200">
              {isTr ? 'YİNELEMELİ ADIMLAR' : 'ITERATIVE UPDATES'}
            </span>
          </div>

          <div className="mt-3 space-y-2 font-mono text-xs">
            <div className="text-slate-400">
              <span>{isTr ? 'Başlangıç x₀: ' : 'Initial Guess x₀: '}</span>
              <span className="text-slate-200 font-bold">{sim?.initialX.toFixed(2)}</span>
            </div>
            <div className="text-slate-400">
              <span>{isTr ? 'Öğrenme Oranı (α): ' : 'Learning Rate (α): '}</span>
              <span className="text-sky-300 font-bold">{sim?.learningRate.toFixed(4)}</span>
            </div>
            <div className="text-slate-400">
              <span>{isTr ? 'Son Konum x_N: ' : 'Final Position x_N: '}</span>
              <span className="text-emerald-400 font-bold">
                {sim?.steps[sim.steps.length - 1]?.x.toFixed(4)}
              </span>
            </div>
            <div className="text-slate-400">
              <span>{isTr ? 'Kalan Hata |x_N - x*|: ' : 'Residual Error |x_N - x*|: '}</span>
              <span className={sim && sim.finalError < 0.1 ? 'text-emerald-300' : 'text-amber-300 font-bold'}>
                {sim?.finalError.toFixed(4)}
              </span>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-sky-200/80">
            {isTr
              ? "Her adımda gradyan f'(x) yönünde α çarpanıyla ilerlenir. Öğrenme oranı çok küçükse yavaş yakınsar, çok büyükse tepeyi aşarak salınım yapar."
              : "Updates advance along gradient f'(x) scaled by α. Small learning rates converge slowly; excessive rates overshoot and oscillate."}
          </p>
        </div>
      </div>

      {/* Step Table */}
      {sim && sim.steps.length > 0 && (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left font-mono text-[11px]">
            <thead className="border-b border-slate-700/60 text-slate-400">
              <tr>
                <th className="pb-1.5">{isTr ? 'Adım t' : 'Step t'}</th>
                <th className="pb-1.5">{isTr ? 'Konum x_t' : 'Position x_t'}</th>
                <th className="pb-1.5">{isTr ? 'Değer f(x_t)' : 'Value f(x_t)'}</th>
                <th className="pb-1.5">{isTr ? "Gradyan f'(x_t)" : "Gradient f'(x_t)"}</th>
                <th className="pb-1.5">{isTr ? 'Güncelleme Δx' : 'Update Δx'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {sim.steps.slice(0, 8).map((st) => (
                <tr key={`sim-step-${st.step}`}>
                  <td className="py-1 text-slate-400">t = {st.step}</td>
                  <td className="py-1 text-cyan-300 font-semibold">{st.x.toFixed(4)}</td>
                  <td className="py-1 text-slate-200">{st.fVal.toFixed(2)}</td>
                  <td className="py-1 text-purple-300">{st.gradient.toFixed(4)}</td>
                  <td className="py-1 text-emerald-400">{st.stepUpdate > 0 ? `+${st.stepUpdate.toFixed(4)}` : st.stepUpdate.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Key Takeaway */}
      <footer className="mt-4 rounded-xl border border-sky-400/20 bg-sky-950/30 p-3 text-xs text-sky-100">
        <span className="font-bold text-sky-300">
          {isTr ? '💡 Makine Öğrenimi Bağlantısı: ' : '💡 Machine Learning Insight: '}
        </span>
        {isTr
          ? "Thomas 4.6'daki kutu, silindir veya en kısa yol problemleri, konveks/konkav kısıtlı optimizasyonun en temel halidir. Yapay zekâda milyonlarca parametreli kayıp fonksiyonları optimize edilirken analitik türev kökü yerine bu kademeli yaklaşım (SGD/Adam) kullanılır; fiziksel sınır kısıtları ise Projected Gradient Descent ile sağlanır."
          : "Thomas 4.6 box, cylinder, and least-time models serve as canonical prototypes for constrained optimization. In deep learning, modern optimizers (SGD/Adam) generalize this iterative ascent/descent across millions of parameters, with boundary projections preserving realistic physical weights."}
      </footer>
    </section>
  );
}
