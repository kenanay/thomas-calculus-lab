'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  curvatureSnippetsPython,
  curvatureSnippetsTypeScript,
  curvatureSnippetsCpp,
  curvatureSnippetsRust
} from './curvature-snippets';

type Language = 'python' | 'typescript' | 'cpp' | 'rust';

export function CurvatureCodeTabs() {
  const t = useTranslations('CurvatureLab.codeTabs');
  const [activeTab, setActiveTab] = useState<Language>('python');

  const snippets: Record<Language, string> = {
    python: curvatureSnippetsPython,
    typescript: curvatureSnippetsTypeScript,
    cpp: curvatureSnippetsCpp,
    rust: curvatureSnippetsRust
  };

  const tabLabels: Record<Language, string> = {
    python: 'Python',
    typescript: 'TypeScript',
    cpp: 'C++',
    rust: 'Rust'
  };

  return (
    <section
      aria-labelledby="curvature-code-tabs-heading"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
        <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
          {t('badge')}
        </span>
        <h2
          id="curvature-code-tabs-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          {t('title')}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {t('subtitle')}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Code language tabs"
        className="mt-6 flex gap-2 border-b border-slate-200 dark:border-slate-800"
      >
        {(Object.keys(tabLabels) as Language[]).map((lang) => (
          <button
            key={lang}
            role="tab"
            aria-selected={activeTab === lang}
            aria-controls={`code-panel-${lang}`}
            id={`tab-${lang}`}
            onClick={() => setActiveTab(lang)}
            className={`rounded-t-lg px-4 py-2 text-sm font-semibold transition ${
              activeTab === lang
                ? 'border-b-2 border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            {tabLabels[lang]}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {(Object.keys(snippets) as Language[]).map((lang) => (
          <div
            key={lang}
            role="tabpanel"
            id={`code-panel-${lang}`}
            aria-labelledby={`tab-${lang}`}
            hidden={activeTab !== lang}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
          >
            <pre className="overflow-x-auto text-xs">
              <code className="text-slate-900 dark:text-slate-100">
                {snippets[lang]}
              </code>
            </pre>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('noteTitle')}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {t('noteBody')}
        </p>
      </div>
    </section>
  );
}
