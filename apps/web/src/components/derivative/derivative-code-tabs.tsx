'use client';

import React, {useState} from 'react';
import type {SupportedLanguage} from './derivative-snippets';
import {DERIVATIVE_SNIPPETS} from './derivative-snippets';

type DerivativeCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'c', 'cpp', 'rust', 'typescript'];

export function DerivativeCodeTabs({locale}: DerivativeCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = DERIVATIVE_SNIPPETS.find((s) => s.language === selectedLang) ?? DERIVATIVE_SNIPPETS[0]!;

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
      document.getElementById(`derivative-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section className="code-tabs-panel" aria-labelledby="derivative-code-section-title">
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT DOĞRULAMA' : 'POLYGLOT VERIFICATION'}
          </span>
          <h2 id="derivative-code-section-title" className="code-title">
            {isTr
              ? '5 Dilde Eşdeğer Fark Bölümü ve Loss Gradyan Hesabı'
              : 'Equivalent Difference Quotient & Loss Gradient in 5 Languages'}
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

      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'}>
        {LANGUAGES.map((lang, index) => {
          const isSelected = selectedLang === lang;
          return (
            <button
              key={lang}
              id={`derivative-code-tab-${lang}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`derivative-code-panel-${lang}`}
              tabIndex={isSelected ? 0 : -1}
              className={`tab-btn ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedLang(lang)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {lang === 'typescript' ? 'TypeScript' : lang === 'python' ? 'Python' : lang === 'rust' ? 'Rust' : lang === 'cpp' ? 'C++' : 'C'}
            </button>
          );
        })}
      </div>

      <div
        id={`derivative-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`derivative-code-tab-${selectedLang}`}
        tabIndex={0}
        className="tab-panel"
      >
        <div className="compiler-badge">
          <span>{currentSnippet.compiler}</span>
        </div>
        <pre tabIndex={0}>
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
