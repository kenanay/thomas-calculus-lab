'use client';

import React, { useState } from 'react';
import { simulateTanhAiBridge } from '@calculus/math-core';

interface HyperbolicAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function HyperbolicAiBridgeCard({ locale }: HyperbolicAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [inputZ, setInputZ] = useState<number>(1.0);
  const [networkDepth, setNetworkDepth] = useState<number>(4);

  const simulation = simulateTanhAiBridge(-4.0, 4.0, 50);

  const currentTanh = Math.tanh(inputZ);
  const currentTanhDeriv = 1 - currentTanh * currentTanh;

  const currentSigmoid = 1 / (1 + Math.exp(-inputZ));

  // Deep network cumulative backprop factor: (tanh'(z))^L
  const cumulativeTanhGrad = Math.pow(Math.max(0, currentTanhDeriv), networkDepth);

  // SVG Chart dimensions
  const svgWidth = 280;
  const svgHeight = 160;
  const paddingX = 35;
  const paddingY = 25;

  const mapZtoX = (z: number) =>
    paddingX + ((z + 4.0) / 8.0) * (svgWidth - 2 * paddingX);
  const mapValToY = (v: number) =>
    svgHeight - paddingY - ((v + 1.0) / 2.0) * (svgHeight - 2 * paddingY);
  const mapDerivToY = (d: number) =>
    svgHeight - paddingY - (d / 1.0) * (svgHeight - 2 * paddingY);

  let tanhPathD = '';
  let sigmoidPathD = '';
  let tanhDerivPathD = '';
  let sigmoidDerivPathD = '';

  simulation.points.forEach((pt, idx) => {
    const px = mapZtoX(pt.z).toFixed(1);
    const pyTanh = mapValToY(pt.tanhVal).toFixed(1);
    const pySig = mapValToY(pt.sigmoidVal).toFixed(1);
    const pyTanhD = mapDerivToY(pt.tanhDeriv).toFixed(1);
    const pySigD = mapDerivToY(pt.sigmoidDeriv).toFixed(1);

    tanhPathD += idx === 0 ? `M ${px} ${pyTanh}` : ` L ${px} ${pyTanh}`;
    sigmoidPathD += idx === 0 ? `M ${px} ${pySig}` : ` L ${px} ${pySig}`;
    tanhDerivPathD += idx === 0 ? `M ${px} ${pyTanhD}` : ` L ${px} ${pyTanhD}`;
    sigmoidDerivPathD += idx === 0 ? `M ${px} ${pySigD}` : ` L ${px} ${pySigD}`;
  });

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="hyp-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & DERİN ÖĞRENME KÖPRÜSÜ'
              : 'AI & DEEP LEARNING ARCHITECTURE BRIDGE'}
          </span>
          <h2 id="hyp-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Tanh Aktivasyonu, Sıfır-Merkezlilik ve Kaybolan Gradyan (Vanishing Gradient) Problemi'
              : 'Tanh Activation, Zero-Centered Dynamics & Vanishing Gradient Saturation'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Derin sinir ağlarında Tanh fonksiyonu (-1, 1) aralığında sıfır-merkezli çıktılar üreterek gradyan inişinin zikzak yapmasını önler. Çıktı a = tanh(z) bilindiğinde türev d/dz tanh(z) = 1 - a² formülüyle ek işlem yapmadan hesaplanır; fakat |z| > 2.5 bölgelerinde türevin sıfıra yaklaşması derin katmanlarda gradyan kaybolmasına yol açar.'
              : 'In neural networks, Tanh provides zero-centered outputs in (-1, 1), stabilizing weight updates. Its derivative tanh\'(z) = 1 - tanh²(z) evaluates with zero extra exponentials from forward activation a, yet saturates toward zero for |z| > 2.5, triggering vanishing gradients in deep architectures.'}
          </p>
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="input-z-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Girdi Değeri (z):' : 'Input Pre-activation (z):'}
            </label>
            <span className="text-xs font-mono font-bold text-indigo-400">{inputZ.toFixed(2)}</span>
          </div>
          <input
            id="input-z-slider"
            type="range"
            min={-4.0}
            max={4.0}
            step={0.1}
            value={inputZ}
            onChange={(e) => setInputZ(Number(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
            <span>Doyum / Saturation (-4.0)</span>
            <span>Doğrusal Bölge (0.0)</span>
            <span>Doyum / Saturation (+4.0)</span>
          </div>
        </div>

        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="network-depth-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Ağ Derinliği / Katman Sayısı (L):' : 'Network Depth / Layer Count (L):'}
            </label>
            <span className="text-xs font-mono font-bold text-amber-400">{networkDepth} Katman</span>
          </div>
          <input
            id="network-depth-slider"
            type="range"
            min={1}
            max={8}
            step={1}
            value={networkDepth}
            onChange={(e) => setNetworkDepth(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
            <span>L = 1 (Tek Katman)</span>
            <span>L = 4 (Orta Derinlik)</span>
            <span>L = 8 (Çok Derin Ağ)</span>
          </div>
        </div>
      </div>

      {/* Visual Charts: Side-by-Side Dual SVG */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Panel 1: Activation Curves */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-indigo-400">
              {isTr ? '📈 AKTİVASYON: Tanh vs Sigmoid' : '📈 ACTIVATION: Tanh vs Sigmoid'}
            </span>
            <span className="text-[10px] font-mono text-slate-400">tanh(z) = 2σ(2z) - 1</span>
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Tanh ve Sigmoid Eğrileri' : 'Tanh and Sigmoid Curves'}
          >
            {/* Zero axes */}
            <line
              x1={paddingX}
              y1={mapValToY(0)}
              x2={svgWidth - paddingX}
              y2={mapValToY(0)}
              stroke="#475569"
              strokeDasharray="2,2"
              strokeWidth={1}
            />
            <line
              x1={mapZtoX(0)}
              y1={paddingY}
              x2={mapZtoX(0)}
              y2={svgHeight - paddingY}
              stroke="#475569"
              strokeDasharray="2,2"
              strokeWidth={1}
            />

            {/* Sigmoid curve */}
            <path d={sigmoidPathD} fill="none" stroke="#64748b" strokeWidth={1.5} />

            {/* Tanh curve */}
            <path d={tanhPathD} fill="none" stroke="#6366f1" strokeWidth={2.5} />

            {/* Current probe point */}
            <circle
              cx={mapZtoX(inputZ)}
              cy={mapValToY(currentTanh)}
              r={4.5}
              fill="#a855f7"
              stroke="#ffffff"
              strokeWidth={1.5}
            />

            {/* Legend */}
            <text x={paddingX + 6} y={paddingY + 12} fill="#6366f1" fontSize={9} fontWeight="bold">
              — Tanh: [-1, 1] (Sıfır-merkezli)
            </text>
            <text x={paddingX + 6} y={paddingY + 24} fill="#94a3b8" fontSize={9}>
              -- Sigmoid: [0, 1]
            </text>
          </svg>

          <div className="mt-3 flex justify-between items-center text-xs">
            <span className="text-slate-400">tanh({inputZ.toFixed(2)}):</span>
            <span className="font-mono font-bold text-indigo-300">{currentTanh.toFixed(4)}</span>
            <span className="text-slate-400">σ({inputZ.toFixed(2)}):</span>
            <span className="font-mono font-bold text-slate-300">{currentSigmoid.toFixed(4)}</span>
          </div>
        </div>

        {/* Panel 2: Gradient Profiles & Vanishing Gradient */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-emerald-400">
              {isTr ? '🛡️ TÜREV VE KAYBOLAN GRADYAN' : '🛡️ DERIVATIVE & VANISHING GRADIENT'}
            </span>
            <span className="text-[10px] font-mono text-emerald-300">
              tanh&apos; = 1 - tanh²
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Tanh ve Sigmoid Türevleri' : 'Tanh and Sigmoid Derivatives'}
          >
            {/* Saturation danger zones |z| > 2.5 */}
            <rect
              x={paddingX}
              y={paddingY}
              width={Math.max(0, mapZtoX(-2.5) - paddingX)}
              height={svgHeight - 2 * paddingY}
              fill="#e11d48"
              opacity={0.12}
            />
            <rect
              x={mapZtoX(2.5)}
              y={paddingY}
              width={Math.max(0, svgWidth - paddingX - mapZtoX(2.5))}
              height={svgHeight - 2 * paddingY}
              fill="#e11d48"
              opacity={0.12}
            />

            {/* Zero axes */}
            <line
              x1={paddingX}
              y1={mapDerivToY(0)}
              x2={svgWidth - paddingX}
              y2={mapDerivToY(0)}
              stroke="#475569"
              strokeWidth={1}
            />

            {/* Sigmoid deriv */}
            <path d={sigmoidDerivPathD} fill="none" stroke="#64748b" strokeWidth={1.5} />

            {/* Tanh deriv */}
            <path d={tanhDerivPathD} fill="none" stroke="#10b981" strokeWidth={2.5} />

            {/* Current probe point */}
            <circle
              cx={mapZtoX(inputZ)}
              cy={mapDerivToY(currentTanhDeriv)}
              r={4.5}
              fill="#10b981"
              stroke="#ffffff"
              strokeWidth={1.5}
            />

            {/* Saturation zone warning text */}
            <text x={paddingX + 6} y={paddingY + 12} fill="#10b981" fontSize={9} fontWeight="bold">
              — tanh&apos;(z) maks = 1.0
            </text>
            <text x={paddingX + 6} y={paddingY + 24} fill="#fb7185" fontSize={8}>
              Kırmızı: Gradyan Doyum Bölgesi (|z| &gt; 2.5)
            </text>
          </svg>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="bg-slate-900 p-2 rounded border border-slate-800">
              <span className="text-[10px] text-slate-400 block">{isTr ? 'Anlık Türev (Tek Katman):' : 'Instant Deriv (1 Layer):'}</span>
              <span className="font-mono font-bold text-emerald-400">{currentTanhDeriv.toFixed(4)}</span>
            </div>
            <div className="bg-slate-900 p-2 rounded border border-slate-800">
              <span className="text-[10px] text-slate-400 block">{isTr ? `${networkDepth} Katman Birikimli Gradyan:` : `${networkDepth}-Layer Cumulative Grad:`}</span>
              <span className={`font-mono font-bold ${cumulativeTanhGrad < 0.01 ? 'text-rose-400' : 'text-amber-300'}`}>
                {cumulativeTanhGrad < 1e-4 ? '< 0.0001 (Kayboldu)' : cumulativeTanhGrad.toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
