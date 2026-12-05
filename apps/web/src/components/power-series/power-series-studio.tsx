'use client';

import React, { useMemo, useState } from 'react';
import {
  POWER_SERIES_MODELS,
  buildPowerSeriesVisualGeometry,
  simulatePowerSeries,
  type PowerSeriesModelId,
} from '@calculus/math-core';
import { PowerSeriesAiBridgeCard } from './power-series-ai-bridge-card';

interface PowerSeriesStudioProps {
  locale: 'tr' | 'en';
}

export function PowerSeriesStudio({ locale }: PowerSeriesStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<PowerSeriesModelId>('geom-power-series');
  const [xValue, setXValue] = useState<number>(0.5);
  const [degreeN, setDegreeN] = useState<number>(8);

  const activeMeta = POWER_SERIES_MODELS[modelId];

  const handleSelectModel = (newId: PowerSeriesModelId) => {
    const meta = POWER_SERIES_MODELS[newId];
    setModelId(newId);
    setXValue(meta.defaultX);
    setDegreeN(8);
  };

  const handleReset = () => {
    setModelId('geom-power-series');
    setXValue(POWER_SERIES_MODELS['geom-power-series'].defaultX);
    setDegreeN(8);
  };

  const simResult = useMemo(
    () =>
      simulatePowerSeries({
        modelId,
        xValue,
        degreeN,
      }),
    [modelId, xValue, degreeN]
  );

  const visualGeom = useMemo(
    () => buildPowerSeriesVisualGeometry(simResult, 720, 300),
    [simResult]
  );

  const modelKeys: PowerSeriesModelId[] = [
    'geom-power-series',
    'ln-endpoint-asymmetry',
    'bessel-infinite-radius',
    'factorial-zero-radius',
  ];

  const renderStatusBadge = () => {
    if (simResult.pointStatus === 'convergent-absolutely') {
      return isTr
        ? 'Durum: Mutlak Yakınsak (Absolutely Convergent)'
        : 'Status: Absolutely Convergent';
    }
    if (simResult.pointStatus === 'convergent-conditionally') {
      return isTr
        ? 'Durum: Koşullu Yakınsak (Conditionally Convergent)'
        : 'Status: Conditionally Convergent';
    }
    return isTr ? 'Durum: Iraksak (Divergent)' : 'Status: Divergent';
  };

  const radiusDisplay =
    simResult.radiusR === 'infinity' ? '∞' : simResult.radiusR.toString();

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="power-series-studio-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
            {isTr
              ? 'ETKİLEŞİMLİ KUVVET SERİSİ, YAKINSAMA YARIÇAPI (TEOREM 18) VE TERİM TERİM KALKÜLÜS (TEOREM 21 & 22) STÜDYOSU'
              : 'INTERACTIVE POWER SERIES, RADIUS OF CONVERGENCE (THM 18) & TERM-BY-TERM CALCULUS (THM 21 & 22) STUDIO'}
          </span>
          <h2
            id="power-series-studio-heading"
            className="text-xl md:text-2xl font-bold text-slate-100"
          >
            {isTr
              ? 'Kuvvet Serisini Terim Terim Ekleme, Yakınsama Yarıçapı R ve Türev/İntegral Korunumu'
              : 'Adding Power Series Terms, Radius of Convergence R & Derivative/Integral Preservation'}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            {isTr ? activeMeta.theoremNoteTr : activeMeta.theoremNoteEn}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600 transition-colors"
        >
          {isTr ? 'Varsayılanlara Sıfırla' : 'Reset to Defaults'}
        </button>
      </div>

      {/* Canonical Model Selector */}
      <div className="mb-6">
        <span className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
          {isTr
            ? 'Kanonik Kuvvet Serisi Modelini Seçin'
            : 'Select Canonical Power Series Model'}
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {modelKeys.map((k) => {
            const m = POWER_SERIES_MODELS[k];
            const isSelected = k === modelId;
            return (
              <button
                key={k}
                type="button"
                onClick={() => handleSelectModel(k)}
                aria-pressed={isSelected}
                className={`text-left p-3 rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-emerald-950/70 border-emerald-500 text-emerald-100 shadow-md'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                }`}
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-0.5">
                  {isTr ? m.categoryTr : m.categoryEn}
                </div>
                <div className="text-xs font-semibold leading-snug">
                  {isTr ? m.titleTr : m.titleEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/70 border border-slate-800 rounded-xl p-4 mb-6">
        <div>
          <label
            htmlFor="power-series-x-slider"
            className="flex items-center justify-between text-xs font-semibold text-slate-200 mb-1.5"
          >
            <span>
              {isTr
                ? 'Değerlendirme Noktası (x)'
                : 'Evaluation Point (x)'}
            </span>
            <span className="font-mono text-emerald-300">
              x = {simResult.xValue.toFixed(2)} (|x - a| ={' '}
              {simResult.distanceFromCenter.toFixed(2)})
            </span>
          </label>
          <input
            id="power-series-x-slider"
            type="range"
            min={activeMeta.minX}
            max={activeMeta.maxX}
            step={activeMeta.stepX}
            value={xValue}
            onChange={(e) => setXValue(parseFloat(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
            <span>{activeMeta.minX.toFixed(2)}</span>
            <span>a = {activeMeta.centerA}</span>
            <span>{activeMeta.maxX.toFixed(2)}</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="power-series-degree-slider"
            className="flex items-center justify-between text-xs font-semibold text-slate-200 mb-1.5"
          >
            <span>
              {isTr
                ? 'Polinom Derecesi / Terim Üst İndisi (N)'
                : 'Polynomial Degree / Max Term Index (N)'}
            </span>
            <span className="font-mono text-emerald-300">N = {simResult.degreeN}</span>
          </label>
          <input
            id="power-series-degree-slider"
            type="range"
            min={2}
            max={16}
            step={1}
            value={degreeN}
            onChange={(e) => setDegreeN(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
            <span>N = 2</span>
            <span>N = 8 (Altın Durum)</span>
            <span>N = 16</span>
          </div>
        </div>
      </div>

      {/* Diagnostic Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? 'Yakınsama Yarıçapı & Aralığı (Teorem 18)'
              : 'Radius & Interval of Convergence (Thm 18)'}
          </div>
          <div className="text-lg font-bold font-mono text-emerald-300 mt-1">
            R = {radiusDisplay}, &nbsp; I = {simResult.intervalNotation}
          </div>
          <div
            className={`inline-block mt-1.5 px-2 py-0.5 rounded text-[11px] font-semibold ${
              simResult.pointStatus === 'convergent-absolutely'
                ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-700/60'
                : simResult.pointStatus === 'convergent-conditionally'
                  ? 'bg-amber-950/90 text-amber-300 border border-amber-700/60'
                  : 'bg-rose-950/90 text-rose-300 border border-rose-700/60'
            }`}
          >
            {renderStatusBadge()}
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? `Kısmi Toplam P_${simResult.degreeN}(x) vs Hedef f(x)`
              : `Partial Sum P_${simResult.degreeN}(x) vs Exact f(x)`}
          </div>
          <div className="text-lg font-bold font-mono text-cyan-300 mt-1">
            P_{simResult.degreeN}({simResult.xValue.toFixed(2)}) ={' '}
            {simResult.partialSumAtN.toFixed(4)}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            {simResult.exactFx !== null ? (
              <>
                f(x) = {simResult.exactFx.toFixed(4)} &nbsp;(|f - P_N| ={' '}
                {(simResult.truncationErrorAtN ?? 0).toFixed(4)})
              </>
            ) : isTr ? (
              'f(x): Tanımsız (Yakınsama Aralığı Dışı)'
            ) : (
              'f(x): Undefined (Outside Convergence Interval)'
            )}
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? 'Terim Terim Türev (Teorem 21)'
              : 'Term-by-Term Derivative (Theorem 21)'}
          </div>
          <div className="text-lg font-bold font-mono text-amber-300 mt-1">
            P&apos;_{simResult.degreeN}({simResult.xValue.toFixed(2)}) ={' '}
            {simResult.derivativePartialSumAtN.toFixed(4)}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            {simResult.exactDerivativeFx !== null ? (
              <>
                f&apos;(x) = {simResult.exactDerivativeFx.toFixed(4)} &nbsp;(R ={' '}
                {radiusDisplay})
              </>
            ) : isTr ? (
              "f'(x): Açık aralık (a-R, a+R) dışında ıraksak"
            ) : (
              "f'(x): Diverges outside open (a-R, a+R)"
            )}
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {isTr
              ? 'Terim Terim İntegral ∫₀ˣ f(t) dt (Teorem 22)'
              : 'Term-by-Term Integral ∫₀ˣ f(t) dt (Thm 22)'}
          </div>
          <div className="text-lg font-bold font-mono text-indigo-300 mt-1">
            I_{simResult.degreeN}({simResult.xValue.toFixed(2)}) ={' '}
            {simResult.integralPartialSumAtN.toFixed(4)}
          </div>
          <div className="text-xs font-mono text-slate-300 mt-1">
            {simResult.exactIntegralFx !== null ? (
              <>
                ∫₀ˣ f(t) dt = {simResult.exactIntegralFx.toFixed(4)} &nbsp;(R ={' '}
                {radiusDisplay})
              </>
            ) : isTr ? (
              '∫₀ˣ f(t) dt: Yakınsama aralığı dışında'
            ) : (
              '∫₀ˣ f(t) dt: Outside convergence interval'
            )}
          </div>
        </div>
      </div>

      {/* SVG Plot comparing f(x), P_N(x) and (-R, R) Convergence Band */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold text-slate-200">
            {isTr
              ? `Hedef Fonksiyon f(x), Kısmi Toplam Polinomu P_${simResult.degreeN}(x) ve Yakınsama Yarıçapı Şeridi (I = ${simResult.intervalNotation})`
              : `Target Function f(x), Partial Sum Polynomial P_${simResult.degreeN}(x) & Convergence Band (I = ${simResult.intervalNotation})`}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-emerald-300">
              <span className="w-3 h-0.5 bg-emerald-400 inline-block" />
              {isTr ? 'Gerçek f(x) (Yakınsama Bölgesi)' : 'Exact f(x) (Convergent Region)'}
            </span>
            <span className="flex items-center gap-1.5 text-cyan-300">
              <span className="w-3 h-0.5 bg-cyan-400 inline-block" />
              P_{simResult.degreeN}(x)
            </span>
            <span className="flex items-center gap-1.5 text-indigo-300">
              <span className="w-3 h-2 bg-indigo-500/30 border border-indigo-400/50 inline-block rounded-sm" />
              {isTr
                ? `Yakınsama Aralığı I = ${simResult.intervalNotation}`
                : `Convergence Interval I = ${simResult.intervalNotation}`}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${visualGeom.width} ${visualGeom.height}`}
          className="w-full h-auto bg-slate-950 rounded-lg border border-slate-900"
          role="img"
          aria-label={
            isTr
              ? `Kuvvet serisi kısmi toplam polinomu P_${simResult.degreeN}(x) ve yakınsama yarıçapı R = ${radiusDisplay} grafiği`
              : `Power series partial sum polynomial P_${simResult.degreeN}(x) and radius of convergence R = ${radiusDisplay} plot`
          }
        >
          {/* Shaded Convergence Interval (-R, R) */}
          {visualGeom.convergenceBandRightX > visualGeom.convergenceBandLeftX && (
            <rect
              x={visualGeom.convergenceBandLeftX}
              y={visualGeom.paddingTop}
              width={
                visualGeom.convergenceBandRightX - visualGeom.convergenceBandLeftX
              }
              height={
                visualGeom.height -
                visualGeom.paddingTop -
                visualGeom.paddingBottom
              }
              fill="rgba(99, 102, 241, 0.12)"
              stroke="rgba(129, 140, 248, 0.35)"
              strokeDasharray="4 4"
            />
          )}

          {/* Horizontal y = 0 and Vertical x = a axes */}
          <line
            x1={visualGeom.paddingLeft}
            y1={visualGeom.zeroAxisY}
            x2={visualGeom.width - visualGeom.paddingRight}
            y2={visualGeom.zeroAxisY}
            stroke="#334155"
            strokeWidth={1.2}
          />
          <line
            x1={visualGeom.centerAxisX}
            y1={visualGeom.paddingTop}
            x2={visualGeom.centerAxisX}
            y2={visualGeom.height - visualGeom.paddingBottom}
            stroke="#334155"
            strokeWidth={1.2}
          />

          {/* Exact Curve f(x) inside convergence region */}
          {visualGeom.exactCurvePathD && (
            <path
              d={visualGeom.exactCurvePathD}
              fill="none"
              stroke="#34d399"
              strokeWidth={2.6}
            />
          )}

          {/* Polynomial Partial Sum Curve P_N(x) */}
          {visualGeom.polyCurvePathD && (
            <path
              d={visualGeom.polyCurvePathD}
              fill="none"
              stroke="#22d3ee"
              strokeWidth={2}
              strokeDasharray="6 3"
            />
          )}

          {/* Vertical marker at selected x */}
          <line
            x1={visualGeom.markerXSvg}
            y1={visualGeom.paddingTop}
            x2={visualGeom.markerXSvg}
            y2={visualGeom.height - visualGeom.paddingBottom}
            stroke="#f59e0b"
            strokeWidth={1.2}
            strokeDasharray="3 3"
          />

          {/* Exact marker dot if convergent */}
          {visualGeom.markerExactYSvg !== null && (
            <circle
              cx={visualGeom.markerXSvg}
              cy={visualGeom.markerExactYSvg}
              r={5}
              fill="#10b981"
              stroke="#022c22"
              strokeWidth={1.5}
            />
          )}

          {/* Polynomial marker dot */}
          <circle
            cx={visualGeom.markerXSvg}
            cy={visualGeom.markerPolyYSvg}
            r={4.5}
            fill="#22d3ee"
            stroke="#083344"
            strokeWidth={1.5}
          />

          {/* Axis Labels */}
          <text
            x={visualGeom.centerAxisX + 6}
            y={visualGeom.paddingTop + 14}
            fill="#94a3b8"
            fontSize={11}
            fontFamily="monospace"
          >
            x = a = 0
          </text>
          <text
            x={visualGeom.markerXSvg + 6}
            y={visualGeom.height - visualGeom.paddingBottom - 8}
            fill="#fcd34d"
            fontSize={11}
            fontFamily="monospace"
          >
            x = {simResult.xValue.toFixed(2)}
          </text>
        </svg>
      </div>

      {/* Step-by-Step Term Table (Accessible Scrollable Region) */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-bold text-slate-200 mb-3">
          {isTr
            ? `Terim Terim Kuvvet Serisi, Türev (Teorem 21) ve İntegral (Teorem 22) Tablosu (x = ${simResult.xValue.toFixed(2)}, n = 0..${simResult.degreeN})`
            : `Term-by-Term Power Series, Derivative (Thm 21) & Integral (Thm 22) Table (x = ${simResult.xValue.toFixed(2)}, n = 0..${simResult.degreeN})`}
        </h3>
        <div
          className="overflow-x-auto max-h-64 rounded-lg border border-slate-800"
          tabIndex={0}
          role="region"
          aria-label={
            isTr
              ? 'Kuvvet serisi terim terim kısmi toplamlar tablosu'
              : 'Power series term-by-term partial sums table'
          }
        >
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead className="bg-slate-900 text-slate-300 sticky top-0">
              <tr>
                <th className="py-2 px-3 border-b border-slate-800">n</th>
                <th className="py-2 px-3 border-b border-slate-800">c_n</th>
                <th className="py-2 px-3 border-b border-slate-800">u_n(x)</th>
                <th className="py-2 px-3 border-b border-slate-800">P_n(x)</th>
                <th className="py-2 px-3 border-b border-slate-800">
                  P&apos;_n(x) (Thm 21)
                </th>
                <th className="py-2 px-3 border-b border-slate-800">
                  I_n(x) (Thm 22)
                </th>
                <th className="py-2 px-3 border-b border-slate-800">|f(x) - P_n(x)|</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-slate-200">
              {simResult.steps.map((step) => (
                <tr key={step.n} className="hover:bg-slate-900/50">
                  <td className="py-1.5 px-3 text-emerald-300 font-bold">{step.n}</td>
                  <td className="py-1.5 px-3">{step.cn.toFixed(4)}</td>
                  <td className="py-1.5 px-3">{step.termValue.toFixed(4)}</td>
                  <td className="py-1.5 px-3 text-cyan-300 font-semibold">
                    {step.partialSumPn.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-amber-300">
                    {step.derivativePartialSum.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3 text-indigo-300">
                    {step.integralPartialSum.toFixed(4)}
                  </td>
                  <td className="py-1.5 px-3">
                    {step.truncationError !== null
                      ? step.truncationError.toFixed(4)
                      : isTr
                        ? 'Iraksak'
                        : 'Divergent'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Bridge Card consuming the exact same simulation result */}
      <PowerSeriesAiBridgeCard locale={locale} result={simResult} />
    </section>
  );
}

