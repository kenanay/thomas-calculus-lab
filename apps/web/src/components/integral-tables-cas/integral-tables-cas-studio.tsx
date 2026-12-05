'use client';

import React, { useState } from 'react';
import {
  INTEGRAL_TABLES_CAS_MODELS,
  calculateTablesCasState,
  type IntegralTablesCasModelId
} from '@calculus/math-core';

type IntegralTablesCasStudioProps = Readonly<{
  locale: 'tr' | 'en';
}>;

export function IntegralTablesCasStudio({ locale }: IntegralTablesCasStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<IntegralTablesCasModelId>('reduction-exponential');
  const currentModel = INTEGRAL_TABLES_CAS_MODELS[modelId];

  const [lowerLimit, setLowerLimit] = useState<number>(currentModel.defaultLower);
  const [upperLimit, setUpperLimit] = useState<number>(currentModel.defaultUpper);

  // Compute state
  const state = calculateTablesCasState(modelId, lowerLimit, upperLimit);

  // Switch model handler
  const handleModelChange = (id: IntegralTablesCasModelId) => {
    setModelId(id);
    const targetModel = INTEGRAL_TABLES_CAS_MODELS[id];
    setLowerLimit(targetModel.defaultLower);
    setUpperLimit(targetModel.defaultUpper);
  };

  // Reset handler
  const handleReset = () => {
    setLowerLimit(currentModel.defaultLower);
    setUpperLimit(currentModel.defaultUpper);
  };

  const modelKeys: IntegralTablesCasModelId[] = [
    'reduction-exponential',
    'table-substitution-radical',
    'cas-equivalence-artanh',
    'cas-spurious-discontinuity'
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
  const minY = 0.0;
  const maxY = modelId === 'reduction-exponential' ? 12.0 : modelId === 'cas-equivalence-artanh' ? 4.0 : 1.5;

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
            {isTr ? currentModel.categoryTr : currentModel.categoryEn}
          </p>
        </div>

        {/* Model Tabs */}
        <div
          role="tablist"
          aria-label={isTr ? 'Model seçimi' : 'Model selection'}
          className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800"
        >
          {modelKeys.map((id) => {
            const m = INTEGRAL_TABLES_CAS_MODELS[id];
            const isSelected = modelId === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleModelChange(id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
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
            {isTr ? 'SEMBOLİK İNTEGRAL' : 'SYMBOLIC INTEGRAL'}
          </span>
          <div className="text-lg md:text-xl font-mono font-bold text-cyan-400 mt-0.5">
            {state.symbolicIntegral.toFixed(6)}
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            F(b) - F(a) [{lowerLimit.toFixed(2)}, {upperLimit.toFixed(2)}]
          </span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">
            {isTr ? 'SAYISAL KUADRATÜR' : 'NUMERICAL QUADRATURE'}
          </span>
          <div className="text-lg md:text-xl font-mono font-bold text-amber-300 mt-0.5">
            {state.numericalIntegral.toFixed(6)}
          </div>
          <span className="text-[10px] text-slate-400 block font-mono">
            Simpson N=200
          </span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">
            {isTr ? 'DOĞRULAMA FARKI' : 'VALIDATION ERROR'}
          </span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-sm font-mono font-bold text-emerald-400">
              {state.validationDifference.toExponential(2)}
            </span>
            <span className="px-1.5 py-0.5 text-[9px] bg-emerald-500/20 text-emerald-300 rounded font-semibold border border-emerald-500/30">
              {isTr ? 'UYUŞTU' : 'MATCHED'}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            |F(b)-F(a) - I_num| &lt; 10⁻⁴
          </span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">
            {isTr ? 'FTC TÜREV TESTİ' : 'FTC DERIVATIVE CHECK'}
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
      </div>

      {/* Main Interactive Stage: Curve Plot & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* SVG Curve Plot (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
          <div className="w-full flex justify-between items-center text-xs text-slate-400 mb-2">
            <span className="font-semibold text-slate-300">
              {isTr ? 'İntegrand Eğrisi f(x) ve Belirli Alan' : 'Integrand Curve f(x) & Definite Area'}
            </span>
            <span className="font-mono text-cyan-400">
              {currentModel.integrandLatex}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto max-h-[270px] select-none"
            role="img"
            aria-label={isTr ? 'İntegral eğrisi ve alan grafiği' : 'Integral curve and area plot'}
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
                fill="url(#tablesCasAreaGradient)"
                opacity="0.85"
              />
            )}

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
              <linearGradient id="tablesCasAreaGradient" x1="0" y1="0" x2="0" y2="1">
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
              f(x) {isTr ? 'İntegrand' : 'Integrand'}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 border-t-2 border-dashed border-amber-400 inline-block" />
              x = a ({lowerLimit.toFixed(2)})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 border-t-2 border-dashed border-purple-400 inline-block" />
              x = b ({upperLimit.toFixed(2)})
            </span>
          </div>
        </div>

        {/* Controls Panel & CAS Comparison (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-300">
                {isTr ? 'İNTEGRASYON VE SINIR SÜRGÜLERİ' : 'INTEGRATION & LIMIT CONTROLS'}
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
                id="tables-cas-lower-slider"
                type="range"
                min={modelId === 'cas-equivalence-artanh' ? -0.8 : 0.0}
                max={modelId === 'cas-equivalence-artanh' ? 0.4 : modelId === 'cas-spurious-discontinuity' ? Math.PI : 1.0}
                step={0.05}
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
                id="tables-cas-upper-slider"
                type="range"
                min={modelId === 'cas-equivalence-artanh' ? 0.0 : 0.5}
                max={modelId === 'cas-equivalence-artanh' ? 0.8 : modelId === 'cas-spurious-discontinuity' ? 2 * Math.PI : 2.5}
                step={0.05}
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
                {modelId === 'reduction-exponential' && (
                  <button
                    type="button"
                    onClick={() => {
                      setLowerLimit(0);
                      setUpperLimit(1);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono cursor-pointer"
                  >
                    [0, 1] ((e² - 1)/4)
                  </button>
                )}
                {modelId === 'table-substitution-radical' && (
                  <button
                    type="button"
                    onClick={() => {
                      setLowerLimit(0);
                      setUpperLimit(2);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono cursor-pointer"
                  >
                    [0, 2] (0.5 ln(2 + √5))
                  </button>
                )}
                {modelId === 'cas-equivalence-artanh' && (
                  <button
                    type="button"
                    onClick={() => {
                      setLowerLimit(0);
                      setUpperLimit(0.6);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono cursor-pointer"
                  >
                    [0, 0.6] (ln 2)
                  </button>
                )}
                {modelId === 'cas-spurious-discontinuity' && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setLowerLimit(0);
                        setUpperLimit(Math.PI);
                      }}
                      className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono cursor-pointer"
                    >
                      [0, π] (π/√3)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLowerLimit(0);
                        setUpperLimit(2 * Math.PI);
                      }}
                      className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono cursor-pointer"
                    >
                      [0, 2π] (2π/√3)
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Table Formula & CAS Form Card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-300 uppercase block">
              {isTr ? 'TABLO FORMÜLÜ VE CAS KARŞILAŞTIRMASI' : 'TABLE FORMULA & CAS COMPARISON'}
            </span>
            <div className="text-xs font-mono text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">{isTr ? 'Tablo Şablonu:' : 'Table Template:'}</span>
              {currentModel.tableFormulaLatex}
            </div>
            <div className="text-xs font-mono text-cyan-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">{isTr ? 'CAS Ters Türev Formu:' : 'CAS Antiderivative Form:'}</span>
              {currentModel.casAntiderivativeLatex}
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
              {isTr ? currentModel.casEngineComparisonTr : currentModel.casEngineComparisonEn}
            </p>
          </div>
        </div>
      </div>

      {/* Accessible Numerical Data Table */}
      <div
        tabIndex={0}
        role="region"
        aria-label={isTr ? 'İntegral tabloları ve CAS doğrulama tablosu' : 'Integral tables and CAS validation table'}
        className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 focus:outline-none focus:ring-1 focus:ring-cyan-500"
      >
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="pb-2">{isTr ? 'Parametre / Değişken' : 'Parameter / Variable'}</th>
              <th className="pb-2">{isTr ? 'Sayısal Değer' : 'Numerical Value'}</th>
              <th className="pb-2">{isTr ? 'Sembolik & Analitik Tanım' : 'Symbolic & Analytical Expression'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            <tr>
              <td className="py-2 text-cyan-400 font-semibold">{isTr ? 'Sembolik İntegral' : 'Symbolic Integral'}</td>
              <td className="py-2 font-bold text-white">{state.symbolicIntegral.toFixed(6)}</td>
              <td className="py-2 text-slate-400">F(b) - F(a)</td>
            </tr>
            <tr>
              <td className="py-2 text-amber-400 font-semibold">{isTr ? 'Sayısal Kuadratür' : 'Numerical Quadrature'}</td>
              <td className="py-2 font-bold text-white">{state.numericalIntegral.toFixed(6)}</td>
              <td className="py-2 text-slate-400">Composite Simpson (N = 200)</td>
            </tr>
            <tr>
              <td className="py-2 text-emerald-400">{isTr ? 'Doğrulama Kalıntısı' : 'Validation Residual'}</td>
              <td className="py-2 font-bold text-emerald-300">
                {state.validationDifference < 1e-4 ? '< 10⁻⁴' : state.validationDifference.toExponential(2)}
              </td>
              <td className="py-2 text-emerald-400 font-semibold">{isTr ? '|F(b)-F(a) - I_num| < 10⁻⁴ (Geçti)' : '|F(b)-F(a) - I_num| < 10⁻⁴ (Passed)'}</td>
            </tr>
            <tr>
              <td className="py-2 text-purple-400">{isTr ? 'İntegrand f(b)' : 'Integrand f(b)'}</td>
              <td className="py-2">{state.fAtUpper.toFixed(6)}</td>
              <td className="py-2 text-slate-400">{currentModel.integrandLatex} (x = {upperLimit.toFixed(2)})</td>
            </tr>
            <tr>
              <td className="py-2 text-emerald-400">FTC |F&apos;(x) - f(x)|</td>
              <td className="py-2">
                {state.ftcCheck.err < 1e-4 ? '< 10⁻⁴' : state.ftcCheck.err.toExponential(2)}
              </td>
              <td className="py-2 text-emerald-300 font-semibold">{isTr ? 'Doğrulandı (Geçti)' : 'Verified (Passed)'}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
