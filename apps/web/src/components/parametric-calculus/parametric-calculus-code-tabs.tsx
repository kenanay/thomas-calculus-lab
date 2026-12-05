'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  PARAMETRIC_CALCULUS_EXPECTED_OUTPUT,
  PARAMETRIC_CALCULUS_SNIPPETS,
  type ParametricCalculusSnippetLanguage
} from './parametric-calculus-snippets';

const LANGUAGES: readonly {
  readonly id: ParametricCalculusSnippetLanguage;
  readonly label: string;
}[] = [
  { id: 'python', label: 'Python' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'cpp', label: 'C++' },
  { id: 'rust', label: 'Rust' }
];

export function ParametricCalculusCodeTabs() {
  const t = useTranslations('ParametricCalculusLab.code');
  const [activeLang, setActiveLang] =
    useState<ParametricCalculusSnippetLanguage>('python');

  return (
    <section
      aria-labelledby="parametric-calculus-code-title"
      className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/90"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-900 dark:bg-indigo-950/70 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="parametric-calculus-code-title"
            className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t('subtitle')}</p>
        </div>

        <div role="tablist" aria-label={t('tabsLabel')} className="flex flex-wrap gap-2">
          {LANGUAGES.map((lang) => {
            const isSelected = activeLang === lang.id;
            return (
              <button
                key={lang.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                data-testid={`parametric-calculus-code-tab-${lang.id}`}
                onClick={() => setActiveLang(lang.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-indigo-700 text-white shadow-sm dark:bg-indigo-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {lang.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <pre
            tabIndex={0}
            data-testid="parametric-calculus-code-block"
            className="overflow-x-auto rounded-2xl bg-slate-950 p-4 text-xs leading-relaxed text-slate-100"
          >
            <code>{PARAMETRIC_CALCULUS_SNIPPETS[activeLang]}</code>
          </pre>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {t('outputTitle')}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{t('outputDesc')}</p>
            <pre
              tabIndex={0}
              data-testid="parametric-calculus-code-output"
              className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-3 text-xs leading-relaxed text-emerald-300"
            >
              <code>{PARAMETRIC_CALCULUS_EXPECTED_OUTPUT}</code>
            </pre>
          </div>

          <p className="mt-4 text-xs text-slate-600 dark:text-slate-400">{t('attribution')}</p>
        </div>
      </div>
    </section>
  );
}

