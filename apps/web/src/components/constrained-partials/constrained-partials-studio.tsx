'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateConstrainedPartials,
  evaluateConstrainedSurfaceZ,
  evaluateConstrainedW,
  evaluateYForFixedZ,
  getConstrainedPartialModel,
  listConstrainedPartialModels,
  type ConstrainedFixedVar,
  type ConstrainedPartialModelId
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

export function ConstrainedPartialsStudio() {
  const t = useTranslations('ConstrainedPartialsLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listConstrainedPartialModels(), []);
  const [modelId, setModelId] = useState<ConstrainedPartialModelId>(
    'thomas-ex1-paraboloid-constraint'
  );
  const spec = useMemo(() => getConstrainedPartialModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [x, setX] = useState<number>(spec.defaultX);
  const [y, setY] = useState<number>(spec.defaultY);
  const [fixedMode, setFixedMode] = useState<ConstrainedFixedVar>('y-fixed');
  const [xInput, setXInput] = useState<string>(locale === 'tr' ? '2,00' : '2.00');
  const [yInput, setYInput] = useState<string>(locale === 'tr' ? '1,00' : '1.00');
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () => evaluateConstrainedPartials({ modelId, x, y }),
    [modelId, x, y]
  );

  const applyPoint = (nextX: number, nextY: number) => {
    const cx = Math.min(spec.maxX, Math.max(spec.minX, nextX));
    const cy = Math.min(spec.maxY, Math.max(spec.minY, nextY));
    setX(cx);
    setY(cy);
    setXInput(formatNum(cx, 2));
    setYInput(formatNum(cy, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: ConstrainedPartialModelId) => {
    const nextSpec = getConstrainedPartialModel(nextId);
    setModelId(nextId);
    setX(nextSpec.defaultX);
    setY(nextSpec.defaultY);
    setXInput(
      locale === 'tr'
        ? nextSpec.defaultX.toFixed(2).replace('.', ',')
        : nextSpec.defaultX.toFixed(2)
    );
    setYInput(
      locale === 'tr'
        ? nextSpec.defaultY.toFixed(2).replace('.', ',')
        : nextSpec.defaultY.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    setFixedMode('y-fixed');
    applyPoint(spec.defaultX, spec.defaultY);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const px = parseLocalizedNumber(xInput, locale);
    const py = parseLocalizedNumber(yInput, locale);
    if (!px.ok || !py.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyPoint(px.value, py.value);
  };

  const surface3DSvg = useMemo(() => {
    const xMid = 0.5 * (spec.minX + spec.maxX);
    const xHalf = Math.max(1e-6, 0.5 * (spec.maxX - spec.minX));
    const yMid = 0.5 * (spec.minY + spec.maxY);
    const yHalf = Math.max(1e-6, 0.5 * (spec.maxY - spec.minY));
    const zSpan = Math.max(1e-6, spec.zDisplayMax - spec.zDisplayMin);

    const project3D = (px: number, py: number, pz: number) => {
      const nx = (px - xMid) / xHalf;
      const ny = (py - yMid) / yHalf;
      const nz = Math.max(
        -1.2,
        Math.min(1.2, ((pz - spec.zDisplayMin) / zSpan) * 2 - 1)
      );
      return {
        x: 168 + (nx - ny) * 84,
        y: 164 + (nx + ny) * 38 - nz * 68
      };
    };

    const gridN = 6;
    const fineN = 18;
    const wirePaths: string[] = [];

    for (let i = 0; i <= gridN; i++) {
      const fxVal = spec.minX + ((spec.maxX - spec.minX) * i) / gridN;
      const fyVal = spec.minY + ((spec.maxY - spec.minY) * i) / gridN;
      const segX: string[] = [];
      const segY: string[] = [];
      for (let j = 0; j <= fineN; j++) {
        const vx = spec.minX + ((spec.maxX - spec.minX) * j) / fineN;
        const vy = spec.minY + ((spec.maxY - spec.minY) * j) / fineN;
        const p1 = project3D(
          fxVal,
          vy,
          evaluateConstrainedSurfaceZ(spec.id, fxVal, vy)
        );
        const p2 = project3D(
          vx,
          fyVal,
          evaluateConstrainedSurfaceZ(spec.id, vx, fyVal)
        );
        segX.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(p1.x)} ${roundSvg(p1.y)}`);
        segY.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(p2.x)} ${roundSvg(p2.y)}`);
      }
      wirePaths.push(segX.join(' '), segY.join(' '));
    }

    // Curve 1: y = result.y fixed, x varies
    const yFixedSeg: string[] = [];
    for (let j = 0; j <= 32; j++) {
      const vx = spec.minX + ((spec.maxX - spec.minX) * j) / 32;
      const vz = evaluateConstrainedSurfaceZ(spec.id, vx, result.y);
      const p = project3D(vx, result.y, vz);
      yFixedSeg.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(p.x)} ${roundSvg(p.y)}`);
    }

    // Curve 2: z = result.z fixed, x varies around result.x
    const zFixedSeg: string[] = [];
    for (let j = 0; j <= 32; j++) {
      const vx = spec.minX + ((spec.maxX - spec.minX) * j) / 32;
      const vy = evaluateYForFixedZ(spec.id, vx, result.z);
      if (vy >= spec.minY * 0.7 && vy <= spec.maxY * 1.15) {
        const p = project3D(vx, vy, result.z);
        zFixedSeg.push(
          `${zFixedSeg.length === 0 ? 'M' : 'L'} ${roundSvg(p.x)} ${roundSvg(p.y)}`
        );
      }
    }

    const activePt = project3D(result.x, result.y, result.z);

    return {
      wirePaths,
      yFixedPath: yFixedSeg.join(' '),
      zFixedPath: zFixedSeg.join(' '),
      activePt
    };
  }, [spec, result]);

  const profile2DSvg = useMemo(() => {
    const left = 42;
    const right = 306;
    const top = 28;
    const bottom = 262;
    const halfDx = Math.min(0.45, (spec.maxX - spec.minX) * 0.25);
    const n = 40;

    const ptsYFixed: { dx: number; w: number }[] = [];
    const ptsZFixed: { dx: number; w: number }[] = [];
    const ptsNaive: { dx: number; w: number }[] = [];
    let wMin = result.w;
    let wMax = result.w;

    for (let i = 0; i <= n; i++) {
      const dx = -halfDx + (2 * halfDx * i) / n;
      const xv = Math.max(spec.minX * 0.5, result.x + dx);
      const zY = evaluateConstrainedSurfaceZ(spec.id, xv, result.y);
      const wY = evaluateConstrainedW(spec.id, xv, result.y, zY);
      const yZ = evaluateYForFixedZ(spec.id, xv, result.z);
      const wZ = evaluateConstrainedW(spec.id, xv, yZ, result.z);
      const wN = result.w + result.fx * dx;

      ptsYFixed.push({ dx, w: wY });
      ptsZFixed.push({ dx, w: wZ });
      ptsNaive.push({ dx, w: wN });
      wMin = Math.min(wMin, wY, wZ, wN);
      wMax = Math.max(wMax, wY, wZ, wN);
    }

    const span = Math.max(0.5, wMax - wMin);
    const lo = wMin - span * 0.16;
    const hi = wMax + span * 0.16;

    const toPlot = (dx: number, wVal: number) => ({
      x: left + ((dx + halfDx) / (2 * halfDx)) * (right - left),
      y: bottom - ((wVal - lo) / (hi - lo)) * (bottom - top)
    });

    const mkPath = (arr: { dx: number; w: number }[]) =>
      arr
        .map((p, i) => {
          const pt = toPlot(p.dx, p.w);
          return `${i === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`;
        })
        .join(' ');

    const centerPt = toPlot(0, result.w);

    return {
      left,
      right,
      top,
      bottom,
      yFixedPath: mkPath(ptsYFixed),
      zFixedPath: mkPath(ptsZFixed),
      naivePath: mkPath(ptsNaive),
      centerPt
    };
  }, [spec, result]);

  const activeDerivative =
    fixedMode === 'y-fixed' ? result.dwDxYFixed : result.dwDxZFixed;

  return (
    <section
      aria-labelledby="constrained-partials-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="constrained-partials-studio-heading"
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
          onClick={handleReset}
          className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {t('resetButton')}
        </button>
      </div>

      {/* Model Selector */}
      <div
        role="group"
        aria-label={t('modelSelectorLabel')}
        className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {models.map((m) => {
          const active = m.id === modelId;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleModelChange(m.id)}
              className={`rounded-2xl border p-3 text-left transition ${
                active
                  ? 'border-sky-600 bg-sky-50/80 text-slate-900 shadow-xs dark:border-sky-400 dark:bg-sky-950/40 dark:text-white'
                  : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <div className="text-xs font-bold">
                {t(`models.${m.id}.name`)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                {m.shortLabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Formulas + Fixed-Variable Mode Switcher */}
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            {t('systemFormulaLabel')}
          </div>
          <MathBlock
            tex={`${spec.objectiveTex}   |   ${spec.constraintTex}`}
            ariaLabel={t('systemFormulaLabel')}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              {t('fixedVarLabel')}
            </div>
            <div className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
              {fixedMode === 'y-fixed' ? '(∂w/∂x)_y' : '(∂w/∂x)_z'} ={' '}
              {formatNum(activeDerivative, 6)}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={fixedMode === 'y-fixed'}
              onClick={() => setFixedMode('y-fixed')}
              className={`rounded-xl border px-3 py-1 text-xs font-bold transition ${
                fixedMode === 'y-fixed'
                  ? 'border-emerald-600 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {t('modeYFixed')}
            </button>
            <button
              type="button"
              aria-pressed={fixedMode === 'z-fixed'}
              onClick={() => setFixedMode('z-fixed')}
              className={`rounded-xl border px-3 py-1 text-xs font-bold transition ${
                fixedMode === 'z-fixed'
                  ? 'border-rose-600 bg-rose-100 text-rose-900 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200'
                  : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {t('modeZFixed')}
            </button>
          </div>
        </div>
      </div>

      {/* Dual Visuals */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('surface3DTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              P = ({formatNum(result.x, 2)}, {formatNum(result.y, 2)},{' '}
              {formatNum(result.z, 2)})
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('surface3DAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            {surface3DSvg.wirePaths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke="rgba(148, 163, 184, 0.45)"
                strokeWidth="1"
              />
            ))}

            {/* Constant-y slice on constraint surface (emerald) */}
            <path
              d={surface3DSvg.yFixedPath}
              fill="none"
              stroke="#059669"
              strokeWidth={fixedMode === 'y-fixed' ? '3.2' : '1.8'}
              opacity={fixedMode === 'y-fixed' ? 1 : 0.65}
            />

            {/* Constant-z contour on constraint surface (rose) */}
            {surface3DSvg.zFixedPath ? (
              <path
                d={surface3DSvg.zFixedPath}
                fill="none"
                stroke="#e11d48"
                strokeWidth={fixedMode === 'z-fixed' ? '3.2' : '1.8'}
                strokeDasharray="6 3"
                opacity={fixedMode === 'z-fixed' ? 1 : 0.65}
              />
            ) : null}

            <circle
              cx={roundSvg(surface3DSvg.activePt.x)}
              cy={roundSvg(surface3DSvg.activePt.y)}
              r="5.5"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="1.8"
            />

            <text x="12" y="18" fontSize="10" fontWeight="700" fill="#059669">
              ― y = y₀ (z dep.)
            </text>
            <text x="128" y="18" fontSize="10" fontWeight="700" fill="#e11d48">
              -- z = z₀ (y dep.)
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('profile2DTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              w = {formatNum(result.w, 4)}
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('profile2DAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            <line
              x1={roundSvg(profile2DSvg.left)}
              y1={roundSvg(profile2DSvg.bottom)}
              x2={roundSvg(profile2DSvg.right)}
              y2={roundSvg(profile2DSvg.bottom)}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <line
              x1={roundSvg(profile2DSvg.centerPt.x)}
              y1={roundSvg(profile2DSvg.top)}
              x2={roundSvg(profile2DSvg.centerPt.x)}
              y2={roundSvg(profile2DSvg.bottom)}
              stroke="rgba(148, 163, 184, 0.45)"
              strokeDasharray="3 3"
            />

            {/* Naive unconstrained slope f_x */}
            <path
              d={profile2DSvg.naivePath}
              fill="none"
              stroke="#64748b"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
            {/* Constrained y-fixed w(x) */}
            <path
              d={profile2DSvg.yFixedPath}
              fill="none"
              stroke="#059669"
              strokeWidth={fixedMode === 'y-fixed' ? '3' : '1.8'}
            />
            {/* Constrained z-fixed w(x) */}
            <path
              d={profile2DSvg.zFixedPath}
              fill="none"
              stroke="#e11d48"
              strokeWidth={fixedMode === 'z-fixed' ? '3' : '1.8'}
              strokeDasharray="6 3"
            />

            <circle
              cx={roundSvg(profile2DSvg.centerPt.x)}
              cy={roundSvg(profile2DSvg.centerPt.y)}
              r="5"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="1.6"
            />

            <text x="12" y="18" fontSize="10" fontWeight="700" fill="#059669">
              ― (∂w/∂x)_y
            </text>
            <text x="104" y="18" fontSize="10" fontWeight="700" fill="#e11d48">
              -- (∂w/∂x)_z
            </text>
            <text x="196" y="18" fontSize="10" fontWeight="700" fill="#475569">
              ··· f_x (naive)
            </text>
          </svg>
        </div>
      </div>

      {/* Sliders & Localized Input */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40 lg:grid-cols-2">
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="cp-x-slider">{t('xSliderLabel')}</label>
              <span className="font-mono">{formatNum(x, 2)}</span>
            </div>
            <input
              id="cp-x-slider"
              type="range"
              min={spec.minX}
              max={spec.maxX}
              step={0.1}
              value={x}
              onChange={(e) => applyPoint(Number(e.target.value), y)}
              className="mt-1 w-full accent-sky-700"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="cp-y-slider">{t('ySliderLabel')}</label>
              <span className="font-mono">{formatNum(y, 2)}</span>
            </div>
            <input
              id="cp-y-slider"
              type="range"
              min={spec.minY}
              max={spec.maxY}
              step={0.1}
              value={y}
              onChange={(e) => applyPoint(x, Number(e.target.value))}
              className="mt-1 w-full accent-sky-700"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <form
            onSubmit={handleSubmit}
            className="flex flex-wrap items-end gap-2"
          >
            <div className="min-w-[100px] flex-1">
              <label
                htmlFor="cp-x-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('xInputLabel')}
              </label>
              <input
                id="cp-x-input"
                type="text"
                inputMode="decimal"
                value={xInput}
                onChange={(e) => setXInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="min-w-[100px] flex-1">
              <label
                htmlFor="cp-y-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('yInputLabel')}
              </label>
              <input
                id="cp-y-input"
                type="text"
                inputMode="decimal"
                value={yInput}
                onChange={(e) => setYInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-sky-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-800"
            >
              {t('applyButton')}
            </button>
          </form>

          {inputError ? (
            <p role="alert" className="mt-2 text-xs font-semibold text-rose-700">
              {inputError}
            </p>
          ) : null}
        </div>
      </div>

      {/* 4 Live Metric Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            {t('metrics.yFixed')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.dwDxYFixed, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            (∂z/∂x)_y = {formatNum(result.dzDxYFixed, 4)}
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/50 dark:bg-rose-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-rose-800 dark:text-rose-300">
            {t('metrics.zFixed')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.dwDxZFixed, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            (∂y/∂x)_z = {formatNum(result.dyDxZFixed, 4)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            {t('metrics.naiveFx')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.fx, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            f_y = {formatNum(result.fy, 2)}, f_z = {formatNum(result.fz, 2)}
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-indigo-800 dark:text-indigo-300">
            {t('metrics.cyclic')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.cyclicProduct, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            (∂x/∂y)_z(∂y/∂z)_x(∂z/∂x)_y
          </div>
        </div>
      </div>

      {/* Direct vs Indirect Sensitivity Decomposition Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-800/60">
            <tr>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.mode')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.direct')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.indirect')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.total')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
            {result.comparisonRows.map((row) => (
              <tr key={row.mode}>
                <td className="px-3 py-2 font-sans font-semibold text-slate-900 dark:text-slate-100">
                  {t(`tableModes.${row.mode}`)}
                </td>
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                  {formatNum(row.directPart, 6)}
                </td>
                <td className="px-3 py-2 text-indigo-700 dark:text-indigo-300">
                  {formatNum(row.indirectPart, 6)}
                </td>
                <td className="px-3 py-2 font-bold text-slate-900 dark:text-slate-100">
                  {formatNum(row.totalDerivative, 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
