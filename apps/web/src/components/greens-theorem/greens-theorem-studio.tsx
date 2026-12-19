'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateGreensField,
  evaluateGreensTheorem,
  getGreensModel,
  getGreensModels,
  type GreensFormMode,
  type GreensModelId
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

export function GreensTheoremStudio() {
  const t = useTranslations('GreensTheoremLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getGreensModels(), []);
  const [modelId, setModelId] = useState<GreensModelId>(
    'thomas-ex1-rectangle-shear-spin'
  );
  const [formMode, setFormMode] = useState<GreensFormMode>('circulation-curl');
  const [scaleA, setScaleA] = useState<number>(1.0);
  const [scaleInput, setScaleInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [gridN, setGridN] = useState<number>(12);
  const [inputError, setInputError] = useState<string | null>(null);

  const spec = useMemo(() => getGreensModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) => {
    const cleaned = cleanZero(val);
    return locale === 'tr'
      ? cleaned.toFixed(digits).replace('.', ',')
      : cleaned.toFixed(digits);
  };

  const result = useMemo(
    () =>
      evaluateGreensTheorem({
        modelId,
        formMode,
        scaleA,
        gridN
      }),
    [modelId, formMode, scaleA, gridN]
  );

  const handleSelectModel = (nextId: GreensModelId) => {
    setModelId(nextId);
    setScaleA(1.0);
    setScaleInput(locale === 'tr' ? '1,00' : '1.00');
    setGridN(12);
    setInputError(null);
  };

  const handleReset = () => {
    setFormMode('circulation-curl');
    setScaleA(1.0);
    setScaleInput(locale === 'tr' ? '1,00' : '1.00');
    setGridN(12);
    setInputError(null);
  };

  const handleScaleInputChange = (raw: string) => {
    setScaleInput(raw);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok || parsed.value < 0.5 || parsed.value > 2.5) {
      setInputError(t('invalidScaleRange'));
      return;
    }
    setInputError(null);
    setScaleA(parsed.value);
  };

  const handleScaleSliderChange = (nextVal: number) => {
    setScaleA(nextVal);
    setScaleInput(formatNum(nextVal, 2));
    setInputError(null);
  };

  const vizData = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 42;
    const padR = 22;
    const padT = 22;
    const padB = 34;

    const isDisk = modelId === 'thomas-ex2-disk-nonlinear-curl';
    const isRectTall = modelId === 'thomas-ex1-rectangle-shear-spin';
    const isTri = modelId === 'thomas-ex3-green-area-triangle';

    const xLo = isDisk ? -scaleA * 1.25 : -0.18 * scaleA;
    const xHi = isDisk ? scaleA * 1.25 : scaleA * 1.22;
    const yLo = isDisk ? -scaleA * 1.25 : -0.18 * scaleA;
    const yHi = isDisk
      ? scaleA * 1.25
      : isRectTall
        ? scaleA * 2.25
        : scaleA * 1.22;

    const mapX = (x: number) =>
      padL + ((x - xLo) / (xHi - xLo)) * (w - padL - padR);
    const mapY = (y: number) =>
      padT + ((yHi - y) / (yHi - yLo)) * (h - padT - padB);

    // Exact boundary SVG path
    let boundaryPath = '';
    if (isDisk) {
      const pts: string[] = [];
      for (let i = 0; i <= 48; i += 1) {
        const ang = (i / 48) * 2 * Math.PI;
        pts.push(
          `${i === 0 ? 'M' : 'L'} ${roundSvg(mapX(scaleA * Math.cos(ang)))} ${roundSvg(mapY(scaleA * Math.sin(ang)))}`
        );
      }
      boundaryPath = `${pts.join(' ')} Z`;
    } else if (isTri) {
      boundaryPath = `M ${roundSvg(mapX(0))} ${roundSvg(mapY(0))} L ${roundSvg(mapX(scaleA))} ${roundSvg(mapY(0))} L ${roundSvg(mapX(0))} ${roundSvg(mapY(scaleA))} Z`;
    } else {
      const topY = isRectTall ? 2 * scaleA : scaleA;
      boundaryPath = `M ${roundSvg(mapX(0))} ${roundSvg(mapY(0))} L ${roundSvg(mapX(scaleA))} ${roundSvg(mapY(0))} L ${roundSvg(mapX(scaleA))} ${roundSvg(mapY(topY))} L ${roundSvg(mapX(0))} ${roundSvg(mapY(topY))} Z`;
    }

    // Left SVG: 7x7 vector field arrows
    const arrows: {
      readonly key: string;
      readonly x1: string;
      readonly y1: string;
      readonly x2: string;
      readonly y2: string;
    }[] = [];
    for (let i = 0; i < 7; i += 1) {
      const x = xLo + ((i + 0.5) / 7) * (xHi - xLo);
      for (let j = 0; j < 7; j += 1) {
        const y = yLo + ((j + 0.5) / 7) * (yHi - yLo);
        const f = evaluateGreensField(modelId, x, y, scaleA);
        const mag = Math.hypot(f.fx, f.fy);
        if (mag < 1e-6) continue;
        const lenPx = Math.min(18, 6 + 5 * Math.log1p(mag));
        const px = mapX(x);
        const py = mapY(y);
        arrows.push({
          key: `va-${i}-${j}`,
          x1: roundSvg(px),
          y1: roundSvg(py),
          x2: roundSvg(px + (f.fx / mag) * lenPx),
          y2: roundSvg(py - (f.fy / mag) * lenPx)
        });
      }
    }

    // Right SVG: interior micro-cells colored by curl or divergence density
    const visN = Math.min(gridN, 10);
    const cellRects: {
      readonly key: string;
      readonly x: string;
      readonly y: string;
      readonly width: string;
      readonly height: string;
      readonly cx: string;
      readonly cy: string;
      readonly fill: string;
      readonly density: number;
    }[] = [];

    const insideRegion = (x: number, y: number): boolean => {
      if (isDisk) return x * x + y * y <= scaleA * scaleA;
      if (isTri) return x >= 0 && y >= 0 && x + y <= scaleA;
      const topY = isRectTall ? 2 * scaleA : scaleA;
      return x >= 0 && x <= scaleA && y >= 0 && y <= topY;
    };

    const rx0 = isDisk ? -scaleA : 0;
    const rx1 = scaleA;
    const ry0 = isDisk ? -scaleA : 0;
    const ry1 = isRectTall ? 2 * scaleA : scaleA;
    const dx = (rx1 - rx0) / visN;
    const dy = (ry1 - ry0) / visN;

    const rawDens: number[] = [];
    for (let i = 0; i < visN; i += 1) {
      const xc = rx0 + (i + 0.5) * dx;
      for (let j = 0; j < visN; j += 1) {
        const yc = ry0 + (j + 0.5) * dy;
        if (!insideRegion(xc, yc)) continue;
        const f = evaluateGreensField(modelId, xc, yc, scaleA);
        rawDens.push(formMode === 'circulation-curl' ? f.curl : f.div);
      }
    }
    const maxAbs = Math.max(0.5, ...rawDens.map((v) => Math.abs(v)));

    for (let i = 0; i < visN; i += 1) {
      const x0 = rx0 + i * dx;
      const xc = x0 + 0.5 * dx;
      for (let j = 0; j < visN; j += 1) {
        const y0 = ry0 + j * dy;
        const yc = y0 + 0.5 * dy;
        if (!insideRegion(xc, yc)) continue;
        const f = evaluateGreensField(modelId, xc, yc, scaleA);
        const dVal = formMode === 'circulation-curl' ? f.curl : f.div;
        const ratio = Math.min(1, Math.abs(dVal) / maxAbs);
        const alpha = 0.1 + ratio * 0.45;
        const fill =
          formMode === 'circulation-curl'
            ? `rgba(79, 70, 229, ${alpha.toFixed(2)})`
            : `rgba(5, 150, 105, ${alpha.toFixed(2)})`;
        const px0 = mapX(x0);
        const px1 = mapX(x0 + dx);
        const py0 = mapY(y0 + dy);
        const py1 = mapY(y0);
        cellRects.push({
          key: `mc-${i}-${j}`,
          x: roundSvg(px0),
          y: roundSvg(py0),
          width: roundSvg(Math.max(1, px1 - px0)),
          height: roundSvg(Math.max(1, py1 - py0)),
          cx: roundSvg(mapX(xc)),
          cy: roundSvg(mapY(yc)),
          fill,
          density: dVal
        });
      }
    }

    return {
      boundaryPath,
      arrows,
      cellRects,
      zeroX: roundSvg(mapX(0)),
      zeroY: roundSvg(mapY(0))
    };
  }, [modelId, formMode, scaleA, gridN]);

  const activeTheoremTex =
    formMode === 'circulation-curl'
      ? '\\oint_{\\partial R} (M\\,dx + N\\,dy) = \\iint_R (N_x - M_y)\\,dA'
      : '\\oint_{\\partial R} (M\\,dy - N\\,dx) = \\iint_R (M_x + N_y)\\,dA';

  return (
    <section
      aria-labelledby="greens-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="greens-studio-heading"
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
          data-testid="greens-reset"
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
                data-testid={`greens-model-${m.id}`}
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

      {/* Green's Theorem Form Switcher + active formulas */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('formSwitcherLabel')}
          </span>
          <div
            className="mt-2 flex flex-wrap gap-2"
            role="group"
            aria-label={t('formSwitcherLabel')}
          >
            {(['circulation-curl', 'flux-divergence'] as const).map((fm) => {
              const active = formMode === fm;
              return (
                <button
                  key={fm}
                  type="button"
                  data-testid={`greens-form-${fm}`}
                  aria-pressed={active}
                  onClick={() => setFormMode(fm)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-indigo-700 bg-indigo-700 text-white shadow-sm'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {t(`forms.${fm}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-[260px] flex-1 space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
            {t('activeIdentityLabel')}
          </div>
          <MathBlock tex={activeTheoremTex} ariaLabel="Active Green theorem identity" />
          <MathBlock tex={spec.fieldTex} ariaLabel="Vector field" />
          <MathBlock
            tex={formMode === 'circulation-curl' ? spec.curlTex : spec.divTex}
            ariaLabel="Interior curl or divergence density"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="greens-scale-slider">{t('scaleSliderLabel')}</label>
            <span className="font-mono font-bold text-teal-800 dark:text-teal-300">
              a = {formatNum(scaleA, 2)}
            </span>
          </div>
          <input
            id="greens-scale-slider"
            type="range"
            min={0.5}
            max={2.5}
            step={0.1}
            value={scaleA}
            onChange={(e) => handleScaleSliderChange(Number(e.target.value))}
            className="mt-2 w-full accent-teal-800"
          />
          <div className="mt-2 flex items-center gap-2">
            <label
              htmlFor="greens-scale-input"
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {t('scaleInputLabel')}
            </label>
            <input
              id="greens-scale-input"
              type="text"
              inputMode="decimal"
              value={scaleInput}
              onChange={(e) => handleScaleInputChange(e.target.value)}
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
            <label htmlFor="greens-grid-slider">{t('gridSliderLabel')}</label>
            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
              n = {gridN} ({gridN * gridN})
            </span>
          </div>
          <input
            id="greens-grid-slider"
            type="range"
            min={4}
            max={24}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-700"
          />
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
            Area(R) = {formatNum(result.regionArea, 4)} | Circ ={' '}
            {formatNum(result.exactCirculation, 3)} | Flux ={' '}
            {formatNum(result.exactFlux, 3)}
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
            data-testid="greens-exact-value"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100"
          >
            {formatNum(result.exactValue, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {t('metricExactHint')}
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            {t('metricBoundaryLabel')}
          </div>
          <div
            data-testid="greens-boundary-value"
            className="mt-1 font-mono text-2xl font-extrabold text-indigo-950 dark:text-indigo-100"
          >
            {formatNum(result.boundarySum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-indigo-800 dark:text-indigo-300">
            |Δ| = {formatNum(result.boundaryAbsError, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
            {t('metricInteriorLabel')}
          </div>
          <div
            data-testid="greens-interior-value"
            className="mt-1 font-mono text-2xl font-extrabold text-emerald-950 dark:text-emerald-100"
          >
            {formatNum(result.interiorSum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-emerald-900 dark:text-emerald-300">
            |Δ| = {formatNum(result.interiorAbsError, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="text-xs font-semibold text-amber-900 dark:text-amber-200">
            {t('metricMismatchLabel')}
          </div>
          <div
            data-testid="greens-mismatch-value"
            className="mt-1 font-mono text-2xl font-extrabold text-amber-950 dark:text-amber-100"
          >
            {formatNum(result.theoremMismatch, 6)}
          </div>
          <div className="mt-1 text-[11px] text-amber-900 dark:text-amber-200">
            {t('metricMismatchHint')}
          </div>
        </div>
      </div>

      {/* Dual Synchronized SVG: Boundary Integral LHS vs Interior Micro-Cells RHS */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('leftVizTitle')}
            </h3>
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
              ∮_∂R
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
            <line
              x1="42"
              y1={vizData.zeroY}
              x2="358"
              y2={vizData.zeroY}
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <line
              x1={vizData.zeroX}
              y1="22"
              x2={vizData.zeroX}
              y2="266"
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="4 3"
            />

            {vizData.arrows.map((a) => (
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

            <path
              d={vizData.boundaryPath}
              fill="rgba(79, 70, 229, 0.08)"
              stroke="#4338ca"
              strokeWidth="3"
            />

            <text x="48" y="286" fontSize="10" fontWeight="700" fill="#4338ca">
              — ∂R (CCW sınır integrali ≈ {formatNum(result.boundarySum, 4)})
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('rightVizTitle')}
            </h3>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
              {formMode === 'circulation-curl'
                ? '∬ (N_x − M_y) dA'
                : '∬ (M_x + N_y) dA'}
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
            {vizData.cellRects.map((cell) => (
              <g key={cell.key}>
                <rect
                  x={cell.x}
                  y={cell.y}
                  width={cell.width}
                  height={cell.height}
                  fill={cell.fill}
                  stroke={
                    formMode === 'circulation-curl' ? '#4338ca' : '#059669'
                  }
                  strokeOpacity="0.45"
                  strokeWidth="0.8"
                />
                {Math.abs(cell.density) > 1e-6 && (
                  <circle
                    cx={cell.cx}
                    cy={cell.cy}
                    r="2.4"
                    fill="none"
                    stroke={
                      formMode === 'circulation-curl' ? '#312e81' : '#065f46'
                    }
                    strokeWidth="1"
                  />
                )}
              </g>
            ))}

            <path
              d={vizData.boundaryPath}
              fill="none"
              stroke="#0f766e"
              strokeWidth="2.2"
            />

            <text x="48" y="286" fontSize="10" fontWeight="700" fill="#065f46">
              ■ İç mikro-hücre toplamı ≈ {formatNum(result.interiorSum, 4)}
            </text>
          </svg>
        </div>
      </div>

      {/* 4-row Convergence Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <tr>
              <th className="px-3 py-2.5 font-bold">{t('tableColGrid')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColBoundary')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColInterior')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColGap')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {result.convergenceRows.map((row) => (
              <tr
                key={row.gridN}
                className={
                  row.gridN === gridN
                    ? 'bg-indigo-50/70 font-semibold dark:bg-indigo-950/30'
                    : ''
                }
              >
                <td className="px-3 py-2 font-mono">n = {row.gridN}</td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.boundarySum, 6)}{' '}
                  <span className="text-indigo-800 dark:text-indigo-300">
                    (|Δ|={formatNum(row.boundaryErr, 5)})
                  </span>
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.interiorSum, 6)}{' '}
                  <span className="text-emerald-800 dark:text-emerald-300">
                    (|Δ|={formatNum(row.interiorErr, 5)})
                  </span>
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.mismatch, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
