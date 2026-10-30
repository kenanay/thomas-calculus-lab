'use client';

import React, {useState} from 'react';
import type {SupportedLanguage} from './rates-snippets';
import {RATES_SNIPPETS} from './rates-snippets';

type RatesCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'c', 'cpp', 'rust', 'typescript'];

export function RatesCodeTabs({locale}: RatesCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = RATES_SNIPPETS.find((s) => s.language === selectedLang) ?? RATES_SNIPPETS[0]!;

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
      document.getElementById(`rates-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section className="code-tabs-panel" aria-labelledby="rates-code-section-title">
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT DOĞRULAMA' : 'POLYGLOT VERIFICATION'}
          </span>
          <h2 id="rates-code-section-title" className="code-title">
            {isTr
              ? '5 Dilde Eşdeğer Değişim Oranı & Merkezi Fark Gradyan Hesabı'
              : 'Equivalent Rates of Change & Central Difference Gradients in 5 Languages'}
          </h2>
        </div>
        <button
          type="button"
          className="copy-btn"
          onClick={handleCopy}
          aria-label={isTr ? 'Kodu panoya kopyala' : 'Copy code to clipboard'}
        >
          {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : (isTr ? 'Kopyala' : 'Copy')}
        </button>
      </header>

      {/* Tabs list */}
      <div
        className="code-tab-list"
        role="tablist"
        aria-label={isTr ? 'Programlama Dili Seçimi' : 'Programming Language Selection'}
      >
        {LANGUAGES.map((lang, idx) => {
          const item = RATES_SNIPPETS.find((s) => s.language === lang)!;
          const isSelected = selectedLang === lang;
          return (
            <button
              key={lang}
              type="button"
              role="tab"
              id={`rates-code-tab-${lang}`}
              aria-selected={isSelected}
              aria-controls={`rates-code-panel-${lang}`}
              tabIndex={isSelected ? 0 : -1}
              className={`code-tab-btn ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedLang(lang)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Code panel */}
      <div
        id={`rates-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`rates-code-tab-${selectedLang}`}
        className="tab-panel"
      >
        <div className="compiler-badge">
          <span>{currentSnippet.compiler}</span>
        </div>
        <pre className="code-pre" tabIndex={0}>
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
