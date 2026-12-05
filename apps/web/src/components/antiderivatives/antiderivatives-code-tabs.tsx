'use client';

import React, { useState } from 'react';
import type { SupportedLanguage } from './antiderivatives-snippets';
import { ANTIDERIVATIVE_SNIPPETS } from './antiderivatives-snippets';

type AntiderivativesCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function AntiderivativesCodeTabs({ locale }: AntiderivativesCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = ANTIDERIVATIVE_SNIPPETS[selectedLang];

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
      document.getElementById(`antiderivative-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="antiderivative-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT TERS TÜREV & IVP' : 'POLYGLOT ANTIDERIVATIVES & IVP'}
          </span>
          <h2 id="antiderivative-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Başlangıç Değer Problemi (IVP) ve Sayısal Doğrulama'
              : 'Equivalent Initial Value Problem (IVP) in 4 Languages'}
          </h2>
          <p className="code-desc">
            {isTr
              ? "f(x) = 3x² - 4x + 1 türevi ve y(1) = 3 başlangıç koşulu ile C = 3 sabitini çözerek y(2) = 5.0 değerini hem analitik formülle hem de yamuk (trapezoidal) integraliyle hesaplayan çok dilli kod ikizleri."
              : "Polyglot twins solving for integration constant C = 3 from derivative f(x) = 3x² - 4x + 1 and initial condition y(1) = 3, evaluating y(2) = 5.0 analytically and verifying via trapezoidal quadrature."}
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
              id={`antiderivative-code-tab-${lang}`}
              aria-selected={isSelected}
              aria-controls={`antiderivative-code-panel-${lang}`}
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
        id={`antiderivative-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`antiderivative-code-tab-${selectedLang}`}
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
