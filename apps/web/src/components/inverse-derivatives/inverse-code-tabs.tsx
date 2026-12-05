'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './inverse-snippets';
import { INVERSE_SNIPPETS } from './inverse-snippets';

type InverseCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function InverseCodeTabs({ locale }: InverseCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = INVERSE_SNIPPETS[selectedLang];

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
      document.getElementById(`inverse-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="inverse-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT TERS TÜREV KODLARI' : 'POLYGLOT INVERSE DERIVATIVE CODES'}
          </span>
          <h2 id="inverse-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (Küp ve Küpkök Teğetleri, a=2)'
              : 'Equivalent Numerical Verification in 4 Languages (Cubic & Cube Root Tangents, a=2)'}
          </h2>
          <p className="code-desc">
            {isTr
              ? "Thomas s. 178 Örnek 1 altın durumunu hesaplar: a=2, b=8 noktasında f'(2) = 12.0 ve (f⁻¹)'(8) = 1/12 = 0.083333; eğimlerin çarpımı tam 1.0'dır."
              : "Calculates Thomas p. 178 Example 1 golden case: at a=2, b=8, f'(2) = 12.0 and (f⁻¹)'(8) = 1/12 = 0.083333; slope product is exactly 1.0."}
          </p>
        </div>
      </header>

      <div
        className="tabs-nav"
        role="tablist"
        aria-label={isTr ? 'Programlama dili seçimi' : 'Programming language selection'}
      >
        {LANGUAGES.map((lang, index) => {
          const isSelected = selectedLang === lang;
          return (
            <button
              key={lang}
              id={`inverse-code-tab-${lang}`}
              role="tab"
              aria-selected={isSelected}
              aria-controls={`inverse-code-panel-${lang}`}
              tabIndex={isSelected ? 0 : -1}
              className={`tab-btn ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedLang(lang)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {lang === 'cpp' ? 'C++20' : lang.toUpperCase()}
            </button>
          );
        })}
      </div>

      <div
        id={`inverse-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`inverse-code-tab-${selectedLang}`}
        className="code-content-wrapper"
      >
        <div className="code-meta-bar">
          <span className="code-subtitle">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </span>
          <button
            type="button"
            className="copy-btn"
            onClick={handleCopy}
            aria-label={
              copied
                ? isTr
                  ? 'Kod panoya kopyalandı'
                  : 'Code copied to clipboard'
                : isTr
                ? 'Kodu kopyala'
                : 'Copy code'
            }
          >
            {copied
              ? isTr
                ? '✓ Kopyalandı'
                : '✓ Copied'
              : isTr
              ? 'Kopyala'
              : 'Copy'}
          </button>
        </div>

        <pre className="code-pre" tabIndex={0}>
          <code>{currentSnippet.code}</code>
        </pre>

        <footer className="code-footer-explanation">
          <strong>{isTr ? 'Mantık Doğrulaması:' : 'Logic Verification:'}</strong>{' '}
          {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
        </footer>
      </div>
    </section>
  );
}
