'use client';

import React, {useState} from 'react';
import type {SupportedLanguage} from './derivative-function-snippets';
import {DERIVATIVE_FUNCTION_SNIPPETS} from './derivative-function-snippets';

type DerivativeFunctionCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'c', 'cpp', 'rust', 'typescript'];

export function DerivativeFunctionCodeTabs({locale}: DerivativeFunctionCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet =
    DERIVATIVE_FUNCTION_SNIPPETS.find((s) => s.language === selectedLang) ??
    DERIVATIVE_FUNCTION_SNIPPETS[0]!;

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
      document.getElementById(`drv-func-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section className="code-tabs-panel" aria-labelledby="drv-func-code-title">
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT DOĞRULAMA' : 'POLYGLOT VERIFICATION'}
          </span>
          <h2 id="drv-func-code-title" className="code-title">
            {isTr
              ? '5 Dilde Eşdeğer Türev Fonksiyonu ve Dual Number Autodiff'
              : 'Equivalent Derivative Function & Dual Number Autodiff in 5 Languages'}
          </h2>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="code-copy-btn"
        >
          {copied
            ? isTr ? '✓ Kopyalandı' : '✓ Copied'
            : isTr ? 'Kodu Kopyala' : 'Copy Code'}
        </button>
      </header>

      <div
        role="tablist"
        aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'}
        className="code-tab-list"
      >
        {LANGUAGES.map((lang, idx) => {
          const isSelected = selectedLang === lang;
          const snippet = DERIVATIVE_FUNCTION_SNIPPETS.find((s) => s.language === lang);
          return (
            <button
              key={lang}
              id={`drv-func-tab-${lang}`}
              role="tab"
              aria-selected={isSelected}
              aria-controls={`drv-func-panel-${lang}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedLang(lang)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`code-tab-btn ${isSelected ? 'active' : ''}`}
            >
              {snippet?.label ?? lang}
            </button>
          );
        })}
      </div>

      <div
        id={`drv-func-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`drv-func-tab-${selectedLang}`}
        className="code-content-wrapper"
      >
        <div className="compiler-badge">
          <span>{isTr ? 'Derleyici / Çalışma Zamanı:' : 'Compiler / Runtime:'}</span>{' '}
          <strong>{currentSnippet.compiler}</strong>
        </div>
        <pre className="code-block" tabIndex={0}>
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
