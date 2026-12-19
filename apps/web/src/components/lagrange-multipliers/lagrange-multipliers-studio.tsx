'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateLagrangeMultiplier,
  evaluateLagrangePointOnConstraint,
  getLagrangeModel,
  listLagrangeModels,
  type LagrangeModelId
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

function buildLevelCurvePaths(
  modelId: LagrangeModelId,
  level: number,
  bound: number,
  toSvg: (x: number, y: number) => { x: number; y: number }
): string[] {
  const paths: string[] = [];

  if (modelId === 'thomas-ex1-hyperbola-ellipse') {
    if (Math.abs(level) < 1e-4) {
      const h1 = toSvg(-bound, 0);
      const h2 = toSvg(bound, 0);
      const v1 = toSvg(0, -bound);
      const v2 = toSvg(0, bound);
      return [
        `M ${roundSvg(h1.x)} ${roundSvg(h1.y)} L ${roundSvg(h2.x)} ${roundSvg(h2.y)}`,
        `M ${roundSvg(v1.x)} ${roundSvg(v1.y)} L ${roundSvg(v2.x)} ${roundSvg(v2.y)}`
      ];
    }
    const minAbsX = Math.max(0.08, Math.abs(level) / bound);
    if (minAbsX >= bound) return paths;
    const steps = 40;
    for (const sign of [-1, 1]) {
      const seg: string[] = [];
      for (let i = 0; i <= steps; i++) {
        const ax = minAbsX + ((bound - minAbsX) * i) / steps;
        const xVal = sign * ax;
        const yVal = level / xVal;
        if (Math.abs(yVal) <= bound) {
          const p = toSvg(xVal, yVal);
          seg.push(`${seg.length === 0 ? 'M' : 'L'} ${roundSvg(p.x)} ${roundSvg(p.y)}`);
        }
      }
      if (seg.length > 1) paths.push(seg.join(' '));
    }
    return paths;
  }

  if (modelId === 'thomas-ex2-circle-linear') {
    // 3x + 4y = level -> clip against [-bound, bound]^2
    const pts: { x: number; y: number }[] = [];
    for (const xEdge of [-bound, bound]) {
      const yVal = (level - 3 * xEdge) / 4;
      if (yVal >= -bound - 1e-6 && yVal <= bound + 1e-6) {
        pts.push({ x: xEdge, y: Math.max(-bound, Math.min(bound, yVal)) });
      }
    }
    for (const yEdge of [-bound, bound]) {
      const xVal = (level - 4 * yEdge) / 3;
      if (xVal > -bound + 1e-6 && xVal < bound - 1e-6) {
        pts.push({ x: xVal, y: yEdge });
      }
    }
    if (pts.length >= 2) {
      const p1 = toSvg(pts[0]!.x, pts[0]!.y);
      const p2 = toSvg(pts[1]!.x, pts[1]!.y);
      paths.push(
        `M ${roundSvg(p1.x)} ${roundSvg(p1.y)} L ${roundSvg(p2.x)} ${roundSvg(p2.y)}`
      );
    }
    return paths;
  }

  if (modelId === 'thomas-quadratic-circle') {
    if (level <= 1e-4) return paths;
    const rx = Math.sqrt(level);
    const ry = Math.sqrt(level / 2);
    const steps = 64;
    const seg: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = (2 * Math.PI * i) / steps;
      const p = toSvg(rx * Math.cos(t), ry * Math.sin(t));
      seg.push(`${i === 0 ? 'M' : 'L'} ${roundSvg(p.x)} ${roundSvg(p.y)}`);
    }
    paths.push(seg.join(' '));
    return paths;
  }

  // ai-ridge-l2-constraint: (x - 3)^2 + 2(y - 2)^2 = level
  if (level <= 1e-4) return paths;
  const rx = Math.sqrt(level);
  const ry = Math.sqrt(level / 2);
  const steps = 72;
  let current: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (2 * Math.PI * i) / steps;
    const xv = 3 + rx * Math.cos(t);
    const yv = 2 + ry * Math.sin(t);
    if (Math.abs(xv) <= bound && Math.abs(yv) <= bound) {
      const p = toSvg(xv, yv);
      current.push(
        `${current.length === 0 ? 'M' : 'L'} ${roundSvg(p.x)} ${roundSvg(p.y)}`
      );
    } else if (current.length > 1) {
      paths.push(current.join(' '));
      current = [];
    } else {
      current = [];
    }
  }
  if (current.length > 1) paths.push(current.join(' '));
  return paths;
}

export function LagrangeMultipliersStudio() {
  const t = useTranslations('LagrangeMultipliersLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listLagrangeModels(), []);
  const [modelId, setModelId] = useState<LagrangeModelId>(
    'thomas-ex1-hyperbola-ellipse'
  );
  const spec = useMemo(() => getLagrangeModel(modelId), [modelId]);

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const [angleDeg, setAngleDeg] = useState<number>(spec.defaultAngleDeg);
  const [angleInput, setAngleInput] = useState<string>(
    locale === 'tr' ? '45,0' : '45.0'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () => evaluateLagrangeMultiplier({ modelId, angleDeg }),
    [modelId, angleDeg]
  );

  const applyAngle = (nextDeg: number) => {
    const norm = ((nextDeg % 360) + 360) % 360;
    setAngleDeg(norm);
    setAngleInput(formatNum(norm, 1));
    setInputError(null);
  };

  const handleModelChange = (nextId: LagrangeModelId) => {
    const nextSpec = getLagrangeModel(nextId);
    setModelId(nextId);
    setAngleDeg(nextSpec.defaultAngleDeg);
    setAngleInput(
      locale === 'tr'
        ? nextSpec.defaultAngleDeg.toFixed(1).replace('.', ',')
        : nextSpec.defaultAngleDeg.toFixed(1)
    );
    setInputError(null);
  };

  const handleReset = () => {
    applyAngle(spec.defaultAngleDeg);
  };

  const handleAngleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseLocalizedNumber(angleInput, locale);
    if (!parsed.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyAngle(parsed.value);
  };

  const contourSvg = useMemo(() => {
    const cx = 168;
    const cy = 152;
    const halfSpan = 122;
    const bound = spec.plotBound;
    const scale = halfSpan / bound;
    const toSvg = (x: number, y: number) => ({
      x: cx + x * scale,
      y: cy - y * scale
    });

    const bgLevels =
      spec.id === 'thomas-ex1-hyperbola-ellipse'
        ? [-3, -2, -1, 1, 2, 3]
        : spec.id === 'thomas-ex2-circle-linear'
          ? [-25, -12.5, 0, 12.5, 25]
          : spec.id === 'thomas-quadratic-circle'
            ? [2, 4, 6, 8, 10]
            : [1, 3.1668, 8, 16, 28];

    const bgPaths = bgLevels.flatMap((lv) =>
      buildLevelCurvePaths(spec.id, lv, bound, toSvg)
    );
    const activeLevelPaths = buildLevelCurvePaths(
      spec.id,
      result.fVal,
      bound,
      toSvg
    );

    const pSvg = toSvg(result.x, result.y);
    const arrowLen = 46;
    const fNorm = Math.max(1e-6, result.gradFNorm);
    const gNorm = Math.max(1e-6, result.gradGNorm);
    const gradFTip = {
      x: pSvg.x + (result.fx / fNorm) * arrowLen,
      y: pSvg.y - (result.fy / fNorm) * arrowLen
    };
    const gradGTip = {
      x: pSvg.x + (result.gx / gNorm) * (arrowLen * 0.85),
      y: pSvg.y - (result.gy / gNorm) * (arrowLen * 0.85)
    };

    const optDots = spec.optima.map((opt) => ({
      ...opt,
      pt: toSvg(opt.x, opt.y)
    }));

    const unconstrainedMin =
      spec.id === 'ai-ridge-l2-constraint' ? toSvg(3, 2) : null;

    return {
      cx,
      cy,
      halfSpan,
      rxConstraint: spec.semiAxisX * scale,
      ryConstraint: spec.semiAxisY * scale,
      bgPaths,
      activeLevelPaths,
      pSvg,
      gradFTip,
      gradGTip,
      optDots,
      unconstrainedMin
    };
  }, [spec, result]);

  const profileSvg = useMemo(() => {
    const left = 42;
    const right = 306;
    const top = 28;
    const bottom = 262;
    const samples = 90;
    const pts: { deg: number; val: number }[] = [];
    let fMin = Infinity;
    let fMax = -Infinity;

    for (let i = 0; i <= samples; i++) {
      const deg = (360 * i) / samples;
      const ev = evaluateLagrangePointOnConstraint(spec.id, deg);
      pts.push({ deg, val: ev.fVal });
      if (ev.fVal < fMin) fMin = ev.fVal;
      if (ev.fVal > fMax) fMax = ev.fVal;
    }

    const span = Math.max(1, fMax - fMin);
    const lo = fMin - span * 0.16;
    const hi = fMax + span * 0.16;

    const toPlot = (deg: number, val: number) => ({
      x: left + (deg / 360) * (right - left),
      y: bottom - ((val - lo) / (hi - lo)) * (bottom - top)
    });

    const curvePath = pts
      .map((p, i) => {
        const pt = toPlot(p.deg, p.val);
        return `${i === 0 ? 'M' : 'L'} ${roundSvg(pt.x)} ${roundSvg(pt.y)}`;
      })
      .join(' ');

    const activePt = toPlot(result.angleDeg, result.fVal);
    const optMarkers = spec.optima.map((opt) => ({
      ...opt,
      pt: toPlot(opt.angleDeg, opt.fVal)
    }));

    return { left, right, top, bottom, curvePath, activePt, optMarkers };
  }, [spec, result]);

  return (
    <section
      aria-labelledby="lagrange-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="lagrange-studio-heading"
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

      {/* Active Formulas + Tangency Status */}
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            {t('problemFormulaLabel')}
          </div>
          <MathBlock
            tex={`${spec.objectiveTex}   |   ${spec.constraintTex}`}
            ariaLabel={t('problemFormulaLabel')}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              {t('tangencyStatusLabel')}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                  result.isStationary
                    ? 'border-emerald-300 bg-emerald-100 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                    : 'border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
                }`}
              >
                {result.isStationary ? t('statusTangent') : t('statusCrossing')}
              </span>
              <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
                ∠(∇f, ∇g) = {formatNum(result.angleBetweenGradsDeg, 1)}°
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {spec.optima.slice(0, 2).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => applyAngle(opt.angleDeg)}
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {t(`optKindShort.${opt.kind}`)} ({formatNum(opt.angleDeg, 1)}°)
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dual Visuals */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {/* Left: Tangency Contour + Constraint Curve + Gradients */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('tangencyPlotTitle')}
            </h3>
            <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
              f = {formatNum(result.fVal, 4)}
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('tangencyPlotAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            {/* Coordinate Axes */}
            <line
              x1={roundSvg(contourSvg.cx - contourSvg.halfSpan)}
              y1={roundSvg(contourSvg.cy)}
              x2={roundSvg(contourSvg.cx + contourSvg.halfSpan)}
              y2={roundSvg(contourSvg.cy)}
              stroke="#cbd5e1"
              strokeWidth="1"
            />
            <line
              x1={roundSvg(contourSvg.cx)}
              y1={roundSvg(contourSvg.cy - contourSvg.halfSpan)}
              x2={roundSvg(contourSvg.cx)}
              y2={roundSvg(contourSvg.cy + contourSvg.halfSpan)}
              stroke="#cbd5e1"
              strokeWidth="1"
            />

            {/* Background Objective Level Curves */}
            {contourSvg.bgPaths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke="rgba(148, 163, 184, 0.42)"
                strokeWidth="1"
              />
            ))}

            {/* Active Objective Level Curve f(x, y) = f(P) */}
            {contourSvg.activeLevelPaths.map((d, idx) => (
              <path
                key={`act-${idx}`}
                d={d}
                fill="none"
                stroke="#059669"
                strokeWidth="2.2"
                strokeDasharray="6 3"
              />
            ))}

            {/* Constraint Curve g(x, y) = 0 */}
            <ellipse
              cx={roundSvg(contourSvg.cx)}
              cy={roundSvg(contourSvg.cy)}
              rx={roundSvg(contourSvg.rxConstraint)}
              ry={roundSvg(contourSvg.ryConstraint)}
              fill="rgba(2, 132, 199, 0.06)"
              stroke="#0284c7"
              strokeWidth="2.6"
            />

            {/* Unconstrained min marker for Ridge model */}
            {contourSvg.unconstrainedMin ? (
              <circle
                cx={roundSvg(contourSvg.unconstrainedMin.x)}
                cy={roundSvg(contourSvg.unconstrainedMin.y)}
                r="4"
                fill="none"
                stroke="#64748b"
                strokeWidth="1.6"
              />
            ) : null}

            {/* Optima dots on constraint */}
            {contourSvg.optDots.map((opt) => (
              <circle
                key={opt.id}
                cx={roundSvg(opt.pt.x)}
                cy={roundSvg(opt.pt.y)}
                r="3.8"
                fill={opt.kind === 'constrained-max' ? '#4f46e5' : '#059669'}
                stroke="#ffffff"
                strokeWidth="1.2"
              />
            ))}

            {/* ∇f vector (emerald) */}
            <line
              x1={roundSvg(contourSvg.pSvg.x)}
              y1={roundSvg(contourSvg.pSvg.y)}
              x2={roundSvg(contourSvg.gradFTip.x)}
              y2={roundSvg(contourSvg.gradFTip.y)}
              stroke="#059669"
              strokeWidth="2.6"
            />
            <circle
              cx={roundSvg(contourSvg.gradFTip.x)}
              cy={roundSvg(contourSvg.gradFTip.y)}
              r="3"
              fill="#059669"
            />

            {/* ∇g vector (rose) */}
            <line
              x1={roundSvg(contourSvg.pSvg.x)}
              y1={roundSvg(contourSvg.pSvg.y)}
              x2={roundSvg(contourSvg.gradGTip.x)}
              y2={roundSvg(contourSvg.gradGTip.y)}
              stroke="#e11d48"
              strokeWidth="2.4"
              strokeDasharray="4 2"
            />
            <circle
              cx={roundSvg(contourSvg.gradGTip.x)}
              cy={roundSvg(contourSvg.gradGTip.y)}
              r="3"
              fill="#e11d48"
            />

            {/* Active Probe Point P */}
            <circle
              cx={roundSvg(contourSvg.pSvg.x)}
              cy={roundSvg(contourSvg.pSvg.y)}
              r="5"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="1.8"
            />

            <text x="12" y="18" fontSize="10" fontWeight="700" fill="#0284c7">
              ― g(x,y)=0
            </text>
            <text x="86" y="18" fontSize="10" fontWeight="700" fill="#059669">
              -- f=c &amp; ∇f
            </text>
            <text x="166" y="18" fontSize="10" fontWeight="700" fill="#e11d48">
              -- ∇g
            </text>
          </svg>
        </div>

        {/* Right: Objective f(θ) Along Constraint Curve */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('profileTitle')}
            </h3>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              θ = {formatNum(result.angleDeg, 1)}°
            </span>
          </div>

          <svg
            viewBox="0 0 336 296"
            role="img"
            aria-label={t('profileAria')}
            className="mt-2 h-auto w-full rounded-xl bg-white dark:bg-slate-900"
          >
            <line
              x1={roundSvg(profileSvg.left)}
              y1={roundSvg(profileSvg.bottom)}
              x2={roundSvg(profileSvg.right)}
              y2={roundSvg(profileSvg.bottom)}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <line
              x1={roundSvg(profileSvg.left)}
              y1={roundSvg(profileSvg.top)}
              x2={roundSvg(profileSvg.left)}
              y2={roundSvg(profileSvg.bottom)}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />

            <path
              d={profileSvg.curvePath}
              fill="none"
              stroke="#0284c7"
              strokeWidth="2.4"
            />

            {profileSvg.optMarkers.map((opt) => (
              <circle
                key={opt.id}
                cx={roundSvg(opt.pt.x)}
                cy={roundSvg(opt.pt.y)}
                r="4"
                fill={opt.kind === 'constrained-max' ? '#4f46e5' : '#059669'}
                stroke="#ffffff"
                strokeWidth="1.2"
              />
            ))}

            <line
              x1={roundSvg(profileSvg.activePt.x)}
              y1={roundSvg(profileSvg.top)}
              x2={roundSvg(profileSvg.activePt.x)}
              y2={roundSvg(profileSvg.bottom)}
              stroke="rgba(15, 23, 42, 0.25)"
              strokeDasharray="3 3"
            />
            <circle
              cx={roundSvg(profileSvg.activePt.x)}
              cy={roundSvg(profileSvg.activePt.y)}
              r="5.5"
              fill="#e11d48"
              stroke="#ffffff"
              strokeWidth="1.6"
            />

            <text x="38" y="280" fontSize="10" fill="#475569">
              0°
            </text>
            <text x="166" y="280" fontSize="10" fill="#475569">
              180°
            </text>
            <text x="288" y="280" fontSize="10" fill="#475569">
              360°
            </text>
            <text x="14" y="18" fontSize="10" fontWeight="700" fill="#0284c7">
              ― f(x(θ), y(θ)) on g = 0
            </text>
          </svg>
        </div>
      </div>

      {/* Parameter θ Slider & Localized Input */}
      <div className="mt-5 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40 lg:grid-cols-2">
        <div>
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <label htmlFor="lagrange-angle-slider">{t('angleSliderLabel')}</label>
            <span className="font-mono">
              {formatNum(angleDeg, 1)}° → ({formatNum(result.x, 3)},{' '}
              {formatNum(result.y, 3)})
            </span>
          </div>
          <input
            id="lagrange-angle-slider"
            type="range"
            min={0}
            max={360}
            step={1}
            value={angleDeg}
            onChange={(e) => applyAngle(Number(e.target.value))}
            className="mt-2 w-full accent-sky-700"
          />
        </div>

        <div className="flex flex-col justify-center">
          <form
            onSubmit={handleAngleSubmit}
            className="flex flex-wrap items-end gap-2"
          >
            <div className="min-w-[140px] flex-1">
              <label
                htmlFor="lagrange-angle-input"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
              >
                {t('angleInputLabel')}
              </label>
              <input
                id="lagrange-angle-input"
                type="text"
                inputMode="decimal"
                value={angleInput}
                onChange={(e) => setAngleInput(e.target.value)}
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
            {t('metrics.objectiveVal')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.fVal, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            g(x, y) = {formatNum(result.gResidual, 6)}
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-indigo-800 dark:text-indigo-300">
            {t('metrics.multiplier')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.effectiveLambda, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            (∇f · ∇g) / |∇g|²
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/50 dark:bg-rose-950/30">
          <div className="text-[11px] font-bold uppercase tracking-wide text-rose-800 dark:text-rose-300">
            {t('metrics.collinearity')}
          </div>
          <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
            {formatNum(result.collinearityCross, 6)}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            |sin φ| = {formatNum(result.alignmentSinAbs, 5)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            {t('metrics.gradients')}
          </div>
          <div className="mt-1 font-mono text-xs font-bold text-slate-900 dark:text-white">
            ∇f = &lt;{formatNum(result.fx, 2)}, {formatNum(result.fy, 2)}&gt;
            <br />
            ∇g = &lt;{formatNum(result.gx, 2)}, {formatNum(result.gy, 2)}&gt;
          </div>
        </div>
      </div>

      {/* Constrained Optima Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-800/60">
            <tr>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.point')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.angle')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.value')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.lambda')}
              </th>
              <th
                scope="col"
                className="px-3 py-2.5 font-bold text-slate-700 dark:text-slate-200"
              >
                {t('table.kind')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
            {result.optima.map((opt) => (
              <tr key={opt.id}>
                <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                  ({formatNum(opt.x, 4)}, {formatNum(opt.y, 4)})
                </td>
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                  {formatNum(opt.angleDeg, 2)}°
                </td>
                <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                  {formatNum(opt.fVal, 6)}
                </td>
                <td className="px-3 py-2 text-indigo-700 dark:text-indigo-300">
                  {formatNum(opt.lambda, 6)}
                </td>
                <td className="px-3 py-2 font-sans">
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-bold ${
                      opt.kind === 'constrained-max'
                        ? 'border-indigo-300 bg-indigo-100 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200'
                        : 'border-emerald-300 bg-emerald-100 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                    }`}
                  >
                    {t(`optKind.${opt.kind}`)}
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
