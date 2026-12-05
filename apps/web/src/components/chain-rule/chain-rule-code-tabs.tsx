'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './chain-rule-snippets';
import { CHAIN_RULE_SNIPPETS } from './chain-rule-snippets';

type ChainRuleCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function ChainRuleCodeTabs({ locale }: ChainRuleCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = CHAIN_RULE_SNIPPETS[selectedLang];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % LANGUAGES.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + LANGUAGES.length) % LANGUAGES.length;
    } else {
      return;
    }
    e.preventDefault();
    const nextLang = LANGUAGES[nextIndex];
    if (nextLang) {
      setSelectedLang(nextLang);
      document.getElementById(`chain-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="chain-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT ZİNCİR KURALI KODLARI' : 'POLYGLOT CHAIN RULE CODES'}
          </span>
          <h2 id="chain-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (x = 1.0, F\'(1) = 288)'
              : 'Equivalent Numerical Verification in 4 Languages (x = 1.0, F\'(1) = 288)'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? 'Python, TypeScript, C++ ve Rust kodları Thomas 3.6 Örnek 2 bileşkesini (3x² + 1)³ birebir aynı ara türev çarpımlarıyla (48 × 6 = 288) hesaplar.'
              : 'Python, TypeScript, C++, and Rust verify Thomas 3.6 Example 2 composite (3x² + 1)³ using identical intermediate rate multipliers (48 × 6 = 288).'}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm copy-btn"
          onClick={handleCopy}
          aria-label={isTr ? 'Kodu panoya kopyala' : 'Copy code to clipboard'}
        >
          {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : isTr ? 'Kopyala' : 'Copy'}
        </button>
      </header>

      {/* Accessible tablist */}
      <div
        role="tablist"
        aria-label={isTr ? 'Programlama Dili Seçimi' : 'Programming Language Selection'}
        className="tab-buttons"
      >
        {LANGUAGES.map((lang, index) => {
          const isSelected = selectedLang === lang;
          return (
            <button
              key={lang}
              id={`chain-code-tab-${lang}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`chain-code-panel-${lang}`}
              tabIndex={isSelected ? 0 : -1}
              className={`tab-btn ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedLang(lang)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {lang === 'cpp' ? 'C++' : lang.charAt(0).toUpperCase() + lang.slice(1)}
            </button>
          );
        })}
      </div>

      {/* Code tabpanel */}
      <div
        id={`chain-code-panel-${selectedLang}`}
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`chain-code-tab-${selectedLang}`}
        className="code-display"
      >
        <p className="snippet-explanation">
          {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
        </p>
        <pre className="code-block">
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
