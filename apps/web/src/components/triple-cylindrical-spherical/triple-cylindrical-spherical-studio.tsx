'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateTripleCylindricalSpherical,
  getTripleCoordModel,
  getTripleCoordModels,
  isPointInTripleCoordRegion,
  type TripleCoordModelId,
  type TripleCoordSystem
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

const SYSTEMS: readonly TripleCoordSystem[] = [
  'cartesian',
  'cylindrical',
  'spherical'
];

export function TripleCylindricalSphericalStudio() {
  const t = useTranslations('TripleCylindricalSphericalLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => getTripleCoordModels(), []);
  const [modelId, setModelId] = useState<TripleCoordModelId>(
    'thomas-ex1-ice-cream-cone'
  );
  const [coordSystem, setCoordSystem] =
    useState<TripleCoordSystem>('spherical');
  const [gridN, setGridN] = useState<number>(10);
  const [probePhiDeg, setProbePhiDeg] = useState<number>(45);
  const [phiInput, setPhiInput] = useState<string>(
    locale === 'tr' ? '45,0' : '45.0'
  );
  const [probeRadius, setProbeRadius] = useState<number>(1.5);
  const [inputError, setInputError] = useState<string | null>(null);

  const spec = useMemo(() => getTripleCoordModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const result = useMemo(
    () =>
      evaluateTripleCylindricalSpherical({
        modelId,
        coordSystem,
        gridN,
        probePhiDeg,
        probeRadius
      }),
    [modelId, coordSystem, gridN, probePhiDeg, probeRadius]
  );

  const handleSelectModel = (nextId: TripleCoordModelId) => {
    const nextSpec = getTripleCoordModel(nextId);
    setModelId(nextId);
    setCoordSystem(nextSpec.recommendedSystem);
    setGridN(nextId === 'thomas-ex2-paraboloid-cylinder' ? 12 : 10);
    setInputError(null);
  };

  const handlePhiInputChange = (raw: string) => {
    setPhiInput(raw);
    const parsed = parseLocalizedNumber(raw, locale);
    if (!parsed.ok || parsed.value < 5 || parsed.value > 175) {
      setInputError(t('invalidPhiRange'));
      return;
    }
    setInputError(null);
    setProbePhiDeg(parsed.value);
  };

  const handlePhiSliderChange = (nextVal: number) => {
    setProbePhiDeg(nextVal);
    setPhiInput(formatNum(nextVal, 1));
    setInputError(null);
  };

  const activeBoundsTex =
    coordSystem === 'cartesian'
      ? spec.cartesianBoundsTex
      : coordSystem === 'cylindrical'
        ? spec.cylindricalBoundsTex
        : spec.sphericalBoundsTex;

  const activeDvTex =
    coordSystem === 'cartesian'
      ? 'dV = dx\\,dy\\,dz'
      : coordSystem === 'cylindrical'
        ? 'dV = r\\,dz\\,dr\\,d\\theta'
        : 'dV = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta';

  const bestSystemAtN: TripleCoordSystem =
    result.sphericalAbsError <= result.cylindricalAbsError &&
    result.sphericalAbsError <= result.cartesianAbsError
      ? 'spherical'
      : result.cylindricalAbsError <= result.cartesianAbsError
        ? 'cylindrical'
        : 'cartesian';

  const meridianViz = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 44;
    const padR = 20;
    const padT = 22;
    const padB = 34;

    const rSpan = 2.35;
    const zMinPlot =
      modelId === 'ai-spherical-exponential-pdf' ? -2.35 : -0.35;
    const zMaxPlot =
      modelId === 'thomas-ex2-paraboloid-cylinder' ? 4.35 : 2.35;

    const mapR = (rVal: number) =>
      padL + ((rVal + rSpan) / (2 * rSpan)) * (w - padL - padR);
    const mapZ = (zVal: number) =>
      padT +
      ((zMaxPlot - zVal) / (zMaxPlot - zMinPlot)) * (h - padT - padB);

    // Build exact meridian outline polygon in (r, z)
    const outlinePts: [number, number][] = [];
    if (modelId === 'thomas-ex1-ice-cream-cone') {
      outlinePts.push([0, 0]);
      outlinePts.push([Math.SQRT2, Math.SQRT2]);
      for (let i = 0; i <= 32; i += 1) {
        const ang = Math.PI / 4 - (i / 32) * (Math.PI / 2);
        outlinePts.push([2 * Math.sin(ang), 2 * Math.cos(ang)]);
      }
      outlinePts.push([-Math.SQRT2, Math.SQRT2]);
    } else if (modelId === 'thomas-ex2-paraboloid-cylinder') {
      for (let i = 0; i <= 40; i += 1) {
        const rVal = -2 + (i / 40) * 4;
        outlinePts.push([rVal, 4 - rVal * rVal]);
      }
      outlinePts.push([2, 0]);
      outlinePts.push([-2, 0]);
    } else if (modelId === 'thomas-ex3-hemisphere-radius') {
      for (let i = 0; i <= 40; i += 1) {
        const ang = -Math.PI / 2 + (i / 40) * Math.PI;
        outlinePts.push([2 * Math.sin(ang), 2 * Math.cos(ang)]);
      }
      outlinePts.push([2, 0]);
      outlinePts.push([-2, 0]);
    } else {
      for (let i = 0; i <= 48; i += 1) {
        const ang = (i / 48) * 2 * Math.PI;
        outlinePts.push([2 * Math.cos(ang), 2 * Math.sin(ang)]);
      }
    }

    const outlinePath = outlinePts
      .map(
        ([rv, zv], idx) =>
          `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapR(rv))} ${roundSvg(mapZ(zv))}`
      )
      .join(' ') + ' Z';

    const nVis = Math.min(gridN, 12);

    const rectCells: {
      readonly key: string;
      readonly x: string;
      readonly y: string;
      readonly width: string;
      readonly height: string;
    }[] = [];

    const wedgePaths: {readonly key: string; readonly d: string}[] = [];

    if (coordSystem === 'cartesian') {
      const rLim = spec.rMaxCyl;
      const dx = (2 * rLim) / nVis;
      const dz = (spec.zMaxCyl - spec.zMinCyl) / nVis;
      for (let i = 0; i < nVis; i += 1) {
        const x0 = -rLim + i * dx;
        const xc = x0 + 0.5 * dx;
        for (let k = 0; k < nVis; k += 1) {
          const z0 = spec.zMinCyl + k * dz;
          const zc = z0 + 0.5 * dz;
          if (!isPointInTripleCoordRegion(modelId, xc, 0, zc)) continue;
          const px0 = mapR(x0);
          const px1 = mapR(x0 + dx);
          const py0 = mapZ(z0 + dz);
          const py1 = mapZ(z0);
          rectCells.push({
            key: `cart-${i}-${k}`,
            x: roundSvg(px0),
            y: roundSvg(py0),
            width: roundSvg(Math.max(1, px1 - px0)),
            height: roundSvg(Math.max(1, py1 - py0))
          });
        }
      }
    } else if (coordSystem === 'cylindrical') {
      const rLim = spec.rMaxCyl;
      const dr = rLim / Math.max(4, Math.round(nVis / 2));
      const rings = Math.max(4, Math.round(nVis / 2));
      const zSlices = Math.max(4, Math.round(nVis / 2));
      for (const sign of [-1, 1] as const) {
        for (let i = 0; i < rings; i += 1) {
          const r0 = i * dr;
          const r1 = (i + 1) * dr;
          const rc = 0.5 * (r0 + r1);
          const r2 = rc * rc;
          let zLo = 0;
          let zHi = 0;
          if (modelId === 'thomas-ex1-ice-cream-cone') {
            zLo = rc;
            zHi = Math.sqrt(Math.max(0, 4 - r2));
          } else if (modelId === 'thomas-ex2-paraboloid-cylinder') {
            zLo = 0;
            zHi = Math.max(0, 4 - r2);
          } else if (modelId === 'thomas-ex3-hemisphere-radius') {
            zLo = 0;
            zHi = Math.sqrt(Math.max(0, 4 - r2));
          } else {
            const hh = Math.sqrt(Math.max(0, 4 - r2));
            zLo = -hh;
            zHi = hh;
          }
          const dz = (zHi - zLo) / zSlices;
          if (dz <= 0) continue;
          for (let k = 0; k < zSlices; k += 1) {
            const za = zLo + k * dz;
            const zb = za + dz;
            const ra = sign < 0 ? -r1 : r0;
            const rb = sign < 0 ? -r0 : r1;
            const px0 = mapR(ra);
            const px1 = mapR(rb);
            const py0 = mapZ(zb);
            const py1 = mapZ(za);
            rectCells.push({
              key: `cyl-${sign}-${i}-${k}`,
              x: roundSvg(px0),
              y: roundSvg(py0),
              width: roundSvg(Math.max(1, px1 - px0)),
              height: roundSvg(Math.max(1, py1 - py0))
            });
          }
        }
      }
    } else {
      const shells = Math.max(4, Math.round(nVis / 2));
      const bands = Math.max(4, Math.round(nVis / 2));
      const dRho = spec.rhoMaxSph / shells;
      const dPhi = spec.phiMaxSph / bands;
      for (const sign of [-1, 1] as const) {
        for (let i = 0; i < shells; i += 1) {
          const rho0 = i * dRho;
          const rho1 = (i + 1) * dRho;
          const rhoMid = 0.5 * (rho0 + rho1);
          for (let j = 0; j < bands; j += 1) {
            const phi0 = j * dPhi;
            const phi1 = (j + 1) * dPhi;
            const phiMid = 0.5 * (phi0 + phi1);
            const xc = sign * rhoMid * Math.sin(phiMid);
            const zc = rhoMid * Math.cos(phiMid);
            if (!isPointInTripleCoordRegion(modelId, xc, 0, zc)) continue;
            const pts: [number, number][] = [
              [sign * rho0 * Math.sin(phi0), rho0 * Math.cos(phi0)],
              [sign * rho1 * Math.sin(phi0), rho1 * Math.cos(phi0)],
              [
                sign * rho1 * Math.sin(phiMid),
                rho1 * Math.cos(phiMid)
              ],
              [sign * rho1 * Math.sin(phi1), rho1 * Math.cos(phi1)],
              [sign * rho0 * Math.sin(phi1), rho0 * Math.cos(phi1)],
              [
                sign * rho0 * Math.sin(phiMid),
                rho0 * Math.cos(phiMid)
              ]
            ];
            const d =
              pts
                .map(
                  ([rv, zv], idx) =>
                    `${idx === 0 ? 'M' : 'L'} ${roundSvg(mapR(rv))} ${roundSvg(mapZ(zv))}`
                )
                .join(' ') + ' Z';
            wedgePaths.push({
              key: `sph-${sign}-${i}-${j}`,
              d
            });
          }
        }
      }
    }

    const probeR = probeRadius * Math.sin(result.probePhiRad);
    const probeZ = probeRadius * Math.cos(result.probePhiRad);
    const origX = mapR(0);
    const origY = mapZ(0);
    const probePx = mapR(probeR);
    const probePy = mapZ(probeZ);

    // Small arc for polar angle phi from +z-axis
    const arcPts: string[] = [];
    const arcRad = Math.min(0.65, probeRadius * 0.45);
    for (let s = 0; s <= 18; s += 1) {
      const a = (s / 18) * result.probePhiRad;
      const ax = mapR(arcRad * Math.sin(a));
      const ay = mapZ(arcRad * Math.cos(a));
      arcPts.push(`${s === 0 ? 'M' : 'L'} ${roundSvg(ax)} ${roundSvg(ay)}`);
    }

    return {
      outlinePath,
      rectCells,
      wedgePaths,
      axisZ0Y: roundSvg(origY),
      axisR0X: roundSvg(origX),
      probePx: roundSvg(probePx),
      probePy: roundSvg(probePy),
      probeAxisFootX: roundSvg(origX),
      probeAxisFootY: roundSvg(probePy),
      phiArcPath: arcPts.join(' '),
      zMaxPlot
    };
  }, [
    modelId,
    coordSystem,
    gridN,
    spec.rMaxCyl,
    spec.zMinCyl,
    spec.zMaxCyl,
    spec.rhoMaxSph,
    spec.phiMaxSph,
    probeRadius,
    result.probePhiRad
  ]);

  const jacobianViz = useMemo(() => {
    const w = 380;
    const h = 300;
    const padL = 48;
    const padR = 20;
    const padT = 26;
    const padB = 38;

    const maxJ = Math.max(1.25, probeRadius * probeRadius * 1.15);
    const mapPhi = (deg: number) =>
      padL + (deg / 180) * (w - padL - padR);
    const mapJ = (jVal: number) =>
      padT + ((maxJ - jVal) / maxJ) * (h - padT - padB);

    const sphPts: string[] = [];
    const cylPts: string[] = [];
    for (let d = 0; d <= 180; d += 3) {
      const rad = (d * Math.PI) / 180;
      const sinP = Math.sin(rad);
      const px = mapPhi(d);
      const pySph = mapJ(probeRadius * probeRadius * sinP);
      const pyCyl = mapJ(probeRadius * sinP);
      sphPts.push(`${d === 0 ? 'M' : 'L'} ${roundSvg(px)} ${roundSvg(pySph)}`);
      cylPts.push(`${d === 0 ? 'M' : 'L'} ${roundSvg(px)} ${roundSvg(pyCyl)}`);
    }

    const baseY = mapJ(0);
    const sphAreaPath = `${sphPts.join(' ')} L ${roundSvg(mapPhi(180))} ${roundSvg(baseY)} L ${roundSvg(mapPhi(0))} ${roundSvg(baseY)} Z`;

    const cartY = mapJ(1);
    const probeX = mapPhi(probePhiDeg);
    const activeProbeY = mapJ(result.activeJacobianValue);

    return {
      sphPath: sphPts.join(' '),
      sphAreaPath,
      cylPath: cylPts.join(' '),
      cartY: roundSvg(cartY),
      baseY: roundSvg(baseY),
      probeX: roundSvg(probeX),
      activeProbeY: roundSvg(activeProbeY),
      topY: roundSvg(padT),
      leftX: roundSvg(padL),
      rightX: roundSvg(w - padR),
      midPhiX: roundSvg(mapPhi(90)),
      maxJLabel: maxJ.toFixed(1)
    };
  }, [probeRadius, probePhiDeg, result.activeJacobianValue]);

  return (
    <section
      aria-labelledby="triple-coord-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="triple-coord-studio-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>
      </div>

      {/* Model presets */}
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
                data-testid={`coord3d-model-${m.id}`}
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

      {/* Coordinate system partition switcher */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t('coordSwitcherLabel')}
          </span>
          <div
            className="mt-2 flex flex-wrap gap-2"
            role="group"
            aria-label={t('coordSwitcherLabel')}
          >
            {SYSTEMS.map((sys) => {
              const active = coordSystem === sys;
              return (
                <button
                  key={sys}
                  type="button"
                  data-testid={`coord3d-sys-${sys}`}
                  aria-pressed={active}
                  onClick={() => setCoordSystem(sys)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-indigo-700 bg-indigo-700 text-white shadow-sm'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {t(`systems.${sys}.label`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-[260px] flex-1 space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
            {t('activeIntegralLabel')}
          </div>
          <MathBlock tex={spec.fieldTex} ariaLabel="Integrand formula" />
          <MathBlock tex={activeBoundsTex} ariaLabel="Active coordinate bounds" />
          <MathBlock tex={activeDvTex} ariaLabel="Active volume element Jacobian" />
        </div>
      </div>

      {/* Sliders & localized input */}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="coord3d-grid-slider">{t('gridSliderLabel')}</label>
            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
              n = {gridN} ({gridN * gridN * gridN})
            </span>
          </div>
          <input
            id="coord3d-grid-slider"
            type="range"
            min={4}
            max={20}
            step={2}
            value={gridN}
            onChange={(e) => setGridN(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-700"
          />
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {t('gridSliderHint')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label htmlFor="coord3d-phi-slider">{t('phiSliderLabel')}</label>
            <span className="font-mono font-bold text-teal-800 dark:text-teal-300">
              φ = {formatNum(probePhiDeg, 1)}°
            </span>
          </div>
          <input
            id="coord3d-phi-slider"
            type="range"
            min={5}
            max={175}
            step={1}
            value={probePhiDeg}
            onChange={(e) => handlePhiSliderChange(Number(e.target.value))}
            className="mt-2 w-full accent-teal-800"
          />
          <div className="mt-2 flex items-center gap-2">
            <label
              htmlFor="coord3d-phi-input"
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {t('phiInputLabel')}
            </label>
            <input
              id="coord3d-phi-input"
              type="text"
              inputMode="decimal"
              value={phiInput}
              onChange={(e) => handlePhiInputChange(e.target.value)}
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
            <label htmlFor="coord3d-rho-slider">{t('rhoSliderLabel')}</label>
            <span className="font-mono font-bold text-emerald-800 dark:text-emerald-300">
              ρ = {formatNum(probeRadius, 2)}
            </span>
          </div>
          <input
            id="coord3d-rho-slider"
            type="range"
            min={0.25}
            max={2}
            step={0.05}
            value={probeRadius}
            onChange={(e) => setProbeRadius(Number(e.target.value))}
            className="mt-2 w-full accent-emerald-700"
          />
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">
            r = ρ sin φ = {formatNum(result.probeCylindricalJacobian, 3)} | z =
            ρ cos φ ={' '}
            {formatNum(probeRadius * Math.cos(result.probePhiRad), 3)}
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
            data-testid="coord3d-exact-value"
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
            {t('metricActiveLabel', {
              system: t(`systems.${coordSystem}.short`)
            })}
          </div>
          <div
            data-testid="coord3d-active-value"
            className="mt-1 font-mono text-2xl font-extrabold text-indigo-950 dark:text-indigo-100"
          >
            {formatNum(result.activeSum, 6)}
          </div>
          <div className="mt-1 text-[11px] text-indigo-800 dark:text-indigo-300">
            |Δ| = {formatNum(result.activeAbsError, 6)} (
            {formatNum(result.activeRelErrorPct, 2)}%)
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
            {t('metricJacobianLabel')}
          </div>
          <div
            data-testid="coord3d-jacobian-value"
            className="mt-1 font-mono text-2xl font-extrabold text-emerald-950 dark:text-emerald-100"
          >
            {formatNum(result.activeJacobianValue, 4)}
          </div>
          <div className="mt-1 text-[11px] text-emerald-900 dark:text-emerald-300">
            J_cart=1 | J_cyl={formatNum(result.probeCylindricalJacobian, 3)} |
            J_sph={formatNum(result.probeSphericalJacobian, 3)}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="text-xs font-semibold text-amber-900 dark:text-amber-200">
            {t('metricWinnerLabel')}
          </div>
          <div
            data-testid="coord3d-winner-value"
            className="mt-1 text-lg font-extrabold text-amber-950 dark:text-amber-100"
          >
            {t(`systems.${bestSystemAtN}.short`)}
          </div>
          <div className="mt-1 font-mono text-[11px] text-amber-900 dark:text-amber-200">
            Cart:{formatNum(result.cartesianAbsError, 3)} | Cyl:
            {formatNum(result.cylindricalAbsError, 3)} | Sph:
            {formatNum(result.sphericalAbsError, 3)}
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
              {t(`systems.${coordSystem}.short`)}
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
              x1="44"
              y1={meridianViz.axisZ0Y}
              x2="360"
              y2={meridianViz.axisZ0Y}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <line
              x1={meridianViz.axisR0X}
              y1="16"
              x2={meridianViz.axisR0X}
              y2="270"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />

            {/* Exact meridian boundary */}
            <path
              d={meridianViz.outlinePath}
              fill="rgba(20, 184, 166, 0.10)"
              stroke="#0f766e"
              strokeWidth="2"
            />

            {/* Partition cells */}
            {meridianViz.rectCells.map((cell) => (
              <rect
                key={cell.key}
                x={cell.x}
                y={cell.y}
                width={cell.width}
                height={cell.height}
                fill={
                  coordSystem === 'cartesian'
                    ? 'rgba(100, 116, 139, 0.22)'
                    : 'rgba(16, 185, 129, 0.24)'
                }
                stroke={
                  coordSystem === 'cartesian' ? '#475569' : '#047857'
                }
                strokeWidth="0.9"
              />
            ))}

            {meridianViz.wedgePaths.map((w) => (
              <path
                key={w.key}
                d={w.d}
                fill="rgba(79, 70, 229, 0.20)"
                stroke="#4338ca"
                strokeWidth="0.9"
              />
            ))}

            {/* Polar angle phi arc */}
            <path
              d={meridianViz.phiArcPath}
              fill="none"
              stroke="#d97706"
              strokeWidth="2"
            />

            {/* Probe radius rho vector & cylindrical r projection */}
            <line
              x1={meridianViz.axisR0X}
              y1={meridianViz.axisZ0Y}
              x2={meridianViz.probePx}
              y2={meridianViz.probePy}
              stroke="#b91c1c"
              strokeWidth="2"
            />
            <line
              x1={meridianViz.probeAxisFootX}
              y1={meridianViz.probeAxisFootY}
              x2={meridianViz.probePx}
              y2={meridianViz.probePy}
              stroke="#059669"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <circle
              cx={meridianViz.probePx}
              cy={meridianViz.probePy}
              r="5"
              fill="#b91c1c"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            {/* Axis captions */}
            <text
              x={meridianViz.axisR0X}
              y="14"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#475569"
            >
              +z (max {meridianViz.zMaxPlot.toFixed(1)})
            </text>
            <text
              x="355"
              y="286"
              textAnchor="end"
              fontSize="11"
              fontWeight="700"
              fill="#475569"
            >
              r = √(x²+y²)
            </text>
            <text
              x="50"
              y="286"
              fontSize="10"
              fill="#b91c1c"
              fontWeight="700"
            >
              ρ={formatNum(probeRadius, 2)}, φ={formatNum(probePhiDeg, 0)}°
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('rightVizTitle')}
            </h3>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
              ρ = {formatNum(probeRadius, 2)}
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
              x1={jacobianViz.leftX}
              y1={jacobianViz.baseY}
              x2={jacobianViz.rightX}
              y2={jacobianViz.baseY}
              stroke="#64748b"
              strokeWidth="1.2"
            />
            <line
              x1={jacobianViz.leftX}
              y1={jacobianViz.topY}
              x2={jacobianViz.leftX}
              y2={jacobianViz.baseY}
              stroke="#64748b"
              strokeWidth="1.2"
            />

            {/* Spherical Jacobian area */}
            <path
              d={jacobianViz.sphAreaPath}
              fill="rgba(79, 70, 229, 0.14)"
            />

            {/* Cartesian J = 1 */}
            <line
              x1={jacobianViz.leftX}
              y1={jacobianViz.cartY}
              x2={jacobianViz.rightX}
              y2={jacobianViz.cartY}
              stroke="#64748b"
              strokeWidth="1.6"
              strokeDasharray="5 4"
            />

            {/* Cylindrical J = rho * sin(phi) */}
            <path
              d={jacobianViz.cylPath}
              fill="none"
              stroke="#059669"
              strokeWidth="2.2"
            />

            {/* Spherical J = rho^2 * sin(phi) */}
            <path
              d={jacobianViz.sphPath}
              fill="none"
              stroke="#4338ca"
              strokeWidth="2.6"
            />

            {/* Active phi marker */}
            <line
              x1={jacobianViz.probeX}
              y1={jacobianViz.topY}
              x2={jacobianViz.probeX}
              y2={jacobianViz.baseY}
              stroke="#d97706"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle
              cx={jacobianViz.probeX}
              cy={jacobianViz.activeProbeY}
              r="5.5"
              fill="#d97706"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            {/* Labels */}
            <text
              x="44"
              y={jacobianViz.topY}
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              {jacobianViz.maxJLabel}
            </text>
            <text
              x="44"
              y={jacobianViz.baseY}
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              0
            </text>
            <text
              x={jacobianViz.leftX}
              y="282"
              textAnchor="middle"
              fontSize="10"
              fill="#475569"
            >
              0°
            </text>
            <text
              x={jacobianViz.midPhiX}
              y="282"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#4338ca"
            >
              90° (ekvator)
            </text>
            <text
              x={jacobianViz.rightX}
              y="282"
              textAnchor="end"
              fontSize="10"
              fill="#475569"
            >
              180°
            </text>

            <text
              x="60"
              y="20"
              fontSize="10"
              fontWeight="700"
              fill="#4338ca"
            >
              — ρ²sinφ
            </text>
            <text
              x="130"
              y="20"
              fontSize="10"
              fontWeight="700"
              fill="#059669"
            >
              — r = ρsinφ
            </text>
            <text
              x="220"
              y="20"
              fontSize="10"
              fontWeight="700"
              fill="#475569"
            >
              -- J_cart = 1
            </text>
          </svg>
        </div>
      </div>

      {/* 4-row Coordinate Convergence Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <tr>
              <th className="px-3 py-2.5 font-bold">{t('tableColGrid')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColCart')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColCyl')}</th>
              <th className="px-3 py-2.5 font-bold">{t('tableColSph')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {result.comparisonRows.map((row) => (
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
                  {formatNum(row.cartesianSum, 5)}{' '}
                  <span className="text-slate-500">
                    (|Δ|={formatNum(row.cartesianErr, 4)})
                  </span>
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.cylindricalSum, 5)}{' '}
                  <span className="text-emerald-800 dark:text-emerald-300">
                    (|Δ|={formatNum(row.cylindricalErr, 4)})
                  </span>
                </td>
                <td className="px-3 py-2 font-mono">
                  {formatNum(row.sphericalSum, 5)}{' '}
                  <span className="text-indigo-800 dark:text-indigo-300">
                    (|Δ|={formatNum(row.sphericalErr, 4)})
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
