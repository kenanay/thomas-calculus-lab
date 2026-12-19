'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { parseLocalizedNumber } from '@calculus/localization';
import {
  evaluateStokesBoundaryPoint,
  evaluateStokesSurfacePoint,
  evaluateStokesTheorem,
  getStokesModel,
  getStokesModels,
  getStokesUMax,
  type StokesModelId,
  type StokesOrientation
} from '@calculus/math-core';

function cleanZero(val: number): number {
  return Math.abs(val) < 1e-12 ? 0 : val;
}

function fmtNum(val: number, locale: string, digits = 6): string {
  const safe = cleanZero(val);
  const fixed = safe.toFixed(digits);
  return locale === 'tr' ? fixed.replace('.', ',') : fixed;
}

function roundSvg(val: number): string {
  return cleanZero(val).toFixed(2);
}

interface Pt2D {
  readonly sx: number;
  readonly sy: number;
}

function project3D(
  x: number,
  y: number,
  z: number,
  azimuthRad: number,
  cx: number,
  cy: number,
  scalePx: number,
  zCenter: number
): Pt2D {
  const elevRad = (28 * Math.PI) / 180;
  const ca = Math.cos(azimuthRad);
  const sa = Math.sin(azimuthRad);
  const ce = Math.cos(elevRad);
  const se = Math.sin(elevRad);

  const rx = x * ca - y * sa;
  const ry = x * sa + y * ca;
  const rz = z - zCenter;

  const sx = cx + rx * scalePx;
  const sy = cy - (rz * ce - ry * se) * scalePx;
  return { sx, sy };
}

export function StokesTheoremStudio() {
  const t = useTranslations('StokesTheoremLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';
  const models = getStokesModels();

  const [modelId, setModelId] = useState<StokesModelId>(
    'thomas-ex1-hemisphere-swirl'
  );
  const [scaleA, setScaleA] = useState<number>(1.0);
  const [scaleInput, setScaleInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [scaleError, setScaleError] = useState<string | null>(null);
  const [gridN, setGridN] = useState<number>(12);
  const [orientation, setOrientation] = useState<StokesOrientation>('ccw-up');
  const [probeUFrac, setProbeUFrac] = useState<number>(0.55);
  const [probeVFrac, setProbeVFrac] = useState<number>(0.2);
  const [azimuthDeg, setAzimuthDeg] = useState<number>(25);

  const spec = getStokesModel(modelId);
  const orientationSign: 1 | -1 = orientation === 'cw-down' ? -1 : 1;

  const result = useMemo(
    () =>
      evaluateStokesTheorem({
        modelId,
        scaleA,
        gridN,
        orientation,
        probeUFrac,
        probeVFrac
      }),
    [modelId, scaleA, gridN, orientation, probeUFrac, probeVFrac]
  );

  const handleScaleTextChange = (raw: string) => {
    setScaleInput(raw);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok || parsed.value < 0.5 || parsed.value > 2.5) {
      setScaleError(t('scaleError'));
      return;
    }
    setScaleError(null);
    setScaleA(parsed.value);
  };

  const handleScaleSliderChange = (nextVal: number) => {
    setScaleA(nextVal);
    setScaleError(null);
    setScaleInput(fmtNum(nextVal, locale, 2));
  };

  const handleReset = () => {
    setModelId('thomas-ex1-hemisphere-swirl');
    setScaleA(1.0);
    setScaleInput(locale === 'tr' ? '1,00' : '1.00');
    setScaleError(null);
    setGridN(12);
    setOrientation('ccw-up');
    setProbeUFrac(0.55);
    setProbeVFrac(0.2);
    setAzimuthDeg(25);
  };

  // Left SVG: 3D surface S + oriented boundary loop C + unit normal n + curl vector ∇×F
  const scene3d = useMemo(() => {
    const cx = 190;
    const cy = 158;
    const azRad = (azimuthDeg * Math.PI) / 180;
    const uMax = getStokesUMax(spec, scaleA);

    let radiusBound = Math.max(scaleA, 0.5);
    let zCenter = 0.45 * scaleA;
    if (modelId === 'thomas-ex2-paraboloid-cap') {
      radiusBound = Math.max(scaleA, scaleA * scaleA * 0.7);
      zCenter = 0.5 * scaleA * scaleA;
    } else if (modelId === 'thomas-ex3-tilted-plane-disk') {
      radiusBound = 1.45 * scaleA;
      zCenter = scaleA;
    } else {
      radiusBound = 1.2 * scaleA;
      zCenter = 0.45 * scaleA;
    }
    const scalePx = 98 / radiusBound;

    const uLines = 7;
    const vLines = 12;
    const vSamples = 36;
    const uSamples = 18;

    const uCurves: string[] = [];
    for (let i = 1; i <= uLines; i += 1) {
      const u = spec.uMin + (i / uLines) * (uMax - spec.uMin);
      const pts: string[] = [];
      for (let j = 0; j <= vSamples; j += 1) {
        const v = spec.vMin + (j / vSamples) * (spec.vMax - spec.vMin);
        const p = evaluateStokesSurfacePoint(
          modelId,
          u,
          v,
          scaleA,
          orientationSign
        );
        const proj = project3D(p.x, p.y, p.z, azRad, cx, cy, scalePx, zCenter);
        pts.push(`${roundSvg(proj.sx)},${roundSvg(proj.sy)}`);
      }
      uCurves.push(pts.join(' '));
    }

    const vCurves: string[] = [];
    for (let j = 0; j < vLines; j += 1) {
      const v = spec.vMin + (j / vLines) * (spec.vMax - spec.vMin);
      const pts: string[] = [];
      for (let i = 0; i <= uSamples; i += 1) {
        const u = spec.uMin + (i / uSamples) * (uMax - spec.uMin);
        const p = evaluateStokesSurfacePoint(
          modelId,
          u,
          v,
          scaleA,
          orientationSign
        );
        const proj = project3D(p.x, p.y, p.z, azRad, cx, cy, scalePx, zCenter);
        pts.push(`${roundSvg(proj.sx)},${roundSvg(proj.sy)}`);
      }
      vCurves.push(pts.join(' '));
    }

    // Boundary curve C = ∂S
    const boundarySamples = 48;
    const boundaryPts: string[] = [];
    for (let k = 0; k <= boundarySamples; k += 1) {
      const tAng = (k / boundarySamples) * 2 * Math.PI;
      const bp = evaluateStokesBoundaryPoint(
        modelId,
        tAng,
        scaleA,
        orientationSign
      );
      const proj = project3D(bp.x, bp.y, bp.z, azRad, cx, cy, scalePx, zCenter);
      boundaryPts.push(`${roundSvg(proj.sx)},${roundSvg(proj.sy)}`);
    }

    // Boundary tangent arrow at probeV
    const bp = result.probeBoundary;
    const bOrigin = project3D(
      bp.x,
      bp.y,
      bp.z,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );
    const tMag = Math.hypot(bp.tx, bp.ty, bp.tz);
    const tScale = tMag > 1e-9 ? (0.45 * radiusBound) / tMag : 0;
    const bTip = project3D(
      bp.x + bp.tx * tScale,
      bp.y + bp.ty * tScale,
      bp.z + bp.tz * tScale,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );

    // Surface probe point + unit normal n + curl vector ∇×F
    const ps = result.probeSurface;
    const sOrigin = project3D(
      ps.x,
      ps.y,
      ps.z,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );
    const vecLen = 0.42 * radiusBound;
    const nTip = project3D(
      ps.x + ps.unitNx * vecLen,
      ps.y + ps.unitNy * vecLen,
      ps.z + ps.unitNz * vecLen,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );
    const cMag = Math.hypot(ps.curlX, ps.curlY, ps.curlZ);
    const cScale = cMag > 1e-9 ? (0.48 * radiusBound) / cMag : 0;
    const cTip = project3D(
      ps.x + ps.curlX * cScale,
      ps.y + ps.curlY * cScale,
      ps.z + ps.curlZ * cScale,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );

    return {
      uCurves,
      vCurves,
      boundaryPoly: boundaryPts.join(' '),
      bOrigin,
      bTip,
      sOrigin,
      nTip,
      cTip
    };
  }, [
    azimuthDeg,
    modelId,
    orientationSign,
    result.probeBoundary,
    result.probeSurface,
    scaleA,
    spec
  ]);

  // Right SVG: Boundary integrand F·c'(t) along t in [0, 2pi]
  const boundaryChart = useMemo(() => {
    const padL = 44;
    const padR = 20;
    const padT = 26;
    const padB = 34;
    const w = 360;
    const h = 270;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const samples = 64;
    const pts: { t: number; val: number }[] = [];
    let minY = 0;
    let maxY = 0;
    for (let k = 0; k <= samples; k += 1) {
      const tAng = (k / samples) * 2 * Math.PI;
      const bp = evaluateStokesBoundaryPoint(
        modelId,
        tAng,
        scaleA,
        orientationSign
      );
      pts.push({ t: tAng, val: bp.dotTangent });
      minY = Math.min(minY, bp.dotTangent);
      maxY = Math.max(maxY, bp.dotTangent);
    }

    const span = Math.max(maxY - minY, 0.5);
    const yLo = minY - 0.15 * span;
    const yHi = maxY + 0.15 * span;

    const mapX = (tAng: number) => padL + (tAng / (2 * Math.PI)) * plotW;
    const mapY = (val: number) =>
      padT + ((yHi - val) / Math.max(yHi - yLo, 1e-6)) * plotH;

    const curve = pts
      .map((p) => `${roundSvg(mapX(p.t))},${roundSvg(mapY(p.val))}`)
      .join(' ');
    const zeroY = mapY(0);
    const probeX = mapX(result.probeBoundary.t);
    const probeY = mapY(result.probeBoundary.dotTangent);

    return {
      w,
      h,
      padL,
      padT,
      plotW,
      plotH,
      curve,
      zeroY,
      probeX,
      probeY,
      yLo,
      yHi
    };
  }, [modelId, orientationSign, result.probeBoundary, scaleA]);

  return (
    <section
      aria-labelledby="stokes-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
            {t('badge')}
          </span>
          <h2
            id="stokes-studio-heading"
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
          data-testid="stokes-reset"
          onClick={handleReset}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {t('resetButton')}
        </button>
      </div>

      {/* Model Selector */}
      <div className="mt-5">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-400">
          {t('modelSelectorLabel')}
        </p>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => {
            const active = m.id === modelId;
            return (
              <button
                key={m.id}
                type="button"
                data-testid={`stokes-model-${m.id}`}
                onClick={() => setModelId(m.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-violet-700 bg-violet-700 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <div className="text-xs font-bold">
                  {t(`models.${m.id}.name`)}
                </div>
                <div
                  className={`mt-1 text-[11px] leading-snug ${
                    active
                      ? 'text-violet-100'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t(`models.${m.id}.caption`)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Formula Bar */}
      <div className="mt-4 grid gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaSurfaceLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-slate-900 dark:text-slate-100">
            {spec.surfaceTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaFieldLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
            {spec.fieldTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaCurlLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-violet-800 dark:text-violet-300">
            {spec.curlTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaBoundaryLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-slate-800 dark:text-slate-200">
            {spec.boundaryTex}
          </code>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="stokes-scale-input"
              className="text-xs font-bold text-slate-800 dark:text-slate-200"
            >
              {t('scaleLabel')}
            </label>
            <input
              id="stokes-scale-input"
              type="text"
              inputMode="decimal"
              value={scaleInput}
              onChange={(e) => handleScaleTextChange(e.target.value)}
              aria-invalid={scaleError ? 'true' : 'false'}
              className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-right font-mono text-xs text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <input
            aria-label={t('scaleSliderLabel')}
            type="range"
            min={0.5}
            max={2.5}
            step={0.05}
            value={scaleA}
            onChange={(e) => handleScaleSliderChange(Number(e.target.value))}
            className="mt-3 w-full accent-violet-700"
          />
          {scaleError ? (
            <p
              role="alert"
              className="mt-1.5 text-[11px] font-semibold text-rose-700 dark:text-rose-400"
            >
              {scaleError}
            </p>
          ) : (
            <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
              {t('scaleHint')}
            </p>
          )}
        </div>

        {/* Right-Hand Rule Orientation */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            {t('orientationLabel')}
          </span>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              data-testid="stokes-orient-ccw-up"
              aria-pressed={orientation === 'ccw-up'}
              onClick={() => setOrientation('ccw-up')}
              className={`rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                orientation === 'ccw-up'
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t('orientCcwUp')}
            </button>
            <button
              type="button"
              data-testid="stokes-orient-cw-down"
              aria-pressed={orientation === 'cw-down'}
              onClick={() => setOrientation('cw-down')}
              className={`rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                orientation === 'cw-down'
                  ? 'border-rose-700 bg-rose-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t('orientCwDown')}
            </button>
          </div>
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-400">
            {t('orientationHint')}
          </p>
        </div>

        {/* Grid n */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center justify-between">
            <label
              htmlFor="stokes-grid-slider"
              className="text-xs font-bold text-slate-800 dark:text-slate-200"
            >
              {t('gridLabel')}
            </label>
            <span className="font-mono text-xs font-bold text-violet-800 dark:text-violet-300">
              n = {gridN}
            </span>
          </div>
          <input
            id="stokes-grid-slider"
            type="range"
            min={4}
            max={24}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-3 w-full accent-violet-700"
          />
          <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
            {t('gridHint', { cells: gridN * gridN, segs: result.boundarySegments })}
          </p>
        </div>

        {/* Probe & Azimuth */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor="stokes-probe-u"
              className="font-bold text-slate-800 dark:text-slate-200"
            >
              {t('probeULabel')}
            </label>
            <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
              {Math.round(probeUFrac * 100)}%
            </span>
          </div>
          <input
            id="stokes-probe-u"
            type="range"
            min={0.15}
            max={0.9}
            step={0.05}
            value={probeUFrac}
            onChange={(e) => setProbeUFrac(Number(e.target.value))}
            className="mt-1.5 w-full accent-amber-600"
          />

          <div className="mt-2 flex items-center justify-between text-xs">
            <label
              htmlFor="stokes-azimuth"
              className="font-bold text-slate-800 dark:text-slate-200"
            >
              {t('azimuthLabel')}
            </label>
            <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
              {azimuthDeg}°
            </span>
          </div>
          <input
            id="stokes-azimuth"
            type="range"
            min={-60}
            max={120}
            step={5}
            value={azimuthDeg}
            onChange={(e) => setAzimuthDeg(Number(e.target.value))}
            className="mt-1.5 w-full accent-indigo-600"
          />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            {t('kpiExact')}
          </div>
          <div
            data-testid="stokes-exact-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.exactValue, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-emerald-900 dark:text-emerald-200">
            {orientation === 'ccw-up' ? '+n / CCW' : '−n / CW'}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
            {t('kpiBoundary')}
          </div>
          <div
            data-testid="stokes-boundary-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.boundaryCirculation, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-amber-900 dark:text-amber-200">
            ∮_C F·dr (|Δ|={fmtNum(result.boundaryAbsError, locale, 6)})
          </div>
        </div>

        <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 dark:border-violet-900/50 dark:bg-violet-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-violet-800 dark:text-violet-300">
            {t('kpiSurface')}
          </div>
          <div
            data-testid="stokes-surface-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.surfaceCurlFlux, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-violet-900 dark:text-violet-200">
            ∬_S (∇×F)·n dσ
          </div>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/50 dark:bg-sky-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300">
            {t('kpiGap')}
          </div>
          <div
            data-testid="stokes-gap-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.stokesGap, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-sky-900 dark:text-sky-200">
            |LHS − RHS|
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
            {t('kpiSegments')}
          </div>
          <div
            data-testid="stokes-segments-count"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {result.boundarySegments}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
            {gridN}×{gridN} / m={result.boundarySegments}
          </div>
        </div>
      </div>

      {/* Visualizations */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <figure className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
          <figcaption className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-100">{t('svg3dTitle')}</span>
            <span className="text-[11px] text-slate-300">
              {t('svg3dLegend')}
            </span>
          </figcaption>
          <svg
            viewBox="0 0 380 280"
            role="img"
            aria-label={t('svg3dAria')}
            className="h-auto w-full"
          >
            <defs>
              <marker
                id="stokes-arrow-normal"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path
                  d="M 0 1 L 10 5 L 0 9 z"
                  fill={orientation === 'ccw-up' ? '#34d399' : '#fb7185'}
                />
              </marker>
              <marker
                id="stokes-arrow-curl"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#c084fc" />
              </marker>
              <marker
                id="stokes-arrow-boundary"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
              </marker>
            </defs>

            {scene3d.uCurves.map((pts, idx) => (
              <polyline
                key={`u-${idx}`}
                points={pts}
                fill="none"
                stroke="#334155"
                strokeWidth="1.1"
              />
            ))}
            {scene3d.vCurves.map((pts, idx) => (
              <polyline
                key={`v-${idx}`}
                points={pts}
                fill="none"
                stroke="#1e293b"
                strokeWidth="1.0"
              />
            ))}

            {/* Oriented boundary curve C */}
            <polyline
              points={scene3d.boundaryPoly}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.6"
            />
            <line
              x1={roundSvg(scene3d.bOrigin.sx)}
              y1={roundSvg(scene3d.bOrigin.sy)}
              x2={roundSvg(scene3d.bTip.sx)}
              y2={roundSvg(scene3d.bTip.sy)}
              stroke="#fbbf24"
              strokeWidth="2.6"
              markerEnd="url(#stokes-arrow-boundary)"
            />
            <text
              x={roundSvg(scene3d.bTip.sx + 5)}
              y={roundSvg(scene3d.bTip.sy)}
              fill="#fde68a"
              fontSize="11"
              fontWeight="bold"
            >
              dr
            </text>

            {/* Curl vector ∇×F */}
            <line
              x1={roundSvg(scene3d.sOrigin.sx)}
              y1={roundSvg(scene3d.sOrigin.sy)}
              x2={roundSvg(scene3d.cTip.sx)}
              y2={roundSvg(scene3d.cTip.sy)}
              stroke="#c084fc"
              strokeWidth="2.4"
              markerEnd="url(#stokes-arrow-curl)"
            />

            {/* Unit normal vector n */}
            <line
              x1={roundSvg(scene3d.sOrigin.sx)}
              y1={roundSvg(scene3d.sOrigin.sy)}
              x2={roundSvg(scene3d.nTip.sx)}
              y2={roundSvg(scene3d.nTip.sy)}
              stroke={orientation === 'ccw-up' ? '#34d399' : '#fb7185'}
              strokeWidth="2.4"
              markerEnd="url(#stokes-arrow-normal)"
            />

            <circle
              cx={roundSvg(scene3d.sOrigin.sx)}
              cy={roundSvg(scene3d.sOrigin.sy)}
              r="4"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="1.5"
            />

            <text
              x={roundSvg(scene3d.nTip.sx + 6)}
              y={roundSvg(scene3d.nTip.sy)}
              fill={orientation === 'ccw-up' ? '#6ee7b7' : '#fda4af'}
              fontSize="11"
              fontWeight="bold"
            >
              {orientation === 'ccw-up' ? '+n' : '−n'}
            </text>
            <text
              x={roundSvg(scene3d.cTip.sx + 6)}
              y={roundSvg(scene3d.cTip.sy)}
              fill="#d8b4fe"
              fontSize="11"
              fontWeight="bold"
            >
              ∇×F
            </text>
          </svg>
        </figure>

        <figure className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
          <figcaption className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-100">
              {t('svgBoundaryTitle')}
            </span>
            <span className="text-[11px] text-slate-300">
              {t('svgBoundaryLegend')}
            </span>
          </figcaption>
          <svg
            viewBox={`0 0 ${boundaryChart.w} ${boundaryChart.h}`}
            role="img"
            aria-label={t('svgBoundaryAria')}
            className="h-auto w-full"
          >
            <rect
              x={boundaryChart.padL}
              y={boundaryChart.padT}
              width={boundaryChart.plotW}
              height={boundaryChart.plotH}
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="1"
            />
            <line
              x1={boundaryChart.padL}
              y1={roundSvg(boundaryChart.zeroY)}
              x2={boundaryChart.padL + boundaryChart.plotW}
              y2={roundSvg(boundaryChart.zeroY)}
              stroke="#64748b"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1={roundSvg(boundaryChart.probeX)}
              y1={boundaryChart.padT}
              x2={roundSvg(boundaryChart.probeX)}
              y2={boundaryChart.padT + boundaryChart.plotH}
              stroke="#c084fc"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <polyline
              points={boundaryChart.curve}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.4"
            />
            <circle
              cx={roundSvg(boundaryChart.probeX)}
              cy={roundSvg(boundaryChart.probeY)}
              r="4.5"
              fill="#fbbf24"
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <text
              x={boundaryChart.padL - 6}
              y={boundaryChart.padT + 8}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="9"
            >
              {fmtNum(boundaryChart.yHi, locale, 1)}
            </text>
            <text
              x={boundaryChart.padL - 6}
              y={boundaryChart.padT + boundaryChart.plotH}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="9"
            >
              {fmtNum(boundaryChart.yLo, locale, 1)}
            </text>
            <text
              x={boundaryChart.padL + boundaryChart.plotW / 2}
              y={boundaryChart.h - 8}
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="10"
            >
              t ∈ [0, 2π] (C = ∂S)
            </text>
          </svg>
        </figure>
      </div>

      {/* Live Probe Telemetry */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40">
        <div className="font-bold text-slate-900 dark:text-slate-100">
          {t('probeReadoutTitle')}
        </div>
        <div className="mt-2 grid gap-2 font-mono text-[11px] sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">∇×F = </span>
            <span className="text-violet-700 dark:text-violet-300">
              ({fmtNum(result.probeSurface.curlX, locale, 3)},{' '}
              {fmtNum(result.probeSurface.curlY, locale, 3)},{' '}
              {fmtNum(result.probeSurface.curlZ, locale, 3)})
            </span>
          </div>
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">n = </span>
            <span className="text-emerald-700 dark:text-emerald-300">
              ({fmtNum(result.probeSurface.unitNx, locale, 3)},{' '}
              {fmtNum(result.probeSurface.unitNy, locale, 3)},{' '}
              {fmtNum(result.probeSurface.unitNz, locale, 3)})
            </span>
          </div>
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">
              (∇×F)·n ={' '}
            </span>
            <span className="font-bold text-violet-800 dark:text-violet-300">
              {fmtNum(result.probeSurface.localCurlNormal, locale, 4)}
            </span>
          </div>
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">
              F·c&apos;(t) ={' '}
            </span>
            <span className="font-bold text-amber-700 dark:text-amber-300">
              {fmtNum(result.probeBoundary.dotTangent, locale, 4)}
            </span>
          </div>
        </div>
      </div>

      {/* Convergence Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full border-collapse text-left text-xs">
          <caption className="bg-slate-50 px-4 py-2.5 text-left font-bold text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
            {t('convergenceTitle')}
          </caption>
          <thead className="bg-slate-100/80 text-[11px] uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="px-4 py-2.5">{t('colGrid')}</th>
              <th className="px-4 py-2.5">{t('colBoundary')}</th>
              <th className="px-4 py-2.5">{t('colSurface')}</th>
              <th className="px-4 py-2.5">{t('colGap')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
            {result.convergenceRows.map((row) => (
              <tr
                key={row.gridN}
                className="bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <td className="px-4 py-2 font-bold">
                  {row.gridN}×{row.gridN} (m={row.boundarySegments})
                </td>
                <td className="px-4 py-2">
                  {fmtNum(row.boundaryCirculation, locale, 6)}
                </td>
                <td className="px-4 py-2">
                  {fmtNum(row.surfaceCurlFlux, locale, 6)}
                </td>
                <td className="px-4 py-2 text-violet-800 dark:text-violet-300">
                  {fmtNum(row.stokesGap, locale, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
