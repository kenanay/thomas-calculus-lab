'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateTaylor2D,
  evaluateTaylor2DSurfaceZ,
  getTaylor2DModel,
  listTaylor2DModels,
  type Taylor2DModelId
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

export function TaylorTwoVariablesStudio() {
  const t = useTranslations('TaylorTwoVariablesLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listTaylor2DModels(), []);
  const [modelId, setModelId] = useState<Taylor2DModelId>('thomas-ex1-exp-cos');
  const spec = useMemo(() => getTaylor2DModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [x0, setX0] = useState<number>(spec.defaultX0);
  const [y0, setY0] = useState<number>(spec.defaultY0);
  const [h, setH] = useState<number>(spec.defaultH);
  const [k, setK] = useState<number>(spec.defaultK);
  const [showT1, setShowT1] = useState<boolean>(true);
  const [showT2, setShowT2] = useState<boolean>(true);

  const [hInput, setHInput] = useState<string>(locale === 'tr' ? '0,40' : '0.40');
  const [kInput, setKInput] = useState<string>(locale === 'tr' ? '0,20' : '0.20');
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () => evaluateTaylor2D({ modelId, x0, y0, h, k }),
    [modelId, x0, y0, h, k]
  );

  const applyStep = (nextH: number, nextK: number) => {
    const ch = Math.min(spec.maxStep, Math.max(-spec.maxStep, nextH));
    const ck = Math.min(spec.maxStep, Math.max(-spec.maxStep, nextK));
    setH(ch);
    setK(ck);
    setHInput(formatNum(ch, 2));
    setKInput(formatNum(ck, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: Taylor2DModelId) => {
    const nextSpec = getTaylor2DModel(nextId);
    setModelId(nextId);
    setX0(nextSpec.defaultX0);
    setY0(nextSpec.defaultY0);
    setH(nextSpec.defaultH);
    setK(nextSpec.defaultK);
    setHInput(
      locale === 'tr'
        ? nextSpec.defaultH.toFixed(2).replace('.', ',')
        : nextSpec.defaultH.toFixed(2)
    );
    setKInput(
      locale === 'tr'
        ? nextSpec.defaultK.toFixed(2).replace('.', ',')
        : nextSpec.defaultK.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    setX0(spec.defaultX0);
    setY0(spec.defaultY0);
    applyStep(spec.defaultH, spec.defaultK);
    setShowT1(true);
    setShowT2(true);
  };

  const handleHalveStep = () => {
    applyStep(h * 0.5, k * 0.5);
  };

  const handleStepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ph = parseLocalizedNumber(hInput, locale);
    const pk = parseLocalizedNumber(kInput, locale);
    if (!ph.ok || !pk.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyStep(ph.value, pk.value);
  };

  const surface3DSvg = useMemo(() => {
    const spanXY = Math.max(0.55, spec.maxStep * 1.1);
    const zSpan = Math.max(1e-6, spec.zDisplayMax - spec.zDisplayMin);

    const project3D = (px: number, py: number, pz: number) => {
      const nx = (px - result.x0) / spanXY;
      const ny = (py - result.y0) / spanXY;
      const nz = Math.max(
        -1.25,
        Math.min(1.25, ((pz - spec.zDisplayMin) / zSpan) * 2 - 1)
      );
      return {
        x: 168 + (nx - ny) * 86,
        y: 164 + (nx + ny) * 38 - nz * 68
      };
    };

    const evalT1 = (px: number, py: number) =>
      result.z0 + result.fx * (px - result.x0) + result.fy * (py - result.y0);
    const evalT2 = (px: number, py: number) => {
      const dh = px - result.x0;
      const dk = py - result.y0;
      return (
        evalT1(px, py) +
        0.5 * (result.fxx * dh * dh + 2 * result.fxy * dh * dk + result.fyy * dk * dk)
      );
    };

    const gridN = 6;
    const fineN = 18;
    const trueWire: string[] = [];
    const t2Wire: string[] = [];

    for (let i = 0; i <= gridN; i++) {
      const uFixed = -spanXY + (2 * spanXY * i) / gridN;
      const segTrueX: string[] = [];
      const segTrueY: string[] = [];
      const segT2X: string[] = [];
      const segT2Y: string[] = [];

      for (let j = 0; j <= fineN; j++) {
        const uVar = -spanXY + (2 * spanXY * j) / fineN;

        const xA = result.x0 + uFixed;
        const yA = result.y0 + uVar;
        const pTrueA = project3D(xA, yA, evaluateTaylor2DSurfaceZ(spec.id, xA, yA));
        const pT2A = project3D(xA, yA, evalT2(xA, yA));
        segTrueX.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(pTrueA.x)} ${roundSvg(pTrueA.y)}`);
        segT2X.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(pT2A.x)} ${roundSvg(pT2A.y)}`);

        const xB = result.x0 + uVar;
        const yB = result.y0 + uFixed;
        const pTrueB = project3D(xB, yB, evaluateTaylor2DSurfaceZ(spec.id, xB, yB));
        const pT2B = project3D(xB, yB, evalT2(xB, yB));
        segTrueY.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(pTrueB.x)} ${roundSvg(pTrueB.y)}`);
        segT2Y.push(`${j === 0 ? 'M' : 'L'} ${roundSvg(pT2B.x)} ${roundSvg(pT2B.y)}`);
      }
      trueWire.push(segTrueX.join(' '), segTrueY.join(' '));
      t2Wire.push(segT2X.join(' '), segT2Y.join(' '));
    }

    const rPatch = spanXY * 0.85;
    const t1Poly = [
      project3D(result.x0 - rPatch, result.y0 - rPatch, evalT1(result.x0 - rPatch, result.y0 - rPatch)),
      project3D(result.x0 + rPatch, result.y0 - rPatch, evalT1(result.x0 + rPatch, result.y0 - rPatch)),
      project3D(result.x0 + rPatch, result.y0 + rPatch, evalT1(result.x0 + rPatch, result.y0 + rPatch)),
      project3D(result.x0 - rPatch, result.y0 + rPatch, evalT1(result.x0 - rPatch, result.y0 + rPatch))
    ]
      .map((c) => `${roundSvg(c.x)},${roundSvg(c.y)}`)
      .join(' ');

    const p0 = project3D(result.x0, result.y0, result.z0);
    const p1True = project3D(result.x1, result.y1, result.trueVal);
    const p1T1 = project3D(result.x1, result.y1, result.t1Val);
    const p1T2 = project3D(result.x1, result.y1, result.t2Val);

    return { trueWire, t2Wire, t1Poly, p0, p1True, p1T1, p1T2 };
  }, [spec, result]);

  const profile2DSvg = useMemo(() => {
    const left = 42;
    const right = 306;
    const top = 28;
    const bottom = 262;
    const sMin = -0.6;
    const sMax = 1.4;
    const n = 60;

    const eh = Math.abs(result.h) + Math.abs(result.k) < 1e-6 ? 0.2 : result.h;
    const ek = Math.abs(result.h) + Math.abs(result.k) < 1e-6 ? 0.1 : result.k;

    const samples: { s: number; z: number; t1: number; t2: number }[] = [];
    let zMin = result.z0;
    let zMax = result.z0;

    for (let i = 0; i <= n; i++) {
      const s = sMin + ((sMax - sMin) * i) / n;
      const sh = s * eh;
      const sk = s * ek;
      const z = evaluateTaylor2DSurfaceZ(spec.id, result.x0 + sh, result.y0 + sk);
      const t1 = result.z0 + result.fx * sh + result.fy * sk;
      const t2 =
        t1 + 0.5 * (result.fxx * sh * sh + 2 * result.fxy * sh * sk + result.fyy * sk * sk);
      samples.push({ s, z, t1, t2 });
      zMin = Math.min(zMin, z, t1, t2);
      zMax = Math.max(zMax, z, t1, t2);
    }

    const span = Math.max(0.4, zMax - zMin);
    const lo = zMin - span * 0.16;
    const hi = zMax + span * 0.16;

    const toSvg = (s: number, val: number) => ({
      x: left + ((s - sMin) / (sMax - sMin)) * (right - left),
      y: bottom - ((val - lo) / (hi - lo)) * (bottom - top)
    });

    const mkPath = (pick: (p: { z: number; t1: number; t2: number }) => number) =>
      samples
        .map((p, i) => {
          const pt = toSvg(p.s, pick(p));
          return `${i === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`;
        })
        .join(' ');

    const ptZero = toSvg(0, result.z0);
    const ptOneTrue = toSvg(1, result.trueVal);
    const ptOneT1 = toSvg(1, result.t1Val);
    const ptOneT2 = toSvg(1, result.t2Val);

    return {
      left,
      right,
      top,
      bottom,
      truePath: mkPath((p) => p.z),
      t1Path: mkPath((p) => p.t1),
      t2Path: mkPath((p) => p.t2),
      ptZero,
      ptOneTrue,
      ptOneT1,
      ptOneT2
    };
  }, [spec.id, result]);

  return (
    <section
      aria-labelledby="taylor-2d-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="taylor-2d-studio-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleHalveStep}
            className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
          >
            {t('halveStepButton')}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t('resetButton')}
          </button>
        </div>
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

      {/* Active Formulas + Surface Layer Toggles */}
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            {t('surfaceFormulaLabel')}
          </div>
          <MathBlock
            tex={`${spec.formulaTex}   |   ${spec.t2OriginTex}`}
            ariaLabel={t('surfaceFormulaLabel')}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {t('layerToggleLabel')}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={showT1}
              onClick={() => setShowT1((v) => !v)}
              className={`rounded-xl border px-3 py-1 text-xs font-bold transition ${
                showT1
                  ? 'border-amber-500 bg-amber-100 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                  : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              {t('toggleT1')}
            </button>
            <button
              type="button"
              aria-pressed={showT2}
              onClick={() => setShowT2((v) => !v)}
              className={`rounded-xl border px-3 py-1 text-xs font-bold transition ${
                showT2
                  ? 'border-emerald-600 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              {t('toggleT2')}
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
            <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
              |E₂| = {formatNum(result.absErr2, 6)}
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('surface3DAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            {/* True Surface Wireframe (Sky) */}
            {surface3DSvg.trueWire.map((d, idx) => (
              <path
                key={`tr-${idx}`}
                d={d}
                fill="none"
                stroke="rgba(2, 132, 199, 0.55)"
                strokeWidth="1.2"
              />
            ))}

            {/* T1 Tangent Plane Patch (Amber) */}
            {showT1 ? (
              <polygon
                points={surface3DSvg.t1Poly}
                fill="rgba(245, 158, 11, 0.2)"
                stroke="#d97706"
                strokeWidth="1.6"
                strokeDasharray="4 3"
              />
            ) : null}

            {/* T2 Quadratic Taylor Surface Wireframe (Emerald) */}
            {showT2
              ? surface3DSvg.t2Wire.map((d, idx) => (
                  <path
                    key={`t2-${idx}`}
                    d={d}
                    fill="none"
                    stroke="rgba(5, 150, 105, 0.72)"
                    strokeWidth="1.1"
                  />
                ))
              : null}

            {/* Expansion Point P0 */}
            <circle
              cx={roundSvg(surface3DSvg.p0.x)}
              cy={roundSvg(surface3DSvg.p0.y)}
              r="4.5"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            {/* Perturbed markers */}
            {showT1 ? (
              <circle
                cx={roundSvg(surface3DSvg.p1T1.x)}
                cy={roundSvg(surface3DSvg.p1T1.y)}
                r="3.8"
                fill="#d97706"
                stroke="#ffffff"
                strokeWidth="1.2"
              />
            ) : null}
            {showT2 ? (
              <circle
                cx={roundSvg(surface3DSvg.p1T2.x)}
                cy={roundSvg(surface3DSvg.p1T2.y)}
                r="3.8"
                fill="#059669"
                stroke="#ffffff"
                strokeWidth="1.2"
              />
            ) : null}
            <circle
              cx={roundSvg(surface3DSvg.p1True.x)}
              cy={roundSvg(surface3DSvg.p1True.y)}
              r="4"
              fill="#e11d48"
              stroke="#ffffff"
              strokeWidth="1.2"
            />

            <text x="12" y="18" fontSize="10" fontWeight="700" fill="#0284c7">
              ― f(x,y)
            </text>
            <text x="72" y="18" fontSize="10" fontWeight="700" fill="#d97706">
              -- T₁ (linear)
            </text>
            <text x="158" y="18" fontSize="10" fontWeight="700" fill="#059669">
              ― T₂ (quadratic)
            </text>
          </svg>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('profile2DTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              {result.improvementRatio !== null
                ? `${formatNum(result.improvementRatio, 1)}×`
                : '—'}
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
              x1={roundSvg(profile2DSvg.ptZero.x)}
              y1={roundSvg(profile2DSvg.top)}
              x2={roundSvg(profile2DSvg.ptZero.x)}
              y2={roundSvg(profile2DSvg.bottom)}
              stroke="rgba(148, 163, 184, 0.45)"
              strokeDasharray="3 3"
            />

            {/* True Surface Slice */}
            <path
              d={profile2DSvg.truePath}
              fill="none"
              stroke="#0284c7"
              strokeWidth="2.6"
            />
            {/* T1 Line */}
            {showT1 ? (
              <path
                d={profile2DSvg.t1Path}
                fill="none"
                stroke="#d97706"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            ) : null}
            {/* T2 Parabola */}
            {showT2 ? (
              <path
                d={profile2DSvg.t2Path}
                fill="none"
                stroke="#059669"
                strokeWidth="2.2"
                strokeDasharray="8 3"
              />
            ) : null}

            <circle
              cx={roundSvg(profile2DSvg.ptZero.x)}
              cy={roundSvg(profile2DSvg.ptZero.y)}
              r="4.5"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <circle
              cx={roundSvg(profile2DSvg.ptOneTrue.x)}
              cy={roundSvg(profile2DSvg.ptOneTrue.y)}
              r="4.2"
              fill="#e11d48"
              stroke="#ffffff"
              strokeWidth="1.2"
            />
            {showT2 ? (
              <circle
                cx={roundSvg(profile2DSvg.ptOneT2.x)}
                cy={roundSvg(profile2DSvg.ptOneT2.y)}
                r="3.8"
                fill="#059669"
              />
            ) : null}

            <text x="14" y="18" fontSize="10" fontWeight="700" fill="#0284c7">
              ― f(s)
            </text>
            <text x="64" y="18" fontSize="10" fontWeight="700" fill="#d97706">
              -- T₁(s)
            </text>
            <text x="122" y="18" fontSize="10" fontWeight="700" fill="#059669">
              -- T₂(s)
            </text>
          </svg>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40 lg:grid-cols-2">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="t2-x0-slider">{t('x0Label')}</label>
              <span className="font-mono">{formatNum(x0, 2)}</span>
            </div>
            <input
              id="t2-x0-slider"
              type="range"
              min={spec.minCoord}
              max={spec.maxCoord}
              step={0.05}
              value={x0}
              onChange={(e) => setX0(Number(e.target.value))}
              className="mt-1 w-full accent-sky-700"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="t2-y0-slider">{t('y0Label')}</label>
              <span className="font-mono">{formatNum(y0, 2)}</span>
            </div>
            <input
              id="t2-y0-slider"
              type="range"
              min={spec.minCoord}
              max={spec.maxCoord}
              step={0.05}
              value={y0}
              onChange={(e) => setY0(Number(e.target.value))}
              className="mt-1 w-full accent-sky-700"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="t2-h-slider">{t('hLabel')}</label>
              <span className="font-mono">{formatNum(h, 2)}</span>
            </div>
            <input
              id="t2-h-slider"
              type="range"
              min={-spec.maxStep}
              max={spec.maxStep}
              step={0.05}
              value={h}
              onChange={(e) => applyStep(Number(e.target.value), k)}
              className="mt-1 w-full accent-emerald-700"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="t2-k-slider">{t('kLabel')}</label>
              <span className="font-mono">{formatNum(k, 2)}</span>
            </div>
            <input
              id="t2-k-slider"
              type="range"
              min={-spec.maxStep}
              max={spec.maxStep}
              step={0.05}
              value={k}
              onChange={(e) => applyStep(h, Number(e.target.value))}
              className="mt-1 w-full accent-emerald-700"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <form
            onSubmit={handleStepSubmit}
            className="flex flex-wrap items-end gap-2"
          >
            <div className="min-w-[100px] flex-1">
              <label
                htmlFor="t2-h-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('hInputLabel')}
              </label>
              <input
                id="t2-h-input"
                type="text"
                inputMode="decimal"
                value={hInput}
                onChange={(e) => setHInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="min-w-[100px] flex-1">
              <label
                htmlFor="t2-k-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('kInputLabel')}
              </label>
              <input
                id="t2-k-input"
                type="text"
                inputMode="decimal"
                value={kInput}
                onChange={(e) => setKInput(e.target.value)}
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
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/50 dark:bg-sky-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300">
            {t('metrics.trueValue')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.trueVal, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            ({formatNum(result.x1, 2)}, {formatNum(result.y1, 2)})
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
            {t('metrics.t1Approx')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.t1Val, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            |E₁| = {formatNum(result.absErr1, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
            {t('metrics.t2Approx')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.t2Val, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            |E₂| = {formatNum(result.absErr2, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-indigo-800 dark:text-indigo-300">
            {t('metrics.newtonStep')}
          </div>
          <div className="mt-1 font-mono text-sm font-extrabold text-slate-900 dark:text-white">
            {result.newtonStep
              ? `(${formatNum(result.newtonStep[0], 3)}, ${formatNum(result.newtonStep[1], 3)})`
              : 'det H = 0'}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            det H = {formatNum(result.hessianDet, 3)}
          </div>
        </div>
      </div>

      {/* Cubic vs Quadratic Error Convergence Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-800/60">
            <tr>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.scale')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.step')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.trueVal')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.err1')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.err2')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.gain')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
            {result.scaleRows.map((row) => (
              <tr key={row.scale}>
                <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                  {formatNum(row.scale, 2)}×
                </td>
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                  ({formatNum(row.h, 3)}, {formatNum(row.k, 3)})
                </td>
                <td className="px-3 py-2 text-sky-700 dark:text-sky-300">
                  {formatNum(row.trueVal, 6)}
                </td>
                <td className="px-3 py-2 text-amber-700 dark:text-amber-300">
                  {formatNum(row.absErr1, 6)}
                </td>
                <td className="px-3 py-2 text-emerald-700 dark:text-emerald-300">
                  {formatNum(row.absErr2, 6)}
                </td>
                <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                  {row.improvementFactor !== null
                    ? `${formatNum(row.improvementFactor, 1)}×`
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
