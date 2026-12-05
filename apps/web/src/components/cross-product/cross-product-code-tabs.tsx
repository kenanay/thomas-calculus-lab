'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  CROSS_PRODUCT_EXPECTED_OUTPUT,
  CROSS_PRODUCT_SNIPPETS,
  type CrossProductCodeLanguage
} from './cross-product-snippets';

const LANGUAGES: readonly {
  readonly id: CrossProductCodeLanguage;
  readonly label: string;
}[] = [
  { id: 'python', label: 'Python 3' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'cpp', label: 'C++17' },
  { id: 'rust', label: 'Rust' }
];

export function CrossProductCodeTabs() {
  const t = useTranslations('CrossProductLab.code');
  const [activeLang, setActiveLang] =
    useState<CrossProductCodeLanguage>('python');

  return (
    <section
      aria-labelledby="cross-product-code-title"
      className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/85"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-200">
            {t('badge')}
          </span>
          <h2
            id="cross-product-code-title"
            className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t('title')}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {t('subtitle')}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t('tabsLabel')}
          className="flex flex-wrap gap-1.5 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800/80"
        >
          {LANGUAGES.map((lang) => {
            const isSelected = lang.id === activeLang;
            return (
              <button
                key={lang.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`cross-product-code-tab-${lang.id}`}
                onClick={() => setActiveLang(lang.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-700/60'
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
            data-testid="cross-product-code-block"
            className="overflow-x-auto rounded-2xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100"
          >
            <code>{CROSS_PRODUCT_SNIPPETS[activeLang]}</code>
          </pre>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {t('outputTitle')}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {t('outputDesc')}
            </p>
            <pre
              tabIndex={0}
              data-testid="cross-product-code-output"
              className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-emerald-300"
            >
              <code>{CROSS_PRODUCT_EXPECTED_OUTPUT}</code>
            </pre>
          </div>
          <p className="mt-4 text-[11px] font-medium text-slate-600 dark:text-slate-400">
            {t('attribution')}
          </p>
        </div>
      </div>
    </section>
  );
}
