'use client';

import React, { useState, useId } from 'react';
import type { OdeApplicationModelId } from '@calculus/math-core';
import {
  ODE_APPLICATION_MODELS,
  solveOdeApplication,
  generateOdeApplicationGeometry,
} from '@calculus/math-core';

interface StudioProps {
  locale: 'tr' | 'en';
}

export function OdeApplicationsStudio({ locale }: StudioProps) {
  const isTr = locale === 'tr';
  const y0InputId = useId();
  const paramInputId = useId();

  const [selectedModelId, setSelectedModelId] =
    useState<OdeApplicationModelId>('brine-tank');
  const [y0, setY0] = useState<number>(10);
  const [customParamVal, setCustomParamVal] = useState<number>(5);
  const [showSensors, setShowSensors] = useState<boolean>(true);
  const [showAsymptote, setShowAsymptote] = useState<boolean>(true);

  const model = ODE_APPLICATION_MODELS[selectedModelId];

  const handleModelChange = (id: OdeApplicationModelId) => {
    setSelectedModelId(id);
    const newModel = ODE_APPLICATION_MODELS[id];
    setY0(newModel.defaultY0);
    // Set custom param to default
    if (id === 'brine-tank') setCustomParamVal(5); // flowRate
    else if (id === 'newton-cooling') setCustomParamVal(0.05); // coolingRate
    else if (id === 'rl-circuit') setCustomParamVal(10); // resistance
    else setCustomParamVal(6); // inflowRate
  };

  const handleReset = () => {
    setY0(model.defaultY0);
    if (selectedModelId === 'brine-tank') setCustomParamVal(5);
    else if (selectedModelId === 'newton-cooling') setCustomParamVal(0.05);
    else if (selectedModelId === 'rl-circuit') setCustomParamVal(10);
    else setCustomParamVal(6);
    setShowSensors(true);
    setShowAsymptote(true);
  };

  const paramOverrides =
    selectedModelId === 'brine-tank'
      ? { flowRate: customParamVal }
      : selectedModelId === 'newton-cooling'
        ? { coolingRate: customParamVal }
        : selectedModelId === 'rl-circuit'
          ? { resistance: customParamVal }
          : { inflowRate: customParamVal };

  const simulationResult = solveOdeApplication(
    selectedModelId,
    y0,
    paramOverrides,
    31
  );
  const visualGeom = generateOdeApplicationGeometry(simulationResult, 640, 360);

  const modelKeys: OdeApplicationModelId[] = [
    'brine-tank',
    'newton-cooling',
    'rl-circuit',
    'variable-volume-tank',
  ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="apps-studio-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ FİZİKSEL DİFERANSİYEL SİMÜLATÖRÜ'
              : 'INTERACTIVE PHYSICAL DIFFERENTIAL STUDIO'}
          </span>
          <h2 id="apps-studio-heading" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Karışım Tankları, Termal Soğuma ve RL Devreleri Simülasyonu'
              : 'Brine Mixing Tanks, Thermal Cooling & RL Circuits Simulation'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            {isTr ? model.descriptionTr : model.descriptionEn}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {isTr ? 'Varsayılanlara Sıfırla' : 'Reset Defaults'}
          </button>
        </div>
      </div>

      {/* Model Selection Tabs */}
      <div className="mb-6">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
          {isTr ? 'Fiziksel Senaryo Seçin' : 'Select Physical Scenario'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {modelKeys.map((key) => {
            const m = ODE_APPLICATION_MODELS[key];
            const isSelected = selectedModelId === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleModelChange(key)}
                className={`p-3 rounded-lg text-left transition-all border ${
                  isSelected
                    ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200 shadow-md ring-1 ring-emerald-500/50'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <span className="text-[10px] font-bold tracking-wider uppercase block text-emerald-400 mb-0.5">
                  {isTr ? m.categoryTr : m.categoryEn}
                </span>
                <div className="text-xs font-bold truncate">
                  {isTr ? m.titleTr : m.titleEn}
                </div>
                <div className="text-[11px] font-mono text-emerald-400/90 mt-1 truncate">
                  {m.governingOdeLatex}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Controls & Parameter Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={y0InputId} className="text-xs font-semibold text-slate-300">
              {isTr ? 'Başlangıç Değeri' : 'Initial Value'} y(0) = {y0}{' '}
              <span className="text-[10px] text-slate-400">({isTr ? model.quantityUnitTr : model.quantityUnitEn})</span>
            </label>
            <span className="text-xs font-mono text-emerald-400 font-bold">{y0.toFixed(1)}</span>
          </div>
          <input
            id={y0InputId}
            type="range"
            min={selectedModelId === 'newton-cooling' ? '30' : '0'}
            max={selectedModelId === 'newton-cooling' ? '100' : selectedModelId === 'rl-circuit' ? '4' : '30'}
            step={selectedModelId === 'rl-circuit' ? '0.2' : '1'}
            value={y0}
            onChange={(e) => setY0(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={paramInputId} className="text-xs font-semibold text-slate-300">
              {selectedModelId === 'brine-tank'
                ? isTr ? 'Akış Debisi r (L/min)' : 'Flow Rate r (L/min)'
                : selectedModelId === 'newton-cooling'
                  ? isTr ? 'Soğuma Katsayısı k (1/min)' : 'Cooling Constant k (1/min)'
                  : selectedModelId === 'rl-circuit'
                    ? isTr ? 'Direnç R (Ω)' : 'Resistance R (Ω)'
                    : isTr ? 'Giriş Debisi r_in (L/min)' : 'Inflow Rate r_in (L/min)'}
            </label>
            <span className="text-xs font-mono text-cyan-400 font-bold">
              {customParamVal.toFixed(selectedModelId === 'newton-cooling' ? 3 : 1)}
            </span>
          </div>
          <input
            id={paramInputId}
            type="range"
            min={selectedModelId === 'newton-cooling' ? '0.01' : '1'}
            max={selectedModelId === 'newton-cooling' ? '0.15' : selectedModelId === 'rl-circuit' ? '25' : '12'}
            step={selectedModelId === 'newton-cooling' ? '0.005' : '0.5'}
            value={customParamVal}
            onChange={(e) => setCustomParamVal(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-semibold text-slate-300 block">
            {isTr ? 'Görünüm Seçenekleri' : 'Display Layers'}
          </span>
          <div className="flex flex-col gap-1.5 text-xs text-slate-300">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showAsymptote}
                onChange={(e) => setShowAsymptote(e.target.checked)}
                className="accent-amber-400 rounded"
              />
              <span>{isTr ? 'Kararlı Durum Asimptotu (y_ss)' : 'Steady-State Asymptote (y_ss)'}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showSensors}
                onChange={(e) => setShowSensors(e.target.checked)}
                className="accent-cyan-400 rounded"
              />
              <span>{isTr ? 'Sensör Ölçüm Noktaları (Gürültülü)' : 'Sensor Sampling Points (Noisy)'}</span>
            </label>
          </div>
        </div>
      </div>

      {/* Physics Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <span className="text-[11px] text-slate-400 block mb-0.5">
            {isTr ? 'Zaman Sabiti (τ = 1/k veya V/r veya L/R)' : 'Time Constant (tau)'}
          </span>
          <div className="text-lg font-mono font-bold text-cyan-400">
            τ = {simulationResult.timeConstant.toFixed(2)}{' '}
            <span className="text-xs font-normal text-slate-400">
              {isTr ? model.timeUnitTr : model.timeUnitEn}
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">
            {isTr
              ? 'Sistemin geçici rejiminin %63.2 oranında tamamlandığı karakteristik süre.'
              : 'Characteristic time required for the system to execute 63.2% of its transition.'}
          </p>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <span className="text-[11px] text-slate-400 block mb-0.5">
            {isTr ? 'Kararlı Durum Hedefi (y_ss)' : 'Asymptotic Steady State'}
          </span>
          <div className="text-lg font-mono font-bold text-amber-400">
            y_ss = {simulationResult.steadyState.toFixed(1)}{' '}
            <span className="text-xs font-normal text-slate-400">
              {isTr ? model.quantityUnitTr : model.quantityUnitEn}
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">
            {isTr
              ? 't → ∞ limitinde dış giriş ve çıkışların dengeye ulaştığı değer.'
              : 'Asymptotic limit where inflow balances outflow as t -> infinity.'}
          </p>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <span className="text-[11px] text-slate-400 block mb-0.5">
            {isTr ? 'Başlangıç Değişim Hızı dy/dt(0)' : 'Initial Rate dy/dt(0)'}
          </span>
          <div className="text-lg font-mono font-bold text-emerald-400">
            {simulationResult.points[0]?.dy_dt.toFixed(3)}{' '}
            <span className="text-xs font-normal text-slate-400">
              {isTr ? 'birim/zaman' : 'unit/time'}
            </span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">
            {isTr ? 'Sistemin t = 0 anındaki ilk teğet eğimi.' : 'Initial tangent slope at t = 0.'}
          </p>
        </div>
      </div>

      {/* Synchronized SVG Visual Plot */}
      <div className="mb-6 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 mb-2 gap-2">
          <span className="font-semibold text-slate-200">
            {isTr ? 'Fiziksel Durum Yörüngesi Grafiği' : 'Physical State Trajectory Plot'}
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-3.5 h-0.5 bg-emerald-400 inline-block rounded" />
              <span className="text-emerald-300 font-semibold">y(t) {isTr ? 'Analitik' : 'Exact'}</span>
            </span>
            {showAsymptote && (
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-0.5 border-b border-dashed border-amber-400 inline-block" />
                <span className="text-amber-300">y_ss {isTr ? 'Doygunluk' : 'Steady State'}</span>
              </span>
            )}
            {showSensors && (
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" />
                <span className="text-cyan-300">{isTr ? 'Sensör Verisi' : 'Sensor Samples'}</span>
              </span>
            )}
          </div>
        </div>

        <div className="w-full overflow-x-auto flex justify-center">
          <svg
            viewBox={visualGeom.viewBox}
            className="w-full max-w-2xl h-auto bg-slate-950 rounded-lg select-none"
            role="img"
            aria-label={
              isTr
                ? 'Diferansiyel denklem fiziksel uygulama çözüm grafiği'
                : 'Differential equation physical application solution plot'
            }
          >
            {/* Grid Lines */}
            {visualGeom.axes.tTicks.map((tick) => (
              <line
                key={`ttick-line-${tick.value}`}
                x1={tick.x}
                y1={25}
                x2={tick.x}
                y2={320}
                stroke="#1e293b"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            ))}
            {visualGeom.axes.yTicks.map((tick) => (
              <line
                key={`ytick-line-${tick.value}`}
                x1={50}
                y1={tick.y}
                x2={605}
                y2={tick.y}
                stroke="#1e293b"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            ))}

            {/* Time constant vertical reference line */}
            {visualGeom.timeConstantLineX >= 50 && visualGeom.timeConstantLineX <= 605 && (
              <line
                x1={visualGeom.timeConstantLineX}
                y1={25}
                x2={visualGeom.timeConstantLineX}
                y2={320}
                stroke="#0284c7"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            )}

            {/* Steady state horizontal line */}
            {showAsymptote &&
              visualGeom.steadyStateLineY >= 25 &&
              visualGeom.steadyStateLineY <= 320 && (
                <line
                  x1={50}
                  y1={visualGeom.steadyStateLineY}
                  x2={605}
                  y2={visualGeom.steadyStateLineY}
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
              )}

            {/* Axis labels */}
            {visualGeom.axes.tTicks.map((tick) => (
              <text
                key={`ttick-text-${tick.value}`}
                x={tick.x}
                y={340}
                fill="#64748b"
                fontSize="10"
                fontFamily="monospace"
                textAnchor="middle"
              >
                {tick.label}
              </text>
            ))}
            {visualGeom.axes.yTicks.map((tick) => (
              <text
                key={`ytick-text-${tick.value}`}
                x={44}
                y={tick.y + 3}
                fill="#64748b"
                fontSize="10"
                fontFamily="monospace"
                textAnchor="end"
              >
                {tick.label}
              </text>
            ))}

            {/* Exact solution curve */}
            {visualGeom.solutionPath && (
              <path
                d={visualGeom.solutionPath}
                fill="none"
                stroke="#10b981"
                strokeWidth="3"
                className="drop-shadow"
              />
            )}

            {/* Simulated sensor points */}
            {showSensors &&
              visualGeom.sensorDots.map((dot, idx) => (
                <circle
                  key={`dot-${idx}`}
                  cx={dot.cx}
                  cy={dot.cy}
                  r="3.5"
                  fill="#06b6d4"
                  stroke="#083344"
                  strokeWidth="1"
                />
              ))}

            {/* Initial condition point */}
            <g>
              <circle
                cx={visualGeom.initialPoint.cx}
                cy={visualGeom.initialPoint.cy}
                r="6"
                fill="#10b981"
                stroke="#064e3b"
                strokeWidth="2"
              />
              <circle
                cx={visualGeom.initialPoint.cx}
                cy={visualGeom.initialPoint.cy}
                r="10"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.5"
                strokeOpacity="0.5"
              >
                <animate
                  attributeName="r"
                  values="8;14;8"
                  dur="2.5s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="stroke-opacity"
                  values="0.6;0;0.6"
                  dur="2.5s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          </svg>
        </div>
      </div>

      {/* Discrete Point Evaluation Table */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-300">
            {isTr ? 'Zaman Serisi Sayısal Değerlendirme Tablosu' : 'Time Series Evaluation Table'}
          </span>
          <span className="text-[11px] text-slate-400 font-mono">
            {isTr ? 'Sensör Örnekleme Aralığı' : 'Sampling Interval'}: Δt = {(
              (model.tDomain[1] - model.tDomain[0]) /
              30
            ).toFixed(2)}{' '}
            {isTr ? model.timeUnitTr : model.timeUnitEn}
          </span>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label={
            isTr
              ? 'Diferansiyel Uygulama Değerlendirme Tablosu'
              : 'Differential Application Evaluation Table'
          }
          className="overflow-x-auto max-h-56 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
        >
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-900 sticky top-0 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-2 px-3">t ({isTr ? 'Zaman' : 'Time'})</th>
                <th className="py-2 px-3 text-emerald-300">y_exact</th>
                <th className="py-2 px-3 text-cyan-300">y_sensor</th>
                <th className="py-2 px-3 text-amber-300">dy/dt</th>
                <th className="py-2 px-3 text-slate-400">|Hata / Residual|</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {simulationResult.points
                .filter((_, idx) => idx % 3 === 0)
                .map((p) => {
                  const err = Math.abs(p.yExact - p.noisyObservation);
                  return (
                    <tr key={p.index} className="hover:bg-slate-900/40">
                      <td className="py-1.5 px-3">{p.t.toFixed(2)}</td>
                      <td className="py-1.5 px-3 font-semibold text-emerald-300">
                        {p.yExact.toFixed(3)}
                      </td>
                      <td className="py-1.5 px-3 text-cyan-300">
                        {p.noisyObservation.toFixed(3)}
                      </td>
                      <td className="py-1.5 px-3 text-amber-300">
                        {p.dy_dt.toFixed(3)}
                      </td>
                      <td className="py-1.5 px-3 text-slate-400">
                        {err.toFixed(4)}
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
