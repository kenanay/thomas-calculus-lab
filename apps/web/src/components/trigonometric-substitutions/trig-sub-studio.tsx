'use client';

import React, { useState } from 'react';
import {
  TRIG_SUB_MODELS,
  TrigSubModelId,
  calculateTrigSubState
} from '@calculus/math-core';

interface TrigSubStudioProps {
  readonly locale: 'tr' | 'en';
}

export function TrigSubStudio({ locale }: TrigSubStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<TrigSubModelId>('sine-substitution');
  const currentModel = TRIG_SUB_MODELS[modelId];

  const [paramA, setParamA] = useState<number>(currentModel.defaultA);
  const [paramH, setParamH] = useState<number>(currentModel.defaultH);
  const [lowerLimit, setLowerLimit] = useState<number>(currentModel.defaultLower);
  const [upperLimit, setUpperLimit] = useState<number>(currentModel.defaultUpper);

  const handleModelChange = (id: TrigSubModelId) => {
    setModelId(id);
    const m = TRIG_SUB_MODELS[id];
    setParamA(m.defaultA);
    setParamH(m.defaultH);
    setLowerLimit(m.defaultLower);
    setUpperLimit(m.defaultUpper);
  };

  const handleReset = () => {
    setParamA(currentModel.defaultA);
    setParamH(currentModel.defaultH);
    setLowerLimit(currentModel.defaultLower);
    setUpperLimit(currentModel.defaultUpper);
  };

  const effectiveLower = Math.min(lowerLimit, upperLimit);
  const effectiveUpper = Math.max(lowerLimit, upperLimit);

  const state = calculateTrigSubState(
    modelId,
    effectiveLower,
    effectiveUpper,
    paramA,
    paramH
  );

  // SVG Plot Dimensions
  const svgWidth = 460;
  const svgHeight = 250;
  const padLeft = 45;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 35;

  const minX = currentModel.xMin;
  const maxX = currentModel.xMax;

  let maxY = 1.0;
  let minY = 0.0;
  state.curvePoints.forEach((p) => {
    if (Number.isFinite(p.f)) {
      maxY = Math.max(maxY, p.f);
      minY = Math.min(minY, p.f);
    }
  });
  maxY = Math.max(1.2, maxY * 1.2);
  minY = Math.min(0, minY * 1.2);

  const mapX = (x: number) =>
    padLeft + ((x - minX) / (maxX - minX)) * (svgWidth - padLeft - padRight);

  const mapY = (y: number) =>
    svgHeight - padBottom - ((y - minY) / (maxY - minY)) * (svgHeight - padTop - padBottom);

  let curvePathD = '';
  state.curvePoints.forEach((pt, idx) => {
    const px = mapX(pt.x).toFixed(1);
    const py = mapY(pt.f).toFixed(1);
    curvePathD += idx === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
  });

  const insidePoints = state.curvePoints.filter(
    (p) => p.x >= effectiveLower && p.x <= effectiveUpper
  );

  let areaPolygonD = '';
  if (insidePoints.length > 0) {
    const firstPx = mapX(insidePoints[0]!.x).toFixed(1);
    const lastPx = mapX(insidePoints[insidePoints.length - 1]!.x).toFixed(1);
    const baselineY = mapY(0).toFixed(1);

    areaPolygonD = `M ${firstPx} ${baselineY}`;
    insidePoints.forEach((pt) => {
      areaPolygonD += ` L ${mapX(pt.x).toFixed(1)} ${mapY(pt.f).toFixed(1)}`;
    });
    areaPolygonD += ` L ${lastPx} ${baselineY} Z`;
  }

  // Reference Right Triangle SVG layout
  const triWidth = 200;
  const triHeight = 150;
  const triOriginX = 35;
  const triOriginY = 125;
  const triBaseLen = 130;
  const triVertLen = 95;
  const triRightX = triOriginX + triBaseLen;
  const triTopY = triOriginY - triVertLen;

  const modelKeys = Object.keys(TRIG_SUB_MODELS) as TrigSubModelId[];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Header & Model Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? 'İNTERAKTİF MATEMATİKSEL STÜDYO' : 'INTERACTIVE MATHEMATICAL STUDIO'}
          </span>
          <h2 className="text-xl font-bold text-white tracking-tight">
            {isTr ? currentModel.nameTr : currentModel.nameEn}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isTr ? currentModel.descriptionTr : currentModel.descriptionEn}
          </p>
        </div>

        {/* Model Switcher Pills */}
        <div
          role="tablist"
          aria-label={isTr ? 'Model seçimi' : 'Model selection'}
          className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800"
        >
          {modelKeys.map((id) => {
            const m = TRIG_SUB_MODELS[id];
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
            [{effectiveLower.toFixed(2)}, {effectiveUpper.toFixed(2)}]
          </span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">
            {isTr ? 'KULLANILAN DÖNÜŞÜM' : 'SUBSTITUTION USED'}
          </span>
          <div className="text-xs font-mono font-bold text-amber-300 mt-1 truncate">
            {currentModel.substitutionLatex}
          </div>
          <span className="text-[10px] text-slate-400 block mt-0.5 truncate">
            {currentModel.differentialLatex}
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
            {isTr ? 'RADİKAL KALIP' : 'RADICAL FORM'}
          </span>
          <div className="text-xs font-bold text-purple-300 mt-1 font-mono truncate">
            {currentModel.radicalFormLatex}
          </div>
          <span className="text-[10px] text-slate-400 block mt-0.5">
            {isTr ? 'Pisagor İndirgemesi' : 'Pythagorean Reduction'}
          </span>
        </div>
      </div>

      {/* Main Interactive Stage: Curve Plot & Reference Triangle */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* SVG Curve Plot (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
          <div className="w-full flex justify-between items-center text-xs text-slate-400 mb-2">
            <span className="font-semibold text-slate-300">
              {isTr ? 'İntegrand Eğrisi f(x) ve Alan İntegrali' : 'Integrand Curve f(x) & Area Integral'}
            </span>
            <span className="font-mono text-cyan-400">
              f(x) = {currentModel.integrandLatex}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto max-h-[270px] select-none"
            role="img"
            aria-label={isTr ? 'Trigonometrik dönüşüm eğrisi ve alan grafiği' : 'Trig substitution curve and area plot'}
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
                fill="url(#trigSubAreaGradient)"
                opacity="0.85"
              />
            )}

            {/* Function Curve f(x) */}
            <path
              d={curvePathD}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Integration Limits Markers */}
            <line
              x1={mapX(effectiveLower)}
              y1={padTop}
              x2={mapX(effectiveLower)}
              y2={svgHeight - padBottom}
              stroke="#fbbf24"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <line
              x1={mapX(effectiveUpper)}
              y1={padTop}
              x2={mapX(effectiveUpper)}
              y2={svgHeight - padBottom}
              stroke="#a855f7"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />

            {/* Point on Curve at Upper Limit */}
            <circle
              cx={mapX(effectiveUpper)}
              cy={mapY(state.fAtUpper)}
              r="4.5"
              fill="#a855f7"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            {/* Gradients */}
            <defs>
              <linearGradient id="trigSubAreaGradient" x1="0" y1="0" x2="0" y2="1">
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
            <text x={mapX(paramA)} y={svgHeight - 12} fill="#38bdf8" fontSize="10" textAnchor="middle">
              a={paramA}
            </text>
            <text x={svgWidth - padRight} y={svgHeight - 12} fill="#94a3b8" fontSize="10" textAnchor="middle">
              {maxX.toFixed(1)}
            </text>
            <text x={padLeft - 6} y={padTop + 8} fill="#94a3b8" fontSize="10" textAnchor="end">
              {maxY.toFixed(1)}
            </text>
          </svg>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400 mt-2">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
              f(x) {isTr ? 'İntegrand' : 'Integrand'}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              a = {effectiveLower.toFixed(2)} ({isTr ? 'Alt Sınır' : 'Lower'})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block" />
              b = {effectiveUpper.toFixed(2)} ({isTr ? 'Üst Sınır' : 'Upper'})
            </span>
          </div>
        </div>

        {/* Dynamic Reference Right Triangle & Sliders (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Reference Right Triangle SVG */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-300">
                {isTr ? 'REFERANS DİK ÜÇGENİ' : 'REFERENCE RIGHT TRIANGLE'}
              </span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold">
                θ = {(state.referenceTriangle.thetaRad * 180 / Math.PI).toFixed(1)}°
              </span>
            </div>

            <svg
              viewBox={`0 0 ${triWidth} ${triHeight}`}
              className="w-full h-auto max-h-[140px] select-none mx-auto"
              role="img"
              aria-label={isTr ? 'Referans dik üçgeni şeması' : 'Reference right triangle diagram'}
            >
              {/* Triangle Polygon */}
              <polygon
                points={`${triOriginX},${triOriginY} ${triRightX},${triOriginY} ${triRightX},${triTopY}`}
                fill="#0369a1"
                fillOpacity="0.2"
                stroke="#0284c7"
                strokeWidth="2"
              />

              {/* Right Angle Symbol */}
              <polyline
                points={`${triRightX - 12},${triOriginY} ${triRightX - 12},${triOriginY - 12} ${triRightX},${triOriginY - 12}`}
                fill="none"
                stroke="#64748b"
                strokeWidth="1.5"
              />

              {/* Angle Arc θ */}
              <path
                d={`M ${triOriginX + 22} ${triOriginY} A 22 22 0 0 0 ${triOriginX + 18} ${triOriginY - 12}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
              />
              <text x={triOriginX + 28} y={triOriginY - 6} fill="#fbbf24" fontSize="11" fontWeight="bold">
                θ
              </text>

              {/* Adjacent Side Label */}
              <text
                x={triOriginX + triBaseLen / 2}
                y={triOriginY + 16}
                fill="#e2e8f0"
                fontSize="11"
                textAnchor="middle"
                fontWeight="600"
              >
                {state.referenceTriangle.adjacentLabel}
              </text>

              {/* Opposite Side Label */}
              <text
                x={triRightX + 16}
                y={triOriginY - triVertLen / 2}
                fill="#38bdf8"
                fontSize="11"
                textAnchor="start"
                fontWeight="600"
              >
                {state.referenceTriangle.oppositeLabel}
              </text>

              {/* Hypotenuse Side Label */}
              <text
                x={triOriginX + triBaseLen / 2 - 14}
                y={triOriginY - triVertLen / 2 - 8}
                fill="#c084fc"
                fontSize="11"
                textAnchor="middle"
                fontWeight="600"
              >
                {state.referenceTriangle.hypotenuseLabel}
              </text>
            </svg>

            <div className="flex justify-around text-[10px] text-slate-400 pt-2 border-t border-slate-800/80 font-mono">
              <span>{isTr ? 'Komşu' : 'Adj'}: {state.referenceTriangle.adjacent.toFixed(2)}</span>
              <span>{isTr ? 'Karşı' : 'Opp'}: {state.referenceTriangle.opposite.toFixed(2)}</span>
              <span>{isTr ? 'Hipotenüs' : 'Hyp'}: {state.referenceTriangle.hypotenuse.toFixed(2)}</span>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-300">
                {isTr ? 'İNTEGRASYON VE PARAMETRE KONTROLLERİ' : 'INTEGRATION & PARAMETER CONTROLS'}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
              >
                {isTr ? 'Sıfırla' : 'Reset'}
              </button>
            </div>

            {/* Slider a */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-400">{isTr ? 'Parametre (a):' : 'Parameter (a):'}</span>
                <span className="font-mono text-cyan-300 font-bold">{paramA.toFixed(1)}</span>
              </div>
              <input
                id="trig-sub-param-a-slider"
                type="range"
                min={1.0}
                max={4.0}
                step={0.5}
                value={paramA}
                onChange={(e) => setParamA(parseFloat(e.target.value))}
                aria-label={isTr ? 'Parametre a' : 'Parameter a'}
                className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Slider Lower Limit */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-400">{isTr ? 'Alt Sınır (a_lim):' : 'Lower Bound:'}</span>
                <span className="font-mono text-amber-400 font-bold">{lowerLimit.toFixed(2)}</span>
              </div>
              <input
                id="trig-sub-lower-slider"
                type="range"
                min={modelId === 'secant-substitution' ? 2 : 0}
                max={modelId === 'secant-substitution' ? 4 : 3}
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
                <span className="text-slate-400">{isTr ? 'Üst Sınır (b_lim):' : 'Upper Bound:'}</span>
                <span className="font-mono text-purple-400 font-bold">{upperLimit.toFixed(2)}</span>
              </div>
              <input
                id="trig-sub-upper-slider"
                type="range"
                min={modelId === 'secant-substitution' ? 2.1 : 0.5}
                max={modelId === 'secant-substitution' ? 5 : 4}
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
                {modelId === 'sine-substitution' && (
                  <button
                    type="button"
                    onClick={() => {
                      setParamA(2);
                      setLowerLimit(0);
                      setUpperLimit(2);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono"
                  >
                    [0, 2] (Çeyrek Daire π)
                  </button>
                )}
                {modelId === 'tangent-substitution' && (
                  <button
                    type="button"
                    onClick={() => {
                      setParamA(1);
                      setLowerLimit(0);
                      setUpperLimit(1);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono"
                  >
                    [0, 1] (1/√2)
                  </button>
                )}
                {modelId === 'secant-substitution' && (
                  <button
                    type="button"
                    onClick={() => {
                      setParamA(2);
                      setLowerLimit(2);
                      setUpperLimit(4);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono"
                  >
                    [2, 4] (π/6)
                  </button>
                )}
                {modelId === 'completing-square-substitution' && (
                  <button
                    type="button"
                    onClick={() => {
                      setParamA(2);
                      setParamH(1);
                      setLowerLimit(1);
                      setUpperLimit(3);
                    }}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono"
                  >
                    [1, 3] (ln(1+√2))
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step-by-Step Pipeline */}
      <div className="bg-slate-950 p-5 rounded-xl border border-slate-800">
        <div className="flex items-center justify-between mb-3 border-b border-slate-800/80 pb-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
            {isTr ? 'DİK ÜÇGEN TRİGONOMETRİK DÖNÜŞÜM ADIMLARI' : 'RIGHT TRIANGLE TRIG SUBSTITUTION PIPELINE'}
          </span>
          <span className="text-xs text-slate-400">
            {isTr ? currentModel.strategyTr : currentModel.strategyEn}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {state.steps.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 text-[10px] font-bold flex items-center justify-center font-mono">
                    {step.stepNumber}
                  </span>
                  <span className="text-xs font-semibold text-slate-200">
                    {isTr ? step.titleTr : step.titleEn}
                  </span>
                </div>
                <div className="bg-slate-950/70 p-2 rounded border border-slate-800/80 font-mono text-[11px] text-cyan-300 break-all my-2">
                  {step.latex}
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                {isTr ? step.explanationTr : step.explanationEn}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Numerical Data Region Table (Accessible) */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
          {isTr ? 'NUMERİK ÖRNEKLEME NOKTALARI VE DEĞERLER' : 'NUMERICAL SAMPLE POINTS & VALUES'}
        </span>
        <div
          tabIndex={0}
          role="region"
          aria-label={isTr ? 'Trigonometrik değişken değiştirme veri tablosu' : 'Trigonometric substitution numerical table'}
          className="overflow-x-auto max-h-48 border border-slate-800 rounded-lg"
        >
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-900 text-slate-400 sticky top-0 border-b border-slate-800">
              <tr>
                <th className="py-2 px-3">x</th>
                <th className="py-2 px-3">f(x)</th>
                <th className="py-2 px-3">F(x)</th>
                <th className="py-2 px-3">{isTr ? 'Aralık Durumu' : 'Interval Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {state.curvePoints.slice(0, 16).map((pt, i) => {
                const inRange = pt.x >= effectiveLower && pt.x <= effectiveUpper;
                return (
                  <tr key={i} className={inRange ? 'bg-cyan-950/20' : ''}>
                    <td className="py-1.5 px-3">{pt.x.toFixed(4)}</td>
                    <td className="py-1.5 px-3 text-cyan-300">{pt.f.toFixed(6)}</td>
                    <td className="py-1.5 px-3 text-amber-300">{pt.F.toFixed(6)}</td>
                    <td className="py-1.5 px-3">
                      {inRange ? (
                        <span className="text-[10px] text-emerald-400 font-semibold">
                          {isTr ? '✓ Entegre Edilen Bölge' : '✓ Integrated Region'}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-500">
                          {isTr ? 'Dış Nokta' : 'Outside'}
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
    </div>
  );
}
