'use client';

import React, { useState } from 'react';

interface ByPartsAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function ByPartsAiBridgeCard({ locale }: ByPartsAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [numStepsT, setNumStepsT] = useState<number>(100);
  const [hiddenDimD, setHiddenDimD] = useState<number>(64);

  // Memory calculations:
  // Standard ResNet backprop requires caching all T activation states: T * D * 4 bytes (FP32)
  const standardMemoryBytes = numStepsT * hiddenDimD * 4;
  const standardMemoryKb = standardMemoryBytes / 1024;

  // Neural ODE Adjoint method solves backward ODE in reverse: only current state + adjoint state: 2 * D * 4 bytes
  const adjointMemoryBytes = 2 * hiddenDimD * 4;
  const adjointMemoryKb = adjointMemoryBytes / 1024;

  const memorySavingsRatio = standardMemoryBytes / adjointMemoryBytes;

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="by-parts-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & ADJOINT OPTİMİZASYON KÖPRÜSÜ'
              : 'AI & ADJOINT OPTIMIZATION BRIDGE'}
          </span>
          <h2 id="by-parts-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Neural ODEs ve Kısmi İntegrasyon ile Adjoint Duyarlılık (O(1) Bellek ile Geriye Yayılım)'
              : 'Neural ODEs & Continuous Adjoint Sensitivity via Integration by Parts (O(1) Memory Backpropagation)'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Derin öğrenmede sürekli zamanlı modeller olan Neural ODE’lerde (Chen vd., NeurIPS En İyi Bildiri Ödülü), yüzlerce katmanın aktivasyonlarını bellekte tutmak GPU VRAM patlamasına yol açar. Kalkülüsteki kısmi integrasyon formülü (∫ u dv = uv - ∫ v du), Lagrangian eylem fonksiyoneline uygulandığında türevin yönünü tersine çevirerek diferansiyel operatörün adjoint eşleniğini üretir. Bu sayede model O(T) yerine O(1) sabit bellek ile geriye doğru gradyan akışını çözer.'
              : 'In continuous-depth Neural ODEs (Chen et al., NeurIPS Best Paper), caching intermediate activations across hundreds of layers causes catastrophic GPU VRAM consumption. Applying calculus integration by parts (∫ u dv = uv - ∫ v du) to the Lagrangian functional flips time derivatives onto the adjoint co-state, enabling exact continuous backpropagation with constant O(1) memory footprint.'}
          </p>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Ayrık Katman / Zaman Adımı (T):' : 'Discrete Layers / Time Steps (T):'}
            </span>
            <span className="font-mono text-cyan-300 font-bold text-xs">{numStepsT} {isTr ? 'Adım' : 'Steps'}</span>
          </div>
          <input
            id="by-parts-steps-slider"
            type="range"
            min={10}
            max={500}
            step={10}
            value={numStepsT}
            onChange={(e) => setNumStepsT(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'Zaman adımı sayısı' : 'Number of time steps'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Gizli Durum Boyutu (D):' : 'Hidden State Dimension (D):'}
            </span>
            <span className="font-mono text-amber-300 font-bold text-xs">{hiddenDimD} {isTr ? 'Kanal' : 'Channels'}</span>
          </div>
          <input
            id="by-parts-dim-slider"
            type="range"
            min={32}
            max={256}
            step={32}
            value={hiddenDimD}
            onChange={(e) => setHiddenDimD(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'Gizli durum boyutu' : 'Hidden state dimension'}
            className="w-full accent-amber-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      {/* Memory Comparison Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/40 p-4 rounded-xl border border-rose-900/40">
          <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider block mb-1">
            {isTr ? '1. KLASİK RESNET BELLEĞİ (O(T))' : '1. STANDARD RESNET MEMORY (O(T))'}
          </span>
          <div className="text-xl font-extrabold text-white font-mono mt-1">
            {standardMemoryKb.toFixed(2)} KB
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {isTr ? 'Tüm katman ara aktivasyonları RAM’de saklanır.' : 'Caches all T layer activations in VRAM.'}
          </p>
        </div>

        <div className="bg-slate-800/40 p-4 rounded-xl border border-emerald-900/40">
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr ? '2. ADJOINT NEURAL ODE (O(1))' : '2. ADJOINT NEURAL ODE (O(1))'}
          </span>
          <div className="text-xl font-extrabold text-emerald-300 font-mono mt-1">
            {adjointMemoryKb.toFixed(2)} KB
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {isTr ? 'Kısmi integrasyon sayesinde geriye doğru entegrasyonla sabit kalır.' : 'Constant memory footprint via reverse-time by-parts integration.'}
          </p>
        </div>

        <div className="bg-slate-800/40 p-4 rounded-xl border border-cyan-900/40">
          <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? '3. BELLEK KAZANÇ ORANI' : '3. MEMORY SAVINGS RATIO'}
          </span>
          <div className="text-xl font-extrabold text-cyan-300 font-mono mt-1">
            {memorySavingsRatio.toFixed(1)}x {isTr ? 'Tasarruf' : 'Savings'}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {isTr ? 'Katman sayısı T arttıkça kazanç doğrusal büyür.' : 'Scales linearly as depth T increases.'}
          </p>
        </div>
      </div>

      {/* Mathematical Duality Derivation Box */}
      <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/50 text-xs">
        <h4 className="font-bold text-amber-300 mb-2">
          {isTr ? '📐 Kısmi İntegrasyon ile Adjoint Eşitliğin Türetimi:' : '📐 Mathematical Derivation via Integration by Parts:'}
        </h4>
        <div className="bg-slate-950/80 p-3 rounded font-mono text-[11px] text-slate-200 overflow-x-auto space-y-1 mb-2">
          <p>{"L(z(t₁)) - ∫_{t₀}^{t₁} a(t)ᵀ [dz/dt - f(z, t, θ)] dt"}</p>
          <p className="text-cyan-300">{"= L(z(t₁)) - [a(t)ᵀ z(t)]_{t₀}^{t₁} + ∫_{t₀}^{t₁} [daᵀ/dt z(t) + a(t)ᵀ f(z, t, θ)] dt  (Kısmi İntegrasyon)"}</p>
          <p className="text-emerald-300">{"⇒ da/dt = -a(t)ᵀ [∂f/∂z]  ve  a(t₁) = ∂L/∂z(t₁)  (Pontryagin Minimum İlkesi)"}</p>
        </div>
        <p className="text-slate-300 leading-relaxed">
          {isTr
            ? 'Kısmi integrasyon burada sadece bir hesaplama tekniği değil, dinamik sistemlerde ileri doğru evrilen durum (primal state z(t)) ile geriye doğru gradyan taşıyan eş-durum (adjoint co-state a(t)) arasındaki derin duality simetrisidir.'
            : 'Integration by parts is not merely a calculation technique, but the fundamental functional duality linking forward primal state dynamics z(t) to backward adjoint gradient dynamics a(t).'}
        </p>
      </div>
    </section>
  );
}
