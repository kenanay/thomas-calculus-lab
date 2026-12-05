'use client';

import React, { useState } from 'react';
import { simulateAttentionScaling } from '@calculus/math-core';

interface GrowthAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function GrowthAiBridgeCard({ locale }: GrowthAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [seqLengthN, setSeqLengthN] = useState<number>(2048);
  const [headDimD, setHeadDimD] = useState<number>(64);

  const standardFlops = 2 * seqLengthN * seqLengthN * headDimD;
  const linearFlops = 2 * seqLengthN * headDimD * headDimD;
  const memoryRatio = seqLengthN / headDimD;

  // Single head FP16 memory in MegaBytes: N * N * 2 bytes / (1024 * 1024)
  const attentionMatrixMb = (seqLengthN * seqLengthN * 2) / (1024 * 1024);

  const scalingSteps = simulateAttentionScaling([512, 1024, 2048, 4096, 8192], headDimD);

  // SVG Chart dimensions
  const svgWidth = 280;
  const svgHeight = 160;
  const paddingX = 35;
  const paddingY = 25;

  const maxN = 8192;
  const maxFlops = 2 * maxN * maxN * headDimD;

  const mapNtoX = (n: number) =>
    paddingX + (n / maxN) * (svgWidth - 2 * paddingX);

  const mapFlopsToY = (fl: number) =>
    svgHeight - paddingY - (Math.min(fl, maxFlops) / maxFlops) * (svgHeight - 2 * paddingY);

  let stdFlopsPath = '';
  let linFlopsPath = '';

  scalingSteps.forEach((st, idx) => {
    const px = mapNtoX(st.seqLengthN).toFixed(1);
    const pyStd = mapFlopsToY(st.standardAttentionFlops).toFixed(1);
    const pyLin = mapFlopsToY(st.linearAttentionFlops).toFixed(1);

    stdFlopsPath += idx === 0 ? `M ${px} ${pyStd}` : ` L ${px} ${pyStd}`;
    linFlopsPath += idx === 0 ? `M ${px} ${pyLin}` : ` L ${px} ${pyLin}`;
  });

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="growth-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & ALGORİTMİK KARMAŞIKLIK KÖPRÜSÜ'
              : 'AI & ALGORITHMIC COMPLEXITY BRIDGE'}
          </span>
          <h2 id="growth-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Transformer Self-Attention Kuadratik Ölçekleme ve Bellek Patlaması (O(N²) vs O(N))'
              : 'Transformer Self-Attention Quadratic Scaling & Memory Explosion (O(N²) vs O(N))'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Büyük dil modellerinde (LLM) standart Self-Attention mekanizması N token dizisi için N × N boyutunda dikkat matrisi üretir. Thomas 7.4 kalkülüs kuralı gereğince lim N²/N = ∞ olduğundan, bağlam penceresi uzadıkça O(N²) kuadratik büyüme O(N) doğrusal belleği katbekat aşar ve GPU bellek tıkanıklığı yaratır.'
              : 'In Large Language Models (LLMs), full Self-Attention materializes an N × N attention matrix. By Thomas 7.4 calculus principles (lim N²/N = ∞), quadratic O(N²) growth outpaces linear O(N) models as sequence length N scales up, causing GPU VRAM memory bottlenecks.'}
          </p>
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="seq-length-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Dizi Uzunluğu / Token Sayısı (N):' : 'Sequence Length / Token Count (N):'}
            </label>
            <span className="text-xs font-mono font-bold text-indigo-400">{seqLengthN} Token</span>
          </div>
          <input
            id="seq-length-slider"
            type="range"
            min={512}
            max={8192}
            step={512}
            value={seqLengthN}
            onChange={(e) => setSeqLengthN(Number(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
            <span>512 (Kısa Cümle)</span>
            <span>2048 (Standart LLM)</span>
            <span>8192 (Uzun Bağlam)</span>
          </div>
        </div>

        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="head-dim-slider" className="text-xs font-semibold text-slate-300">
              {isTr ? 'Dikkat Başı Boyutu (Head Dimension d):' : 'Attention Head Dimension (d):'}
            </label>
            <span className="text-xs font-mono font-bold text-amber-400">d = {headDimD}</span>
          </div>
          <input
            id="head-dim-slider"
            type="range"
            min={32}
            max={128}
            step={32}
            value={headDimD}
            onChange={(e) => setHeadDimD(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
            <span>d = 32 (Hafif Model)</span>
            <span>d = 64 (Standart)</span>
            <span>d = 128 (Büyük Model)</span>
          </div>
        </div>
      </div>

      {/* Visual Charts: Side-by-Side Dual Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Panel 1: Scaling Comparison SVG */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-indigo-400">
              {isTr ? '📈 HESAPLAMA KARMAŞIKLIĞI (FLOPs)' : '📈 COMPUTATIONAL COMPLEXITY (FLOPs)'}
            </span>
            <span className="text-[10px] font-mono text-indigo-300">
              O(N²) vs O(N)
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Standart ve Doğrusal Dikkat FLOPs Eğrisi' : 'Standard and Linear Attention FLOPs Plot'}
          >
            {/* Grid & Axis */}
            <line x1={paddingX} y1={mapFlopsToY(0)} x2={svgWidth - paddingX} y2={mapFlopsToY(0)} stroke="#475569" strokeWidth={1} />
            <line x1={paddingX} y1={paddingY} x2={paddingX} y2={svgHeight - paddingY} stroke="#475569" strokeWidth={1} />

            {/* Linear attention curve O(N) */}
            <path d={linFlopsPath} fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="3,3" />

            {/* Standard attention curve O(N^2) */}
            <path d={stdFlopsPath} fill="none" stroke="#f43f5e" strokeWidth={2.5} />

            {/* Current probe circle */}
            <circle
              cx={mapNtoX(seqLengthN)}
              cy={mapFlopsToY(standardFlops)}
              r={4.5}
              fill="#f43f5e"
              stroke="#ffffff"
              strokeWidth={1.5}
            />

            <text x={paddingX + 6} y={paddingY + 12} fill="#f43f5e" fontSize={8} fontWeight="bold">
              — Standart Self-Attention O(N²)
            </text>
            <text x={paddingX + 6} y={paddingY + 24} fill="#10b981" fontSize={8}>
              -- Doğrusal Dikkat O(N)
            </text>
          </svg>

          <div className="mt-2 flex justify-between text-[11px] font-mono">
            <span className="text-rose-400 font-bold">{isTr ? 'Standart:' : 'Standard:'} {(standardFlops / 1e6).toFixed(1)}M FLOPs</span>
            <span className="text-emerald-400">{isTr ? 'Doğrusal:' : 'Linear:'} {(linearFlops / 1e6).toFixed(2)}M FLOPs</span>
          </div>
        </div>

        {/* Panel 2: Memory Matrix Inflation Metric Card */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-amber-400">
                {isTr ? '🧠 DİKKAT MATRİSİ BELLEK AYAK İZİ' : '🧠 ATTENTION MATRIX VRAM FOOTPRINT'}
              </span>
              <span className="text-[10px] font-mono text-amber-300">
                N × N × 2 Byte
              </span>
            </div>

            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 mb-3">
              <div className="text-xs text-slate-400 mb-1">
                {isTr ? 'Tek Baş FP16 Bellek İhtiyacı:' : 'Single Head FP16 Memory:'}
              </div>
              <div className="text-2xl font-mono font-bold text-amber-300">
                {attentionMatrixMb < 1024
                  ? `${attentionMatrixMb.toFixed(1)} MB`
                  : `${(attentionMatrixMb / 1024).toFixed(2)} GB`}
              </div>
              <div className="text-[10px] text-slate-500 mt-1">
                {isTr ? `32 Başlı modelde toplam: ${(attentionMatrixMb * 32 / 1024).toFixed(2)} GB VRAM` : `In 32-head model: ${(attentionMatrixMb * 32 / 1024).toFixed(2)} GB VRAM`}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 block">{isTr ? 'Büyüme Oranı Faktörü (N/d):' : 'Growth Factor (N/d):'}</span>
                <span className="font-mono font-bold text-indigo-400 text-sm">{memoryRatio.toFixed(1)}x Kat</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 block">{isTr ? 'Kalkülüs Asimptotu:' : 'Calculus Asymptote:'}</span>
                <span className="font-mono font-bold text-rose-400 text-sm">lim N²/N = ∞</span>
              </div>
            </div>
          </div>

          <div className="mt-3 p-2 bg-slate-900/80 rounded border border-slate-800 text-[10px] text-slate-400">
            {isTr
              ? '💡 Çözüm: FlashAttention (IO-farkında bellek bloklama) ve RoPE tabanlı doğrusal dikkat algoritmaları bu kuadratik darboğazı aşmak için geliştirilmiştir.'
              : '💡 Solution: FlashAttention (IO-aware tiling) and linear attention mechanisms were engineered specifically to mitigate this quadratic bottleneck.'}
          </div>
        </div>
      </div>
    </section>
  );
}
