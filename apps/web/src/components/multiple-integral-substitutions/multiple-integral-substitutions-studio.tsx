'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateMultiSubTransform,
  evaluateMultipleIntegralSubstitution,
  getMultiSubModel,
  getMultiSubModels,
  type MultiSubModelId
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

export function MultipleIntegralSubstitutionsStudio() {
  const t = useTranslations('MultipleIntegralSubstitutionsLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getMultiSubModels(), []);
  const [modelId, setModelId] = useState<MultiSubModelId>(
    'thomas-ex1-linear-parallelogram'
  );
  const [warpK, setWarpK] = useState<number>(1.0);
  const [warpInput, setWarpInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [gridN, setGridN] = useState<number>(10);
  const [probeUFrac, setProbeUFrac] = useState<number>(0.5);
  const [probeVFrac, setProbeVFrac] = useState<number>(0.5);
  const [inputError, setInputError] = useState<string | null>(null);

  const spec = useMemo(() => getMultiSubModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const result = useMemo(
    () =>
      evaluateMultipleIntegralSubstitution({
        modelId,
        warpK,
        gridN,
        probeUFrac,
        probeVFrac
      }),
    [modelId, warpK, gridN, probeUFrac, probeVFrac]
  );

  const handleSelectModel = (nextId: MultiSubModelId) => {
    setModelId(nextId);
    setWarpK(1.0);
    setWarpInput(locale === 'tr' ? '1,00' : '1.00');
    setGridN(10);
    setProbeUFrac(0.5);
    setProbeVFrac(0.5);
    setInputError(null);
  };

  const handleReset = () => {
    setWarpK(1.0);
    setWarpInput(locale === 'tr' ? '1,00' : '1.00');
    setGridN(10);
    setProbeUFrac(0.5);
    setProbeVFrac(0.5);
    setInputError(null);
  };

  const handleWarpInputChange = (raw: string) => {
    setWarpInput(raw);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok || parsed.value < 0.25 || parsed.value > 2.0) {
      setInputError(t('invalidWarpRange'));
      return;
    }
    setInputError(null);
    setWarpK(parsed.value);
  };

  const handleWarpSliderChange = (nextVal: number) => {
    setWarpK(nextVal);
    setWarpInput(formatNum(nextVal, 2));
    setInputError(null);
  };

  const vizData = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 44;
    const padR = 22;
    const padT = 22;
    const padB = 34;

    const uSpan = spec.uMax - spec.uMin;
    const vSpan = spec.vMax - spec.vMin;
    const lines = 8;
    const samples = 28;

    const mapU = (u: number) =>
      padL + ((u - spec.uMin) / uSpan) * (w - padL - padR);
    const mapV = (v: number) =>
      padT + ((spec.vMax - v) / vSpan) * (h - padT - padB);

    // Left (u, v) grid lines
    const uvVertLines: {readonly key: string; readonly x: string}[] = [];
    const uvHorizLines: {readonly key: string; readonly y: string}[] = [];
    for (let i = 0; i <= lines; i += 1) {
      const f = i / lines;
      uvVertLines.push({
        key: `u-${i}`,
        x: roundSvg(mapU(spec.uMin + f * uSpan))
      });
      uvHorizLines.push({
        key: `v-${i}`,
        y: roundSvg(mapV(spec.vMin + f * vSpan))
      });
    }

    // Probe patch in (u, v): +/- 0.08 fraction
    const halfF = 0.075;
    const u0 = spec.uMin + Math.max(0, probeUFrac - halfF) * uSpan;
    const u1 = spec.uMin + Math.min(1, probeUFrac + halfF) * uSpan;
    const v0 = spec.vMin + Math.max(0, probeVFrac - halfF) * vSpan;
    const v1 = spec.vMin + Math.min(1, probeVFrac + halfF) * vSpan;

    const uvPatchRect = {
      x: roundSvg(mapU(u0)),
      y: roundSvg(mapV(v1)),
      width: roundSvg(Math.max(2, mapU(u1) - mapU(u0))),
      height: roundSvg(Math.max(2, mapV(v0) - mapV(v1)))
    };

    // Sample warped (x, y) coordinates to find tight bounding box
    const uConstRaw: [number, number][][] = [];
    const vConstRaw: [number, number][][] = [];
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    const trackPt = (x: number, y: number) => {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    };

    for (let i = 0; i <= lines; i += 1) {
      const uVal = spec.uMin + (i / lines) * uSpan;
      const curve: [number, number][] = [];
      for (let s = 0; s <= samples; s += 1) {
        const vVal = spec.vMin + (s / samples) * vSpan;
        const p = evaluateMultiSubTransform(modelId, uVal, vVal, warpK);
        trackPt(p.x, p.y);
        curve.push([p.x, p.y]);
      }
      uConstRaw.push(curve);
    }

    for (let j = 0; j <= lines; j += 1) {
      const vVal = spec.vMin + (j / lines) * vSpan;
      const curve: [number, number][] = [];
      for (let s = 0; s <= samples; s += 1) {
        const uVal = spec.uMin + (s / samples) * uSpan;
        const p = evaluateMultiSubTransform(modelId, uVal, vVal, warpK);
        trackPt(p.x, p.y);
        curve.push([p.x, p.y]);
      }
      vConstRaw.push(curve);
    }

    const padX = Math.max(0.25, (maxX - minX) * 0.12);
    const padY = Math.max(0.25, (maxY - minY) * 0.12);
    const xLo = minX - padX;
    const xHi = maxX + padX;
    const yLo = minY - padY;
    const yHi = maxY + padY;

    const mapX = (x: number) =>
      padL + ((x - xLo) / (xHi - xLo)) * (w - padL - padR);
    const mapY = (y: number) =>
      padT + ((yHi - y) / (yHi - yLo)) * (h - padT - padB);

    const toPath = (pts: readonly [number, number][]) =>
      pts
        .map(
          ([xv, yv], idx) =>
            `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapX(xv))} ${roundSvg(mapY(yv))}`
        )
        .join(' ');

    const uConstPaths = uConstRaw.map((pts, idx) => ({
      key: `wu-${idx}`,
      d: toPath(pts)
    }));
    const vConstPaths = vConstRaw.map((pts, idx) => ({
      key: `wv-${idx}`,
      d: toPath(pts)
    }));

    // Warped probe patch boundary (6 samples per edge)
    const patchPts: [number, number][] = [];
    for (let s = 0; s <= 6; s += 1) {
      const f = s / 6;
      const p = evaluateMultiSubTransform(modelId, u0 + f * (u1 - u0), v0, warpK);
      patchPts.push([p.x, p.y]);
    }
    for (let s = 1; s <= 6; s += 1) {
      const f = s / 6;
      const p = evaluateMultiSubTransform(modelId, u1, v0 + f * (v1 - v0), warpK);
      patchPts.push([p.x, p.y]);
    }
    for (let s = 1; s <= 6; s += 1) {
      const f = s / 6;
      const p = evaluateMultiSubTransform(modelId, u1 - f * (u1 - u0), v1, warpK);
      patchPts.push([p.x, p.y]);
    }
    for (let s = 1; s < 6; s += 1) {
      const f = s / 6;
      const p = evaluateMultiSubTransform(modelId, u0, v1 - f * (v1 - v0), warpK);
      patchPts.push([p.x, p.y]);
    }
    const warpedPatchPath = `${toPath(patchPts)} Z`;

    return {
      uvVertLines,
      uvHorizLines,
      uvPatchRect,
      uvProbeCx: roundSvg(mapU(result.probe.u)),
      uvProbeCy: roundSvg(mapV(result.probe.v)),
      uConstPaths,
      vConstPaths,
      warpedPatchPath,
      xyProbeCx: roundSvg(mapX(result.probe.x)),
      xyProbeCy: roundSvg(mapY(result.probe.y)),
      xZeroInBounds: xLo <= 0 && xHi >= 0,
      yZeroInBounds: yLo <= 0 && yHi >= 0,
      xZeroPx: roundSvg(mapX(0)),
      yZeroPy: roundSvg(mapY(0)),
      xRangeLabel: `[${minX.toFixed(1)}, ${maxX.toFixed(1)}]`,
      yRangeLabel: `[${minY.toFixed(1)}, ${maxY.toFixed(1)}]`
    };
  }, [modelId, spec, warpK, probeUFrac, probeVFrac, result]);

  return (
    <section
      aria-labelledby="multi-sub-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="multi-sub-studio-heading"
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
          data-testid="multisub-reset"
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
                data-testid={`multisub-model-${m.id}`}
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
          <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
            {t('mapFormulaLabel')}
          </div>
          <MathBlock tex={spec.mapTex} ariaLabel="Coordinate transformation formula" />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
            {t('jacobianFormulaLabel')}
          </div>
          <MathBlock tex={spec.jacobianTex} ariaLabel="Jacobian determinant formula" />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            {t('integrandFormulaLabel')}
          </div>
          <MathBlock tex={spec.integrandTex} ariaLabel="Integrand formula" />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="multisub-warp-slider">{t('warpSliderLabel')}</label>
            <span className="font-mono font-bold text-teal-800 dark:text-teal-300">
              k = {formatNum(warpK, 2)}
            </span>
          </div>
          <input
            id="multisub-warp-slider"
            type="range"
            min={0.25}
            max={2}
            step={0.05}
            value={warpK}
            onChange={(e) => handleWarpSliderChange(Number(e.target.value))}
            className="mt-2 w-full accent-teal-800"
          />
          <div className="mt-2 flex items-center gap-2">
            <label
              htmlFor="multisub-warp-input"
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {t('warpInputLabel')}
            </label>
            <input
              id="multisub-warp-input"
              type="text"
              inputMode="decimal"
              value={warpInput}
              onChange={(e) => handleWarpInputChange(e.target.value)}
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
            <label htmlFor="multisub-grid-slider">{t('gridSliderLabel')}</label>
            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
              n = {gridN} ({gridN * gridN})
            </span>
          </div>
          <input
            id="multisub-grid-slider"
            type="range"
            min={4}
            max={24}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-700"
          />
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
            Area(G) = {formatNum(result.uvDomainArea, 3)} → Area(R) ={' '}
            {formatNum(result.mappedRegionArea, 3)} (×
            {formatNum(result.areaStretchRatio, 2)})
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="multisub-probe-u">{t('probeULabel')}</label>
            <span className="font-mono text-amber-800 dark:text-amber-300">
              u₀ = {formatNum(result.probe.u, 2)}
            </span>
          </div>
          <input
            id="multisub-probe-u"
            type="range"
            min={0.1}
            max={0.9}
            step={0.05}
            value={probeUFrac}
            onChange={(e) => setProbeUFrac(Number(e.target.value))}
            className="mt-1 w-full accent-amber-700"
          />
          <div className="mt-2 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="multisub-probe-v">{t('probeVLabel')}</label>
            <span className="font-mono text-amber-800 dark:text-amber-300">
              v₀ = {formatNum(result.probe.v, 2)}
            </span>
          </div>
          <input
            id="multisub-probe-v"
            type="range"
            min={0.1}
            max={0.9}
            step={0.05}
            value={probeVFrac}
            onChange={(e) => setProbeVFrac(Number(e.target.value))}
            className="mt-1 w-full accent-amber-700"
          />
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t('metricExactLabel')}
          </div>
          <div
            data-testid="multisub-exact-value"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100"
          >
            {formatNum(result.exactIntegral, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {t('metricExactHint')}
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            {t('metricWithJLabel')}
          </div>
          <div
            data-testid="multisub-withj-value"
            className="mt-1 font-mono text-2xl font-extrabold text-indigo-950 dark:text-indigo-100"
          >
            {formatNum(result.withJacobianSum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-indigo-800 dark:text-indigo-300">
            |Δ| = {formatNum(result.withJacobianAbsError, 6)} (
            {formatNum(result.withJacobianRelErrorPct, 2)}%)
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-900/50 dark:bg-rose-950/30">
          <div className="text-xs font-semibold text-rose-800 dark:text-rose-300">
            {t('metricOmitJLabel')}
          </div>
          <div
            data-testid="multisub-omitj-value"
            className="mt-1 font-mono text-2xl font-extrabold text-rose-950 dark:text-rose-100"
          >
            {formatNum(result.omitJacobianSum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-rose-800 dark:text-rose-300">
            {t('metricOmitJHint', {
              err: formatNum(result.omitJacobianAbsError, 4)
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="text-xs font-semibold text-amber-900 dark:text-amber-200">
            {t('metricJacobianLabel')}
          </div>
          <div
            data-testid="multisub-jacobian-value"
            className="mt-1 font-mono text-2xl font-extrabold text-amber-950 dark:text-amber-100"
          >
            {formatNum(result.probe.absJ, 4)}
          </div>
          <div className="mt-1 font-mono text-[11px] text-amber-900 dark:text-amber-200">
            [{formatNum(result.probe.xu, 2)}, {formatNum(result.probe.xv, 2)};{' '}
            {formatNum(result.probe.yu, 2)}, {formatNum(result.probe.yv, 2)}]
          </div>
        </div>
      </div>

      {/* Dual Synchronized SVG: (u, v) Unwarped Grid -> (x, y) Warped Grid */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('leftVizTitle')}
            </h3>
            <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-900 dark:bg-teal-950 dark:text-teal-200">
              G (u, v)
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
            {/* Unwarped grid */}
            {vizData.uvVertLines.map((ln) => (
              <line
                key={ln.key}
                x1={ln.x}
                y1="22"
                x2={ln.x}
                y2="266"
                stroke="#0d9488"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            ))}
            {vizData.uvHorizLines.map((ln) => (
              <line
                key={ln.key}
                x1="44"
                y1={ln.y}
                x2="358"
                y2={ln.y}
                stroke="#4f46e5"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            ))}

            {/* Probe patch in G */}
            <rect
              x={vizData.uvPatchRect.x}
              y={vizData.uvPatchRect.y}
              width={vizData.uvPatchRect.width}
              height={vizData.uvPatchRect.height}
              fill="rgba(217, 119, 6, 0.35)"
              stroke="#b45309"
              strokeWidth="2"
            />
            <circle
              cx={vizData.uvProbeCx}
              cy={vizData.uvProbeCy}
              r="4.5"
              fill="#b45309"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            <text
              x="44"
              y="286"
              fontSize="10"
              fontWeight="700"
              fill="#0f766e"
            >
              u ∈ [{formatNum(spec.uMin, 1)}, {formatNum(spec.uMax, 1)}]
            </text>
            <text
              x="358"
              y="286"
              textAnchor="end"
              fontSize="10"
              fontWeight="700"
              fill="#4338ca"
            >
              v ∈ [{formatNum(spec.vMin, 1)}, {formatNum(spec.vMax, 2)}]
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('rightVizTitle')}
            </h3>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
              |J| = {formatNum(result.probe.absJ, 3)}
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
            {/* Optional coordinate axes */}
            {vizData.xZeroInBounds && (
              <line
                x1={vizData.xZeroPx}
                y1="18"
                x2={vizData.xZeroPx}
                y2="268"
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
            )}
            {vizData.yZeroInBounds && (
              <line
                x1="40"
                y1={vizData.yZeroPy}
                x2="362"
                y2={vizData.yZeroPy}
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
            )}

            {/* Warped u=const curves */}
            {vizData.uConstPaths.map((c) => (
              <path
                key={c.key}
                d={c.d}
                fill="none"
                stroke="#0d9488"
                strokeOpacity="0.65"
                strokeWidth="1.4"
              />
            ))}

            {/* Warped v=const curves */}
            {vizData.vConstPaths.map((c) => (
              <path
                key={c.key}
                d={c.d}
                fill="none"
                stroke="#4f46e5"
                strokeOpacity="0.65"
                strokeWidth="1.4"
              />
            ))}

            {/* Warped probe patch T(Δu × Δv) */}
            <path
              d={vizData.warpedPatchPath}
              fill="rgba(217, 119, 6, 0.40)"
              stroke="#b45309"
              strokeWidth="2"
            />
            <circle
              cx={vizData.xyProbeCx}
              cy={vizData.xyProbeCy}
              r="4.5"
              fill="#b45309"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            <text
              x="44"
              y="286"
              fontSize="10"
              fontWeight="700"
              fill="#475569"
            >
              x ∈ {vizData.xRangeLabel}
            </text>
            <text
              x="358"
              y="286"
              textAnchor="end"
              fontSize="10"
              fontWeight="700"
              fill="#475569"
            >
              y ∈ {vizData.yRangeLabel}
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
              <th className="px-3 py-2.5 font-bold">{t('tableColWithJ')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColOmitJ')}</th>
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
                <td className="px-3 py-2 font-mono">
                  n = {row.gridN} ({row.cells})
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.withJacobianSum, 6)}{' '}
                  <span className="text-indigo-800 dark:text-indigo-300">
                    (|Δ|={formatNum(row.withJacobianErr, 6)})
                  </span>
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.omitJacobianSum, 6)}{' '}
                  <span className="text-rose-700 dark:text-rose-300">
                    (|Δ|={formatNum(row.omitJacobianErr, 6)})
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
