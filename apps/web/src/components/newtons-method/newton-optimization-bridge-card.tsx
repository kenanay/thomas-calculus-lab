'use client';

import React, { useMemo, useState } from 'react';
import { compareGdVsNewtonOptimization } from '@calculus/math-core';

type NewtonOptimizationBridgeCardProps = Readonly<{
  locale: string;
}>;

interface OptimizationPreset {
  readonly id: string;
  readonly labelTr: string;
  readonly labelEn: string;
  readonly initialX: number;
  readonly targetX: number;
  readonly stiffnessK: number;
  readonly learningRate: number;
  readonly maxSteps: number;
}

const PRESETS: readonly OptimizationPreset[] = [
  {
    id: 'standard-bowl',
    labelTr: 'Standart Çanak (k = 2.0, α = 0.20)',
    labelEn: 'Standard Bowl (k = 2.0, α = 0.20)',
    initialX: 4.0,
    targetX: 1.0,
    stiffnessK: 2.0,
    learningRate: 0.2,
    maxSteps: 6,
  },
  {
    id: 'steep-valley',
    labelTr: 'Dik Kuadratik Vadi (k = 8.0, α = 0.08)',
    labelEn: 'Steep Quadratic Valley (k = 8.0, α = 0.08)',
    initialX: 5.0,
    targetX: 1.0,
    stiffnessK: 8.0,
    learningRate: 0.08,
    maxSteps: 6,
  },
  {
    id: 'gd-oscillating',
    labelTr: 'GD Aşım ve Salınımı (k = 5.0, α = 0.36)',
    labelEn: 'GD Overshoot & Oscillation (k = 5.0, α = 0.36)',
    initialX: 3.5,
    targetX: 1.0,
    stiffnessK: 5.0,
    learningRate: 0.36,
    maxSteps: 6,
  },
];

export function NewtonOptimizationBridgeCard({ locale }: NewtonOptimizationBridgeCardProps) {
  const isTr = locale === 'tr';
  const [selectedPreset, setSelectedPreset] = useState<OptimizationPreset>(PRESETS[0]!);

  const compResult = useMemo(() => {
    return compareGdVsNewtonOptimization(
      selectedPreset.initialX,
      selectedPreset.targetX,
      selectedPreset.stiffnessK,
      selectedPreset.learningRate,
      selectedPreset.maxSteps
    );
  }, [
    selectedPreset.initialX,
    selectedPreset.targetX,
    selectedPreset.stiffnessK,
    selectedPreset.learningRate,
    selectedPreset.maxSteps,
  ]);

  const comp = compResult.ok ? compResult.value : null;

  return (
    <section
      className="ai-bridge-card rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 shadow-xl backdrop-blur-md"
      aria-labelledby="ai-newton-bridge-heading"
    >
      <header className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-sky-400/40 bg-sky-950/60 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-sky-300">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ & 2. MERTEBE OPTİMİZASYON' : 'BRIDGE · AI & 2ND-ORDER OPTIMIZATION'}
          </span>
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
            {isTr ? 'Newton: 1 Adımda Global Minimum' : 'Newton: 1 Step to Global Minimum'}
          </span>
        </div>

        <h3 id="ai-newton-bridge-heading" className="mt-2 text-xl font-bold text-slate-100">
          {isTr
            ? 'YAPAY ZEKÂ KÖPRÜSÜ: 1. MERTEBE GRADYAN İNİŞİ VS 2. MERTEBE NEWTON-RAPHSON'
            : 'AI BRIDGE: 1ST-ORDER GRADIENT DESCENT VS 2ND-ORDER NEWTON-RAPHSON'}
        </h3>
        <p className="mt-1 text-xs text-slate-300 leading-relaxed">
          {isTr
            ? "Bir kayıp fonksiyonunu minimize etmek, türevin sıfır olduğu tepe/çukur noktasını (f'(x) = 0) bulmaktır. 1. Mertebe Gradyan İnişi (SGD) yalnızca yerel eğim yönünde küçük adımlar (α) atar ve dar vadilerde yavaşlar. 2. Mertebe Newton Yöntemi ise eğriliği (Hessian f''(x)) hesaba katarak kuadratik bir çanağın en dip noktasına doğrudan TEK ADIMDA zıplar: x_{t+1} = x_t - f'(x_t) / f''(x_t)."
            : "Minimizing an AI loss function is equivalent to solving for roots of its gradient: f'(x) = 0. 1st-order Gradient Descent takes small steps proportional to learning rate α and struggles in anisotropic valleys. 2nd-order Newton-Raphson divides by curvature (the Hessian f''(x)), reaching the quadratic basin minimum in exactly ONE STEP."}
        </p>
      </header>

      {/* Preset Selection Buttons */}
      <div className="mb-5">
        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
          {isTr ? 'Eğrilik & Öğrenme Oranı Senaryoları:' : 'Curvature & Learning Rate Scenarios:'}
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const isSelected = p.id === selectedPreset.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200 shadow-md'
                    : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-600'
                }`}
                onClick={() => setSelectedPreset(p)}
              >
                {isTr ? p.labelTr : p.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Side-by-Side Comparison Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        {/* Method 1: 1st Order Gradient Descent */}
        <div className="rounded-xl border border-slate-700 bg-slate-950/60 p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="font-bold text-xs uppercase text-amber-400">
              {isTr ? '1. Mertebe: Gradyan İnişi (GD)' : '1st Order: Gradient Descent (GD)'}
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              x_{'{t+1}'} = x_t - α ∇L
            </span>
          </div>
          <div className="space-y-1 text-xs text-slate-300">
            <p><strong>{isTr ? 'Öğrenme Oranı (α):' : 'Learning Rate (α):'}</strong> {selectedPreset.learningRate}</p>
            <p><strong>{isTr ? 'Başlangıç x₀:' : 'Initial x₀:'}</strong> {selectedPreset.initialX.toFixed(2)}</p>
            <p className="text-slate-400 text-[11px]">
              {isTr
                ? 'Eğrilikten habersizdir; adımlar α çarpanına bağımlıdır. Dar vadilerde ya aşırı yavaş ilerler ya da salınım yapar.'
                : 'Blind to second derivative curvature; requires manual tuning of α to avoid stagnation or overshoot.'}
            </p>
          </div>
        </div>

        {/* Method 2: 2nd Order Newton-Raphson */}
        <div className="rounded-xl border border-slate-700 bg-slate-950/60 p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="font-bold text-xs uppercase text-emerald-400">
              {isTr ? '2. Mertebe: Newton-Raphson' : '2nd Order: Newton-Raphson'}
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              x_{'{t+1}'} = x_t - H⁻¹ ∇L
            </span>
          </div>
          <div className="space-y-1 text-xs text-slate-300">
            <p><strong>{isTr ? 'Eğrilik (Hessian L\'\'):' : 'Curvature (Hessian L\'\'):'}</strong> {selectedPreset.stiffnessK.toFixed(1)}</p>
            <p><strong>{isTr ? 'Yakınsama Süresi:' : 'Convergence Speed:'}</strong> {isTr ? 'Tam 1 Adım!' : 'Exactly 1 Step!'}</p>
            <p className="text-slate-400 text-[11px]">
              {isTr
                ? "Türevi eğriliğe bölerek vadi derinliğini anında dengeler; hiperparametre aramaya gerek bırakmaz."
                : 'Normalizes gradient by curvature, reaching the exact quadratic minimum without hyperparameter tuning.'}
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      {comp && (
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/40">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/80 text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-3 py-2">Adım t</th>
                <th className="px-3 py-2 text-amber-300">GD Konum x_t</th>
                <th className="px-3 py-2 text-amber-300">GD Kayıp L</th>
                <th className="px-3 py-2 text-emerald-300">Newton Konum x_t</th>
                <th className="px-3 py-2 text-emerald-300">Newton Kayıp L</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {comp.steps.map((st) => (
                <tr key={st.step} className="hover:bg-slate-800/30">
                  <td className="px-3 py-2 text-slate-400">t = {st.step}</td>
                  <td className="px-3 py-2 text-amber-200">{st.gdX.toFixed(4)}</td>
                  <td className="px-3 py-2 text-slate-300">{st.gdLoss.toFixed(4)}</td>
                  <td className="px-3 py-2 text-emerald-200 font-bold">{st.newtonX.toFixed(4)}</td>
                  <td className="px-3 py-2 text-emerald-400">{st.newtonLoss.toFixed(6)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Deep Learning Insight Box */}
      <div className="mt-4 rounded-xl border border-sky-500/20 bg-sky-950/20 p-4 text-xs text-slate-300 leading-relaxed">
        <strong className="text-sky-300 block mb-1">
          {isTr ? '💡 Derin Öğrenmede Neden Saf Newton Kullanılmaz?' : '💡 Why Pure Newton is Rare in Deep Learning:'}
        </strong>
        <p>
          {isTr
            ? "Milyarlarca ağırlığa sahip bir Büyük Dil Modeli'nde (LLM) Hessian matrisi d×d boyutundadır (örneğin 100 milyar parametre için 10²² eleman). Bu matrisin tersini almak (H⁻¹) O(d³) işlem ve trilyonlarca gigabayt RAM gerektirir. Bu sebeple derin öğrenmede Newton'un yerini Hessian'ın sadece köşegenini (diagonal) kestiren Adam / RMSProp gibi uyarlamalı algoritmalar veya quasi-Newton (L-BFGS) yöntemleri alır."
            : "In large neural networks with billions of weights, computing and inverting the dxd Hessian matrix requires O(d³) compute and impossible memory. Consequently, machine learning employs quasi-Newton algorithms (L-BFGS) or diagonal Hessian approximations such as Adam and RMSProp."}
        </p>
      </div>
    </section>
  );
}
