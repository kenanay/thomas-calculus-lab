'use client';

import React, { useState, useMemo } from 'react';
import { simulateAUCMetrics } from '@calculus/math-core';

type AccumulatedMetricsBridgeCardProps = Readonly<{
  locale: string;
}>;

type PresetScenario = {
  id: string;
  labelTr: string;
  labelEn: string;
  numThresholds: number;
};

const PRESETS: readonly PresetScenario[] = [
  {
    id: 'coarse',
    labelTr: 'Kaba Eşik (N = 5 Adım)',
    labelEn: 'Coarse Thresholds (N = 5)',
    numThresholds: 5,
  },
  {
    id: 'standard',
    labelTr: 'Standart ROC Eğrisi (N = 10 Adım)',
    labelEn: 'Standard ROC (N = 10)',
    numThresholds: 10,
  },
  {
    id: 'fine',
    labelTr: 'Yüksek Çözünürlüklü ROC (N = 20 Adım)',
    labelEn: 'High Resolution ROC (N = 20)',
    numThresholds: 20,
  },
];

export function AccumulatedMetricsBridgeCard({ locale }: AccumulatedMetricsBridgeCardProps) {
  const isTr = locale === 'tr';

  const [activePresetId, setActivePresetId] = useState<string>('standard');
  const [numThresholds, setNumThresholds] = useState<number>(10);

  const handleSelectPreset = (p: PresetScenario) => {
    setActivePresetId(p.id);
    setNumThresholds(p.numThresholds);
  };

  const sim = useMemo(() => {
    return simulateAUCMetrics(numThresholds);
  }, [numThresholds]);

  return (
    <section
      className="ai-bridge-card rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 shadow-xl backdrop-blur-md"
      aria-labelledby="ai-auc-bridge-heading"
    >
      <header className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-sky-400/40 bg-sky-950/60 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-sky-300">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ & SAYISAL METRİKLER (AUC-ROC)' : 'BRIDGE · AI & CUMULATIVE METRICS (AUC-ROC)'}
          </span>
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
            {isTr ? 'Yamuk Toplamı (Trapezoidal Sum)' : 'Trapezoidal Quadrature'}
          </span>
        </div>

        <h2 id="ai-auc-bridge-heading" className="mt-3 text-xl font-bold text-slate-100">
          {isTr
            ? 'Eğri Altındaki Alan (AUC): Sınıflandırma Metrikleri ve Kümülatif Toplamlar'
            : 'Area Under the Curve (AUC): Classifier Metrics and Cumulative Sums'}
        </h2>
        <p className="mt-1.5 text-sm text-slate-300">
          {isTr
            ? "Makine öğreniminde ikili sınıflandırıcıların başarısı ROC eğrisinin altındaki alanla (AUC-ROC) ölçülür. Karar eşiği θ değiştirildikçe modelin Yanlış Pozitif Oranı (FPR) ve Doğru Pozitif Oranı (TPR) hesaplanır. Scikit-learn ve PyTorch, bu ayrık noktaların altındaki alanı tam olarak Thomas 5.1'deki Yamuk (Trapezoidal) kuralı ile toplar."
            : "In machine learning, binary classifiers are evaluated by the Area Under the ROC Curve (AUC-ROC). Varying the decision threshold θ generates pairs of False Positive Rates (FPR) and True Positive Rates (TPR). Libraries like scikit-learn and PyTorch integrate this curve using the exact Trapezoidal Riemann summation introduced in Thomas 5.1."}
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
          <label htmlFor="ai-auc-thresholds">
            {isTr ? `Ayrık Eşik Dilim Sayısı (N = ${numThresholds})` : `Discrete Threshold Steps (N = ${numThresholds})`}
          </label>
          <span className="font-mono text-sky-400">ΔFPR ≈ {(1.0 / numThresholds).toFixed(3)}</span>
        </div>
        <input
          id="ai-auc-thresholds"
          type="range"
          min={4}
          max={25}
          step={1}
          value={numThresholds}
          onChange={(e) => {
            setActivePresetId('custom');
            setNumThresholds(Number(e.target.value));
          }}
          className="mt-2 w-full accent-sky-400"
        />
        <div className="mt-1 flex justify-between text-[11px] text-slate-400">
          <span>4 ({isTr ? 'Hızlı / Kaba' : 'Coarse'})</span>
          <span>{isTr ? 'Eşik Değerleri Taraması' : 'Threshold Sweep'}</span>
          <span>25 ({isTr ? 'Hassas' : 'Fine'})</span>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            {isTr ? 'Yamuk Kuralı AUC' : 'Trapezoidal AUC'}
          </span>
          <div className="mt-1 font-mono text-lg font-bold text-sky-300">
            {sim.trapezoidalAUC.toFixed(5)}
          </div>
          <span className="text-[10px] text-slate-400">
            ∑ (TPR_k + TPR_{'{k-1}'})/2 · ΔFPR
          </span>
        </div>

        <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            {isTr ? 'Analitik İdeal AUC' : 'Analytical Ideal AUC'}
          </span>
          <div className="mt-1 font-mono text-lg font-bold text-emerald-300">
            {sim.idealAUC.toFixed(5)}
          </div>
          <span className="text-[10px] text-slate-400">
            ∫₀¹ √x dx = 2/3 ≈ 0.66667
          </span>
        </div>

        <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            {isTr ? 'Ayrıklaştırma Hatası' : 'Discretization Error'}
          </span>
          <div className="mt-1 font-mono text-lg font-bold text-amber-300">
            {sim.difference.toFixed(5)}
          </div>
          <span className="text-[10px] text-slate-400">
            |AUC - Ideal|
          </span>
        </div>

        <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            {isTr ? 'Doğruluk Oranı' : 'Integration Accuracy'}
          </span>
          <div className="mt-1 font-mono text-lg font-bold text-indigo-300">
            {((1 - sim.difference / sim.idealAUC) * 100).toFixed(2)}%
          </div>
          <span className="text-[10px] text-slate-400">
            {isTr ? 'Yakınsama yüzdesi' : 'Convergence fraction'}
          </span>
        </div>
      </div>

      {/* Discrete Threshold Step Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-700/70 bg-slate-950/60">
        <table className="min-w-full text-left text-xs">
          <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-[11px] text-slate-400">
            <tr>
              <th scope="col" className="px-3 py-2">{isTr ? 'Adım (k)' : 'Step (k)'}</th>
              <th scope="col" className="px-3 py-2">{isTr ? 'Eşik θ' : 'Threshold θ'}</th>
              <th scope="col" className="px-3 py-2">{isTr ? 'FPR (x)' : 'FPR (x)'}</th>
              <th scope="col" className="px-3 py-2">{isTr ? 'TPR (y)' : 'TPR (y)'}</th>
              <th scope="col" className="px-3 py-2">{isTr ? 'Yamuk Dilim Alanı' : 'Trapezoid Slice'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
            {sim.points.map((pt) => (
              <tr key={pt.step} className={pt.step % 2 === 0 ? 'bg-slate-900/30' : 'bg-transparent'}>
                <td className="px-3 py-1.5 font-bold text-sky-400">{pt.step}</td>
                <td className="px-3 py-1.5">{pt.threshold.toFixed(2)}</td>
                <td className="px-3 py-1.5">{pt.fpr.toFixed(3)}</td>
                <td className="px-3 py-1.5 text-emerald-300">{pt.tpr.toFixed(4)}</td>
                <td className="px-3 py-1.5 text-amber-300">{pt.sliceArea.toFixed(5)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pedagogical Note */}
      <footer className="mt-4 rounded-lg bg-sky-950/40 p-3 text-xs leading-relaxed text-sky-200/90 border border-sky-800/40">
        <strong>{isTr ? 'Yapay Zekâ ve İstatistiksel Anlamı:' : 'AI & Statistical Insight:'}</strong>{' '}
        {isTr
          ? "AUC-ROC değeri, rastgele seçilen pozitif bir örneğin model tarafından rastgele seçilen negatif bir örnekten daha yüksek olasılık alma ihtimalini (Wilcoxon-Mann-Whitney istatistiği) temsil eder. Scikit-learn'deki roc_auc_score fonksiyonu, tahmin eşiklerini sıralayıp ardışık noktalar arasında Thomas 5.1 Yamuk kuralını (np.trapz) çalıştırır. Ayrık adımların sayısı arttıkça yamuk toplamı eğrinin gerçek integraline yakınsar."
          : "The AUC-ROC metric represents the probability that a classifier will rank a randomly chosen positive instance higher than a randomly chosen negative one (equivalent to the Wilcoxon-Mann-Whitney statistic). In scikit-learn, roc_auc_score sorts model predictions and executes trapezoidal numerical integration (np.trapz) across the threshold sweep. As the number of evaluation points increases, finite trapezoids converge to the true continuous curve integral."}
      </footer>
    </section>
  );
}
