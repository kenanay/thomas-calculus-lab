'use client';

import React, { useState, useId } from 'react';
import type { AutonomousModelId } from '@calculus/math-core';
import {
  AUTONOMOUS_MODELS,
  solveAutonomousEquation,
  generateAutonomousGeometries,
} from '@calculus/math-core';

interface StudioProps {
  locale: 'tr' | 'en';
}

export function AutonomousEquationsStudio({ locale }: StudioProps) {
  const isTr = locale === 'tr';
  const y0InputId = useId();
  const paramInputId = useId();

  const [selectedModelId, setSelectedModelId] =
    useState<AutonomousModelId>('verhulst-logistic');
  const [y0, setY0] = useState<number>(20);
  const [customParam, setCustomParam] = useState<number>(1.0);
  const [showSamples, setShowSamples] = useState<boolean>(true);
  const [showInflection, setShowInflection] = useState<boolean>(true);

  const model = AUTONOMOUS_MODELS[selectedModelId];

  const handleModelChange = (id: AutonomousModelId) => {
    setSelectedModelId(id);
    const newModel = AUTONOMOUS_MODELS[id];
    setY0(newModel.defaultY0);
    if (id === 'verhulst-logistic') setCustomParam(1.0);
    else if (id === 'allee-threshold') setCustomParam(30);
    else if (id === 'terminal-velocity') setCustomParam(0.098);
    else setCustomParam(2);
  };

  const handleReset = () => {
    setY0(model.defaultY0);
    if (selectedModelId === 'verhulst-logistic') setCustomParam(1.0);
    else if (selectedModelId === 'allee-threshold') setCustomParam(30);
    else if (selectedModelId === 'terminal-velocity') setCustomParam(0.098);
    else setCustomParam(2);
    setShowSamples(true);
    setShowInflection(true);
  };

  const paramOverrides =
    selectedModelId === 'verhulst-logistic'
      ? { growthRate: customParam }
      : selectedModelId === 'allee-threshold'
        ? { thresholdM: customParam }
        : selectedModelId === 'terminal-velocity'
          ? { dragRatio: customParam }
          : { root1: customParam };

  const simulationResult = solveAutonomousEquation(
    selectedModelId,
    y0,
    paramOverrides,
    60
  );

  const geometries = generateAutonomousGeometries(simulationResult);
  const { phaseLine, trajectory } = geometries;

  const modelKeys: AutonomousModelId[] = [
    'verhulst-logistic',
    'allee-threshold',
    'terminal-velocity',
    'cubic-semi-stable',
  ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="autonomous-studio-heading"
    >
      {/* Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ FAZ DOĞRUSU VE OTONOM DENKLEM STÜDYOSU'
              : 'INTERACTIVE PHASE LINE & AUTONOMOUS ODE STUDIO'}
          </span>
          <h2 id="autonomous-studio-heading" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Otonom Denklemlerin Grafik Çözümleri ve Faz Çizgisi'
              : 'Graphical Solutions of Autonomous Equations & Phase Lines'}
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
          {isTr ? 'Otonom Diferansiyel Modelini Seçin' : 'Select Autonomous Model'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {modelKeys.map((key) => {
            const m = AUTONOMOUS_MODELS[key];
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

      {/* Interactive Sliders & Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 mb-6">
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={y0InputId} className="text-xs font-semibold text-slate-300">
              {isTr ? 'Başlangıç Durumu' : 'Initial Condition'} y(0) = {y0}
            </label>
            <span className="text-xs font-mono text-emerald-400 font-bold">{y0.toFixed(1)}</span>
          </div>
          <input
            id={y0InputId}
            type="range"
            min={model.yDomain[0]}
            max={model.yDomain[1]}
            step={selectedModelId === 'cubic-semi-stable' ? '0.1' : '1'}
            value={y0}
            onChange={(e) => setY0(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={paramInputId} className="text-xs font-semibold text-slate-300">
              {selectedModelId === 'verhulst-logistic'
                ? isTr ? 'Büyüme Hızı r' : 'Growth Rate r'
                : selectedModelId === 'allee-threshold'
                  ? isTr ? 'Kritik Eşik M' : 'Critical Threshold M'
                  : selectedModelId === 'terminal-velocity'
                    ? isTr ? 'Sürtünme Oranı k/m' : 'Drag Ratio k/m'
                    : isTr ? 'Çift Katlı Kök r1' : 'Repeated Root r1'}
            </label>
            <span className="text-xs font-mono text-cyan-400 font-bold">
              {customParam.toFixed(selectedModelId === 'terminal-velocity' ? 3 : 1)}
            </span>
          </div>
          <input
            id={paramInputId}
            type="range"
            min={
              selectedModelId === 'verhulst-logistic'
                ? '0.2'
                : selectedModelId === 'allee-threshold'
                  ? '10'
                  : selectedModelId === 'terminal-velocity'
                    ? '0.02'
                    : '1'
            }
            max={
              selectedModelId === 'verhulst-logistic'
                ? '2.5'
                : selectedModelId === 'allee-threshold'
                  ? '60'
                  : selectedModelId === 'terminal-velocity'
                    ? '0.25'
                    : '3.5'
            }
            step={
              selectedModelId === 'terminal-velocity'
                ? '0.005'
                : selectedModelId === 'verhulst-logistic'
                  ? '0.1'
                  : '1'
            }
            value={customParam}
            onChange={(e) => setCustomParam(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Display Toggles */}
        <div className="md:col-span-2 flex flex-wrap items-center gap-6 pt-2 border-t border-slate-800 text-xs">
          <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300">
            <input
              type="checkbox"
              checked={showSamples}
              onChange={(e) => setShowSamples(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-emerald-500 focus:ring-emerald-500"
            />
            <span>{isTr ? 'Örnek Çözüm Eğrileri Ailesi' : 'Show Family of Sample Trajectories'}</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300">
            <input
              type="checkbox"
              checked={showInflection}
              onChange={(e) => setShowInflection(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-emerald-500 focus:ring-emerald-500"
            />
            <span>{isTr ? 'Büküm Seviyesi Çizgisi (f\'(y)=0)' : 'Show Inflection Line (f\'(y)=0)'}</span>
          </label>
        </div>
      </div>

      {/* Main Visual Display: Phase Line (1D) on Left, Trajectory (2D) on Right */}
      <div className="mb-6 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 mb-3 gap-2 border-b border-slate-800 pb-2">
          <span className="font-semibold text-slate-200">
            {isTr ? 'Senkronize Faz Doğrusu (1B) ve Zaman-Durum Yörüngeleri (2B)' : 'Synchronized Phase Line (1D) & State Trajectories (2D)'}
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
              <span className="text-emerald-300">{isTr ? 'Kararlı Denge (Sink)' : 'Stable Sink'}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-rose-400 inline-block" />
              <span className="text-rose-300">{isTr ? 'Kararsız Denge (Source)' : 'Unstable Source'}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              <span className="text-amber-300">{isTr ? 'Yarı-Kararlı Denge (Node)' : 'Semi-Stable'}</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Phase Line (1D) */}
          <div className="md:col-span-3 flex flex-col items-center justify-center p-2 bg-slate-900/60 rounded-lg border border-slate-800">
            <span className="text-[11px] font-bold text-slate-300 mb-2">
              {isTr ? 'Dikey Faz Doğrusu' : 'Phase Line'}
            </span>
            <svg
              viewBox={phaseLine.viewBox}
              className="w-full max-w-[120px] h-[320px] select-none"
              role="img"
              aria-label={isTr ? 'Dikey Faz Doğrusu Görseli' : 'Phase Line Visual'}
            >
              {/* Vertical line axis */}
              <line
                x1={phaseLine.axisX}
                y1={20}
                x2={phaseLine.axisX}
                y2={phaseLine.height - 20}
                stroke="#475569"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Direction Arrows */}
              {phaseLine.arrows.map((arr, idx) => {
                const midY = (arr.pyStart + arr.pyEnd) / 2;
                if (Math.abs(arr.pyStart - arr.pyEnd) < 15) return null;
                const isUp = arr.direction === 'up';
                return (
                  <g key={idx}>
                    <line
                      x1={phaseLine.axisX}
                      y1={midY + (isUp ? 8 : -8)}
                      x2={phaseLine.axisX}
                      y2={midY + (isUp ? -8 : 8)}
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                    />
                    <polygon
                      points={
                        isUp
                          ? `${phaseLine.axisX},${midY - 11} ${phaseLine.axisX - 4},${midY - 4} ${phaseLine.axisX + 4},${midY - 4}`
                          : `${phaseLine.axisX},${midY + 11} ${phaseLine.axisX - 4},${midY + 4} ${phaseLine.axisX + 4},${midY + 4}`
                      }
                      fill="#38bdf8"
                    />
                  </g>
                );
              })}

              {/* Equilibria markers */}
              {phaseLine.equilibriaMarkers.map((eq, idx) => {
                let fill = '#10b981';
                let stroke = '#10b981';
                if (eq.stability === 'unstable') {
                  fill = '#0f172a';
                  stroke = '#f43f5e';
                } else if (eq.stability === 'semi-stable') {
                  fill = '#f59e0b';
                  stroke = '#f59e0b';
                }
                return (
                  <g key={idx}>
                    <circle
                      cx={phaseLine.axisX}
                      cy={eq.py}
                      r="6"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth="2.5"
                    />
                    <text
                      x={phaseLine.axisX + 12}
                      y={eq.py + 4}
                      fill={eq.stability === 'unstable' ? '#f43f5e' : eq.stability === 'semi-stable' ? '#f59e0b' : '#34d399'}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {eq.label}
                    </text>
                  </g>
                );
              })}

              {/* Active y0 point indicator */}
              <circle
                cx={phaseLine.axisX}
                cy={phaseLine.activePointPy}
                r="4"
                fill="#38bdf8"
                stroke="#e0f2fe"
                strokeWidth="1.5"
              />
              <text
                x={phaseLine.axisX - 35}
                y={phaseLine.activePointPy + 3}
                fill="#38bdf8"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="bold"
              >
                y₀={y0}
              </text>
            </svg>
          </div>

          {/* Trajectory 2D Plot */}
          <div className="md:col-span-9 p-2 bg-slate-900/60 rounded-lg border border-slate-800">
            <svg
              viewBox={trajectory.viewBox}
              className="w-full h-auto select-none"
              role="img"
              aria-label={isTr ? 'Zaman-Durum Yörüngeleri Grafiği' : 'Time-State Trajectories Plot'}
            >
              {/* Axes */}
              <line x1="45" y1="290" x2="520" y2="290" stroke="#334155" strokeWidth="1.5" />
              <line x1="45" y1="20" x2="45" y2="290" stroke="#334155" strokeWidth="1.5" />
              <text x="515" y="305" fill="#94a3b8" fontSize="10" fontFamily="monospace">t</text>
              <text x="30" y="20" fill="#94a3b8" fontSize="10" fontFamily="monospace">y(t)</text>

              {/* Equilibrium horizontal lines */}
              {trajectory.equilibriumLines.map((eq, i) => (
                <g key={i}>
                  <line
                    x1="45"
                    y1={eq.py}
                    x2="520"
                    y2={eq.py}
                    stroke={eq.stability === 'unstable' ? '#f43f5e' : eq.stability === 'semi-stable' ? '#f59e0b' : '#10b981'}
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    opacity="0.75"
                  />
                  <text
                    x="480"
                    y={eq.py - 4}
                    fill={eq.stability === 'unstable' ? '#f43f5e' : eq.stability === 'semi-stable' ? '#f59e0b' : '#34d399'}
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {eq.label}
                  </text>
                </g>
              ))}

              {/* Inflection lines */}
              {showInflection &&
                trajectory.inflectionLines.map((inf, i) => (
                  <g key={i}>
                    <line
                      x1="45"
                      y1={inf.py}
                      x2="520"
                      y2={inf.py}
                      stroke="#a855f7"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                      opacity="0.6"
                    />
                    <text
                      x="400"
                      y={inf.py - 4}
                      fill="#c084fc"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {inf.label}
                    </text>
                  </g>
                ))}

              {/* Sample trajectories */}
              {showSamples &&
                trajectory.samplePaths.map((sp, i) => (
                  <path
                    key={i}
                    d={sp.pathD}
                    fill="none"
                    stroke="#475569"
                    strokeWidth="1.2"
                    opacity="0.5"
                  />
                ))}

              {/* Active trajectory */}
              <path
                d={trajectory.activePathD}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Equilibrium Analysis Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {simulationResult.equilibria.map((eq, idx) => {
          let badgeColor = 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300';
          let stabLabel = isTr ? 'Asimptotik Kararlı (Sink)' : 'Asymptotically Stable';
          if (eq.stability === 'unstable') {
            badgeColor = 'bg-rose-950/60 border-rose-500/50 text-rose-300';
            stabLabel = isTr ? 'Kararsız (Source / İtici)' : 'Unstable Repeller';
          } else if (eq.stability === 'semi-stable') {
            badgeColor = 'bg-amber-950/60 border-amber-500/50 text-amber-300';
            stabLabel = isTr ? 'Yarı-Kararlı (Node)' : 'Semi-Stable Node';
          }

          return (
            <div
              key={idx}
              className={`p-4 rounded-xl border ${badgeColor}`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono font-bold text-sm">y* = {eq.y}</span>
                <span className="text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider bg-slate-900 border border-slate-700">
                  {stabLabel}
                </span>
              </div>
              <div className="text-xs font-mono mb-1 text-slate-300">
                f&apos;(y*) = {eq.derivativeAtPoint.toFixed(3)}
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">
                {isTr ? eq.descriptionTr : eq.descriptionEn}
              </p>
            </div>
          );
        })}
      </div>

      {/* Numerical Data Table */}
      <div
        tabIndex={0}
        role="region"
        aria-label={isTr ? 'Yörünge Sayısal Veri Tablosu' : 'Trajectory Numerical Data Table'}
        className="bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto focus:outline-none focus:ring-1 focus:ring-emerald-500"
      >
        <span className="text-xs font-semibold text-slate-300 block mb-2">
          {isTr ? 'Aktif Çözüm Yörüngesi Sayısal Örneklemeleri' : 'Active Solution Trajectory Sample Points'}
        </span>
        <table className="w-full text-left text-xs font-mono text-slate-300">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-2 px-3">Adım #</th>
              <th className="py-2 px-3">Zaman (t)</th>
              <th className="py-2 px-3">Durum y(t)</th>
              <th className="py-2 px-3">Hız dy/dt</th>
              <th className="py-2 px-3">İvme d²y/dt²</th>
              <th className="py-2 px-3">{isTr ? 'Eğrilik' : 'Concavity'}</th>
            </tr>
          </thead>
          <tbody>
            {simulationResult.activeTrajectory
              .filter((_, idx) => idx % 6 === 0)
              .map((pt) => {
                const isConcaveUp = pt.d2y_dt2 > 0;
                return (
                  <tr key={pt.index} className="border-b border-slate-900/60 hover:bg-slate-900/40">
                    <td className="py-2 px-3 text-slate-500">{pt.index}</td>
                    <td className="py-2 px-3 text-cyan-300">{pt.t.toFixed(2)}</td>
                    <td className="py-2 px-3 font-bold text-emerald-300">{pt.y.toFixed(3)}</td>
                    <td className="py-2 px-3 text-amber-300">{pt.dy_dt.toFixed(3)}</td>
                    <td className="py-2 px-3 text-purple-300">{pt.d2y_dt2.toFixed(3)}</td>
                    <td className="py-2 px-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] ${
                          isConcaveUp
                            ? 'bg-purple-950/60 text-purple-300 border border-purple-800'
                            : 'bg-indigo-950/60 text-indigo-300 border border-indigo-800'
                        }`}
                      >
                        {isConcaveUp
                          ? isTr ? 'Yukarı Bükey ∪' : 'Concave Up ∪'
                          : isTr ? 'Aşağı Bükey ∩' : 'Concave Down ∩'}
                      </span>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
