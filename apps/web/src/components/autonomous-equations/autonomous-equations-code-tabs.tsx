'use client';

import React, { useState } from 'react';
import { AUTONOMOUS_SNIPPETS } from './autonomous-equations-snippets';

interface CodeTabsProps {
  locale: 'tr' | 'en';
}

type LanguageKey = 'python' | 'typescript' | 'cpp' | 'rust';

const FILENAMES: Record<LanguageKey, string> = {
  python: 'logistic_autonomous.py',
  typescript: 'logistic_autonomous.ts',
  cpp: 'logistic_autonomous.cpp',
  rust: 'logistic_autonomous.rs',
};

export function AutonomousEquationsCodeTabs({ locale }: CodeTabsProps) {
  const [activeTab, setActiveTab] = useState<LanguageKey>('python');
  const [copied, setCopied] = useState<boolean>(false);
  const isTr = locale === 'tr';

  const languages: { key: LanguageKey; label: string }[] = [
    { key: 'python', label: 'Python' },
    { key: 'typescript', label: 'TypeScript' },
    { key: 'cpp', label: 'C++17' },
    { key: 'rust', label: 'Rust' },
  ];

  const codeText = AUTONOMOUS_SNIPPETS[activeTab];
  const filename = FILENAMES[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore in headless testing
    }
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="autonomous-code-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr ? 'ÇOK DİLLİ OTONOM SİSTEM KODLARI' : 'POLYGLOT AUTONOMOUS SYSTEM CODE'}
          </span>
          <h2 id="autonomous-code-title" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Dört Dilde Eşdeğer Lojistik Otonom Denklem Çözücüsü (Kenan AY)'
              : 'Equivalent Logistic Autonomous Differential Solver in 4 Languages (Kenan AY)'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            {isTr
              ? "dy/dt = r * y * (1 - y/K) lojistik büyüme modelini, denge noktalarını ve büküm seviyesini (y = K/2) hesaplayan özdeş kod çekirdeği."
              : 'Identical computational core evaluating dy/dt = r * y * (1 - y/K) logistic growth, equilibrium points, and inflection level (y = K/2).'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
            <span>{copied ? '✓' : '📋'}</span>
            <span>
              {isTr ? (copied ? 'Kopyalandı' : 'Kodu Kopyala') : copied ? 'Copied' : 'Copy Code'}
            </span>
          </button>
        </div>
      </div>

      <div
        role="tablist"
        aria-label={isTr ? 'Programlama Dili Seçimi' : 'Programming Language Selection'}
        className="flex flex-wrap gap-2 border-b border-slate-800/80 pb-3 mb-4"
      >
        {languages.map((lang) => {
          const isActive = activeTab === lang.key;
          return (
            <button
              key={lang.key}
              id={`tab-${lang.key}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`panel-${lang.key}`}
              onClick={() => setActiveTab(lang.key)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'bg-slate-800/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-transparent'
              }`}
            >
              {lang.label}
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
        className="focus:outline-none focus:ring-1 focus:ring-emerald-500 rounded-lg"
      >
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono bg-slate-950/70 px-4 py-2 rounded-t-lg border-t border-x border-slate-800">
          <span>{filename}</span>
          <span>{isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}</span>
        </div>
        <pre
          tabIndex={0}
          role="region"
          aria-label={isTr ? 'Kaynak Kod Görüntüleyici' : 'Source Code Viewer'}
          className="bg-slate-950 p-4 rounded-b-lg border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto max-h-96 leading-relaxed focus:outline-none focus:ring-1 focus:ring-emerald-500"
        >
          <code>{codeText}</code>
        </pre>
      </div>
    </section>
  );
}
