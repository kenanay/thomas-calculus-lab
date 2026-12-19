'use client';

import React, { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  evaluateMultivariableChainRule,
  getMultivariableChainModel,
  listMultivariableChainModels,
  type MultivariableChainModelId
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

function roundSvg(val: number): string {
  return val.toFixed(2);
}

export function MultivariableChainRuleStudio() {
  const t = useTranslations('MultivariableChainRuleLab.studio');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const models = useMemo(() => listMultivariableChainModels(), []);
  const [modelId, setModelId] = useState<MultivariableChainModelId>(
    'thomas-ex1-two-branch'
  );
  const spec = useMemo(() => getMultivariableChainModel(modelId), [modelId]);

  const [paramT, setParamT] = useState<number>(spec.defaultT);
  const [paramS, setParamS] = useState<number>(spec.defaultS);
  const [tInput, setTInput] = useState<string>(
    locale === 'tr' ? '0,50' : '0.50'
  );
  const [sInput, setSInput] = useState<string>(
    locale === 'tr' ? '1,00' : '1.00'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateMultivariableChainRule({
        modelId,
        paramT,
        paramS
      }),
    [modelId, paramT, paramS]
  );

  const formatNum = (val: number, digits = 2) =>
    locale === 'tr'
      ? val.toFixed(digits).replace('.', ',')
      : val.toFixed(digits);

  const applyParams = (nextT: number, nextS: number) => {
    const ct = Math.min(spec.maxT, Math.max(spec.minT, nextT));
    const cs = Math.min(spec.maxS, Math.max(spec.minS, nextS));
    setParamT(ct);
    setParamS(cs);
    setTInput(formatNum(ct, 2));
    setSInput(formatNum(cs, 2));
    setInputError(null);
  };

  const handleModelChange = (nextId: MultivariableChainModelId) => {
    const nextSpec = getMultivariableChainModel(nextId);
    setModelId(nextId);
    setParamT(nextSpec.defaultT);
    setParamS(nextSpec.defaultS);
    setTInput(
      locale === 'tr'
        ? nextSpec.defaultT.toFixed(2).replace('.', ',')
        : nextSpec.defaultT.toFixed(2)
    );
    setSInput(
      locale === 'tr'
        ? nextSpec.defaultS.toFixed(2).replace('.', ',')
        : nextSpec.defaultS.toFixed(2)
    );
    setInputError(null);
  };

  const handleReset = () => {
    setParamT(spec.defaultT);
    setParamS(spec.defaultS);
    setTInput(
      locale === 'tr'
        ? spec.defaultT.toFixed(2).replace('.', ',')
        : spec.defaultT.toFixed(2)
    );
    setSInput(
      locale === 'tr'
        ? spec.defaultS.toFixed(2).replace('.', ',')
        : spec.defaultS.toFixed(2)
    );
    setInputError(null);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pt = parseLocalizedNumber(tInput, locale);
    const ps = spec.secondaryInputSymbol
      ? parseLocalizedNumber(sInput, locale)
      : { ok: true as const, value: paramS };
    if (!pt.ok || !ps.ok) {
      setInputError(t('invalidNumber'));
      return;
    }
    applyParams(pt.value, ps.value);
  };

  const treeNodes = useMemo(() => {
    const count = result.branches.length;
    const xs =
      count === 3 ? [115, 290, 465] : [175, 405];
    return result.branches.map((br, idx) => ({
      ...br,
      cx: xs[idx] ?? 290,
      cy: 175
    }));
  }, [result.branches]);

  const branchSumExpr = result.branches
    .map((b) => formatNum(b.branchProduct, 4))
    .join(' + ');

  return (
    <section
      aria-labelledby="multivariable-chain-rule-studio-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t('badge')}
          </span>
          <h2
            id="multivariable-chain-rule-studio-heading"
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
            ariaLabel="Composite multivariable function equations"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          <MathBlock
            tex={result.chainRuleLatex}
            ariaLabel="Multivariable chain rule branch-sum derivative formula"
          />
        </div>
      </div>

      {/* Main Grid: Controls + Interactive Dependency Tree SVG */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="mchain-t-slider"
                    className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    {t('primarySliderLabel')} ({result.primaryInputSymbol})
                  </label>
                  <span className="font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                    {result.primaryInputSymbol} = {formatNum(result.paramT, 2)}
                  </span>
                </div>
                <input
                  id="mchain-t-slider"
                  type="range"
                  min={spec.minT}
                  max={spec.maxT}
                  step={0.1}
                  value={result.paramT}
                  onChange={(e) =>
                    applyParams(Number(e.target.value), result.paramS)
                  }
                  className="mt-2 w-full accent-sky-600"
                />
              </div>

              {result.secondaryInputSymbol ? (
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="mchain-s-slider"
                      className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                    >
                      {t('secondarySliderLabel')} ({result.secondaryInputSymbol})
                    </label>
                    <span className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
                      {result.secondaryInputSymbol} ={' '}
                      {formatNum(result.paramS, 2)}
                    </span>
                  </div>
                  <input
                    id="mchain-s-slider"
                    type="range"
                    min={spec.minS}
                    max={spec.maxS}
                    step={0.1}
                    value={result.paramS}
                    onChange={(e) =>
                      applyParams(result.paramT, Number(e.target.value))
                    }
                    className="mt-2 w-full accent-indigo-600"
                  />
                </div>
              ) : null}
            </div>

            <form
              onSubmit={handleTextSubmit}
              className="mt-4 flex flex-wrap items-end gap-2"
            >
              <div className="min-w-[90px] flex-1">
                <label
                  htmlFor="mchain-t-input"
                  className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t('primaryInputLabel')}
                </label>
                <input
                  id="mchain-t-input"
                  type="text"
                  value={tInput}
                  onChange={(e) => setTInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              {result.secondaryInputSymbol ? (
                <div className="min-w-[90px] flex-1">
                  <label
                    htmlFor="mchain-s-input"
                    className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                  >
                    {t('secondaryInputLabel')}
                  </label>
                  <input
                    id="mchain-s-input"
                    type="text"
                    value={sInput}
                    onChange={(e) => setSInput(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
              ) : null}
              <button
                type="submit"
                className="rounded-xl bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-800"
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
              data-testid="metric-mchain-output"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.forwardOutput')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                {result.outputSymbol} = {formatNum(result.outputValue, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                {result.branches.length} {t('metrics.branchUnit')}
              </div>
            </div>

            <div
              data-testid="metric-mchain-total"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.totalDerivative')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                d{result.outputSymbol}/d{result.primaryInputSymbol} ={' '}
                {formatNum(result.totalDerivPrimary, 6)}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                num: {formatNum(result.totalDerivPrimaryNumeric, 4)}
              </div>
            </div>

            <div
              data-testid="metric-mchain-branches"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.branchSum')}
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                {branchSumExpr}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                Σ = {formatNum(result.totalDerivPrimary, 6)}
              </div>
            </div>

            <div
              data-testid="metric-mchain-secondary"
              className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t('metrics.secondaryChannel')}
              </div>
              <div className="mt-1 font-mono text-sm font-bold text-purple-700 dark:text-purple-300">
                {result.totalDerivSecondary !== null &&
                result.secondaryInputSymbol
                  ? `∂${result.outputSymbol}/∂${result.secondaryInputSymbol} = ${formatNum(result.totalDerivSecondary, 6)}`
                  : t('metrics.singleInputTree')}
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                {t('metrics.implicitRuleHint')}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Dependency Tree / Computation Graph SVG */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-4">
            <div className="mb-2 text-xs font-bold text-sky-300">
              {t('treeTitle')}
            </div>
            <svg
              viewBox="0 0 580 340"
              role="img"
              aria-label={t('treeAria')}
              className="h-auto w-full"
            >
              {/* Edges from Top Output Node (290, 48) -> Intermediate Nodes -> Bottom Input Node (290, 296) */}
              {treeNodes.map((node) => {
                const midTopX = (290 + node.cx) / 2;
                const midTopY = (68 + (node.cy - 26)) / 2;
                const midBotX = (290 + node.cx) / 2;
                const midBotY = (node.cy + 26 + 276) / 2;
                return (
                  <g key={node.id}>
                    {/* Upper edge: outer partial */}
                    <line
                      x1="290.00"
                      y1="68.00"
                      x2={roundSvg(node.cx)}
                      y2={roundSvg(node.cy - 26)}
                      stroke="#34d399"
                      strokeWidth="2.4"
                    />
                    <text
                      x={roundSvg(midTopX)}
                      y={roundSvg(midTopY - 4)}
                      textAnchor="middle"
                      fill="#6ee7b7"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {node.outerPartialLabel} ({formatNum(node.outerPartialValue, 2)})
                    </text>

                    {/* Lower edge: inner derivative */}
                    <line
                      x1={roundSvg(node.cx)}
                      y1={roundSvg(node.cy + 26)}
                      x2="290.00"
                      y2="276.00"
                      stroke="#38bdf8"
                      strokeWidth="2.4"
                    />
                    <text
                      x={roundSvg(midBotX)}
                      y={roundSvg(midBotY + 12)}
                      textAnchor="middle"
                      fill="#7dd3fc"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {node.innerDerivLabel} ({formatNum(node.innerDerivValue, 2)})
                    </text>

                    {/* Intermediate Node Box */}
                    <rect
                      x={roundSvg(node.cx - 66)}
                      y={roundSvg(node.cy - 26)}
                      width="132.00"
                      height="52.00"
                      rx="12"
                      fill="#1e293b"
                      stroke="#818cf8"
                      strokeWidth="2"
                    />
                    <text
                      x={roundSvg(node.cx)}
                      y={roundSvg(node.cy - 6)}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="11"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {node.intermediateLabel}
                    </text>
                    <text
                      x={roundSvg(node.cx)}
                      y={roundSvg(node.cy + 14)}
                      textAnchor="middle"
                      fill="#fcd34d"
                      fontSize="10"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      × = {formatNum(node.branchProduct, 4)}
                    </text>
                  </g>
                );
              })}

              {/* Top Output Root Node */}
              <rect
                x="200.00"
                y="22.00"
                width="180.00"
                height="46.00"
                rx="14"
                fill="#0f172a"
                stroke="#34d399"
                strokeWidth="2.4"
              />
              <text
                x="290.00"
                y="42.00"
                textAnchor="middle"
                fill="#6ee7b7"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {t('treeOutputNode')} ({result.outputSymbol})
              </text>
              <text
                x="290.00"
                y="58.00"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {result.outputSymbol} = {formatNum(result.outputValue, 4)}
              </text>

              {/* Bottom Leaf Input Node */}
              <rect
                x="185.00"
                y="276.00"
                width="210.00"
                height="46.00"
                rx="14"
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth="2.4"
              />
              <text
                x="290.00"
                y="296.00"
                textAnchor="middle"
                fill="#7dd3fc"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {result.primaryInputSymbol} = {formatNum(result.paramT, 2)}
                {result.secondaryInputSymbol
                  ? ` · ${result.secondaryInputSymbol} = ${formatNum(result.paramS, 2)}`
                  : ''}
              </text>
              <text
                x="290.00"
                y="312.00"
                textAnchor="middle"
                fill="#fcd34d"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                Σ = {formatNum(result.totalDerivPrimary, 4)}
              </text>
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span>{t('legend.outerPartial')}</span>
              <span>{t('legend.innerDeriv')}</span>
              <span>{t('legend.branchSum')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible 5-Row Branch Sum Table */}
      <div className="mt-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('table.title')}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {result.primaryInputSymbol}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {result.outputSymbol}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colBranch1')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colBranch2')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colBranch3')}
                </th>
                <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                  {t('table.colTotal')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white font-mono dark:divide-slate-800 dark:bg-slate-900">
              {result.samples.map((row) => {
                const isActive = Math.abs(row.t - result.paramT) < 1e-6;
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
                    <td className="px-3 py-2">{formatNum(row.outputValue, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.branch1, 4)}</td>
                    <td className="px-3 py-2">{formatNum(row.branch2, 4)}</td>
                    <td className="px-3 py-2">
                      {row.branch3 !== null ? formatNum(row.branch3, 4) : '—'}
                    </td>
                    <td className="px-3 py-2">{formatNum(row.totalDeriv, 4)}</td>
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
