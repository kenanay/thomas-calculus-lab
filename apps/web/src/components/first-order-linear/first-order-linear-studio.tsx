'use client';

import React, { useState, useId } from 'react';
import type { LinearOdeModelId } from '@calculus/math-core';
import {
  LINEAR_ODE_MODELS,
  solveLinearOde,
  generateLinearOdeVisualGeometry,
} from '@calculus/math-core';

interface StudioProps {
  locale: 'tr' | 'en';
}

export function FirstOrderLinearStudio({ locale }: StudioProps) {
  const isTr = locale === 'tr';
  const y0InputId = useId();

  const [selectedModelId, setSelectedModelId] =
    useState<LinearOdeModelId>('variable-rational');
  const [y0, setY0] = useState<number>(1);
  const [activeStepTab, setActiveStepTab] = useState<number>(1);
  const [showFamily, setShowFamily] = useState<boolean>(true);
  const [showDecomposition, setShowDecomposition] = useState<boolean>(true);
  const [showIntegratingFactor, setShowIntegratingFactor] = useState<boolean>(false);

  const model = LINEAR_ODE_MODELS[selectedModelId];
  const x0 = model.defaultX0;

  const handleModelChange = (id: LinearOdeModelId) => {
    setSelectedModelId(id);
    setY0(LINEAR_ODE_MODELS[id].defaultY0);
    setActiveStepTab(1);
  };

  const handleReset = () => {
    setY0(model.defaultY0);
    setActiveStepTab(1);
    setShowFamily(true);
    setShowDecomposition(true);
    setShowIntegratingFactor(false);
  };

  const simulationResult = solveLinearOde(selectedModelId, x0, y0, 31);
  const visualGeom = generateLinearOdeVisualGeometry(simulationResult, 640, 360);

  const modelKeys: LinearOdeModelId[] = [
    'variable-rational',
    'constant-cooling',
    'harmonic-forcing',
    'gaussian-decay',
  ];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="linear-studio-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ İNTEGRAL ÇARPANI LABORATUVARI'
              : 'INTERACTIVE INTEGRATING FACTOR LAB'}
          </span>
          <h2 id="linear-studio-heading" className="text-2xl font-bold text-slate-100">
            {isTr
              ? 'Standart Form, İntegral Çarpanı ve Çözüm Eğrisi Eğrisi Simülatörü'
              : 'Standard Form, Integrating Factor & Solution Trajectory Studio'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            {isTr ? model.descriptionTr : model.descriptionEn}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            {isTr ? 'Varsayılanlara Sıfırla' : 'Reset Defaults'}
          </button>
        </div>
      </div>

      {/* Model Selection Tabs */}
      <div className="mb-6">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
          {isTr ? 'Kanonik Model Seçin' : 'Select Canonical Model'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {modelKeys.map((key) => {
            const m = LINEAR_ODE_MODELS[key];
            const isSelected = selectedModelId === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleModelChange(key)}
                className={`p-3 rounded-lg text-left transition-all border ${
                  isSelected
                    ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200 shadow-md ring-1 ring-cyan-500/50'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <div className="text-xs font-bold truncate">
                  {isTr ? m.titleTr : m.titleEn}
                </div>
                <div className="text-[11px] font-mono text-cyan-400/90 mt-1 truncate">
                  {m.originalFormLatex}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Controls & Parameters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor={y0InputId} className="text-xs font-semibold text-slate-300">
              {isTr ? 'Başlangıç Değeri' : 'Initial Value'} y({x0}) = {y0}
            </label>
            <span className="text-xs font-mono text-cyan-400 font-bold">{y0.toFixed(1)}</span>
          </div>
          <input
            id={y0InputId}
            type="range"
            min="-3"
            max="5"
            step="0.5"
            value={y0}
            onChange={(e) => setY0(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
            <span>-3.0</span>
            <span>y({x0}) = {y0}</span>
            <span>+5.0</span>
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold text-slate-300 block">
            {isTr ? 'Hesaplanan İntegral Sabiti (C)' : 'Calculated Constant (C)'}
          </span>
          <div className="text-lg font-mono font-bold text-amber-400">
            C = {simulationResult.cConstant.toFixed(3)}
          </div>
          <p className="text-[11px] text-slate-400">
            {isTr
              ? `y(${x0}) = ${y0} başlangıç koşulunu sağlayan tekil eğri.`
              : `Selects unique trajectory through (${x0}, ${y0}).`}
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-semibold text-slate-300 block">
            {isTr ? 'Grafik Görünüm Katmanları' : 'Plot View Layers'}
          </span>
          <div className="flex flex-col gap-1.5 text-xs text-slate-300">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showFamily}
                onChange={(e) => setShowFamily(e.target.checked)}
                className="accent-cyan-400 rounded"
              />
              <span>{isTr ? 'İntegral Eğrileri Ailesi (C varyasyonları)' : 'Integral Curves Family (varied C)'}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showDecomposition}
                onChange={(e) => setShowDecomposition(e.target.checked)}
                className="accent-emerald-400 rounded"
              />
              <span>{isTr ? 'Geçici ve Kararlı Durum Ayrışımı' : 'Transient & Steady-State Split'}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showIntegratingFactor}
                onChange={(e) => setShowIntegratingFactor(e.target.checked)}
                className="accent-purple-400 rounded"
              />
              <span>{isTr ? 'İntegral Çarpanı Eğrisi v(x)' : 'Integrating Factor Curve v(x)'}</span>
            </label>
          </div>
        </div>
      </div>

      {/* 5-Step Integrating Factor Inspector */}
      <div className="mb-6 bg-slate-950/70 border border-slate-800 rounded-xl p-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
            {isTr ? '5 ADIMLI ÇÖZÜM MÜFETTİŞİ' : '5-STEP INTEGRATING FACTOR INSPECTOR'}
          </span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((stepNum) => (
              <button
                key={stepNum}
                type="button"
                aria-label={`${stepNum}. ${isTr ? 'Adım' : 'Step'}`}
                onClick={() => setActiveStepTab(stepNum)}
                className={`w-7 h-7 rounded-md text-xs font-bold transition-all ${
                  activeStepTab === stepNum
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {stepNum}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs md:text-sm">
          {activeStepTab === 1 && (
            <div className="space-y-1">
              <div className="font-semibold text-slate-200">
                {isTr
                  ? 'Adım 1: Standart Form Belirleme (dy/dx + P(x)y = Q(x))'
                  : 'Step 1: Standard Form Identification (dy/dx + P(x)y = Q(x))'}
              </div>
              <p className="text-slate-400">
                {isTr
                  ? "Denklem dy/dx katsayısı 1 olacak şekilde düzenlenir. Böylece P(x) ve Q(x) netleşir:"
                  : "Divide through so that the coefficient of dy/dx is 1, isolating P(x) and Q(x):"}
              </p>
              <div className="p-2.5 bg-slate-900 rounded font-mono text-cyan-300 text-xs mt-1 border border-slate-800">
                {model.standardFormLatex} ⟹ {model.pLatex}, {model.qLatex}
              </div>
            </div>
          )}

          {activeStepTab === 2 && (
            <div className="space-y-1">
              <div className="font-semibold text-slate-200">
                {isTr
                  ? 'Adım 2: İntegral Çarpanı Hesabı (v(x) = exp(∫ P(x)dx))'
                  : 'Step 2: Integrating Factor Calculation (v(x) = exp(∫ P(x)dx))'}
              </div>
              <p className="text-slate-400">
                {isTr
                  ? "P(x)'in belirsiz integrali alınarak e tabanında üslü biçimi bulunur (integral sabiti eklenmez):"
                  : "Compute antiderivative of P(x) and exponentiate (no arbitrary constant needed):"}
              </p>
              <div className="p-2.5 bg-slate-900 rounded font-mono text-amber-300 text-xs mt-1 border border-slate-800">
                {model.vLatex}
              </div>
            </div>
          )}

          {activeStepTab === 3 && (
            <div className="space-y-1">
              <div className="font-semibold text-slate-200">
                {isTr
                  ? 'Adım 3: Tam Çarpım Türevi Kuralına Dönüşüm'
                  : 'Step 3: Exact Product Rule Total Derivative Collapse'}
              </div>
              <p className="text-slate-400">
                {isTr
                  ? "Her iki taraf v(x) ile çarpıldığında, sol taraf d/dx [v(x) · y] çarpım türevi olarak çöker:"
                  : "Multiplying standard form by v(x) collapses the left side into d/dx [v(x) * y]:"}
              </p>
              <div className="p-2.5 bg-slate-900 rounded font-mono text-indigo-300 text-xs mt-1 border border-slate-800">
                {"\\frac{d}{dx}\\left[ v(x) \\cdot y \\right] = v(x) \\cdot Q(x)"}
              </div>
            </div>
          )}

          {activeStepTab === 4 && (
            <div className="space-y-1">
              <div className="font-semibold text-slate-200">
                {isTr
                  ? 'Adım 4: İki Tarafın İntegrasyonu ve Sabit C'
                  : 'Step 4: Integrate Both Sides with Constant C'}
              </div>
              <p className="text-slate-400">
                {isTr
                  ? "Her iki taraf x'e göre integre edilir. Sabit + C burada dahil edilir:"
                  : "Integrate both sides with respect to x. Constant + C must be added now:"}
              </p>
              <div className="p-2.5 bg-slate-900 rounded font-mono text-emerald-300 text-xs mt-1 border border-slate-800">
                {"v(x) \\cdot y = \\int v(x)Q(x)dx + C"} ⟹ {model.vQLatex} + C
              </div>
            </div>
          )}

          {activeStepTab === 5 && (
            <div className="space-y-1">
              <div className="font-semibold text-slate-200">
                {isTr
                  ? 'Adım 5: Açık Genel Çözüm ve Başlangıç Koşulu'
                  : 'Step 5: Explicit Solution & Initial Value Substitution'}
              </div>
              <p className="text-slate-400">
                {isTr
                  ? `Her iki taraf v(x)'e bölünür. y(${x0}) = ${y0} yerine konarak C = ${simulationResult.cConstant.toFixed(2)} bulunur:`
                  : `Divide by v(x). Substitute y(${x0}) = ${y0} to uniquely fix C = ${simulationResult.cConstant.toFixed(2)}:`}
              </p>
              <div className="p-2.5 bg-slate-900 rounded font-mono text-cyan-300 text-xs mt-1 border border-slate-800">
                {model.generalSolutionLatex} (C = {simulationResult.cConstant.toFixed(2)})
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Synchronized SVG Visual Plot */}
      <div className="mb-6 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 mb-2 gap-2">
          <span className="font-semibold text-slate-200">
            {isTr ? 'Çözüm Eğrisi ve Katmanlar Grafiği' : 'Solution Curve & View Layers Plot'}
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-3.5 h-0.5 bg-cyan-400 inline-block rounded" />
              <span className="text-cyan-300 font-semibold">y(x) {isTr ? 'Çözüm' : 'Solution'}</span>
            </span>
            {showDecomposition && (
              <>
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 bg-emerald-400 inline-block rounded" />
                  <span className="text-emerald-300">y_p {isTr ? 'Kararlı' : 'Steady'}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-0.5 border-b border-dashed border-amber-400 inline-block" />
                  <span className="text-amber-300">y_h {isTr ? 'Geçici' : 'Transient'}</span>
                </span>
              </>
            )}
            {showIntegratingFactor && (
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-0.5 bg-purple-400 inline-block rounded" />
                <span className="text-purple-300">v(x)</span>
              </span>
            )}
            {showFamily && (
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-0.5 bg-slate-600 inline-block rounded" />
                <span className="text-slate-400">{isTr ? 'C Ailesi' : 'C Family'}</span>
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
                ? 'Birinci derece lineer diferansiyel denklem çözüm grafiği'
                : 'First-order linear differential equation solution plot'
            }
          >
            {/* Grid & Axis Lines */}
            {visualGeom.axes.xTicks.map((tick) => (
              <line
                key={`xtick-line-${tick.value}`}
                x1={tick.x}
                y1={20}
                x2={tick.x}
                y2={325}
                stroke="#1e293b"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            ))}
            {visualGeom.axes.yTicks.map((tick) => (
              <line
                key={`ytick-line-${tick.value}`}
                x1={45}
                y1={tick.y}
                x2={610}
                y2={tick.y}
                stroke="#1e293b"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            ))}

            {/* Zero axes if in domain */}
            {visualGeom.axes.xAxisY >= 20 && visualGeom.axes.xAxisY <= 325 && (
              <line
                x1={45}
                y1={visualGeom.axes.xAxisY}
                x2={610}
                y2={visualGeom.axes.xAxisY}
                stroke="#475569"
                strokeWidth="1.5"
              />
            )}
            {visualGeom.axes.yAxisX >= 45 && visualGeom.axes.yAxisX <= 610 && (
              <line
                x1={visualGeom.axes.yAxisX}
                y1={20}
                x2={visualGeom.axes.yAxisX}
                y2={325}
                stroke="#475569"
                strokeWidth="1.5"
              />
            )}

            {/* Axis labels */}
            {visualGeom.axes.xTicks.map((tick) => (
              <text
                key={`xtick-text-${tick.value}`}
                x={tick.x}
                y={345}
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
                x={38}
                y={tick.y + 3}
                fill="#64748b"
                fontSize="10"
                fontFamily="monospace"
                textAnchor="end"
              >
                {tick.label}
              </text>
            ))}

            {/* Family Curves */}
            {showFamily &&
              visualGeom.familyPaths.map((fPath) => (
                <path
                  key={`family-${fPath.c}`}
                  d={fPath.path}
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                />
              ))}

            {/* Integrating Factor Curve */}
            {showIntegratingFactor && visualGeom.integratingFactorPath && (
              <path
                d={visualGeom.integratingFactorPath}
                fill="none"
                stroke="#c084fc"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            )}

            {/* Steady State Curve */}
            {showDecomposition && visualGeom.steadyStatePath && (
              <path
                d={visualGeom.steadyStatePath}
                fill="none"
                stroke="#34d399"
                strokeWidth="2"
              />
            )}

            {/* Transient Curve */}
            {showDecomposition && visualGeom.transientPath && (
              <path
                d={visualGeom.transientPath}
                fill="none"
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
            )}

            {/* Active Solution Curve y(x) */}
            {visualGeom.solutionPath && (
              <path
                d={visualGeom.solutionPath}
                fill="none"
                stroke="#22d3ee"
                strokeWidth="3"
                className="drop-shadow"
              />
            )}

            {/* Initial Condition Point (x0, y0) */}
            <g>
              <circle
                cx={visualGeom.initialPoint.cx}
                cy={visualGeom.initialPoint.cy}
                r="6"
                fill="#22d3ee"
                stroke="#0891b2"
                strokeWidth="2"
              />
              <circle
                cx={visualGeom.initialPoint.cx}
                cy={visualGeom.initialPoint.cy}
                r="10"
                fill="none"
                stroke="#22d3ee"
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
            {isTr ? 'Ayrık Nokta Sayısal Değerlendirme Tablosu' : 'Discrete Evaluation Table'}
          </span>
          <span className="text-[11px] text-slate-400 font-mono">
            {isTr ? 'Adım Aralığı' : 'Sample Interval'}: Δx = {(
              (model.xDomain[1] - model.xDomain[0]) /
              30
            ).toFixed(2)}
          </span>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label={
            isTr
              ? 'Lineer Diferansiyel Denklem Değerlendirme Tablosu'
              : 'Linear Differential Equation Evaluation Table'
          }
          className="overflow-x-auto max-h-56 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-cyan-500"
        >
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-900 sticky top-0 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-2 px-3">x</th>
                <th className="py-2 px-3">v(x)</th>
                <th className="py-2 px-3 text-cyan-300">y(x)</th>
                <th className="py-2 px-3 text-amber-300">y_transient</th>
                <th className="py-2 px-3 text-emerald-300">y_steady</th>
                <th className="py-2 px-3 text-slate-400">{"y'(x)"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {simulationResult.steps
                .filter((_, idx) => idx % 3 === 0)
                .map((step) => (
                  <tr key={step.stepIndex} className="hover:bg-slate-900/40">
                    <td className="py-1.5 px-3">{step.x.toFixed(2)}</td>
                    <td className="py-1.5 px-3">{step.v.toFixed(3)}</td>
                    <td className="py-1.5 px-3 font-semibold text-cyan-300">
                      {step.y.toFixed(3)}
                    </td>
                    <td className="py-1.5 px-3 text-amber-300/90">
                      {step.yTransient.toFixed(3)}
                    </td>
                    <td className="py-1.5 px-3 text-emerald-300/90">
                      {step.ySteady.toFixed(3)}
                    </td>
                    <td className="py-1.5 px-3 text-slate-400">
                      {step.dy_dx.toFixed(3)}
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
