'use client';

import React, { useState, useMemo, useCallback } from 'react';
import {
  calculateFTCState,
  FTC_MODELS,
  type FTCModelId,
} from '@calculus/math-core';

type StudioProps = Readonly<{
  locale: string;
}>;

type StudioMode = 'ftc-1' | 'ftc-2' | 'net-change';

export function FundamentalTheoremStudio({ locale }: StudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<FTCModelId>('ftc-parabola-accum');
  const model = FTC_MODELS[modelId];

  const [x, setX] = useState<number>(model.defaultX);
  const [mode, setMode] = useState<StudioMode>('ftc-1');

  // When model changes, update x to default
  const handleModelChange = (newModelId: FTCModelId) => {
    setModelId(newModelId);
    setX(FTC_MODELS[newModelId].defaultX);
  };

  const handleReset = () => {
    setModelId('ftc-parabola-accum');
    setX(FTC_MODELS['ftc-parabola-accum'].defaultX);
    setMode('ftc-1');
  };

  const a = model.defaultA;
  const b = model.defaultB;

  // Clamped x
  const currentX = Math.min(Math.max(x, a), b);

  // Compute FTC state
  const state = useMemo(() => {
    return calculateFTCState(modelId, currentX);
  }, [modelId, currentX]);

  // Net change analysis if available
  const netChangeData = useMemo(() => {
    if (model.netChangeAnalysis) {
      return model.netChangeAnalysis(a, b);
    }
    return null;
  }, [model, a, b]);

  // SVG dimensions
  const svgW = 600;
  const svgH = 210;
  const pad = { top: 20, right: 30, bottom: 30, left: 55 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  // Bounds for upper plot (f(t))
  const sampleSteps = 60;
  const tVals = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i <= sampleSteps; i++) {
      arr.push(a + (i / sampleSteps) * (b - a));
    }
    return arr;
  }, [a, b]);

  const fVals = useMemo(() => tVals.map((t) => model.evaluateF(t)), [tVals, model]);
  const minF = Math.min(0, ...fVals);
  const maxF = Math.max(1, ...fVals);
  const rangeF = maxF - minF || 1;

  const scaleTX = useCallback(
    (t: number) => pad.left + ((t - a) / (b - a)) * plotW,
    [a, b, plotW, pad.left]
  );

  const scaleFY = useCallback(
    (fVal: number) => pad.top + plotH - ((fVal - minF) / rangeF) * plotH,
    [minF, rangeF, plotH, pad.top]
  );

  // Bounds for lower plot (F(x))
  const accumVals = useMemo(() => tVals.map((t) => model.evaluateAccumulation(t, a)), [tVals, model, a]);
  const minAccum = Math.min(0, ...accumVals);
  const maxAccum = Math.max(1, ...accumVals);
  const rangeAccum = maxAccum - minAccum || 1;

  const scaleAccumY = useCallback(
    (accVal: number) => pad.top + plotH - ((accVal - minAccum) / rangeAccum) * plotH,
    [minAccum, rangeAccum, plotH, pad.top]
  );

  // Path for f(t) curve
  const fCurvePath = useMemo(() => {
    return tVals.reduce((acc, t, i) => {
      const px = scaleTX(t).toFixed(1);
      const py = scaleFY(fVals[i]!).toFixed(1);
      return i === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
    }, '');
  }, [tVals, fVals, scaleTX, scaleFY]);

  // Shaded area path from t=a to t=x under f(t)
  const shadedAreaPath = useMemo(() => {
    const areaSteps = 40;
    const pts: string[] = [];
    const y0 = scaleFY(0).toFixed(1);
    pts.push(`M ${scaleTX(a).toFixed(1)} ${y0}`);

    for (let i = 0; i <= areaSteps; i++) {
      const curT = a + (i / areaSteps) * (currentX - a);
      const val = model.evaluateF(curT);
      pts.push(`L ${scaleTX(curT).toFixed(1)} ${scaleFY(val).toFixed(1)}`);
    }

    pts.push(`L ${scaleTX(currentX).toFixed(1)} ${y0}`);
    pts.push('Z');
    return pts.join(' ');
  }, [a, currentX, model, scaleTX, scaleFY]);

  // Path for F(x) curve
  const accumCurvePath = useMemo(() => {
    return tVals.reduce((acc, t, i) => {
      const px = scaleTX(t).toFixed(1);
      const py = scaleAccumY(accumVals[i]!).toFixed(1);
      return i === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
    }, '');
  }, [tVals, accumVals, scaleTX, scaleAccumY]);

  // Tangent line on F(x)
  const tangentLinePath = useMemo(() => {
    const tl = state.tangentLine;
    const x1 = scaleTX(tl.xStart).toFixed(1);
    const y1 = scaleAccumY(tl.yStart).toFixed(1);
    const x2 = scaleTX(tl.xEnd).toFixed(1);
    const y2 = scaleAccumY(tl.yEnd).toFixed(1);
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }, [state.tangentLine, scaleTX, scaleAccumY]);

  // Convergence steps for central difference table
  const convergenceTable = useMemo(() => {
    const hSteps = [0.1, 0.05, 0.01, 0.001, 1e-4, 1e-5];
    return hSteps.map((hVal) => {
      const st = calculateFTCState(modelId, currentX, hVal);
      return {
        h: hVal,
        numDeriv: st.numericalDerivative,
        analytical: st.analyticalDerivative,
        error: st.derivativeError,
      };
    });
  }, [modelId, currentX]);

  return (
    <section
      className="rounded-2xl border border-slate-700/80 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-md"
      aria-labelledby="ftc-studio-title"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-0.5 text-xs font-semibold text-emerald-400">
            Thomas 13e §5.4
          </span>
          <h2 id="ftc-studio-title" className="text-xl font-bold text-slate-100 mt-1">
            {isTr
              ? '🔬 Kalkülüsün Temel Teoremi: Alan Birikimi ve Anlık Değişim Stüdyosu'
              : '🔬 The Fundamental Theorem of Calculus: Area Accumulation & Instantaneous Rate Studio'}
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
          <label htmlFor="ftc-model-select" className="block text-xs font-medium text-slate-400 mb-1">
            {isTr ? 'Kanonik Model:' : 'Canonical Model:'}
          </label>
          <select
            id="ftc-model-select"
            value={modelId}
            onChange={(e) => handleModelChange(e.target.value as FTCModelId)}
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 focus:border-emerald-500 focus:outline-none"
          >
            {(Object.keys(FTC_MODELS) as FTCModelId[]).map((id) => (
              <option key={id} value={id}>
                {isTr ? FTC_MODELS[id].nameTr : FTC_MODELS[id].nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Dynamic x Slider */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="ftc-x-slider" className="text-xs font-medium text-slate-400">
              {isTr ? `Üst Sınır / Nokta x = ${currentX.toFixed(2)}` : `Upper Limit / Point x = ${currentX.toFixed(2)}`}
            </label>
            <span className="text-xs font-mono text-emerald-400">
              [{a.toFixed(1)}, {b.toFixed(1)}]
            </span>
          </div>
          <input
            id="ftc-x-slider"
            type="range"
            min={a}
            max={b}
            step={0.01}
            value={currentX}
            onChange={(e) => setX(parseFloat(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        {/* Mode Selector */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            {isTr ? 'Görünüm Modu:' : 'View Mode:'}
          </label>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setMode('ftc-1')}
              className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors ${
                mode === 'ftc-1'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {isTr ? 'FTC 1: dF/dx = f(x)' : 'FTC 1: dF/dx = f(x)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('ftc-2')}
              className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors ${
                mode === 'ftc-2'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {isTr ? 'FTC 2: F(b) - F(a)' : 'FTC 2: F(b) - F(a)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('net-change')}
              className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors ${
                mode === 'net-change'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {isTr ? 'Net Değişim' : 'Net Change'}
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Readout */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'Biriken Alan F(x)' : 'Accumulated Area F(x)'}
          </div>
          <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">
            {state.accumulationValue.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            ∫_{a}^{currentX.toFixed(2)} f(t) dt
          </div>
        </div>

        <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? "Teğet Eğimi F'(x)" : "Tangent Slope F'(x)"}
          </div>
          <div className="text-lg font-bold font-mono text-sky-400 mt-0.5">
            {state.analyticalDerivative.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            {state.hasChainRule ? 'f(u(x)) · u\'(x)' : 'dF/dx = f(x)'}
          </div>
        </div>

        <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'İntegrand Yüksekliği f(x)' : 'Integrand Height f(x)'}
          </div>
          <div className="text-lg font-bold font-mono text-purple-400 mt-0.5">
            {state.currentIntegrandValue.toFixed(4)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            y = f({currentX.toFixed(2)})
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
          <div className="text-xs text-slate-400">
            {isTr ? 'Sayısal Fark Hatası' : 'Difference Error'}
          </div>
          <div className="text-lg font-bold font-mono text-amber-400 mt-0.5">
            {state.derivativeError.toExponential(2)}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            {"|F'_analitik - F'_sayısal|"}
          </div>
        </div>
      </div>

      {/* Dual Synchronized Visualizer */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top/Left Plot: Integrand f(t) and Area */}
        <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="text-xs font-semibold text-emerald-400">
              {isTr ? '1. İntegrand ve Biriken Alan: f(t)' : '1. Integrand & Accumulated Area: f(t)'}
            </span>
            <span className="text-xs font-mono text-slate-400">
              {model.formulaLatex}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto"
            role="img"
            aria-label={
              isTr
                ? 'İntegrand f(t) eğrisi ve biriken alan grafiği'
                : 'Integrand f(t) curve and accumulated area graph'
            }
          >
            {/* Zero axis line */}
            <line
              x1={pad.left}
              y1={scaleFY(0)}
              x2={pad.left + plotW}
              y2={scaleFY(0)}
              stroke="#334155"
              strokeWidth={1.5}
            />

            {/* Shaded Area under f(t) from a to currentX */}
            <path
              d={shadedAreaPath}
              fill="rgba(16, 185, 129, 0.25)"
              stroke="none"
            />

            {/* Curve f(t) */}
            <path
              d={fCurvePath}
              fill="none"
              stroke="#10b981"
              strokeWidth={2.5}
            />

            {/* Vertical Marker Bar at t = x with height f(x) */}
            <line
              x1={scaleTX(currentX)}
              y1={scaleFY(0)}
              x2={scaleTX(currentX)}
              y2={scaleFY(state.currentIntegrandValue)}
              stroke="#38bdf8"
              strokeWidth={3}
            />

            {/* Point at (x, f(x)) */}
            <circle
              cx={scaleTX(currentX)}
              cy={scaleFY(state.currentIntegrandValue)}
              r={5}
              fill="#38bdf8"
            />

            {/* Axis Labels */}
            <text
              x={pad.left + plotW}
              y={scaleFY(0) + 16}
              fill="#94a3b8"
              fontSize={11}
              textAnchor="end"
            >
              t
            </text>
            <text
              x={scaleTX(currentX)}
              y={pad.top + 12}
              fill="#38bdf8"
              fontSize={11}
              textAnchor="middle"
              fontWeight="bold"
            >
              x = {currentX.toFixed(2)}
            </text>
            <text
              x={pad.left - 6}
              y={pad.top + 12}
              fill="#10b981"
              fontSize={11}
              textAnchor="end"
            >
              f(t)
            </text>
          </svg>
        </div>

        {/* Bottom/Right Plot: Accumulation Function F(x) and Tangent Line */}
        <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="text-xs font-semibold text-sky-400">
              {isTr ? "2. Birikim Fonksiyonu ve Teğet: F(x)" : "2. Accumulation Function & Tangent: F(x)"}
            </span>
            <span className="text-xs font-mono text-slate-400">
              {model.accumulationLatex}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto"
            role="img"
            aria-label={
              isTr
                ? 'Birikim fonksiyonu F(x) ve teğet doğrusu grafiği'
                : 'Accumulation function F(x) and tangent line graph'
            }
          >
            {/* Zero axis line */}
            <line
              x1={pad.left}
              y1={scaleAccumY(0)}
              x2={pad.left + plotW}
              y2={scaleAccumY(0)}
              stroke="#334155"
              strokeWidth={1.5}
            />

            {/* Curve F(x) */}
            <path
              d={accumCurvePath}
              fill="none"
              stroke="#0284c7"
              strokeWidth={2.5}
            />

            {/* Tangent Line with slope F'(x) = f(x) */}
            <path
              d={tangentLinePath}
              fill="none"
              stroke="#f59e0b"
              strokeWidth={2.5}
              strokeDasharray="4 2"
            />

            {/* Point at (x, F(x)) */}
            <circle
              cx={scaleTX(currentX)}
              cy={scaleAccumY(state.accumulationValue)}
              r={5}
              fill="#f59e0b"
            />

            {/* Axis Labels */}
            <text
              x={pad.left + plotW}
              y={scaleAccumY(0) + 16}
              fill="#94a3b8"
              fontSize={11}
              textAnchor="end"
            >
              x
            </text>
            <text
              x={pad.left - 6}
              y={pad.top + 12}
              fill="#0284c7"
              fontSize={11}
              textAnchor="end"
            >
              F(x)
            </text>
            <text
              x={scaleTX(currentX)}
              y={scaleAccumY(state.accumulationValue) - 10}
              fill="#f59e0b"
              fontSize={11}
              textAnchor="middle"
              fontWeight="bold"
            >
              {isTr ? `Eğim = ${state.analyticalDerivative.toFixed(2)}` : `Slope = ${state.analyticalDerivative.toFixed(2)}`}
            </text>
          </svg>
        </div>
      </div>

      {/* Analysis Details Panel */}
      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
        {mode === 'ftc-1' && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              {isTr
                ? 'FTC 1. Kısım: Birikimin Türevi Anlık Eğri Yüksekliğidir'
                : 'FTC Part 1: The Derivative of Accumulation is the Curve Height'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  Yukarıdaki iki grafiği kıyaslayın: Sol grafikteki dikey mavi çizgi <strong>f({currentX.toFixed(2)}) = {state.currentIntegrandValue.toFixed(4)}</strong> yüksekliğindedir. Sağ grafikteki turuncu teğet doğrusunun eğimi ise tam olarak <strong>F&apos;({currentX.toFixed(2)}) = {state.analyticalDerivative.toFixed(4)}</strong> değeridir. Bu iki büyüklük Thomas 13e Bölüm 5.4 Teorem 1 uyarınca <em>özdeştir</em>.
                </>
              ) : (
                <>
                  Compare the two plots: The vertical blue line in the left plot has height <strong>f({currentX.toFixed(2)}) = {state.currentIntegrandValue.toFixed(4)}</strong>. The slope of the orange tangent line on the right is exactly <strong>F&apos;({currentX.toFixed(2)}) = {state.analyticalDerivative.toFixed(4)}</strong>. By Thomas 13e Section 5.4 Theorem 1, these two quantities are identical.
                </>
              )}
            </p>
            {state.hasChainRule && state.chainRuleComponents && (
              <div className="mt-2 p-2 rounded-lg bg-sky-950/40 border border-sky-600/30 text-xs font-mono text-sky-300">
                {isTr ? 'Zincir Kuralı Bileşenleri:' : 'Chain Rule Components:'} u(x) = {state.chainRuleComponents.uVal.toFixed(2)}, u&apos;(x) = {state.chainRuleComponents.uPrimeVal.toFixed(2)}, f(u(x)) = {state.chainRuleComponents.fAtUVal.toFixed(4)} ⟹ F&apos;(x) = f(u(x)) · u&apos;(x) = {(state.chainRuleComponents.fAtUVal * state.chainRuleComponents.uPrimeVal).toFixed(4)}
              </div>
            )}
          </div>
        )}

        {mode === 'ftc-2' && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider">
              {isTr
                ? 'FTC 2. Kısım (Değerlendirme Teoremi): Riemann Toplamı Yerine Ters Türev'
                : 'FTC Part 2 (Evaluation Theorem): Antiderivatives Replace Riemann Sums'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isTr ? (
                <>
                  f sürekli bir fonksiyon ve F onun herhangi bir ters türevi (F&apos; = f) ise, [a, b] = [{a}, {b}] üzerindeki belirli integral doğrudan uç noktaların farkıdır: <strong>∫_{a}^{b} f(x) dx = F({b}) - F({a}) = {state.ftc2Integral.toFixed(4)}</strong>.
                </>
              ) : (
                <>
                  If f is continuous and F is any antiderivative (F&apos; = f), the definite integral on [a, b] = [{a}, {b}] evaluates directly as: <strong>∫_{a}^{b} f(x) dx = F({b}) - F({a}) = {state.ftc2Integral.toFixed(4)}</strong>.
                </>
              )}
            </p>
          </div>
        )}

        {mode === 'net-change' && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              {isTr ? 'Toplam Değişim Teoremi (Net Change) & Kinematik' : 'Net Change Theorem & Kinematics'}
            </h3>
            {netChangeData ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-600/30">
                  <div className="text-slate-400 font-semibold mb-1">
                    {isTr ? 'Net Yer Değiştirme (Net Displacement):' : 'Net Displacement:'}
                  </div>
                  <div className="text-base font-bold font-mono text-amber-400">
                    Δs = ∫_{a}^{b} v(t) dt = {netChangeData.netChange.toFixed(2)} birim
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    s({b}) - s({a})
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-600/30">
                  <div className="text-slate-400 font-semibold mb-1">
                    {isTr ? 'Toplam Katedilen Yol (Total Distance):' : 'Total Distance Traveled:'}
                  </div>
                  <div className="text-base font-bold font-mono text-rose-400">
                    d_toplam = ∫_{a}^{b} |v(t)| dt = {netChangeData.totalDistance.toFixed(2)} birim
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {isTr
                      ? `Yön değişim noktası: t = ${netChangeData.turningPoints.join(', ')}`
                      : `Turning point: t = ${netChangeData.turningPoints.join(', ')}`}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                {isTr
                  ? `[${a}, ${b}] aralığında net değişim: F(${b}) - F(${a}) = ${state.ftc2Integral.toFixed(4)}`
                  : `Net change on [${a}, ${b}]: F(${b}) - F(${a}) = ${state.ftc2Integral.toFixed(4)}`}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Central Difference Convergence Table */}
      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
          {isTr
            ? '📊 Sayısal Yakınsama: Merkezi Fark Bölümü (F(x+h) - F(x-h))/(2h) ⟶ f(x)'
            : '📊 Numerical Convergence: Central Difference (F(x+h) - F(x-h))/(2h) ⟶ f(x)'}
        </h3>
        <div
          className="overflow-x-auto"
          tabIndex={0}
          role="region"
          aria-label={
            isTr
              ? 'Merkezi fark bölümü sayısal yakınsama tablosu'
              : 'Central difference quotient numerical convergence table'
          }
        >
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-1 px-2">h Adımı</th>
                <th className="py-1 px-2">Sayısal Türev</th>
                <th className="py-1 px-2">Analitik Türev F&apos;(x)</th>
                <th className="py-1 px-2">Hata |F&apos;_sayısal - F&apos;_analitik|</th>
              </tr>
            </thead>
            <tbody>
              {convergenceTable.map((row) => (
                <tr key={row.h} className="border-b border-slate-900 text-slate-300">
                  <td className="py-1 px-2 text-slate-400">{row.h}</td>
                  <td className="py-1 px-2 text-sky-400">{row.numDeriv.toFixed(6)}</td>
                  <td className="py-1 px-2 text-emerald-400">{row.analytical.toFixed(6)}</td>
                  <td className="py-1 px-2 text-amber-400">{row.error.toExponential(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
