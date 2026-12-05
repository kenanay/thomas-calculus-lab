'use client';

import React, { useState } from 'react';
import { simulateLogSumExpStability } from '@calculus/math-core';

type BridgeCardProps = Readonly<{
  locale: string;
}>;

const PRESETS = [
  {
    nameTr: 'Normal Logitler [2.0, 1.0, 0.1]',
    nameEn: 'Normal Logits [2.0, 1.0, 0.1]',
    logits: [2.0, 1.0, 0.1],
  },
  {
    nameTr: 'Aşırı Taşma (Overflow) [1000, 1001, 1002]',
    nameEn: 'Extreme Overflow [1000, 1001, 1002]',
    logits: [1000, 1001, 1002],
  },
  {
    nameTr: 'Aşırı Sönme (Underflow) [-1000, -1001, -1002]',
    nameEn: 'Extreme Underflow [-1000, -1001, -1002]',
    logits: [-1000, -1001, -1002],
  },
];

export function SoftmaxLseBridgeCard({ locale }: BridgeCardProps) {
  const isTr = locale === 'tr';

  const [activeLogits, setActiveLogits] = useState<readonly number[]>([1000, 1001, 1002]);

  const res = simulateLogSumExpStability(activeLogits);
  const sim = res.ok
    ? res.value
    : {
        rawLogits: activeLogits,
        maxLogit: 0,
        naiveExps: [],
        naiveSum: 0,
        naiveProbs: [],
        naiveHasNaNOrInf: true,
        shiftedLogits: [],
        stableExps: [],
        stableSum: 0,
        stableProbs: [],
        explanationTr: '',
        explanationEn: '',
      };

  return (
    <section
      className="ai-bridge-card rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 shadow-xl backdrop-blur-md"
      aria-labelledby="ai-lhopital-bridge-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
        <div>
          <span className="inline-block rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold tracking-wider text-sky-300">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ & SAYISAL KARARLILIK' : 'BRIDGE · AI & NUMERICAL STABILITY'}
          </span>
          <h3 id="ai-lhopital-bridge-heading" className="mt-1 text-lg font-bold text-white">
            {isTr
              ? 'SOFTMAX, LOG-SUM-EXP VE 0/0 / ∞/∞ BELİRSİZLİK ÖNLEME'
              : 'SOFTMAX, LOG-SUM-EXP & ELIMINATING 0/0 / ∞/∞ INDETERMINACIES'}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              sim.naiveHasNaNOrInf
                ? 'border border-amber-500/40 bg-amber-500/20 text-amber-200'
                : 'border border-emerald-500/40 bg-emerald-500/20 text-emerald-200'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                sim.naiveHasNaNOrInf ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'
              }`}
            />
            {sim.naiveHasNaNOrInf
              ? isTr
                ? 'Standart Softmax NaN / Taşma Verdi'
                : 'Naive Softmax Yielded NaN / Overflow'
              : isTr
                ? 'Normal Sayısal Aralık'
                : 'Normal Numerical Range'}
          </span>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-300">
        {isTr
          ? 'Derin öğrenmede sınıflandırma modelleri (LLM\'ler, görüntü sınıflandırıcılar) çıktı logitlerini Softmax ile olasılığa dönüştürür: P(i) = eᶻⁱ / ∑ eᶻʲ. Ancak logitler büyüdüğünde e¹⁰⁰⁰ gibi sayılar kayan nokta sınırını aşar (∞/∞ belirsizliği ve NaN kaybı); aşırı negatif olduğunda ise pay ve payda sıfıra düşer (0/0 belirsizliği). L\'Hôpital analizi ve Log-Sum-Exp tekniği (M = max z_j kaydırması), bu belirsizlikleri teorik olarak sıfırlayarak model eğitiminin çökmesini engeller.'
          : 'In deep learning classification (LLMs, vision models), raw logits are converted to probabilities via Softmax: P(i) = e^{z_i} / sum e^{z_j}. When logits grow large, e^{1000} overflows float64 to infinity (an inf/inf indeterminate form causing NaN loss collapse); when extremely negative, all terms vanish to 0 (a 0/0 indeterminate form). L\'Hôpital asymptotic analysis and the Log-Sum-Exp trick (shifting by M = max z_j) mathematically extinguish these risks, guaranteeing stable training.'}
      </p>

      {/* Preset Buttons */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-400">
          {isTr ? 'Logit Senaryoları:' : 'Logit Presets:'}
        </span>
        {PRESETS.map((preset, idx) => (
          <button
            key={`preset-${idx}`}
            type="button"
            onClick={() => setActiveLogits(preset.logits)}
            className={`rounded-lg border px-2.5 py-1 text-xs transition ${
              activeLogits === preset.logits
                ? 'border-sky-400 bg-sky-950/80 text-white font-semibold'
                : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:border-sky-400 hover:text-white'
            }`}
          >
            {isTr ? preset.nameTr : preset.nameEn}
          </button>
        ))}
      </div>

      {/* Comparison Grid */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Naive Softmax */}
        <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-300">
              {isTr ? '1. Standart (Dönüşümsüz) Softmax' : '1. Naive (Unshifted) Softmax'}
            </h4>
            <span
              className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${
                sim.naiveHasNaNOrInf ? 'bg-rose-500/30 text-rose-300' : 'bg-slate-700 text-slate-200'
              }`}
            >
              {sim.naiveHasNaNOrInf
                ? isTr
                  ? 'KAYIP ÇÖKMESİ (NaN)'
                  : 'LOSS COLLAPSE (NaN)'
                : isTr
                  ? 'Çalışıyor'
                  : 'Running'}
            </span>
          </div>

          <div className="mt-3 space-y-2 font-mono text-xs">
            <div className="text-slate-400">
              <span>{isTr ? 'Girdi Logitleri z: ' : 'Input Logits z: '}</span>
              <span className="text-slate-200">[{activeLogits.join(', ')}]</span>
            </div>
            <div className="text-slate-400">
              <span>∑ eᶻʲ: </span>
              <span className={sim.naiveHasNaNOrInf ? 'text-rose-400 font-bold' : 'text-slate-200'}>
                {Number.isFinite(sim.naiveSum) ? sim.naiveSum.toFixed(3) : 'Infinity (Taşma!)'}
              </span>
            </div>
            <div className="text-slate-400">
              <span>{isTr ? 'Olasılıklar P: ' : 'Probabilities P: '}</span>
              <span className={sim.naiveHasNaNOrInf ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                [{sim.naiveProbs.map((p: number) => (Number.isFinite(p) ? p.toFixed(3) : 'NaN')).join(', ')}]
              </span>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-rose-200/80">
            {sim.naiveHasNaNOrInf
              ? isTr
                ? 'e¹⁰⁰² = ∞ payı ve ∑ = ∞ paydası ∞/∞ oluşturarak NaN üretir. Model parametreleri sıfırlanır.'
                : 'e^1002 = inf in numerator and sum = inf in denominator yields inf/inf -> NaN.'
              : isTr
                ? 'Küçük logitlerde taşma yok; ancak büyük modellerde güvencesizdir.'
                : 'No overflow for modest logits; but unsafe for large neural networks.'}
          </p>
        </div>

        {/* Stable Log-Sum-Exp */}
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              {isTr ? '2. Kararlı Log-Sum-Exp Softmax' : '2. Numerically Stable Softmax (LSE)'}
            </h4>
            <span className="rounded bg-emerald-500/30 px-1.5 py-0.5 text-[11px] font-bold text-emerald-200">
              {isTr ? 'TAM SAYISAL KARARLILIK' : 'NUMERICALLY STABLE'}
            </span>
          </div>

          <div className="mt-3 space-y-2 font-mono text-xs">
            <div className="text-slate-400">
              <span>M = max(z): </span>
              <span className="text-sky-300 font-bold">{sim.maxLogit}</span>
            </div>
            <div className="text-slate-400">
              <span>{isTr ? 'Kaydırılmış z - M: ' : 'Shifted z - M: '}</span>
              <span className="text-slate-200">[{sim.shiftedLogits.join(', ')}]</span>
            </div>
            <div className="text-slate-400">
              <span>∑ e^(z - M): </span>
              <span className="text-slate-200 font-semibold">{sim.stableSum.toFixed(4)}</span>
            </div>
            <div className="text-slate-400">
              <span>{isTr ? 'Olasılıklar P: ' : 'Probabilities P: '}</span>
              <span className="text-emerald-400 font-bold">
                [{sim.stableProbs.map((p: number) => p.toFixed(4)).join(', ')}]
              </span>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-emerald-200/80">
            {isTr
              ? `En büyük logit M çıkartılarak en yüksek üs 0 yapılır (e⁰ = 1.0). Taşma imkansız hale gelir; olasılıklar toplamı kusursuzca 1.0'dır.`
              : 'By subtracting M, the largest exponent is clamped to 0 (e^0 = 1.0). Overflow is impossible and probabilities sum exactly to 1.0.'}
          </p>
        </div>
      </div>

      <footer className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs leading-relaxed text-slate-300">
        <strong className="text-sky-300">
          {isTr ? 'Matematiksel Çıkarım: ' : 'Mathematical Takeaway: '}
        </strong>
        {isTr ? sim.explanationTr : sim.explanationEn}
      </footer>
    </section>
  );
}
