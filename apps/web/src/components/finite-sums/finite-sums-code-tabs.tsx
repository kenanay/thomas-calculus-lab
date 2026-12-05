'use client';

import React, { useState } from 'react';
import type { SupportedLanguage } from './finite-sums-snippets';
import { FINITE_SUMS_SNIPPETS } from './finite-sums-snippets';

type FiniteSumsCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function FiniteSumsCodeTabs({ locale }: FiniteSumsCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = FINITE_SUMS_SNIPPETS[selectedLang];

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
      document.getElementById(`finite-sums-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="finite-sums-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT SONLU TOPLAMLAR & ALAN' : 'POLYGLOT FINITE SUMS & AREA'}
          </span>
          <h2 id="finite-sums-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer LRAM, RRAM, MRAM ve Yamuk Yaklaşımları'
              : 'Equivalent LRAM, RRAM, MRAM, and Trapezoidal Sums in 4 Languages'}
          </h2>
          <p className="code-desc">
            {isTr
              ? 'f(x) = 1 - x² parabolünün [0, 1] aralığında n = 4 dikdörtgenle LRAM (0.78125), RRAM (0.53125), MRAM (0.67188) ve Yamuk (0.65625) alanlarını hesaplayıp analitik 2/3 ≈ 0.66667 değeriyle karşılaştıran çok dilli kod ikizleri.'
              : 'Polyglot twins computing LRAM (0.78125), RRAM (0.53125), MRAM (0.67188), and Trapezoidal (0.65625) sums for f(x) = 1 - x² on [0, 1] with n = 4 and verifying convergence against exact area 2/3.'}
          </p>
        </div>
      </header>

      {/* Language Tab List */}
      <div
        className="tab-bar"
        role="tablist"
        aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'}
      >
        {LANGUAGES.map((lang, idx) => {
          const isSelected = selectedLang === lang;
          return (
            <button
              key={lang}
              type="button"
              role="tab"
              id={`finite-sums-code-tab-${lang}`}
              aria-selected={isSelected}
              aria-controls={`finite-sums-code-panel-${lang}`}
              tabIndex={isSelected ? 0 : -1}
              className={`tab-btn ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedLang(lang)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {lang === 'cpp' ? 'C++17' : lang.toUpperCase()}
            </button>
          );
        })}
      </div>

      {/* Code Snippet Card */}
      <div
        id={`finite-sums-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`finite-sums-code-tab-${selectedLang}`}
        className="code-card"
      >
        <div className="code-card-header">
          <span className="code-card-title">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </span>
          <button
            type="button"
            className="copy-btn"
            onClick={handleCopy}
            aria-label={isTr ? 'Kodu kopyala' : 'Copy code'}
          >
            {copied ? (isTr ? 'Kopyalandı!' : 'Copied!') : (isTr ? 'Kopyala' : 'Copy')}
          </button>
        </div>

        <pre className="code-block" tabIndex={0}>
          <code className={`language-${selectedLang}`}>{currentSnippet.code}</code>
        </pre>

        <footer className="code-explanation">
          <p>{isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}</p>
        </footer>
      </div>
    </section>
  );
}
