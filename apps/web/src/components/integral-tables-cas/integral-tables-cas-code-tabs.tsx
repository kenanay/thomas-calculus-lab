'use client';

import React, { useState } from 'react';
import {
  INTEGRAL_TABLES_CAS_SNIPPETS,
  type CodeSnippet
} from './integral-tables-cas-snippets';

type IntegralTablesCasCodeTabsProps = Readonly<{
  locale: 'tr' | 'en';
}>;

export function IntegralTablesCasCodeTabs({ locale }: IntegralTablesCasCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<'python' | 'typescript' | 'cpp' | 'rust'>('python');
  const [copied, setCopied] = useState(false);

  const activeSnippet: CodeSnippet = INTEGRAL_TABLES_CAS_SNIPPETS[selectedLang];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      className="code-snippets-panel"
      aria-labelledby="tables-cas-code-section-title"
    >
      <div className="panel-header">
        <div>
          <span className="panel-badge">
            {isTr ? 'ÇOKLU DİL HESAPLAMA KODLARI' : 'POLYGLOT CODE BENCHMARKS'}
          </span>
          <h2 id="tables-cas-code-section-title" className="section-title">
            {isTr
              ? 'İntegral Tabloları ve CAS Hesaplama Çözümleri'
              : 'Integral Tables & CAS Implementations in 4 Languages'}
          </h2>
          <p className="panel-description">
            {isTr
              ? 'Python, TypeScript, C++17 ve Rust dillerinde doğrulanmış indirgeme bağıntıları, tablo eşleme formülleri, CAS eşdeğerlik kontrolleri ve sürekli dal düzeltmeleri.'
              : 'Validated reduction formulas, table matching algorithms, CAS equivalence checks, and continuous branch corrections in Python, TypeScript, C++17, and Rust.'}
          </p>
        </div>

        <div className="language-tabs" role="tablist" aria-label={isTr ? 'Programlama dili seçimi' : 'Programming language selection'}>
          {(['python', 'typescript', 'cpp', 'rust'] as const).map((lang) => {
            const isSelected = selectedLang === lang;
            return (
              <button
                key={lang}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedLang(lang)}
                className={`lang-tab ${isSelected ? 'active' : ''}`}
              >
                {INTEGRAL_TABLES_CAS_SNIPPETS[lang].language}
              </button>
            );
          })}
        </div>
      </div>

      <div className="code-block-container">
        <div className="code-block-header">
          <span className="code-filename font-mono text-xs text-slate-400">
            {activeSnippet.filename}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="copy-btn text-xs px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
            aria-label={copied ? (isTr ? 'Kod kopyalandı' : 'Code copied') : (isTr ? 'Kodu panoya kopyala' : 'Copy code to clipboard')}
          >
            {copied ? (isTr ? '✓ Kopyalandı!' : '✓ Copied!') : (isTr ? 'Kodu Kopyala' : 'Copy Code')}
          </button>
        </div>
        <pre className="code-content p-4 overflow-x-auto text-xs font-mono bg-slate-950 text-slate-200 rounded-b-lg">
          <code>{activeSnippet.code}</code>
        </pre>
      </div>

      <div className="mt-3 text-right text-[11px] text-slate-500 font-mono">
        {isTr ? 'Geliştirici & Matematiksel Doğrulama:' : 'Developer & Mathematical Verification:'} <span className="text-slate-400">Kenan AY</span>
      </div>
    </section>
  );
}
