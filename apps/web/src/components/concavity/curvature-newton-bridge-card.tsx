'use client';

import React, { useState } from 'react';
import { simulateNewtonVsGradientDescent } from '@calculus/math-core';

type BridgeCardProps = Readonly<{
  locale: string;
}>;

const PLOT_W = 520;
const PLOT_H = 240;
const MARGIN = { top: 25, right: 30, bottom: 40, left: 55 };

export function CurvatureNewtonBridgeCard({ locale }: BridgeCardProps) {
  const isTr = locale === 'tr';

  const [initialW, setInitialW] = useState<number>(3.0);
  const [curvatureA, setCurvatureA] = useState<number>(8.0);
  const [learningRate, setLearningRate] = useState<number>(0.08);

  const res = simulateNewtonVsGradientDescent(initialW, curvatureA, learningRate, 6);
  const sim = res.ok
    ? res.value
    : {
        initialW,
        curvatureA,
        learningRateEta: learningRate,
        newtonSteps: [],
        gradientSteps: [],
        explanationTr: '',
        explanationEn: '',
      };

  // Coordinate scales for SVG
  const wMin = -4.5;
  const wMax = 4.5;
  const maxLoss = 0.5 * curvatureA * Math.pow(Math.max(Math.abs(wMin), Math.abs(wMax)), 2);
  const lossMax = Math.max(10, maxLoss * 0.7);

  const innerW = PLOT_W - MARGIN.left - MARGIN.right;
  const innerH = PLOT_H - MARGIN.top - MARGIN.bottom;

  const toSvgX = (w: number) => MARGIN.left + ((w - wMin) / (wMax - wMin)) * innerW;
  const toSvgY = (l: number) => MARGIN.top + innerH - (Math.min(lossMax, Math.max(0, l)) / lossMax) * innerH;

  // Parabolic loss curve L(w) = 0.5 * A * w^2
  const curvePoints: string[] = [];
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const w = wMin + (i * (wMax - wMin)) / steps;
    const l = 0.5 * curvatureA * w * w;
    const sx = toSvgX(w);
    const sy = toSvgY(l);
    curvePoints.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
  }
  const curveD = curvePoints.join(' ');

  const applyPreset = (presetW: number, presetA: number, presetEta: number) => {
    setInitialW(presetW);
    setCurvatureA(presetA);
    setLearningRate(presetEta);
  };

  const gdFinal = sim.gradientSteps[sim.gradientSteps.length - 1];

  return (
    <section
      className="ai-bridge-card rounded-2xl border border-purple-500/30 bg-slate-900/90 p-6 shadow-xl backdrop-blur-md"
      aria-labelledby="ai-bridge-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
        <div>
          <span className="inline-block rounded-full bg-purple-500/20 px-3 py-1 text-xs font-semibold tracking-wider text-purple-300">
            {isTr ? 'KÖPRÜ · YAPAY ZEKÂ & OPTİMİZASYON' : 'BRIDGE · AI & OPTIMIZATION'}
          </span>
          <h3 id="ai-bridge-heading" className="mt-1 text-lg font-bold text-white">
            {isTr
              ? 'EĞRİLİK (HESSIAN), NEWTON-RAPHSON VE 2. MERTEBE OPTİMİZASYON'
              : 'CURVATURE (HESSIAN), NEWTON-RAPHSON & 2ND-ORDER OPTIMIZATION'}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/40 bg-purple-500/20 px-3 py-1 text-xs font-semibold text-purple-200">
            <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
            {isTr ? 'Newton 1 Adımda Çözüme Ulaştı' : 'Newton Converged in 1 Step'}
          </span>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-300">
        {isTr
          ? 'Derin öğrenmede birinci mertebe Gradyan İnişi (GD), kaybın sadece eğimini (1. türev) bilir; ancak eğriliğin ne kadar sert büküldüğünü (2. türev / Hessian matrisi) göremez. Dik, kötü koşullu vadilerde GD salınım yaparken veya yavaş ilerlerken; 2. mertebe Newton-Raphson yöntemi ters Hessian ölçeklemesiyle (Δw = - [f\'\']⁻¹ f\') kuadratik vadi tabanına tam 1 adımda sıçrar.'
          : 'In deep learning, first-order Gradient Descent (GD) only perceives the slope (1st derivative), blind to how sharply the valley curves (2nd derivative / Hessian matrix). In steep, ill-conditioned valleys, GD either oscillates or crawls slowly. In contrast, the second-order Newton-Raphson method scales by inverse curvature (Δw = - [f\'\']⁻¹ f\') to leap directly to the quadratic minimum in exactly 1 step.'}
      </p>

      {/* Preset Buttons */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-400">
          {isTr ? 'Senaryolar:' : 'Presets:'}
        </span>
        <button
          type="button"
          onClick={() => applyPreset(3.0, 4.0, 0.1)}
          className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300 hover:border-purple-400 hover:text-white transition"
        >
          {isTr ? 'Dengeli Vadi (A=4, η=0.10)' : 'Balanced Valley (A=4, η=0.10)'}
        </button>
        <button
          type="button"
          onClick={() => applyPreset(3.5, 12.0, 0.05)}
          className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300 hover:border-purple-400 hover:text-white transition"
        >
          {isTr ? 'Dik Vadi / Yüksek Eğrilik (A=12, η=0.05)' : 'Steep Valley / High Curvature (A=12, η=0.05)'}
        </button>
        <button
          type="button"
          onClick={() => applyPreset(3.0, 10.0, 0.17)}
          className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300 hover:border-purple-400 hover:text-white transition"
        >
          {isTr ? 'Salınım Sınırı (A=10, η=0.17)' : 'Oscillation Boundary (A=10, η=0.17)'}
        </button>
      </div>

      {/* Interactive Controls */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <label
            htmlFor="bridge-w0-slider"
            className="flex items-center justify-between text-xs font-medium text-slate-300"
          >
            <span>{isTr ? 'Başlangıç Ağırlığı (w₀)' : 'Initial Weight (w₀)'}</span>
            <span className="font-mono text-purple-400">{initialW.toFixed(1)}</span>
          </label>
          <input
            id="bridge-w0-slider"
            type="range"
            min="1.0"
            max="4.0"
            step="0.5"
            value={initialW}
            onChange={(e) => setInitialW(parseFloat(e.target.value))}
            className="mt-2 w-full accent-purple-500 cursor-pointer"
          />
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <label
            htmlFor="bridge-curvature-slider"
            className="flex items-center justify-between text-xs font-medium text-slate-300"
          >
            <span>{isTr ? 'Eğrilik A = f\'\'(w) (Hessian)' : 'Curvature A = f\'\'(w) (Hessian)'}</span>
            <span className="font-mono text-indigo-400">{curvatureA.toFixed(1)}</span>
          </label>
          <input
            id="bridge-curvature-slider"
            type="range"
            min="2.0"
            max="16.0"
            step="1.0"
            value={curvatureA}
            onChange={(e) => setCurvatureA(parseFloat(e.target.value))}
            className="mt-2 w-full accent-indigo-500 cursor-pointer"
          />
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <label
            htmlFor="bridge-lr-slider"
            className="flex items-center justify-between text-xs font-medium text-slate-300"
          >
            <span>{isTr ? 'Öğrenme Katsayısı (η)' : 'Learning Rate (η)'}</span>
            <span className="font-mono text-emerald-400">{learningRate.toFixed(2)}</span>
          </label>
          <input
            id="bridge-lr-slider"
            type="range"
            min="0.02"
            max="0.20"
            step="0.01"
            value={learningRate}
            onChange={(e) => setLearningRate(parseFloat(e.target.value))}
            className="mt-2 w-full accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Plot */}
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80 p-2">
        <svg
          viewBox={`0 0 ${PLOT_W} ${PLOT_H}`}
          className="w-full h-auto"
          role="img"
          aria-label={
            isTr
              ? 'Newton-Raphson ve Gradyan İnişi Karşılaştırma Grafiği'
              : 'Newton-Raphson vs Gradient Descent Comparison Plot'
          }
        >
          {/* Grid lines */}
          <line
            x1={MARGIN.left}
            y1={toSvgY(0)}
            x2={PLOT_W - MARGIN.right}
            y2={toSvgY(0)}
            stroke="#334155"
            strokeWidth="1"
          />
          <line
            x1={toSvgX(0)}
            y1={MARGIN.top}
            x2={toSvgX(0)}
            y2={PLOT_H - MARGIN.bottom}
            stroke="#334155"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Loss surface L(w) = 0.5 * A * w^2 */}
          <path d={curveD} fill="none" stroke="#6366f1" strokeWidth="2.5" opacity={0.7} />

          {/* Gradient Descent trajectory (cyan/emerald) */}
          {sim.gradientSteps.map((step, idx) => {
            if (idx === 0) return null;
            const prev = sim.gradientSteps[idx - 1];
            if (!prev) return null;
            return (
              <line
                key={`gd-line-${idx}`}
                x1={toSvgX(prev.w)}
                y1={toSvgY(prev.loss)}
                x2={toSvgX(step.w)}
                y2={toSvgY(step.loss)}
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
            );
          })}
          {sim.gradientSteps.map((step, idx) => (
            <circle
              key={`gd-pt-${idx}`}
              cx={toSvgX(step.w)}
              cy={toSvgY(step.loss)}
              r={idx === 0 ? 5 : 3.5}
              fill="#10b981"
              stroke="#064e3b"
              strokeWidth="1.5"
            />
          ))}

          {/* Newton-Raphson 1-step leap (magenta/purple) */}
          {sim.newtonSteps.length >= 2 && (
            <>
              <line
                x1={toSvgX(sim.newtonSteps[0]?.w ?? 0)}
                y1={toSvgY(sim.newtonSteps[0]?.loss ?? 0)}
                x2={toSvgX(sim.newtonSteps[1]?.w ?? 0)}
                y2={toSvgY(sim.newtonSteps[1]?.loss ?? 0)}
                stroke="#c084fc"
                strokeWidth="2.5"
              />
              <circle
                cx={toSvgX(sim.newtonSteps[1]?.w ?? 0)}
                cy={toSvgY(sim.newtonSteps[1]?.loss ?? 0)}
                r="6"
                fill="#c084fc"
                stroke="#581c87"
                strokeWidth="2"
              />
            </>
          )}

          {/* Axes labels */}
          <text
            x={PLOT_W - MARGIN.right}
            y={toSvgY(0) + 16}
            fill="#94a3b8"
            fontSize="10"
            textAnchor="end"
          >
            w (Ağırlık / Parametre)
          </text>
          <text
            x={MARGIN.left + 5}
            y={MARGIN.top - 8}
            fill="#94a3b8"
            fontSize="10"
            textAnchor="start"
          >
            Kayıp L(w)
          </text>
          <text
            x={toSvgX(0)}
            y={toSvgY(0) + 14}
            fill="#a78bfa"
            fontSize="9"
            textAnchor="middle"
          >
            w* = 0 (Optimum)
          </text>
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 border-t border-slate-800/80 pt-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-6 rounded bg-indigo-500 opacity-80" />
            <span className="text-slate-300">
              {isTr ? 'Kayıp Yüzeyi L(w) = ½ A w²' : 'Loss Surface L(w) = ½ A w²'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-purple-400 border border-purple-200" />
            <span className="font-semibold text-purple-300">
              {isTr ? 'Newton-Raphson (1 Adımda Sıçrama)' : 'Newton-Raphson (1-Step Jump)'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="text-emerald-300">
              {isTr ? 'Gradyan İnişi (GD - Kademeli)' : 'Gradient Descent (GD - Stepwise)'}
            </span>
          </div>
        </div>
      </div>

      {/* Comparison Metrics */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-purple-500/20 bg-purple-950/20 p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-purple-300">
            <span>{isTr ? 'Newton-Raphson (2. Mertebe)' : 'Newton-Raphson (2nd-Order)'}</span>
            <span className="rounded bg-purple-500/30 px-2 py-0.5 font-mono text-[11px] text-purple-200">
              {isTr ? '1. Adımda Hedefte' : 'Exact at Step 1'}
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between font-mono text-sm">
            <span className="text-slate-400">w₁ = {(sim.newtonSteps[1]?.w ?? 0).toFixed(4)}</span>
            <span className="text-emerald-400">Kayıp = {(sim.newtonSteps[1]?.loss ?? 0).toFixed(4)}</span>
          </div>
          <p className="mt-1 text-[11px] text-purple-200/70">
            Δw = - f&apos;(w) / f&apos;&apos;(w) formülü eğriliği tam telafi eder.
          </p>
        </div>

        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-300">
            <span>{isTr ? 'Gradyan İnişi (1. Mertebe)' : 'Gradient Descent (1st-Order)'}</span>
            <span className="rounded bg-emerald-500/30 px-2 py-0.5 font-mono text-[11px] text-emerald-200">
              {isTr ? '6 Adım Sonrası' : 'After 6 Steps'}
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between font-mono text-sm">
            <span className="text-slate-400">w₆ = {(gdFinal?.w ?? 0).toFixed(4)}</span>
            <span className="text-amber-300">Kayıp = {(gdFinal?.loss ?? 0).toFixed(4)}</span>
          </div>
          <p className="mt-1 text-[11px] text-emerald-200/70">
            Sabit η ile eğriliğe uyarlanamaz; vadi boyunca adım adım yaklaşır.
          </p>
        </div>
      </div>

      <footer className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs leading-relaxed text-slate-300">
        <strong className="text-purple-300">
          {isTr ? 'Matematiksel Çıkarım: ' : 'Mathematical Takeaway: '}
        </strong>
        {isTr ? sim.explanationTr : sim.explanationEn}
      </footer>
    </section>
  );
}
