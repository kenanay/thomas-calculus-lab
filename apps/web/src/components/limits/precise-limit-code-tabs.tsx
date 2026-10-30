'use client';

import React, {useState} from 'react';
import type {SupportedLanguage} from './precise-limit-snippets';
import {PRECISE_LIMIT_SNIPPETS} from './precise-limit-snippets';

type PreciseLimitCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['typescript', 'python', 'rust', 'cpp', 'c'];

export function PreciseLimitCodeTabs({locale}: PreciseLimitCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('typescript');
  const [copied, setCopied] = useState(false);

  const currentSnippet = PRECISE_LIMIT_SNIPPETS.find((s) => s.language === selectedLang) ?? PRECISE_LIMIT_SNIPPETS[0]!;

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
      document.getElementById(`precise-limit-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section className="code-tabs-panel" aria-labelledby="precise-limit-code-section-title">
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT KOD DOĞRULAMA' : 'POLYGLOT CODE VERIFICATION'}
          </span>
          <h2 id="precise-limit-code-section-title" className="code-title">
            {isTr
              ? '5 Dilde ε-δ Eşiği & Asimetrik Tolerans Hesabı'
              : 'ε-δ Threshold & Asymmetric Tolerance in 5 Languages'}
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
          const item = PRECISE_LIMIT_SNIPPETS.find((s) => s.language === lang)!;
          const isSelected = selectedLang === lang;
          return (
            <button
              key={lang}
              type="button"
              role="tab"
              id={`precise-limit-code-tab-${lang}`}
              aria-selected={isSelected}
              aria-controls={`precise-limit-code-panel-${lang}`}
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
        id={`precise-limit-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`precise-limit-code-tab-${selectedLang}`}
        className="code-panel-body"
      >
        <div className="code-meta-bar">
          <span className="compiler-badge">{currentSnippet.compiler}</span>
          <span className="snippet-hint">
            {isTr
              ? 'Thomas s. 79 lineer ve asimetrik karekök δ tolerans hesaplayıcısı'
              : 'Thomas p. 79 linear and asymmetric square root delta tolerance solver'}
          </span>
        </div>
        <pre className="code-pre" tabIndex={0}>
          <code className={`language-${currentSnippet.language}`}>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
