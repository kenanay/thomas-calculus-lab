'use client';

import React, { useState, useMemo } from 'react';
import { simulateNormalizingFlow1D } from '@calculus/math-core';

type BridgeProps = Readonly<{
  locale: string;
}>;

export function NormalizingFlowBridgeCard({ locale }: BridgeProps) {
  const isTr = locale === 'tr';
  const [sampleSpan, setSampleSpan] = useState<number>(2.5);

  const pointsCount = 11;
  const zPoints = useMemo(() => {
    const pts: number[] = [];
    const step = (2 * sampleSpan) / (pointsCount - 1);
    for (let i = 0; i < pointsCount; i++) {
      pts.push(-sampleSpan + i * step);
    }
    return pts;
  }, [sampleSpan, pointsCount]);

  const flowResult = useMemo(() => {
    return simulateNormalizingFlow1D(zPoints);
  }, [zPoints]);

  // SVG parameters
  const svgW = 560;
  const svgH = 150;
  const pad = { top: 16, right: 24, bottom: 28, left: 44 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const minZ = -sampleSpan;
  const maxZ = sampleSpan;
  const rangeZ = maxZ - minZ || 1;

  const toSvgX = (z: number) => pad.left + ((z - minZ) / rangeZ) * plotW;
  const toSvgY = (density: number) => pad.top + plotH - (density / 0.5) * plotH;

  const pzPath = flowResult.points.reduce((acc, pt, i) => {
    const sx = toSvgX(pt.z).toFixed(1);
    const sy = toSvgY(pt.pz).toFixed(1);
    return i === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
  }, '');

  const pxPath = flowResult.points.reduce((acc, pt, i) => {
    const sx = toSvgX(pt.x).toFixed(1);
    const sy = toSvgY(pt.px).toFixed(1);
    return i === 0 ? `M ${sx} ${sy}` : `${acc} L ${sx} ${sy}`;
  }, '');

  return (
    <article
      className="bridge-card"
      aria-labelledby="flow-bridge-title"
    >
      <div className="bridge-header">
        <span className="bridge-tag">
          {isTr ? 'Yapay Zekâ ve Bilgisayar Bilimleri Köprüsü' : 'AI & Computer Science Bridge'}
        </span>
        <h2 id="flow-bridge-title" className="bridge-title">
          {isTr
            ? '🌊 Değişken Değiştirme, Tersinir Ağlar (INNs) ve Normalizing Flows'
            : '🌊 Change of Variables, Invertible Networks (INNs) & Normalizing Flows'}
        </h2>
      </div>

      <div className="bridge-content space-y-4">
        <p className="text-sm text-slate-300 leading-relaxed">
          {isTr ? (
            <>
              Kalkülüste değişken değiştirme yöntemi, integrasyon aralığını esnetirken diferansiyel katsayıyla (<strong>du = g&apos;(x) dx</strong>) alan korunumunu garanti eder. Modern üretici yapay zekâda (Generative AI: RealNVP, Glow), karmaşık ve çok tepeli veri olasılık dağılımları <strong>p_X(x)</strong>, basit standart Gauss dağılımına <strong>p_Z(z)</strong> tersinir (bijective) bir sinir ağı <strong>z = f_θ(x)</strong> ile bağlanır. Olasılık yoğunluğunun tam korunumu, kalkülüsün çok boyutlu u-ikamesi olan <strong>Jacobi Determinantı</strong> ile sağlanır: <strong>p_X(x) = p_Z(f(x)) · |det J_f(x)|</strong>.
            </>
          ) : (
            <>
              In calculus, u-substitution scales integration measures via the differential factor <strong>du = g&apos;(x) dx</strong> to preserve area equivalence. In modern generative AI (RealNVP, Glow), complex multimodal data distributions <strong>p_X(x)</strong> are mapped to a simple standard normal base <strong>p_Z(z)</strong> through an invertible neural network <strong>z = f_θ(x)</strong>. Probability mass conservation is strictly maintained by the multidimensional generalization of substitution: the <strong>Jacobian Determinant</strong>: <strong>p_X(x) = p_Z(f(x)) · |det J_f(x)|</strong>.
            </>
          )}
        </p>

        {/* 3 Pillars of AI Integration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3">
            <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
              {isTr ? '1. Tersinir Eşleme (Bijective Mapping)' : '1. Bijective Mapping'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'x ile z arasında birebir ve örten f ve f⁻¹ dönüşümleri, u = g(x) ve x = g⁻¹(u) geri ikamesi ile özdeştir.'
                : 'Bijective f and f⁻¹ between x and z mirror the forward u = g(x) and backward x = g⁻¹(u) substitutions in calculus.'}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
              {isTr ? '2. Jacobi Hacim Esnemesi' : '2. Jacobian Volume Tracking'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? "Diferansiyel dx = du / g'(x) kuralı, çok boyutta hacim değişim oranı olan |det J| katsayısına genellenir."
                : 'The scalar dx = du / g\'(x) rule generalizes in d-dimensions to the volume scaling factor |det J|.'}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              {isTr ? '3. Kesin Olabilirlik (Exact Log-Likelihood)' : '3. Exact Log-Likelihood'}
            </h3>
            <p className="text-xs text-slate-300">
              {isTr
                ? 'log p_X(x) = log p_Z(f(x)) + log |det J_f| formülü ile yaklaşık çıkarım yerine analitik kesin yoğunluk hesaplanır.'
                : 'Exact log-likelihood log p_X(x) = log p_Z(f(x)) + log |det J| enables tractable maximum likelihood training.'}
            </p>
          </div>
        </div>

        {/* Interactive Normalizing Flow Simulator */}
        <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">
                {isTr
                  ? '⚡ Canlı 1B Normalizing Flow Yoğunluk Dönüşümü: z ~ N(0, 1) ⟶ x = g(z)'
                  : '⚡ Live 1D Normalizing Flow Density Transformation: z ~ N(0, 1) ⟶ x = g(z)'}
              </h3>
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'Tersinir dönüşüm altında p_X(x) = p_Z(z) / |g\'(z)| ölçekleme etkisini inceleyin.'
                  : 'Examine density deformation under p_X(x) = p_Z(z) / |g\'(z)|.'}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-sky-400">p_Z(z) [Taban]</span>
              <span className="text-emerald-400">p_X(x) [Dönüşmüş]</span>
            </div>
          </div>

          {/* Interactive controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label htmlFor="flow-span-slider" className="block text-slate-400 mb-1">
                {isTr ? `Örneklem Aralığı [-z, +z]: ±${sampleSpan.toFixed(1)}` : `Sample Range [-z, +z]: ±${sampleSpan.toFixed(1)}`}
              </label>
              <input
                id="flow-span-slider"
                type="range"
                min="1.5"
                max="3.5"
                step="0.1"
                value={sampleSpan}
                onChange={(e) => setSampleSpan(parseFloat(e.target.value))}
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
                  ? 'Normalizing Flow olasılık yoğunluk karşılaştırma grafiği'
                  : 'Normalizing Flow probability density comparison graph'
              }
            >
              {/* Grid zero axis */}
              <line
                x1={pad.left}
                y1={toSvgY(0)}
                x2={pad.left + plotW}
                y2={toSvgY(0)}
                stroke="#334155"
                strokeWidth={1.5}
              />

              {/* Base Distribution Curve (pZ) */}
              <path
                d={pzPath}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={2}
                strokeDasharray="4 2"
              />

              {/* Target Transformed Distribution Curve (pX) */}
              <path
                d={pxPath}
                fill="none"
                stroke="#10b981"
                strokeWidth={2.5}
              />

              {/* Points */}
              {flowResult.points.map((pt, idx) => (
                <g key={idx}>
                  <circle
                    cx={toSvgX(pt.z)}
                    cy={toSvgY(pt.pz)}
                    r={3}
                    fill="#38bdf8"
                  />
                  <circle
                    cx={toSvgX(pt.x)}
                    cy={toSvgY(pt.px)}
                    r={3.5}
                    fill="#10b981"
                  />
                </g>
              ))}

              {/* Axis labels */}
              <text
                x={pad.left + plotW / 2}
                y={svgH - 6}
                fill="#94a3b8"
                fontSize={10}
                textAnchor="middle"
              >
                {isTr ? 'Değişken Ekseni (z / x)' : 'Variable Domain (z / x)'}
              </text>
              <text
                x={pad.left - 6}
                y={pad.top + 10}
                fill="#94a3b8"
                fontSize={10}
                textAnchor="end"
              >
                p(·)
              </text>
            </svg>
          </div>
        </div>
      </div>
    </article>
  );
}
