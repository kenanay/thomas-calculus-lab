'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './differentiation-rules-snippets';
import { differentiationRulesSnippets } from './differentiation-rules-snippets';

type DifferentiationRulesCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function DifferentiationRulesCodeTabs({ locale }: DifferentiationRulesCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet =
    differentiationRulesSnippets.find((s) => s.language === selectedLang) ??
    differentiationRulesSnippets[0]!;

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
      document.getElementById(`diff-rules-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="diff-rules-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT DOĞRULAMA' : 'POLYGLOT VERIFICATION'}
          </span>
          <h2 id="diff-rules-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Polinom Türev Hesabı'
              : 'Equivalent Polynomial Derivative in 4 Languages'}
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
              id={`diff-rules-code-tab-${lang}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`diff-rules-code-panel-${lang}`}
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
        id={`diff-rules-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`diff-rules-code-tab-${selectedLang}`}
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
              ? '✓ Tüm örnekler 3x² + 5x + 2 için 6x + 5 sonucunu üretir'
              : '✓ All examples produce 6x + 5 for 3x² + 5x + 2'}
          </span>
        </div>
      </div>
    </section>
  );
}
