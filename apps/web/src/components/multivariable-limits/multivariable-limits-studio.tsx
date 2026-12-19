'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateLimitFunctionXY,
  evaluateMultivariableLimit,
  getMultivariableLimitModel,
  listMultivariableLimitModels,
  pathPointAtStep,
  type ApproachPathId,
  type MultivariableLimitModelId
} from '@calculus/math-core';
import { parseLocalizedNumber } from '@calculus/localization';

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

function roundSvg(val: number): string {
  return val.toFixed(2);
}

const PATH_IDS: readonly ApproachPathId[] = [
  'x-axis',
  'y-axis',
  'line-y-eq-mx',
  'parabola-y-eq-x2'
];

const PATH_COLORS: Record<ApproachPathId, string> = {
  'x-axis': '#34d399',
  'y-axis': '#a78bfa',
  'line-y-eq-mx': '#38bdf8',
  'parabola-y-eq-x2': '#f59e0b'
};

export function MultivariableLimitsStudio() {
  const t = useTranslations('MultivariableLimitsLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listMultivariableLimitModels(), []);
  const [modelId, setModelId] = useState<MultivariableLimitModelId>(
    'two-path-rational-saddle'
  );
  const spec = useMemo(() => getMultivariableLimitModel(modelId), [modelId]);

  const [activePath, setActivePath] = useState<ApproachPathId>('line-y-eq-mx');
  const [stepT, setStepT] = useState<number>(spec.defaultStepT);
  const [slopeM, setSlopeM] = useState<number>(spec.defaultSlopeM);
  const [tInput, setTInput] = useState<string>(
    locale === 'tr' ? '0,50' : '0.50'
  );
  const [mInput, setMInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateMultivariableLimit({
        modelId,
        stepT,
        slopeM,
        activePath
      }),
    [modelId, stepT, slopeM, activePath]
  );

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const applyParams = (nextT: number, nextM: number) => {
    const ct = Math.min(spec.maxStepT, Math.max(spec.minStepT, nextT));
    const cm = Math.min(spec.maxSlopeM, Math.max(spec.minSlopeM, nextM));
    setStepT(ct);
    setSlopeM(cm);
    setTInput(formatNum(ct, 2));
    setMInput(formatNum(cm, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: MultivariableLimitModelId) => {
    const nextSpec = getMultivariableLimitModel(nextId);
    setModelId(nextId);
    setStepT(nextSpec.defaultStepT);
    setSlopeM(nextSpec.defaultSlopeM);
    setTInput(
      locale === 'tr'
        ? nextSpec.defaultStepT.toFixed(2).replace('.', ',')
        : nextSpec.defaultStepT.toFixed(2)
    );
    setMInput(
      locale === 'tr'
        ? nextSpec.defaultSlopeM.toFixed(2).replace('.', ',')
        : nextSpec.defaultSlopeM.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    setActivePath('line-y-eq-mx');
    setStepT(spec.defaultStepT);
    setSlopeM(spec.defaultSlopeM);
    setTInput(
      locale === 'tr'
        ? spec.defaultStepT.toFixed(2).replace('.', ',')
        : spec.defaultStepT.toFixed(2)
    );
    setMInput(
      locale === 'tr'
        ? spec.defaultSlopeM.toFixed(2).replace('.', ',')
        : spec.defaultSlopeM.toFixed(2)
    );
    setInputError(null);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pt = parseLocalizedNumber(tInput, locale);
    const pm = parseLocalizedNumber(mInput, locale);
    if (!pt.ok || !pm.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyParams(pt.value, pm.value);
  };

  const domainSvg = useMemo(() => {
    const cx = 160;
    const cy = 150;
    const maxRange = 1.65;
    const scale = 110 / maxRange;

    const toSvg = (x: number, y: number) => ({
      x: cx + Math.max(-maxRange, Math.min(maxRange, x)) * scale,
      y: cy - Math.max(-maxRange, Math.min(maxRange, y)) * scale
    });

    const pathCurves = PATH_IDS.map((pid) => {
      const segs: string[] = [];
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const tau = (1.5 * i) / steps;
        const p = pathPointAtStep(pid, tau, result.slopeM);
        if (Math.abs(p.x) <= maxRange && Math.abs(p.y) <= maxRange) {
          const s = toSvg(p.x, p.y);
          segs.push(
            `${segs.length === 0 ? 'M' : 'L'} ${roundSvg(s.x)} ${roundSvg(s.y)}`
          );
        }
      }
      return {
        pathId: pid,
        d: segs.join(' '),
        color: PATH_COLORS[pid]
      };
    });

    const activePt = toSvg(result.activePoint.x, result.activePoint.y);
    const deltaRadiusPx = Math.min(115, result.activePoint.radius * scale);

    return {
      cx,
      cy,
      pathCurves,
      activePt,
      deltaRadiusPx
    };
  }, [result]);

  const profileSvg = useMemo(() => {
    const left = 42;
    const right = 298;
    const top = 28;
    const bottom = 264;
    const yMin = -1.3;
    const yMax = 1.6;

    const toPlot = (tVal: number, fVal: number) => {
      const clampedF = Math.max(yMin, Math.min(yMax, fVal));
      return {
        x: left + (tVal / 1.5) * (right - left),
        y: bottom - ((clampedF - yMin) / (yMax - yMin)) * (bottom - top)
      };
    };

    const curves = PATH_IDS.map((pid) => {
      const segs: string[] = [];
      const n = 56;
      for (let i = 0; i <= n; i++) {
        const tau = 0.015 + ((1.5 - 0.015) * i) / n;
        const pt = pathPointAtStep(pid, tau, result.slopeM);
        const fVal = evaluateLimitFunctionXY(modelId, pt.x, pt.y);
        const p = toPlot(tau, fVal);
        segs.push(`${i === 0 ? 'M' : 'L'} ${roundSvg(p.x)} ${roundSvg(p.y)}`);
      }
      return {
        pathId: pid,
        d: segs.join(' '),
        color: PATH_COLORS[pid]
      };
    });

    const zeroLineY = toPlot(0, 0).y;
    const oneLineY = toPlot(0, 1).y;
    const cursorX = toPlot(result.stepT, 0).x;
    const activeDot = toPlot(result.stepT, result.activeValue);

    return {
      left,
      right,
      top,
      bottom,
      curves,
      zeroLineY,
      oneLineY,
      cursorX,
      activeDot
    };
  }, [modelId, result]);

  return (
    <section
      aria-labelledby="multivariable-limits-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="multivariable-limits-studio-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {t('resetButton')}
        </button>
      </div>

      {/* Model Selector */}
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t('modelSelectorLabel')}
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => {
            const active = m.id === modelId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModelChange(m.id)}
                aria-pressed={active}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-sky-600 bg-sky-50/80 text-slate-900 shadow-xs dark:border-sky-400 dark:bg-sky-950/50 dark:text-white'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200'
                }`}
              >
                <div className="text-xs font-bold">
                  {t(`models.${m.id}.title`)}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  {t(`models.${m.id}.desc`)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Formula & Diagnostic Bar */}
      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.formulaLatex}
            ariaLabel="Multivariable function approaching the origin"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.diagnosticLatex}
            ariaLabel="Two-path test or polar squeeze limit diagnostic"
          />
        </div>
      </div>

      {/* Controls + Dual Visualization */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          {/* Approach Path Selector */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t('pathSelectorLabel')}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {PATH_IDS.map((pid) => {
                const selected = pid === activePath;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => setActivePath(pid)}
                    aria-pressed={selected}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                      selected
                        ? 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    {t(`paths.${pid}`)}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="mlim-t-slider"
                    className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    {t('stepSliderLabel')}
                  </label>
                  <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                    t = {formatNum(result.stepT, 2)}
                  </span>
                </div>
                <input
                  id="mlim-t-slider"
                  type="range"
                  min={spec.minStepT}
                  max={spec.maxStepT}
                  step={0.05}
                  value={result.stepT}
                  onChange={(e) =>
                    applyParams(Number(e.target.value), result.slopeM)
                  }
                  className="mt-2 w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="mlim-m-slider"
                    className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    {t('slopeSliderLabel')}
                  </label>
                  <span className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
                    m = {formatNum(result.slopeM, 2)}
                  </span>
                </div>
                <input
                  id="mlim-m-slider"
                  type="range"
                  min={spec.minSlopeM}
                  max={spec.maxSlopeM}
                  step={0.25}
                  value={result.slopeM}
                  onChange={(e) =>
                    applyParams(result.stepT, Number(e.target.value))
                  }
                  className="mt-2 w-full accent-indigo-600"
                />
              </div>
            </div>

            <form
              onSubmit={handleTextSubmit}
              className="mt-4 grid grid-cols-3 gap-2"
            >
              <div>
                <label
                  htmlFor="mlim-t-input"
                  className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t('tInputLabel')}
                </label>
                <input
                  id="mlim-t-input"
                  type="text"
                  value={tInput}
                  onChange={(e) => setTInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label
                  htmlFor="mlim-m-input"
                  className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t('mInputLabel')}
                </label>
                <input
                  id="mlim-m-input"
                  type="text"
                  value={mInput}
                  onChange={(e) => setMInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-sky-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-800"
                >
                  {t('applyButton')}
                </button>
              </div>
            </form>
            {inputError ? (
              <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
                {inputError}
              </p>
            ) : null}
          </div>

          {/* 4 Diagnostic Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div
              data-testid="metric-mlim-verdict"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.verdict')}
              </div>
              <div
                className={`mt-1 font-mono text-sm font-bold ${
                  result.limitExists
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                {result.limitExists && result.limitValue !== null
                  ? `L = ${formatNum(result.limitValue, 6)}`
                  : t('metrics.dneLabel')}
              </div>
              <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                {t(`status.${result.existenceStatus}`)}
              </div>
            </div>

            <div
              data-testid="metric-mlim-active"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.activePathVal')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                f = {formatNum(result.activeValue, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                lim(γ) = {formatNum(result.activePathLimit, 6)}
              </div>
            </div>

            <div
              data-testid="metric-mlim-spread"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.pathSpread')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                ΔL = {formatNum(result.maxPathLimitSpread, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                ({formatNum(result.activePoint.x, 2)};{' '}
                {formatNum(result.activePoint.y, 2)})
              </div>
            </div>

            <div
              data-testid="metric-mlim-squeeze"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.polarDiskBound')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-purple-700 dark:text-purple-300">
                r = {formatNum(result.activePoint.radius, 4)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                {result.polarSqueezeBoundAtActive !== null
                  ? `|f - L| ≤ ${formatNum(result.polarSqueezeBoundAtActive, 4)}`
                  : t('metrics.noUniformBound')}
              </div>
            </div>
          </div>
        </div>

        {/* Dual Coupled SVG: 2D Approach Paths + Simultaneous Convergence Curves */}
        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Left SVG: 2D (x, y) Approach Paths & Delta Disk */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-3">
              <div className="mb-2 text-xs font-bold text-sky-300">
                {t('domainPlotTitle')}
              </div>
              <svg
                viewBox="0 0 320 300"
                role="img"
                aria-label={t('domainPlotAria')}
                className="h-auto w-full"
              >
                <rect
                  x="44"
                  y="34"
                  width="232"
                  height="232"
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1"
                />
                <line
                  x1="44"
                  y1="150"
                  x2="276"
                  y2="150"
                  stroke="#475569"
                  strokeWidth="1"
                />
                <line
                  x1="160"
                  y1="34"
                  x2="160"
                  y2="266"
                  stroke="#475569"
                  strokeWidth="1"
                />

                {/* Delta disk of radius r around origin */}
                <circle
                  cx={roundSvg(domainSvg.cx)}
                  cy={roundSvg(domainSvg.cy)}
                  r={roundSvg(domainSvg.deltaRadiusPx)}
                  fill="#0ea5e9"
                  fillOpacity="0.1"
                  stroke="#38bdf8"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                />

                {/* All 4 Approach Paths */}
                {domainSvg.pathCurves.map((pc) => (
                  <path
                    key={pc.pathId}
                    d={pc.d}
                    fill="none"
                    stroke={pc.color}
                    strokeWidth={pc.pathId === activePath ? '3' : '1.6'}
                    strokeOpacity={pc.pathId === activePath ? '1' : '0.65'}
                  />
                ))}

                {/* Origin open puncture hole */}
                <circle
                  cx={roundSvg(domainSvg.cx)}
                  cy={roundSvg(domainSvg.cy)}
                  r="4.5"
                  fill="#0f172a"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                />

                {/* Live Probe Point (x, y) */}
                <circle
                  cx={roundSvg(domainSvg.activePt.x)}
                  cy={roundSvg(domainSvg.activePt.y)}
                  r="6"
                  fill={PATH_COLORS[activePath]}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Right SVG: Simultaneous Convergence Profiles t -> 0 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-3">
              <div className="mb-2 text-xs font-bold text-amber-300">
                {t('profilePlotTitle')}
              </div>
              <svg
                viewBox="0 0 320 300"
                role="img"
                aria-label={t('profilePlotAria')}
                className="h-auto w-full"
              >
                <rect
                  x={roundSvg(profileSvg.left)}
                  y={roundSvg(profileSvg.top)}
                  width={roundSvg(profileSvg.right - profileSvg.left)}
                  height={roundSvg(profileSvg.bottom - profileSvg.top)}
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1"
                />
                {/* Reference horizontal lines f = 0 and f = 1 */}
                <line
                  x1={roundSvg(profileSvg.left)}
                  y1={roundSvg(profileSvg.zeroLineY)}
                  x2={roundSvg(profileSvg.right)}
                  y2={roundSvg(profileSvg.zeroLineY)}
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <line
                  x1={roundSvg(profileSvg.left)}
                  y1={roundSvg(profileSvg.oneLineY)}
                  x2={roundSvg(profileSvg.right)}
                  y2={roundSvg(profileSvg.oneLineY)}
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x="16"
                  y={roundSvg(profileSvg.zeroLineY + 4)}
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  0
                </text>
                <text
                  x="16"
                  y={roundSvg(profileSvg.oneLineY + 4)}
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  1
                </text>

                {/* Active step t vertical cursor */}
                <line
                  x1={roundSvg(profileSvg.cursorX)}
                  y1={roundSvg(profileSvg.top)}
                  x2={roundSvg(profileSvg.cursorX)}
                  y2={roundSvg(profileSvg.bottom)}
                  stroke="#94a3b8"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                />

                {/* 4 Convergence Profiles */}
                {profileSvg.curves.map((cv) => (
                  <path
                    key={cv.pathId}
                    d={cv.d}
                    fill="none"
                    stroke={cv.color}
                    strokeWidth={cv.pathId === activePath ? '3' : '1.6'}
                    strokeOpacity={cv.pathId === activePath ? '1' : '0.7'}
                  />
                ))}

                {/* Active Point on Profile */}
                <circle
                  cx={roundSvg(profileSvg.activeDot.x)}
                  cy={roundSvg(profileSvg.activeDot.y)}
                  r="6"
                  fill={PATH_COLORS[activePath]}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-950 px-4 py-2.5 text-xs text-slate-300">
            <span>{t('legend.axes')}</span>
            <span>{t('legend.line')}</span>
            <span>{t('legend.parabola')}</span>
          </div>
        </div>
      </div>

      {/* Accessible 5-Row Approach Comparison Table */}
      <div className="mt-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('table.title')}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colT')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colXAxis')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colYAxis')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colLine')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colParabola')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colSpread')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {result.samples.map((row) => {
                const isActive = Math.abs(row.stepT - result.stepT) < 1e-6;
                return (
                  <tr
                    key={row.stepT}
                    className={
                      isActive
                        ? 'bg-sky-50/80 font-bold text-sky-900 dark:bg-sky-950/40 dark:text-sky-200'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2">{formatNum(row.stepT, 2)}</td>
                    <td className="px-3 py-2">{formatNum(row.xAxisVal, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.yAxisVal, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.lineVal, 4)}</td>
                    <td className="px-3 py-2">
                      {formatNum(row.parabolaVal, 4)}
                    </td>
                    <td className="px-3 py-2">{formatNum(row.spread, 4)}</td>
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
