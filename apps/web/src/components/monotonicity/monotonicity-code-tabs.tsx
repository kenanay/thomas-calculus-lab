'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './monotonicity-snippets';
import { getMonotonicitySnippet } from './monotonicity-snippets';

type MonotonicityCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function MonotonicityCodeTabs({ locale }: MonotonicityCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = getMonotonicitySnippet(selectedLang);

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
      document.getElementById(`monotonicity-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="monotonicity-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT BİRİNCİ TÜREV TESTİ' : 'POLYGLOT FIRST DERIVATIVE TEST'}
          </span>
          <h2 id="monotonicity-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (İşaret Tablosu ve Ekstremum Tespiti)'
              : 'Equivalent Numerical Verification in 4 Languages (Sign Chart & Extrema)'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? 'Her kod örneği, Thomas 13e Bölüm 4.3 altın durumunu hesaplar: f(x) = x³ - 3x² - 9x + 5 polinomunda kritik noktalar (-1 ve 3), türevin işaret değişimi ve x = -1 için yerel maksimum (y = 10), x = 3 için yerel minimum (y = -22).'
              : 'Each snippet evaluates canonical Thomas 13e Section 4.3 golden cases: for f(x) = x³ - 3x² - 9x + 5 with critical points (-1 and 3), derivative sign changes, local maximum at x = -1 (y = 10), and local minimum at x = 3 (y = -22).'}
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
                id={`monotonicity-code-tab-${lang}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`monotonicity-code-panel-${lang}`}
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
          aria-label={isTr ? 'Kodu kopyala' : 'Copy code'}
        >
          {copied ? (isTr ? 'Kopyalandı!' : 'Copied!') : (isTr ? 'Kopyala' : 'Copy')}
        </button>
      </div>

      {/* Code Display */}
      <div
        id={`monotonicity-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`monotonicity-code-tab-${selectedLang}`}
        className="code-snippet-box"
      >
        <div className="snippet-meta">
          <span className="snippet-lang-tag">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </span>
        </div>
        <pre className="code-pre">
          <code className={`language-${selectedLang}`}>{currentSnippet.code}</code>
        </pre>
        <footer className="snippet-footer">
          <p className="snippet-explanation">
            {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
          </p>
        </footer>
      </div>
    </section>
  );
}
