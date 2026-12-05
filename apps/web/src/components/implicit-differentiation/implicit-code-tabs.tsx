'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './implicit-snippets';
import { IMPLICIT_SNIPPETS } from './implicit-snippets';

type ImplicitCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function ImplicitCodeTabs({ locale }: ImplicitCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = IMPLICIT_SNIPPETS[selectedLang];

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
      document.getElementById(`implicit-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="implicit-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT KAPALI TÜREV KODLARI' : 'POLYGLOT IMPLICIT DERIVATIVE CODES'}
          </span>
          <h2 id="implicit-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (Descartes Yaprağı, (4, 2))'
              : 'Equivalent Numerical Verification in 4 Languages (Folium of Descartes, (4, 2))'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? 'Python, TypeScript, C++ ve Rust kodları Thomas 3.7 Örnek 2 kapalı diferansiyel denklemini (m = 1.25, m_norm = -0.80) birebir aynı mantıkla hesaplar.'
              : 'Python, TypeScript, C++, and Rust verify Thomas 3.7 Example 2 implicit derivative (m = 1.25, m_norm = -0.80) with identical logic.'}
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
              id={`implicit-code-tab-${lang}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`implicit-code-panel-${lang}`}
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
        id={`implicit-code-panel-${selectedLang}`}
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`implicit-code-tab-${selectedLang}`}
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
