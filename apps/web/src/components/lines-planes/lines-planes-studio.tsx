'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateLinesPlanes,
  getLinesPlanesModel,
  listLinesPlanesModels,
  type LinesPlanesModelId,
  type Vector3D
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

function projectIso3D(v: Vector3D): { x: number; y: number } {
  const cx = 290;
  const cy = 195;
  const scale = 19;
  const px = cx + (v.y - v.x * 0.65) * scale;
  const py = cy - (v.z - v.x * 0.38 - v.y * 0.22) * scale;
  return { x: px, y: py };
}

function buildPlanePatchPolygon(
  center: Vector3D,
  normal: Vector3D
): string {
  const nLen = Math.hypot(normal.x, normal.y, normal.z) || 1;
  const nx = normal.x / nLen;
  const ny = normal.y / nLen;
  const nz = normal.z / nLen;

  // Choose an arbitrary vector not parallel to normal to build tangent basis (e1, e2)
  const ref = Math.abs(nx) < 0.8 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 };
  const e1Raw = {
    x: ny * ref.z - nz * ref.y,
    y: nz * ref.x - nx * ref.z,
    z: nx * ref.y - ny * ref.x
  };
  const e1Len = Math.hypot(e1Raw.x, e1Raw.y, e1Raw.z) || 1;
  const e1 = {
    x: e1Raw.x / e1Len,
    y: e1Raw.y / e1Len,
    z: e1Raw.z / e1Len
  };
  const e2 = {
    x: ny * e1.z - nz * e1.y,
    y: nz * e1.x - nx * e1.z,
    z: nx * e1.y - ny * e1.x
  };

  const halfSize = 2.6;
  const corners: Vector3D[] = [
    {
      x: center.x + halfSize * (e1.x + e2.x),
      y: center.y + halfSize * (e1.y + e2.y),
      z: center.z + halfSize * (e1.z + e2.z)
    },
    {
      x: center.x + halfSize * (-e1.x + e2.x),
      y: center.y + halfSize * (-e1.y + e2.y),
      z: center.z + halfSize * (-e1.z + e2.z)
    },
    {
      x: center.x + halfSize * (-e1.x - e2.x),
      y: center.y + halfSize * (-e1.y - e2.y),
      z: center.z + halfSize * (-e1.z - e2.z)
    },
    {
      x: center.x + halfSize * (e1.x - e2.x),
      y: center.y + halfSize * (e1.y - e2.y),
      z: center.z + halfSize * (e1.z - e2.z)
    }
  ];

  return corners
    .map((pt) => {
      const p = projectIso3D(pt);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');
}

export function LinesPlanesStudio() {
  const t = useTranslations('LinesPlanesLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listLinesPlanesModels(), []);
  const [modelId, setModelId] = useState<LinesPlanesModelId>(
    'ray-plane-intersection'
  );
  const spec = useMemo(() => getLinesPlanesModel(modelId), [modelId]);

  const [parameterT, setParameterT] = useState<number>(spec.defaultT);
  const [textInput, setTextInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateLinesPlanes({
        modelId,
        parameterT
      }),
    [modelId, parameterT]
  );

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const formatVec = (v: Vector3D, digits = 2) =>
    `⟨${formatNum(v.x, digits)}; ${formatNum(v.y, digits)}; ${formatNum(v.z, digits)}⟩`;

  const applyParameterT = (nextVal: number) => {
    const clamped = Math.min(spec.maxT, Math.max(spec.minT, nextVal));
    setParameterT(clamped);
    setTextInput(formatNum(clamped, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: LinesPlanesModelId) => {
    const nextSpec = getLinesPlanesModel(nextId);
    setModelId(nextId);
    setParameterT(nextSpec.defaultT);
    setTextInput(
      locale === 'tr'
        ? nextSpec.defaultT.toFixed(2).replace('.', ',')
        : nextSpec.defaultT.toFixed(2)
    );
    setInputError(null);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseLocalizedNumber(textInput, locale);
    if (!parsed.ok || !Number.isFinite(parsed.value)) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyParameterT(parsed.value);
  };

  const handleReset = () => {
    applyParameterT(spec.defaultT);
  };

  const origin2D = projectIso3D({ x: 0, y: 0, z: 0 });
  const xAxis2D = projectIso3D({ x: 5.5, y: 0, z: 0 });
  const yAxis2D = projectIso3D({ x: 0, y: 5.5, z: 0 });
  const zAxis2D = projectIso3D({ x: 0, y: 0, z: 5.5 });

  const lineStart3D: Vector3D = {
    x: result.linePointP0.x + spec.minT * result.lineDirectionV.x,
    y: result.linePointP0.y + spec.minT * result.lineDirectionV.y,
    z: result.linePointP0.z + spec.minT * result.lineDirectionV.z
  };
  const lineEnd3D: Vector3D = {
    x: result.linePointP0.x + spec.maxT * result.lineDirectionV.x,
    y: result.linePointP0.y + spec.maxT * result.lineDirectionV.y,
    z: result.linePointP0.z + spec.maxT * result.lineDirectionV.z
  };

  const lineStart2D = projectIso3D(lineStart3D);
  const lineEnd2D = projectIso3D(lineEnd3D);
  const p02D = projectIso3D(result.linePointP0);
  const rt2D = projectIso3D(result.pointOnLine);
  const hit2D = projectIso3D(result.intersectionPoint);
  const s2D = projectIso3D(result.queryPointS);

  const nLen = result.planeNormalNorm || 1;
  const normalTip3D: Vector3D = {
    x: result.intersectionPoint.x + (result.planeNormalN.x / nLen) * 2.2,
    y: result.intersectionPoint.y + (result.planeNormalN.y / nLen) * 2.2,
    z: result.intersectionPoint.z + (result.planeNormalN.z / nLen) * 2.2
  };
  const normalTip2D = projectIso3D(normalTip3D);

  const planePolygonPoints = buildPlanePatchPolygon(
    result.intersectionPoint,
    result.planeNormalN
  );

  return (
    <section
      aria-labelledby="lines-planes-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="lines-planes-studio-heading"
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
          onClick={handleReset}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {t('resetButton')}
        </button>
      </div>

      {/* Model Selector */}
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t('modelSelectorLabel')}
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m) => {
            const active = m.id === modelId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModelChange(m.id)}
                aria-pressed={active}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-sky-600 bg-sky-50/80 text-slate-900 shadow-xs dark:border-sky-400 dark:bg-sky-950/50 dark:text-white'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200'
                }`}
              >
                <div className="text-xs font-bold">
                  {t(`models.${m.id}.title`)}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  {t(`models.${m.id}.desc`)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Formula Bar */}
      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.formulaLatex}
            ariaLabel="Line equation and point-to-line distance formula"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.planeLatex}
            ariaLabel="Plane equation and line-plane intersection formula"
          />
        </div>
      </div>

      {/* Main Grid: Controls + 3D SVG Canvas */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between">
              <label
                htmlFor="lines-planes-t-slider"
                className="text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                {t('parameterLabel')}
              </label>
              <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                t = {formatNum(result.parameterT, 2)}
              </span>
            </div>

            <input
              id="lines-planes-t-slider"
              type="range"
              min={spec.minT}
              max={spec.maxT}
              step={spec.stepT}
              value={result.parameterT}
              onChange={(e) => applyParameterT(Number(e.target.value))}
              className="mt-3 w-full accent-sky-600"
            />

            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{formatNum(spec.minT, 1)}</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => applyParameterT(result.parameterT - spec.stepT)}
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  -{formatNum(spec.stepT, 2)}
                </button>
                <button
                  type="button"
                  onClick={() => applyParameterT(result.parameterT + spec.stepT)}
                  className="rounded-lg border border-slate-300 px-2 py-0.5 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  +{formatNum(spec.stepT, 2)}
                </button>
              </div>
              <span>{formatNum(spec.maxT, 1)}</span>
            </div>

            <form onSubmit={handleTextSubmit} className="mt-4 flex gap-2">
              <div className="flex-1">
                <label htmlFor="lines-planes-t-input" className="sr-only">
                  {t('inputAriaLabel')}
                </label>
                <input
                  id="lines-planes-t-input"
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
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
              <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
                {inputError}
              </p>
            ) : null}
          </div>

          {/* 4 Diagnostic Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div
              data-testid="metric-point-on-line"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.pointOnLine')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                r(t) = {formatVec(result.pointOnLine, 2)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                P₀ = {formatVec(result.linePointP0, 1)}, v ={' '}
                {formatVec(result.lineDirectionV, 1)}
              </div>
            </div>

            <div
              data-testid="metric-point-line-distance"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.pointToLine')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                d_line = {formatNum(result.pointToLineDistance, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                |S - r(t)| = {formatNum(result.distancePointOnLineToS, 4)}
              </div>
            </div>

            <div
              data-testid="metric-intersection-point"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.intersectionPoint')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                t* = {formatNum(result.intersectionT, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                I = {formatVec(result.intersectionPoint, 2)}
              </div>
            </div>

            <div
              data-testid="metric-plane-distance"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.planeDistanceAndAngle')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                d_plane = {formatNum(result.pointOnLineToPlaneDistance, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                θ_Π = {formatNum(result.dihedralAngleDeg, 2)}° | d(S,Π₁) ={' '}
                {formatNum(result.queryPointSToPlaneDistance, 4)}
              </div>
            </div>
          </div>
        </div>

        {/* Isometric 3D SVG Canvas */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-4">
            <svg
              viewBox="0 0 580 370"
              role="img"
              aria-label={t('canvasAria')}
              className="h-auto w-full"
            >
              <defs>
                <marker
                  id="arrow-normal"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
                </marker>
              </defs>

              {/* Coordinate axes */}
              <line
                x1={origin2D.x}
                y1={origin2D.y}
                x2={xAxis2D.x}
                y2={xAxis2D.y}
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x={xAxis2D.x - 12}
                y={xAxis2D.y + 14}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                +x
              </text>

              <line
                x1={origin2D.x}
                y1={origin2D.y}
                x2={yAxis2D.x}
                y2={yAxis2D.y}
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x={yAxis2D.x + 6}
                y={yAxis2D.y + 4}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                +y
              </text>

              <line
                x1={origin2D.x}
                y1={origin2D.y}
                x2={zAxis2D.x}
                y2={zAxis2D.y}
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x={zAxis2D.x + 6}
                y={zAxis2D.y + 4}
                fill="#94a3b8"
                fontSize="11"
                fontFamily="monospace"
              >
                +z
              </text>

              {/* Plane patch Pi_1 */}
              <polygon
                points={planePolygonPoints}
                fill="rgba(56, 189, 248, 0.16)"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />

              {/* Plane normal vector n */}
              <line
                x1={hit2D.x}
                y1={hit2D.y}
                x2={normalTip2D.x}
                y2={normalTip2D.y}
                stroke="#f59e0b"
                strokeWidth="2.5"
                markerEnd="url(#arrow-normal)"
              />
              <text
                x={normalTip2D.x + 6}
                y={normalTip2D.y - 4}
                fill="#fbbf24"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                n
              </text>

              {/* Line L segment */}
              <line
                x1={lineStart2D.x}
                y1={lineStart2D.y}
                x2={lineEnd2D.x}
                y2={lineEnd2D.y}
                stroke="#818cf8"
                strokeWidth="2.5"
              />

              {/* Distance connector from query point S to moving point r(t) */}
              <line
                x1={s2D.x}
                y1={s2D.y}
                x2={rt2D.x}
                y2={rt2D.y}
                stroke="#34d399"
                strokeWidth="1.8"
                strokeDasharray="5 4"
              />

              {/* Base point P0 */}
              <circle
                cx={p02D.x}
                cy={p02D.y}
                r="4.5"
                fill="#e2e8f0"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <text
                x={p02D.x + 7}
                y={p02D.y + 13}
                fill="#cbd5e1"
                fontSize="11"
                fontFamily="monospace"
              >
                P₀
              </text>

              {/* Intersection point I = r(t*) */}
              <circle
                cx={hit2D.x}
                cy={hit2D.y}
                r="5.5"
                fill="#f59e0b"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <text
                x={hit2D.x - 28}
                y={hit2D.y - 8}
                fill="#fde68a"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                I(t*)
              </text>

              {/* External Query Point S */}
              <circle
                cx={s2D.x}
                cy={s2D.y}
                r="5.5"
                fill="#34d399"
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <text
                x={s2D.x + 8}
                y={s2D.y - 6}
                fill="#6ee7b7"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                S
              </text>

              {/* Moving point r(t) */}
              <circle
                cx={rt2D.x}
                cy={rt2D.y}
                r="6.5"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text
                x={rt2D.x + 9}
                y={rt2D.y - 8}
                fill="#7dd3fc"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                r(t)
              </text>
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{t('legend.lineAndPoint')}</span>
              <span>{t('legend.planeAndHit')}</span>
              <span>{t('legend.queryDistance')}</span>
            </div>
          </div>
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
                  {t('table.colPoint')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colDistS')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colResidual')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colDistPlane')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {result.samples.map((row) => {
                const isActive = Math.abs(row.t - result.parameterT) < 1e-6;
                return (
                  <tr
                    key={row.t}
                    className={
                      isActive
                        ? 'bg-sky-50/80 font-bold text-sky-900 dark:bg-sky-950/40 dark:text-sky-200'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2">{formatNum(row.t, 2)}</td>
                    <td className="px-3 py-2">
                      {formatVec(row.pointOnLine, 2)}
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.distanceToQueryS, 4)}
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.signedPlaneResidual, 2)}
                    </td>
                    <td className="px-3 py-2">
                      {formatNum(row.distanceToPlane, 4)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
