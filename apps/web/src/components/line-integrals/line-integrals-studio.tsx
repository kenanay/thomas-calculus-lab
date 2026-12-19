'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateLineIntBasePoint,
  evaluateLineIntegral,
  evaluateReparam,
  getLineIntModel,
  getLineIntModels,
  type LineIntModelId
} from '@calculus/math-core';
import { parseLocalizedNumber } from '@calculus/localization';

function roundSvg(val: number): string {
  return val.toFixed(2);
}

function MathBlock({
  tex,
  ariaLabel
}: {
  readonly tex: string;
  readonly ariaLabel: string;
}) {
  return (
    <code
      aria-label={ariaLabel}
      className="block overflow-x-auto font-mono text-xs text-slate-900 dark:text-slate-100"
    >
      {tex}
    </code>
  );
}

export function LineIntegralsStudio() {
  const t = useTranslations('LineIntegralsLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getLineIntModels(), []);
  const [modelId, setModelId] = useState<LineIntModelId>(
    'thomas-ex1-quarter-circle-curtain'
  );
  const [segments, setSegments] = useState<number>(20);
  const [speedBiasC, setSpeedBiasC] = useState<number>(0);
  const [biasInput, setBiasInput] = useState<string>(
    locale === 'tr' ? '0,00' : '0.00'
  );
  const [probeU, setProbeU] = useState<number>(0.5);
  const [inputError, setInputError] = useState<string | null>(null);

  const spec = useMemo(() => getLineIntModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const result = useMemo(
    () =>
      evaluateLineIntegral({
        modelId,
        segments,
        speedBiasC,
        probeU
      }),
    [modelId, segments, speedBiasC, probeU]
  );

  const handleSelectModel = (nextId: LineIntModelId) => {
    setModelId(nextId);
    setSegments(20);
    setSpeedBiasC(0);
    setBiasInput(locale === 'tr' ? '0,00' : '0.00');
    setProbeU(0.5);
    setInputError(null);
  };

  const handleReset = () => {
    setSegments(20);
    setSpeedBiasC(0);
    setBiasInput(locale === 'tr' ? '0,00' : '0.00');
    setProbeU(0.5);
    setInputError(null);
  };

  const handleBiasInputChange = (raw: string) => {
    setBiasInput(raw);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok || parsed.value < -0.75 || parsed.value > 0.75) {
      setInputError(t('invalidBiasRange'));
      return;
    }
    setInputError(null);
    setSpeedBiasC(parsed.value);
  };

  const handleBiasSliderChange = (nextVal: number) => {
    setSpeedBiasC(nextVal);
    setBiasInput(formatNum(nextVal, 2));
    setInputError(null);
  };

  const pathViz = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 44;
    const padR = 22;
    const padT = 22;
    const padB = 34;

    if (spec.is3D) {
      // Isometric projection for 3D helix (cos t, sin t, t), t in [0, 2pi]
      const project3D = (x: number, y: number, z: number): [number, number] => {
        const px = 190 + (y - x) * 56;
        const py = 248 + (x + y) * 24 - z * 31;
        return [px, py];
      };

      const curvePath = result.samples
        .map((s, idx) => {
          const [px, py] = project3D(s.x, s.y, s.z);
          return `${idx === 0 ? 'M' : 'L'} ${roundSvg(px)} ${roundSvg(py)}`;
        })
        .join(' ');

      const shadowPath = result.samples
        .map((s, idx) => {
          const [px, py] = project3D(s.x, s.y, 0);
          return `${idx === 0 ? 'M' : 'L'} ${roundSvg(px)} ${roundSvg(py)}`;
        })
        .join(' ');

      const [prx, pry] = project3D(
        result.probe.x,
        result.probe.y,
        result.probe.z
      );

      const nTicks = Math.min(segments, 16);
      const tickDots: {readonly key: string; readonly cx: string; readonly cy: string}[] = [];
      for (let i = 0; i < nTicks; i += 1) {
        const u = (i + 0.5) / nTicks;
        const rep = evaluateReparam(spec.tMin, spec.tMax, u, speedBiasC);
        const pt = evaluateLineIntBasePoint(modelId, rep.tau);
        const [tx, ty] = project3D(pt.x, pt.y, pt.z);
        tickDots.push({
          key: `tick-${i}`,
          cx: roundSvg(tx),
          cy: roundSvg(ty)
        });
      }

      return {
        is3D: true,
        heatCells: [] as readonly {
          readonly key: string;
          readonly x: string;
          readonly y: string;
          readonly width: string;
          readonly height: string;
          readonly fill: string;
        }[],
        curvePath,
        shadowPath,
        tickDots,
        probeCx: roundSvg(prx),
        probeCy: roundSvg(pry),
        axisLabelX: 'x / y (r = 1)',
        axisLabelY: 'z ∈ [0, 2π]'
      };
    }

    // 2D bounding box per model
    let xLo = -0.3;
    let xHi = 2.3;
    let yLo = -0.3;
    let yHi = 2.3;
    if (modelId === 'thomas-ex2-parabolic-wire-mass') {
      xLo = -0.15;
      xHi = 1.15;
      yLo = -0.15;
      yHi = 1.15;
    } else if (modelId === 'ai-spatial-path-cost-robot') {
      xLo = -2.35;
      xHi = 2.35;
      yLo = -0.35;
      yHi = 2.35;
    }

    const mapX = (x: number) =>
      padL + ((x - xLo) / (xHi - xLo)) * (w - padL - padR);
    const mapY = (y: number) =>
      padT + ((yHi - y) / (yHi - yLo)) * (h - padT - padB);

    const evalScalar2D = (x: number, y: number): number => {
      if (modelId === 'thomas-ex1-quarter-circle-curtain') {
        return 2 + x * x * y;
      }
      if (modelId === 'thomas-ex2-parabolic-wire-mass') {
        return Math.max(0, x);
      }
      return 1 + 0.5 * y + 0.25 * x * x;
    };

    const gridCells = 10;
    const rawVals: number[] = [];
    for (let i = 0; i < gridCells; i += 1) {
      const xc = xLo + ((i + 0.5) / gridCells) * (xHi - xLo);
      for (let j = 0; j < gridCells; j += 1) {
        const yc = yLo + ((j + 0.5) / gridCells) * (yHi - yLo);
        rawVals.push(evalScalar2D(xc, yc));
      }
    }
    const minF = Math.min(...rawVals);
    const maxF = Math.max(...rawVals, minF + 0.1);

    const heatCells: {
      readonly key: string;
      readonly x: string;
      readonly y: string;
      readonly width: string;
      readonly height: string;
      readonly fill: string;
    }[] = [];

    const dxCell = (xHi - xLo) / gridCells;
    const dyCell = (yHi - yLo) / gridCells;
    for (let i = 0; i < gridCells; i += 1) {
      const x0 = xLo + i * dxCell;
      const xc = x0 + 0.5 * dxCell;
      for (let j = 0; j < gridCells; j += 1) {
        const y0 = yLo + j * dyCell;
        const yc = y0 + 0.5 * dyCell;
        const v = evalScalar2D(xc, yc);
        const ratio = Math.min(1, Math.max(0, (v - minF) / (maxF - minF)));
        const r = Math.round(20 + ratio * 218);
        const g = Math.round(184 - ratio * 70);
        const b = Math.round(166 - ratio * 145);
        const px0 = mapX(x0);
        const px1 = mapX(x0 + dxCell);
        const py0 = mapY(y0 + dyCell);
        const py1 = mapY(y0);
        heatCells.push({
          key: `hc-${i}-${j}`,
          x: roundSvg(px0),
          y: roundSvg(py0),
          width: roundSvg(Math.max(1, px1 - px0 + 0.4)),
          height: roundSvg(Math.max(1, py1 - py0 + 0.4)),
          fill: `rgba(${r}, ${g}, ${b}, 0.28)`
        });
      }
    }

    const curvePath = result.samples
      .map(
        (s, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapX(s.x))} ${roundSvg(mapY(s.y))}`
      )
      .join(' ');

    const nTicks = Math.min(segments, 16);
    const tickDots: {readonly key: string; readonly cx: string; readonly cy: string}[] = [];
    for (let i = 0; i < nTicks; i += 1) {
      const u = (i + 0.5) / nTicks;
      const rep = evaluateReparam(spec.tMin, spec.tMax, u, speedBiasC);
      const pt = evaluateLineIntBasePoint(modelId, rep.tau);
      tickDots.push({
        key: `tick-${i}`,
        cx: roundSvg(mapX(pt.x)),
        cy: roundSvg(mapY(pt.y))
      });
    }

    return {
      is3D: false,
      heatCells,
      curvePath,
      shadowPath: '',
      tickDots,
      probeCx: roundSvg(mapX(result.probe.x)),
      probeCy: roundSvg(mapY(result.probe.y)),
      axisLabelX: `x ∈ [${xLo.toFixed(1)}, ${xHi.toFixed(1)}]`,
      axisLabelY: `y ∈ [${yLo.toFixed(1)}, ${yHi.toFixed(1)}]`
    };
  }, [modelId, spec, segments, speedBiasC, result]);

  const curtainViz = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 48;
    const padR = 20;
    const padT = 24;
    const padB = 36;

    const maxS = Math.max(0.5, result.exactArcLength);
    const maxF = Math.max(
      1.2,
      ...result.samples.map((s) => s.fieldValue)
    ) * 1.12;

    const mapS = (sVal: number) =>
      padL + (sVal / maxS) * (w - padL - padR);
    const mapF = (fVal: number) =>
      padT + ((maxF - fVal) / maxF) * (h - padT - padB);

    const baseY = mapF(0);
    const curvePath = result.samples
      .map(
        (s, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapS(s.cumulativeS))} ${roundSvg(mapF(s.fieldValue))}`
      )
      .join(' ');

    const lastS =
      result.samples[result.samples.length - 1]?.cumulativeS ?? maxS;
    const areaPath = `${curvePath} L ${roundSvg(mapS(lastS))} ${roundSvg(baseY)} L ${roundSvg(mapS(0))} ${roundSvg(baseY)} Z`;

    // Riemann curtain bars (capped to 24 visually)
    const visBars = Math.min(segments, 24);
    const bars: {
      readonly key: string;
      readonly x: string;
      readonly y: string;
      readonly width: string;
      readonly height: string;
    }[] = [];

    let accS = 0;
    for (let i = 0; i < visBars; i += 1) {
      const uMid = (i + 0.5) / visBars;
      const rep = evaluateReparam(spec.tMin, spec.tMax, uMid, speedBiasC);
      const pt = evaluateLineIntBasePoint(modelId, rep.tau);
      const dsBar = (pt.baseSpeed * rep.dTauDu) / visBars;
      const s0 = accS;
      const s1 = accS + dsBar;
      accS = s1;
      const px0 = mapS(s0);
      const px1 = mapS(Math.min(maxS, s1));
      const pyTop = mapF(pt.fieldValue);
      bars.push({
        key: `bar-${i}`,
        x: roundSvg(px0),
        y: roundSvg(pyTop),
        width: roundSvg(Math.max(1, px1 - px0 - 0.8)),
        height: roundSvg(Math.max(1, baseY - pyTop))
      });
    }

    const probeX = mapS(Math.min(maxS, result.probe.cumulativeS));
    const probeY = mapF(result.probe.fieldValue);

    return {
      curvePath,
      areaPath,
      bars,
      leftX: roundSvg(padL),
      rightX: roundSvg(w - padR),
      topY: roundSvg(padT),
      baseY: roundSvg(baseY),
      probeX: roundSvg(probeX),
      probeY: roundSvg(probeY),
      maxFLabel: maxF.toFixed(1),
      maxSLabel: maxS.toFixed(2)
    };
  }, [modelId, spec, segments, speedBiasC, result]);

  return (
    <section
      aria-labelledby="line-int-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="line-int-studio-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>
        <button
          type="button"
          data-testid="lineint-reset"
          onClick={handleReset}
          className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {t('resetButton')}
        </button>
      </div>

      {/* Model selector */}
      <div className="mt-5">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {t('modelSelectorLabel')}
        </span>
        <div
          className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
          role="group"
          aria-label={t('modelSelectorLabel')}
        >
          {models.map((m) => {
            const active = m.id === modelId;
            return (
              <button
                key={m.id}
                type="button"
                data-testid={`lineint-model-${m.id}`}
                aria-pressed={active}
                onClick={() => handleSelectModel(m.id)}
                className={`rounded-2xl border px-3 py-2.5 text-left transition ${
                  active
                    ? 'border-teal-800 bg-teal-800 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200'
                }`}
              >
                <div className="text-xs font-bold">
                  {t(`models.${m.id}.name`)}
                </div>
                <div
                  className={`mt-0.5 text-[11px] ${
                    active
                      ? 'text-teal-100'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {t(`models.${m.id}.subtitle`)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Formulas bar */}
      <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
            {t('curveFormulaLabel')}
          </div>
          <MathBlock tex={spec.curveTex} ariaLabel="Parametric curve formula" />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
            {t('fieldFormulaLabel')}
          </div>
          <MathBlock tex={spec.fieldTex} ariaLabel="Scalar field formula" />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            {t('dsFormulaLabel')}
          </div>
          <MathBlock tex={spec.dsTex} ariaLabel="Arc length differential ds" />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="lineint-seg-slider">{t('segSliderLabel')}</label>
            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
              n = {segments}
            </span>
          </div>
          <input
            id="lineint-seg-slider"
            type="range"
            min={4}
            max={80}
            step={4}
            value={segments}
            onChange={(e) => setSegments(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-700"
          />
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
            L = {formatNum(result.exactArcLength, 4)} | f̄ ={' '}
            {formatNum(result.averageField, 4)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="lineint-bias-slider">{t('biasSliderLabel')}</label>
            <span className="font-mono font-bold text-teal-800 dark:text-teal-300">
              c = {formatNum(speedBiasC, 2)}
            </span>
          </div>
          <input
            id="lineint-bias-slider"
            type="range"
            min={-0.75}
            max={0.75}
            step={0.05}
            value={speedBiasC}
            onChange={(e) => handleBiasSliderChange(Number(e.target.value))}
            className="mt-2 w-full accent-teal-800"
          />
          <div className="mt-2 flex items-center gap-2">
            <label
              htmlFor="lineint-bias-input"
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {t('biasInputLabel')}
            </label>
            <input
              id="lineint-bias-input"
              type="text"
              inputMode="decimal"
              value={biasInput}
              onChange={(e) => handleBiasInputChange(e.target.value)}
              className="w-24 rounded-lg border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          {inputError && (
            <p
              role="alert"
              className="mt-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300"
            >
              {inputError}
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="lineint-probe-slider">{t('probeSliderLabel')}</label>
            <span className="font-mono font-bold text-amber-800 dark:text-amber-300">
              u = {formatNum(probeU, 2)}
            </span>
          </div>
          <input
            id="lineint-probe-slider"
            type="range"
            min={0.05}
            max={0.95}
            step={0.05}
            value={probeU}
            onChange={(e) => setProbeU(Number(e.target.value))}
            className="mt-2 w-full accent-amber-700"
          />
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
            s = {formatNum(result.probe.cumulativeS, 3)} | ‖r&apos;(t)‖ ={' '}
            {formatNum(result.probe.baseSpeed, 3)}
          </p>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t('metricExactLabel')}
          </div>
          <div
            data-testid="lineint-exact-value"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100"
          >
            {formatNum(result.exactIntegral, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            L = {formatNum(result.exactArcLength, 4)}
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            {t('metricWithDsLabel')}
          </div>
          <div
            data-testid="lineint-withds-value"
            className="mt-1 font-mono text-2xl font-extrabold text-indigo-950 dark:text-indigo-100"
          >
            {formatNum(result.withDsSum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-indigo-800 dark:text-indigo-300">
            |Δ| = {formatNum(result.withDsAbsError, 6)} (
            {formatNum(result.withDsRelErrorPct, 2)}%)
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-900/50 dark:bg-rose-950/30">
          <div className="text-xs font-semibold text-rose-800 dark:text-rose-300">
            {t('metricOmitDsLabel')}
          </div>
          <div
            data-testid="lineint-omitds-value"
            className="mt-1 font-mono text-2xl font-extrabold text-rose-950 dark:text-rose-100"
          >
            {formatNum(result.omitDsSum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-rose-800 dark:text-rose-300">
            {t('metricOmitDsHint', {
              err: formatNum(result.omitDsAbsError, 4)
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="text-xs font-semibold text-amber-900 dark:text-amber-200">
            {t('metricProbeLabel')}
          </div>
          <div
            data-testid="lineint-probe-value"
            className="mt-1 font-mono text-2xl font-extrabold text-amber-950 dark:text-amber-100"
          >
            {formatNum(result.probe.fieldValue, 4)}
          </div>
          <div className="mt-1 font-mono text-[11px] text-amber-900 dark:text-amber-200">
            ({formatNum(result.probe.x, 2)}, {formatNum(result.probe.y, 2)}
            {spec.is3D ? `, ${formatNum(result.probe.z, 2)}` : ''})
          </div>
        </div>
      </div>

      {/* Dual Synchronized SVG: Path in Scalar Field + Unrolled Curtain Area */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('leftVizTitle')}
            </h3>
            <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-900 dark:bg-teal-950 dark:text-teal-200">
              {spec.is3D ? '3B Helix C' : 'f(x, y) & C'}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {t('leftVizSubtitle')}
          </p>
          <svg
            viewBox="0 0 380 300"
            role="img"
            aria-label={t('leftVizAria')}
            className="mt-3 h-auto w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* 2D Scalar heatmap cells */}
            {pathViz.heatCells.map((hc) => (
              <rect
                key={hc.key}
                x={hc.x}
                y={hc.y}
                width={hc.width}
                height={hc.height}
                fill={hc.fill}
              />
            ))}

            {/* 3D shadow circle */}
            {pathViz.is3D && pathViz.shadowPath && (
              <path
                d={pathViz.shadowPath}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
            )}

            {/* Parametric path C */}
            <path
              d={pathViz.curvePath}
              fill="none"
              stroke="#0f766e"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Midpoint sample markers showing reparametrization spacing */}
            {pathViz.tickDots.map((td) => (
              <circle
                key={td.key}
                cx={td.cx}
                cy={td.cy}
                r="2.8"
                fill="#4338ca"
                stroke="#ffffff"
                strokeWidth="0.9"
              />
            ))}

            {/* Active probe cursor */}
            <circle
              cx={pathViz.probeCx}
              cy={pathViz.probeCy}
              r="5.5"
              fill="#d97706"
              stroke="#ffffff"
              strokeWidth="1.8"
            />

            <text
              x="44"
              y="286"
              fontSize="10"
              fontWeight="700"
              fill="#475569"
            >
              {pathViz.axisLabelX}
            </text>
            <text
              x="358"
              y="286"
              textAnchor="end"
              fontSize="10"
              fontWeight="700"
              fill="#475569"
            >
              {pathViz.axisLabelY}
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('rightVizTitle')}
            </h3>
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
              ∫ f ds ≈ {formatNum(result.withDsSum, 3)}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {t('rightVizSubtitle')}
          </p>
          <svg
            viewBox="0 0 380 300"
            role="img"
            aria-label={t('rightVizAria')}
            className="mt-3 h-auto w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Axes */}
            <line
              x1={curtainViz.leftX}
              y1={curtainViz.baseY}
              x2={curtainViz.rightX}
              y2={curtainViz.baseY}
              stroke="#64748b"
              strokeWidth="1.2"
            />
            <line
              x1={curtainViz.leftX}
              y1={curtainViz.topY}
              x2={curtainViz.leftX}
              y2={curtainViz.baseY}
              stroke="#64748b"
              strokeWidth="1.2"
            />

            {/* Soft area under f(r(s)) */}
            <path
              d={curtainViz.areaPath}
              fill="rgba(79, 70, 229, 0.14)"
            />

            {/* Riemann curtain strips */}
            {curtainViz.bars.map((bar) => (
              <rect
                key={bar.key}
                x={bar.x}
                y={bar.y}
                width={bar.width}
                height={bar.height}
                fill="rgba(15, 118, 110, 0.24)"
                stroke="#0f766e"
                strokeWidth="0.9"
              />
            ))}

            {/* Exact curtain top profile */}
            <path
              d={curtainViz.curvePath}
              fill="none"
              stroke="#4338ca"
              strokeWidth="2.4"
            />

            {/* Probe vertical marker */}
            <line
              x1={curtainViz.probeX}
              y1={curtainViz.topY}
              x2={curtainViz.probeX}
              y2={curtainViz.baseY}
              stroke="#d97706"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle
              cx={curtainViz.probeX}
              cy={curtainViz.probeY}
              r="5"
              fill="#d97706"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            <text
              x="44"
              y={curtainViz.topY}
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              {curtainViz.maxFLabel}
            </text>
            <text
              x="44"
              y={curtainViz.baseY}
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              0
            </text>
            <text
              x={curtainViz.leftX}
              y="282"
              fontSize="10"
              fill="#475569"
            >
              s = 0
            </text>
            <text
              x={curtainViz.rightX}
              y="282"
              textAnchor="end"
              fontSize="10"
              fontWeight="700"
              fill="#4338ca"
            >
              s = L = {curtainViz.maxSLabel}
            </text>
          </svg>
        </div>
      </div>

      {/* 4-row Convergence Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <tr>
              <th className="px-3 py-2.5 font-bold">{t('tableColSeg')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColWithDs')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColOmitDs')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {result.convergenceRows.map((row) => (
              <tr
                key={row.segments}
                className={
                  row.segments === segments
                    ? 'bg-indigo-50/70 font-semibold dark:bg-indigo-950/30'
                    : ''
                }
              >
                <td className="px-3 py-2 font-mono">n = {row.segments}</td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.withDsSum, 6)}{' '}
                  <span className="text-indigo-800 dark:text-indigo-300">
                    (|Δ|={formatNum(row.withDsErr, 6)})
                  </span>
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.omitDsSum, 6)}{' '}
                  <span className="text-rose-700 dark:text-rose-300">
                    (|Δ|={formatNum(row.omitDsErr, 6)})
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
