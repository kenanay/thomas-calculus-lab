'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './extreme-values-snippets';
import { getExtremeValuesSnippet } from './extreme-values-snippets';

type ExtremeValuesCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function ExtremeValuesCodeTabs({ locale }: ExtremeValuesCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = getExtremeValuesSnippet(selectedLang);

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
      document.getElementById(`extreme-values-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="extreme-values-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT EKSTREMUM DEĞER HESAPLAMA' : 'POLYGLOT EXTREME VALUES COMPUTATION'}
          </span>
          <h2 id="extreme-values-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (Thomas 3-Adım Algoritması)'
              : 'Equivalent Numerical Verification in 4 Languages (Thomas 3-Step Algorithm)'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? 'Her kod örneği, Thomas 13e Bölüm 4.1 altın durumunu hesaplar: [-0.5, 4.0] aralığında f(x) = x³ - 3x² + 1 fonksiyonunun kritik ve uç noktalarını aday listesine ekler, Mutlak Min (-3.0) ve Mutlak Maks (17.0) değerlerini belirler.'
              : 'Each snippet evaluates canonical Thomas 13e Section 4.1 golden cases: on [-0.5, 4.0] for f(x) = x³ - 3x² + 1, collects critical points and endpoints, computing Absolute Min (-3.0) and Absolute Max (17.0).'}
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
                ? 'C++17'
                : lang === 'typescript'
                  ? 'TYPESCRIPT'
                  : lang === 'rust'
                    ? 'RUST'
                    : 'PYTHON';

            return (
              <button
                key={lang}
                id={`extreme-values-code-tab-${lang}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`extreme-values-code-panel-${lang}`}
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
      </div>

      {/* Code viewer */}
      <div
        id={`extreme-values-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`extreme-values-code-tab-${selectedLang}`}
        className="code-container"
      >
        <div className="code-meta-bar">
          <span className="code-meta-title">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </span>
          <button
            type="button"
            className="copy-btn"
            onClick={handleCopy}
            aria-label={
              copied
                ? isTr
                  ? 'Kopyalandı'
                  : 'Copied'
                : isTr
                  ? 'Kodu panoya kopyala'
                  : 'Copy code to clipboard'
            }
          >
            {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : isTr ? 'Kopyala' : 'Copy'}
          </button>
        </div>

        <pre className="code-pre" tabIndex={0}>
          <code className={`language-${selectedLang}`}>{currentSnippet.code}</code>
        </pre>

        <p className="code-explanation">
          {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
        </p>
      </div>
    </section>
  );
}
