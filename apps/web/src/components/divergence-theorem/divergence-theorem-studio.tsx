'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { parseLocalizedNumber } from '@calculus/localization';
import {
  evaluateDivFieldPoint,
  evaluateDivergenceTheorem,
  getDivModel,
  getDivModels,
  type DivFieldSign,
  type DivModelId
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
  const elevRad = (26 * Math.PI) / 180;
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

export function DivergenceTheoremStudio() {
  const t = useTranslations('DivergenceTheoremLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';
  const models = getDivModels();

  const [modelId, setModelId] = useState<DivModelId>(
    'thomas-ex1-box-expansion'
  );
  const [scaleA, setScaleA] = useState<number>(1.0);
  const [scaleInput, setScaleInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [scaleError, setScaleError] = useState<string | null>(null);
  const [gridN, setGridN] = useState<number>(10);
  const [fieldSign, setFieldSign] = useState<DivFieldSign>('source');
  const [probeFrac, setProbeFrac] = useState<number>(0.55);
  const [azimuthDeg, setAzimuthDeg] = useState<number>(30);

  const spec = getDivModel(modelId);
  const signMultiplier: 1 | -1 = fieldSign === 'sink' ? -1 : 1;

  const result = useMemo(
    () =>
      evaluateDivergenceTheorem({
        modelId,
        scaleA,
        gridN,
        fieldSign,
        probeFrac
      }),
    [modelId, scaleA, gridN, fieldSign, probeFrac]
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
    setModelId('thomas-ex1-box-expansion');
    setScaleA(1.0);
    setScaleInput(locale === 'tr' ? '1,00' : '1.00');
    setScaleError(null);
    setGridN(10);
    setFieldSign('source');
    setProbeFrac(0.55);
    setAzimuthDeg(30);
  };

  // Left SVG: 3D solid volume D + boundary flux arrows
  const scene3d = useMemo(() => {
    const cx = 190;
    const cy = 148;
    const azRad = (azimuthDeg * Math.PI) / 180;
    const lines: string[] = [];
    const arrows: { x1: number; y1: number; x2: number; y2: number }[] = [];

    if (
      modelId === 'thomas-ex1-box-expansion' ||
      modelId === 'ai-conservation-gauss-law'
    ) {
      const lo = modelId === 'thomas-ex1-box-expansion' ? 0 : -scaleA;
      const hi = scaleA;
      const mid = 0.5 * (lo + hi);
      const half = 0.5 * (hi - lo);
      const scalePx = 64 / Math.max(half, 0.25);

      const verts: [number, number, number][] = [
        [lo, lo, lo],
        [hi, lo, lo],
        [hi, hi, lo],
        [lo, hi, lo],
        [lo, lo, hi],
        [hi, lo, hi],
        [hi, hi, hi],
        [lo, hi, hi]
      ];
      const edges: [number, number][] = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 4],
        [0, 4],
        [1, 5],
        [2, 6],
        [3, 7]
      ];
      const pVerts = verts.map(([x, y, z]) =>
        project3D(x - mid, y - mid, z - mid, azRad, cx, cy, scalePx, 0)
      );
      for (const [i, j] of edges) {
        const a = pVerts[i]!;
        const b = pVerts[j]!;
        lines.push(`${roundSvg(a.sx)},${roundSvg(a.sy)} ${roundSvg(b.sx)},${roundSvg(b.sy)}`);
      }

      // 6 face center flux arrows
      const faceNormals: [number, number, number][] = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];
      for (const [nx, ny, nz] of faceNormals) {
        const baseX = nx * half;
        const baseY = ny * half;
        const baseZ = nz * half;
        const tipX = baseX + signMultiplier * nx * 0.45 * half;
        const tipY = baseY + signMultiplier * ny * 0.45 * half;
        const tipZ = baseZ + signMultiplier * nz * 0.45 * half;
        const p1 = project3D(baseX, baseY, baseZ, azRad, cx, cy, scalePx, 0);
        const p2 = project3D(tipX, tipY, tipZ, azRad, cx, cy, scalePx, 0);
        arrows.push({ x1: p1.sx, y1: p1.sy, x2: p2.sx, y2: p2.sy });
      }

      const probeProj = project3D(
        result.probe.x - mid,
        result.probe.y - mid,
        result.probe.z - mid,
        azRad,
        cx,
        cy,
        scalePx,
        0
      );
      return { lines, arrows, probeProj };
    }

    if (modelId === 'thomas-ex2-sphere-cubic') {
      const scalePx = 76 / Math.max(scaleA, 0.25);
      // Latitude rings
      for (let i = 1; i <= 5; i += 1) {
        const phi = (i / 6) * Math.PI;
        const pts: string[] = [];
        for (let j = 0; j <= 36; j += 1) {
          const th = (j / 36) * 2 * Math.PI;
          const p = project3D(
            scaleA * Math.sin(phi) * Math.cos(th),
            scaleA * Math.sin(phi) * Math.sin(th),
            scaleA * Math.cos(phi),
            azRad,
            cx,
            cy,
            scalePx,
            0
          );
          pts.push(`${roundSvg(p.sx)},${roundSvg(p.sy)}`);
        }
        lines.push(pts.join(' '));
      }
      // Longitude arcs
      for (let j = 0; j < 8; j += 1) {
        const th = (j / 8) * 2 * Math.PI;
        const pts: string[] = [];
        for (let i = 0; i <= 24; i += 1) {
          const phi = (i / 24) * Math.PI;
          const p = project3D(
            scaleA * Math.sin(phi) * Math.cos(th),
            scaleA * Math.sin(phi) * Math.sin(th),
            scaleA * Math.cos(phi),
            azRad,
            cx,
            cy,
            scalePx,
            0
          );
          pts.push(`${roundSvg(p.sx)},${roundSvg(p.sy)}`);
        }
        lines.push(pts.join(' '));
      }
      // Radial flux arrows
      const dirs: [number, number, number][] = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0.7, 0.5, 0.5],
        [-0.7, -0.5, 0.5]
      ];
      for (const [dx, dy, dz] of dirs) {
        const m = Math.hypot(dx, dy, dz);
        const ux = dx / m;
        const uy = dy / m;
        const uz = dz / m;
        const p1 = project3D(
          scaleA * ux,
          scaleA * uy,
          scaleA * uz,
          azRad,
          cx,
          cy,
          scalePx,
          0
        );
        const p2 = project3D(
          scaleA * (1 + signMultiplier * 0.35) * ux,
          scaleA * (1 + signMultiplier * 0.35) * uy,
          scaleA * (1 + signMultiplier * 0.35) * uz,
          azRad,
          cx,
          cy,
          scalePx,
          0
        );
        arrows.push({ x1: p1.sx, y1: p1.sy, x2: p2.sx, y2: p2.sy });
      }
      const probeProj = project3D(
        result.probe.x,
        result.probe.y,
        result.probe.z,
        azRad,
        cx,
        cy,
        scalePx,
        0
      );
      return { lines, arrows, probeProj };
    }

    // Closed cylinder: r = a, z in [0, 2a]
    const scalePx = 64 / Math.max(scaleA, 0.25);
    const zCenter = scaleA;
    for (let k = 0; k <= 4; k += 1) {
      const z = (k / 4) * 2 * scaleA;
      const pts: string[] = [];
      for (let j = 0; j <= 36; j += 1) {
        const th = (j / 36) * 2 * Math.PI;
        const p = project3D(
          scaleA * Math.cos(th),
          scaleA * Math.sin(th),
          z,
          azRad,
          cx,
          cy,
          scalePx,
          zCenter
        );
        pts.push(`${roundSvg(p.sx)},${roundSvg(p.sy)}`);
      }
      lines.push(pts.join(' '));
    }
    for (let j = 0; j < 8; j += 1) {
      const th = (j / 8) * 2 * Math.PI;
      const p0 = project3D(
        scaleA * Math.cos(th),
        scaleA * Math.sin(th),
        0,
        azRad,
        cx,
        cy,
        scalePx,
        zCenter
      );
      const p1 = project3D(
        scaleA * Math.cos(th),
        scaleA * Math.sin(th),
        2 * scaleA,
        azRad,
        cx,
        cy,
        scalePx,
        zCenter
      );
      lines.push(`${roundSvg(p0.sx)},${roundSvg(p0.sy)} ${roundSvg(p1.sx)},${roundSvg(p1.sy)}`);
    }
    // Lateral + top arrows
    for (let j = 0; j < 6; j += 1) {
      const th = (j / 6) * 2 * Math.PI;
      const cx0 = scaleA * Math.cos(th);
      const cy0 = scaleA * Math.sin(th);
      const p1 = project3D(cx0, cy0, scaleA, azRad, cx, cy, scalePx, zCenter);
      const p2 = project3D(
        cx0 * (1 + signMultiplier * 0.4),
        cy0 * (1 + signMultiplier * 0.4),
        scaleA,
        azRad,
        cx,
        cy,
        scalePx,
        zCenter
      );
      arrows.push({ x1: p1.sx, y1: p1.sy, x2: p2.sx, y2: p2.sy });
    }
    const top1 = project3D(0, 0, 2 * scaleA, azRad, cx, cy, scalePx, zCenter);
    const top2 = project3D(
      0,
      0,
      2 * scaleA + signMultiplier * 0.45 * scaleA,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );
    arrows.push({ x1: top1.sx, y1: top1.sy, x2: top2.sx, y2: top2.sy });

    const probeProj = project3D(
      result.probe.x,
      result.probe.y,
      result.probe.z,
      azRad,
      cx,
      cy,
      scalePx,
      zCenter
    );
    return { lines, arrows, probeProj };
  }, [azimuthDeg, modelId, result.probe, scaleA, signMultiplier]);

  // Right SVG: Divergence density profile along interior slice s in [0, 1]
  const divProfile = useMemo(() => {
    const padL = 44;
    const padR = 20;
    const padT = 26;
    const padB = 34;
    const w = 360;
    const h = 270;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const samples = 48;
    const rows: { s: number; div: number }[] = [];
    let minY = 0;
    let maxY = 0;

    for (let i = 0; i <= samples; i += 1) {
      const s = i / samples;
      const x =
        modelId === 'ai-conservation-gauss-law'
          ? (2 * s - 1) * scaleA * 0.7
          : s * scaleA * 0.75;
      const y =
        modelId === 'ai-conservation-gauss-law'
          ? (s - 0.5) * scaleA * 0.6
          : s * scaleA * 0.5;
      const z =
        modelId === 'thomas-ex3-cylinder-flux'
          ? s * 2 * scaleA
          : s * scaleA * 0.6;
      const pt = evaluateDivFieldPoint(
        modelId,
        x,
        y,
        z,
        scaleA,
        signMultiplier
      );
      rows.push({ s, div: pt.divergence });
      minY = Math.min(minY, pt.divergence);
      maxY = Math.max(maxY, pt.divergence);
    }

    const span = Math.max(maxY - minY, 0.5);
    const yLo = minY - 0.15 * span;
    const yHi = maxY + 0.15 * span;

    const mapX = (s: number) => padL + s * plotW;
    const mapY = (val: number) =>
      padT + ((yHi - val) / Math.max(yHi - yLo, 1e-6)) * plotH;

    const curve = rows
      .map((r) => `${roundSvg(mapX(r.s))},${roundSvg(mapY(r.div))}`)
      .join(' ');
    const zeroY = mapY(0);
    const probeX = mapX(probeFrac);
    const probeY = mapY(result.probe.divergence);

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
  }, [modelId, probeFrac, result.probe.divergence, scaleA, signMultiplier]);

  return (
    <section
      aria-labelledby="divthm-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            {t('badge')}
          </span>
          <h2
            id="divthm-studio-heading"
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
          data-testid="divthm-reset"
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
                data-testid={`divthm-model-${m.id}`}
                onClick={() => setModelId(m.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-emerald-700 bg-emerald-700 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <div className="text-xs font-bold">
                  {t(`models.${m.id}.name`)}
                </div>
                <div
                  className={`mt-1 text-[11px] leading-snug ${
                    active
                      ? 'text-emerald-100'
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
            {t('formulaRegionLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-slate-900 dark:text-slate-100">
            {spec.regionTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaFieldLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-sky-800 dark:text-sky-300">
            {spec.fieldTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaDivLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
            {spec.divTex}
          </code>
        </div>
        <div>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {t('formulaExactLabel')}
          </span>
          <code className="mt-1 block overflow-x-auto font-mono text-[11px] text-slate-800 dark:text-slate-200">
            {spec.exactTex}
          </code>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="divthm-scale-input"
              className="text-xs font-bold text-slate-800 dark:text-slate-200"
            >
              {t('scaleLabel')}
            </label>
            <input
              id="divthm-scale-input"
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
            className="mt-3 w-full accent-emerald-700"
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

        {/* Source vs Sink Toggle */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            {t('fieldSignLabel')}
          </span>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              data-testid="divthm-sign-source"
              aria-pressed={fieldSign === 'source'}
              onClick={() => setFieldSign('source')}
              className={`rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                fieldSign === 'source'
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t('signSource')}
            </button>
            <button
              type="button"
              data-testid="divthm-sign-sink"
              aria-pressed={fieldSign === 'sink'}
              onClick={() => setFieldSign('sink')}
              className={`rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                fieldSign === 'sink'
                  ? 'border-rose-700 bg-rose-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t('signSink')}
            </button>
          </div>
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-400">
            {t('fieldSignHint')}
          </p>
        </div>

        {/* Grid n */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center justify-between">
            <label
              htmlFor="divthm-grid-slider"
              className="text-xs font-bold text-slate-800 dark:text-slate-200"
            >
              {t('gridLabel')}
            </label>
            <span className="font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300">
              n = {gridN}
            </span>
          </div>
          <input
            id="divthm-grid-slider"
            type="range"
            min={4}
            max={16}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-3 w-full accent-emerald-700"
          />
          <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
            {t('gridHint', { voxels: result.voxels })}
          </p>
        </div>

        {/* Probe & Azimuth */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor="divthm-probe"
              className="font-bold text-slate-800 dark:text-slate-200"
            >
              {t('probeLabel')}
            </label>
            <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
              {Math.round(probeFrac * 100)}%
            </span>
          </div>
          <input
            id="divthm-probe"
            type="range"
            min={0.1}
            max={0.9}
            step={0.05}
            value={probeFrac}
            onChange={(e) => setProbeFrac(Number(e.target.value))}
            className="mt-1.5 w-full accent-amber-600"
          />

          <div className="mt-2 flex items-center justify-between text-xs">
            <label
              htmlFor="divthm-azimuth"
              className="font-bold text-slate-800 dark:text-slate-200"
            >
              {t('azimuthLabel')}
            </label>
            <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
              {azimuthDeg}°
            </span>
          </div>
          <input
            id="divthm-azimuth"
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
            data-testid="divthm-exact-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.exactValue, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-emerald-900 dark:text-emerald-200">
            {fieldSign === 'source' ? '+∇·F (Kaynak)' : '−∇·F (Yutak)'}
          </div>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/50 dark:bg-sky-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300">
            {t('kpiSurface')}
          </div>
          <div
            data-testid="divthm-surface-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.surfaceFlux, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-sky-900 dark:text-sky-200">
            ∬_∂D F·n dσ
          </div>
        </div>

        <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 dark:border-violet-900/50 dark:bg-violet-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-violet-800 dark:text-violet-300">
            {t('kpiVolume')}
          </div>
          <div
            data-testid="divthm-volume-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.volumeDiv, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-violet-900 dark:text-violet-200">
            ∭_D (∇·F) dV
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
            {t('kpiGap')}
          </div>
          <div
            data-testid="divthm-gap-value"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {fmtNum(result.gaussGap, locale, 6)}
          </div>
          <div className="mt-0.5 text-[11px] text-amber-900 dark:text-amber-200">
            |LHS − RHS|
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
            {t('kpiVoxels')}
          </div>
          <div
            data-testid="divthm-voxels-count"
            className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white"
          >
            {result.voxels}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
            {gridN} × {gridN} × {gridN}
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
                id="divthm-arrow-flux"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path
                  d="M 0 1 L 10 5 L 0 9 z"
                  fill={fieldSign === 'source' ? '#34d399' : '#fb7185'}
                />
              </marker>
            </defs>

            {scene3d.lines.map((pts, idx) => (
              <polyline
                key={`l-${idx}`}
                points={pts}
                fill="none"
                stroke="#334155"
                strokeWidth="1.2"
              />
            ))}

            {scene3d.arrows.map((a, idx) => (
              <line
                key={`a-${idx}`}
                x1={roundSvg(a.x1)}
                y1={roundSvg(a.y1)}
                x2={roundSvg(a.x2)}
                y2={roundSvg(a.y2)}
                stroke={fieldSign === 'source' ? '#34d399' : '#fb7185'}
                strokeWidth="2.2"
                markerEnd="url(#divthm-arrow-flux)"
              />
            ))}

            {/* Interior probe point */}
            <circle
              cx={roundSvg(scene3d.probeProj.sx)}
              cy={roundSvg(scene3d.probeProj.sy)}
              r="5"
              fill="#fbbf24"
              stroke="#0f172a"
              strokeWidth="1.5"
            />
          </svg>
        </figure>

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
            viewBox={`0 0 ${divProfile.w} ${divProfile.h}`}
            role="img"
            aria-label={t('svgProfileAria')}
            className="h-auto w-full"
          >
            <rect
              x={divProfile.padL}
              y={divProfile.padT}
              width={divProfile.plotW}
              height={divProfile.plotH}
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="1"
            />
            <line
              x1={divProfile.padL}
              y1={roundSvg(divProfile.zeroY)}
              x2={divProfile.padL + divProfile.plotW}
              y2={roundSvg(divProfile.zeroY)}
              stroke="#64748b"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1={roundSvg(divProfile.probeX)}
              y1={divProfile.padT}
              x2={roundSvg(divProfile.probeX)}
              y2={divProfile.padT + divProfile.plotH}
              stroke="#fbbf24"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <polyline
              points={divProfile.curve}
              fill="none"
              stroke={fieldSign === 'source' ? '#34d399' : '#fb7185'}
              strokeWidth="2.4"
            />
            <circle
              cx={roundSvg(divProfile.probeX)}
              cy={roundSvg(divProfile.probeY)}
              r="4.5"
              fill="#fbbf24"
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <text
              x={divProfile.padL - 6}
              y={divProfile.padT + 8}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="9"
            >
              {fmtNum(divProfile.yHi, locale, 1)}
            </text>
            <text
              x={divProfile.padL - 6}
              y={divProfile.padT + divProfile.plotH}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="9"
            >
              {fmtNum(divProfile.yLo, locale, 1)}
            </text>
            <text
              x={divProfile.padL + divProfile.plotW / 2}
              y={divProfile.h - 8}
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="10"
            >
              ∇·F(x, y, z)
            </text>
          </svg>
        </figure>
      </div>

      {/* Live Probe Telemetry */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40">
        <div className="font-bold text-slate-900 dark:text-slate-100">
          {t('probeReadoutTitle')}
        </div>
        <div className="mt-2 grid gap-2 font-mono text-[11px] sm:grid-cols-3">
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">
              (x, y, z) ={' '}
            </span>
            <span className="text-slate-900 dark:text-slate-100">
              ({fmtNum(result.probe.x, locale, 3)},{' '}
              {fmtNum(result.probe.y, locale, 3)},{' '}
              {fmtNum(result.probe.z, locale, 3)})
            </span>
          </div>
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">F = </span>
            <span className="text-sky-700 dark:text-sky-300">
              ({fmtNum(result.probe.fx, locale, 3)},{' '}
              {fmtNum(result.probe.fy, locale, 3)},{' '}
              {fmtNum(result.probe.fz, locale, 3)})
            </span>
          </div>
          <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
            <span className="text-slate-500 dark:text-slate-400">∇·F = </span>
            <span
              className={`font-bold ${
                result.probe.divergence >= 0
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {fmtNum(result.probe.divergence, locale, 4)}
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
              <th className="px-4 py-2.5">{t('colSurface')}</th>
              <th className="px-4 py-2.5">{t('colVolume')}</th>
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
                  {row.gridN}³ ({row.voxels})
                </td>
                <td className="px-4 py-2">
                  {fmtNum(row.surfaceFlux, locale, 6)}
                </td>
                <td className="px-4 py-2">
                  {fmtNum(row.volumeDiv, locale, 6)}
                </td>
                <td className="px-4 py-2 text-emerald-800 dark:text-emerald-300">
                  {fmtNum(row.gaussGap, locale, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
