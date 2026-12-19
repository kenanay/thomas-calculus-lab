'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { parseLocalizedNumber } from '@calculus/localization';
import {
  evaluateSurfaceIntegralPoint,
  evaluateSurfaceIntegrals,
  getSurfIntModel,
  getSurfIntModels,
  getSurfIntUMax,
  type SurfIntModelId,
  type SurfIntOrientation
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

export function SurfaceIntegralsStudio() {
  const t = useTranslations('SurfaceIntegralsLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';
  const models = getSurfIntModels();

  const [modelId, setModelId] = useState<SurfIntModelId>(
    'thomas-ex1-cone-scalar'
  );
  const [scaleA, setScaleA] = useState<number>(1.0);
  const [scaleInput, setScaleInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [scaleError, setScaleError] = useState<string | null>(null);
  const [gridN, setGridN] = useState<number>(12);
  const [orientation, setOrientation] = useState<SurfIntOrientation>('outward');
  const [probeUFrac, setProbeUFrac] = useState<number>(0.55);
  const [probeVFrac, setProbeVFrac] = useState<number>(0.2);
  const [azimuthDeg, setAzimuthDeg] = useState<number>(25);

  const spec = getSurfIntModel(modelId);
  const orientationSign: 1 | -1 = orientation === 'inward' ? -1 : 1;

  const result = useMemo(
    () =>
      evaluateSurfaceIntegrals({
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
    setModelId('thomas-ex1-cone-scalar');
    setScaleA(1.0);
    setScaleInput(locale === 'tr' ? '1,00' : '1.00');
    setScaleError(null);
    setGridN(12);
    setOrientation('outward');
    setProbeUFrac(0.55);
    setProbeVFrac(0.2);
    setAzimuthDeg(25);
  };

  // Left SVG: 3D isometric parametric surface wireframe + probe patch + unit normal n + field vector F
  const surface3dGeom = useMemo(() => {
    const cx = 190;
    const cy = 158;
    const azRad = (azimuthDeg * Math.PI) / 180;
    const uMax = getSurfIntUMax(spec, scaleA);

    let radiusBound = Math.max(scaleA, 0.5);
    let zCenter = 0.5 * scaleA;
    if (modelId === 'thomas-ex2-paraboloid-flux') {
      radiusBound = Math.max(scaleA, scaleA * scaleA * 0.7);
      zCenter = 0.5 * scaleA * scaleA;
    } else if (modelId === 'ai-cfd-cylinder-flux') {
      radiusBound = 1.45 * scaleA;
      zCenter = scaleA;
    } else if (modelId === 'thomas-ex3-hemisphere-radial') {
      radiusBound = 1.15 * scaleA;
      zCenter = 0.42 * scaleA;
    } else {
      radiusBound = 1.2 * scaleA;
      zCenter = 0.5 * scaleA;
    }
    const scalePx = 100 / radiusBound;

    const uLines = 8;
    const vLines = 12;
    const vSamples = 36;
    const uSamples = 20;

    const uCurves: string[] = [];
    for (let i = 1; i <= uLines; i += 1) {
      const u = spec.uMin + (i / uLines) * (uMax - spec.uMin);
      const pts: string[] = [];
      for (let j = 0; j <= vSamples; j += 1) {
        const v = spec.vMin + (j / vSamples) * (spec.vMax - spec.vMin);
        const p = evaluateSurfaceIntegralPoint(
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
        const p = evaluateSurfaceIntegralPoint(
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

    const pr = result.probe;
    const pOrigin = project3D(
      pr.x,
      pr.y,
      pr.z,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );

    const vecLen = 0.42 * radiusBound;
    const nTip = project3D(
      pr.x + pr.unitNx * vecLen,
      pr.y + pr.unitNy * vecLen,
      pr.z + pr.unitNz * vecLen,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );

    const fMag = Math.hypot(pr.fx, pr.fy, pr.fz);
    const fScale = fMag > 1e-9 ? (0.48 * radiusBound) / fMag : 0;
    const fTip = project3D(
      pr.x + pr.fx * fScale,
      pr.y + pr.fy * fScale,
      pr.z + pr.fz * fScale,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );

    // Highlighted surface element patch around probe (du, dv)
    const duPatch = (uMax - spec.uMin) / Math.max(gridN, 6);
    const dvPatch = (spec.vMax - spec.vMin) / Math.max(gridN, 6);
    const u0 = Math.max(spec.uMin, pr.u - 0.5 * duPatch);
    const u1 = Math.min(uMax, pr.u + 0.5 * duPatch);
    const v0 = pr.v - 0.5 * dvPatch;
    const v1 = pr.v + 0.5 * dvPatch;

    const patchCorners = [
      evaluateSurfaceIntegralPoint(modelId, u0, v0, scaleA, orientationSign),
      evaluateSurfaceIntegralPoint(modelId, u1, v0, scaleA, orientationSign),
      evaluateSurfaceIntegralPoint(modelId, u1, v1, scaleA, orientationSign),
      evaluateSurfaceIntegralPoint(modelId, u0, v1, scaleA, orientationSign)
    ].map((pt) => {
      const prj = project3D(pt.x, pt.y, pt.z, azRad, cx, cy, scalePx, zCenter);
      return `${roundSvg(prj.sx)},${roundSvg(prj.sy)}`;
    });

    const axisLen = 1.12 * radiusBound;
    const oAxis = project3D(0, 0, 0, azRad, cx, cy, scalePx, zCenter);
    const xAxis = project3D(axisLen, 0, 0, azRad, cx, cy, scalePx, zCenter);
    const yAxis = project3D(0, axisLen, 0, azRad, cx, cy, scalePx, zCenter);
    const zAxis = project3D(0, 0, axisLen, azRad, cx, cy, scalePx, zCenter);

    return {
      uCurves,
      vCurves,
      pOrigin,
      nTip,
      fTip,
      patchPoly: patchCorners.join(' '),
      oAxis,
      xAxis,
      yAxis,
      zAxis
    };
  }, [azimuthDeg, gridN, modelId, orientationSign, result.probe, scaleA, spec]);

  // Right SVG: Flux integrand F·N(u) & Scalar integrand G||N||(u) profile along u
  const profileGeom = useMemo(() => {
    const padL = 44;
    const padR = 20;
    const padT = 26;
    const padB = 34;
    const w = 360;
    const h = 270;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const uMax = getSurfIntUMax(spec, scaleA);
    const samples = 48;
    const vFixed = result.probe.v;

    const rows: { u: number; scalarInt: number; fluxInt: number }[] = [];
    let minY = 0;
    let maxY = 0;
    for (let i = 0; i <= samples; i += 1) {
      const u = spec.uMin + (i / samples) * (uMax - spec.uMin);
      const pt = evaluateSurfaceIntegralPoint(
        modelId,
        u,
        vFixed,
        scaleA,
        orientationSign
      );
      const scalarInt = pt.scalarVal * pt.normalMag;
      const fluxInt = pt.fluxDensity;
      rows.push({ u, scalarInt, fluxInt });
      minY = Math.min(minY, scalarInt, fluxInt);
      maxY = Math.max(maxY, scalarInt, fluxInt);
    }

    const span = Math.max(maxY - minY, 0.5);
    const yLo = minY - 0.12 * span;
    const yHi = maxY + 0.12 * span;

    const mapX = (u: number) =>
      padL + ((u - spec.uMin) / Math.max(uMax - spec.uMin, 1e-6)) * plotW;
    const mapY = (val: number) =>
      padT + ((yHi - val) / Math.max(yHi - yLo, 1e-6)) * plotH;

    const scalarPts = rows
      .map((r) => `${roundSvg(mapX(r.u))},${roundSvg(mapY(r.scalarInt))}`)
      .join(' ');
    const fluxPts = rows
      .map((r) => `${roundSvg(mapX(r.u))},${roundSvg(mapY(r.fluxInt))}`)
      .join(' ');

    const zeroY = mapY(0);
    const probeX = mapX(result.probe.u);
    const probeScalarY = mapY(result.probe.scalarVal * result.probe.normalMag);
    const probeFluxY = mapY(result.probe.fluxDensity);

    return {
      w,
      h,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      zeroY,
      scalarPts,
      fluxPts,
      probeX,
      probeScalarY,
      probeFluxY,
      yLo,
      yHi
    };
  }, [modelId, orientationSign, result.probe, scaleA, spec]);

  return (
    <section
      aria-labelledby="surfint-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="surfint-studio-heading"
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
          data-testid="surfint-reset"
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
                data-testid={`surfint-model-${m.id}`}
                onClick={() => setModelId(m.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-sky-700 bg-sky-700 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <div className="text-xs font-bold">
                  {t(`models.${m.id}.name`)}
                </div>
                <div
                  className={`mt-1 text-[11px] leading-snug ${
                    active
                      ? 'text-sky-100'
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

      {/* Active Model Formula Bar */}
      <div className="mt-4 grid gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaParamLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-slate-900 dark:text-slate-100">
            {spec.paramTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaScalarLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
            {spec.scalarFieldTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaVectorLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-sky-800 dark:text-sky-300">
            {spec.vectorFieldTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaDomainLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-slate-800 dark:text-slate-200">
            {spec.domainTex}
          </code>
        </div>
      </div>

      {/* Controls Grid */}
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Scale a */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="surfint-scale-input"
              className="text-xs font-bold text-slate-800 dark:text-slate-200"
            >
              {t('scaleLabel')}
            </label>
            <input
              id="surfint-scale-input"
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
            className="mt-3 w-full accent-sky-700"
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

        {/* Orientation Toggle */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            {t('orientationLabel')}
          </span>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              data-testid="surfint-orient-outward"
              aria-pressed={orientation === 'outward'}
              onClick={() => setOrientation('outward')}
              className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                orientation === 'outward'
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t('orientOutward')}
            </button>
            <button
              type="button"
              data-testid="surfint-orient-inward"
              aria-pressed={orientation === 'inward'}
              onClick={() => setOrientation('inward')}
              className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                orientation === 'inward'
                  ? 'border-rose-700 bg-rose-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t('orientInward')}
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
              htmlFor="surfint-grid-slider"
              className="text-xs font-bold text-slate-800 dark:text-slate-200"
            >
              {t('gridLabel')}
            </label>
            <span className="font-mono text-xs font-bold text-sky-800 dark:text-sky-300">
              n = {gridN}
            </span>
          </div>
          <input
            id="surfint-grid-slider"
            type="range"
            min={4}
            max={24}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-3 w-full accent-sky-700"
          />
          <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
            {t('gridHint', { cells: result.cellCount })}
          </p>
        </div>

        {/* Probe & Azimuth */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor="surfint-probe-u"
              className="font-bold text-slate-800 dark:text-slate-200"
            >
              {t('probeULabel')}
            </label>
            <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
              {Math.round(probeUFrac * 100)}%
            </span>
          </div>
          <input
            id="surfint-probe-u"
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
              htmlFor="surfint-azimuth"
              className="font-bold text-slate-800 dark:text-slate-200"
            >
              {t('azimuthLabel')}
            </label>
            <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
              {azimuthDeg}°
            </span>
          </div>
          <input
            id="surfint-azimuth"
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
            {t('kpiExactScalar')}
          </div>
          <div
            data-testid="surfint-exact-scalar"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.exactScalar, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-emerald-900 dark:text-emerald-200">
            ∬_S G dσ
          </div>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-900/50 dark:bg-teal-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-teal-800 dark:text-teal-300">
            {t('kpiNumScalar')}
          </div>
          <div
            data-testid="surfint-num-scalar"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.numericalScalar, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-teal-900 dark:text-teal-200">
            |Δ| = {fmtNum(result.scalarAbsError, locale, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/50 dark:bg-sky-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300">
            {t('kpiExactFlux')}
          </div>
          <div
            data-testid="surfint-exact-flux"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.exactFlux, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-sky-900 dark:text-sky-200">
            ∬_S F·n dσ ({orientation === 'outward' ? '+n' : '−n'})
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-indigo-800 dark:text-indigo-300">
            {t('kpiNumFlux')}
          </div>
          <div
            data-testid="surfint-num-flux"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.numericalFlux, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-indigo-900 dark:text-indigo-200">
            |Δ| = {fmtNum(result.fluxAbsError, locale, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
            {t('kpiCells')}
          </div>
          <div
            data-testid="surfint-cell-count"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {result.cellCount}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
            {gridN} × {gridN}
          </div>
        </div>
      </div>

      {/* Visualizations: 3D Surface + Flux/Scalar Density Profile */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {/* Left: 3D Surface & Normal/Field Vectors */}
        <figure className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
          <figcaption className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-100">
              {t('svg3dTitle')}
            </span>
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
                id="surfint-arrow-normal"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path
                  d="M 0 1 L 10 5 L 0 9 z"
                  fill={orientation === 'outward' ? '#f59e0b' : '#fb7185'}
                />
              </marker>
              <marker
                id="surfint-arrow-field"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
            </defs>

            {/* Axes */}
            <line
              x1={roundSvg(surface3dGeom.oAxis.sx)}
              y1={roundSvg(surface3dGeom.oAxis.sy)}
              x2={roundSvg(surface3dGeom.xAxis.sx)}
              y2={roundSvg(surface3dGeom.xAxis.sy)}
              stroke="#475569"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1={roundSvg(surface3dGeom.oAxis.sx)}
              y1={roundSvg(surface3dGeom.oAxis.sy)}
              x2={roundSvg(surface3dGeom.yAxis.sx)}
              y2={roundSvg(surface3dGeom.yAxis.sy)}
              stroke="#475569"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1={roundSvg(surface3dGeom.oAxis.sx)}
              y1={roundSvg(surface3dGeom.oAxis.sy)}
              x2={roundSvg(surface3dGeom.zAxis.sx)}
              y2={roundSvg(surface3dGeom.zAxis.sy)}
              stroke="#64748b"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text
              x={roundSvg(surface3dGeom.xAxis.sx + 4)}
              y={roundSvg(surface3dGeom.xAxis.sy)}
              fill="#94a3b8"
              fontSize="10"
            >
              x
            </text>
            <text
              x={roundSvg(surface3dGeom.yAxis.sx + 4)}
              y={roundSvg(surface3dGeom.yAxis.sy)}
              fill="#94a3b8"
              fontSize="10"
            >
              y
            </text>
            <text
              x={roundSvg(surface3dGeom.zAxis.sx + 4)}
              y={roundSvg(surface3dGeom.zAxis.sy - 2)}
              fill="#94a3b8"
              fontSize="10"
            >
              z
            </text>

            {/* Wireframe */}
            {surface3dGeom.uCurves.map((pts, idx) => (
              <polyline
                key={`u-${idx}`}
                points={pts}
                fill="none"
                stroke="#334155"
                strokeWidth="1.1"
              />
            ))}
            {surface3dGeom.vCurves.map((pts, idx) => (
              <polyline
                key={`v-${idx}`}
                points={pts}
                fill="none"
                stroke="#1e3a5f"
                strokeWidth="1.0"
              />
            ))}

            {/* Highlighted surface patch dσ */}
            <polygon
              points={surface3dGeom.patchPoly}
              fill="rgba(56, 189, 248, 0.28)"
              stroke="#38bdf8"
              strokeWidth="1.6"
            />

            {/* Vector field F arrow */}
            <line
              x1={roundSvg(surface3dGeom.pOrigin.sx)}
              y1={roundSvg(surface3dGeom.pOrigin.sy)}
              x2={roundSvg(surface3dGeom.fTip.sx)}
              y2={roundSvg(surface3dGeom.fTip.sy)}
              stroke="#38bdf8"
              strokeWidth="2.4"
              markerEnd="url(#surfint-arrow-field)"
            />

            {/* Unit normal n arrow */}
            <line
              x1={roundSvg(surface3dGeom.pOrigin.sx)}
              y1={roundSvg(surface3dGeom.pOrigin.sy)}
              x2={roundSvg(surface3dGeom.nTip.sx)}
              y2={roundSvg(surface3dGeom.nTip.sy)}
              stroke={orientation === 'outward' ? '#f59e0b' : '#fb7185'}
              strokeWidth="2.4"
              markerEnd="url(#surfint-arrow-normal)"
            />

            {/* Probe dot */}
            <circle
              cx={roundSvg(surface3dGeom.pOrigin.sx)}
              cy={roundSvg(surface3dGeom.pOrigin.sy)}
              r="4"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="1.5"
            />

            {/* Labels */}
            <text
              x={roundSvg(surface3dGeom.nTip.sx + 8)}
              y={roundSvg(surface3dGeom.nTip.sy + 4)}
              fill={orientation === 'outward' ? '#fcd34d' : '#fda4af'}
              fontSize="11"
              fontWeight="bold"
            >
              {orientation === 'outward' ? '+n' : '−n'}
            </text>
            <text
              x={roundSvg(surface3dGeom.fTip.sx - 10)}
              y={roundSvg(surface3dGeom.fTip.sy - 6)}
              fill="#7dd3fc"
              fontSize="11"
              fontWeight="bold"
            >
              F
            </text>
          </svg>
        </figure>

        {/* Right: Integrand Profile Chart */}
        <figure className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
          <figcaption className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-100">
              {t('svgProfileTitle')}
            </span>
            <span className="text-[11px] text-slate-300">
              {t('svgProfileLegend')}
            </span>
          </figcaption>
          <svg
            viewBox={`0 0 ${profileGeom.w} ${profileGeom.h}`}
            role="img"
            aria-label={t('svgProfileAria')}
            className="h-auto w-full"
          >
            {/* Plot box */}
            <rect
              x={profileGeom.padL}
              y={profileGeom.padT}
              width={profileGeom.plotW}
              height={profileGeom.plotH}
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="1"
            />

            {/* Zero baseline */}
            <line
              x1={profileGeom.padL}
              y1={roundSvg(profileGeom.zeroY)}
              x2={profileGeom.padL + profileGeom.plotW}
              y2={roundSvg(profileGeom.zeroY)}
              stroke="#64748b"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* Probe vertical line */}
            <line
              x1={roundSvg(profileGeom.probeX)}
              y1={profileGeom.padT}
              x2={roundSvg(profileGeom.probeX)}
              y2={profileGeom.padT + profileGeom.plotH}
              stroke="#f59e0b"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* Scalar integrand curve G ||N|| */}
            <polyline
              points={profileGeom.scalarPts}
              fill="none"
              stroke="#34d399"
              strokeWidth="2.2"
            />

            {/* Flux integrand curve F · N */}
            <polyline
              points={profileGeom.fluxPts}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.2"
            />

            {/* Probe dots */}
            <circle
              cx={roundSvg(profileGeom.probeX)}
              cy={roundSvg(profileGeom.probeScalarY)}
              r="4"
              fill="#34d399"
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <circle
              cx={roundSvg(profileGeom.probeX)}
              cy={roundSvg(profileGeom.probeFluxY)}
              r="4"
              fill="#38bdf8"
              stroke="#0f172a"
              strokeWidth="1.2"
            />

            {/* Axis labels */}
            <text
              x={profileGeom.padL - 6}
              y={profileGeom.padT + 8}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="9"
            >
              {fmtNum(profileGeom.yHi, locale, 1)}
            </text>
            <text
              x={profileGeom.padL - 6}
              y={profileGeom.padT + profileGeom.plotH}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="9"
            >
              {fmtNum(profileGeom.yLo, locale, 1)}
            </text>
            <text
              x={profileGeom.padL + profileGeom.plotW / 2}
              y={profileGeom.h - 8}
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="10"
            >
              u ∈ [u_min, u_max]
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
            <span className="text-slate-500 dark:text-slate-400">r(u,v) = </span>
            <span className="text-slate-900 dark:text-slate-100">
              ({fmtNum(result.probe.x, locale, 3)},{' '}
              {fmtNum(result.probe.y, locale, 3)},{' '}
              {fmtNum(result.probe.z, locale, 3)})
            </span>
          </div>
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">n = </span>
            <span className="text-amber-700 dark:text-amber-300">
              ({fmtNum(result.probe.unitNx, locale, 3)},{' '}
              {fmtNum(result.probe.unitNy, locale, 3)},{' '}
              {fmtNum(result.probe.unitNz, locale, 3)})
            </span>
          </div>
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">F·n = </span>
            <span className="font-bold text-sky-700 dark:text-sky-300">
              {fmtNum(result.probe.localNormalFlux, locale, 4)}
            </span>
          </div>
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">G = </span>
            <span className="font-bold text-emerald-700 dark:text-emerald-300">
              {fmtNum(result.probe.scalarVal, locale, 4)}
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
              <th className="px-4 py-2.5">{t('colCells')}</th>
              <th className="px-4 py-2.5">{t('colScalar')}</th>
              <th className="px-4 py-2.5">{t('colScalarErr')}</th>
              <th className="px-4 py-2.5">{t('colFlux')}</th>
              <th className="px-4 py-2.5">{t('colFluxErr')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
            {result.convergenceRows.map((row) => (
              <tr
                key={row.gridN}
                className="bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <td className="px-4 py-2 font-bold">
                  {row.gridN} × {row.gridN}
                </td>
                <td className="px-4 py-2">{row.cells}</td>
                <td className="px-4 py-2">
                  {fmtNum(row.numericalScalar, locale, 6)}
                </td>
                <td className="px-4 py-2 text-emerald-800 dark:text-emerald-300">
                  {fmtNum(row.scalarErr, locale, 6)}
                </td>
                <td className="px-4 py-2">
                  {fmtNum(row.numericalFlux, locale, 6)}
                </td>
                <td className="px-4 py-2 text-sky-800 dark:text-sky-300">
                  {fmtNum(row.fluxErr, locale, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
