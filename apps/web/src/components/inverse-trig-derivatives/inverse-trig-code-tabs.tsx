'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './inverse-trig-snippets';
import { INVERSE_TRIG_SNIPPETS } from './inverse-trig-snippets';

type InverseTrigCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function InverseTrigCodeTabs({ locale }: InverseTrigCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = INVERSE_TRIG_SNIPPETS[selectedLang];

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
      document.getElementById(`inverse-trig-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="inverse-trig-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT TERS TRİGONOMETRİ KODLARI' : 'POLYGLOT INVERSE TRIG CODES'}
          </span>
          <h2 id="inverse-trig-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (arcsin(0.5) ve arctan(1.0))'
              : 'Equivalent Numerical Verification in 4 Languages (arcsin(0.5) & arctan(1.0))'}
          </h2>
          <p className="code-desc">
            {isTr
              ? "Thomas s. 188-191 altın durumlarını hesaplar: arcsin(0.5) için dy/dx = 2/√3 ≈ 1.154701 ve arctan(1.0) için dy/dx = 0.500000 tam IEEE 754 duyarlılığıyla üretilir."
              : "Computes Thomas p. 188-191 golden cases: dy/dx = 2/√3 ≈ 1.154701 for arcsin(0.5) and dy/dx = 0.500000 for arctan(1.0) with full IEEE 754 precision."}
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
              id={`inverse-trig-code-tab-${lang}`}
              role="tab"
              aria-selected={isSelected}
              aria-controls={`inverse-trig-code-panel-${lang}`}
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
        id={`inverse-trig-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`inverse-trig-code-tab-${selectedLang}`}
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
