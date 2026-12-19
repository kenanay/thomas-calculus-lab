'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluatePathIndField,
  evaluatePathIndPotential,
  evaluatePathIndependence,
  getPathIndModel,
  getPathIndModels,
  type PathIndModelId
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

export function PathIndependencePotentialStudio() {
  const t = useTranslations('PathIndependencePotentialLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getPathIndModels(), []);
  const [modelId, setModelId] = useState<PathIndModelId>(
    'thomas-ex1-polynomial-potential'
  );
  const [bendB, setBendB] = useState<number>(1.0);
  const [bendInput, setBendInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [segments, setSegments] = useState<number>(20);
  const [inputError, setInputError] = useState<string | null>(null);

  const spec = useMemo(() => getPathIndModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) => {
    const cleaned = cleanZero(val);
    return locale === 'tr'
      ? cleaned.toFixed(digits).replace('.', ',')
      : cleaned.toFixed(digits);
  };

  const result = useMemo(
    () =>
      evaluatePathIndependence({
        modelId,
        bendB,
        segments
      }),
    [modelId, bendB, segments]
  );

  const handleSelectModel = (nextId: PathIndModelId) => {
    setModelId(nextId);
    setBendB(1.0);
    setBendInput(locale === 'tr' ? '1,00' : '1.00');
    setSegments(20);
    setInputError(null);
  };

  const handleReset = () => {
    setBendB(1.0);
    setBendInput(locale === 'tr' ? '1,00' : '1.00');
    setSegments(20);
    setInputError(null);
  };

  const handleBendInputChange = (raw: string) => {
    setBendInput(raw);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok || parsed.value < -1.5 || parsed.value > 1.5) {
      setInputError(t('invalidBendRange'));
      return;
    }
    setInputError(null);
    setBendB(parsed.value);
  };

  const handleBendSliderChange = (nextVal: number) => {
    setBendB(nextVal);
    setBendInput(formatNum(nextVal, 2));
    setInputError(null);
  };

  const mapViz = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 42;
    const padR = 22;
    const padT = 22;
    const padB = 34;

    const xLo = -0.5;
    const xHi = 2.5;
    const yLo = -0.5;
    const yHi = 2.5;

    const mapX = (x: number) =>
      padL + ((x - xLo) / (xHi - xLo)) * (w - padL - padR);
    const mapY = (y: number) =>
      padT + ((yHi - y) / (yHi - yLo)) * (h - padT - padB);

    // Optional potential background heatmap for conservative fields
    const heatCells: {
      readonly key: string;
      readonly x: string;
      readonly y: string;
      readonly width: string;
      readonly height: string;
      readonly fill: string;
    }[] = [];

    if (spec.isConservative) {
      const cells = 10;
      const dxC = (xHi - xLo) / cells;
      const dyC = (yHi - yLo) / cells;
      const vals: number[] = [];
      for (let i = 0; i < cells; i += 1) {
        const xc = xLo + (i + 0.5) * dxC;
        for (let j = 0; j < cells; j += 1) {
          const yc = yLo + (j + 0.5) * dyC;
          vals.push(evaluatePathIndPotential(modelId, xc, yc) ?? 0);
        }
      }
      const minV = Math.min(...vals);
      const maxV = Math.max(...vals, minV + 0.1);
      for (let i = 0; i < cells; i += 1) {
        const x0 = xLo + i * dxC;
        const xc = x0 + 0.5 * dxC;
        for (let j = 0; j < cells; j += 1) {
          const y0 = yLo + j * dyC;
          const yc = y0 + 0.5 * dyC;
          const pv = evaluatePathIndPotential(modelId, xc, yc) ?? 0;
          const ratio = Math.min(1, Math.max(0, (pv - minV) / (maxV - minV)));
          const r = Math.round(56 + ratio * 180);
          const g = Math.round(189 - ratio * 80);
          const b = Math.round(248 - ratio * 190);
          const px0 = mapX(x0);
          const px1 = mapX(x0 + dxC);
          const py0 = mapY(y0 + dyC);
          const py1 = mapY(y0);
          heatCells.push({
            key: `ph-${i}-${j}`,
            x: roundSvg(px0),
            y: roundSvg(py0),
            width: roundSvg(Math.max(1, px1 - px0 + 0.4)),
            height: roundSvg(Math.max(1, py1 - py0 + 0.4)),
            fill: `rgba(${r}, ${g}, ${b}, 0.22)`
          });
        }
      }
    }

    // 7x7 vector field arrows
    const gridN = 7;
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
        const {fx, fy} = evaluatePathIndField(modelId, x, y);
        const mag = Math.hypot(fx, fy);
        if (mag < 1e-6) continue;
        const lenPx = Math.min(18, 6 + 5 * Math.log1p(mag));
        const px = mapX(x);
        const py = mapY(y);
        arrows.push({
          key: `va-${i}-${j}`,
          x1: roundSvg(px),
          y1: roundSvg(py),
          x2: roundSvg(px + (fx / mag) * lenPx),
          y2: roundSvg(py - (fy / mag) * lenPx)
        });
      }
    }

    const path1D = result.path1Samples
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapX(p.x))} ${roundSvg(mapY(p.y))}`
      )
      .join(' ');
    const path2D = result.path2Samples
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapX(p.x))} ${roundSvg(mapY(p.y))}`
      )
      .join(' ');

    return {
      heatCells,
      arrows,
      path1D,
      path2D,
      ax: roundSvg(mapX(0)),
      ay: roundSvg(mapY(0)),
      bx: roundSvg(mapX(2)),
      by: roundSvg(mapY(2))
    };
  }, [modelId, spec, result]);

  const progressViz = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 48;
    const padR = 24;
    const padT = 28;
    const padB = 36;

    const allVals = [
      0,
      ...result.path1Samples.map((p) => p.cumulativeWork),
      ...result.path2Samples.map((p) => p.cumulativeWork)
    ];
    const rawMin = Math.min(...allVals);
    const rawMax = Math.max(...allVals);
    const span = Math.max(1, rawMax - rawMin);
    const yLo = rawMin - span * 0.14;
    const yHi = rawMax + span * 0.14;

    const mapT = (tv: number) => padL + tv * (w - padL - padR);
    const mapW = (wv: number) =>
      padT + ((yHi - wv) / (yHi - yLo)) * (h - padT - padB);

    const p1Curve = result.path1Samples
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapT(p.t))} ${roundSvg(mapW(p.cumulativeWork))}`
      )
      .join(' ');
    const p2Curve = result.path2Samples
      .map(
        (p, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapT(p.t))} ${roundSvg(mapW(p.cumulativeWork))}`
      )
      .join(' ');

    const end1 =
      result.path1Samples[result.path1Samples.length - 1]?.cumulativeWork ?? 0;
    const end2 =
      result.path2Samples[result.path2Samples.length - 1]?.cumulativeWork ?? 0;

    return {
      p1Curve,
      p2Curve,
      leftX: roundSvg(padL),
      rightX: roundSvg(w - padR),
      topY: roundSvg(padT),
      bottomY: roundSvg(h - padB),
      zeroY: roundSvg(mapW(0)),
      end1Y: roundSvg(mapW(end1)),
      end2Y: roundSvg(mapW(end2)),
      yMaxLabel: yHi.toFixed(1),
      yMinLabel: yLo.toFixed(1)
    };
  }, [result]);

  return (
    <section
      aria-labelledby="path-ind-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="path-ind-studio-heading"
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
          data-testid="pathind-reset"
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
                data-testid={`pathind-model-${m.id}`}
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

      {/* Active formulas bar */}
      <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
            {t('fieldFormulaLabel')}
          </div>
          <MathBlock tex={spec.fieldTex} ariaLabel="Vector field formula" />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
            {t('potentialFormulaLabel')}
          </div>
          <MathBlock tex={spec.potentialTex} ariaLabel="Scalar potential function" />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            {t('curlTestLabel')}
          </div>
          <MathBlock tex={spec.curlTestTex} ariaLabel="Conservative component test" />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="pathind-bend-slider">{t('bendSliderLabel')}</label>
            <span className="font-mono font-bold text-amber-800 dark:text-amber-300">
              b = {formatNum(bendB, 2)}
            </span>
          </div>
          <input
            id="pathind-bend-slider"
            type="range"
            min={-1.5}
            max={1.5}
            step={0.1}
            value={bendB}
            onChange={(e) => handleBendSliderChange(Number(e.target.value))}
            className="mt-2 w-full accent-amber-700"
          />
          <div className="mt-2 flex items-center gap-2">
            <label
              htmlFor="pathind-bend-input"
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {t('bendInputLabel')}
            </label>
            <input
              id="pathind-bend-input"
              type="text"
              inputMode="decimal"
              value={bendInput}
              onChange={(e) => handleBendInputChange(e.target.value)}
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
            <label htmlFor="pathind-seg-slider">{t('segSliderLabel')}</label>
            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
              n = {segments}
            </span>
          </div>
          <input
            id="pathind-seg-slider"
            type="range"
            min={4}
            max={80}
            step={4}
            value={segments}
            onChange={(e) => setSegments(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-700"
          />
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
            A = (0, 0) → B = (2, 2) |{' '}
            {result.isConservative
              ? t('statusConservative')
              : t('statusNonConservative')}
          </p>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            {t('metricW1Label')}
          </div>
          <div
            data-testid="pathind-w1-value"
            className="mt-1 font-mono text-2xl font-extrabold text-indigo-950 dark:text-indigo-100"
          >
            {formatNum(result.approxPath1Work, 6)}
          </div>
          <div className="mt-1 text-[11px] text-indigo-800 dark:text-indigo-300">
            {t('exactShort')}: {formatNum(result.exactPath1Work, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="text-xs font-semibold text-amber-900 dark:text-amber-200">
            {t('metricW2Label')}
          </div>
          <div
            data-testid="pathind-w2-value"
            className="mt-1 font-mono text-2xl font-extrabold text-amber-950 dark:text-amber-100"
          >
            {formatNum(result.approxPath2Work, 6)}
          </div>
          <div className="mt-1 text-[11px] text-amber-900 dark:text-amber-200">
            {t('exactShort')}: {formatNum(result.exactPath2Work, 6)}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-4 ${
            result.isConservative
              ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/50 dark:bg-emerald-950/30'
              : 'border-rose-200 bg-rose-50/60 dark:border-rose-900/50 dark:bg-rose-950/30'
          }`}
        >
          <div
            className={`text-xs font-semibold ${
              result.isConservative
                ? 'text-emerald-900 dark:text-emerald-300'
                : 'text-rose-800 dark:text-rose-300'
            }`}
          >
            {t('metricDiffLabel')}
          </div>
          <div
            data-testid="pathind-diff-value"
            className={`mt-1 font-mono text-2xl font-extrabold ${
              result.isConservative
                ? 'text-emerald-950 dark:text-emerald-100'
                : 'text-rose-950 dark:text-rose-100'
            }`}
          >
            {formatNum(result.exactLoopDiff, 6)}
          </div>
          <div
            className={`mt-1 text-[11px] ${
              result.isConservative
                ? 'text-emerald-900 dark:text-emerald-300'
                : 'text-rose-800 dark:text-rose-300'
            }`}
          >
            ∮_(C₁−C₂) F·dr ≈ {formatNum(result.approxLoopDiff, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('metricPotLabel')}
          </div>
          <div
            data-testid="pathind-pot-value"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100"
          >
            {result.potentialDiff !== null
              ? formatNum(result.potentialDiff, 6)
              : t('noPotentialLabel')}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            N_x − M_y = {formatNum(result.curlResidual, 1)}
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
            <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-900 dark:bg-teal-950 dark:text-teal-200">
              C₁ vs C₂(b)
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
            {/* Potential heatmap */}
            {mapViz.heatCells.map((hc) => (
              <rect
                key={hc.key}
                x={hc.x}
                y={hc.y}
                width={hc.width}
                height={hc.height}
                fill={hc.fill}
              />
            ))}

            {/* Vector field arrows */}
            {mapViz.arrows.map((a) => (
              <g key={a.key}>
                <line
                  x1={a.x1}
                  y1={a.y1}
                  x2={a.x2}
                  y2={a.y2}
                  stroke="#64748b"
                  strokeOpacity="0.6"
                  strokeWidth="1.2"
                />
                <circle cx={a.x2} cy={a.y2} r="1.5" fill="#475569" />
              </g>
            ))}

            {/* Path C1 (straight) */}
            <path
              d={mapViz.path1D}
              fill="none"
              stroke="#4338ca"
              strokeWidth="2.8"
              strokeDasharray="6 4"
            />

            {/* Path C2 (bowed) */}
            <path
              d={mapViz.path2D}
              fill="none"
              stroke="#d97706"
              strokeWidth="3"
            />

            {/* Endpoints A and B */}
            <circle
              cx={mapViz.ax}
              cy={mapViz.ay}
              r="6"
              fill="#0f766e"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
            <text
              x={mapViz.ax}
              y={roundSvg(Number(mapViz.ay) + 18)}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#0f766e"
            >
              A(0,0)
            </text>

            <circle
              cx={mapViz.bx}
              cy={mapViz.by}
              r="6"
              fill="#b91c1c"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
            <text
              x={mapViz.bx}
              y={roundSvg(Number(mapViz.by) - 10)}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#b91c1c"
            >
              B(2,2)
            </text>

            <text x="48" y="286" fontSize="10" fontWeight="700" fill="#4338ca">
              -- C₁ (düz)
            </text>
            <text x="150" y="286" fontSize="10" fontWeight="700" fill="#d97706">
              — C₂ (eğri, b={formatNum(bendB, 2)})
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('rightVizTitle')}
            </h3>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                result.isConservative
                  ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                  : 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200'
              }`}
            >
              {result.isConservative ? 'W₁(1) = W₂(1)' : 'W₁(1) ≠ W₂(1)'}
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
              x1={progressViz.leftX}
              y1={progressViz.zeroY}
              x2={progressViz.rightX}
              y2={progressViz.zeroY}
              stroke="#94a3b8"
              strokeWidth="1.1"
              strokeDasharray="4 3"
            />
            <line
              x1={progressViz.leftX}
              y1={progressViz.topY}
              x2={progressViz.leftX}
              y2={progressViz.bottomY}
              stroke="#64748b"
              strokeWidth="1.2"
            />

            {/* Gap highlight bar at t=1 when non-conservative */}
            {!result.isConservative && (
              <line
                x1={progressViz.rightX}
                y1={progressViz.end1Y}
                x2={progressViz.rightX}
                y2={progressViz.end2Y}
                stroke="#e11d48"
                strokeWidth="4"
              />
            )}

            {/* Cumulative work curves */}
            <path
              d={progressViz.p1Curve}
              fill="none"
              stroke="#4338ca"
              strokeWidth="2.5"
              strokeDasharray="6 3"
            />
            <path
              d={progressViz.p2Curve}
              fill="none"
              stroke="#d97706"
              strokeWidth="2.6"
            />

            <circle
              cx={progressViz.rightX}
              cy={progressViz.end1Y}
              r="4.5"
              fill="#4338ca"
              stroke="#ffffff"
              strokeWidth="1.4"
            />
            <circle
              cx={progressViz.rightX}
              cy={progressViz.end2Y}
              r="4.5"
              fill="#d97706"
              stroke="#ffffff"
              strokeWidth="1.4"
            />

            <text
              x="44"
              y={progressViz.topY}
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              {progressViz.yMaxLabel}
            </text>
            <text
              x="44"
              y={progressViz.bottomY}
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              {progressViz.yMinLabel}
            </text>
            <text x="58" y="18" fontSize="10" fontWeight="700" fill="#4338ca">
              -- W₁(t) (C₁)
            </text>
            <text x="165" y="18" fontSize="10" fontWeight="700" fill="#d97706">
              — W₂(t) (C₂)
            </text>
            <text x={progressViz.leftX} y="284" fontSize="10" fill="#475569">
              t = 0 (A)
            </text>
            <text
              x={progressViz.rightX}
              y="284"
              textAnchor="end"
              fontSize="10"
              fontWeight="700"
              fill="#0f172a"
            >
              t = 1 (B)
            </text>
          </svg>
        </div>
      </div>

      {/* 4-row Comparison Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <tr>
              <th className="px-3 py-2.5 font-bold">{t('tableColSeg')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColW1')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColW2')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColDiff')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {result.comparisonRows.map((row) => (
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
                  {formatNum(row.path1Work, 6)}
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.path2Work, 6)}
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.loopDiff, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
