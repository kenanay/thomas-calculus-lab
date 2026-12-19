'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateVectorField2D,
  evaluateVectorFieldWorkFlux,
  getVecFieldModel,
  getVecFieldModels,
  type VecFieldModelId,
  type VecFieldOrientation
} from '@calculus/math-core';
import { parseLocalizedNumber } from '@calculus/localization';

function roundSvg(val: number): string {
  return val.toFixed(2);
}

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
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

export function VectorFieldsWorkFluxStudio() {
  const t = useTranslations('VectorFieldsWorkFluxLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getVecFieldModels(), []);
  const [modelId, setModelId] = useState<VecFieldModelId>(
    'thomas-ex1-vortex-circulation'
  );
  const [scaleR, setScaleR] = useState<number>(1.0);
  const [radiusInput, setRadiusInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [orientation, setOrientation] =
    useState<VecFieldOrientation>('forward');
  const [segments, setSegments] = useState<number>(20);
  const [probeU, setProbeU] = useState<number>(0.25);
  const [inputError, setInputError] = useState<string | null>(null);

  const spec = useMemo(() => getVecFieldModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) => {
    const cleaned = cleanZero(val);
    return locale === 'tr'
      ? cleaned.toFixed(digits).replace('.', ',')
      : cleaned.toFixed(digits);
  };

  const result = useMemo(
    () =>
      evaluateVectorFieldWorkFlux({
        modelId,
        scaleR,
        orientation,
        segments,
        probeU
      }),
    [modelId, scaleR, orientation, segments, probeU]
  );

  const handleSelectModel = (nextId: VecFieldModelId) => {
    setModelId(nextId);
    setScaleR(1.0);
    setRadiusInput(locale === 'tr' ? '1,00' : '1.00');
    setOrientation('forward');
    setSegments(20);
    setProbeU(nextId === 'ai-vector-field-open-work' ? 0.5 : 0.25);
    setInputError(null);
  };

  const handleReset = () => {
    setScaleR(1.0);
    setRadiusInput(locale === 'tr' ? '1,00' : '1.00');
    setOrientation('forward');
    setSegments(20);
    setProbeU(modelId === 'ai-vector-field-open-work' ? 0.5 : 0.25);
    setInputError(null);
  };

  const handleRadiusInputChange = (raw: string) => {
    setRadiusInput(raw);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok || parsed.value < 0.5 || parsed.value > 2.5) {
      setInputError(t('invalidRadiusRange'));
      return;
    }
    setInputError(null);
    setScaleR(parsed.value);
  };

  const handleRadiusSliderChange = (nextVal: number) => {
    setScaleR(nextVal);
    setRadiusInput(formatNum(nextVal, 2));
    setInputError(null);
  };

  const fieldViz = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 42;
    const padR = 22;
    const padT = 22;
    const padB = 34;

    const bound = Math.max(1.4, scaleR * 1.28);
    const xLo = spec.isClosed ? -bound : -0.25 * bound;
    const xHi = bound;
    const yLo = spec.isClosed ? -bound : -0.25 * bound;
    const yHi = bound;

    const mapX = (x: number) =>
      padL + ((x - xLo) / (xHi - xLo)) * (w - padL - padR);
    const mapY = (y: number) =>
      padT + ((yHi - y) / (yHi - yLo)) * (h - padT - padB);

    // Sample 8x8 vector field arrows
    const gridN = 8;
    const arrows: {
      readonly key: string;
      readonly x1: string;
      readonly y1: string;
      readonly x2: string;
      readonly y2: string;
    }[] = [];

    for (let i = 0; i < gridN; i += 1) {
      const x = xLo + ((i + 0.5) / gridN) * (xHi - xLo);
      for (let j = 0; j < gridN; j += 1) {
        const y = yLo + ((j + 0.5) / gridN) * (yHi - yLo);
        const {fx, fy} = evaluateVectorField2D(modelId, x, y);
        const mag = Math.hypot(fx, fy);
        if (mag < 1e-6) continue;
        const lenPx = Math.min(18, 6 + 6 * Math.log1p(mag));
        const px = mapX(x);
        const py = mapY(y);
        const ux = (fx / mag) * lenPx;
        const uy = -(fy / mag) * lenPx;
        arrows.push({
          key: `arr-${i}-${j}`,
          x1: roundSvg(px),
          y1: roundSvg(py),
          x2: roundSvg(px + ux),
          y2: roundSvg(py + uy)
        });
      }
    }

    const curvePath = result.samples
      .map(
        (s, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapX(s.x))} ${roundSvg(mapY(s.y))}`
      )
      .join(' ');

    const probePx = mapX(result.probe.x);
    const probePy = mapY(result.probe.y);
    const vecLen = 36;
    const tEndX = probePx + result.probe.tx * vecLen;
    const tEndY = probePy - result.probe.ty * vecLen;
    const nEndX = probePx + result.probe.nx * vecLen;
    const nEndY = probePy - result.probe.ny * vecLen;

    const fMag = Math.max(1e-6, Math.hypot(result.probe.fx, result.probe.fy));
    const fLen = Math.min(44, 18 + 12 * Math.log1p(fMag));
    const fEndX = probePx + (result.probe.fx / fMag) * fLen;
    const fEndY = probePy - (result.probe.fy / fMag) * fLen;

    return {
      arrows,
      curvePath,
      zeroX: roundSvg(mapX(0)),
      zeroY: roundSvg(mapY(0)),
      probePx: roundSvg(probePx),
      probePy: roundSvg(probePy),
      tEndX: roundSvg(tEndX),
      tEndY: roundSvg(tEndY),
      nEndX: roundSvg(nEndX),
      nEndY: roundSvg(nEndY),
      fEndX: roundSvg(fEndX),
      fEndY: roundSvg(fEndY)
    };
  }, [modelId, spec, scaleR, result]);

  const densityViz = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 48;
    const padR = 20;
    const padT = 28;
    const padB = 36;

    const allVals = result.samples.flatMap((s) => [
      s.tangentDensity,
      s.normalDensity
    ]);
    const rawMin = Math.min(0, ...allVals);
    const rawMax = Math.max(0, ...allVals);
    const span = Math.max(1, rawMax - rawMin);
    const yLo = rawMin - span * 0.12;
    const yHi = rawMax + span * 0.12;

    const mapU = (u: number) => padL + u * (w - padL - padR);
    const mapV = (v: number) =>
      padT + ((yHi - v) / (yHi - yLo)) * (h - padT - padB);

    const zeroY = mapV(0);

    const workPath = result.samples
      .map(
        (s, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapU(s.u))} ${roundSvg(mapV(s.tangentDensity))}`
      )
      .join(' ');

    const fluxPath = result.samples
      .map(
        (s, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapU(s.u))} ${roundSvg(mapV(s.normalDensity))}`
      )
      .join(' ');

    const workArea = `${workPath} L ${roundSvg(mapU(1))} ${roundSvg(zeroY)} L ${roundSvg(mapU(0))} ${roundSvg(zeroY)} Z`;
    const fluxArea = `${fluxPath} L ${roundSvg(mapU(1))} ${roundSvg(zeroY)} L ${roundSvg(mapU(0))} ${roundSvg(zeroY)} Z`;

    return {
      workPath,
      fluxPath,
      workArea,
      fluxArea,
      leftX: roundSvg(padL),
      rightX: roundSvg(w - padR),
      topY: roundSvg(padT),
      bottomY: roundSvg(h - padB),
      zeroY: roundSvg(zeroY),
      probeX: roundSvg(mapU(result.probe.u)),
      probeWorkY: roundSvg(mapV(result.probe.tangentDensity)),
      probeFluxY: roundSvg(mapV(result.probe.normalDensity)),
      yMaxLabel: yHi.toFixed(1),
      yMinLabel: yLo.toFixed(1)
    };
  }, [result]);

  return (
    <section
      aria-labelledby="vec-field-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="vec-field-studio-heading"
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
          data-testid="vecfield-reset"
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
                data-testid={`vecfield-model-${m.id}`}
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

      {/* Orientation switcher & active formulas */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('orientationLabel')}
          </span>
          <div
            className="mt-2 flex flex-wrap gap-2"
            role="group"
            aria-label={t('orientationLabel')}
          >
            {(['forward', 'reverse'] as const).map((orient) => {
              const active = orientation === orient;
              return (
                <button
                  key={orient}
                  type="button"
                  data-testid={`vecfield-orient-${orient}`}
                  aria-pressed={active}
                  onClick={() => setOrientation(orient)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-indigo-700 bg-indigo-700 text-white shadow-sm'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {t(`orientations.${orient}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-[260px] flex-1 space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
            {t('activeFieldLabel')}
          </div>
          <MathBlock tex={spec.fieldTex} ariaLabel="Vector field formula" />
          <MathBlock tex={spec.curveTex} ariaLabel="Oriented path formula" />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="vecfield-radius-slider">
              {t('radiusSliderLabel')}
            </label>
            <span className="font-mono font-bold text-teal-800 dark:text-teal-300">
              R = {formatNum(scaleR, 2)}
            </span>
          </div>
          <input
            id="vecfield-radius-slider"
            type="range"
            min={0.5}
            max={2.5}
            step={0.1}
            value={scaleR}
            onChange={(e) => handleRadiusSliderChange(Number(e.target.value))}
            className="mt-2 w-full accent-teal-800"
          />
          <div className="mt-2 flex items-center gap-2">
            <label
              htmlFor="vecfield-radius-input"
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {t('radiusInputLabel')}
            </label>
            <input
              id="vecfield-radius-input"
              type="text"
              inputMode="decimal"
              value={radiusInput}
              onChange={(e) => handleRadiusInputChange(e.target.value)}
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
            <label htmlFor="vecfield-seg-slider">{t('segSliderLabel')}</label>
            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
              n = {segments}
            </span>
          </div>
          <input
            id="vecfield-seg-slider"
            type="range"
            min={4}
            max={80}
            step={4}
            value={segments}
            onChange={(e) => setSegments(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-700"
          />
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
            {spec.isClosed ? t('closedPathNote') : t('openPathNote')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="vecfield-probe-slider">
              {t('probeSliderLabel')}
            </label>
            <span className="font-mono font-bold text-amber-800 dark:text-amber-300">
              u = {formatNum(probeU, 2)}
            </span>
          </div>
          <input
            id="vecfield-probe-slider"
            type="range"
            min={0.05}
            max={0.95}
            step={0.05}
            value={probeU}
            onChange={(e) => setProbeU(Number(e.target.value))}
            className="mt-2 w-full accent-amber-700"
          />
          <p className="mt-2 font-mono text-[11px] text-slate-600 dark:text-slate-300">
            F=({formatNum(result.probe.fx, 2)}, {formatNum(result.probe.fy, 2)})
            | T=({formatNum(result.probe.tx, 2)},{' '}
            {formatNum(result.probe.ty, 2)})
          </p>
        </div>
      </div>

      {/* 4 Metric Cards: Work/Circulation & Outward Flux */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            {spec.isClosed ? t('metricCircExact') : t('metricWorkExact')}
          </div>
          <div
            data-testid="vecfield-work-exact"
            className="mt-1 font-mono text-2xl font-extrabold text-indigo-950 dark:text-indigo-100"
          >
            {formatNum(result.exactWork, 6)}
          </div>
          <div className="mt-1 text-[11px] text-indigo-800 dark:text-indigo-300">
            ∫_C F · T ds = ∫ (M dx + N dy)
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metricWorkApprox')}
          </div>
          <div
            data-testid="vecfield-work-approx"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100"
          >
            {formatNum(result.approxWork, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            |Δ| = {formatNum(result.workAbsError, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
            {t('metricFluxExact')}
          </div>
          <div
            data-testid="vecfield-flux-exact"
            className="mt-1 font-mono text-2xl font-extrabold text-emerald-950 dark:text-emerald-100"
          >
            {formatNum(result.exactFlux, 6)}
          </div>
          <div className="mt-1 text-[11px] text-emerald-900 dark:text-emerald-300">
            ∫_C F · n ds = ∫ (M dy − N dx)
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metricFluxApprox')}
          </div>
          <div
            data-testid="vecfield-flux-approx"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100"
          >
            {formatNum(result.approxFlux, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            |Δ| = {formatNum(result.fluxAbsError, 6)}
          </div>
        </div>
      </div>

      {/* Dual Synchronized SVG Visualizers */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('leftVizTitle')}
            </h3>
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
              F, T, n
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
            {/* Axes */}
            <line
              x1="42"
              y1={fieldViz.zeroY}
              x2="358"
              y2={fieldViz.zeroY}
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <line
              x1={fieldViz.zeroX}
              y1="22"
              x2={fieldViz.zeroX}
              y2="266"
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="4 3"
            />

            {/* Vector field arrows */}
            {fieldViz.arrows.map((a) => (
              <g key={a.key}>
                <line
                  x1={a.x1}
                  y1={a.y1}
                  x2={a.x2}
                  y2={a.y2}
                  stroke="#94a3b8"
                  strokeWidth="1.2"
                />
                <circle cx={a.x2} cy={a.y2} r="1.6" fill="#64748b" />
              </g>
            ))}

            {/* Curve C */}
            <path
              d={fieldViz.curvePath}
              fill="none"
              stroke="#0f766e"
              strokeWidth="2.8"
            />

            {/* Local probe frame: T (indigo), n (emerald), F (amber) */}
            <line
              x1={fieldViz.probePx}
              y1={fieldViz.probePy}
              x2={fieldViz.tEndX}
              y2={fieldViz.tEndY}
              stroke="#4338ca"
              strokeWidth="2.6"
            />
            <circle cx={fieldViz.tEndX} cy={fieldViz.tEndY} r="3" fill="#4338ca" />

            <line
              x1={fieldViz.probePx}
              y1={fieldViz.probePy}
              x2={fieldViz.nEndX}
              y2={fieldViz.nEndY}
              stroke="#059669"
              strokeWidth="2.6"
            />
            <circle cx={fieldViz.nEndX} cy={fieldViz.nEndY} r="3" fill="#059669" />

            <line
              x1={fieldViz.probePx}
              y1={fieldViz.probePy}
              x2={fieldViz.fEndX}
              y2={fieldViz.fEndY}
              stroke="#d97706"
              strokeWidth="2.8"
            />
            <circle cx={fieldViz.fEndX} cy={fieldViz.fEndY} r="3.4" fill="#d97706" />

            <circle
              cx={fieldViz.probePx}
              cy={fieldViz.probePy}
              r="5"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            {/* Legend */}
            <text x="48" y="286" fontSize="10" fontWeight="700" fill="#4338ca">
              — T (teğet/iş)
            </text>
            <text x="150" y="286" fontSize="10" fontWeight="700" fill="#059669">
              — n (normal/akı)
            </text>
            <text x="265" y="286" fontSize="10" fontWeight="700" fill="#d97706">
              — F(x, y)
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('rightVizTitle')}
            </h3>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
              F·T vs F·n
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
            {/* Zero axis */}
            <line
              x1={densityViz.leftX}
              y1={densityViz.zeroY}
              x2={densityViz.rightX}
              y2={densityViz.zeroY}
              stroke="#64748b"
              strokeWidth="1.2"
            />
            <line
              x1={densityViz.leftX}
              y1={densityViz.topY}
              x2={densityViz.leftX}
              y2={densityViz.bottomY}
              stroke="#64748b"
              strokeWidth="1.2"
            />

            {/* Areas */}
            <path d={densityViz.workArea} fill="rgba(79, 70, 229, 0.14)" />
            <path d={densityViz.fluxArea} fill="rgba(5, 150, 105, 0.14)" />

            {/* Curves */}
            <path
              d={densityViz.workPath}
              fill="none"
              stroke="#4338ca"
              strokeWidth="2.4"
            />
            <path
              d={densityViz.fluxPath}
              fill="none"
              stroke="#059669"
              strokeWidth="2.4"
              strokeDasharray="6 3"
            />

            {/* Probe vertical line */}
            <line
              x1={densityViz.probeX}
              y1={densityViz.topY}
              x2={densityViz.probeX}
              y2={densityViz.bottomY}
              stroke="#d97706"
              strokeWidth="1.4"
              strokeDasharray="3 3"
            />
            <circle
              cx={densityViz.probeX}
              cy={densityViz.probeWorkY}
              r="4.5"
              fill="#4338ca"
              stroke="#ffffff"
              strokeWidth="1.4"
            />
            <circle
              cx={densityViz.probeX}
              cy={densityViz.probeFluxY}
              r="4.5"
              fill="#059669"
              stroke="#ffffff"
              strokeWidth="1.4"
            />

            <text
              x="44"
              y={densityViz.topY}
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              {densityViz.yMaxLabel}
            </text>
            <text
              x="44"
              y={densityViz.bottomY}
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              {densityViz.yMinLabel}
            </text>
            <text x="58" y="18" fontSize="10" fontWeight="700" fill="#4338ca">
              — İş/Dolaşım (F·dr)
            </text>
            <text x="195" y="18" fontSize="10" fontWeight="700" fill="#059669">
              -- Akı (F·n ds)
            </text>
            <text x={densityViz.leftX} y="284" fontSize="10" fill="#475569">
              u = 0
            </text>
            <text
              x={densityViz.rightX}
              y="284"
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              u = 1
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
              <th className="px-3 py-2.5 font-bold">{t('tableColWork')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColFlux')}</th>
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
                  {formatNum(row.workSum, 6)}{' '}
                  <span className="text-indigo-800 dark:text-indigo-300">
                    (|Δ|={formatNum(row.workErr, 6)})
                  </span>
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.fluxSum, 6)}{' '}
                  <span className="text-emerald-800 dark:text-emerald-300">
                    (|Δ|={formatNum(row.fluxErr, 6)})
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
