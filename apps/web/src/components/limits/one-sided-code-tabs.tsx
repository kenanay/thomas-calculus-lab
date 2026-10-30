'use client';

import React, {useState} from 'react';
import type {SupportedLanguage} from './one-sided-snippets';
import {ONE_SIDED_SNIPPETS} from './one-sided-snippets';

type OneSidedCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['typescript', 'python', 'rust', 'cpp', 'c'];

export function OneSidedCodeTabs({locale}: OneSidedCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('typescript');
  const [copied, setCopied] = useState(false);

  const currentSnippet = ONE_SIDED_SNIPPETS.find((s) => s.language === selectedLang) ?? ONE_SIDED_SNIPPETS[0]!;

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
      document.getElementById(`one-sided-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section className="code-tabs-panel" aria-labelledby="one-sided-code-section-title">
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT KOD DOĞRULAMA' : 'POLYGLOT CODE VERIFICATION'}
          </span>
          <h2 id="one-sided-code-section-title" className="code-title">
            {isTr
              ? '5 Dilde Tek Taraflı Limit & ReLU Alt-Gradyan Hesabı'
              : 'One-Sided Limits & ReLU Subgradient in 5 Languages'}
          </h2>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="copy-button"
          aria-label={isTr ? 'Kodu panoya kopyala' : 'Copy code to clipboard'}
        >
          {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : (isTr ? 'Kopyala' : 'Copy')}
        </button>
      </header>

      <p className="code-description">
        {isTr
          ? 'Thomas §2.4 Teorem 6 iki taraflı limit varlık denetimi (sol limit ile sağ limit eşitliği), Heaviside sıçrama analizi ve yapay zekâ ReLU alt-gradyan yaklaşımı aynı sayısal test vakasıyla 5 dilde eşdeğer biçimde derlenir ve doğrulanır.'
          : 'Theorem 6 two-sided limit existence verification (left vs right limit equality), Heaviside jump analysis, and deep learning ReLU subgradient evaluation are verified identically across 5 programming languages.'}
      </p>

      {/* Tabs list */}
      <div role="tablist" aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'} className="tab-buttons">
        {LANGUAGES.map((lang, index) => {
          const isSelected = lang === selectedLang;
          const snippet = ONE_SIDED_SNIPPETS.find((s) => s.language === lang)!;

          return (
            <button
              key={lang}
              id={`one-sided-code-tab-${lang}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`one-sided-code-panel-${lang}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedLang(lang)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`tab-btn ${isSelected ? 'active' : ''}`}
            >
              {snippet.label}
            </button>
          );
        })}
      </div>

      {/* Tab panel */}
      <div
        id={`one-sided-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`one-sided-code-tab-${selectedLang}`}
        tabIndex={0}
        className="code-snippet-body"
      >
        <div className="compiler-badge">{currentSnippet.compiler}</div>
        <pre className="code-pre">
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
