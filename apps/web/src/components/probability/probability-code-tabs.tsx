'use client';

import React, { useState } from 'react';
import { PROBABILITY_SNIPPETS } from './probability-snippets';

interface CodeTabsProps {
  locale: 'tr' | 'en';
}

type LanguageKey = 'python' | 'typescript' | 'cpp' | 'rust';

export function ProbabilityCodeTabs({ locale }: CodeTabsProps) {
  const [activeTab, setActiveTab] = useState<LanguageKey>('python');
  const [copied, setCopied] = useState<boolean>(false);
  const isTr = locale === 'tr';

  const languages: { key: LanguageKey; label: string }[] = [
    { key: 'python', label: 'Python' },
    { key: 'typescript', label: 'TypeScript' },
    { key: 'cpp', label: 'C++17' },
    { key: 'rust', label: 'Rust' }
  ];

  const fallbackSnippet = PROBABILITY_SNIPPETS['python']!;
  const currentSnippet = PROBABILITY_SNIPPETS[activeTab] ?? fallbackSnippet;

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
      aria-labelledby="prob-code-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr ? 'ÇOK DİLLİ OLASILIK YOĞUNLUK KODLARI' : 'POLYGLOT PROBABILITY DENSITY IMPLEMENTATIONS'}
          </span>
          <h2 id="prob-code-title" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Dört Dilde Eşdeğer Sürekli Olasılık ve Varyans Motoru (Kenan AY)'
              : 'Equivalent Continuous Probability & Variance Engine in 4 Languages (Kenan AY)'}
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
              isTr
                ? copied
                  ? `${currentSnippet.language} kodu kopyalandı`
                  : `${currentSnippet.language} kodunu kopyala`
                : copied
                ? `Copied ${currentSnippet.language} code`
                : `Copy ${currentSnippet.language} code`
            }
          >
            {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : isTr ? 'Kopyala' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Language Selector Tabs */}
      <div
        role="tablist"
        aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'}
        className="flex gap-1 border-b border-slate-800 mb-4"
      >
        {languages.map((lang) => {
          const isSelected = activeTab === lang.key;
          return (
            <button
              key={lang.key}
              role="tab"
              type="button"
              aria-selected={isSelected}
              id={`tab-${lang.key}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveTab(lang.key)}
              className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 focus:outline-none focus:ring-1 focus:ring-cyan-400 ${
                isSelected
                  ? 'text-cyan-400 border-cyan-400 bg-slate-800/60'
                  : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/30'
              }`}
            >
              {lang.label}
            </button>
          );
        })}
      </div>

      {/* Code Block Container */}
      <div className="relative rounded-lg overflow-hidden bg-slate-950 border border-slate-800">
        <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-slate-400">
          <span>{currentSnippet.filename}</span>
          <span className="text-cyan-400">Kenan AY · Thomas 13e §8.9</span>
        </div>
        <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
