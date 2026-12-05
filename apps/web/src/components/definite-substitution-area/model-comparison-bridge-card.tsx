'use client';

import React, { useState, useMemo } from 'react';
import { simulateModelDistributionComparison } from '@calculus/math-core';

type BridgeProps = Readonly<{
  locale: string;
}>;

export function ModelComparisonBridgeCard({ locale }: BridgeProps) {
  const isTr = locale === 'tr';
  const [meanQ, setMeanQ] = useState<number>(1.2);
  const [sigmaQ, setSigmaQ] = useState<number>(1.0);

  const distResult = useMemo(() => {
    return simulateModelDistributionComparison(0.0, 1.0, meanQ, sigmaQ, 4.0, 80);
  }, [meanQ, sigmaQ]);

  // SVG parameters
  const svgW = 560;
  const svgH = 160;
  const pad = { top: 16, right: 24, bottom: 28, left: 44 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const minX = -4.0;
  const maxX = 4.0 + Math.max(0, meanQ);
  const rangeX = maxX - minX || 1;

  const toSvgX = (x: number) => pad.left + ((x - minX) / rangeX) * plotW;
  const toSvgY = (density: number) => pad.top + plotH - (density / 0.5) * plotH;

  const pPath = distResult.samplesP.reduce((acc, pt, i) => {
    const sx = toSvgX(pt.x).toFixed(1);
    const sy = toSvgY(pt.y).toFixed(1);
    return i === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
  }, '');

  const qPath = distResult.samplesQ.reduce((acc, pt, i) => {
    const sx = toSvgX(pt.x).toFixed(1);
    const sy = toSvgY(pt.y).toFixed(1);
    return i === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
  }, '');

  return (
    <article
      className="bridge-card"
      aria-labelledby="model-bridge-title"
    >
      <div className="bridge-header">
        <span className="bridge-tag">
          {isTr ? 'Yapay Zekâ ve Bilgisayar Bilimleri Köprüsü' : 'AI & Computer Science Bridge'}
        </span>
        <h2 id="model-bridge-title" className="bridge-title">
          {isTr
            ? '🤖 Sürekli Modellerin Karşılaştırılması: GAN, Total Variation ve Wasserstein Mesafesi'
            : '🤖 Comparing Continuous Models: GANs, Total Variation & Wasserstein Distance'}
        </h2>
      </div>

      <div className="bridge-content space-y-4">
        <p className="text-sm text-slate-300 leading-relaxed">
          {isTr ? (
            <>
              Kalkülüste iki eğri arasındaki alan <strong>A = ∫ |f(x) - g(x)| dx</strong> formülasyonu, üretici yapay zekâda (Generative AI, GAN&apos;lar ve difüzyon modelleri) iki sürekli olasılık dağılımının ne kadar ayrıştığını ölçen en temel metriğin omurgasıdır. Gerçek veri dağılımı <strong>p(x)</strong> ile üretici model dağılımı <strong>q(x)</strong> arasındaki <strong>Total Variation (TV) Mesafesi</strong>, iki yoğunluk eğrisi arasındaki geometrik alanın tam yarısıdır: <strong>TV(P, Q) = ½ ∫ |p(x) - q(x)| dx</strong>. Benzer şekilde, optimal taşıma teorisinin kalbi olan <strong>1-Wasserstein (Earth Mover&apos;s) Mesafesi</strong> de kümülatif dağılım fonksiyonları (CDF) arasındaki alanla <strong>W₁(P, Q) = ∫ |F_P(x) - F_Q(x)| dx</strong> birebir örtüşür.
            </>
          ) : (
            <>
              In calculus, the area between two curves <strong>A = ∫ |f(x) - g(x)| dx</strong> forms the exact geometric bedrock of continuous distribution divergence in modern generative AI (GANs, diffusion models). The <strong>Total Variation (TV) Distance</strong> between true data distribution <strong>p(x)</strong> and generator distribution <strong>q(x)</strong> is precisely half the shaded area between their probability density curves: <strong>TV(P, Q) = ½ ∫ |p(x) - q(x)| dx</strong>. Similarly, the <strong>1-Wasserstein (Earth Mover&apos;s) Distance</strong> equals the integrated area between cumulative distribution curves (CDFs): <strong>W₁(P, Q) = ∫ |F_P(x) - F_Q(x)| dx</strong>.
            </>
          )}
        </p>

        {/* 3 Pillars of AI Distribution Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3">
            <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
              {isTr ? '1. Total Variation (TV) Alanı' : '1. Total Variation (TV) Area'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'İki yoğunluk eğrisi arasındaki toplam alanın yarısıdır. Değeri daima [0, 1] aralığındadır (0: tam örtüşme, 1: tamamen ayrık dağılımlar).'
                : 'Exactly half the area between density curves. Bounded in [0, 1] (0: identical, 1: mutually disjoint distributions).'}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
              {isTr ? "2. Wasserstein-1 (Earth Mover's)" : "2. Wasserstein-1 (Earth Mover's)"}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Kümülatif dağılım eğrileri (CDF) arasındaki alandır. Dağılımların destek kümeleri hiç kesişmese bile anlamlı gradyan sağlar.'
                : 'The area between cumulative distribution curves (CDFs). Provides stable, non-vanishing gradients even for disjoint supports.'}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              {isTr ? '3. WGAN ve Karşıt Eğitim' : '3. WGAN & Adversarial Training'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'Ayırt edici (Discriminator/Critic) ağ, iki eğri arasındaki alanı minimize edecek şekilde üreticiyi (Generator) yönlendirir.'
                : 'The critic network guides the generator by finding the optimal witness function that bounds the area discrepancy.'}
            </p>
          </div>
        </div>

        {/* Interactive Continuous Distribution Comparison Simulator */}
        <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">
                {isTr
                  ? '⚡ Canlı Dağılım Ayrışması Simülatörü: p(x) ~ N(0, 1) vs q(x) ~ N(μ, σ²)'
                  : '⚡ Live Distribution Divergence Simulator: p(x) ~ N(0, 1) vs q(x) ~ N(μ, σ²)'}
              </h3>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'Ortalama kayması ve standart sapmayı değiştirerek iki eğri arasındaki alanı ve TV mesafesini canlı izleyin.'
                  : 'Adjust mean shift and standard deviation to monitor the continuous area between curves and TV distance.'}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-sky-400">p(x) [Hedef Veri]</span>
              <span className="text-emerald-400">q(x) [Üretici Model]</span>
            </div>
          </div>

          {/* Interactive controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label htmlFor="model-mean-slider" className="block text-slate-400 mb-1">
                {isTr ? `Üretici Ortalama Kayması (μ_q): ${meanQ.toFixed(2)}` : `Generator Mean Shift (μ_q): ${meanQ.toFixed(2)}`}
              </label>
              <input
                id="model-mean-slider"
                type="range"
                min="0.0"
                max="3.0"
                step="0.1"
                value={meanQ}
                onChange={(e) => setMeanQ(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="model-sigma-slider" className="block text-slate-400 mb-1">
                {isTr ? `Üretici Standart Sapma (σ_q): ${sigmaQ.toFixed(2)}` : `Generator Std Dev (σ_q): ${sigmaQ.toFixed(2)}`}
              </label>
              <input
                id="model-sigma-slider"
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={sigmaQ}
                onChange={(e) => setSigmaQ(parseFloat(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Density Comparison SVG */}
          <div className="bg-slate-950/80 rounded-lg p-2 border border-slate-800">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-auto"
              role="img"
              aria-label={
                isTr
                  ? 'Olasılık yoğunluk fonksiyonları karşılaştırma grafiği'
                  : 'Probability density function comparison graph'
              }
            >
              {/* Baseline axis */}
              <line
                x1={pad.left}
                y1={toSvgY(0)}
                x2={pad.left + plotW}
                y2={toSvgY(0)}
                stroke="#334155"
                strokeWidth={1}
              />

              {/* p(x) curve */}
              <path
                d={pPath}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={2.2}
              />

              {/* q(x) curve */}
              <path
                d={qPath}
                fill="none"
                stroke="#34d399"
                strokeWidth={2.2}
              />
            </svg>
          </div>

          {/* Live Divergence Metric Cards */}
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-lg border border-sky-500/30 bg-sky-950/30 p-2.5">
              <span className="text-[11px] text-slate-400 block">
                {isTr ? 'Total Variation Mesafesi (TV)' : 'Total Variation Distance (TV)'}
              </span>
              <span className="text-base font-bold font-mono text-sky-400">
                {distResult.tvDistance.toFixed(4)}
              </span>
              <span className="text-[10px] text-slate-500 block font-mono">
                {"TV = ½ ∫ |p(x) - q(x)| dx"}
              </span>
            </div>

            <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-2.5">
              <span className="text-[11px] text-slate-400 block">
                {isTr ? "1-Wasserstein (Earth Mover's) W₁" : "1-Wasserstein (Earth Mover's) W₁"}
              </span>
              <span className="text-base font-bold font-mono text-emerald-400">
                {distResult.wasserstein1Distance.toFixed(4)}
              </span>
              <span className="text-[10px] text-slate-500 block font-mono">
                {"W₁ = ∫ |F_P(x) - F_Q(x)| dx"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
