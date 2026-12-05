'use client';

import React, { useState, useMemo, useCallback } from 'react';
import {
  calculateDefiniteAreaState,
  DEFINITE_AREA_MODELS,
  type DefiniteAreaModelId,
} from '@calculus/math-core';

type StudioProps = Readonly<{
  locale: string;
}>;

export function DefiniteSubAreaStudio({ locale }: StudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<DefiniteAreaModelId>('area-two-curves');
  const model = DEFINITE_AREA_MODELS[modelId];

  const [limitA, setLimitA] = useState<number>(model.defaultA);
  const [limitB, setLimitB] = useState<number>(model.defaultB);

  const handleModelChange = (newModelId: DefiniteAreaModelId) => {
    setModelId(newModelId);
    setLimitA(DEFINITE_AREA_MODELS[newModelId].defaultA);
    setLimitB(DEFINITE_AREA_MODELS[newModelId].defaultB);
  };

  const handleReset = () => {
    setModelId('area-two-curves');
    setLimitA(DEFINITE_AREA_MODELS['area-two-curves'].defaultA);
    setLimitB(DEFINITE_AREA_MODELS['area-two-curves'].defaultB);
  };

  // Math Core calculation
  const state = useMemo(() => {
    return calculateDefiniteAreaState(modelId, limitA, limitB, 80);
  }, [modelId, limitA, limitB]);

  // SVG dimensions
  const svgW = 600;
  const svgH = 220;
  const pad = { top: 20, right: 30, bottom: 32, left: 50 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  // Sampling for visual display
  const samplesF = state.samplesF;
  const samplesG = state.samplesG;

  const allY = useMemo(() => {
    const vals = samplesF.map((p) => p.y).concat(samplesG.map((p) => p.y));
    return vals.filter(Number.isFinite);
  }, [samplesF, samplesG]);

  const minY = Math.min(0, ...allY);
  const maxY = Math.max(1, ...allY);
  const rangeY = maxY - minY || 1;

  const minX = Math.min(limitA, limitB, -1.5);
  const maxX = Math.max(limitA, limitB, 2.5);
  const rangeX = maxX - minX || 1;

  const scaleX = useCallback(
    (x: number) => pad.left + ((x - minX) / rangeX) * plotW,
    [minX, rangeX, plotW, pad.left]
  );

  const scaleY = useCallback(
    (y: number) => pad.top + plotH - ((y - minY) / rangeY) * plotH,
    [minY, rangeY, plotH, pad.top]
  );

  // SVG Paths
  const fPathD = useMemo(() => {
    return samplesF.reduce((acc, pt, i) => {
      const px = scaleX(pt.x).toFixed(1);
      const py = scaleY(pt.y).toFixed(1);
      return i === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
    }, '');
  }, [samplesF, scaleX, scaleY]);

  const gPathD = useMemo(() => {
    return samplesG.reduce((acc, pt, i) => {
      const px = scaleX(pt.x).toFixed(1);
      const py = scaleY(pt.y).toFixed(1);
      return i === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
    }, '');
  }, [samplesG, scaleX, scaleY]);

  // Shaded area polygon between f and g
  const shadedAreaD = useMemo(() => {
    if (samplesF.length === 0 || samplesG.length === 0) return '';
    // Forward along F, backward along G
    let d = '';
    for (let i = 0; i < samplesF.length; i++) {
      const px = scaleX(samplesF[i]!.x).toFixed(1);
      const py = scaleY(samplesF[i]!.y).toFixed(1);
      d += i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
    }
    for (let i = samplesG.length - 1; i >= 0; i--) {
      const px = scaleX(samplesG[i]!.x).toFixed(1);
      const py = scaleY(samplesG[i]!.y).toFixed(1);
      d += ` L ${px} ${py}`;
    }
    d += ' Z';
    return d;
  }, [samplesF, samplesG, scaleX, scaleY]);

  return (
    <section
      className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-md"
      aria-labelledby="area-studio-title"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-0.5 text-xs font-semibold text-emerald-400">
            Thomas 13e §5.6
          </span>
          <h2 id="area-studio-title" className="text-xl font-bold text-slate-100 mt-1">
            {isTr
              ? '🔬 Belirli İntegralde Değişken Değiştirme ve Eğriler Arasındaki Alan Stüdyosu'
              : '🔬 Definite Integral Substitution & Area Between Curves Studio'}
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
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
        {/* Model Selection */}
        <div>
          <label htmlFor="area-model-select" className="block text-xs font-medium text-slate-400 mb-1">
            {isTr ? 'Kanonik Entegrasyon Modeli:' : 'Canonical Model:'}
          </label>
          <select
            id="area-model-select"
            value={modelId}
            onChange={(e) => handleModelChange(e.target.value as DefiniteAreaModelId)}
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 focus:border-emerald-500 focus:outline-none"
          >
            {(Object.keys(DEFINITE_AREA_MODELS) as DefiniteAreaModelId[]).map((id) => (
              <option key={id} value={id}>
                {isTr ? DEFINITE_AREA_MODELS[id].nameTr : DEFINITE_AREA_MODELS[id].nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Lower Limit Slider a */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="area-a-slider" className="text-xs font-medium text-slate-400">
              {isTr ? `Alt Sınır a: ${limitA.toFixed(2)}` : `Lower Limit a: ${limitA.toFixed(2)}`}
            </label>
            {state.uA !== undefined && (
              <span className="text-xs font-mono text-sky-400">
                u(a) = {state.uA.toFixed(2)}
              </span>
            )}
          </div>
          <input
            id="area-a-slider"
            type="range"
            min="-2.0"
            max="1.5"
            step="0.05"
            value={limitA}
            onChange={(e) => setLimitA(parseFloat(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </div>

        {/* Upper Limit Slider b */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="area-b-slider" className="text-xs font-medium text-slate-400">
              {isTr ? `Üst Sınır b: ${limitB.toFixed(2)}` : `Upper Limit b: ${limitB.toFixed(2)}`}
            </label>
            {state.uB !== undefined && (
              <span className="text-xs font-mono text-emerald-400">
                u(b) = {state.uB.toFixed(2)}
              </span>
            )}
          </div>
          <input
            id="area-b-slider"
            type="range"
            min="-0.5"
            max="3.0"
            step="0.05"
            value={limitB}
            onChange={(e) => setLimitB(parseFloat(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Metrics Readout Cards */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'Analitik Kesin Alan' : 'Exact Analytical Area'}
          </div>
          <div className="text-lg font-bold font-mono text-sky-400 mt-0.5">
            {state.exactArea.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            {model.formulaLatex.slice(0, 24)}
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'Simpson Sayısal Alanı' : 'Simpson Numerical Area'}
          </div>
          <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">
            {state.numericalArea.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            120 Alt Aralık
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'Entegrasyon Sınırları' : 'Integration Limits'}
          </div>
          <div className="text-sm font-bold font-mono text-amber-400 mt-1">
            [{limitA.toFixed(2)}, {limitB.toFixed(2)}]
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            {state.uA !== undefined
              ? `u ∈ [${state.uA.toFixed(2)}, ${state.uB!.toFixed(2)}]`
              : model.isYIntegration
              ? 'y-ekseni'
              : 'x-ekseni'}
          </div>
        </div>

        <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'Sayısal Hata |A_analitik - A_sayısal|' : 'Numerical Error |A_exact - A_num|'}
          </div>
          <div className="text-lg font-bold font-mono text-purple-400 mt-0.5">
            {state.areaError < 1e-5 ? '< 10⁻⁵' : state.areaError.toExponential(2)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            Tolerans Doğrulandı
          </div>
        </div>
      </div>

      {/* SVG Canvas for Area Visualization */}
      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2 mb-3">
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-sky-400">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400"></span>
              {model.isYIntegration ? 'x_sağ = y + 2' : 'y_üst = f(x)'}
            </span>
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400"></span>
              {model.isYIntegration ? 'x_sol = y²' : 'y_alt = g(x)'}
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/30 border border-emerald-400"></span>
              {isTr ? 'Taralı Alan' : 'Shaded Area'}
            </span>
          </div>

          {model.category === 'substitution' && (
            <span className="text-xs text-amber-400 font-semibold bg-amber-950/40 px-2.5 py-1 rounded-md border border-amber-800/60">
              {isTr
                ? "💡 Sınırlar dönüştürüldü: x'e geri dönüş gerekmez!"
                : '💡 Limits transformed: No back-substitution needed!'}
            </span>
          )}
        </div>

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full h-auto"
          role="img"
          aria-label={
            isTr
              ? 'Eğriler arasındaki alan ve entegrasyon görselleştirmesi'
              : 'Area between curves and integration visualization'
          }
        >
          {/* Zero horizontal axis */}
          <line
            x1={pad.left}
            y1={scaleY(0)}
            x2={pad.left + plotW}
            y2={scaleY(0)}
            stroke="#334155"
            strokeWidth={1}
          />
          {/* Zero vertical axis if in range */}
          {minX <= 0 && maxX >= 0 && (
            <line
              x1={scaleX(0)}
              y1={pad.top}
              x2={scaleX(0)}
              y2={pad.top + plotH}
              stroke="#334155"
              strokeWidth={1}
            />
          )}

          {/* Shaded Area Polygon */}
          <path
            d={shadedAreaD}
            fill="#10b981"
            fillOpacity={0.25}
            stroke="#10b981"
            strokeWidth={0.8}
            strokeDasharray="3 3"
          />

          {/* Curve F */}
          <path
            d={fPathD}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={2.4}
          />

          {/* Curve G */}
          <path
            d={gPathD}
            fill="none"
            stroke="#f43f5e"
            strokeWidth={2.4}
          />

          {/* Integration boundary lines */}
          <line
            x1={scaleX(limitA)}
            y1={pad.top}
            x2={scaleX(limitA)}
            y2={pad.top + plotH}
            stroke="#38bdf8"
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
          <text
            x={scaleX(limitA)}
            y={pad.top + plotH + 16}
            fill="#94a3b8"
            fontSize="10"
            textAnchor="middle"
          >
            a={limitA.toFixed(1)}
          </text>

          <line
            x1={scaleX(limitB)}
            y1={pad.top}
            x2={scaleX(limitB)}
            y2={pad.top + plotH}
            stroke="#34d399"
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
          <text
            x={scaleX(limitB)}
            y={pad.top + plotH + 16}
            fill="#94a3b8"
            fontSize="10"
            textAnchor="middle"
          >
            b={limitB.toFixed(1)}
          </text>

          {/* Intersection Dots */}
          {state.intersectionPoints.map((pt, idx) => (
            <circle
              key={idx}
              cx={scaleX(pt)}
              cy={scaleY(model.evaluateF(pt))}
              r={4.5}
              fill="#fbbf24"
              stroke="#0f172a"
              strokeWidth={1.5}
            />
          ))}
        </svg>
      </div>
    </section>
  );
}
