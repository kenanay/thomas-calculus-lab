'use client';

import React, { useState, useMemo } from 'react';
import type { ConcavityModelId } from '@calculus/math-core';
import {
  evaluateConcavity,
  evaluateConcavityFunction,
  getConcavityModelMeta,
  CONCAVITY_MODELS,
} from '@calculus/math-core';

type ConcavityStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 580;
const PLOT_HEIGHT = 400;
const MARGIN = { top: 30, right: 35, bottom: 45, left: 65 };

export function ConcavityStudio({ locale }: ConcavityStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<ConcavityModelId>('quartic-w');
  const meta = getConcavityModelMeta(modelId);

  const [domainMin, setDomainMin] = useState<number>(meta.defaultDomainMin);
  const [domainMax, setDomainMax] = useState<number>(meta.defaultDomainMax);
  const [probeX, setProbeX] = useState<number>(1.5);
  const [showDerivatives, setShowDerivatives] = useState<boolean>(true);

  const handleModelChange = (newId: ConcavityModelId) => {
    setModelId(newId);
    const newMeta = getConcavityModelMeta(newId);
    setDomainMin(newMeta.defaultDomainMin);
    setDomainMax(newMeta.defaultDomainMax);
    setProbeX((newMeta.defaultDomainMin + newMeta.defaultDomainMax) / 2);
  };

  const handleReset = () => {
    setDomainMin(meta.defaultDomainMin);
    setDomainMax(meta.defaultDomainMax);
    setProbeX((meta.defaultDomainMin + meta.defaultDomainMax) / 2);
  };

  // Math evaluation
  const evalResult = useMemo(() => {
    return evaluateConcavity(modelId, domainMin, domainMax);
  }, [modelId, domainMin, domainMax]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // Probe evaluation
  const probeEval = useMemo(() => {
    const clampedX = Math.max(domainMin, Math.min(domainMax, probeX));
    return evaluateConcavityFunction(modelId, clampedX);
  }, [modelId, domainMin, domainMax, probeX]);

  // Coordinate scales
  const { xScale, yScale, plotYMin, plotYMax } = useMemo(() => {
    const pXMin = domainMin;
    const pXMax = domainMax;

    let pYMin = meta.yMin;
    let pYMax = meta.yMax;

    if (currentEval) {
      const yValues: number[] = [];
      for (const pt of currentEval.curvePoints) {
        if (Number.isFinite(pt.y)) yValues.push(pt.y);
      }
      for (const cp of currentEval.criticalPoints) {
        if (Number.isFinite(cp.y)) yValues.push(cp.y);
      }
      for (const ip of currentEval.inflectionPoints) {
        if (Number.isFinite(ip.y)) yValues.push(ip.y);
      }
      if (showDerivatives) {
        for (const pt of currentEval.firstDerivativePoints) {
          if (Number.isFinite(pt.y)) yValues.push(pt.y);
        }
        for (const pt of currentEval.secondDerivativePoints) {
          if (Number.isFinite(pt.y)) yValues.push(pt.y);
        }
      }
      if (yValues.length > 0) {
        const minY = Math.min(...yValues);
        const maxY = Math.max(...yValues);
        const pad = Math.max((maxY - minY) * 0.15, 0.5);
        pYMin = minY - pad;
        pYMax = maxY + pad;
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
  }, [currentEval, domainMin, domainMax, meta, showDerivatives]);

  // Curve paths
  const curvePathD = useMemo(() => {
    if (!currentEval || currentEval.curvePoints.length === 0) return '';
    return currentEval.curvePoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, xScale, yScale]);

  const fPrimePathD = useMemo(() => {
    if (!currentEval || !showDerivatives || currentEval.firstDerivativePoints.length === 0) return '';
    return currentEval.firstDerivativePoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, showDerivatives, xScale, yScale]);

  const fDoublePrimePathD = useMemo(() => {
    if (!currentEval || !showDerivatives || currentEval.secondDerivativePoints.length === 0) return '';
    return currentEval.secondDerivativePoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, showDerivatives, xScale, yScale]);

  // Tangent line at probeX
  const tangentLineD = useMemo(() => {
    const m = probeEval.fPrime;
    const x0 = Math.max(domainMin, Math.min(domainMax, probeX));
    const y0 = probeEval.y;
    const dx = (domainMax - domainMin) * 0.18;
    const x1 = x0 - dx;
    const y1 = y0 - m * dx;
    const x2 = x0 + dx;
    const y2 = y0 + m * dx;

    return `M ${xScale(x1).toFixed(1)} ${yScale(y1).toFixed(1)} L ${xScale(x2).toFixed(1)} ${yScale(y2).toFixed(1)}`;
  }, [probeEval, domainMin, domainMax, probeX, xScale, yScale]);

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
      className="concavity-studio-section rounded-2xl border border-slate-700/60 bg-slate-900/80 p-5 shadow-2xl backdrop-blur-md"
      aria-labelledby="concavity-studio-title"
    >
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
        <div>
          <span className="source-tag">
            {isTr ? 'İNTERAKTİF DIŞBÜKEYLİK & TEĞET STÜDYOSU' : 'INTERACTIVE CONCAVITY & TANGENT STUDIO'}
          </span>
          <h2 id="concavity-studio-title" className="text-xl font-bold text-white">
            {isTr
              ? 'Dışbükeylik, Teğet Konumu ve 2. Türev Testi Laboratuvarı'
              : 'Concavity, Tangent Position & Second Derivative Test Lab'}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            {isTr
              ? 'Teğet çizgilerinin eğrinin altında (f\'\' > 0, konkav yukarı) veya üstünde (f\'\' < 0, konkav aşağı) kaldığını gözlemleyin; büküm noktalarını ve Teorem 5 sınıflandırmasını test edin.'
              : 'Observe how tangents lie below the curve (f\'\' > 0, concave up) or above (f\'\' < 0, concave down); inspect inflection points and Theorem 5 classification.'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-slate-600 bg-slate-800/90 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-purple-400 hover:text-white transition"
        >
          {isTr ? 'Varsayılanlara Sıfırla' : 'Reset to Defaults'}
        </button>
      </header>

      {/* Model Selector Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {CONCAVITY_MODELS.map((m) => {
          const isSelected = m.id === modelId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleModelChange(m.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                isSelected
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {isTr ? m.nameTr : m.nameEn}
            </button>
          );
        })}
      </div>

      {/* Formula & Meta Banner */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-purple-400 font-mono">
            {meta.formulaLatex}
          </span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300 font-mono">
            f&apos;(x) = {meta.firstDerivativeLatex}
          </span>
          <span className="text-slate-500">|</span>
          <span className="text-indigo-300 font-mono">
            f&apos;&apos;(x) = {meta.secondDerivativeLatex}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={showDerivatives}
              onChange={(e) => setShowDerivatives(e.target.checked)}
              className="accent-purple-500 rounded"
            />
            <span>{isTr ? "f' ve f'' eğrilerini göster" : "Show f' and f'' curves"}</span>
          </label>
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
                  ? 'Fonksiyon, Teğet ve Dışbükeylik Grafiği'
                  : 'Function, Tangent and Concavity Plot'
              }
            >
              <defs>
                <clipPath id="concavity-plot-clip">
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

              {/* Clipped Plot Elements */}
              <g clipPath="url(#concavity-plot-clip)">
                {/* Optional f'(x) curve (emerald dash) */}
                {showDerivatives && fPrimePathD && (
                  <path
                    d={fPrimePathD}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    opacity={0.65}
                  />
                )}

                {/* Optional f''(x) curve (indigo dash) */}
                {showDerivatives && fDoublePrimePathD && (
                  <path
                    d={fDoublePrimePathD}
                    fill="none"
                    stroke="#818cf8"
                    strokeWidth="1.5"
                    strokeDasharray="2 2"
                    opacity={0.65}
                  />
                )}

                {/* Main Curve f(x) (solid purple) */}
                <path
                  d={curvePathD}
                  fill="none"
                  stroke="#c084fc"
                  strokeWidth="3"
                />

                {/* Tangent line at probe */}
                <path
                  d={tangentLineD}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />

                {/* Probe point on curve */}
                <circle
                  cx={xScale(Math.max(domainMin, Math.min(domainMax, probeX)))}
                  cy={yScale(probeEval.y)}
                  r="6"
                  fill="#fbbf24"
                  stroke="#78350f"
                  strokeWidth="2"
                />
              </g>

              {/* Inflection Points (Diamond badges) */}
              {currentEval?.inflectionPoints.map((ip, idx) => {
                const cx = xScale(ip.x);
                const cy = yScale(ip.y);
                return (
                  <g key={`infl-${idx}`}>
                    {/* Diamond shape */}
                    <polygon
                      points={`${cx},${cy - 8} ${cx + 7},${cy} ${cx},${cy + 8} ${cx - 7},${cy}`}
                      fill="#38bdf8"
                      stroke="#0369a1"
                      strokeWidth="2"
                    />
                    <text
                      x={cx}
                      y={cy - 12}
                      textAnchor="middle"
                      fill="#38bdf8"
                      fontSize="10"
                      fontWeight="bold"
                    >
                      Büküm ({ip.x.toFixed(2)}, {ip.y.toFixed(1)})
                    </text>
                  </g>
                );
              })}

              {/* Critical Points (Circles classified by 2nd Derivative Test) */}
              {currentEval?.criticalPoints.map((cp, idx) => {
                const cx = xScale(cp.x);
                const cy = yScale(cp.y);
                const isMin = cp.testResult === 'local-min';
                const isMax = cp.testResult === 'local-max';
                const color = isMin ? '#34d399' : isMax ? '#fb7185' : '#a855f7';

                return (
                  <g key={`crit-${idx}`}>
                    <circle cx={cx} cy={cy} r="6" fill={color} stroke="#0f172a" strokeWidth="2" />
                    <circle cx={cx} cy={cy} r="10" fill="none" stroke={color} strokeWidth="1" strokeDasharray="2 2" />
                    <text
                      x={cx}
                      y={isMin ? cy + 18 : cy - 14}
                      textAnchor="middle"
                      fill={color}
                      fontSize="10"
                      fontWeight="bold"
                    >
                      {isMin ? 'Yerel Min' : isMax ? 'Yerel Maks' : 'Kararsız'} ({cp.x.toFixed(1)}, {cp.y.toFixed(1)})
                    </text>
                  </g>
                );
              })}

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
                <span className="h-2.5 w-5 rounded bg-purple-400 inline-block" />
                <span className="font-semibold text-purple-200">f(x) Eğrisi</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block" />
                {isTr ? 'Yerel Min (f\'\'>0)' : 'Local Min (f\'\'>0)'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400 inline-block" />
                {isTr ? 'Yerel Maks (f\'\'<0)' : 'Local Max (f\'\'<0)'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rotate-45 bg-sky-400 inline-block" />
                {isTr ? 'Büküm Noktası' : 'Inflection Point'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-yellow-400 inline-block" />
                {isTr ? 'Teğet Probu' : 'Tangent Probe'}
              </span>
            </div>
          </div>

          {/* Interactive Concavity Table */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950 p-4">
            <h3 className="text-sm font-bold text-slate-200">
              {isTr ? 'Konkavlık ve Teğet Konumu Tablosu' : 'Concavity & Tangent Position Table'}
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs font-mono text-slate-300">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-2">{isTr ? 'Aralık' : 'Interval'}</th>
                    <th className="pb-2">{isTr ? 'Test Noktası' : 'Test Point'}</th>
                    <th className="pb-2">{isTr ? "f''(Test)" : "f''(Test)"}</th>
                    <th className="pb-2">{isTr ? 'Dışbükeylik' : 'Concavity'}</th>
                    <th className="pb-2">{isTr ? 'Teğet Konumu' : 'Tangent Position'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {currentEval?.intervals.map((inv, idx) => {
                    const isUp = inv.concavity === 'up';
                    return (
                      <tr key={`inv-row-${idx}`}>
                        <td className="py-2 font-semibold text-slate-200">
                          {isTr ? inv.labelTr : inv.labelEn}
                        </td>
                        <td className="py-2 text-slate-400">x = {inv.testPoint.toFixed(2)}</td>
                        <td className="py-2 font-mono">
                          {inv.fDoublePrimeAtTest.toFixed(2)}
                        </td>
                        <td className="py-2">
                          <span
                            className={`inline-block rounded px-1.5 py-0.5 font-bold ${
                              isUp ? 'bg-purple-500/20 text-purple-300' : 'bg-amber-500/20 text-amber-300'
                            }`}
                          >
                            {isUp
                              ? isTr
                                ? 'Yukarı Konkav (∪)'
                                : 'Concave Up (∪)'
                              : isTr
                                ? 'Aşağı Konkav (∩)'
                                : 'Concave Down (∩)'}
                          </span>
                        </td>
                        <td className="py-2">
                          <span className={isUp ? 'text-purple-300' : 'text-amber-300'}>
                            {isTr ? inv.tangentPositionTr : inv.tangentPositionEn}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Controls & Critical Points Inspector */}
        <div className="space-y-4 lg:col-span-4">
          {/* Domain & Probe Controls */}
          <div className="rounded-xl border border-slate-700/70 bg-slate-800/40 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {isTr ? 'Tanım Aralığı & Prob Kontrolü' : 'Domain & Probe Controls'}
            </h3>

            <div className="mt-3 space-y-3">
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <label htmlFor="domain-min-slider" className="text-slate-300">
                    {isTr ? 'Aralık Başlangıcı (x_min):' : 'Domain Min (x_min):'}
                  </label>
                  <span className="font-mono text-purple-300">{domainMin.toFixed(2)}</span>
                </div>
                <input
                  id="domain-min-slider"
                  type="range"
                  min={meta.defaultDomainMin - 2.0}
                  max={domainMax - 1.0}
                  step={meta.step}
                  value={domainMin}
                  onChange={(e) => setDomainMin(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-purple-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <label htmlFor="domain-max-slider" className="text-slate-300">
                    {isTr ? 'Aralık Bitişi (x_max):' : 'Domain Max (x_max):'}
                  </label>
                  <span className="font-mono text-purple-300">{domainMax.toFixed(2)}</span>
                </div>
                <input
                  id="domain-max-slider"
                  type="range"
                  min={domainMin + 1.0}
                  max={meta.defaultDomainMax + 2.0}
                  step={meta.step}
                  value={domainMax}
                  onChange={(e) => setDomainMax(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-purple-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <label htmlFor="probe-x-slider" className="text-slate-300">
                    {isTr ? 'Teğet Probu (x):' : 'Tangent Probe (x):'}
                  </label>
                  <span className="font-mono text-yellow-400">{probeX.toFixed(2)}</span>
                </div>
                <input
                  id="probe-x-slider"
                  type="range"
                  min={domainMin}
                  max={domainMax}
                  step={meta.step}
                  value={probeX}
                  onChange={(e) => setProbeX(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-yellow-400"
                />
              </div>
            </div>
          </div>

          {/* Dynamic Probe Readout */}
          <div className="rounded-xl border border-yellow-500/30 bg-slate-900/90 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-yellow-300">
              {isTr ? 'Hareketli Prob Değerleri' : 'Dynamic Probe Readout'}
            </h3>
            <div className="mt-2 space-y-2 font-mono text-xs">
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">x:</span>
                <span className="text-slate-200">{probeX.toFixed(3)}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">f(x):</span>
                <span className="text-purple-300">{probeEval.y.toFixed(3)}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">f&apos;(x) (Eğim):</span>
                <span className="text-emerald-300">{probeEval.fPrime.toFixed(3)}</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-slate-400">f&apos;&apos;(x) (Konkavlık):</span>
                <span className={probeEval.fDoublePrime >= 0 ? 'text-purple-400 font-bold' : 'text-amber-400 font-bold'}>
                  {probeEval.fDoublePrime.toFixed(3)}
                </span>
              </div>
            </div>
            <div className="mt-2 rounded bg-slate-950/80 p-2 text-center text-xs">
              {probeEval.fDoublePrime > 1e-4 ? (
                <span className="text-purple-300 font-semibold">
                  ∪ {isTr ? 'Konkav Yukarı (Teğet Eğrinin Altında)' : 'Concave Up (Tangent Lies Below Curve)'}
                </span>
              ) : probeEval.fDoublePrime < -1e-4 ? (
                <span className="text-amber-300 font-semibold">
                  ∩ {isTr ? 'Konkav Aşağı (Teğet Eğrinin Üstünde)' : 'Concave Down (Tangent Lies Above Curve)'}
                </span>
              ) : (
                <span className="text-sky-300 font-semibold">
                  {isTr ? 'f\'\'(x) ≈ 0 (Büküm Adayı / Kararsız)' : 'f\'\'(x) ≈ 0 (Inflection Candidate / Flat)'}
                </span>
              )}
            </div>
          </div>

          {/* Critical Points & Inflection Inspector */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950 p-4">
            <h3 className="text-sm font-bold text-slate-200">
              {isTr ? '2. Türev Testi & Büküm Noktaları' : '2nd Derivative Test & Inflection Points'}
            </h3>
            
            {/* Inflection Points */}
            <div className="mt-3">
              <h4 className="text-xs font-semibold text-sky-400">
                {isTr ? 'Büküm Noktaları (f\'\' İşaret Değişimi):' : 'Inflection Points (f\'\' Sign Flip):'}
              </h4>
              {currentEval?.inflectionPoints.length === 0 ? (
                <p className="mt-1 text-xs text-slate-400">
                  {isTr ? 'Bu aralıkta büküm noktası yok.' : 'No inflection points in this domain.'}
                </p>
              ) : (
                <ul className="mt-1 space-y-1 text-xs">
                  {currentEval?.inflectionPoints.map((ip, idx) => (
                    <li key={`ip-item-${idx}`} className="rounded bg-sky-950/30 border border-sky-800/40 p-1.5 text-sky-200">
                      <strong>({ip.x.toFixed(2)}, {ip.y.toFixed(2)})</strong>: {isTr ? ip.explanationTr : ip.explanationEn}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Critical Points (Theorem 5) */}
            <div className="mt-4">
              <h4 className="text-xs font-semibold text-purple-300">
                {isTr ? 'Kritik Noktalar (Teorem 5):' : 'Critical Points (Theorem 5):'}
              </h4>
              {currentEval?.criticalPoints.length === 0 ? (
                <p className="mt-1 text-xs text-slate-400">
                  {isTr ? 'Bu aralıkta kritik nokta yok.' : 'No critical points in this domain.'}
                </p>
              ) : (
                <ul className="mt-1 space-y-2 text-xs">
                  {currentEval?.criticalPoints.map((cp, idx) => {
                    const isMin = cp.testResult === 'local-min';
                    const isMax = cp.testResult === 'local-max';
                    const badgeClass = isMin
                      ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
                      : isMax
                        ? 'border-rose-500/40 bg-rose-950/30 text-rose-300'
                        : 'border-purple-500/40 bg-purple-950/30 text-purple-300';

                    return (
                      <li key={`cp-item-${idx}`} className={`rounded border p-2 ${badgeClass}`}>
                        <div className="flex items-center justify-between font-semibold">
                          <span>x = {cp.x.toFixed(2)}, y = {cp.y.toFixed(2)}</span>
                          <span className="rounded px-1.5 py-0.5 text-[11px] font-bold">
                            {isTr ? cp.labelTr : cp.labelEn}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-300">
                          {isTr ? cp.explanationTr : cp.explanationEn}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
