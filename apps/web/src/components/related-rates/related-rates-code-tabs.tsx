'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './related-rates-snippets';
import { getRelatedRatesSnippet } from './related-rates-snippets';

type RelatedRatesCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function RelatedRatesCodeTabs({ locale }: RelatedRatesCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = getRelatedRatesSnippet(selectedLang);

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
      document.getElementById(`related-rates-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="related-rates-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT İLİŞKİLİ HIZ KODLARI' : 'POLYGLOT RELATED RATES CODE'}
          </span>
          <h2 id="related-rates-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (Kayan Merdiven & Konik Depo)'
              : 'Equivalent Numerical Verification in 4 Languages (Sliding Ladder & Conical Tank)'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? 'Her kod örneği, Thomas 13e Bölüm 3.10 altın değerlerini hesaplar: Merdiven için (x=6m, dx/dt=1m/s => dy/dt=-0.75m/s) ve konik depo için (h=2m, dV/dt=2m³/dk => dh/dt=2/π ≈ 0.6366m/dk).'
              : 'Each snippet evaluates canonical Thomas 13e Section 3.10 golden values: Ladder (x=6m, dx/dt=1m/s => dy/dt=-0.75m/s) and Conical Tank (h=2m, dV/dt=2m³/min => dh/dt=2/π ≈ 0.6366m/min).'}
          </p>
        </div>
      </header>

      {/* Tabs */}
      <div className="tab-list-wrapper">
        <div
          role="tablist"
          aria-label={isTr ? 'Programlama dili sekmeleri' : 'Programming language tabs'}
          className="code-tab-list"
        >
          {LANGUAGES.map((lang, index) => {
            const isSelected = selectedLang === lang;
            const langLabel =
              lang === 'cpp'
                ? 'C++20'
                : lang === 'typescript'
                  ? 'TYPESCRIPT'
                  : lang === 'rust'
                    ? 'RUST'
                    : 'PYTHON';

            return (
              <button
                key={lang}
                id={`related-rates-code-tab-${lang}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`related-rates-code-panel-${lang}`}
                tabIndex={isSelected ? 0 : -1}
                className={`tab-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedLang(lang)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                {langLabel}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="copy-btn"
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

      {/* Code Display */}
      <div
        id={`related-rates-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`related-rates-code-tab-${selectedLang}`}
        className="code-content-wrapper"
      >
        <div className="code-card-header">
          <span className="code-snippet-title">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </span>
        </div>
        <pre className="code-block">
          <code>{currentSnippet.code}</code>
        </pre>
        <footer className="code-footer">
          <p className="code-explanation">
            {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
          </p>
        </footer>
      </div>
    </section>
  );
}
