'use client';

import React, { useState } from 'react';
import type { SupportedLanguage } from './newton-snippets';
import { NEWTON_CODE_SNIPPETS } from './newton-snippets';

type NewtonCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function NewtonCodeTabs({ locale }: NewtonCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = NEWTON_CODE_SNIPPETS[selectedLang];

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
      document.getElementById(`newton-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="newton-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT NEWTON KÖK BULUCU' : 'POLYGLOT NEWTON-RAPHSON ROOT FINDER'}
          </span>
          <h2 id="newton-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Newton-Raphson İterasyonu ve Karesel Yakınsama'
              : 'Equivalent Newton-Raphson Iteration in 4 Languages'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? "Her kod örneği Thomas 13e Bölüm 4.7 altın durumunu bağımsız olarak hesaplar: f(x) = x² - 2 fonksiyonunda x₀ = 1.0 başlangıç tahmini ile x_{n+1} = 0.5(x_n + 2/x_n) Babil karesel yakınsamasını işletir ve √2 kökünü 1e-12 toleransla 4 adımda doğrular."
              : "Each code snippet independently computes the Thomas 13e Section 4.7 golden case: for f(x) = x² - 2 starting at x₀ = 1.0, executing Babylonian quadratic convergence x_{n+1} = 0.5(x_n + 2/x_n) and verifying root √2 within 1e-12 in 4 steps."}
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
          {LANGUAGES.map((lang, idx) => {
            const isSelected = selectedLang === lang;
            const label =
              lang === 'python'
                ? 'PYTHON'
                : lang === 'typescript'
                  ? 'TYPESCRIPT'
                  : lang === 'cpp'
                    ? 'C++17'
                    : 'RUST';

            return (
              <button
                key={lang}
                id={`newton-code-tab-${lang}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`newton-code-panel-${lang}`}
                tabIndex={isSelected ? 0 : -1}
                className={`code-tab-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedLang(lang)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                {label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="copy-btn"
          onClick={handleCopy}
          aria-label={isTr ? 'Kodu panoya kopyala' : 'Copy code to clipboard'}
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

      {/* Panel */}
      <div
        id={`newton-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`newton-code-tab-${selectedLang}`}
        tabIndex={0}
        className="code-viewport"
      >
        <div className="code-panel-header">
          <span className="code-panel-title">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </span>
          <span className="code-panel-lang font-mono text-xs uppercase text-slate-400">
            {selectedLang}
          </span>
        </div>

        <pre className="code-pre">
          <code className={`language-${selectedLang}`}>{currentSnippet.code}</code>
        </pre>

        <footer className="code-panel-footer">
          <p className="code-explanation">
            {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
          </p>
        </footer>
      </div>
    </section>
  );
}
