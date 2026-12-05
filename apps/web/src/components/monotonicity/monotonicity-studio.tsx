'use client';

import React, { useState, useMemo } from 'react';
import type { MonotonicityModelId } from '@calculus/math-core';
import {
  evaluateMonotonicity,
  evaluateMonotonicityFunction,
  getMonotonicityModelMeta,
  MONOTONICITY_MODELS,
} from '@calculus/math-core';

type MonotonicityStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 580;
const PLOT_HEIGHT = 400;
const MARGIN = { top: 30, right: 35, bottom: 45, left: 65 };

export function MonotonicityStudio({ locale }: MonotonicityStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<MonotonicityModelId>('cubic-poly');
  const meta = getMonotonicityModelMeta(modelId);

  const [domainMin, setDomainMin] = useState<number>(meta.defaultDomainMin);
  const [domainMax, setDomainMax] = useState<number>(meta.defaultDomainMax);
  const [probeX, setProbeX] = useState<number>(0.0);
  const showIntervalShading = true;

  const handleModelChange = (newId: MonotonicityModelId) => {
    setModelId(newId);
    const newMeta = getMonotonicityModelMeta(newId);
    setDomainMin(newMeta.defaultDomainMin);
    setDomainMax(newMeta.defaultDomainMax);
    setProbeX(0.0);
  };

  const handleReset = () => {
    setDomainMin(meta.defaultDomainMin);
    setDomainMax(meta.defaultDomainMax);
    setProbeX(0.0);
  };

  // Math evaluation
  const evalResult = useMemo(() => {
    return evaluateMonotonicity(modelId, domainMin, domainMax);
  }, [modelId, domainMin, domainMax]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // Probe evaluation
  const probeEval = useMemo(() => {
    const clampedX = Math.max(domainMin, Math.min(domainMax, probeX));
    return evaluateMonotonicityFunction(modelId, clampedX);
  }, [modelId, domainMin, domainMax, probeX]);

  // Coordinate scales
  const { xScale, yScale, plotXMin, plotXMax } = useMemo(() => {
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
  }, [currentEval, domainMin, domainMax, meta]);

  // Curve paths
  const curvePathD = useMemo(() => {
    if (!currentEval || currentEval.curvePoints.length === 0) return '';
    return currentEval.curvePoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, xScale, yScale]);

  // Tangent line at probeX
  const tangentLineD = useMemo(() => {
    if (probeEval.derivative === null) return '';
    const m = probeEval.derivative;
    const x0 = Math.max(domainMin, Math.min(domainMax, probeX));
    const y0 = probeEval.y;
    const dx = (domainMax - domainMin) * 0.15;
    const x1 = x0 - dx;
    const y1 = y0 - m * dx;
    const x2 = x0 + dx;
    const y2 = y0 + m * dx;
    return `M ${xScale(x1).toFixed(1)} ${yScale(y1).toFixed(1)} L ${xScale(x2).toFixed(1)} ${yScale(y2).toFixed(1)}`;
  }, [probeEval, domainMin, domainMax, probeX, xScale, yScale]);

  return (
    <section
      className="viewing-studio-panel rounded-2xl border border-slate-700/80 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-md"
      aria-labelledby="monotonicity-studio-heading"
    >
      {/* Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/70 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              {isTr ? 'THOMAS §4.3 ETKİLEŞİMLİ STÜDYO' : 'THOMAS §4.3 INTERACTIVE STUDIO'}
            </span>
            <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-mono text-slate-300">
              {meta.formulaLatex}
            </span>
          </div>
          <h2 id="monotonicity-studio-heading" className="mt-1 text-xl font-bold text-white">
            {isTr
              ? 'Türev İşaretiyle Monotonluk & Birinci Türev Testi'
              : 'Monotonicity by Derivative Sign & First Derivative Test'}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-slate-600 bg-slate-800 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
        >
          {isTr ? 'Aralığı Sıfırla' : 'Reset Domain'}
        </button>
      </div>

      {/* Model Selection Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {MONOTONICITY_MODELS.map((m) => {
          const isSelected = m.id === modelId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleModelChange(m.id)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                isSelected
                  ? 'border-emerald-500 bg-emerald-500/20 text-emerald-200 shadow-sm'
                  : 'border-slate-700/80 bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
              }`}
            >
              {isTr ? m.nameTr : m.nameEn}
            </button>
          );
        })}
      </div>

      {/* Main Studio Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: SVG Canvas */}
        <div className="space-y-4 lg:col-span-8">
          <div className="relative overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 p-2 shadow-inner">
            <svg
              viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
              className="w-full h-auto"
              role="img"
              aria-label={
                isTr
                  ? 'Monotonluk ve Birinci Türev Testi eğri grafiği'
                  : 'Monotonicity and First Derivative Test curve plot'
              }
            >
              <defs>
                <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
              </defs>

              {/* Background Interval Shading (Green for increasing, Red for decreasing) */}
              {showIntervalShading &&
                currentEval?.intervals.map((inv, idx) => {
                  const xStartSvg = xScale(Math.max(plotXMin, inv.intervalStart));
                  const xEndSvg = xScale(Math.min(plotXMax, inv.intervalEnd));
                  const width = Math.max(0, xEndSvg - xStartSvg);
                  const isInc = inv.sign === '+';
                  return (
                    <g key={`shading-${idx}`}>
                      <rect
                        x={xStartSvg}
                        y={MARGIN.top}
                        width={width}
                        height={PLOT_HEIGHT - MARGIN.top - MARGIN.bottom}
                        fill={isInc ? '#10b981' : '#f43f5e'}
                        fillOpacity="0.08"
                      />
                      <text
                        x={xStartSvg + width / 2}
                        y={MARGIN.top + 14}
                        textAnchor="middle"
                        fill={isInc ? '#34d399' : '#fb7185'}
                        fontSize="10"
                        fontWeight="600"
                      >
                        {isInc ? (isTr ? 'Artan (f\'>0)' : 'Increasing') : (isTr ? 'Azalan (f\'<0)' : 'Decreasing')}
                      </text>
                    </g>
                  );
                })}

              {/* Coordinate Grid & Axes */}
              <line
                x1={MARGIN.left}
                y1={yScale(0)}
                x2={PLOT_WIDTH - MARGIN.right}
                y2={yScale(0)}
                stroke="#475569"
                strokeWidth="1.2"
              />
              <line
                x1={xScale(0)}
                y1={MARGIN.top}
                x2={xScale(0)}
                y2={PLOT_HEIGHT - MARGIN.bottom}
                stroke="#475569"
                strokeWidth="1.2"
              />

              {/* Function Curve f(x) */}
              <path
                d={curvePathD}
                fill="none"
                stroke="url(#curveGradient)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Tangent line at probe point */}
              {tangentLineD && (
                <path
                  d={tangentLineD}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              )}

              {/* Probe Point Marker */}
              {Number.isFinite(probeEval.y) && (
                <g>
                  <circle
                    cx={xScale(probeX)}
                    cy={yScale(probeEval.y)}
                    r="5"
                    fill="#fbbf24"
                    stroke="#0f172a"
                    strokeWidth="2"
                  />
                  <text
                    x={xScale(probeX)}
                    y={yScale(probeEval.y) - 10}
                    textAnchor="middle"
                    fill="#fbbf24"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    x = {probeX.toFixed(2)}
                  </text>
                </g>
              )}

              {/* Critical Points Markers */}
              {currentEval?.criticalPoints.map((cp, idx) => {
                const cx = xScale(cp.x);
                const cy = yScale(cp.y);
                const isMax = cp.type === 'local-max';
                const isMin = cp.type === 'local-min';
                const fillColor = isMax ? '#f59e0b' : isMin ? '#06b6d4' : '#a855f7';

                return (
                  <g key={`crit-${idx}`}>
                    <circle cx={cx} cy={cy} r="6" fill={fillColor} stroke="#0f172a" strokeWidth="2" />
                    <circle cx={cx} cy={cy} r="10" fill="none" stroke={fillColor} strokeWidth="1" strokeDasharray="2 2" />
                    <text
                      x={cx}
                      y={isMax ? cy - 14 : cy + 20}
                      textAnchor="middle"
                      fill={fillColor}
                      fontSize="10"
                      fontWeight="bold"
                    >
                      {cp.labelTr} ({cp.x.toFixed(1)}, {cp.y.toFixed(1)})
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
                <span className="h-2 w-2 rounded-full bg-amber-400 inline-block" />
                {isTr ? 'Yerel Maksimum' : 'Local Max'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cyan-400 inline-block" />
                {isTr ? 'Yerel Minimum' : 'Local Min'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-purple-400 inline-block" />
                {isTr ? 'Ekstremum Yok (Teras)' : 'Neither (Terrace)'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-yellow-400 inline-block" />
                {isTr ? 'Hareketli Teğet Probu' : 'Tangent Probe'}
              </span>
            </div>
          </div>

          {/* Interactive Sign Chart Table */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950 p-4">
            <h3 className="text-sm font-bold text-slate-200">
              {isTr ? 'Thomas 4 Adımlı İşaret Tablosu (Sign Chart)' : 'Thomas 4-Step Sign Chart'}
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs font-mono text-slate-300">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-2">{isTr ? 'Aralık' : 'Interval'}</th>
                    <th className="pb-2">{isTr ? 'Test Noktası' : 'Test Point'}</th>
                    <th className="pb-2">{isTr ? "f'(Test)" : "f'(Test)"}</th>
                    <th className="pb-2">{isTr ? 'İşaret' : 'Sign'}</th>
                    <th className="pb-2">{isTr ? 'Davranış' : 'Behavior'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {currentEval?.intervals.map((inv, idx) => {
                    const isInc = inv.sign === '+';
                    return (
                      <tr key={`inv-row-${idx}`}>
                        <td className="py-2 font-semibold text-slate-200">
                          {isTr ? inv.intervalLabelTr : inv.intervalLabelEn}
                        </td>
                        <td className="py-2 text-slate-400">x = {inv.testPoint.toFixed(2)}</td>
                        <td className="py-2">{inv.derivativeAtTestPoint.toFixed(3)}</td>
                        <td className="py-2">
                          <span
                            className={`inline-block rounded px-1.5 py-0.5 font-bold ${
                              isInc ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                            }`}
                          >
                            {inv.sign}
                          </span>
                        </td>
                        <td className="py-2">
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              isInc ? 'text-emerald-400' : 'text-rose-400'
                            }`}
                          >
                            {isInc ? '↗ ' : '↘ '}
                            {isTr ? inv.behaviorTr : inv.behaviorEn}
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
          {/* Domain Sliders */}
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
                  <span className="font-mono text-indigo-300">{domainMin.toFixed(2)}</span>
                </div>
                <input
                  id="domain-min-slider"
                  type="range"
                  min={meta.defaultDomainMin - 2.0}
                  max={domainMax - 1.0}
                  step={meta.step}
                  value={domainMin}
                  onChange={(e) => setDomainMin(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <label htmlFor="domain-max-slider" className="text-slate-300">
                    {isTr ? 'Aralık Bitişi (x_max):' : 'Domain Max (x_max):'}
                  </label>
                  <span className="font-mono text-indigo-300">{domainMax.toFixed(2)}</span>
                </div>
                <input
                  id="domain-max-slider"
                  type="range"
                  min={domainMin + 1.0}
                  max={meta.defaultDomainMax + 2.0}
                  step={meta.step}
                  value={domainMax}
                  onChange={(e) => setDomainMax(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <label htmlFor="probe-x-slider" className="text-slate-300">
                    {isTr ? 'Teğet Probu (x_prob):' : 'Tangent Probe (x_probe):'}
                  </label>
                  <span className="font-mono text-yellow-300">{probeX.toFixed(2)}</span>
                </div>
                <input
                  id="probe-x-slider"
                  type="range"
                  min={domainMin}
                  max={domainMax}
                  step={0.05}
                  value={probeX}
                  onChange={(e) => setProbeX(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-yellow-400"
                />
              </div>
            </div>
          </div>

          {/* Probe Live Readout Card */}
          <div className="rounded-xl border border-yellow-500/30 bg-yellow-950/20 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-yellow-400">
              {isTr ? 'Canlı Teğet Eğim İnceleyicisi' : 'Live Tangent Inspector'}
            </h4>
            <div className="mt-2 space-y-1 text-xs text-slate-300 font-mono">
              <div className="flex justify-between">
                <span>f({probeX.toFixed(2)}):</span>
                <span className="font-bold text-white">{probeEval.y.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span>f&apos;({probeX.toFixed(2)}):</span>
                <span className="font-bold text-yellow-300">
                  {probeEval.derivative !== null ? probeEval.derivative.toFixed(4) : (isTr ? 'Tanımsız' : 'Undefined')}
                </span>
              </div>
              <div className="flex justify-between">
                <span>{isTr ? 'Teğet Durumu:' : 'Tangent State:'}</span>
                <span
                  className={`font-semibold ${
                    probeEval.derivative === null
                      ? 'text-rose-400'
                      : Math.abs(probeEval.derivative) < 1e-3
                        ? 'text-amber-400'
                        : probeEval.derivative > 0
                          ? 'text-emerald-400'
                          : 'text-rose-400'
                  }`}
                >
                  {probeEval.derivative === null
                    ? isTr
                      ? 'Dikey / Türevsiz'
                      : 'Vertical / Non-Diff'
                    : Math.abs(probeEval.derivative) < 1e-3
                      ? isTr
                        ? 'Yatay Teğet (Eğim 0)'
                        : 'Horizontal (Slope 0)'
                      : probeEval.derivative > 0
                        ? isTr
                          ? 'Pozitif Eğim (Artan)'
                          : 'Positive Slope (Inc)'
                        : isTr
                          ? 'Negatif Eğim (Azalan)'
                          : 'Negative Slope (Dec)'}
                </span>
              </div>
            </div>
          </div>

          {/* Critical Points Classified Card */}
          <div className="rounded-xl border border-slate-700/70 bg-slate-800/40 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {isTr ? 'Kritik Noktalar & Birinci Türev Testi' : 'Critical Points & 1st Derivative Test'}
            </h3>

            {currentEval?.criticalPoints.length === 0 ? (
              <p className="mt-2 text-xs text-slate-400">
                {isTr ? 'Bu aralıkta kritik nokta bulunamadı.' : 'No critical points in this domain.'}
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {currentEval?.criticalPoints.map((cp, idx) => {
                  const isMax = cp.type === 'local-max';
                  const isMin = cp.type === 'local-min';
                  const borderCol = isMax
                    ? 'border-amber-500/40 bg-amber-950/20'
                    : isMin
                      ? 'border-cyan-500/40 bg-cyan-950/20'
                      : 'border-purple-500/40 bg-purple-950/20';

                  return (
                    <div key={`cp-card-${idx}`} className={`rounded-lg border p-2.5 text-xs ${borderCol}`}>
                      <div className="flex items-center justify-between font-bold">
                        <span className={isMax ? 'text-amber-300' : isMin ? 'text-cyan-300' : 'text-purple-300'}>
                          {isTr ? cp.labelTr : cp.labelEn}
                        </span>
                        <span className="font-mono text-slate-200">
                          c = {cp.x.toFixed(3)}
                        </span>
                      </div>
                      <div className="mt-1 flex justify-between text-[11px] text-slate-300 font-mono">
                        <span>f(c) = {cp.y.toFixed(3)}</span>
                        <span>
                          {cp.leftSign} → {cp.rightSign}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {isTr ? cp.reasonTr : cp.reasonEn}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
