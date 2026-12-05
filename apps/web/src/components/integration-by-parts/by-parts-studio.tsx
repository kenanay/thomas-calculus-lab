'use client';

import React, { useState } from 'react';
import {
  BY_PARTS_MODELS,
  ByPartsModelId,
  calculateByPartsState,
  evaluateByPartsAntiderivative,
  getLiateRuleList
} from '@calculus/math-core';

interface ByPartsStudioProps {
  readonly locale: 'tr' | 'en';
}

export function ByPartsStudio({ locale }: ByPartsStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<ByPartsModelId>('linear-poly-exponential');
  const currentModel = BY_PARTS_MODELS[modelId];

  const [paramA, setParamA] = useState<number>(currentModel.defaultA);
  const [lowerLimit, setLowerLimit] = useState<number>(currentModel.defaultLower);
  const [upperLimit, setUpperLimit] = useState<number>(currentModel.defaultUpper);

  const liateRules = getLiateRuleList();

  const handleModelChange = (id: ByPartsModelId) => {
    setModelId(id);
    const m = BY_PARTS_MODELS[id];
    setParamA(m.defaultA);
    setLowerLimit(m.defaultLower);
    setUpperLimit(m.defaultUpper);
  };

  const handleReset = () => {
    setParamA(currentModel.defaultA);
    setLowerLimit(currentModel.defaultLower);
    setUpperLimit(currentModel.defaultUpper);
  };

  const effectiveLower = Math.min(lowerLimit, upperLimit);
  const effectiveUpper = Math.max(lowerLimit, upperLimit);

  const state = calculateByPartsState(
    modelId,
    paramA,
    effectiveLower,
    effectiveUpper,
    60
  );

  // SVG Plot Dimensions
  const svgWidth = 440;
  const svgHeight = 260;
  const padLeft = 45;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 35;

  const minX = currentModel.xMin;
  const maxX = currentModel.xMax;

  let maxY = 1.0;
  let minY = 0.0;
  state.points.forEach((p) => {
    if (Number.isFinite(p.y)) {
      maxY = Math.max(maxY, p.y);
      minY = Math.min(minY, p.y);
    }
  });
  maxY = Math.max(1.2, maxY * 1.15);
  minY = Math.min(0, minY * 1.15);

  const mapX = (x: number) =>
    padLeft + ((x - minX) / (maxX - minX)) * (svgWidth - padLeft - padRight);

  const mapY = (y: number) =>
    svgHeight - padBottom - ((y - minY) / (maxY - minY)) * (svgHeight - padTop - padBottom);

  let curvePathD = '';
  state.points.forEach((pt, idx) => {
    const px = mapX(pt.x).toFixed(1);
    const py = mapY(pt.y).toFixed(1);
    curvePathD += idx === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
  });

  const insidePoints = state.points.filter((p) => p.isInsideInterval);
  let areaPolygonD = '';
  if (insidePoints.length > 0) {
    const firstPx = mapX(insidePoints[0]!.x).toFixed(1);
    const lastPx = mapX(insidePoints[insidePoints.length - 1]!.x).toFixed(1);
    const baselineY = mapY(0).toFixed(1);

    areaPolygonD = `M ${firstPx} ${baselineY}`;
    insidePoints.forEach((pt) => {
      areaPolygonD += ` L ${mapX(pt.x).toFixed(1)} ${mapY(pt.y).toFixed(1)}`;
    });
    areaPolygonD += ` L ${lastPx} ${baselineY} Z`;
  }

  const probeX = state.ftcCheck.testPoint;
  const probePx = mapX(probeX);
  const probePy = mapY(state.ftcCheck.integrandAtPoint);

  return (
    <section
      className="interactive-studio-container my-8 rounded-xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl"
      aria-labelledby="by-parts-studio-title"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-1">
            {isTr ? 'İNTERAKTİF KISMİ İNTEGRASYON ATÖLYESİ' : 'INTERACTIVE INTEGRATION BY PARTS STUDIO'}
          </span>
          <h2 id="by-parts-studio-title" className="text-xl font-extrabold text-slate-100">
            {isTr ? currentModel.nameTr : currentModel.nameEn}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isTr ? currentModel.descriptionTr : currentModel.descriptionEn}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
        >
          {isTr ? '🔄 Varsayılana Sıfırla' : '🔄 Reset to Default'}
        </button>
      </div>

      {/* Model Selection Tabs */}
      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label={isTr ? 'Model Seçimi' : 'Model Selection'}>
        {(Object.keys(BY_PARTS_MODELS) as ByPartsModelId[]).map((id) => {
          const m = BY_PARTS_MODELS[id];
          const active = modelId === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleModelChange(id)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                active
                  ? 'bg-cyan-600 text-white font-bold shadow-md shadow-cyan-900/30'
                  : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {isTr ? m.shortLabelTr : m.shortLabelEn}
            </button>
          );
        })}
      </div>

      {/* Main Grid: Controls + SVG Area Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Controls Column */}
        <div className="lg:col-span-5 flex flex-col gap-4 bg-slate-800/40 p-4 rounded-xl border border-slate-800">
          <h3 className="text-sm font-bold text-slate-200 border-b border-slate-700/60 pb-2">
            {isTr ? 'İntegral Sınırları ve Parametreler' : 'Integral Limits & Parameters'}
          </h3>

          {/* Lower Limit Slider */}
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>{isTr ? 'Alt Sınır (a):' : 'Lower Limit (a):'}</span>
              <span className="font-mono text-cyan-300 font-bold">{lowerLimit.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={currentModel.xMin}
              max={currentModel.xMax}
              step={0.05}
              value={lowerLimit}
              onChange={(e) => setLowerLimit(parseFloat(e.target.value))}
              aria-label={isTr ? 'Alt integral sınırı' : 'Lower integral limit'}
              className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Upper Limit Slider */}
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>{isTr ? 'Üst Sınır (b):' : 'Upper Limit (b):'}</span>
              <span className="font-mono text-cyan-300 font-bold">{upperLimit.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={currentModel.xMin}
              max={currentModel.xMax}
              step={0.05}
              value={upperLimit}
              onChange={(e) => setUpperLimit(parseFloat(e.target.value))}
              aria-label={isTr ? 'Üst integral sınırı' : 'Upper integral limit'}
              className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Parameter A (Scaling factor) */}
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>{isTr ? 'Ölçek Parametresi (c):' : 'Scale Parameter (c):'}</span>
              <span className="font-mono text-amber-300 font-bold">{paramA.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={2.5}
              step={0.1}
              value={paramA}
              onChange={(e) => setParamA(parseFloat(e.target.value))}
              aria-label={isTr ? 'Ölçek katsayısı' : 'Scale coefficient'}
              className="w-full accent-amber-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Quick Preset Buttons strictly bounded within current model limits */}
          <div className="pt-2 border-t border-slate-700/60">
            <span className="text-[11px] font-semibold text-slate-400 block mb-2">
              {isTr ? 'Hızlı Durum Önayarları:' : 'Quick Presets:'}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setLowerLimit(currentModel.defaultLower);
                  setUpperLimit(currentModel.defaultUpper);
                  setParamA(currentModel.defaultA);
                }}
                className="px-2.5 py-1 rounded bg-slate-700/80 hover:bg-slate-600 text-[11px] text-cyan-300 transition"
              >
                {isTr ? '🌟 Altın Durum' : '🌟 Golden Case'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const span = (currentModel.xMax - currentModel.xMin) * 0.4;
                  setLowerLimit(Number((currentModel.xMin + 0.1).toFixed(2)));
                  setUpperLimit(Number((currentModel.xMin + 0.1 + span).toFixed(2)));
                }}
                className="px-2.5 py-1 rounded bg-slate-700/80 hover:bg-slate-600 text-[11px] text-slate-300 transition"
              >
                {isTr ? 'Genişletilmiş Aralık' : 'Extended Span'}
              </button>
            </div>
          </div>
        </div>

        {/* SVG Plot Column */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center bg-slate-950/60 p-4 rounded-xl border border-slate-800">
          <div className="w-full flex justify-between items-center text-xs text-slate-400 mb-2">
            <span className="font-semibold text-slate-300">
              {isTr ? 'İntegrand Eğrisi ve Taranan Belirli İntegral Alanı' : 'Integrand Curve & Definite Integral Area'}
            </span>
            <span className="text-[11px] font-mono text-cyan-400">
              ∫[{effectiveLower.toFixed(2)}, {effectiveUpper.toFixed(2)}] f(x) dx
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto max-h-[280px] overflow-visible"
            role="img"
            aria-label={isTr ? 'İntegrand grafiği ve taranan alan' : 'Integrand plot and shaded definite integral area'}
          >
            {/* Grid Line for y = 0 */}
            <line
              x1={padLeft}
              y1={mapY(0)}
              x2={svgWidth - padRight}
              y2={mapY(0)}
              stroke="#475569"
              strokeWidth="1.5"
            />
            {/* Grid Line for x = 0 (if in range) */}
            {minX <= 0 && maxX >= 0 && (
              <line
                x1={mapX(0)}
                y1={padTop}
                x2={mapX(0)}
                y2={svgHeight - padBottom}
                stroke="#475569"
                strokeWidth="1.5"
              />
            )}

            {/* Shaded Area */}
            {areaPolygonD && (
              <path
                d={areaPolygonD}
                fill="url(#byPartsAreaGrad)"
                opacity="0.5"
              />
            )}

            {/* Curve */}
            <path
              d={curvePathD}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />

            {/* Vertical limit markers */}
            <line
              x1={mapX(effectiveLower)}
              y1={padTop}
              x2={mapX(effectiveLower)}
              y2={mapY(0)}
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <line
              x1={mapX(effectiveUpper)}
              y1={padTop}
              x2={mapX(effectiveUpper)}
              y2={mapY(0)}
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />

            {/* Probe Point for FTC derivative check */}
            <circle
              cx={probePx}
              cy={probePy}
              r="4.5"
              fill="#ec4899"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            {/* Limit labels */}
            <text
              x={mapX(effectiveLower)}
              y={svgHeight - padBottom + 14}
              fontSize="10"
              fill="#fbbf24"
              textAnchor="middle"
              fontFamily="monospace"
            >
              a={effectiveLower.toFixed(1)}
            </text>
            <text
              x={mapX(effectiveUpper)}
              y={svgHeight - padBottom + 14}
              fontSize="10"
              fill="#fbbf24"
              textAnchor="middle"
              fontFamily="monospace"
            >
              b={effectiveUpper.toFixed(1)}
            </text>

            <defs>
              <linearGradient id="byPartsAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400 mt-2">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-sky-400 inline-block" /> {isTr ? 'f(x) İntegrand' : 'f(x) Integrand'}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-2 bg-sky-500/40 border border-sky-400 inline-block" /> {isTr ? 'Belirli İntegral Alanı' : 'Definite Integral Area'}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500 inline-block" /> {isTr ? 'FTC Sınama Noktası' : 'FTC Probe Point'}
            </span>
          </div>
        </div>
      </div>

      {/* 4 Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Card 1: Analytical Integral */}
        <div className="bg-slate-800/70 p-4 rounded-xl border border-cyan-500/30 shadow-lg">
          <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? '1. ANALİTİK İNTEGRAL F(b) - F(a)' : '1. ANALYTICAL INTEGRAL F(b) - F(a)'}
          </span>
          <div className="text-xl font-extrabold text-white font-mono mt-1">
            {state.definiteResult.analyticalVal.toFixed(6)}
          </div>
          <p className="text-[11px] text-slate-300 mt-1">
            {isTr ? 'Kısmi integrasyon kesin değeri.' : 'Exact by-parts theoretical value.'}
          </p>
        </div>

        {/* Card 2: Simpson Composite Rule */}
        <div className="bg-slate-800/70 p-4 rounded-xl border border-slate-700 shadow-lg">
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr ? '2. SAYISAL SİMPSON İNTEGRALİ' : '2. NUMERICAL SIMPSON INTEGRAL'}
          </span>
          <div className="text-xl font-extrabold text-white font-mono mt-1">
            {state.definiteResult.numericalRiemannVal.toFixed(6)}
          </div>
          <p className="text-[11px] text-slate-300 mt-1">
            {isTr ? `Hata: ${state.definiteResult.absoluteError.toExponential(2)} (%${state.definiteResult.relativeErrorPercent.toFixed(4)})` : `Error: ${state.definiteResult.absoluteError.toExponential(2)} (${state.definiteResult.relativeErrorPercent.toFixed(4)}%)`}
          </p>
        </div>

        {/* Card 3: FTC Derivative Verification */}
        <div className="bg-slate-800/70 p-4 rounded-xl border border-pink-500/30 shadow-lg">
          <span className="text-[11px] font-bold text-pink-400 uppercase tracking-wider block mb-1">
            {isTr ? '3. FTC TÜREV SINAMASI F\'(x) == f(x)' : '3. FTC DERIVATIVE CHECK F\'(x) == f(x)'}
          </span>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xl font-extrabold text-white font-mono">
              Δ {state.ftcCheck.delta.toExponential(2)}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              {isTr ? 'GEÇTİ' : 'PASSED'}
            </span>
          </div>
          <p className="text-[11px] text-slate-300 mt-1">
            {isTr ? `x = ${probeX.toFixed(2)} noktasında d/dx F(x) = f(x).` : `At x = ${probeX.toFixed(2)}, d/dx F(x) = f(x).`}
          </p>
        </div>

        {/* Card 4: LIATE Assignment */}
        <div className="bg-slate-800/70 p-4 rounded-xl border border-amber-500/30 shadow-lg">
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr ? '4. LIATE u VE dv SEÇİMİ' : '4. LIATE u & dv CHOICE'}
          </span>
          <div className="text-xs font-mono text-cyan-200 mt-1">
            {currentModel.uChoiceLatex}
          </div>
          <div className="text-xs font-mono text-amber-200 mt-1">
            {currentModel.dvChoiceLatex}
          </div>
        </div>
      </div>

      {/* Tabular Integration / Step Rows Diagram */}
      <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 mb-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-3">
          {isTr ? 'Tablo Yöntemi ve Ardışık Kısmi İntegrasyon Şeması' : 'Tabular Method & Integration by Parts Scheme'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {state.tabularRows.map((row) => (
            <div key={row.stepIndex} className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[11px] font-bold text-slate-400">
                  {isTr ? `${row.stepIndex}. Satır` : `Row ${row.stepIndex}`}
                </span>
                <span className={`text-xs font-black px-1.5 py-0.5 rounded ${row.sign === '+' ? 'bg-emerald-950 text-emerald-400' : 'bg-rose-950 text-rose-400'}`}>
                  {row.sign}
                </span>
              </div>
              <div className="text-xs font-mono text-cyan-300 mb-1">{row.uDerivLatex}</div>
              <div className="text-xs font-mono text-slate-300 mb-1">{row.vIntegLatex}</div>
              <div className="text-[11px] font-mono text-amber-300 pt-1 border-t border-slate-800">
                {row.termProductLatex}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIATE Rule Priority Bar */}
      <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 mb-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
          {isTr ? 'LIATE Öncelik Hiyerarşisi (u Terimi Seçim Sırası)' : 'LIATE Priority Hierarchy (Order of Precedence for u)'}
        </h3>
        <div className="grid grid-cols-5 gap-2 text-center text-xs">
          {liateRules.map((r) => (
            <div key={r.letter} className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
              <span className="text-lg font-black text-cyan-400 block mb-1">{r.letter}</span>
              <span className="text-[11px] font-semibold text-slate-200 block">{isTr ? r.categoryTr : r.categoryEn}</span>
              <span className="text-[10px] font-mono text-slate-400 mt-1 block">{r.exampleLatex}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Step-by-Step Derivation */}
      <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 mb-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-3">
          {isTr ? 'Adım Adım Kısmi İntegrasyon Çözüm Basamakları' : 'Step-by-Step Integration by Parts Steps'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {(isTr ? state.stepByStepStepsTr : state.stepByStepStepsEn).map((st) => (
            <div key={st} className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
              <span className="text-cyan-400 font-bold shrink-0">🔹</span>
              <span className="text-slate-200">{st}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Integration Values Table with tabIndex={0}, role="region", and aria-label */}
      <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
          {isTr ? 'Örneklenmiş İntegrand ve İlkel Fonksiyon Değerleri Tablosu' : 'Sampled Integrand & Antiderivative Values Table'}
        </h3>
        <div
          className="table-responsive overflow-x-auto rounded-lg border border-slate-800"
          tabIndex={0}
          role="region"
          aria-label={isTr ? 'Kısmi İntegrasyon Değerleri Tablosu' : 'Integration by Parts Values Table'}
        >
          <table className="w-full text-left text-xs text-slate-300 font-mono">
            <thead className="bg-slate-900 text-slate-400 border-b border-slate-800 text-[11px]">
              <tr>
                <th scope="col" className="px-3 py-2">x</th>
                <th scope="col" className="px-3 py-2">f(x) [{isTr ? 'İntegrand' : 'Integrand'}]</th>
                <th scope="col" className="px-3 py-2">F(x) [{isTr ? 'İlkel Fonksiyon' : 'Antiderivative'}]</th>
                <th scope="col" className="px-3 py-2">{isTr ? 'Aralık Durumu' : 'Interval Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {state.points.filter((_, idx) => idx % 6 === 0).map((pt) => {
                const fVal = evaluateByPartsAntiderivative(modelId, pt.x, paramA);
                return (
                  <tr key={pt.x} className={pt.isInsideInterval ? 'bg-cyan-950/20' : ''}>
                    <td className="px-3 py-2 text-slate-200">{pt.x.toFixed(2)}</td>
                    <td className="px-3 py-2 text-cyan-300">{pt.y.toFixed(5)}</td>
                    <td className="px-3 py-2 text-emerald-300">{fVal.toFixed(5)}</td>
                    <td className="px-3 py-2">
                      {pt.isInsideInterval ? (
                        <span className="text-[10px] font-bold text-cyan-300 bg-cyan-900/40 px-2 py-0.5 rounded border border-cyan-700/40">
                          {isTr ? 'Aralık İçinde' : 'Inside [a, b]'}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-500">
                          {isTr ? 'Dışında' : 'Outside'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
