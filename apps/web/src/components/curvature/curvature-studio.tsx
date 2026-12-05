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

export function CurvatureStudio() {
  const t = useTranslations('CurvatureLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listCurvatureModels(), []);
  const [modelId, setModelId] = useState('helix-345');
  const spec = useMemo(() => getCurvatureModel(modelId), [modelId]);

  const defaultT = (spec.minT + spec.maxT) / 2;
  const [parameterT, setParameterT] = useState<number>(defaultT);
  const [textInput, setTextInput] = useState<string>(
    locale === 'tr' ? defaultT.toFixed(2).replace('.', ',') : defaultT.toFixed(2)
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

  const formatVec = (v: [number, number, number], digits = 4) =>
    `⟨${formatNum(v[0], digits)}; ${formatNum(v[1], digits)}; ${formatNum(v[2], digits)}⟩`;

  const applyParameterT = (nextVal: number) => {
    const clamped = Math.min(spec.maxT, Math.max(spec.minT, nextVal));
    setParameterT(clamped);
    setTextInput(formatNum(clamped, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: string) => {
    const nextSpec = getCurvatureModel(nextId);
    const nextDefault = (nextSpec.minT + nextSpec.maxT) / 2;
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
    const def = (spec.minT + spec.maxT) / 2;
    setParameterT(def);
    setTextInput(
      locale === 'tr' ? def.toFixed(2).replace('.', ',') : def.toFixed(2)
    );
    setInputError(null);
  };

  const handleBlur = () => {
    const parsed = parseLocalizedNumber(textInput, locale);
    if (!parsed.ok || !Number.isFinite(parsed.value)) {
      setInputError(t('inputError'));
      setTextInput(formatNum(parameterT, 2));
      return;
    }
    applyParameterT(parsed.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur();
    }
  };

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
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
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
          <div className="flex items-center gap-2">
            <input
              type="text"
              id="curvature-t-input"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-sky-900"
              aria-describedby={inputError ? 'curvature-t-error' : undefined}
            />
            <button
              onClick={handleReset}
              className="rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {t('resetButton')}
            </button>
          </div>
          {inputError && (
            <p
              id="curvature-t-error"
              className="mt-1 text-xs text-rose-600 dark:text-rose-400"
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
            className="mt-2 w-full"
            aria-label={t('sliderLabel')}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t('rangeHint', { min: formatNum(spec.minT, 2), max: formatNum(spec.maxT, 2) })}
          </p>
        </div>
      </div>

      {/* Computed Results */}
      <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
            {t('curvatureLabel')} κ(t)
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {formatNum(result.curvature, 6)}
          </div>
          {result.exactCurvature !== undefined && (
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {t('exactLabel')}: {formatNum(result.exactCurvature, 6)}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {t('radiusLabel')} ρ(t)
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {Number.isFinite(result.radiusOfCurvature)
              ? formatNum(result.radiusOfCurvature, 4)
              : '∞'}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="text-xs font-bold text-violet-700 dark:text-violet-300">
            {t('speedLabel')} |v(t)|
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {formatNum(result.speed, 4)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
            {t('positionLabel')} r(t)
          </div>
          <div className="mt-1 font-mono text-xs text-slate-900 dark:text-slate-100">
            {formatVec(result.position)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {t('tangentLabel')} T(t)
          </div>
          <div className="mt-1 font-mono text-xs text-slate-900 dark:text-slate-100">
            {formatVec(result.unitTangent)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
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
            tex="N = (dT/dt) / |dT/dt|,  ρ = 1/κ"
            ariaLabel="Unit normal and radius of curvature"
          />
        </div>
      </div>

      {/* Placeholder for 3D visualization */}
      <div className="mt-6 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/30 p-8 text-center dark:border-slate-700 dark:bg-slate-800/30">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t('visualizationPlaceholder')}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
          {t('visualizationHint')}
        </p>
      </div>
    </section>
  );
}
