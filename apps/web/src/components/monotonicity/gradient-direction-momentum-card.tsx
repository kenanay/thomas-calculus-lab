'use client';

import React, { useState } from 'react';
import { simulateGradientDescentAndMomentum } from '@calculus/math-core';

type BridgeCardProps = Readonly<{
  locale: string;
}>;

const PLOT_W = 500;
const PLOT_H = 220;
const MARGIN = { top: 20, right: 25, bottom: 35, left: 45 };

export function GradientDirectionMomentumCard({ locale }: BridgeCardProps) {
  const isTr = locale === 'tr';

  const [initialW, setInitialW] = useState<number>(2.0);
  const [learningRate, setLearningRate] = useState<number>(0.05);
  const [momentumBeta, setMomentumBeta] = useState<number>(0.85);

  const res = simulateGradientDescentAndMomentum(initialW, learningRate, momentumBeta, 20);
  const sim = res.ok
    ? res.value
    : {
        initialW,
        learningRate,
        momentumBeta,
        vanillaSteps: [],
        momentumSteps: [],
        vanillaStalled: false,
        momentumEscaped: false,
        explanationTr: '',
        explanationEn: '',
      };

  // Coordinate scales for SVG
  const wMin = -2.5;
  const wMax = 2.5;
  const lossMin = -1.5;
  const lossMax = 1.5;

  const innerW = PLOT_W - MARGIN.left - MARGIN.right;
  const innerH = PLOT_H - MARGIN.top - MARGIN.bottom;

  const toSvgX = (w: number) => MARGIN.left + ((w - wMin) / (wMax - wMin)) * innerW;
  const toSvgY = (l: number) => MARGIN.top + innerH - ((l - lossMin) / (lossMax - lossMin)) * innerH;

  // Terrace loss curve f(w) = 0.1 * w^3
  const curvePoints: string[] = [];
  const steps = 50;
  for (let i = 0; i <= steps; i++) {
    const w = wMin + (i * (wMax - wMin)) / steps;
    const l = Math.max(lossMin, Math.min(lossMax, 0.1 * w * w * w));
    const sx = toSvgX(w);
    const sy = toSvgY(l);
    curvePoints.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
  }
  const curveD = curvePoints.join(' ');

  const applyPreset = (presetW: number, presetEta: number, presetBeta: number) => {
    setInitialW(presetW);
    setLearningRate(presetEta);
    setMomentumBeta(presetBeta);
  };

  return (
    <section
      className="ai-bridge-card rounded-2xl border border-indigo-500/30 bg-slate-900/90 p-6 shadow-xl backdrop-blur-md"
      aria-labelledby="ai-bridge-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
        <div>
          <span className="inline-block rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold tracking-wider text-indigo-300">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ & OPTİMİZASYON' : 'BRIDGE · AI & OPTIMIZATION'}
          </span>
          <h3 id="ai-bridge-heading" className="mt-1 text-lg font-bold text-white">
            {isTr
              ? 'GRADYAN YÖNÜ, EYER NOKTALARI & MOMENTUM HIZLANDIRMASI'
              : 'GRADIENT DIRECTION, SADDLE POINTS & MOMENTUM ACCELERATION'}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              sim.momentumEscaped
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                sim.momentumEscaped ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            {sim.momentumEscaped
              ? isTr
                ? 'Momentum Teras Engelini Aştı'
                : 'Momentum Escaped Terrace'
              : isTr
                ? 'Teras/Plato Bölgesinde'
                : 'Within Terrace/Plateau'}
          </span>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        {/* Left: SVG Canvas Visualization */}
        <div className="space-y-4 lg:col-span-7">
          <div className="relative overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 p-3">
            <svg
              viewBox={`0 0 ${PLOT_W} ${PLOT_H}`}
              className="w-full h-auto"
              role="img"
              aria-label={
                isTr
                  ? 'Teras yüzeyinde Standart Gradyan İnişi ile Momentum optimizasyonunun karşılaştırması'
                  : 'Comparison of Vanilla Gradient Descent vs Momentum on a terrace surface'
              }
            >
              <defs>
                <linearGradient id="terraceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line
                x1={MARGIN.left}
                y1={toSvgY(0)}
                x2={PLOT_W - MARGIN.right}
                y2={toSvgY(0)}
                stroke="#334155"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
              <line
                x1={toSvgX(0)}
                y1={MARGIN.top}
                x2={toSvgX(0)}
                y2={PLOT_H - MARGIN.bottom}
                stroke="#334155"
                strokeDasharray="3 3"
                strokeWidth="1"
              />

              {/* Terrace Region Highlight Box */}
              <rect
                x={toSvgX(-0.5)}
                y={MARGIN.top}
                width={toSvgX(0.5) - toSvgX(-0.5)}
                height={innerH}
                fill="#fbbf24"
                fillOpacity="0.08"
                stroke="#fbbf24"
                strokeDasharray="4 4"
                strokeWidth="0.8"
              />
              <text
                x={toSvgX(0)}
                y={MARGIN.top + 16}
                textAnchor="middle"
                fill="#fbbf24"
                fontSize="10"
                fontWeight="bold"
              >
                {isTr ? 'Teras / Plato: f\'(w) ≈ 0' : 'Terrace / Plateau: f\'(w) ≈ 0'}
              </text>

              {/* Loss Curve */}
              <path d={curveD} fill="none" stroke="url(#terraceGradient)" strokeWidth="2.5" />

              {/* Vanilla SGD Steps (Rose) */}
              {sim.vanillaSteps.map((step, idx) => {
                const sx = toSvgX(Math.max(wMin, Math.min(wMax, step.w)));
                const sy = toSvgY(Math.max(lossMin, Math.min(lossMax, step.loss)));
                return (
                  <g key={`vanilla-${idx}`}>
                    <circle cx={sx} cy={sy} r="3" fill="#f43f5e" opacity="0.85" />
                    {idx === sim.vanillaSteps.length - 1 && (
                      <circle cx={sx} cy={sy} r="6" fill="none" stroke="#f43f5e" strokeWidth="1.5" />
                    )}
                  </g>
                );
              })}

              {/* Momentum Steps (Emerald) */}
              {sim.momentumSteps.map((step, idx) => {
                const sx = toSvgX(Math.max(wMin, Math.min(wMax, step.w)));
                const sy = toSvgY(Math.max(lossMin, Math.min(lossMax, step.loss)));
                return (
                  <g key={`momentum-${idx}`}>
                    <circle cx={sx} cy={sy} r="3.5" fill="#10b981" opacity="0.9" />
                    {idx === sim.momentumSteps.length - 1 && (
                      <circle cx={sx} cy={sy} r="7" fill="none" stroke="#10b981" strokeWidth="2" />
                    )}
                  </g>
                );
              })}

              {/* Axis labels */}
              <text x={PLOT_W - MARGIN.right} y={toSvgY(0) + 14} textAnchor="end" fill="#94a3b8" fontSize="10">
                w
              </text>
              <text x={MARGIN.left + 5} y={MARGIN.top + 10} fill="#94a3b8" fontSize="10">
                Loss f(w)
              </text>
            </svg>

            {/* Legend */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500 inline-block" />
                {isTr ? 'Standart SGD (Tıkandı)' : 'Vanilla SGD (Stalled)'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 inline-block" />
                {isTr ? 'Momentum (Kurtuldu)' : 'Momentum (Escaped)'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm border border-amber-400 bg-amber-400/20 inline-block" />
                {isTr ? 'Plato Bölgesi' : 'Plateau Region'}
              </span>
            </div>
          </div>

          <div className="rounded-lg bg-slate-800/60 p-3 text-xs leading-relaxed text-slate-300 border border-slate-700/50">
            <p>{isTr ? sim.explanationTr : sim.explanationEn}</p>
          </div>
        </div>

        {/* Right: Controls & Metrics */}
        <div className="space-y-4 lg:col-span-5">
          {/* Preset Buttons */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {isTr ? 'Hızlı Karşılaştırma Senaryoları' : 'Quick Scenarios'}
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => applyPreset(2.0, 0.05, 0.0)}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                  momentumBeta === 0.0
                    ? 'border-indigo-400 bg-indigo-500/20 text-white font-medium'
                    : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
                }`}
              >
                <div className="font-semibold text-rose-300">
                  {isTr ? '1. Momentumsuz SGD (β = 0.0)' : '1. Vanilla SGD (β = 0.0)'}
                </div>
                <div className="text-[11px] text-slate-400">
                  {isTr ? 'f\'(w)=0 teras noktasında gradyan kaybolur ve ilerleme durur.' : 'Vanishes at f\'(w)=0 terrace and stops.'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => applyPreset(2.0, 0.05, 0.85)}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                  momentumBeta === 0.85
                    ? 'border-indigo-400 bg-indigo-500/20 text-white font-medium'
                    : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
                }`}
              >
                <div className="font-semibold text-emerald-300">
                  {isTr ? '2. Standart Momentum (β = 0.85)' : '2. Standard Momentum (β = 0.85)'}
                </div>
                <div className="text-[11px] text-slate-400">
                  {isTr ? 'Geçmiş hız birikimiyle platoyu hızla delip geçer.' : 'Carries past velocity to shoot through the flat terrace.'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => applyPreset(2.2, 0.08, 0.95)}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                  momentumBeta === 0.95
                    ? 'border-indigo-400 bg-indigo-500/20 text-white font-medium'
                    : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
                }`}
              >
                <div className="font-semibold text-cyan-300">
                  {isTr ? '3. Yüksek Momentum (β = 0.95)' : '3. High Momentum (β = 0.95)'}
                </div>
                <div className="text-[11px] text-slate-400">
                  {isTr ? 'Güçlü eylemsizlikle minimuma doğru hızlı akış sağlar.' : 'High inertia drives rapid convergence past plateaus.'}
                </div>
              </button>
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-3 rounded-xl border border-slate-700/60 bg-slate-800/40 p-3">
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="w0-slider" className="font-medium text-slate-300">
                  {isTr ? 'Başlangıç Parametresi (w₀):' : 'Initial Parameter (w₀):'}
                </label>
                <span className="font-mono text-indigo-300">{initialW.toFixed(2)}</span>
              </div>
              <input
                id="w0-slider"
                type="range"
                min="0.5"
                max="2.5"
                step="0.1"
                value={initialW}
                onChange={(e) => setInitialW(parseFloat(e.target.value))}
                className="mt-1 w-full accent-indigo-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="beta-slider" className="font-medium text-slate-300">
                  {isTr ? 'Momentum Katsayısı (β):' : 'Momentum Coefficient (β):'}
                </label>
                <span className="font-mono text-emerald-300">{momentumBeta.toFixed(2)}</span>
              </div>
              <input
                id="beta-slider"
                type="range"
                min="0.0"
                max="0.98"
                step="0.05"
                value={momentumBeta}
                onChange={(e) => setMomentumBeta(parseFloat(e.target.value))}
                className="mt-1 w-full accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="eta-slider" className="font-medium text-slate-300">
                  {isTr ? 'Öğrenme Oranı (η):' : 'Learning Rate (η):'}
                </label>
                <span className="font-mono text-cyan-300">{learningRate.toFixed(3)}</span>
              </div>
              <input
                id="eta-slider"
                type="range"
                min="0.01"
                max="0.15"
                step="0.01"
                value={learningRate}
                onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                className="mt-1 w-full accent-cyan-500"
              />
            </div>
          </div>

          {/* Metric Comparison Card */}
          <div className="grid grid-cols-2 gap-2 text-center text-xs">
            <div className="rounded-lg border border-rose-500/30 bg-rose-950/30 p-2.5">
              <span className="text-[11px] text-rose-300 font-medium">
                {isTr ? 'SGD Son Parametre (20 İter.)' : 'SGD Final w (20 Iter.)'}
              </span>
              <div className="mt-1 font-mono text-sm font-bold text-white">
                {sim.vanillaSteps.length > 0
                  ? sim.vanillaSteps[sim.vanillaSteps.length - 1]?.w.toFixed(3)
                  : '—'}
              </div>
              <span className="text-[10px] text-slate-400">
                {sim.vanillaStalled
                  ? isTr
                    ? 'Tıkandı (w ≈ 0)'
                    : 'Stalled (w ≈ 0)'
                  : isTr
                    ? 'Yavaş İlerleme'
                    : 'Slow Progress'}
              </span>
            </div>

            <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-2.5">
              <span className="text-[11px] text-emerald-300 font-medium">
                {isTr ? 'Momentum Son Parametre' : 'Momentum Final w'}
              </span>
              <div className="mt-1 font-mono text-sm font-bold text-white">
                {sim.momentumSteps.length > 0
                  ? sim.momentumSteps[sim.momentumSteps.length - 1]?.w.toFixed(3)
                  : '—'}
              </div>
              <span className="text-[10px] text-emerald-400 font-medium">
                {sim.momentumEscaped
                  ? isTr
                    ? 'Platoyu Aştı'
                    : 'Traversed Plateau'
                  : isTr
                    ? 'Hızlanıyor'
                    : 'Accelerating'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
