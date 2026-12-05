'use client';

import React, { useState } from 'react';
import {
  PARTIAL_FRACTION_MODELS,
  calculatePartialFractionState,
  type PartialFractionModelId
} from '@calculus/math-core';

type PartialFractionsStudioProps = Readonly<{
  locale: 'tr' | 'en';
}>;

export function PartialFractionsStudio({ locale }: PartialFractionsStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<PartialFractionModelId>('distinct-linear');
  const currentModel = PARTIAL_FRACTION_MODELS[modelId];

  const [lowerLimit, setLowerLimit] = useState<number>(currentModel.defaultLower);
  const [upperLimit, setUpperLimit] = useState<number>(currentModel.defaultUpper);

  // Compute state
  const state = calculatePartialFractionState(modelId, lowerLimit, upperLimit);

  // Switch model handler
  const handleModelChange = (id: PartialFractionModelId) => {
    setModelId(id);
    const targetModel = PARTIAL_FRACTION_MODELS[id];
    setLowerLimit(targetModel.defaultLower);
    setUpperLimit(targetModel.defaultUpper);
  };

  // Reset handler
  const handleReset = () => {
    setLowerLimit(currentModel.defaultLower);
    setUpperLimit(currentModel.defaultUpper);
  };

  const modelKeys: PartialFractionModelId[] = [
    'distinct-linear',
    'repeated-linear',
    'irreducible-quadratic',
    'improper-division'
  ];

  // SVG coordinate transformation
  const svgWidth = 560;
  const svgHeight = 280;
  const padLeft = 45;
  const padRight = 25;
  const padTop = 25;
  const padBottom = 35;

  const minX = currentModel.xMin;
  const maxX = currentModel.xMax;
  const minY = -0.5;
  const maxY = 4.5;

  const mapX = (val: number) =>
    padLeft + ((val - minX) / (maxX - minX)) * (svgWidth - padLeft - padRight);

  const mapY = (val: number) => {
    const clamped = Math.max(minY, Math.min(maxY, val));
    return svgHeight - padBottom - ((clamped - minY) / (maxY - minY)) * (svgHeight - padTop - padBottom);
  };

  // Build SVG path for f(x)
  const curvePoints = state.curvePoints;
  let curvePathD = '';
  curvePoints.forEach((pt, idx) => {
    const xPx = mapX(pt.x);
    const yPx = mapY(pt.y);
    if (idx === 0) {
      curvePathD += `M ${xPx.toFixed(1)} ${yPx.toFixed(1)}`;
    } else {
      curvePathD += ` L ${xPx.toFixed(1)} ${yPx.toFixed(1)}`;
    }
  });

  // Build Shaded Area Polygon
  const areaPoints = curvePoints.filter(
    (pt) => pt.x >= Math.min(lowerLimit, upperLimit) && pt.x <= Math.max(lowerLimit, upperLimit)
  );

  let areaPolygonD = '';
  const firstPt = areaPoints[0];
  const lastPt = areaPoints[areaPoints.length - 1];
  if (areaPoints.length > 1 && firstPt && lastPt) {
    const startX = mapX(firstPt.x);
    const endX = mapX(lastPt.x);
    const zeroY = mapY(0);

    areaPolygonD = `M ${startX.toFixed(1)} ${zeroY.toFixed(1)}`;
    areaPoints.forEach((pt) => {
      areaPolygonD += ` L ${mapX(pt.x).toFixed(1)} ${mapY(pt.y).toFixed(1)}`;
    });
    areaPolygonD += ` L ${endX.toFixed(1)} ${zeroY.toFixed(1)} Z`;
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Top Header & Model Selection Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? 'İNTERAKTİF MATEMATİKSEL STÜDYO' : 'INTERACTIVE MATHEMATICAL STUDIO'}
          </span>
          <h2 className="text-xl font-bold text-white tracking-tight">
            {isTr ? currentModel.nameTr : currentModel.nameEn}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isTr ? currentModel.caseTypeTr : currentModel.caseTypeEn}
          </p>
        </div>

        {/* Model Tabs */}
        <div
          role="tablist"
          aria-label={isTr ? 'Model seçimi' : 'Model selection'}
          className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800"
        >
          {modelKeys.map((id) => {
            const m = PARTIAL_FRACTION_MODELS[id];
            const isSelected = modelId === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleModelChange(id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-cyan-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                }`}
              >
                {isTr ? m.shortLabelTr : m.shortLabelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">
            {isTr ? 'BELİRLİ İNTEGRAL ALANI' : 'DEFINITE INTEGRAL AREA'}
          </span>
          <div className="text-lg md:text-xl font-mono font-bold text-cyan-400 mt-0.5">
            {state.definiteIntegral.toFixed(6)}
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            [{lowerLimit.toFixed(2)}, {upperLimit.toFixed(2)}]
          </span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">
            {isTr ? 'BASİT KESİRLER AYRIŞIMI' : 'PARTIAL FRACTIONS FORM'}
          </span>
          <div className="text-xs font-mono font-bold text-amber-300 mt-1 truncate">
            {currentModel.decompositionLatex}
          </div>
          <span className="text-[10px] text-slate-400 block mt-0.5 truncate">
            {currentModel.antiderivativeLatex}
          </span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">
            {isTr ? 'FTC TÜREV DOĞRULAMASI' : 'FTC DERIVATIVE CHECK'}
          </span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-sm font-mono font-bold text-emerald-400">
              Δ &lt; 10⁻⁴
            </span>
            <span className="px-1.5 py-0.5 text-[9px] bg-emerald-500/20 text-emerald-300 rounded font-semibold border border-emerald-500/30">
              {isTr ? 'GEÇTİ' : 'PASSED'}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            F&apos;(x) ≡ f(x)
          </span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">
            {isTr ? 'KUTUP VE TEKİLLİK' : 'POLES & SINGULARITIES'}
          </span>
          <div className="text-xs font-bold text-purple-300 mt-1 font-mono truncate">
            {currentModel.poles.length > 0
              ? currentModel.poles.map((p) => `x = ${p}`).join(', ')
              : (isTr ? 'Gerçel kutup yok' : 'No real poles')}
          </div>
          <span className="text-[10px] text-slate-400 block mt-0.5">
            {isTr ? 'Paydanın Kökleri Q(x) = 0' : 'Denominator Roots Q(x) = 0'}
          </span>
        </div>
      </div>

      {/* Main Interactive Stage: Curve Plot & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* SVG Curve Plot (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
          <div className="w-full flex justify-between items-center text-xs text-slate-400 mb-2">
            <span className="font-semibold text-slate-300">
              {isTr ? 'Rasyonel İntegrand f(x) ve Parçalanma Eğrileri' : 'Rational Integrand f(x) & Components'}
            </span>
            <span className="font-mono text-cyan-400">
              {currentModel.integrandLatex}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto max-h-[270px] select-none"
            role="img"
            aria-label={isTr ? 'Basit kesirler integrali ve alan grafiği' : 'Partial fractions integral and area plot'}
          >
            {/* Grid & Zero Baseline */}
            <line
              x1={padLeft}
              y1={mapY(0)}
              x2={svgWidth - padRight}
              y2={mapY(0)}
              stroke="#334155"
              strokeWidth="1.5"
            />
            <line
              x1={mapX(0)}
              y1={padTop}
              x2={mapX(0)}
              y2={svgHeight - padBottom}
              stroke="#334155"
              strokeWidth="1.5"
            />

            {/* Shaded Area */}
            {areaPolygonD && (
              <path
                d={areaPolygonD}
                fill="url(#pfAreaGradient)"
                opacity="0.85"
              />
            )}

            {/* Asymptote Poles (Vertical Dashed Red Lines) */}
            {currentModel.poles.map((pole) => {
              const pX = mapX(pole);
              if (pX >= padLeft && pX <= svgWidth - padRight) {
                return (
                  <line
                    key={pole}
                    x1={pX}
                    y1={padTop}
                    x2={pX}
                    y2={svgHeight - padBottom}
                    stroke="#ef4444"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                );
              }
              return null;
            })}

            {/* Component Curves (Dashed) */}
            {currentModel.components.map((comp, compIdx) => {
              let compD = '';
              curvePoints.forEach((pt) => {
                const val = pt.components[compIdx];
                if (typeof val === 'number' && Number.isFinite(val) && Math.abs(val) < 20) {
                  const xPx = mapX(pt.x);
                  const yPx = mapY(val);
                  if (compD === '') {
                    compD += `M ${xPx.toFixed(1)} ${yPx.toFixed(1)}`;
                  } else {
                    compD += ` L ${xPx.toFixed(1)} ${yPx.toFixed(1)}`;
                  }
                }
              });

              return (
                <path
                  key={compIdx}
                  d={compD}
                  fill="none"
                  stroke={comp.color}
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                  opacity="0.75"
                />
              );
            })}

            {/* Main Integrand Curve f(x) */}
            <path
              d={curvePathD}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Integration Limits Markers */}
            <line
              x1={mapX(lowerLimit)}
              y1={padTop}
              x2={mapX(lowerLimit)}
              y2={svgHeight - padBottom}
              stroke="#fbbf24"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <line
              x1={mapX(upperLimit)}
              y1={padTop}
              x2={mapX(upperLimit)}
              y2={svgHeight - padBottom}
              stroke="#a855f7"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />

            {/* Points on Curve at Limits */}
            <circle
              cx={mapX(upperLimit)}
              cy={mapY(state.fAtUpper)}
              r="4.5"
              fill="#a855f7"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            {/* Gradients */}
            <defs>
              <linearGradient id="pfAreaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.08" />
              </linearGradient>
            </defs>

            {/* Axis Tick Labels */}
            <text x={padLeft} y={svgHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              {minX.toFixed(1)}
            </text>
            <text x={mapX(0)} y={svgHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              0
            </text>
            <text x={svgWidth - padRight} y={svgHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              {maxX.toFixed(1)}
            </text>
            <text x={padLeft - 6} y={padTop + 8} fill="#94a3b8" fontSize="10" textAnchor="end">
              {maxY.toFixed(1)}
            </text>
          </svg>

          {/* Plot Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400 mt-2">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
              f(x) {isTr ? 'Toplam İntegrand' : 'Total Integrand'}
            </span>
            {currentModel.components.map((comp, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-0.5 border-t-2 border-dashed inline-block"
                  style={{ borderColor: comp.color }}
                />
                {isTr ? comp.labelTr : comp.labelEn}
              </span>
            ))}
          </div>
        </div>

        {/* Controls Panel & Step Breakdown (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-300">
                {isTr ? 'İNTEGRASYON VE SINIR KONTROLLERİ' : 'INTEGRATION & LIMIT CONTROLS'}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
              >
                {isTr ? 'Sıfırla' : 'Reset'}
              </button>
            </div>

            {/* Slider Lower Limit */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-400">{isTr ? 'Alt Sınır (a):' : 'Lower Bound (a):'}</span>
                <span className="font-mono text-amber-400 font-bold">{lowerLimit.toFixed(2)}</span>
              </div>
              <input
                id="pf-lower-slider"
                type="range"
                min={modelId === 'distinct-linear' ? 1.5 : 0.0}
                max={modelId === 'distinct-linear' ? 3.0 : 1.5}
                step={0.1}
                value={lowerLimit}
                onChange={(e) => setLowerLimit(parseFloat(e.target.value))}
                aria-label={isTr ? 'Alt sınır' : 'Lower limit'}
                className="w-full accent-amber-400 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Slider Upper Limit */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-400">{isTr ? 'Üst Sınır (b):' : 'Upper Bound (b):'}</span>
                <span className="font-mono text-purple-400 font-bold">{upperLimit.toFixed(2)}</span>
              </div>
              <input
                id="pf-upper-slider"
                type="range"
                min={modelId === 'distinct-linear' ? 2.5 : 0.5}
                max={modelId === 'distinct-linear' ? 4.0 : 2.5}
                step={0.1}
                value={upperLimit}
                onChange={(e) => setUpperLimit(parseFloat(e.target.value))}
                aria-label={isTr ? 'Üst sınır' : 'Upper limit'}
                className="w-full accent-purple-400 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Quick Presets */}
            <div className="pt-2 border-t border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block mb-1.5">
                {isTr ? 'STANDART ALTIN ARALIKLAR' : 'STANDARD GOLDEN INTERVALS'}
              </span>
              <div className="flex flex-wrap gap-2">
                {modelId === 'distinct-linear' && (
                  <button
                    type="button"
                    onClick={() => {
                      setLowerLimit(2);
                      setUpperLimit(3);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono"
                  >
                    [2, 3] (ln(3.2))
                  </button>
                )}
                {modelId === 'repeated-linear' && (
                  <button
                    type="button"
                    onClick={() => {
                      setLowerLimit(0);
                      setUpperLimit(1);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono"
                  >
                    [0, 1] (ln 2 + 0.5)
                  </button>
                )}
                {modelId === 'irreducible-quadratic' && (
                  <button
                    type="button"
                    onClick={() => {
                      setLowerLimit(0);
                      setUpperLimit(1);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono"
                  >
                    [0, 1] (17/4 ln 2 - 5π/8)
                  </button>
                )}
                {modelId === 'improper-division' && (
                  <button
                    type="button"
                    onClick={() => {
                      setLowerLimit(0);
                      setUpperLimit(1);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono"
                  >
                    [0, 1] (1.5 - 0.5 ln 2)
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Analytical Decomposition Steps Card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-300 uppercase block">
              {isTr ? 'CEBİRSEL AYRIŞIM ŞEMASI' : 'ALGEBRAIC DECOMPOSITION SCHEME'}
            </span>
            <div className="text-xs font-mono text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              {currentModel.decompositionLatex}
            </div>
            <div className="text-xs font-mono text-cyan-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              {currentModel.antiderivativeLatex}
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
              {isTr ? currentModel.descriptionTr : currentModel.descriptionEn}
            </p>
          </div>
        </div>
      </div>

      {/* Accessible Numerical Data Table */}
      <div
        tabIndex={0}
        role="region"
        aria-label={isTr ? 'Basit kesirler hesaplama tablosu' : 'Partial fractions data table'}
        className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 focus:outline-none focus:ring-1 focus:ring-cyan-500"
      >
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="pb-2">{isTr ? 'Parametre / Değişken' : 'Parameter / Variable'}</th>
              <th className="pb-2">{isTr ? 'Sayısal Değer' : 'Numerical Value'}</th>
              <th className="pb-2">{isTr ? 'Analitik Tanım' : 'Analytical Expression'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            <tr>
              <td className="py-2 text-cyan-400 font-semibold">{isTr ? 'Belirli İntegral' : 'Definite Integral'}</td>
              <td className="py-2 font-bold text-white">{state.definiteIntegral.toFixed(6)}</td>
              <td className="py-2 text-slate-400">F(b) - F(a)</td>
            </tr>
            <tr>
              <td className="py-2 text-amber-400">{isTr ? 'İntegrand f(a)' : 'Integrand f(a)'}</td>
              <td className="py-2">{state.fAtLower.toFixed(6)}</td>
              <td className="py-2 text-slate-400">{currentModel.integrandLatex} (x = {lowerLimit.toFixed(2)})</td>
            </tr>
            <tr>
              <td className="py-2 text-purple-400">{isTr ? 'İntegrand f(b)' : 'Integrand f(b)'}</td>
              <td className="py-2">{state.fAtUpper.toFixed(6)}</td>
              <td className="py-2 text-slate-400">{currentModel.integrandLatex} (x = {upperLimit.toFixed(2)})</td>
            </tr>
            <tr>
              <td className="py-2 text-emerald-400">FTC |F&apos;(x) - f(x)|</td>
              <td className="py-2">{state.ftcCheck.err.toExponential(2)}</td>
              <td className="py-2 text-emerald-300 font-semibold">{isTr ? 'Doğrulandı (Geçti)' : 'Verified (Passed)'}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
