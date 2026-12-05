'use client';

import React, { useState, useMemo } from 'react';
import { simulateKahanSummation } from '@calculus/math-core';

type VectorReductionBridgeCardProps = Readonly<{
  locale: string;
}>;

type PresetScenario = {
  id: string;
  labelTr: string;
  labelEn: string;
  count: number;
};

const PRESETS: readonly PresetScenario[] = [
  {
    id: 'small',
    labelTr: '10.000 Terim (Hafif Kayıp)',
    labelEn: '10,000 Terms (Mild Loss)',
    count: 10000,
  },
  {
    id: 'medium',
    labelTr: '50.000 Terim (Orta Kayıp)',
    labelEn: '50,000 Terms (Moderate Loss)',
    count: 50000,
  },
  {
    id: 'large',
    labelTr: '100.000 Terim (Kritik Doygunluk)',
    labelEn: '100,000 Terms (Critical Saturation)',
    count: 100000,
  },
  {
    id: 'huge',
    labelTr: '250.000 Terim (Ağır Yutulma)',
    labelEn: '250,000 Terms (Severe Swallowing)',
    count: 250000,
  },
];

export function VectorReductionBridgeCard({ locale }: VectorReductionBridgeCardProps) {
  const isTr = locale === 'tr';

  const [activePresetId, setActivePresetId] = useState<string>('large');
  const [termCount, setTermCount] = useState<number>(100000);

  const handleSelectPreset = (p: PresetScenario) => {
    setActivePresetId(p.id);
    setTermCount(p.count);
  };

  const sim = useMemo(() => {
    return simulateKahanSummation(termCount);
  }, [termCount]);

  return (
    <section
      className="ai-bridge-card rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 shadow-xl backdrop-blur-md"
      aria-labelledby="ai-vector-bridge-heading"
    >
      <header className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-sky-400/40 bg-sky-950/60 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-sky-300">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ & DONANIM MİMARİSİ' : 'BRIDGE · AI & HARDWARE ARCHITECTURE'}
          </span>
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
            {isTr ? 'Vektörel Ağaç İndirgemesi (Tree Reduction)' : 'Parallel Tree Reduction'}
          </span>
        </div>

        <h2 id="ai-vector-bridge-heading" className="mt-3 text-xl font-bold text-slate-100">
          {isTr
            ? 'Vektörel Tensör İndirgemesi & Kahan Toplama Algoritması'
            : 'Vectorized Tensor Reduction & Kahan Compensated Summation'}
        </h2>
        <p className="mt-1.5 text-sm text-slate-300">
          {isTr
            ? "PyTorch (`torch.sum`) ve NumPy (`np.sum`) matris toplamlarını CPU/GPU üzerinde sıralı bir for döngüsüyle (O(N)) değil, ikili ağaç (tree reduction) mimarisiyle O(log N) adımda hesaplar. Ancak IEEE 754 32-bit kayan nokta (float32) aritmetiğinde toplama birleşme özelliğine sahip değildir: (a + b) + c ≠ a + (b + c). Milyonlarca küçük gradyan toplanırken toplam büyüdükçe küçük sayılar 'yutulur' (catastrophic cancellation). Kahan Telafi Algoritması, kaybolan düşük basamakları ek bir değişkende saklayarak bu sayısal erimeyi önler."
            : "Modern deep learning libraries (torch.sum, np.sum) perform tensor reductions on GPUs using parallel binary tree reductions in O(log N) rather than serial O(N) loops. Because floating-point addition is non-associative in IEEE 754 float32 ((a + b) + c ≠ a + (b + c)), accumulating millions of tiny loss gradients causes low-order bits to be swallowed. The Kahan Compensated Summation algorithm tracks running truncation errors to preserve full precision."}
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

      {/* Interactive Slider */}
      <div className="mb-6 rounded-xl border border-slate-700/60 bg-slate-800/40 p-4">
        <div className="flex justify-between text-xs font-medium text-slate-300">
          <label htmlFor="ai-vector-count">
            {isTr ? `Toplanan Terim Sayısı (N = ${termCount.toLocaleString('tr-TR')})` : `Accumulated Term Count (N = ${termCount.toLocaleString('en-US')})`}
          </label>
          <span className="font-mono text-sky-400">Sabit Terim a_k = 0.00001</span>
        </div>
        <input
          id="ai-vector-count"
          type="range"
          min={10000}
          max={250000}
          step={5000}
          value={termCount}
          onChange={(e) => {
            setActivePresetId('custom');
            setTermCount(Number(e.target.value));
          }}
          className="mt-2 w-full accent-sky-400"
        />
        <div className="mt-1 flex justify-between text-[11px] text-slate-400">
          <span>10.000 ({isTr ? 'Hafif' : 'Mild'})</span>
          <span>{isTr ? 'Kayan Nokta Doygunluk Ölçeği' : 'Float32 Saturation Scale'}</span>
          <span>250.000 ({isTr ? 'Ağır Yutulma' : 'Severe'})</span>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            {isTr ? 'Analitik Doğru Toplam' : 'Exact Analytical Sum'}
          </span>
          <div className="mt-1 font-mono text-lg font-bold text-emerald-300">
            {sim.trueAnalyticalSum.toFixed(5)}
          </div>
          <span className="text-[10px] text-slate-400">
            N × 0.00001 (Matematiksel)
          </span>
        </div>

        <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            {isTr ? 'Düz Float32 Toplamı' : 'Naive Float32 Sum'}
          </span>
          <div className="mt-1 font-mono text-lg font-bold text-rose-300">
            {sim.naiveFloat32Sum.toFixed(5)}
          </div>
          <span className="text-[10px] text-slate-400">
            {isTr ? 'Standart Toplama (Kayıplı)' : 'Standard Serial Addition'}
          </span>
        </div>

        <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            {isTr ? 'Kahan Telafili Toplam' : 'Kahan Compensated Sum'}
          </span>
          <div className="mt-1 font-mono text-lg font-bold text-sky-300">
            {sim.kahanFloat32Sum.toFixed(5)}
          </div>
          <span className="text-[10px] text-slate-400">
            {isTr ? 'Hata Telafi Değişkeni c ile' : 'With Error Compensation c'}
          </span>
        </div>

        <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            {isTr ? 'Düz Toplama Hatası' : 'Naive Truncation Error'}
          </span>
          <div className="mt-1 font-mono text-lg font-bold text-amber-300">
            {sim.naiveError.toFixed(6)}
          </div>
          <span className="text-[10px] text-slate-400">
            |Naive - Exact|
          </span>
        </div>
      </div>

      {/* Insight Banner */}
      <div className="rounded-xl border border-sky-500/20 bg-sky-950/20 p-4 text-xs text-slate-300">
        <h3 className="font-bold text-sky-300 mb-1">
          {isTr ? '💡 Kalkülüs ve Donanım Bağlantısı' : '💡 Calculus & Hardware Connection'}
        </h3>
        <p>
          {isTr
            ? `Thomas 5.2'deki Sigma cebiri, toplamın sonlu elemanlarının sonsuza açılmasını incelerken bilgisayar mimarisi tam tersi bir kısıtla karşılaşır: Sonsuz basamaklı reel sayılar sonlu 32 bite sıkıştırılır. N = ${termCount.toLocaleString('tr-TR')} adımda düz toplama ${sim.naiveError.toFixed(5)} birim hata yaparken, Kahan algoritması hatayı ${sim.kahanError.toFixed(7)} seviyesine indirir. PyTorch ve TensorFlow çekirdekleri bu sebeple karmaşık loss ve gradyan toplamlarında Kahan veya bfloat16/float32 mixed-precision tree reduction tekniklerini kullanır.`
            : `While Thomas 5.2 explores scaling discrete sums toward infinity, computer architectures face finite bit depth. Summing N = ${termCount.toLocaleString('en-US')} tiny increments produces a naive error of ${sim.naiveError.toFixed(5)}, whereas Kahan reduces error to ${sim.kahanError.toFixed(7)}. Deep learning runtimes employ mixed-precision tree reductions to ensure gradient fidelity.`}
        </p>
      </div>
    </section>
  );
}
