'use client';

import React, { useState, useMemo } from 'react';
import type { LHopitalApproachingValue, LHopitalModelId, LHopitalStep, Point2D } from '@calculus/math-core';
import {
  evaluateLHopital,
  evaluateLHopitalFunctions,
  getLHopitalModelMeta,
  LHOPITAL_MODELS,
} from '@calculus/math-core';

type LHopitalStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 580;
const PLOT_HEIGHT = 380;
const MARGIN = { top: 30, right: 35, bottom: 45, left: 65 };

export function LHopitalStudio({ locale }: LHopitalStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<LHopitalModelId>('sine-over-x');
  const meta = getLHopitalModelMeta(modelId);

  const [domainMin, setDomainMin] = useState<number>(meta.defaultDomainMin);
  const [domainMax, setDomainMax] = useState<number>(meta.defaultDomainMax);
  const [deltaX, setDeltaX] = useState<number>(0.05);

  const handleModelChange = (newId: LHopitalModelId) => {
    setModelId(newId);
    const newMeta = getLHopitalModelMeta(newId);
    setDomainMin(newMeta.defaultDomainMin);
    setDomainMax(newMeta.defaultDomainMax);
    setDeltaX(0.05);
  };

  const handleReset = () => {
    setDomainMin(meta.defaultDomainMin);
    setDomainMax(meta.defaultDomainMax);
    setDeltaX(0.05);
  };

  // Math evaluation
  const evalResult = useMemo(() => {
    return evaluateLHopital(modelId, domainMin, domainMax);
  }, [modelId, domainMin, domainMax]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // Center limit point (numeric)
  const centerPoint = meta.limitPoint === 'inf' ? 5.0 : meta.limitPoint;
  const probeX = centerPoint + deltaX;

  const probeEval = useMemo(() => {
    return evaluateLHopitalFunctions(modelId, probeX);
  }, [modelId, probeX]);

  const probeQuotient = Math.abs(probeEval.gx) < 1e-12
    ? Infinity
    : probeEval.fx / probeEval.gx;

  // Coordinate scales
  const { xScale, yScale, plotYMin, plotYMax } = useMemo(() => {
    const pXMin = domainMin;
    const pXMax = domainMax;

    let pYMin = meta.yMin;
    let pYMax = meta.yMax;

    if (currentEval) {
      const yValues: number[] = [];
      for (const pt of currentEval.numeratorCurve) {
        if (Number.isFinite(pt.y)) yValues.push(pt.y);
      }
      for (const pt of currentEval.denominatorCurve) {
        if (Number.isFinite(pt.y)) yValues.push(pt.y);
      }
      for (const pt of currentEval.quotientCurve) {
        if (Number.isFinite(pt.y)) yValues.push(pt.y);
      }
      if (yValues.length > 0) {
        const minY = Math.min(...yValues);
        const maxY = Math.max(...yValues);
        const pad = Math.max((maxY - minY) * 0.15, 0.5);
        pYMin = Math.max(-10, minY - pad);
        pYMax = Math.min(25, maxY + pad);
      }
    }

    const innerWidth = PLOT_WIDTH - MARGIN.left - MARGIN.right;
    const innerHeight = PLOT_HEIGHT - MARGIN.top - MARGIN.bottom;

    const toSvgX = (x: number) =>
      MARGIN.left + ((x - pXMin) / (pXMax - pXMin)) * innerWidth;

    const toSvgY = (y: number) =>
      MARGIN.top + innerHeight - ((y - pYMin) / (pYMax - pYMin)) * innerHeight;

    return {
      xScale: toSvgX,
      yScale: toSvgY,
      plotXMin: pXMin,
      plotXMax: pXMax,
      plotYMin: pYMin,
      plotYMax: pYMax,
    };
  }, [currentEval, domainMin, domainMax, meta]);

  // Curve paths
  const numPathD = useMemo(() => {
    if (!currentEval || currentEval.numeratorCurve.length === 0) return '';
    return currentEval.numeratorCurve
      .map((pt: Point2D, i: number) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, xScale, yScale]);

  const denPathD = useMemo(() => {
    if (!currentEval || currentEval.denominatorCurve.length === 0) return '';
    return currentEval.denominatorCurve
      .map((pt: Point2D, i: number) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, xScale, yScale]);

  const quotPathD = useMemo(() => {
    if (!currentEval || currentEval.quotientCurve.length === 0) return '';
    return currentEval.quotientCurve
      .map((pt: Point2D, i: number) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, xScale, yScale]);

  // Axis grid ticks
  const xTicks = useMemo(() => {
    const ticks: number[] = [];
    const count = 6;
    const step = (domainMax - domainMin) / count;
    for (let i = 0; i <= count; i++) {
      ticks.push(domainMin + i * step);
    }
    return ticks;
  }, [domainMin, domainMax]);

  const yTicks = useMemo(() => {
    const ticks: number[] = [];
    const count = 5;
    const step = (plotYMax - plotYMin) / count;
    for (let i = 0; i <= count; i++) {
      ticks.push(plotYMin + i * step);
    }
    return ticks;
  }, [plotYMin, plotYMax]);

  return (
    <section
      className="lhopital-studio-section rounded-2xl border border-slate-700/60 bg-slate-900/80 p-5 shadow-2xl backdrop-blur-md"
      aria-labelledby="lhopital-studio-title"
    >
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
        <div>
          <span className="source-tag">
            {isTr ? "İNTERAKTİF L'HÔPİTAL VE BELİRSİZLİK STÜDYOSU" : "INTERACTIVE L'HÔPITAL & INDETERMINACY STUDIO"}
          </span>
          <h2 id="lhopital-studio-title" className="text-xl font-bold text-white">
            {isTr
              ? "0/0, ∞/∞ Belirsizlikleri ve Ardışık L'Hôpital Analizörü"
              : "0/0, ∞/∞ Indeterminate Forms & Sequential L'Hôpital Analyzer"}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            {isTr
              ? "Pay f(x) ve payda g(x) sıfıra giderken teğet eğim oranlarının (f'/g') asıl limiti nasıl belirlediğini canlı olarak inceleyin."
              : "Watch how the ratio of tangent slopes (f'/g') reveals the exact limit as both numerator f(x) and denominator g(x) vanish to zero."}
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-slate-600 bg-slate-800/90 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-sky-400 hover:text-white transition"
        >
          {isTr ? 'Varsayılanlara Sıfırla' : 'Reset to Defaults'}
        </button>
      </header>

      {/* Model Selector Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {LHOPITAL_MODELS.map((m) => {
          const isSelected = m.id === modelId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleModelChange(m.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                isSelected
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {isTr ? m.nameTr : m.nameEn}
            </button>
          );
        })}
      </div>

      {/* Formula & Meta Banner */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-sky-400 font-mono text-sm">
            {meta.limitExpressionLatex}
          </span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300">
            {isTr ? 'Limit Noktası:' : 'Limit Point:'}{' '}
            <strong className="text-white font-mono">{meta.limitPoint}</strong>
          </span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300">
            {isTr ? 'Beklenen Limit:' : 'Expected Limit:'}{' '}
            <strong className="text-emerald-400 font-mono">
              {meta.expectedLimit === 'inf' ? '∞ (Sonsuz)' : meta.expectedLimit}
            </strong>
          </span>
        </div>
        <div>
          <span
            className={`inline-block rounded px-2 py-0.5 font-bold text-[11px] ${
              meta.isLHopitalApplicable
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
            }`}
          >
            {meta.isLHopitalApplicable
              ? isTr
                ? "L'Hôpital Uygulanabilir (0/0 veya ∞/∞)"
                : "L'Hôpital Applicable (0/0 or ∞/∞)"
              : isTr
                ? "L'HÔPİTAL UYGULANAMAZ (Belirsizlik Yok!)"
                : "L'HÔPİTAL INVALID (Not Indeterminate!)"}
          </span>
        </div>
      </div>

      {/* Studio Layout Grid */}
      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: SVG Canvas & Table */}
        <div className="space-y-4 lg:col-span-8">
          {/* Main SVG Plot */}
          <div className="relative overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 p-2 shadow-inner">
            <svg
              viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
              className="w-full h-auto select-none"
              role="img"
              aria-label={
                isTr
                  ? "Pay, Payda ve Bölüm Fonksiyonu Grafiği"
                  : "Numerator, Denominator and Quotient Plot"
              }
            >
              <defs>
                <clipPath id="lhopital-plot-clip">
                  <rect
                    x={MARGIN.left}
                    y={MARGIN.top}
                    width={PLOT_WIDTH - MARGIN.left - MARGIN.right}
                    height={PLOT_HEIGHT - MARGIN.top - MARGIN.bottom}
                  />
                </clipPath>
              </defs>

              {/* Grid Lines */}
              {xTicks.map((xVal, idx) => (
                <line
                  key={`xtick-${idx}`}
                  x1={xScale(xVal)}
                  y1={MARGIN.top}
                  x2={xScale(xVal)}
                  y2={PLOT_HEIGHT - MARGIN.bottom}
                  stroke="#1e293b"
                  strokeWidth="1"
                />
              ))}
              {yTicks.map((yVal, idx) => (
                <line
                  key={`ytick-${idx}`}
                  x1={MARGIN.left}
                  y1={yScale(yVal)}
                  x2={PLOT_WIDTH - MARGIN.right}
                  y2={yScale(yVal)}
                  stroke="#1e293b"
                  strokeWidth="1"
                />
              ))}

              {/* Zero Axes */}
              {plotYMin <= 0 && plotYMax >= 0 && (
                <line
                  x1={MARGIN.left}
                  y1={yScale(0)}
                  x2={PLOT_WIDTH - MARGIN.right}
                  y2={yScale(0)}
                  stroke="#475569"
                  strokeWidth="1.5"
                />
              )}
              {domainMin <= 0 && domainMax >= 0 && (
                <line
                  x1={xScale(0)}
                  y1={MARGIN.top}
                  x2={xScale(0)}
                  y2={PLOT_HEIGHT - MARGIN.bottom}
                  stroke="#475569"
                  strokeWidth="1.5"
                />
              )}

              {/* Clipped Plot Curves */}
              <g clipPath="url(#lhopital-plot-clip)">
                {/* Denominator g(x) (violet dash) */}
                <path
                  d={denPathD}
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  opacity={0.75}
                />

                {/* Numerator f(x) (cyan dash) */}
                <path
                  d={numPathD}
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  opacity={0.75}
                />

                {/* Quotient f(x)/g(x) (solid amber) */}
                <path
                  d={quotPathD}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="3"
                />

                {/* Probe on Quotient Curve */}
                {Number.isFinite(probeQuotient) && (
                  <circle
                    cx={xScale(probeX)}
                    cy={yScale(probeQuotient)}
                    r="6"
                    fill="#fbbf24"
                    stroke="#78350f"
                    strokeWidth="2"
                  />
                )}

                {/* Target limit hole at limit point if numeric */}
                {typeof meta.expectedLimit === 'number' && typeof meta.limitPoint === 'number' && (
                  <g>
                    <circle
                      cx={xScale(meta.limitPoint)}
                      cy={yScale(meta.expectedLimit)}
                      r="6"
                      fill="#0f172a"
                      stroke="#10b981"
                      strokeWidth="2.5"
                    />
                    <text
                      x={xScale(meta.limitPoint)}
                      y={yScale(meta.expectedLimit) - 10}
                      textAnchor="middle"
                      fill="#10b981"
                      fontSize="10"
                      fontWeight="bold"
                    >
                      L = {meta.expectedLimit}
                    </text>
                  </g>
                )}
              </g>

              {/* Axis labels */}
              <text x={PLOT_WIDTH - MARGIN.right} y={yScale(0) + 16} textAnchor="end" fill="#94a3b8" fontSize="10">
                x
              </text>
              <text x={MARGIN.left - 8} y={MARGIN.top + 10} textAnchor="end" fill="#94a3b8" fontSize="10">
                y
              </text>
            </svg>

            {/* Bottom Graphic Legend */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-4 rounded bg-cyan-400 inline-block" />
                <span className="text-cyan-200">Pay f(x)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-4 rounded bg-purple-400 inline-block" />
                <span className="text-purple-200">Payda g(x)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-5 rounded bg-yellow-400 inline-block" />
                <span className="font-semibold text-yellow-300">Bölüm f(x)/g(x)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full border-2 border-emerald-400 bg-slate-950 inline-block" />
                <span className="text-emerald-300">{isTr ? 'Hedef Limit Noktası' : 'Target Limit Point'}</span>
              </span>
            </div>
          </div>

          {/* Numerical Approaches Table */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950 p-4">
            <h3 className="text-sm font-bold text-slate-200">
              {isTr
                ? "Sayısal Limit Yaklaşım Tablosu (x → a)"
                : "Numerical Limit Approximation Table (x → a)"}
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs font-mono text-slate-300">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-2">|Δx|</th>
                    <th className="pb-2">x</th>
                    <th className="pb-2">Pay f(x)</th>
                    <th className="pb-2">Payda g(x)</th>
                    <th className="pb-2">Bölüm f(x)/g(x)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {currentEval?.rightApproaches.map((row: LHopitalApproachingValue, idx: number) => (
                    <tr key={`appr-${idx}`}>
                      <td className="py-2 text-slate-400">{row.delta}</td>
                      <td className="py-2 font-semibold text-slate-200">{row.x.toFixed(4)}</td>
                      <td className="py-2 text-cyan-300">{row.numeratorVal.toFixed(6)}</td>
                      <td className="py-2 text-purple-300">{row.denominatorVal.toFixed(6)}</td>
                      <td className="py-2">
                        <span className="rounded bg-yellow-500/20 px-1.5 py-0.5 font-bold text-yellow-300">
                          {Number.isFinite(row.quotientVal) ? row.quotientVal.toFixed(6) : '∞'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Controls & Step-by-Step Chain */}
        <div className="space-y-4 lg:col-span-4">
          {/* Delta Zoom Controls */}
          <div className="rounded-xl border border-slate-700/70 bg-slate-800/40 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {isTr ? 'Limit Yaklaşım Mesafesi (Δx)' : 'Limit Proximity (Δx)'}
            </h3>

            <div className="mt-3 space-y-3">
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <label htmlFor="lhopital-delta-slider" className="text-slate-300">
                    {isTr ? 'Uzaklık (x - a):' : 'Offset (x - a):'}
                  </label>
                  <span className="font-mono text-yellow-400">Δx = {deltaX.toFixed(4)}</span>
                </div>
                <input
                  id="lhopital-delta-slider"
                  type="range"
                  min="0.0005"
                  max="0.5"
                  step="0.001"
                  value={deltaX}
                  onChange={(e) => setDeltaX(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-yellow-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <label htmlFor="domain-min-slider" className="text-slate-300">
                    {isTr ? 'Aralık Başlangıcı (x_min):' : 'Domain Min (x_min):'}
                  </label>
                  <span className="font-mono text-sky-300">{domainMin.toFixed(2)}</span>
                </div>
                <input
                  id="domain-min-slider"
                  type="range"
                  min={meta.defaultDomainMin - 2.0}
                  max={domainMax - 1.0}
                  step={meta.step}
                  value={domainMin}
                  onChange={(e) => setDomainMin(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-sky-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Dynamic Probe Readout */}
          <div className="rounded-xl border border-yellow-500/30 bg-slate-900/90 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-yellow-300">
              {isTr ? 'Seçili Noktada Değerler' : 'Values at Current Probe'}
            </h3>
            <div className="mt-2 space-y-2 font-mono text-xs">
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">x:</span>
                <span className="text-slate-200">{probeX.toFixed(4)}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-cyan-400">f(x) (Pay):</span>
                <span className="text-cyan-200">{probeEval.fx.toFixed(6)}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-purple-400">g(x) (Payda):</span>
                <span className="text-purple-200">{probeEval.gx.toFixed(6)}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-yellow-400 font-bold">f(x) / g(x):</span>
                <span className="text-yellow-300 font-bold">
                  {Number.isFinite(probeQuotient) ? probeQuotient.toFixed(6) : 'Tanımsız'}
                </span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-emerald-400">f&apos;(x) / g&apos;(x):</span>
                <span className="text-emerald-300 font-semibold">
                  {Math.abs(probeEval.gPrime) < 1e-6
                    ? '0/0'
                    : (probeEval.fPrime / probeEval.gPrime).toFixed(6)}
                </span>
              </div>
            </div>
          </div>

          {/* Step-by-Step L'Hopital Chain Card */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950 p-4">
            <h3 className="text-sm font-bold text-slate-200">
              {isTr ? "L'Hôpital Türev Zinciri" : "L'Hôpital Step-by-Step Chain"}
            </h3>

            {/* Invalid Trap Warning Banner */}
            {!meta.isLHopitalApplicable && (
              <div className="mt-3 rounded-lg border border-rose-500/40 bg-rose-950/30 p-2.5 text-xs text-rose-200">
                <strong>{isTr ? 'DİKKAT: ' : 'WARNING: '}</strong>
                {isTr
                  ? "Bu modelde x = 0 için f(0)/g(0) = 1/1 = 1'dir. Belirsizlik OLMADIĞI için L'Hôpital uygulanamaz! Türev alıp 1/2 demek matematiksel bir hatadır."
                  : "For this model at x = 0, f(0)/g(0) = 1/1 = 1. Since it is NOT indeterminate, L'Hôpital DOES NOT APPLY! Differentiating to 1/2 is an error."}
              </div>
            )}

            <div className="mt-3 space-y-2 text-xs">
              {currentEval?.steps.map((st: LHopitalStep) => {
                const isIndet = st.indeterminateType !== 'determinate-not-applicable';
                return (
                  <div
                    key={`step-${st.order}`}
                    className={`rounded-lg border p-2.5 ${
                      isIndet
                        ? 'border-amber-500/30 bg-amber-950/20'
                        : 'border-emerald-500/30 bg-emerald-950/20'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono font-semibold">
                      <span className="text-slate-200">
                        {st.order === 0
                          ? isTr ? '0. Orijinal Form:' : '0. Original Form:'
                          : `${st.order}. Türev Oranı:`}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${
                          isIndet ? 'bg-amber-500/30 text-amber-300' : 'bg-emerald-500/30 text-emerald-300'
                        }`}
                      >
                        {st.indeterminateType === '0/0'
                          ? '0 / 0'
                          : st.indeterminateType === 'inf/inf'
                            ? '∞ / ∞'
                            : isTr
                              ? 'Belirlendi (Limit)'
                              : 'Determinate'}
                      </span>
                    </div>

                    <div className="mt-1.5 font-mono text-slate-300">
                      <span>({st.numeratorExprLatex}) / ({st.denominatorExprLatex})</span>
                    </div>

                    <p className="mt-1 text-[11px] text-slate-300">
                      {isTr ? st.stepExplanationTr : st.stepExplanationEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
