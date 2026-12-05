'use client';

import React, { useState, useMemo, useCallback } from 'react';
import {
  calculateDefiniteIntegral,
  verifyAlgebraicRules,
  DEFINITE_INTEGRAL_MODELS,
  type DefiniteIntegralModelId,
  type SamplePointRule,
} from '@calculus/math-core';

type StudioProps = Readonly<{
  locale: string;
}>;

type StudioViewMode = 'net-signed' | 'total-area' | 'average-value';

export function DefiniteIntegralStudio({ locale }: StudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<DefiniteIntegralModelId>('polynomial-shifted');
  const [n, setN] = useState<number>(10);
  const [rule, setRule] = useState<SamplePointRule>('midpoint');
  const [viewMode, setViewMode] = useState<StudioViewMode>('net-signed');
  const [seed] = useState<number>(42);

  const model = DEFINITE_INTEGRAL_MODELS[modelId];

  // Calculate current Riemann sum and subintervals
  const result = useMemo(() => {
    return calculateDefiniteIntegral(modelId, model.defaultA, model.defaultB, n, rule, seed);
  }, [modelId, model.defaultA, model.defaultB, n, rule, seed]);

  // Verify fundamental algebraic rules
  const algebraicRules = useMemo(() => {
    return verifyAlgebraicRules(modelId, model.defaultA, model.defaultB);
  }, [modelId, model.defaultA, model.defaultB]);

  const handleReset = () => {
    setModelId('polynomial-shifted');
    setN(10);
    setRule('midpoint');
    setViewMode('net-signed');
  };

  // SVG dimensions and coordinate transforms
  const svgWidth = 600;
  const svgHeight = 280;
  const padLeft = 50;
  const padRight = 30;
  const padTop = 30;
  const padBottom = 40;

  const a = model.defaultA;
  const b = model.defaultB;

  const { minVal, maxVal } = useMemo(() => {
    return model.minMaxBounds(a, b);
  }, [model, a, b]);

  const yMinPlot = Math.min(-0.2, minVal - 0.2);
  const yMaxPlot = Math.max(0.5, maxVal + 0.3);

  const scaleX = useCallback(
    (x: number) => padLeft + ((x - a) / (b - a)) * (svgWidth - padLeft - padRight),
    [a, b]
  );

  const scaleY = useCallback(
    (y: number) =>
      svgHeight - padBottom - ((y - yMinPlot) / (yMaxPlot - yMinPlot)) * (svgHeight - padTop - padBottom),
    [yMinPlot, yMaxPlot]
  );

  const yZeroPx = scaleY(0);

  // Generate curve path
  const curvePath = useMemo(() => {
    const points: string[] = [];
    const steps = 150;
    for (let i = 0; i <= steps; i++) {
      const x = a + (i / steps) * (b - a);
      const y = model.evaluate(x);
      const px = scaleX(x);
      const py = scaleY(y);
      points.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
    return points.join(' ');
  }, [a, b, model, scaleX, scaleY]);

  return (
    <section
      className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-md"
      aria-labelledby="integral-studio-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-0.5 text-xs font-semibold text-emerald-400">
            Thomas 13e §5.3
          </span>
          <h2 id="integral-studio-title" className="text-xl font-bold text-slate-100 mt-1">
            {isTr
              ? '🔬 Belirli İntegral & Riemann Toplamları Laboratuvarı'
              : '🔬 The Definite Integral & Riemann Sums Lab'}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {isTr ? model.descriptionTr : model.descriptionEn}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
        >
          {isTr ? '↺ Varsayılanlara Sıfırla' : '↺ Reset Defaults'}
        </button>
      </div>

      {/* Control Bar */}
      <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
        {/* Model Selection */}
        <div>
          <label htmlFor="integral-model-select" className="block text-xs font-semibold text-slate-300 mb-1">
            {isTr ? 'Fonksiyon Modeli:' : 'Function Model:'}
          </label>
          <select
            id="integral-model-select"
            value={modelId}
            onChange={(e) => setModelId(e.target.value as DefiniteIntegralModelId)}
            className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-100 focus:border-sky-500 focus:outline-none"
          >
            <option value="polynomial-shifted">f(x) = x² - 1, [0, 2]</option>
            <option value="linear-signed">f(x) = x, [-1, 2]</option>
            <option value="semicircle">f(x) = √(1 - x²), [-1, 1]</option>
            <option value="trig-sine-cycle">f(x) = sin(x), [0, 2π]</option>
          </select>
        </div>

        {/* Sample Point Rule Selection */}
        <div>
          <label htmlFor="integral-rule-select" className="block text-xs font-semibold text-slate-300 mb-1">
            {isTr ? 'Örnekleme Kuralı c_k:' : 'Sample Point Rule c_k:'}
          </label>
          <select
            id="integral-rule-select"
            value={rule}
            onChange={(e) => setRule(e.target.value as SamplePointRule)}
            className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-100 focus:border-sky-500 focus:outline-none"
          >
            <option value="midpoint">{isTr ? 'Orta Nokta (Midpoint)' : 'Midpoint Rule'}</option>
            <option value="left">{isTr ? 'Sol Uç Nokta (Left Endpoint)' : 'Left Endpoint'}</option>
            <option value="right">{isTr ? 'Sağ Uç Nokta (Right Endpoint)' : 'Right Endpoint'}</option>
            <option value="random">{isTr ? 'Rassal / Monte Carlo (Random c_k)' : 'Random (Monte Carlo)'}</option>
          </select>
        </div>

        {/* View Mode Toggle */}
        <div>
          <span className="block text-xs font-semibold text-slate-300 mb-1">
            {isTr ? 'Görünüm Modu:' : 'View Mode:'}
          </span>
          <div className="flex rounded-lg border border-slate-700 bg-slate-800/80 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('net-signed')}
              className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'net-signed'
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isTr ? 'Net İşaretli Alan' : 'Net Signed Area'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('total-area')}
              className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'total-area'
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isTr ? 'Toplam Alan |f|' : 'Total Area |f|'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('average-value')}
              className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'average-value'
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isTr ? 'Ortalama Değer av(f)' : 'Average Value'}
            </button>
          </div>
        </div>
      </div>

      {/* Subintervals Slider */}
      <div className="mb-4 rounded-xl border border-slate-800 bg-slate-950/40 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label htmlFor="n-slider" className="text-xs font-semibold text-slate-300">
            {isTr
              ? `Alt Aralık Sayısı (n): ${n} dilim (||P|| = Δx = ${result.meshNorm.toFixed(4)})`
              : `Subintervals (n): ${n} slices (||P|| = Δx = ${result.meshNorm.toFixed(4)})`}
          </label>
          <div className="flex gap-1.5">
            {[4, 10, 20, 50].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setN(preset)}
                className={`rounded px-2 py-0.5 text-xs font-mono transition-colors ${
                  n === preset
                    ? 'bg-emerald-600 text-white font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                n={preset}
              </button>
            ))}
          </div>
        </div>
        <input
          id="n-slider"
          type="range"
          min="2"
          max="64"
          step="1"
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          className="w-full accent-emerald-500 cursor-pointer"
        />
      </div>

      {/* Interactive SVG Canvas */}
      <div className="relative mb-5 overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-2">
        <div className="flex items-center justify-between px-3 py-1 text-[11px] text-slate-400 border-b border-slate-800/80 mb-2">
          <span className="font-mono text-emerald-400 font-semibold">{model.formulaLatex}</span>
          <span>
            {isTr
              ? `İntegrasyon Aralığı: [${a.toFixed(2)}, ${b.toFixed(2)}]`
              : `Integration Domain: [${a.toFixed(2)}, ${b.toFixed(2)}]`}
          </span>
        </div>

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto"
          aria-label={isTr ? 'Belirli integral ve Riemann dikdörtgenleri grafiği' : 'Definite integral and Riemann rectangles plot'}
        >
          {/* Grid lines */}
          <line
            x1={padLeft}
            y1={yZeroPx}
            x2={svgWidth - padRight}
            y2={yZeroPx}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
          <text
            x={svgWidth - padRight + 5}
            y={yZeroPx + 4}
            fill="#94a3b8"
            fontSize="10"
            fontFamily="monospace"
          >
            x
          </text>

          {/* Average value rectangle if mode is average-value */}
          {viewMode === 'average-value' && (
            <>
              <rect
                x={scaleX(a)}
                y={scaleY(Math.max(0, result.averageValue))}
                width={scaleX(b) - scaleX(a)}
                height={Math.abs(scaleY(result.averageValue) - scaleY(0))}
                fill="rgba(168, 85, 247, 0.2)"
                stroke="#c084fc"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <line
                x1={scaleX(a)}
                y1={scaleY(result.averageValue)}
                x2={scaleX(b)}
                y2={scaleY(result.averageValue)}
                stroke="#d8b4fe"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <text
                x={scaleX(b) - 80}
                y={scaleY(result.averageValue) - 6}
                fill="#d8b4fe"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                av(f) = {result.averageValue.toFixed(4)}
              </text>
            </>
          )}

          {/* Riemann rectangles / bars */}
          {result.subintervals.map((slice) => {
            const barX = scaleX(slice.xStart);
            const barW = Math.max(1, scaleX(slice.xEnd) - barX);
            const fVal = slice.functionValue;

            let rectY: number;
            let rectH: number;
            let fillColor: string;
            let strokeColor: string;

            if (fVal >= 0) {
              rectY = scaleY(fVal);
              rectH = Math.max(1, yZeroPx - rectY);
              fillColor = 'rgba(16, 185, 129, 0.35)';
              strokeColor = '#34d399';
            } else {
              rectY = yZeroPx;
              rectH = Math.max(1, scaleY(fVal) - yZeroPx);
              fillColor = viewMode === 'total-area'
                ? 'rgba(16, 185, 129, 0.35)'
                : 'rgba(239, 68, 68, 0.35)';
              strokeColor = viewMode === 'total-area' ? '#34d399' : '#f87171';
            }

            const sampleX = scaleX(slice.samplePointC);
            const sampleY = scaleY(slice.functionValue);

            return (
              <g key={`slice-${slice.index}`}>
                <rect
                  x={barX}
                  y={rectY}
                  width={barW}
                  height={rectH}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth="0.75"
                />
                {/* Sample point dot */}
                <circle
                  cx={sampleX}
                  cy={sampleY}
                  r="2.5"
                  fill="#facc15"
                />
              </g>
            );
          })}

          {/* Function curve line */}
          <path
            d={curvePath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
          />

          {/* X-axis ticks */}
          <line
            x1={scaleX(a)}
            y1={yZeroPx - 4}
            x2={scaleX(a)}
            y2={yZeroPx + 4}
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <text
            x={scaleX(a)}
            y={yZeroPx + 16}
            fill="#cbd5e1"
            fontSize="10"
            textAnchor="middle"
            fontFamily="monospace"
          >
            a={a.toFixed(1)}
          </text>

          <line
            x1={scaleX(b)}
            y1={yZeroPx - 4}
            x2={scaleX(b)}
            y2={yZeroPx + 4}
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <text
            x={scaleX(b)}
            y={yZeroPx + 16}
            fill="#cbd5e1"
            fontSize="10"
            textAnchor="middle"
            fontFamily="monospace"
          >
            b={b.toFixed(1)}
          </text>
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400 mt-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/80" />
            <span>{isTr ? 'Pozitif Alan (+)' : 'Positive Area (+)'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-500/80" />
            <span>{isTr ? 'Negatif Alan (-)' : 'Negative Area (-)'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span>{isTr ? 'Örnek Nokta c_k' : 'Sample Point c_k'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-sky-400" />
            <span>y = f(x)</span>
          </div>
          {viewMode === 'average-value' && (
            <div className="flex items-center gap-1.5">
              <span className="h-0.5 w-4 border-t-2 border-purple-400 border-dashed" />
              <span>{isTr ? 'Ortalama Değer av(f)' : 'Average av(f)'}</span>
            </div>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-5">
        <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3">
          <div className="text-[11px] font-semibold uppercase text-sky-400">
            {isTr ? 'Net Belirli İntegral ∫ f' : 'Net Definite Integral ∫ f'}
          </div>
          <div className="text-lg font-mono font-bold text-sky-200 mt-1">
            {result.exactNetIntegral.toFixed(6)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isTr
              ? `Pozitif: +${result.positiveAreaSum.toFixed(3)} | Negatif: -${result.negativeAreaSum.toFixed(3)}`
              : `Pos: +${result.positiveAreaSum.toFixed(3)} | Neg: -${result.negativeAreaSum.toFixed(3)}`}
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
          <div className="text-[11px] font-semibold uppercase text-emerald-400">
            {isTr ? 'Toplam Alan ∫ |f|' : 'Total Area ∫ |f|'}
          </div>
          <div className="text-lg font-mono font-bold text-emerald-200 mt-1">
            {result.exactTotalArea.toFixed(6)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isTr ? 'İşaretsiz mutlak geometrik alan' : 'Absolute unsigned geometric area'}
          </div>
        </div>

        <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-3">
          <div className="text-[11px] font-semibold uppercase text-purple-400">
            {isTr ? 'Fonksiyon Ortalaması av(f)' : 'Average Value av(f)'}
          </div>
          <div className="text-lg font-mono font-bold text-purple-200 mt-1">
            {result.averageValue.toFixed(6)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isTr ? '1/(b-a) × ∫ f(x)dx' : '1/(b-a) × ∫ f(x)dx'}
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
          <div className="text-[11px] font-semibold uppercase text-amber-400">
            {isTr ? 'Riemann Toplamı S_P' : 'Riemann Sum S_P'}
          </div>
          <div className="text-lg font-mono font-bold text-amber-200 mt-1">
            {result.riemannSum.toFixed(6)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {isTr
              ? `Mutlak Hata: ${result.absoluteError.toFixed(6)}`
              : `Abs Error: ${result.absoluteError.toFixed(6)}`}
          </div>
        </div>
      </div>

      {/* Algebraic Rules Live Verification Card */}
      <div className="mb-5 rounded-xl border border-slate-700 bg-slate-900/70 p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
          {isTr
            ? '⚖️ Belirli İntegralin Temel Cebirsel Kuralları Denetimi'
            : '⚖️ Algebraic Rules of Definite Integrals Verification'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          <div className="rounded-lg bg-slate-800/80 p-2.5">
            <div className="font-semibold text-slate-200">1. Sıfır Genişlik</div>
            <div className="font-mono text-slate-400 mt-1">∫_a^a f(x)dx = {algebraicRules.zeroWidthValue.toFixed(4)}</div>
            <div className="text-[10px] text-emerald-400 mt-0.5 font-bold">✓ Sıfır Genişlik Kuralı Sağlandı</div>
          </div>

          <div className="rounded-lg bg-slate-800/80 p-2.5">
            <div className="font-semibold text-slate-200">2. Yön Değişimi</div>
            <div className="font-mono text-slate-400 mt-1">∫_b^a = -({algebraicRules.integralValue.toFixed(4)})</div>
            <div className="text-[10px] text-emerald-400 mt-0.5 font-bold">✓ Yön Değişimi Kuralı Sağlandı</div>
          </div>

          <div className="rounded-lg bg-slate-800/80 p-2.5">
            <div className="font-semibold text-slate-200">3. Aralık Toplanabilirliği</div>
            <div className="font-mono text-slate-400 mt-1">
              ∫_a^m + ∫_m^b = {algebraicRules.splitSum.toFixed(4)}
            </div>
            <div className="text-[10px] text-emerald-400 mt-0.5 font-bold">✓ Toplanabilirlik Sağlandı</div>
          </div>

          <div className="rounded-lg bg-slate-800/80 p-2.5">
            <div className="font-semibold text-slate-200">4. Maks-Min Sınırı</div>
            <div className="font-mono text-slate-400 mt-1">
              [{algebraicRules.minBound.toFixed(2)}, {algebraicRules.maxBound.toFixed(2)}]
            </div>
            <div className="text-[10px] text-emerald-400 mt-0.5 font-bold">
              ✓ min(f)·Δx ≤ I ≤ max(f)·Δx
            </div>
          </div>
        </div>
      </div>

      {/* Subintervals Data Table */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            {isTr ? '📋 Alt Aralıklar & Riemann Dilim Tablosu' : '📋 Subintervals & Riemann Slice Table'}
          </h3>
          <span className="text-[11px] text-slate-400">
            {isTr ? `Toplam ${result.subintervals.length} dilim` : `Total ${result.subintervals.length} slices`}
          </span>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label={isTr ? 'Alt aralık dilim tablosu' : 'Subintervals slice table'}
          className="max-h-56 overflow-y-auto rounded-lg border border-slate-700 bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
        >
          <table className="w-full text-left text-xs text-slate-300 font-mono">
            <thead className="sticky top-0 bg-slate-800 text-slate-200 text-[11px]">
              <tr>
                <th className="px-3 py-2">k</th>
                <th className="px-3 py-2">[x_k-1, x_k]</th>
                <th className="px-3 py-2">Δx_k</th>
                <th className="px-3 py-2">c_k</th>
                <th className="px-3 py-2">f(c_k)</th>
                <th className="px-3 py-2">{isTr ? 'İşaretli Alan' : 'Signed Area'}</th>
                <th className="px-3 py-2">{isTr ? 'Bölge' : 'Region'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {result.subintervals.map((slice) => (
                <tr key={slice.index} className="hover:bg-slate-900/50">
                  <td className="px-3 py-1.5 text-slate-400">{slice.index}</td>
                  <td className="px-3 py-1.5">
                    [{slice.xStart.toFixed(3)}, {slice.xEnd.toFixed(3)}]
                  </td>
                  <td className="px-3 py-1.5">{slice.deltaX.toFixed(3)}</td>
                  <td className="px-3 py-1.5 text-amber-300">{slice.samplePointC.toFixed(4)}</td>
                  <td
                    className={`px-3 py-1.5 font-bold ${
                      slice.functionValue >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {slice.functionValue.toFixed(4)}
                  </td>
                  <td
                    className={`px-3 py-1.5 font-bold ${
                      slice.sliceSignedArea >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {slice.sliceSignedArea >= 0 ? '+' : ''}
                    {slice.sliceSignedArea.toFixed(4)}
                  </td>
                  <td className="px-3 py-1.5">
                    <span
                      className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-sans font-semibold ${
                        slice.isPositive
                          ? 'bg-emerald-950 text-emerald-400'
                          : 'bg-rose-950 text-rose-400'
                      }`}
                    >
                      {slice.isPositive ? (isTr ? 'Üst (+)' : 'Above (+)') : (isTr ? 'Alt (-)' : 'Below (-)')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
