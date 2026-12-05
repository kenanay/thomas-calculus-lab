'use client';

import React, { useState, useMemo, useCallback } from 'react';
import type { AntiderivativeModelId } from '@calculus/math-core';
import {
  ANTIDERIVATIVE_MODELS,
  getAntiderivativeModel,
  evaluateAntiderivatives,
  evaluateDerivative,
  evaluateBaseAntiderivative,
} from '@calculus/math-core';

type AntiderivativesStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 760;
const PLOT_HEIGHT = 440;
const MARGIN = { top: 30, right: 30, bottom: 45, left: 55 };

export function AntiderivativesStudio({ locale }: AntiderivativesStudioProps) {
  const isTr = locale === 'tr';

  const [selectedModelId, setSelectedModelId] = useState<AntiderivativeModelId>('polynomial-family');
  const currentMeta = getAntiderivativeModel(selectedModelId);

  const [x0, setX0] = useState<number>(currentMeta.defaultX0);
  const [y0, setY0] = useState<number>(currentMeta.defaultY0);

  // Layer toggles
  const [showSlopeField, setShowSlopeField] = useState<boolean>(true);
  const [showFamilyCurves, setShowFamilyCurves] = useState<boolean>(true);
  const [showDerivative, setShowDerivative] = useState<boolean>(false);
  const [showIvpSolution, setShowIvpSolution] = useState<boolean>(true);

  // Handle model switch
  const handleSelectModel = (id: AntiderivativeModelId) => {
    setSelectedModelId(id);
    const meta = getAntiderivativeModel(id);
    setX0(meta.defaultX0);
    setY0(meta.defaultY0);
  };

  const handleReset = () => {
    setX0(currentMeta.defaultX0);
    setY0(currentMeta.defaultY0);
  };

  // Evaluate math
  const evalResult = useMemo(() => {
    return evaluateAntiderivatives(selectedModelId, x0, y0);
  }, [selectedModelId, x0, y0]);

  const data = evalResult.ok ? evalResult.value : null;

  // Scales
  const { xScale, yScale, plotW, plotH, invertX, invertY } = useMemo(() => {
    const pw = PLOT_WIDTH - MARGIN.left - MARGIN.right;
    const ph = PLOT_HEIGHT - MARGIN.top - MARGIN.bottom;

    const dMin = currentMeta.domainMin;
    const dMax = currentMeta.domainMax;
    const yMin = currentMeta.yMin;
    const yMax = currentMeta.yMax;

    const xSc = (xVal: number) => MARGIN.left + ((xVal - dMin) / (dMax - dMin)) * pw;
    const ySc = (yVal: number) => MARGIN.top + (1 - (yVal - yMin) / (yMax - yMin)) * ph;

    const invX = (svgX: number) => dMin + ((svgX - MARGIN.left) / pw) * (dMax - dMin);
    const invY = (svgY: number) => yMin + (1 - (svgY - MARGIN.top) / ph) * (yMax - yMin);

    return { xScale: xSc, yScale: ySc, plotW: pw, plotH: ph, invertX: invX, invertY: invY };
  }, [currentMeta]);

  // Click on SVG to place (x0, y0)
  const handleSvgClick = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // Scale to internal viewBox
      const viewBoxX = (clickX / rect.width) * PLOT_WIDTH;
      const viewBoxY = (clickY / rect.height) * PLOT_HEIGHT;

      if (
        viewBoxX >= MARGIN.left &&
        viewBoxX <= MARGIN.left + plotW &&
        viewBoxY >= MARGIN.top &&
        viewBoxY <= MARGIN.top + plotH
      ) {
        const rawX = invertX(viewBoxX);
        const rawY = invertY(viewBoxY);
        // Clamp to domain & yRange
        const clampedX = Math.max(currentMeta.domainMin, Math.min(currentMeta.domainMax, rawX));
        const clampedY = Math.max(currentMeta.yMin, Math.min(currentMeta.yMax, rawY));
        setX0(Number(clampedX.toFixed(2)));
        setY0(Number(clampedY.toFixed(2)));
      }
    },
    [plotW, plotH, invertX, invertY, currentMeta]
  );

  // Tangent segment at (x0, y0)
  const tangentSegment = useMemo(() => {
    const slope = evaluateDerivative(selectedModelId, x0);
    const deltaX = (currentMeta.domainMax - currentMeta.domainMin) * 0.12;
    const x1 = Math.max(currentMeta.domainMin, x0 - deltaX);
    const x2 = Math.min(currentMeta.domainMax, x0 + deltaX);
    const y1 = y0 + slope * (x1 - x0);
    const y2 = y0 + slope * (x2 - x0);

    return {
      x1: xScale(x1),
      y1: yScale(y1),
      x2: xScale(x2),
      y2: yScale(y2),
      slope,
    };
  }, [selectedModelId, x0, y0, currentMeta, xScale, yScale]);

  // Axis lines
  const xAxisY = yScale(0);
  const yAxisX = xScale(0);
  const showXAxis = xAxisY >= MARGIN.top && xAxisY <= MARGIN.top + plotH;
  const showYAxis = yAxisX >= MARGIN.left && yAxisX <= MARGIN.left + plotW;

  return (
    <section
      className="antiderivatives-studio rounded-2xl border border-slate-700/60 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-md"
      aria-labelledby="antiderivatives-studio-heading"
    >
      {/* Header & Model Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/60 pb-5">
        <div>
          <span className="source-tag text-xs font-bold text-amber-400">
            {isTr ? 'İNTERAKTİF TERS TÜREV ATÖLYESİ' : 'INTERACTIVE ANTIDERIVATIVES STUDIO'}
          </span>
          <h2 id="antiderivatives-studio-heading" className="mt-1 text-2xl font-bold text-slate-100">
            {isTr ? 'Eğim Alanı ve +C Eğri Ailesi Simülasyonu' : 'Slope Field & +C Family Curves Studio'}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            {isTr
              ? 'Türevi f(x) olan eğri ailesini ve (x₀, y₀) başlangıç koşulunu sağlayan tekil çözümü canlı keşfedin.'
              : 'Explore the infinite family of curves sharing derivative f(x) and probe the unique solution through (x₀, y₀).'}
          </p>
        </div>

        {/* Model Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={isTr ? 'Model Seçimi' : 'Model Selection'}>
          {ANTIDERIVATIVE_MODELS.map((m) => {
            const isSelected = selectedModelId === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 ring-2 ring-amber-300'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
                onClick={() => handleSelectModel(m.id)}
              >
                {isTr ? m.nameTr : m.nameEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Model Formula Banner */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/50 bg-slate-800/40 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-amber-400">{currentMeta.derivativeLatex}</span>
          <span className="text-slate-500">|</span>
          <span className="font-semibold text-sky-300">{currentMeta.antiderivativeLatex}</span>
        </div>
        <div className="text-slate-400">
          {isTr ? currentMeta.descriptionTr : currentMeta.descriptionEn}
        </div>
      </div>

      {/* Studio Main Grid: Viewport + Controls */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* SVG Viewport */}
        <div className="lg:col-span-8">
          <div className="relative rounded-2xl border border-slate-700/70 bg-slate-950/80 p-2 shadow-inner">
            <svg
              viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
              className="w-full cursor-crosshair select-none overflow-hidden"
              onClick={handleSvgClick}
              aria-label={
                isTr
                  ? 'Eğim alanı ve ters türev eğri ailesi grafiği. Tıklayarak başlangıç koşulu belirleyin.'
                  : 'Slope field and antiderivative family curves. Click to set initial condition point.'
              }
            >
              <defs>
                <linearGradient id="ivpGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
                </linearGradient>
                <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="glow" />
                  <feComposite in="SourceGraphic" in2="glow" operator="over" />
                </filter>
              </defs>

              {/* Grid Background */}
              <rect
                x={MARGIN.left}
                y={MARGIN.top}
                width={plotW}
                height={plotH}
                fill="#0f172a"
                rx="6"
              />

              {/* Axes */}
              {showXAxis && (
                <line
                  x1={MARGIN.left}
                  y1={xAxisY}
                  x2={MARGIN.left + plotW}
                  y2={xAxisY}
                  stroke="#475569"
                  strokeWidth="1.5"
                />
              )}
              {showYAxis && (
                <line
                  x1={yAxisX}
                  y1={MARGIN.top}
                  x2={yAxisX}
                  y2={MARGIN.top + plotH}
                  stroke="#475569"
                  strokeWidth="1.5"
                />
              )}

              {/* Axis Labels */}
              <text
                x={MARGIN.left + plotW - 10}
                y={showXAxis ? xAxisY - 6 : MARGIN.top + plotH - 6}
                fill="#94a3b8"
                fontSize="11"
                textAnchor="end"
                fontFamily="monospace"
              >
                {selectedModelId === 'kinematics-gravity' ? 't (s)' : 'x'}
              </text>
              <text
                x={showYAxis ? yAxisX + 8 : MARGIN.left + 8}
                y={MARGIN.top + 16}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                {selectedModelId === 'kinematics-gravity' ? 's(t)' : 'y'}
              </text>

              {/* 1. Slope Field Segments */}
              {showSlopeField &&
                data?.slopeField.map((seg, i) => {
                  const x1 = xScale(seg.x1);
                  const y1 = yScale(seg.y1);
                  const x2 = xScale(seg.x2);
                  const y2 = yScale(seg.y2);
                  return (
                    <line
                      key={`sf-${i}`}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#38bdf8"
                      strokeWidth="1.2"
                      strokeOpacity="0.45"
                      strokeLinecap="round"
                    />
                  );
                })}

              {/* 2. Family Curves F(x) + C */}
              {showFamilyCurves &&
                data?.familyCurves.map((fam) => {
                  const dPath = fam.points
                    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
                    .join(' ');
                  return (
                    <path
                      key={`fam-${fam.c}`}
                      d={dPath}
                      fill="none"
                      stroke={fam.isSelected ? '#38bdf8' : '#64748b'}
                      strokeWidth={fam.isSelected ? '2' : '1.2'}
                      strokeDasharray={fam.isSelected ? undefined : '3,3'}
                      strokeOpacity={fam.isSelected ? '0.85' : '0.4'}
                    />
                  );
                })}

              {/* 3. Derivative Curve f(x) */}
              {showDerivative && data?.derivativeCurve && (
                <path
                  d={data.derivativeCurve
                    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
                    .join(' ')}
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="1.8"
                  strokeDasharray="4,4"
                  strokeOpacity="0.8"
                />
              )}

              {/* 4. IVP Solution Curve y = F(x) + C */}
              {showIvpSolution && data?.ivpSolution && (
                <path
                  d={data.ivpSolution.points
                    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
                    .join(' ')}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3.2"
                  filter="url(#glowFilter)"
                />
              )}

              {/* 5. Tangent Line Segment at (x0, y0) */}
              <line
                x1={tangentSegment.x1}
                y1={tangentSegment.y1}
                x2={tangentSegment.x2}
                y2={tangentSegment.y2}
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="3,2"
              />

              {/* 6. IVP Anchor Point (x0, y0) */}
              <g transform={`translate(${xScale(x0)}, ${yScale(y0)})`}>
                <circle r="12" fill="#f59e0b" fillOpacity="0.2" className="animate-ping" />
                <circle r="7" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                <circle r="3" fill="#ffffff" />
                {/* Coordinates label */}
                <text
                  x="10"
                  y="-10"
                  fill="#fef08a"
                  fontSize="11"
                  fontWeight="bold"
                  fontFamily="monospace"
                  filter="drop-shadow(0 1px 2px rgba(0,0,0,0.8))"
                >
                  ({x0.toFixed(2)}, {y0.toFixed(2)})
                </text>
              </g>
            </svg>

            {/* Click instruction hint */}
            <div className="mt-2 text-center text-[11px] text-slate-400">
              {isTr
                ? '💡 Grafiğe tıklayarak veya yandaki kaydırıcıları kullanarak (x₀, y₀) başlangıç noktasını taşıyabilirsiniz.'
                : '💡 Click anywhere on the plot or use the sliders to reposition the initial value anchor (x₀, y₀).'}
            </div>
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          {/* Sliders Card */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {isTr ? 'Başlangıç Koşulu Parametreleri' : 'Initial Condition Parameters'}
            </h3>

            {/* x0 Slider */}
            <div className="mt-3">
              <div className="flex justify-between text-xs font-mono text-slate-300">
                <label htmlFor="ivp-x-slider">
                  {selectedModelId === 'kinematics-gravity' ? 'Başlangıç Anı t₀' : 'Başlangıç Noktası x₀'}
                </label>
                <span className="font-bold text-amber-400">{x0.toFixed(2)}</span>
              </div>
              <input
                id="ivp-x-slider"
                type="range"
                min={currentMeta.domainMin}
                max={currentMeta.domainMax}
                step={0.05}
                value={x0}
                onChange={(e) => setX0(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-400"
              />
            </div>

            {/* y0 Slider */}
            <div className="mt-3">
              <div className="flex justify-between text-xs font-mono text-slate-300">
                <label htmlFor="ivp-y-slider">
                  {selectedModelId === 'kinematics-gravity' ? 'Başlangıç Yüksekliği s₀' : 'Başlangıç Değeri y₀'}
                </label>
                <span className="font-bold text-amber-400">{y0.toFixed(2)}</span>
              </div>
              <input
                id="ivp-y-slider"
                type="range"
                min={currentMeta.yMin}
                max={currentMeta.yMax}
                step={0.1}
                value={y0}
                onChange={(e) => setY0(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-400"
              />
            </div>

            {/* Reset Button */}
            <button
              id="ivp-reset-btn"
              type="button"
              onClick={handleReset}
              className="mt-4 w-full rounded-lg border border-slate-600 bg-slate-700/50 py-2 text-xs font-bold text-slate-200 transition-colors hover:bg-slate-600"
            >
              {isTr ? 'Varsayılanlara Sıfırla' : 'Reset to Defaults'}
            </button>
          </div>

          {/* Layer Visibility Toggles */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {isTr ? 'Görsel Katmanlar' : 'Visual Layers'}
            </h3>

            <div className="mt-3 space-y-2 text-xs text-slate-300">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSlopeField}
                  onChange={(e) => setShowSlopeField(e.target.checked)}
                  className="rounded border-slate-600 bg-slate-700 accent-sky-400"
                />
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
                  {isTr ? 'Eğim Alanı Çizgileri' : 'Slope Field Grid'}
                </span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showFamilyCurves}
                  onChange={(e) => setShowFamilyCurves(e.target.checked)}
                  className="rounded border-slate-600 bg-slate-700 accent-slate-400"
                />
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full bg-slate-400" />
                  {isTr ? '+C Ailesi Eğrileri' : '+C Family Curves'}
                </span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showDerivative}
                  onChange={(e) => setShowDerivative(e.target.checked)}
                  className="rounded border-slate-600 bg-slate-700 accent-purple-400"
                />
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full bg-purple-400" />
                  {isTr ? 'Türev Fonksiyonu f(x)' : 'Derivative Curve f(x)'}
                </span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showIvpSolution}
                  onChange={(e) => setShowIvpSolution(e.target.checked)}
                  className="rounded border-slate-600 bg-slate-700 accent-amber-400"
                />
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
                  {isTr ? 'IVP Çözüm Eğrisi y(x)' : 'Unique IVP Curve'}
                </span>
              </label>
            </div>
          </div>

          {/* Analytical Result Card */}
          {data?.ivpSolution && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 shadow-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                {isTr ? 'IVP Çözüm Özeti' : 'IVP Solution Summary'}
              </span>

              <div className="mt-2 space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-slate-300">
                  <span>F(x₀):</span>
                  <span className="font-semibold text-sky-300">
                    {evaluateBaseAntiderivative(selectedModelId, x0).toFixed(4)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>C = y₀ - F(x₀):</span>
                  <span className="font-bold text-amber-300">
                    {data.ivpSolution.calculatedC.toFixed(4)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>m = f(x₀):</span>
                  <span className="font-semibold text-emerald-300">
                    {tangentSegment.slope.toFixed(4)}
                  </span>
                </div>
              </div>

              <div className="mt-3 rounded-lg bg-slate-900/80 p-2.5 text-center font-mono text-xs text-amber-200">
                {data.ivpSolution.formulaLatex}
              </div>

              {/* Kinematics extra readouts */}
              {data.kinematics && (
                <div className="mt-3 border-t border-slate-700/60 pt-2 text-[11px] text-slate-300 space-y-1">
                  <div className="flex justify-between">
                    <span>{isTr ? 'Tepe Ulaşım Süresi:' : 'Time to Peak:'}</span>
                    <span className="font-mono text-sky-300">{data.kinematics.tPeak.toFixed(2)} s</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isTr ? 'Tepe Yüksekliği:' : 'Peak Height:'}</span>
                    <span className="font-mono text-amber-300">{data.kinematics.sPeak.toFixed(2)} m</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isTr ? 'Yere Çarpma Anı:' : 'Ground Impact:'}</span>
                    <span className="font-mono text-emerald-300">{data.kinematics.tHitGround.toFixed(2)} s</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
