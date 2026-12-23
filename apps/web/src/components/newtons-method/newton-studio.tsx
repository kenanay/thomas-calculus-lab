'use client';

import React, { useMemo, useState } from 'react';
import type { NewtonModelId } from '@calculus/math-core';
import { NEWTON_MODELS, evaluateNewtonsMethod } from '@calculus/math-core';

type NewtonStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 540;
const PLOT_HEIGHT = 340;
const MARGIN = { top: 25, right: 30, bottom: 40, left: 45 };

export function NewtonStudio({ locale }: NewtonStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<NewtonModelId>('square-root-two');
  const meta = NEWTON_MODELS.find((m) => m.id === modelId) ?? NEWTON_MODELS[0]!;

  const [x0, setX0] = useState<number>(meta.defaultX0);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const evalResult = useMemo(() => {
    return evaluateNewtonsMethod(modelId, x0, 8, 1e-12);
  }, [modelId, x0]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  const handleModelChange = (newId: NewtonModelId) => {
    setModelId(newId);
    const newMeta = NEWTON_MODELS.find((m) => m.id === newId) ?? NEWTON_MODELS[0]!;
    setX0(newMeta.defaultX0);
    setActiveStepIndex(0);
  };

  const handleReset = () => {
    setX0(meta.defaultX0);
    setActiveStepIndex(0);
  };

  const totalSteps = currentEval?.steps.length ?? 0;
  const currentStep = currentEval?.steps[activeStepIndex] ?? currentEval?.steps[0];

  // Coordinates mapping
  const { xScale, yScale, xDomainMax, yDomainMax } = useMemo(() => {
    const dMin = meta.domainMin;
    const dMax = meta.domainMax;

    let yMin = -4;
    let yMax = 6;
    if (currentEval && currentEval.curve.length > 0) {
      let cMin = Infinity;
      let cMax = -Infinity;
      for (const pt of currentEval.curve) {
        if (pt.y < cMin) cMin = pt.y;
        if (pt.y > cMax) cMax = pt.y;
      }
      const pad = (cMax - cMin) * 0.15 || 2;
      yMin = Math.max(-12, cMin - pad);
      yMax = Math.min(12, cMax + pad);
    }

    const plotW = PLOT_WIDTH - MARGIN.left - MARGIN.right;
    const plotH = PLOT_HEIGHT - MARGIN.top - MARGIN.bottom;

    const xs = (x: number) => {
      const clamped = Math.max(dMin, Math.min(dMax, x));
      return MARGIN.left + ((clamped - dMin) / (dMax - dMin)) * plotW;
    };

    const ys = (y: number) => {
      const clamped = Math.max(yMin, Math.min(yMax, y));
      return MARGIN.top + (1 - (clamped - yMin) / (yMax - yMin)) * plotH;
    };

    return {
      xScale: xs,
      yScale: ys,
      xDomainMin: dMin,
      xDomainMax: dMax,
      yDomainMin: yMin,
      yDomainMax: yMax,
    };
  }, [meta, currentEval]);

  // Curve path generator
  const curvePathD = useMemo(() => {
    if (!currentEval || currentEval.curve.length === 0) return '';
    return currentEval.curve
      .map((pt, i) => {
        const sx = xScale(pt.x);
        const sy = yScale(pt.y);
        return `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(' ');
  }, [currentEval, xScale, yScale]);

  const xAxisY = yScale(0);
  const yAxisX = xScale(0);

  return (
    <section
      className="newtons-method-studio-section newton-studio-section rounded-2xl border border-slate-700/60 bg-slate-900/80 p-5 shadow-2xl backdrop-blur-md"
      aria-labelledby="newton-studio-title"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/60 pb-4">
        <div>
          <span className="source-tag text-xs font-bold text-amber-400">
            {isTr ? 'İNTERAKTİF TEĞET & KÖK ATÖLYESİ' : 'INTERACTIVE TANGENT & ROOT STUDIO'}
          </span>
          <h3 id="newton-studio-title" className="text-xl font-bold text-slate-100">
            {isTr ? meta.nameTr : meta.nameEn}
          </h3>
          <p className="text-xs text-slate-300">
            {isTr ? meta.descriptionTr : meta.descriptionEn}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-all hover:bg-slate-700"
            onClick={handleReset}
          >
            {isTr ? 'Varsayılanlara Sıfırla' : 'Reset to Default'}
          </button>
        </div>
      </div>

      {/* Model Selection Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {NEWTON_MODELS.map((m) => {
          const isSelected = m.id === modelId;
          return (
            <button
              key={m.id}
              type="button"
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                isSelected
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200 shadow-md'
                  : 'border-slate-800 bg-slate-800/40 text-slate-300 hover:border-slate-700'
              }`}
              onClick={() => handleModelChange(m.id)}
            >
              {isTr ? m.nameTr : m.nameEn}
            </button>
          );
        })}
      </div>

      {/* Main Studio Visualizer Grid */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: SVG Dynamic Plot (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-700/60 bg-slate-950/60 p-4 flex flex-col items-center">
          <div className="w-full flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {isTr ? 'Canlı Teğet & Kök İterasyonu' : 'Live Tangent & Root Iteration'}
            </span>
            <span className="font-mono text-xs text-amber-400 font-semibold">
              {meta.equationLatex}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
            className="w-full h-auto max-h-[360px] overflow-visible select-none"
            role="img"
            aria-label={isTr ? 'Newton yöntemi teğet adımları grafiği' : 'Newton method tangent steps plot'}
          >
            {/* Grid & Axis Lines */}
            <line
              x1={MARGIN.left}
              y1={xAxisY}
              x2={PLOT_WIDTH - MARGIN.right}
              y2={xAxisY}
              stroke="#475569"
              strokeWidth="1.5"
            />
            {yAxisX >= MARGIN.left && yAxisX <= PLOT_WIDTH - MARGIN.right && (
              <line
                x1={yAxisX}
                y1={MARGIN.top}
                x2={yAxisX}
                y2={PLOT_HEIGHT - MARGIN.bottom}
                stroke="#475569"
                strokeWidth="1.5"
              />
            )}

            {/* Function Curve */}
            <path
              d={curvePathD}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Exact Root Marker (if exists) */}
            {meta.exactRoot !== undefined && (
              <g>
                <circle
                  cx={xScale(meta.exactRoot)}
                  cy={yScale(0)}
                  r="5"
                  fill="#10b981"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <text
                  x={xScale(meta.exactRoot)}
                  y={yScale(0) + 28}
                  fill="#34d399"
                  fontSize="10"
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  kök ≈ {meta.exactRoot.toFixed(3)}
                </text>
              </g>
            )}

            {/* Current Step Tangent Line and Projection */}
            {currentStep && Number.isFinite(currentStep.xNext) && (
              <g>
                {/* Tangent line from (xCurrent, fCurrent) to (xNext, 0) */}
                <line
                  x1={xScale(currentStep.xCurrent)}
                  y1={yScale(currentStep.fCurrent)}
                  x2={xScale(currentStep.xNext)}
                  y2={yScale(0)}
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                />

                {/* Vertical projection line from (xNext, 0) to (xNext, f(xNext)) */}
                <line
                  x1={xScale(currentStep.xNext)}
                  y1={yScale(0)}
                  x2={xScale(currentStep.xNext)}
                  y2={yScale(
                    currentEval?.steps[activeStepIndex + 1]?.fCurrent ?? 0
                  )}
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />

                {/* Point on curve: (xCurrent, fCurrent) */}
                <circle
                  cx={xScale(currentStep.xCurrent)}
                  cy={yScale(currentStep.fCurrent)}
                  r="6"
                  fill="#f59e0b"
                  stroke="#ffffff"
                  strokeWidth="2"
                />

                {/* Intercept point on x-axis: (xNext, 0) */}
                <circle
                  cx={xScale(currentStep.xNext)}
                  cy={yScale(0)}
                  r="5"
                  fill="#ec4899"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />

                {/* Labels */}
                <text
                  x={xScale(currentStep.xCurrent)}
                  y={yScale(currentStep.fCurrent) - 10}
                  fill="#fbbf24"
                  fontSize="11"
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  (x{currentStep.stepIndex}, f(x{currentStep.stepIndex}))
                </text>
                <text
                  x={xScale(currentStep.xNext)}
                  y={yScale(0) - 8}
                  fill="#f472b6"
                  fontSize="11"
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  x{currentStep.stepIndex + 1} = {currentStep.xNext.toFixed(4)}
                </text>
              </g>
            )}

            {/* Zero point label */}
            <text
              x={xScale(xDomainMax) - 5}
              y={xAxisY - 6}
              fill="#94a3b8"
              fontSize="10"
              textAnchor="end"
              fontFamily="monospace"
            >
              x
            </text>
            <text
              x={MARGIN.left + 8}
              y={yScale(yDomainMax) + 12}
              fill="#94a3b8"
              fontSize="10"
              fontFamily="monospace"
            >
              y = f(x)
            </text>
          </svg>

          {/* Stepper Navigation Buttons */}
          <div className="w-full flex items-center justify-between gap-2 mt-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              disabled={activeStepIndex === 0}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-700"
              onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
            >
              {isTr ? '◀ Önceki Adım' : '◀ Prev Step'}
            </button>

            <span className="font-mono text-xs text-amber-300 font-bold">
              {isTr ? `Adım ${activeStepIndex + 1} / ${totalSteps}` : `Step ${activeStepIndex + 1} of ${totalSteps}`}
            </span>

            <button
              type="button"
              disabled={activeStepIndex >= totalSteps - 1}
              className="rounded-lg border border-amber-500/40 bg-amber-500/20 px-3 py-1.5 text-xs font-bold text-amber-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-amber-500/30"
              onClick={() => setActiveStepIndex((prev) => Math.min(totalSteps - 1, prev + 1))}
            >
              {isTr ? 'Sonraki Adım ▶' : 'Next Step ▶'}
            </button>
          </div>
        </div>

        {/* Right: Controls & Iteration Table (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Controls Card */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-950/60 p-4">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="initial-x-slider" className="text-xs font-bold text-slate-300">
                {isTr ? 'Başlangıç Tahmini x₀:' : 'Initial Guess x₀:'}
              </label>
              <span className="font-mono text-sm font-bold text-amber-400">
                x₀ = {x0.toFixed(2)}
              </span>
            </div>

            <input
              id="initial-x-slider"
              type="range"
              min={meta.domainMin + 0.1}
              max={meta.domainMax - 0.1}
              step={0.05}
              value={x0}
              className="w-full accent-amber-500 cursor-pointer"
              onChange={(e) => {
                setX0(Number.parseFloat(e.target.value));
                setActiveStepIndex(0);
              }}
            />

            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>{meta.domainMin.toFixed(1)}</span>
              <span>{meta.domainMax.toFixed(1)}</span>
            </div>
          </div>

          {/* Status & Convergence Banner */}
          {currentEval && (
            <div
              className={`rounded-xl border p-4 text-xs ${
                currentEval.status === 'converged'
                  ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                  : currentEval.status === 'cycle-detected'
                    ? 'border-amber-500/40 bg-amber-950/30 text-amber-200'
                    : currentEval.status === 'horizontal-tangent'
                      ? 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                      : 'border-sky-500/40 bg-sky-950/30 text-sky-200'
              }`}
            >
              <div className="flex items-center gap-2 font-bold mb-1">
                <span>
                  {currentEval.status === 'converged'
                    ? '✓'
                    : currentEval.status === 'cycle-detected'
                      ? '⚠'
                      : currentEval.status === 'horizontal-tangent'
                        ? '✖'
                        : 'ℹ'}
                </span>
                <span>{isTr ? currentEval.statusMessageTr : currentEval.statusMessageEn}</span>
              </div>
              <p className="font-mono text-[11px] opacity-90">
                {isTr ? 'Tahmini Kök:' : 'Estimated Root:'} {currentEval.rootEstimate.toFixed(8)} | f(x) = {currentEval.finalF.toExponential(4)}
              </p>
            </div>
          )}

          {/* Iteration History Table */}
          {currentEval && (
            <div className="rounded-xl border border-slate-700/60 bg-slate-950/60 p-3 flex-1 flex flex-col">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 block">
                {isTr ? 'Kalkülüs Newton İterasyon Tablosu' : 'Kalkülüs Newton Iteration Table'}
              </span>

              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-800/80 text-[10px] uppercase text-slate-400 font-semibold">
                    <tr>
                      <th className="px-2 py-1.5">n</th>
                      <th className="px-2 py-1.5">x_n</th>
                      <th className="px-2 py-1.5">f(x_n)</th>
                      <th className="px-2 py-1.5">{"f'(x_n)"}</th>
                      <th className="px-2 py-1.5 text-amber-300">x_{'{n+1}'}</th>
                      <th className="px-2 py-1.5">Hata |Δx|</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                    {currentEval.steps.map((st, idx) => {
                      const isActive = idx === activeStepIndex;
                      return (
                        <tr
                          key={st.stepIndex}
                          className={`cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-amber-500/20 font-bold text-amber-200'
                              : 'hover:bg-slate-800/30'
                          }`}
                          onClick={() => setActiveStepIndex(idx)}
                        >
                          <td className="px-2 py-1.5 text-slate-400">{st.stepIndex}</td>
                          <td className="px-2 py-1.5">{st.xCurrent.toFixed(6)}</td>
                          <td className="px-2 py-1.5">{st.fCurrent.toFixed(4)}</td>
                          <td className="px-2 py-1.5">{st.fPrimeCurrent.toFixed(4)}</td>
                          <td className="px-2 py-1.5 text-amber-300">
                            {Number.isFinite(st.xNext) ? st.xNext.toFixed(6) : 'Tanımsız'}
                          </td>
                          <td className="px-2 py-1.5 text-slate-400">
                            {Number.isFinite(st.error) ? st.error.toExponential(2) : '-'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
