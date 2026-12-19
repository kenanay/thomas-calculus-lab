'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  MULTIVARIABLE_CHAIN_RULE_GOLDEN_OUTPUT,
  MULTIVARIABLE_CHAIN_RULE_SNIPPETS,
  type MultivariableChainSnippetLang
} from './multivariable-chain-rule-snippets';

const LANGUAGES: { id: MultivariableChainSnippetLang; label: string }[] = [
  { id: 'python', label: 'Python' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'cpp', label: 'C++' },
  { id: 'rust', label: 'Rust' }
];

export function MultivariableChainRuleCodeTabs() {
  const t = useTranslations('MultivariableChainRuleLab.code');
  const [activeLang, setActiveLang] =
    useState<MultivariableChainSnippetLang>('python');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        MULTIVARIABLE_CHAIN_RULE_SNIPPETS[activeLang]
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="multivariable-chain-rule-code-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            {t('badge')}
          </span>
          <h2
            id="multivariable-chain-rule-code-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label={t('tablistLabel')}
            className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
          >
            {LANGUAGES.map((lang) => {
              const isSelected = activeLang === lang.id;
              return (
                <button
                  key={lang.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveLang(lang.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {copied ? t('copied') : t('copy')}
          </button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
        <pre
          tabIndex={0}
          className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100"
        >
          <code>{MULTIVARIABLE_CHAIN_RULE_SNIPPETS[activeLang]}</code>
        </pre>
      </div>

      <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
        <div className="text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
          {t('outputLabel')}
        </div>
        <pre
          tabIndex={0}
          className="mt-1.5 overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200"
        >
          <code>{MULTIVARIABLE_CHAIN_RULE_GOLDEN_OUTPUT}</code>
        </pre>
      </div>
    </section>
  );
}
