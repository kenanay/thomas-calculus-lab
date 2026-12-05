'use client';

import React, { useState } from 'react';
import { NUMERICAL_INTEGRATION_SNIPPETS } from './numerical-integration-snippets';

interface CodeTabsProps {
  locale: 'tr' | 'en';
}

type LanguageKey = 'python' | 'typescript' | 'cpp' | 'rust';

export function NumericalIntegrationCodeTabs({ locale }: CodeTabsProps) {
  const [activeTab, setActiveTab] = useState<LanguageKey>('python');
  const [copied, setCopied] = useState<boolean>(false);
  const isTr = locale === 'tr';

  const languages: { key: LanguageKey; label: string }[] = [
    { key: 'python', label: 'Python' },
    { key: 'typescript', label: 'TypeScript' },
    { key: 'cpp', label: 'C++17' },
    { key: 'rust', label: 'Rust' }
  ];

  const fallbackSnippet = NUMERICAL_INTEGRATION_SNIPPETS['python']!;
  const currentSnippet = NUMERICAL_INTEGRATION_SNIPPETS[activeTab] ?? fallbackSnippet;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback or ignore in headless tests
    }
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="num-integ-code-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? 'ÇOK DİLLİ SAYISAL KUADRATÜR KODLARI' : 'POLYGLOT NUMERICAL QUADRATURE IMPLEMENTATIONS'}
          </span>
          <h2 id="num-integ-code-title" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Dört Dilde Eşdeğer Sayısal Algoritmalar (Kenan AY)'
              : 'Equivalent Numerical Algorithms in 4 Languages (Kenan AY)'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            {isTr ? currentSnippet.explanationTr : currentSnippet.explanationEn}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            aria-label={
              copied
                ? isTr
                  ? 'Kod panoya kopyalandı'
                  : 'Code copied to clipboard'
                : isTr
                ? 'Kodu panoya kopyala'
                : 'Copy code to clipboard'
            }
          >
            {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : isTr ? 'Kopyala' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Language Tab List */}
      <div
        role="tablist"
        aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'}
        className="flex gap-2 border-b border-slate-800 mb-4 overflow-x-auto pb-1"
      >
        {languages.map((lang) => (
          <button
            key={lang.key}
            role="tab"
            aria-selected={activeTab === lang.key}
            aria-controls={`panel-${lang.key}`}
            id={`tab-${lang.key}`}
            tabIndex={activeTab === lang.key ? 0 : -1}
            onClick={() => setActiveTab(lang.key)}
            className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 focus:outline-none focus:ring-1 focus:ring-cyan-400 ${
              activeTab === lang.key
                ? 'text-cyan-400 border-cyan-400 bg-slate-800/60'
                : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            {lang.label}
          </button>
        ))}
      </div>

      {/* Code Display Area */}
      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="relative bg-slate-950 rounded-lg p-4 font-mono text-xs overflow-x-auto border border-slate-800 text-slate-200"
      >
        <div className="flex justify-between items-center text-[11px] text-slate-500 border-b border-slate-850 pb-2 mb-3">
          <span>{currentSnippet.filename}</span>
          <span>{isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}</span>
        </div>
        <pre className="leading-relaxed whitespace-pre font-mono">
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
