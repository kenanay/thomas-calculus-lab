'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './rate-of-change-snippets';
import { rateOfChangeSnippets } from './rate-of-change-snippets';

type RateOfChangeCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function RateOfChangeCodeTabs({ locale }: RateOfChangeCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet =
    rateOfChangeSnippets.find((s) => s.language === selectedLang) ??
    rateOfChangeSnippets[0]!;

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
      document.getElementById(`roc-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="roc-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT KİNEMATİK DOĞRULAMA' : 'POLYGLOT KINEMATIC VERIFICATION'}
          </span>
          <h2 id="roc-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Konum, Hız ve İvme Analizi'
              : 'Equivalent Position, Velocity, and Acceleration in 4 Languages'}
          </h2>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="copy-btn"
          aria-label={isTr ? 'Kodu panoya kopyala' : 'Copy code to clipboard'}
        >
          {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : (isTr ? 'Kopyala' : 'Copy')}
        </button>
      </header>

      <div
        className="tab-bar"
        role="tablist"
        aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'}
      >
        {LANGUAGES.map((lang, index) => {
          const isSelected = selectedLang === lang;
          return (
            <button
              key={lang}
              id={`roc-code-tab-${lang}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`roc-code-panel-${lang}`}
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

      <div
        id={`roc-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`roc-code-tab-${selectedLang}`}
        className="code-content"
      >
        <div className="code-header-info">
          <h3 className="code-snippet-title">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </h3>
          <p className="code-explanation">
            {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
          </p>
        </div>

        <pre className="code-block">
          <code className={`language-${selectedLang}`}>{currentSnippet.code}</code>
        </pre>

        <div className="code-footer">
          <span className="verification-badge">
            {isTr
              ? '✓ Tüm örnekler t=2.0 için s=2m, v=-3m/s, a=0m/s² çıktısını doğrular'
              : '✓ All examples verify s=2m, v=-3m/s, a=0m/s² at t=2.0'}
          </span>
        </div>
      </div>
    </section>
  );
}
