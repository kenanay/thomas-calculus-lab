'use client';

import React, { useState } from 'react';
import { EULER_SNIPPETS } from './slope-fields-euler-snippets';

interface CodeTabsProps {
  locale: 'tr' | 'en';
}

type LanguageKey = 'python' | 'typescript' | 'cpp' | 'rust';

export function SlopeFieldsEulerCodeTabs({ locale }: CodeTabsProps) {
  const [activeTab, setActiveTab] = useState<LanguageKey>('python');
  const [copied, setCopied] = useState<boolean>(false);
  const isTr = locale === 'tr';

  const languages: { key: LanguageKey; label: string }[] = [
    { key: 'python', label: 'Python' },
    { key: 'typescript', label: 'TypeScript' },
    { key: 'cpp', label: 'C++17' },
    { key: 'rust', label: 'Rust' }
  ];

  const currentSnippet = EULER_SNIPPETS[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore in headless testing
    }
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="euler-code-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr ? 'ÇOK DİLLİ SAYISAL İNTEGRATÖR KODLARI' : 'POLYGLOT NUMERICAL INTEGRATOR CODE'}
          </span>
          <h2 id="euler-code-title" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Dört Dilde Eşdeğer Euler Simülasyonu ve Hata Analizi (Kenan AY)'
              : 'Equivalent Euler Simulation & Truncation Error Engine in 4 Languages (Kenan AY)'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            {isTr
              ? "dy/dx = y başlangıç değer problemi için h = 0.2 ve h = 0.1 adımlarıyla küresel O(h) hata yarılanmasını hesaplayan özdeş kod çekirdeği."
              : "Identical numerical kernel computing global O(h) error halving for dy/dx = y with h = 0.2 and h = 0.1 step sizes."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-amber-500"
            aria-label={
              isTr
                ? copied
                  ? 'Kod panoya kopyalandı'
                  : 'Kodu panoya kopyala'
                : copied
                  ? 'Code copied to clipboard'
                  : 'Copy code to clipboard'
            }
          >
            {copied ? (
              <>
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-emerald-400">{isTr ? 'Kopyalandı' : 'Copied'}</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{isTr ? 'Kodu Kopyala' : 'Copy Code'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-slate-800 pb-3 mb-4 overflow-x-auto" role="tablist">
        {languages.map(({ key, label }) => {
          const isActive = activeTab === key;
          return (
            <button
              key={key}
              id={`tab-${key}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${key}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                isActive
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
        aria-label={isTr ? `${currentSnippet.label} kod örneği` : `${currentSnippet.label} code snippet`}
        className="relative bg-slate-950 rounded-lg p-4 border border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
      >
        <div className="text-xs text-slate-400 mb-2 font-mono flex items-center justify-between border-b border-slate-800/80 pb-2">
          <span>{currentSnippet.filename}</span>
          <span className="text-amber-400/80">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>
        <pre
          tabIndex={0}
          role="region"
          aria-label={isTr ? 'Kaynak kod içeriği' : 'Source code content'}
          className="overflow-x-auto text-xs font-mono text-slate-300 leading-relaxed max-h-96 focus:outline-none focus:ring-1 focus:ring-amber-500/50"
        >
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
