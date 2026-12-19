'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { parseLocalizedNumber } from '@calculus/localization';
import {
  evaluateParametricSurface,
  evaluateSurfacesAndArea,
  getSurfAreaModel,
  getSurfAreaModels,
  getSurfAreaUMax,
  type SurfAreaModelId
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

export function SurfacesAndAreaStudio() {
  const t = useTranslations('SurfacesAndAreaLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';
  const models = getSurfAreaModels();

  const [modelId, setModelId] = useState<SurfAreaModelId>(
    'thomas-ex1-cone-frustum'
  );
  const [scaleA, setScaleA] = useState<number>(1.0);
  const [scaleInput, setScaleInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [scaleError, setScaleError] = useState<string | null>(null);
  const [gridN, setGridN] = useState<number>(12);
  const [probeUFrac, setProbeUFrac] = useState<number>(0.55);
  const [probeVFrac, setProbeVFrac] = useState<number>(0.2);
  const [azimuthDeg, setAzimuthDeg] = useState<number>(25);

  const spec = getSurfAreaModel(modelId);

  const result = useMemo(
    () =>
      evaluateSurfacesAndArea({
        modelId,
        scaleA,
        gridN,
        probeUFrac,
        probeVFrac
      }),
    [modelId, scaleA, gridN, probeUFrac, probeVFrac]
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
    setModelId('thomas-ex1-cone-frustum');
    setScaleA(1.0);
    setScaleInput(locale === 'tr' ? '1,00' : '1.00');
    setScaleError(null);
    setGridN(12);
    setProbeUFrac(0.55);
    setProbeVFrac(0.2);
    setAzimuthDeg(25);
  };

  // Left SVG: 3D isometric parametric surface wireframe + tangent patch + normal vector
  const surface3dGeom = useMemo(() => {
    const cx = 190;
    const cy = 158;
    const azRad = (azimuthDeg * Math.PI) / 180;
    const uMax = getSurfAreaUMax(spec, scaleA);

    let radiusBound = Math.max(scaleA, 0.5);
    let zCenter = 0.5 * scaleA;
    if (modelId === 'thomas-ex3-paraboloid-cap') {
      radiusBound = Math.max(scaleA, scaleA * scaleA * 0.65);
      zCenter = 0.5 * scaleA * scaleA;
    } else if (modelId === 'ai-torus-mesh-geometry') {
      radiusBound = 2.85 * scaleA;
      zCenter = 0;
    } else if (modelId === 'thomas-ex2-hemisphere-sphere') {
      radiusBound = 1.15 * scaleA;
      zCenter = 0.42 * scaleA;
    } else {
      radiusBound = 1.2 * scaleA;
      zCenter = 0.5 * scaleA;
    }
    const scalePx = 105 / radiusBound;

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
        const p = evaluateParametricSurface(modelId, u, v, scaleA);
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
        const p = evaluateParametricSurface(modelId, u, v, scaleA);
        const proj = project3D(p.x, p.y, p.z, azRad, cx, cy, scalePx, zCenter);
        pts.push(`${roundSvg(proj.sx)},${roundSvg(proj.sy)}`);
      }
      vCurves.push(pts.join(' '));
    }

    // Highlighted surface patch around probe
    const duPatch = (uMax - spec.uMin) / gridN;
    const dvPatch = (spec.vMax - spec.vMin) / gridN;
    const uA = Math.max(spec.uMin, result.probe.u - 0.5 * duPatch);
    const uB = Math.min(uMax, result.probe.u + 0.5 * duPatch);
    const vA = result.probe.v - 0.5 * dvPatch;
    const vB = result.probe.v + 0.5 * dvPatch;

    const corners = [
      evaluateParametricSurface(modelId, uA, vA, scaleA),
      evaluateParametricSurface(modelId, uB, vA, scaleA),
      evaluateParametricSurface(modelId, uB, vB, scaleA),
      evaluateParametricSurface(modelId, uA, vB, scaleA)
    ].map((pt) =>
      project3D(pt.x, pt.y, pt.z, azRad, cx, cy, scalePx, zCenter)
    );
    const patchPolygon = corners
      .map((pt) => `${roundSvg(pt.sx)},${roundSvg(pt.sy)}`)
      .join(' ');
    const patchDiagonal = `${roundSvg(corners[0]!.sx)},${roundSvg(corners[0]!.sy)} ${roundSvg(corners[2]!.sx)},${roundSvg(corners[2]!.sy)}`;

    // Probe point + unit normal + unit tangents
    const p = result.probe;
    const probePt = project3D(p.x, p.y, p.z, azRad, cx, cy, scalePx, zCenter);

    const arrowLen = 0.42 * radiusBound;
    const nMag = p.normalMag > 1e-9 ? p.normalMag : 1;
    const nTip = project3D(
      p.x + (p.nx / nMag) * arrowLen,
      p.y + (p.ny / nMag) * arrowLen,
      p.z + (p.nz / nMag) * arrowLen,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );

    const ruMag = Math.hypot(p.rux, p.ruy, p.ruz) || 1;
    const ruTip = project3D(
      p.x + (p.rux / ruMag) * (0.32 * radiusBound),
      p.y + (p.ruy / ruMag) * (0.32 * radiusBound),
      p.z + (p.ruz / ruMag) * (0.32 * radiusBound),
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );

    const rvMag = Math.hypot(p.rvx, p.rvy, p.rvz) || 1;
    const rvTip = project3D(
      p.x + (p.rvx / rvMag) * (0.32 * radiusBound),
      p.y + (p.rvy / rvMag) * (0.32 * radiusBound),
      p.z + (p.rvz / rvMag) * (0.32 * radiusBound),
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );

    // Reference 3D axes
    const axisLen = 0.9 * radiusBound;
    const origin = project3D(0, 0, 0, azRad, cx, cy, scalePx, zCenter);
    const xEnd = project3D(axisLen, 0, 0, azRad, cx, cy, scalePx, zCenter);
    const yEnd = project3D(0, axisLen, 0, azRad, cx, cy, scalePx, zCenter);
    const zEnd = project3D(0, 0, axisLen, azRad, cx, cy, scalePx, zCenter);

    return {
      uCurves,
      vCurves,
      patchPolygon,
      patchDiagonal,
      probePt,
      nTip,
      ruTip,
      rvTip,
      origin,
      xEnd,
      yEnd,
      zEnd
    };
  }, [modelId, spec, scaleA, gridN, azimuthDeg, result]);

  // Right SVG: Area Element Distortion Profile ||r_u x r_v|| vs. u-parameter
  const profileGeom = useMemo(() => {
    const padL = 44;
    const padR = 20;
    const padT = 26;
    const padB = 38;
    const plotW = 380 - padL - padR;
    const plotH = 300 - padT - padB;
    const uMax = getSurfAreaUMax(spec, scaleA);

    const samples = 60;
    const pts: { frac: number; mag: number }[] = [];
    let maxMag = 0.001;
    let sumMag = 0;

    for (let i = 0; i <= samples; i += 1) {
      const frac = i / samples;
      const u = spec.uMin + frac * (uMax - spec.uMin);
      const ev = evaluateParametricSurface(modelId, u, result.probe.v, scaleA);
      pts.push({ frac, mag: ev.normalMag });
      if (ev.normalMag > maxMag) maxMag = ev.normalMag;
      sumMag += ev.normalMag;
    }
    const meanMag = sumMag / (samples + 1);
    const yTop = maxMag * 1.15;

    const toX = (f: number) => padL + f * plotW;
    const toY = (m: number) => padT + plotH - (m / yTop) * plotH;

    const curvePoints = pts
      .map((pt) => `${roundSvg(toX(pt.frac))},${roundSvg(toY(pt.mag))}`)
      .join(' ');
    const areaPoints = `${roundSvg(padL)},${roundSvg(padT + plotH)} ${curvePoints} ${roundSvg(padL + plotW)},${roundSvg(padT + plotH)}`;

    const probeFrac =
      uMax > spec.uMin ? (result.probe.u - spec.uMin) / (uMax - spec.uMin) : 0;
    const probeX = toX(probeFrac);
    const probeY = toY(result.probe.normalMag);
    const meanY = toY(meanMag);

    return {
      padL,
      padT,
      plotW,
      plotH,
      curvePoints,
      areaPoints,
      probeX,
      probeY,
      meanY,
      yTop,
      meanMag
    };
  }, [modelId, spec, scaleA, result]);

  const unitNx =
    result.probe.normalMag > 1e-9
      ? result.probe.nx / result.probe.normalMag
      : 0;
  const unitNy =
    result.probe.normalMag > 1e-9
      ? result.probe.ny / result.probe.normalMag
      : 0;
  const unitNz =
    result.probe.normalMag > 1e-9
      ? result.probe.nz / result.probe.normalMag
      : 0;

  return (
    <section
      aria-labelledby="surfarea-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
            {t('badge')}
          </span>
          <h2
            id="surfarea-studio-heading"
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
          data-testid="surfarea-reset"
          onClick={handleReset}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {t('resetButton')}
        </button>
      </div>

      {/* 4 Parametric Surface Models */}
      <div className="mt-5">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t('modelLabel')}
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => {
            const active = m.id === modelId;
            return (
              <button
                key={m.id}
                type="button"
                data-testid={`surfarea-model-${m.id}`}
                onClick={() => setModelId(m.id)}
                className={`rounded-2xl border px-3.5 py-2.5 text-left text-xs transition ${
                  active
                    ? 'border-teal-800 bg-teal-800 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="font-bold">{t(`models.${m.id}.name`)}</div>
                <div
                  className={`mt-0.5 text-[11px] ${
                    active ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {t(`models.${m.id}.tag`)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Formula Strip */}
      <div className="mt-4 grid gap-2 rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/50 md:grid-cols-3">
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('paramLabel')}:
          </span>
          <code className="mt-0.5 block overflow-x-auto font-mono text-slate-900 dark:text-slate-100">
            {spec.paramTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('normalMagLabel')}:
          </span>
          <code className="mt-0.5 block overflow-x-auto font-mono text-emerald-800 dark:text-emerald-300">
            {spec.normalMagTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('domainLabel')}:
          </span>
          <code className="mt-0.5 block overflow-x-auto font-mono text-indigo-800 dark:text-indigo-300">
            {spec.domainTex}
          </code>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 p-3.5 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="surfarea-scale-input"
              className="text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              {t('scaleLabel')}
            </label>
            <input
              id="surfarea-scale-input"
              type="text"
              inputMode="decimal"
              value={scaleInput}
              onChange={(e) => handleScaleTextChange(e.target.value)}
              className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-right font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
            className="mt-2.5 w-full accent-teal-800"
          />
          {scaleError ? (
            <p
              role="alert"
              className="mt-1.5 text-[11px] font-semibold text-rose-700 dark:text-rose-400"
            >
              {scaleError}
            </p>
          ) : null}
        </div>

        <div className="rounded-2xl border border-slate-200 p-3.5 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
            <label htmlFor="surfarea-grid-slider">{t('gridLabel')}</label>
            <span className="font-mono text-teal-800 dark:text-teal-300">
              {gridN}×{gridN}
            </span>
          </div>
          <input
            id="surfarea-grid-slider"
            type="range"
            min={4}
            max={24}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-2.5 w-full accent-teal-800"
          />
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {2 * gridN * gridN} {t('trianglesSuffix')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 p-3.5 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
            <label htmlFor="surfarea-u-slider">{t('probeULabel')}</label>
            <span className="font-mono text-indigo-800 dark:text-indigo-300">
              {fmtNum(result.probe.u, locale, 2)}
            </span>
          </div>
          <input
            id="surfarea-u-slider"
            type="range"
            min={0.15}
            max={0.9}
            step={0.05}
            value={probeUFrac}
            onChange={(e) => setProbeUFrac(Number(e.target.value))}
            className="mt-2.5 w-full accent-indigo-700"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 p-3.5 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
            <label htmlFor="surfarea-v-slider">{t('probeVLabel')}</label>
            <span className="font-mono text-amber-800 dark:text-amber-300">
              {fmtNum(result.probe.v, locale, 2)}
            </span>
          </div>
          <input
            id="surfarea-v-slider"
            type="range"
            min={0.05}
            max={0.95}
            step={0.05}
            value={probeVFrac}
            onChange={(e) => setProbeVFrac(Number(e.target.value))}
            className="mt-2.5 w-full accent-amber-700"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 p-3.5 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
            <label htmlFor="surfarea-azimuth-slider">{t('azimuthLabel')}</label>
            <span className="font-mono text-slate-700 dark:text-slate-300">
              {azimuthDeg}°
            </span>
          </div>
          <input
            id="surfarea-azimuth-slider"
            type="range"
            min={-60}
            max={60}
            step={5}
            value={azimuthDeg}
            onChange={(e) => setAzimuthDeg(Number(e.target.value))}
            className="mt-2.5 w-full accent-slate-700"
          />
        </div>
      </div>

      {/* Dual Interactive Visualizations */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {/* Left SVG: 3D Parametric Surface Wireframe + Patch + Normal Vector */}
        <figure className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40">
          <figcaption className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span>{t('leftChartTitle')}</span>
            <span className="font-mono text-[11px] font-normal text-emerald-800 dark:text-emerald-300">
              N = r_u × r_v
            </span>
          </figcaption>
          <svg
            viewBox="0 0 380 300"
            role="img"
            aria-label={t('leftChartAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            <defs>
              <marker
                id="surfarea-arrow-n"
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L7,3 L0,6 Z" fill="#047857" />
              </marker>
              <marker
                id="surfarea-arrow-ru"
                markerWidth="7"
                markerHeight="7"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L6,3 L0,6 Z" fill="#4338ca" />
              </marker>
              <marker
                id="surfarea-arrow-rv"
                markerWidth="7"
                markerHeight="7"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L6,3 L0,6 Z" fill="#b45309" />
              </marker>
            </defs>

            {/* 3D Coordinate Axes */}
            <line
              x1={roundSvg(surface3dGeom.origin.sx)}
              y1={roundSvg(surface3dGeom.origin.sy)}
              x2={roundSvg(surface3dGeom.xEnd.sx)}
              y2={roundSvg(surface3dGeom.xEnd.sy)}
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1={roundSvg(surface3dGeom.origin.sx)}
              y1={roundSvg(surface3dGeom.origin.sy)}
              x2={roundSvg(surface3dGeom.yEnd.sx)}
              y2={roundSvg(surface3dGeom.yEnd.sy)}
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1={roundSvg(surface3dGeom.origin.sx)}
              y1={roundSvg(surface3dGeom.origin.sy)}
              x2={roundSvg(surface3dGeom.zEnd.sx)}
              y2={roundSvg(surface3dGeom.zEnd.sy)}
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <text
              x={roundSvg(surface3dGeom.xEnd.sx + 4)}
              y={roundSvg(surface3dGeom.xEnd.sy + 4)}
              fontSize="10"
              fill="#64748b"
            >
              x
            </text>
            <text
              x={roundSvg(surface3dGeom.yEnd.sx + 4)}
              y={roundSvg(surface3dGeom.yEnd.sy + 4)}
              fontSize="10"
              fill="#64748b"
            >
              y
            </text>
            <text
              x={roundSvg(surface3dGeom.zEnd.sx + 4)}
              y={roundSvg(surface3dGeom.zEnd.sy - 2)}
              fontSize="10"
              fill="#64748b"
            >
              z
            </text>

            {/* Parametric Wireframe u-curves and v-curves */}
            {surface3dGeom.uCurves.map((pts, idx) => (
              <polyline
                key={`u-${idx}`}
                points={pts}
                fill="none"
                stroke="#0d9488"
                strokeOpacity="0.45"
                strokeWidth="1.15"
              />
            ))}
            {surface3dGeom.vCurves.map((pts, idx) => (
              <polyline
                key={`v-${idx}`}
                points={pts}
                fill="none"
                stroke="#0284c7"
                strokeOpacity="0.38"
                strokeWidth="1.0"
              />
            ))}

            {/* Highlighted Surface Patch + 2-Triangle Split */}
            <polygon
              points={surface3dGeom.patchPolygon}
              fill="#14b8a6"
              fillOpacity="0.35"
              stroke="#0f766e"
              strokeWidth="1.6"
            />
            <polyline
              points={surface3dGeom.patchDiagonal}
              fill="none"
              stroke="#0f766e"
              strokeWidth="1"
              strokeDasharray="2 2"
            />

            {/* Tangent Vectors r_u and r_v */}
            <line
              x1={roundSvg(surface3dGeom.probePt.sx)}
              y1={roundSvg(surface3dGeom.probePt.sy)}
              x2={roundSvg(surface3dGeom.ruTip.sx)}
              y2={roundSvg(surface3dGeom.ruTip.sy)}
              stroke="#4338ca"
              strokeWidth="2"
              markerEnd="url(#surfarea-arrow-ru)"
            />
            <line
              x1={roundSvg(surface3dGeom.probePt.sx)}
              y1={roundSvg(surface3dGeom.probePt.sy)}
              x2={roundSvg(surface3dGeom.rvTip.sx)}
              y2={roundSvg(surface3dGeom.rvTip.sy)}
              stroke="#b45309"
              strokeWidth="2"
              markerEnd="url(#surfarea-arrow-rv)"
            />

            {/* Surface Normal Vector N = r_u x r_v */}
            <line
              x1={roundSvg(surface3dGeom.probePt.sx)}
              y1={roundSvg(surface3dGeom.probePt.sy)}
              x2={roundSvg(surface3dGeom.nTip.sx)}
              y2={roundSvg(surface3dGeom.nTip.sy)}
              stroke="#047857"
              strokeWidth="2.6"
              markerEnd="url(#surfarea-arrow-n)"
            />
            <circle
              cx={roundSvg(surface3dGeom.probePt.sx)}
              cy={roundSvg(surface3dGeom.probePt.sy)}
              r="4"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            {/* Compact Legend */}
            <text x="12" y="18" fontSize="10" fontWeight="700" fill="#047857">
              ● N = r_u × r_v
            </text>
            <text x="108" y="18" fontSize="10" fontWeight="700" fill="#4338ca">
              ● r_u
            </text>
            <text x="148" y="18" fontSize="10" fontWeight="700" fill="#b45309">
              ● r_v
            </text>
            <text x="12" y="290" fontSize="10" fill="#475569">
              {t('leftChartLegend')}
            </text>
          </svg>
        </figure>

        {/* Right SVG: Area Element Distortion Profile ||r_u x r_v|| vs u */}
        <figure className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40">
          <figcaption className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span>{t('rightChartTitle')}</span>
            <span className="font-mono text-[11px] font-normal text-indigo-800 dark:text-indigo-300">
              dσ = ‖r_u × r_v‖ du dv
            </span>
          </figcaption>
          <svg
            viewBox="0 0 380 300"
            role="img"
            aria-label={t('rightChartAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            {/* Axes */}
            <line
              x1={roundSvg(profileGeom.padL)}
              y1={roundSvg(profileGeom.padT)}
              x2={roundSvg(profileGeom.padL)}
              y2={roundSvg(profileGeom.padT + profileGeom.plotH)}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <line
              x1={roundSvg(profileGeom.padL)}
              y1={roundSvg(profileGeom.padT + profileGeom.plotH)}
              x2={roundSvg(profileGeom.padL + profileGeom.plotW)}
              y2={roundSvg(profileGeom.padT + profileGeom.plotH)}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />

            {/* Filled area under ||r_u x r_v|| */}
            <polygon
              points={profileGeom.areaPoints}
              fill="#6366f1"
              fillOpacity="0.16"
            />
            <polyline
              points={profileGeom.curvePoints}
              fill="none"
              stroke="#4338ca"
              strokeWidth="2.4"
            />

            {/* Mean horizontal dashed line */}
            <line
              x1={roundSvg(profileGeom.padL)}
              y1={roundSvg(profileGeom.meanY)}
              x2={roundSvg(profileGeom.padL + profileGeom.plotW)}
              y2={roundSvg(profileGeom.meanY)}
              stroke="#0f766e"
              strokeWidth="1.3"
              strokeDasharray="4 4"
            />
            <text
              x={roundSvg(profileGeom.padL + 6)}
              y={roundSvg(Math.max(profileGeom.padT + 12, profileGeom.meanY - 5))}
              fontSize="10"
              fill="#0f766e"
              fontWeight="600"
            >
              μ = {fmtNum(profileGeom.meanMag, locale, 3)}
            </text>

            {/* Live probe vertical line & dot */}
            <line
              x1={roundSvg(profileGeom.probeX)}
              y1={roundSvg(profileGeom.padT + profileGeom.plotH)}
              x2={roundSvg(profileGeom.probeX)}
              y2={roundSvg(profileGeom.probeY)}
              stroke="#be123c"
              strokeWidth="1.4"
              strokeDasharray="3 3"
            />
            <circle
              cx={roundSvg(profileGeom.probeX)}
              cy={roundSvg(profileGeom.probeY)}
              r="5"
              fill="#be123c"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            {/* Axis Labels */}
            <text
              x="6"
              y={roundSvg(profileGeom.padT + 8)}
              fontSize="10"
              fill="#64748b"
            >
              {fmtNum(profileGeom.yTop, locale, 2)}
            </text>
            <text
              x="16"
              y={roundSvg(profileGeom.padT + profileGeom.plotH)}
              fontSize="10"
              fill="#64748b"
            >
              0
            </text>
            <text
              x={roundSvg(profileGeom.padL)}
              y={roundSvg(profileGeom.padT + profileGeom.plotH + 16)}
              fontSize="10"
              fill="#64748b"
            >
              u_min
            </text>
            <text
              x={roundSvg(profileGeom.padL + profileGeom.plotW - 28)}
              y={roundSvg(profileGeom.padT + profileGeom.plotH + 16)}
              fontSize="10"
              fill="#64748b"
            >
              u_max
            </text>
            <text
              x={roundSvg(profileGeom.padL + profileGeom.plotW / 2 - 48)}
              y="292"
              fontSize="10"
              fill="#475569"
            >
              {t('rightChartXAxis')}
            </text>
          </svg>
        </figure>
      </div>

      {/* 4 Live Metric Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            {t('metrics.exactLabel')}
          </div>
          <div
            data-testid="surfarea-exact-value"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.exactArea, locale, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
            {t('metrics.exactHint')}
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            {t('metrics.paramLabel')}
          </div>
          <div
            data-testid="surfarea-param-value"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.parametricArea, locale, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
            {t('metrics.errPrefix')}:{' '}
            {fmtNum(result.parametricAbsError, locale, 6)} (
            {fmtNum(result.parametricRelErrorPct, locale, 3)}%)
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
            {t('metrics.meshLabel')}
          </div>
          <div
            data-testid="surfarea-mesh-value"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.meshTriangleArea, locale, 6)}
          </div>
          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
            <span data-testid="surfarea-tri-count">{result.triangleCount}</span>{' '}
            {t('trianglesSuffix')} · Δ={fmtNum(result.meshAbsError, locale, 4)}
          </div>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-900/50 dark:bg-teal-950/30">
          <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
            {t('metrics.normalLabel')}
          </div>
          <div
            data-testid="surfarea-normal-value"
            className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.probe.normalMag, locale, 4)}
          </div>
          <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
            n̂ = ({fmtNum(unitNx, locale, 2)}; {fmtNum(unitNy, locale, 2)};{' '}
            {fmtNum(unitNz, locale, 2)})
          </div>
        </div>
      </div>

      {/* 4-Row Mesh vs Parametric Convergence Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
          <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
            <tr>
              <th className="px-4 py-2.5 font-bold">{t('table.grid')}</th>
              <th className="px-4 py-2.5 font-bold">{t('table.triangles')}</th>
              <th className="px-4 py-2.5 font-bold">{t('table.paramArea')}</th>
              <th className="px-4 py-2.5 font-bold">{t('table.paramErr')}</th>
              <th className="px-4 py-2.5 font-bold">{t('table.meshArea')}</th>
              <th className="px-4 py-2.5 font-bold">{t('table.meshErr')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
            {result.convergenceRows.map((row) => (
              <tr key={row.gridN}>
                <td className="px-4 py-2 font-semibold text-slate-900 dark:text-slate-100">
                  {row.gridN}×{row.gridN}
                </td>
                <td className="px-4 py-2 text-slate-700 dark:text-slate-300">
                  {row.triangles}
                </td>
                <td className="px-4 py-2 text-indigo-800 dark:text-indigo-300">
                  {fmtNum(row.parametricArea, locale, 6)}
                </td>
                <td className="px-4 py-2 text-slate-600 dark:text-slate-400">
                  {fmtNum(row.parametricErr, locale, 6)}
                </td>
                <td className="px-4 py-2 text-amber-800 dark:text-amber-300">
                  {fmtNum(row.meshArea, locale, 6)}
                </td>
                <td className="px-4 py-2 text-slate-600 dark:text-slate-400">
                  {fmtNum(row.meshErr, locale, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
