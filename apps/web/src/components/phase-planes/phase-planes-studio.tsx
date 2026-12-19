'use client';

import React, { useState, useId } from 'react';
import type { PhasePlaneModelId } from '@calculus/math-core';
import {
  PHASE_PLANE_MODELS,
  solvePhasePlaneSystem,
  generatePhasePlaneGeometries,
} from '@calculus/math-core';

interface StudioProps {
  locale: 'tr' | 'en';
}

export function PhasePlanesStudio({ locale }: StudioProps) {
  const isTr = locale === 'tr';
  const x0InputId = useId();
  const y0InputId = useId();
  const paramInputId = useId();

  const [selectedModelId, setSelectedModelId] =
    useState<PhasePlaneModelId>('lotka-volterra');
  const [x0, setX0] = useState<number>(10);
  const [y0, setY0] = useState<number>(5);
  const [customParam, setCustomParam] = useState<number>(1.0);
  const [showVectorField, setShowVectorField] = useState<boolean>(true);
  const [showNullclines, setShowNullclines] = useState<boolean>(true);
  const [showSampleOrbits, setShowSampleOrbits] = useState<boolean>(true);

  const model = PHASE_PLANE_MODELS[selectedModelId];

  const handleModelChange = (id: PhasePlaneModelId) => {
    setSelectedModelId(id);
    const nextModel = PHASE_PLANE_MODELS[id];
    setX0(nextModel.defaultX0);
    setY0(nextModel.defaultY0);
    if (id === 'lotka-volterra') setCustomParam(1.0);
    else if (id === 'competitive-species') setCustomParam(14);
    else if (id === 'damped-pendulum') setCustomParam(0.5);
    else setCustomParam(-0.3);
  };

  const handleReset = () => {
    setX0(model.defaultX0);
    setY0(model.defaultY0);
    if (selectedModelId === 'lotka-volterra') setCustomParam(1.0);
    else if (selectedModelId === 'competitive-species') setCustomParam(14);
    else if (selectedModelId === 'damped-pendulum') setCustomParam(0.5);
    else setCustomParam(-0.3);
    setShowVectorField(true);
    setShowNullclines(true);
    setShowSampleOrbits(true);
  };

  const paramOverrides =
    selectedModelId === 'lotka-volterra'
      ? { preyGrowthA: customParam }
      : selectedModelId === 'competitive-species'
        ? { carryingA1: customParam }
        : selectedModelId === 'damped-pendulum'
          ? { dampingGamma: customParam }
          : { alpha: customParam };

  const simulationResult = solvePhasePlaneSystem(
    selectedModelId,
    x0,
    y0,
    paramOverrides,
    120
  );

  const geometries = generatePhasePlaneGeometries(simulationResult);
  const { phasePlane, timeSeries } = geometries;

  const modelKeys: PhasePlaneModelId[] = [
    'lotka-volterra',
    'competitive-species',
    'damped-pendulum',
    'linear-spiral',
  ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="phase-planes-studio-heading"
    >
      {/* Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ FAZ DÜZLEMİ VE DENKLEM SİSTEMLERİ STÜDYOSU'
              : 'INTERACTIVE PHASE PLANE & COUPLED SYSTEMS STUDIO'}
          </span>
          <h2 id="phase-planes-studio-heading" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Denklem Sistemleri, Faz Düzlemi Yörüngeleri ve Sıfır Eğrileri'
              : 'Systems of Equations, Phase Plane Trajectories & Nullclines'}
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
          {isTr ? '2B Otonom Denklem Sistemini Seçin' : 'Select 2D Autonomous System Model'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {modelKeys.map((key) => {
            const m = PHASE_PLANE_MODELS[key];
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
                  {m.governingSystemLatex}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Sliders & Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 mb-6">
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={x0InputId} className="text-xs font-semibold text-slate-300">
              {isTr ? 'Başlangıç Durumu x(0)' : 'Initial State x(0)'} = {x0.toFixed(1)}
            </label>
            <span className="text-xs font-mono text-emerald-400 font-bold">{x0.toFixed(1)}</span>
          </div>
          <input
            id={x0InputId}
            type="range"
            min={model.xDomain[0]}
            max={model.xDomain[1]}
            step={selectedModelId === 'lotka-volterra' ? '1' : '0.5'}
            value={x0}
            onChange={(e) => setX0(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={y0InputId} className="text-xs font-semibold text-slate-300">
              {isTr ? 'Başlangıç Durumu y(0)' : 'Initial State y(0)'} = {y0.toFixed(1)}
            </label>
            <span className="text-xs font-mono text-amber-400 font-bold">{y0.toFixed(1)}</span>
          </div>
          <input
            id={y0InputId}
            type="range"
            min={model.yDomain[0]}
            max={model.yDomain[1]}
            step={selectedModelId === 'lotka-volterra' ? '1' : '0.5'}
            value={y0}
            onChange={(e) => setY0(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={paramInputId} className="text-xs font-semibold text-slate-300">
              {selectedModelId === 'lotka-volterra'
                ? isTr
                  ? 'Av Büyüme Hızı a'
                  : 'Prey Growth Rate a'
                : selectedModelId === 'competitive-species'
                  ? isTr
                    ? '1. Tür Kapasitesi a₁'
                    : 'Species 1 Capacity a₁'
                  : selectedModelId === 'damped-pendulum'
                    ? isTr
                      ? 'Sönüm Katsayısı γ'
                      : 'Damping Coefficient γ'
                    : isTr
                      ? 'Radyal Özdeğer α'
                      : 'Radial Eigenvalue α'}
            </label>
            <span className="text-xs font-mono text-cyan-400 font-bold">
              {customParam.toFixed(2)}
            </span>
          </div>
          <input
            id={paramInputId}
            type="range"
            min={
              selectedModelId === 'lotka-volterra'
                ? '0.5'
                : selectedModelId === 'competitive-species'
                  ? '10'
                  : selectedModelId === 'damped-pendulum'
                    ? '0.0'
                    : '-0.8'
            }
            max={
              selectedModelId === 'lotka-volterra'
                ? '2.0'
                : selectedModelId === 'competitive-species'
                  ? '18'
                  : selectedModelId === 'damped-pendulum'
                    ? '1.5'
                    : '0.4'
            }
            step={selectedModelId === 'competitive-species' ? '1' : '0.1'}
            value={customParam}
            onChange={(e) => setCustomParam(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Display Toggles */}
        <div className="md:col-span-3 flex flex-wrap items-center gap-6 pt-2 border-t border-slate-800 text-xs">
          <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300">
            <input
              type="checkbox"
              checked={showVectorField}
              onChange={(e) => setShowVectorField(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-emerald-500 focus:ring-emerald-500"
            />
            <span>{isTr ? 'Yön Vektör Alanı (Ok Kafesi)' : 'Show Direction Vector Field'}</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300">
            <input
              type="checkbox"
              checked={showNullclines}
              onChange={(e) => setShowNullclines(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-emerald-500 focus:ring-emerald-500"
            />
            <span>
              {isTr
                ? 'Sıfır Eğrileri (Nullclines: dx/dt=0, dy/dt=0)'
                : 'Show Nullclines (dx/dt=0, dy/dt=0)'}
            </span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300">
            <input
              type="checkbox"
              checked={showSampleOrbits}
              onChange={(e) => setShowSampleOrbits(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-emerald-500 focus:ring-emerald-500"
            />
            <span>{isTr ? 'Örnek Faz Yörüngeleri Ailesi' : 'Show Family of Sample Orbits'}</span>
          </label>
        </div>
      </div>

      {/* Main Visual Display: 2D Phase Plane on Left, Time Series x(t) & y(t) on Right */}
      <div className="mb-6 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 mb-3 gap-2 border-b border-slate-800 pb-2">
          <span className="font-semibold text-slate-200">
            {isTr
              ? 'Senkronize 2B Faz Düzlemi (x, y) ve Zaman Serileri x(t), y(t)'
              : 'Synchronized 2D Phase Plane (x, y) & Time-Series x(t), y(t)'}
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
              <span className="text-emerald-300">
                {isTr ? 'Aktif Yörünge / x(t)' : 'Active Orbit / x(t)'}
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              <span className="text-amber-300">
                {isTr ? 'y(t) Zaman Eğrisi' : 'y(t) Time Curve'}
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
              <span className="text-cyan-300">
                {isTr ? 'Denge Noktası (x*, y*)' : 'Equilibrium (x*, y*)'}
              </span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          {/* 2D Phase Plane Plot */}
          <div className="p-2 bg-slate-900/60 rounded-lg border border-slate-800">
            <span className="text-[11px] font-bold text-slate-300 block mb-1 px-2">
              {isTr
                ? 'Faz Düzlemi Portresi: (x(t), y(t)) Yörüngesi'
                : 'Phase Plane Portrait: (x(t), y(t)) Trajectory'}
            </span>
            <svg
              viewBox={phasePlane.viewBox}
              className="w-full h-auto select-none"
              role="img"
              aria-label={isTr ? '2B Faz Düzlemi Görseli' : '2D Phase Plane Visual'}
            >
              {/* Coordinate Frame */}
              <line x1="40" y1="290" x2="400" y2="290" stroke="#334155" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="290" stroke="#334155" strokeWidth="1.5" />
              <text x="390" y="306" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                x
              </text>
              <text x="22" y="24" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                y
              </text>

              {/* Vector Field Arrows */}
              {showVectorField &&
                phasePlane.arrows.map((arr, idx) => (
                  <g key={idx} opacity="0.45">
                    <line
                      x1={arr.x1Px}
                      y1={arr.y1Px}
                      x2={arr.x2Px}
                      y2={arr.y2Px}
                      stroke="#64748b"
                      strokeWidth="1.2"
                    />
                    <circle cx={arr.x2Px} cy={arr.y2Px} r="1.3" fill="#38bdf8" />
                  </g>
                ))}

              {/* Nullcline Lines */}
              {showNullclines &&
                phasePlane.nullclineLines.map((nc, idx) => (
                  <g key={idx}>
                    <line
                      x1={nc.x1Px}
                      y1={nc.y1Px}
                      x2={nc.x2Px}
                      y2={nc.y2Px}
                      stroke={nc.axis === 'dx-zero' ? '#22d3ee' : '#f59e0b'}
                      strokeWidth="1.3"
                      strokeDasharray="4 4"
                      opacity="0.75"
                    />
                    <text
                      x={
                        nc.axis === 'dx-zero'
                          ? 48
                          : Math.min(310, Math.max(48, (nc.x1Px + nc.x2Px) / 2 + 6))
                      }
                      y={
                        nc.axis === 'dx-zero'
                          ? Math.min(275, Math.max(30, (nc.y1Px + nc.y2Px) / 2 - 6))
                          : 34
                      }
                      fill={nc.axis === 'dx-zero' ? '#67e8f9' : '#fcd34d'}
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      {nc.label}
                    </text>
                  </g>
                ))}

              {/* Sample Orbits */}
              {showSampleOrbits &&
                phasePlane.sampleOrbitPaths.map((sp, idx) => (
                  <path
                    key={idx}
                    d={sp.pathD}
                    fill="none"
                    stroke="#475569"
                    strokeWidth="1.2"
                    opacity="0.55"
                  />
                ))}

              {/* Active Orbit Path */}
              <path
                d={phasePlane.activeOrbitPathD}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.4"
              />

              {/* Initial Condition Marker (x0, y0) */}
              <circle
                cx={phasePlane.startPointPx.px}
                cy={phasePlane.startPointPx.py}
                r="4.5"
                fill="#38bdf8"
                stroke="#e0f2fe"
                strokeWidth="1.5"
              />

              {/* Equilibria Markers */}
              {phasePlane.equilibriaMarkers.map((eq, idx) => {
                const isSaddleOrUnstable =
                  eq.stability === 'saddle' || eq.stability === 'unstable-source';
                return (
                  <g key={idx}>
                    <circle
                      cx={eq.px}
                      cy={eq.py}
                      r="5.5"
                      fill={isSaddleOrUnstable ? '#0f172a' : '#10b981'}
                      stroke={isSaddleOrUnstable ? '#f43f5e' : '#34d399'}
                      strokeWidth="2"
                    />
                    <text
                      x={Math.min(350, eq.px + 8)}
                      y={Math.max(25, eq.py - 6)}
                      fill={isSaddleOrUnstable ? '#fda4af' : '#6ee7b7'}
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {eq.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Time Series Plot x(t) and y(t) */}
          <div className="p-2 bg-slate-900/60 rounded-lg border border-slate-800">
            <span className="text-[11px] font-bold text-slate-300 block mb-1 px-2">
              {isTr
                ? 'Zaman Serisi Çözümleri: x(t) ve y(t) Dalgaları'
                : 'Time-Series Solutions: x(t) and y(t) Waves'}
            </span>
            <svg
              viewBox={timeSeries.viewBox}
              className="w-full h-auto select-none"
              role="img"
              aria-label={isTr ? 'Zaman Serisi x(t) ve y(t) Grafiği' : 'Time Series x(t) and y(t) Plot'}
            >
              <line x1="40" y1="290" x2="400" y2="290" stroke="#334155" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="290" stroke="#334155" strokeWidth="1.5" />
              <text x="390" y="306" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                t
              </text>
              <text x="16" y="24" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                x(t), y(t)
              </text>

              {/* x(t) curve */}
              <path
                d={timeSeries.xPathD}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
              />
              {/* y(t) curve */}
              <path
                d={timeSeries.yPathD}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.0"
                strokeDasharray="5 3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Equilibrium & Jacobian Classification Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {simulationResult.equilibria.map((eq, idx) => {
          let badgeColor = 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300';
          let stabLabel = isTr ? 'Kararlı Çekici (Sink)' : 'Stable Sink';
          if (eq.stability === 'neutral-center') {
            badgeColor = 'bg-cyan-950/60 border-cyan-500/50 text-cyan-300';
            stabLabel = isTr ? 'Nötr Merkez (Center)' : 'Neutral Center';
          } else if (eq.stability === 'spiral-sink') {
            badgeColor = 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300';
            stabLabel = isTr ? 'Sarmal Çekici (Spiral)' : 'Spiral Sink';
          } else if (eq.stability === 'saddle') {
            badgeColor = 'bg-amber-950/60 border-amber-500/50 text-amber-300';
            stabLabel = isTr ? 'Eyer Noktası (Saddle)' : 'Saddle Point';
          } else if (eq.stability === 'unstable-source') {
            badgeColor = 'bg-rose-950/60 border-rose-500/50 text-rose-300';
            stabLabel = isTr ? 'Kararsız Kaynak (Source)' : 'Unstable Source';
          }

          return (
            <div key={idx} className={`p-4 rounded-xl border ${badgeColor}`}>
              <div className="flex items-center justify-between mb-1.5 gap-1">
                <span className="font-mono font-bold text-sm">
                  (x*, y*) = ({eq.x}, {eq.y})
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider bg-slate-900 border border-slate-700">
                  {stabLabel}
                </span>
              </div>
              <div className="text-xs font-mono mb-1 text-slate-300">
                tr(J) = {eq.trace.toFixed(2)} · det(J) = {eq.determinant.toFixed(2)}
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
        aria-label={isTr ? 'Faz Yörüngesi Sayısal Veri Tablosu' : 'Phase Trajectory Numerical Data Table'}
        className="bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto focus:outline-none focus:ring-1 focus:ring-emerald-500"
      >
        <span className="text-xs font-semibold text-slate-300 block mb-2">
          {isTr
            ? 'Aktif Faz Düzlemi Yörüngesi RK4 Sayısal Örneklemeleri'
            : 'Active Phase Plane Trajectory RK4 Sample Points'}
        </span>
        <table className="w-full text-left text-xs font-mono text-slate-300">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-2 px-3">Adım #</th>
              <th className="py-2 px-3">Zaman (t)</th>
              <th className="py-2 px-3">x(t)</th>
              <th className="py-2 px-3">y(t)</th>
              <th className="py-2 px-3">dx/dt</th>
              <th className="py-2 px-3">dy/dt</th>
              <th className="py-2 px-3">{isTr ? 'Değişmez / Enerji' : 'Invariant H(x,y)'}</th>
            </tr>
          </thead>
          <tbody>
            {simulationResult.activeTrajectory
              .filter((_, idx) => idx % 10 === 0)
              .map((pt) => (
                <tr key={pt.index} className="border-b border-slate-900/60 hover:bg-slate-900/40">
                  <td className="py-2 px-3 text-slate-500">{pt.index}</td>
                  <td className="py-2 px-3 text-cyan-300">{pt.t.toFixed(2)}</td>
                  <td className="py-2 px-3 font-bold text-emerald-300">{pt.x.toFixed(4)}</td>
                  <td className="py-2 px-3 font-bold text-amber-300">{pt.y.toFixed(4)}</td>
                  <td className="py-2 px-3 text-slate-300">{pt.dx_dt.toFixed(3)}</td>
                  <td className="py-2 px-3 text-slate-300">{pt.dy_dt.toFixed(3)}</td>
                  <td className="py-2 px-3 text-purple-300">{pt.invariant.toFixed(4)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

