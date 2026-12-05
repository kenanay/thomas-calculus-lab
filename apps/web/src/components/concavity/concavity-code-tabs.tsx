'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './concavity-snippets';
import { getConcavitySnippet } from './concavity-snippets';

type ConcavityCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function ConcavityCodeTabs({ locale }: ConcavityCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = getConcavitySnippet(selectedLang);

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
      document.getElementById(`concavity-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="concavity-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT 2. TÜREV TESTİ & BÜKÜM NOKTALARI' : 'POLYGLOT SECOND DERIVATIVE TEST & INFLECTION'}
          </span>
          <h2 id="concavity-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (Teorem 5 ve Büküm Analizi)'
              : 'Equivalent Numerical Verification in 4 Languages (Theorem 5 & Inflection)'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? 'Her kod örneği, Thomas 13e Bölüm 4.4 altın durumunu hesaplar: f(x) = x⁴ - 4x³ + 10 quartic fonksiyonunda kritik noktalar (0 ve 3), Teorem 5 sınıflandırması (x = 3 yerel minimum, x = 0 kararsız) ve konkavlığın yön değiştirdiği büküm noktaları ((0, 10) ve (2, -6)).'
              : 'Each snippet evaluates canonical Thomas 13e Section 4.4 golden cases: for quartic f(x) = x⁴ - 4x³ + 10 with critical roots (0 and 3), Theorem 5 classification (local min at x = 3, inconclusive at x = 0), and points of inflection where concavity flips ((0, 10) and (2, -6)).'}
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
          {LANGUAGES.map((lang, index) => {
            const isSelected = selectedLang === lang;
            const langLabel =
              lang === 'cpp'
                ? 'C++17'
                : lang === 'typescript'
                  ? 'TYPESCRIPT'
                  : lang === 'rust'
                    ? 'RUST'
                    : 'PYTHON';

            return (
              <button
                key={lang}
                id={`concavity-code-tab-${lang}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`concavity-code-panel-${lang}`}
                tabIndex={isSelected ? 0 : -1}
                className={`tab-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedLang(lang)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                {langLabel}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="copy-btn"
          aria-label={isTr ? 'Kodu kopyala' : 'Copy code'}
        >
          {copied ? (isTr ? 'Kopyalandı!' : 'Copied!') : (isTr ? 'Kopyala' : 'Copy')}
        </button>
      </div>

      {/* Code Display */}
      <div
        id={`concavity-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`concavity-code-tab-${selectedLang}`}
        className="code-snippet-box"
      >
        <div className="snippet-meta">
          <span className="snippet-lang-tag">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </span>
        </div>
        <pre className="code-pre">
          <code className={`language-${selectedLang}`}>{currentSnippet.code}</code>
        </pre>
        <footer className="snippet-footer">
          <p className="snippet-explanation">
            {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
          </p>
        </footer>
      </div>
    </section>
  );
}
