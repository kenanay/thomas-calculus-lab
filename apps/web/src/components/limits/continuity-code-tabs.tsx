'use client';

import React, {useState} from 'react';
import type {SupportedLanguage} from './continuity-snippets';
import {CONTINUITY_SNIPPETS} from './continuity-snippets';

type ContinuityCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['typescript', 'python', 'rust', 'cpp', 'c'];

export function ContinuityCodeTabs({locale}: ContinuityCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('typescript');
  const [copied, setCopied] = useState(false);

  const currentSnippet = CONTINUITY_SNIPPETS.find((s) => s.language === selectedLang) ?? CONTINUITY_SNIPPETS[0]!;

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
      document.getElementById(`continuity-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section className="code-tabs-panel" aria-labelledby="continuity-code-section-title">
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT KOD DOĞRULAMA' : 'POLYGLOT CODE VERIFICATION'}
          </span>
          <h2 id="continuity-code-section-title" className="code-title">
            {isTr
              ? '5 Dilde 3 Koşullu Süreklilik & IVT Bisection Kodu'
              : '3-Condition Continuity & IVT Bisection in 5 Languages'}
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
          ? 'Thomas §2.5 3 koşullu süreklilik testi, Teorem 11 Ara Değer Teoremi (IVT) bisection kök arayıcısı ve yapay zekâ sıcaklık ölçekli sürekli Sigmoid yaklaşımı aynı sayısal test durumuyla 5 dilde eşdeğer biçimde derlenir ve doğrulanır.'
          : 'Thomas §2.5 3-condition continuity verification, Theorem 11 Intermediate Value Theorem (IVT) bisection solver, and AI temperature-scaled smooth sigmoid evaluation are verified identically across 5 programming languages.'}
      </p>

      {/* Tabs list */}
      <div role="tablist" aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'} className="tab-buttons">
        {LANGUAGES.map((lang, index) => {
          const isSelected = lang === selectedLang;
          const snippet = CONTINUITY_SNIPPETS.find((s) => s.language === lang)!;

          return (
            <button
              key={lang}
              id={`continuity-code-tab-${lang}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`continuity-code-panel-${lang}`}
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
        id={`continuity-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`continuity-code-tab-${selectedLang}`}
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
