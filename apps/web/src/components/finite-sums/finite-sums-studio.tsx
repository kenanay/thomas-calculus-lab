'use client';

import React, { useState, useMemo } from 'react';
import type { FiniteSumMethod, FiniteSumModelId } from '@calculus/math-core';
import {
  FINITE_SUM_MODELS,
  calculateFiniteSum,
  getFiniteSumModel,
} from '@calculus/math-core';

type FiniteSumsStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 760;
const PLOT_HEIGHT = 440;
const MARGIN = { top: 30, right: 30, bottom: 45, left: 55 };

export function FiniteSumsStudio({ locale }: FiniteSumsStudioProps) {
  const isTr = locale === 'tr';

  const [selectedModelId, setSelectedModelId] = useState<FiniteSumModelId>('thomas-parabola-inverted');
  const [method, setMethod] = useState<FiniteSumMethod>('lram');

  const currentMeta = getFiniteSumModel(selectedModelId);

  const [n, setN] = useState<number>(currentMeta.defaultN);
  const [a, setA] = useState<number>(currentMeta.defaultA);
  const [b, setB] = useState<number>(currentMeta.defaultB);

  // Layer toggles
  const [showRectangles, setShowRectangles] = useState<boolean>(true);
  const [showCurve, setShowCurve] = useState<boolean>(true);
  const [showSamplePoints, setShowSamplePoints] = useState<boolean>(true);

  // Model switch
  const handleSelectModel = (id: FiniteSumModelId) => {
    setSelectedModelId(id);
    const meta = getFiniteSumModel(id);
    setN(meta.defaultN);
    setA(meta.defaultA);
    setB(meta.defaultB);
  };

  const handleReset = () => {
    setN(currentMeta.defaultN);
    setA(currentMeta.defaultA);
    setB(currentMeta.defaultB);
    setMethod('lram');
  };

  // Math evaluation
  const evalResult = useMemo(() => {
    return calculateFiniteSum(selectedModelId, method, a, b, n);
  }, [selectedModelId, method, a, b, n]);

  // Coordinate scales
  const { xScale, yScale, plotW, plotH } = useMemo(() => {
    const pw = PLOT_WIDTH - MARGIN.left - MARGIN.right;
    const ph = PLOT_HEIGHT - MARGIN.top - MARGIN.bottom;

    const xMin = a;
    const xMax = b;

    // Determine yMax from curve points and slices
    const yVals = evalResult.curvePoints.map((p) => p.y);
    evalResult.slices.forEach((s) => {
      yVals.push(s.height);
      yVals.push(s.yLeft);
      yVals.push(s.yRight);
    });

    const minY = 0.0;
    const maxY = Math.max(1.0, Math.max(...yVals) * 1.15);

    const xSc = (xVal: number) => MARGIN.left + ((xVal - xMin) / (xMax - xMin)) * pw;
    const ySc = (yVal: number) => MARGIN.top + (1 - (yVal - minY) / (maxY - minY)) * ph;

    return { xScale: xSc, yScale: ySc, plotW: pw, plotH: ph };
  }, [a, b, evalResult]);

  // Colors based on method
  const methodColors = useMemo(() => {
    switch (method) {
      case 'lram':
        return { fill: '#38bdf8', stroke: '#0284c7', label: 'LRAM (Sol Uç / Left Endpoint)' };
      case 'rram':
        return { fill: '#818cf8', stroke: '#4f46e5', label: 'RRAM (Sağ Uç / Right Endpoint)' };
      case 'mram':
        return { fill: '#fbbf24', stroke: '#d97706', label: 'MRAM (Orta Nokta / Midpoint)' };
      case 'trapezoid':
        return { fill: '#34d399', stroke: '#059669', label: 'Yamuk Kuralı (Trapezoidal Rule)' };
    }
  }, [method]);

  // Curve path D
  const curvePathD = useMemo(() => {
    if (evalResult.curvePoints.length === 0) return '';
    return evalResult.curvePoints
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [evalResult.curvePoints, xScale, yScale]);

  const yZeroSvg = yScale(0);

  return (
    <section
      className="finite-sums-studio rounded-2xl border border-slate-700/60 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-md"
      aria-labelledby="finite-sums-studio-heading"
    >
      {/* Header & Model Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/60 pb-5">
        <div>
          <span className="source-tag text-xs font-bold text-amber-400">
            {isTr ? 'İNTERAKTİF RİEMANN & ALAN ATÖLYESİ' : 'INTERACTIVE RIEMANN & AREA STUDIO'}
          </span>
          <h2 id="finite-sums-studio-heading" className="mt-1 text-2xl font-bold text-slate-100">
            {isTr ? 'Sonlu Toplamlarla Alan Tahmini' : 'Area & Estimating with Finite Sums'}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            {isTr
              ? 'LRAM, RRAM, MRAM ve Yamuk yaklaşımları ile eğri altındaki alanı sonlu dikdörtgenlere bölerek inceleyin.'
              : 'Explore area under curves by partitioning intervals into finite rectangles via LRAM, RRAM, MRAM, and Trapezoidal rules.'}
          </p>
        </div>

        {/* Model Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={isTr ? 'Model Seçimi' : 'Model Selection'}>
          {FINITE_SUM_MODELS.map((m) => {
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
          <span className="font-semibold text-amber-400">{currentMeta.formulaLatex}</span>
          <span className="text-slate-500">|</span>
          <span className="font-semibold text-sky-300">
            {isTr ? 'Kesin Alan:' : 'Exact Area:'} A = {currentMeta.exactArea.toFixed(5)}
          </span>
        </div>
        <div className="text-slate-400">
          {isTr ? currentMeta.descriptionTr : currentMeta.descriptionEn}
        </div>
      </div>

      {/* Method Selection Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/60 bg-slate-800/60 p-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
            {isTr ? 'Yaklaşım Yöntemi:' : 'Approximation Method:'}
          </span>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={isTr ? 'Yöntem Seçimi' : 'Method Selection'}>
          <button
            type="button"
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              method === 'lram'
                ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30 ring-2 ring-sky-300'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
            onClick={() => setMethod('lram')}
          >
            {isTr ? 'LRAM (Sol Uç)' : 'LRAM (Left Endpoint)'}
          </button>

          <button
            type="button"
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              method === 'rram'
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/30 ring-2 ring-indigo-300'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
            onClick={() => setMethod('rram')}
          >
            {isTr ? 'RRAM (Sağ Uç)' : 'RRAM (Right Endpoint)'}
          </button>

          <button
            type="button"
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              method === 'mram'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30 ring-2 ring-amber-300'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
            onClick={() => setMethod('mram')}
          >
            {isTr ? 'MRAM (Orta Nokta)' : 'MRAM (Midpoint)'}
          </button>

          <button
            type="button"
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              method === 'trapezoid'
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30 ring-2 ring-emerald-300'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
            onClick={() => setMethod('trapezoid')}
          >
            {isTr ? 'Yamuk (Trapezoid)' : 'Trapezoidal Rule'}
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* SVG Viewport */}
        <div className="lg:col-span-8">
          <div className="relative rounded-2xl border border-slate-700/70 bg-slate-950/80 p-2 shadow-inner">
            <svg
              viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
              className="w-full select-none overflow-hidden"
              aria-label={
                isTr
                  ? 'Sonlu toplam dikdörtgenleri ve fonksiyon eğrisi grafiği'
                  : 'Finite sum rectangles and function curve plot'
              }
            >
              {/* Grid Background */}
              <rect
                x={MARGIN.left}
                y={MARGIN.top}
                width={plotW}
                height={plotH}
                fill="#0f172a"
                rx="6"
              />

              {/* X and Y Axes */}
              <line
                x1={MARGIN.left}
                y1={yZeroSvg}
                x2={MARGIN.left + plotW}
                y2={yZeroSvg}
                stroke="#64748b"
                strokeWidth="1.5"
              />
              <line
                x1={MARGIN.left}
                y1={MARGIN.top}
                x2={MARGIN.left}
                y2={MARGIN.top + plotH}
                stroke="#64748b"
                strokeWidth="1.5"
              />

              {/* Axis Labels */}
              <text
                x={MARGIN.left + plotW - 8}
                y={yZeroSvg - 6}
                fill="#94a3b8"
                fontSize="11"
                textAnchor="end"
                fontFamily="monospace"
              >
                x
              </text>
              <text
                x={MARGIN.left + 8}
                y={MARGIN.top + 16}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                y
              </text>

              {/* 1. Rectangles or Trapezoids */}
              {showRectangles &&
                evalResult.slices.map((slice) => {
                  const x1 = xScale(slice.xLeft);
                  const x2 = xScale(slice.xRight);
                  const width = x2 - x1;

                  if (method === 'trapezoid') {
                    // SVG Polygon for trapezoid
                    const y1Svg = yScale(slice.yLeft);
                    const y2Svg = yScale(slice.yRight);
                    const pointsStr = `${x1.toFixed(1)},${yZeroSvg.toFixed(1)} ${x1.toFixed(1)},${y1Svg.toFixed(1)} ${x2.toFixed(1)},${y2Svg.toFixed(1)} ${x2.toFixed(1)},${yZeroSvg.toFixed(1)}`;
                    return (
                      <polygon
                        key={`trap-${slice.index}`}
                        points={pointsStr}
                        fill={methodColors.fill}
                        fillOpacity="0.45"
                        stroke={methodColors.stroke}
                        strokeWidth="1.2"
                      />
                    );
                  }

                  // Rectangle
                  const ySvg = yScale(slice.height);
                  const rectHeight = Math.max(0, yZeroSvg - ySvg);
                  return (
                    <rect
                      key={`rect-${slice.index}`}
                      x={x1}
                      y={ySvg}
                      width={width}
                      height={rectHeight}
                      fill={methodColors.fill}
                      fillOpacity="0.42"
                      stroke={methodColors.stroke}
                      strokeWidth="1.2"
                    />
                  );
                })}

              {/* 2. Smooth Continuous Curve y = f(x) */}
              {showCurve && (
                <path
                  d={curvePathD}
                  fill="none"
                  stroke="#f8fafc"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}

              {/* 3. Sample Points on Curve */}
              {showSamplePoints &&
                evalResult.slices.map((slice) => {
                  const ptX = xScale(slice.xSample);
                  const ptY = yScale(slice.height);
                  return (
                    <g key={`pt-${slice.index}`}>
                      <circle cx={ptX} cy={ptY} r="3.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
                    </g>
                  );
                })}
            </svg>

            {/* Quick Caption */}
            <div className="mt-2 flex flex-wrap items-center justify-between px-2 text-[11px] text-slate-400">
              <span>
                {isTr ? 'Δx = ' : 'Δx = '}
                <strong className="font-mono text-sky-300">{evalResult.dx.toFixed(4)}</strong>
              </span>
              <span>
                {isTr ? 'Dikdörtgen Sayısı n = ' : 'Rectangle Count n = '}
                <strong className="font-mono text-amber-300">{evalResult.n}</strong>
              </span>
              <span>
                {isTr ? 'Yöntem: ' : 'Method: '}
                <strong className="text-slate-200">{method.toUpperCase()}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          {/* Slider n Card */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {isTr ? 'Bölüntü Sayısı (n)' : 'Partition Count (n)'}
            </h3>

            <div className="mt-3">
              <div className="flex justify-between text-xs font-mono text-slate-300">
                <label htmlFor="finite-sum-n-slider">
                  {isTr ? 'Dikdörtgen Sayısı (n)' : 'Rectangles (n)'}
                </label>
                <span className="font-bold text-amber-400">{n}</span>
              </div>
              <input
                id="finite-sum-n-slider"
                type="range"
                min={2}
                max={64}
                step={1}
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-400"
              />

              {/* Quick Presets for n */}
              <div className="mt-2.5 flex justify-between gap-1">
                {[4, 8, 16, 32].map((presetN) => (
                  <button
                    key={presetN}
                    type="button"
                    onClick={() => setN(presetN)}
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-bold ${
                      n === presetN
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    n={presetN}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Button */}
            <button
              id="finite-sum-reset-btn"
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
                  checked={showRectangles}
                  onChange={(e) => setShowRectangles(e.target.checked)}
                  className="rounded border-slate-600 bg-slate-700 accent-sky-400"
                />
                <span>{isTr ? 'Riemann Dikdörtgenleri / Yamukları' : 'Riemann Rectangles / Polygons'}</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCurve}
                  onChange={(e) => setShowCurve(e.target.checked)}
                  className="rounded border-slate-600 bg-slate-700 accent-slate-400"
                />
                <span>{isTr ? 'Sürekli Eğri y = f(x)' : 'Continuous Curve y = f(x)'}</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSamplePoints}
                  onChange={(e) => setShowSamplePoints(e.target.checked)}
                  className="rounded border-slate-600 bg-slate-700 accent-amber-400"
                />
                <span>{isTr ? 'Örnek Nokta Yükseklikleri' : 'Sample Point Markers'}</span>
              </label>
            </div>
          </div>

          {/* Analytical Result Card */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              {isTr ? 'Alan Yaklaşımı Özeti' : 'Area Estimation Summary'}
            </span>

            <div className="mt-2 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-slate-300">
                <span>{isTr ? 'Hesaplanan Toplam S_n:' : 'Calculated Sum S_n:'}</span>
                <span className="font-bold text-amber-300">
                  {evalResult.estimatedArea.toFixed(5)}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>{isTr ? 'Kesin Analitik Alan:' : 'Exact Analytical Area:'}</span>
                <span className="font-semibold text-emerald-300">
                  {evalResult.exactArea.toFixed(5)}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>{isTr ? 'Mutlak Hata |S_n - A|:' : 'Absolute Error:'}</span>
                <span className="font-semibold text-sky-300">
                  {evalResult.absoluteError.toFixed(5)}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>{isTr ? 'Yüzde Hata:' : 'Relative Error:'}</span>
                <span className="font-semibold text-indigo-300">
                  {evalResult.relativeErrorPercent.toFixed(2)}%
                </span>
              </div>
            </div>

            {/* Upper / Lower Sum status */}
            <div className="mt-3 rounded-lg bg-slate-900/80 p-2.5 text-center text-xs">
              {evalResult.isUpperSum ? (
                <span className="font-bold text-amber-300">
                  {isTr ? '▲ ÜST TOPLAM (Overestimate): S_n > Alan' : '▲ UPPER SUM (Overestimate): S_n > Area'}
                </span>
              ) : evalResult.isLowerSum ? (
                <span className="font-bold text-sky-300">
                  {isTr ? '▼ ALT TOPLAM (Underestimate): S_n < Alan' : '▼ LOWER SUM (Underestimate): S_n < Area'}
                </span>
              ) : (
                <span className="font-semibold text-emerald-300">
                  {isTr ? '◆ DENGELİ YAKLAŞIM (MRAM / Yamuk)' : '◆ BALANCED APPROXIMATION'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Slices Breakdown Table */}
      <div className="mt-6">
        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-300">
          {isTr ? `Alt Aralık Dilim Tablosu (${evalResult.slices.length} Dilim)` : `Subinterval Slices Table (${evalResult.slices.length} Slices)`}
        </h3>
        <div className="max-h-60 overflow-y-auto rounded-xl border border-slate-700/70 bg-slate-950/60">
          <table className="min-w-full text-left text-xs">
            <thead className="sticky top-0 border-b border-slate-800 bg-slate-900 font-mono text-[11px] text-slate-400">
              <tr>
                <th scope="col" className="px-3 py-2">{isTr ? 'Dilim (k)' : 'Slice (k)'}</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Alt Aralık [x_{k-1}, x_k]' : 'Subinterval [x_{k-1}, x_k]'}</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Örnek Nokta c_k' : 'Sample Point c_k'}</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Yükseklik f(c_k)' : 'Height f(c_k)'}</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Dilim Alanı ΔA_k' : 'Slice Area ΔA_k'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
              {evalResult.slices.map((slice) => (
                <tr key={slice.index} className={slice.index % 2 === 0 ? 'bg-slate-900/30' : 'bg-transparent'}>
                  <td className="px-3 py-1.5 font-bold text-amber-400">{slice.index}</td>
                  <td className="px-3 py-1.5">[{slice.xLeft.toFixed(3)}, {slice.xRight.toFixed(3)}]</td>
                  <td className="px-3 py-1.5 text-sky-300">{slice.xSample.toFixed(3)}</td>
                  <td className="px-3 py-1.5">{slice.height.toFixed(4)}</td>
                  <td className="px-3 py-1.5 font-semibold text-emerald-300">{slice.area.toFixed(5)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
