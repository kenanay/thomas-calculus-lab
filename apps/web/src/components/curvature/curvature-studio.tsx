'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateCurvature,
  getCurvatureModel,
  listCurvatureModels
} from '@calculus/math-core';
import { parseLocalizedNumber } from '@calculus/localization';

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

type Vec3 = readonly [number, number, number];

function isoRaw(v: Vec3): { u: number; w: number } {
  return {
    u: v[1] - v[0] * 0.65,
    w: -(v[2] * 0.72 - v[0] * 0.36 - v[1] * 0.22)
  };
}

function defaultParameterFor(modelId: string): number {
  const spec = getCurvatureModel(modelId);
  return Math.min(spec.maxT, Math.max(spec.minT, 1.0));
}

export function CurvatureStudio() {
  const t = useTranslations('CurvatureLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listCurvatureModels(), []);
  const [modelId, setModelId] = useState('helix-345');
  const spec = useMemo(() => getCurvatureModel(modelId), [modelId]);

  const initialDefault = defaultParameterFor('helix-345');
  const [parameterT, setParameterT] = useState<number>(initialDefault);
  const [textInput, setTextInput] = useState<string>(
    locale === 'tr'
      ? initialDefault.toFixed(2).replace('.', ',')
      : initialDefault.toFixed(2)
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () => evaluateCurvature(modelId, parameterT),
    [modelId, parameterT]
  );

  const formatNum = (val: number, digits = 4) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const formatVec = (v: Vec3, digits = 4) =>
    `⟨${formatNum(v[0], digits)}; ${formatNum(v[1], digits)}; ${formatNum(v[2], digits)}⟩`;

  const applyParameterT = (nextVal: number) => {
    const clamped = Math.min(spec.maxT, Math.max(spec.minT, nextVal));
    setParameterT(clamped);
    setTextInput(formatNum(clamped, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: string) => {
    const nextDefault = defaultParameterFor(nextId);
    setModelId(nextId);
    setParameterT(nextDefault);
    setTextInput(
      locale === 'tr'
        ? nextDefault.toFixed(2).replace('.', ',')
        : nextDefault.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    const def = defaultParameterFor(modelId);
    setParameterT(def);
    setTextInput(
      locale === 'tr' ? def.toFixed(2).replace('.', ',') : def.toFixed(2)
    );
    setInputError(null);
  };

  const handleApplyInput = () => {
    const parsed = parseLocalizedNumber(textInput, locale);
    if (!parsed.ok || !Number.isFinite(parsed.value)) {
      setInputError(t('inputError'));
      setTextInput(formatNum(parameterT, 2));
      return;
    }
    applyParameterT(parsed.value);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleApplyInput();
  };

  const sampleRows = useMemo(() => {
    const count = 5;
    const rows = [];
    for (let i = 0; i < count; i++) {
      const tSample = spec.minT + ((spec.maxT - spec.minT) * i) / (count - 1);
      const ev = evaluateCurvature(modelId, tSample);
      const dotTN =
        ev.unitTangent[0] * ev.unitNormal[0] +
        ev.unitTangent[1] * ev.unitNormal[1] +
        ev.unitTangent[2] * ev.unitNormal[2];
      rows.push({ ...ev, dotTN });
    }
    return rows;
  }, [modelId, spec.minT, spec.maxT]);

  const {
    curvePath,
    oscCirclePath,
    pos2D,
    oscCenter2D,
    tangentTip2D,
    normalTip2D
  } = useMemo(() => {
    const steps = 72;
    const curve3D: Vec3[] = [];
    for (let i = 0; i <= steps; i++) {
      const tau = spec.minT + ((spec.maxT - spec.minT) * i) / steps;
      curve3D.push(spec.position(tau));
    }

    // Build osculating circle points if radius is finite and reasonably bounded
    const hasOsc =
      Number.isFinite(result.radiusOfCurvature) &&
      result.radiusOfCurvature > 1e-6 &&
      result.radiusOfCurvature < 60 &&
      result.unitNormal.some((x) => Math.abs(x) > 1e-6);

    const visualRho = hasOsc ? Math.min(result.radiusOfCurvature, 18) : 0;
    const osc3D: Vec3[] = [];
    if (hasOsc) {
      const oscCenterVisual: Vec3 = [
        result.position[0] + visualRho * result.unitNormal[0],
        result.position[1] + visualRho * result.unitNormal[1],
        result.position[2] + visualRho * result.unitNormal[2]
      ];
      const circSteps = 48;
      for (let i = 0; i <= circSteps; i++) {
        const th = (2 * Math.PI * i) / circSteps;
        const cosTh = Math.cos(th);
        const sinTh = Math.sin(th);
        osc3D.push([
          oscCenterVisual[0] +
            visualRho *
              (cosTh * -result.unitNormal[0] + sinTh * result.unitTangent[0]),
          oscCenterVisual[1] +
            visualRho *
              (cosTh * -result.unitNormal[1] + sinTh * result.unitTangent[1]),
          oscCenterVisual[2] +
            visualRho *
              (cosTh * -result.unitNormal[2] + sinTh * result.unitTangent[2])
        ]);
      }
    }

    const allRaw = [
      ...curve3D.map(isoRaw),
      ...osc3D.slice(0, 12).map(isoRaw),
      isoRaw(result.position)
    ];

    let minU = Infinity;
    let maxU = -Infinity;
    let minW = Infinity;
    let maxW = -Infinity;
    for (const pt of allRaw) {
      if (pt.u < minU) minU = pt.u;
      if (pt.u > maxU) maxU = pt.u;
      if (pt.w < minW) minW = pt.w;
      if (pt.w > maxW) maxW = pt.w;
    }

    const spanU = Math.max(1e-6, maxU - minU);
    const spanW = Math.max(1e-6, maxW - minW);
    const scale = Math.min(410 / spanU, 240 / spanW);
    const midU = (minU + maxU) / 2;
    const midW = (minW + maxW) / 2;

    const toSvg = (v: Vec3) => {
      const r = isoRaw(v);
      return {
        x: 290 + (r.u - midU) * scale,
        y: 185 + (r.w - midW) * scale
      };
    };

    const cPath = curve3D
      .map((pt, i) => {
        const s = toSvg(pt);
        return `${i === 0 ? 'M' : 'L'} ${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
      })
      .join(' ');

    const oPath =
      osc3D.length > 0
        ? osc3D
            .map((pt, i) => {
              const s = toSvg(pt);
              return `${i === 0 ? 'M' : 'L'} ${s.x.toFixed(1)} ${s.y.toFixed(1)}`;
            })
            .join(' ') + ' Z'
        : '';

    const pSvg = toSvg(result.position);
    const dirTip = (unitVec: Vec3, lenPx = 56) => {
      const p0 = isoRaw(result.position);
      const p1 = isoRaw([
        result.position[0] + unitVec[0],
        result.position[1] + unitVec[1],
        result.position[2] + unitVec[2]
      ]);
      const du = p1.u - p0.u;
      const dw = p1.w - p0.w;
      const mag = Math.hypot(du, dw) || 1;
      return {
        x: pSvg.x + (du / mag) * lenPx,
        y: pSvg.y + (dw / mag) * lenPx
      };
    };

    const oscCen = hasOsc
      ? toSvg([
          result.position[0] + visualRho * result.unitNormal[0],
          result.position[1] + visualRho * result.unitNormal[1],
          result.position[2] + visualRho * result.unitNormal[2]
        ])
      : null;

    return {
      curvePath: cPath,
      oscCirclePath: oPath,
      pos2D: pSvg,
      oscCenter2D: oscCen,
      tangentTip2D: dirTip(result.unitTangent),
      normalTip2D: dirTip(result.unitNormal)
    };
  }, [spec, result]);

  return (
    <section
      aria-labelledby="curvature-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
        <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
          {t('badge')}
        </span>
        <h2
          id="curvature-studio-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          {t('title')}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {t('subtitle')}
        </p>
      </div>

      {/* Controls */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div>
          <label
            htmlFor="curvature-model-select"
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {t('modelLabel')}
          </label>
          <select
            id="curvature-model-select"
            value={modelId}
            onChange={(e) => handleModelChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-sky-900"
          >
            {models.map((m) => (
              <option key={m.id} value={m.id}>
                {locale === 'tr' ? m.nameTr : m.nameEn}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
            {locale === 'tr' ? spec.descriptionTr : spec.descriptionEn}
          </p>
        </div>

        <div>
          <label
            htmlFor="curvature-t-input"
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            {t('parameterLabel')} (t)
          </label>
          <form onSubmit={handleTextSubmit} className="flex items-center gap-2">
            <input
              type="text"
              id="curvature-t-input"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              onBlur={handleApplyInput}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-sky-900"
              aria-describedby={inputError ? 'curvature-t-error' : undefined}
            />
            <button
              type="submit"
              className="rounded-lg bg-sky-700 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-sky-800"
            >
              {t('applyButton')}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {t('resetButton')}
            </button>
          </form>
          {inputError && (
            <p
              id="curvature-t-error"
              role="alert"
              className="mt-1 text-xs font-medium text-rose-700 dark:text-rose-400"
            >
              {inputError}
            </p>
          )}
          <input
            type="range"
            min={spec.minT}
            max={spec.maxT}
            step={(spec.maxT - spec.minT) / 100}
            value={parameterT}
            onChange={(e) => applyParameterT(parseFloat(e.target.value))}
            className="mt-2 w-full accent-sky-600"
            aria-label={t('sliderLabel')}
          />
          <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
            {t('rangeHint', {
              min: formatNum(spec.minT, 2),
              max: formatNum(spec.maxT, 2)
            })}
          </p>
        </div>
      </div>

      {/* Computed Results */}
      <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <div
          data-testid="metric-curvature"
          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
        >
          <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
            {t('curvatureLabel')} κ(t)
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {formatNum(result.curvature, 6)}
          </div>
          {result.exactCurvature !== undefined && (
            <div className="mt-1 text-xs text-slate-700 dark:text-slate-300">
              {t('exactLabel')}: {formatNum(result.exactCurvature, 6)}
            </div>
          )}
        </div>

        <div
          data-testid="metric-radius"
          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
        >
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {t('radiusLabel')} ρ(t)
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {Number.isFinite(result.radiusOfCurvature)
              ? formatNum(result.radiusOfCurvature, 4)
              : '∞'}
          </div>
          <div className="mt-1 font-mono text-[11px] text-slate-700 dark:text-slate-300">
            {t('osculatingCenterLabel')}: {formatVec(result.osculatingCircleCenter, 2)}
          </div>
        </div>

        <div
          data-testid="metric-speed"
          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
        >
          <div className="text-xs font-bold text-violet-700 dark:text-violet-300">
            {t('speedLabel')} |v(t)|
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {formatNum(result.speed, 4)}
          </div>
        </div>

        <div
          data-testid="metric-position"
          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
        >
          <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
            {t('positionLabel')} r(t)
          </div>
          <div className="mt-1 font-mono text-xs text-slate-900 dark:text-slate-100">
            {formatVec(result.position)}
          </div>
        </div>

        <div
          data-testid="metric-tangent"
          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
        >
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {t('tangentLabel')} T(t)
          </div>
          <div className="mt-1 font-mono text-xs text-slate-900 dark:text-slate-100">
            {formatVec(result.unitTangent)}
          </div>
        </div>

        <div
          data-testid="metric-normal"
          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
        >
          <div className="text-xs font-bold text-violet-700 dark:text-violet-300">
            {t('normalLabel')} N(t)
          </div>
          <div className="mt-1 font-mono text-xs text-slate-900 dark:text-slate-100">
            {formatVec(result.unitNormal)}
          </div>
        </div>
      </div>

      {/* Formula Display */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/30">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('formulaTitle')}
        </h3>
        <div className="mt-2 space-y-2">
          <MathBlock
            tex="κ = |v × a| / |v|³"
            ariaLabel="Curvature formula: magnitude of velocity cross acceleration over speed cubed"
          />
          <MathBlock
            tex="N = (dT/dt) / |dT/dt|,  ρ = 1/κ,  Center = r + ρN"
            ariaLabel="Unit normal and radius of curvature"
          />
        </div>
      </div>

      {/* Live 3D Isometric Space Curve, Osculating Circle & T/N Vector Canvas */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-4">
        <svg
          viewBox="0 0 580 370"
          role="img"
          aria-label={t('canvasAria')}
          className="h-auto w-full"
        >
          <defs>
            <marker
              id="arrow-curv-t"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#34d399" />
            </marker>
            <marker
              id="arrow-curv-n"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#c084fc" />
            </marker>
          </defs>

          {/* Space curve path */}
          <path d={curvePath} fill="none" stroke="#818cf8" strokeWidth="3" />

          {/* Osculating circle */}
          {oscCirclePath ? (
            <path
              d={oscCirclePath}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
          ) : null}

          {/* Radius line to osculating circle center */}
          {oscCenter2D ? (
            <>
              <line
                x1={pos2D.x}
                y1={pos2D.y}
                x2={oscCenter2D.x}
                y2={oscCenter2D.y}
                stroke="#f59e0b"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <circle cx={oscCenter2D.x} cy={oscCenter2D.y} r="4" fill="#fbbf24" />
            </>
          ) : null}

          {/* Unit tangent T(t) */}
          <line
            x1={pos2D.x}
            y1={pos2D.y}
            x2={tangentTip2D.x}
            y2={tangentTip2D.y}
            stroke="#34d399"
            strokeWidth="2.8"
            markerEnd="url(#arrow-curv-t)"
          />
          <text
            x={tangentTip2D.x + 6}
            y={tangentTip2D.y - 4}
            fill="#6ee7b7"
            fontSize="12"
            fontWeight="bold"
            fontFamily="monospace"
          >
            T(t)
          </text>

          {/* Principal normal N(t) */}
          <line
            x1={pos2D.x}
            y1={pos2D.y}
            x2={normalTip2D.x}
            y2={normalTip2D.y}
            stroke="#c084fc"
            strokeWidth="2.8"
            markerEnd="url(#arrow-curv-n)"
          />
          <text
            x={normalTip2D.x + 6}
            y={normalTip2D.y + 4}
            fill="#e9d5ff"
            fontSize="12"
            fontWeight="bold"
            fontFamily="monospace"
          >
            N(t)
          </text>

          {/* Active point r(t) */}
          <circle
            cx={pos2D.x}
            cy={pos2D.y}
            r="6"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="2"
          />
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <span>{t('legend.curve')}</span>
          <span>{t('legend.osculatingCircle')}</span>
          <span>{t('legend.tangentAndNormal')}</span>
        </div>
      </div>

      {/* Accessible 5-Row Sample Table */}
      <div className="mt-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('table.title')}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colT')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colCurvature')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colRadius')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colSpeed')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colDotTN')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {sampleRows.map((row) => (
                <tr key={row.t} className="text-slate-700 dark:text-slate-300">
                  <td className="px-3 py-2">{formatNum(row.t, 2)}</td>
                  <td className="px-3 py-2">{formatNum(row.curvature, 6)}</td>
                  <td className="px-3 py-2">
                    {Number.isFinite(row.radiusOfCurvature)
                      ? formatNum(row.radiusOfCurvature, 4)
                      : '∞'}
                  </td>
                  <td className="px-3 py-2">{formatNum(row.speed, 4)}</td>
                  <td className="px-3 py-2">{formatNum(row.dotTN, 4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
