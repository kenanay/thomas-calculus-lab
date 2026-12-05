'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './mean-value-snippets';
import { getMeanValueSnippet } from './mean-value-snippets';

type MeanValueCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function MeanValueCodeTabs({ locale }: MeanValueCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = getMeanValueSnippet(selectedLang);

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
      document.getElementById(`mean-value-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="mean-value-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT ORTALAMA DEĞER TEOREMİ' : 'POLYGLOT MEAN VALUE THEOREM'}
          </span>
          <h2 id="mean-value-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (MVT Paralel Teğet Çözümü)'
              : 'Equivalent Numerical Verification in 4 Languages (MVT Parallel Tangent)'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? 'Her kod örneği, Thomas 13e Bölüm 4.2 altın durumlarını hesaplar: [0, 2] aralığında f(x) = x² için sekant eğimi 2.0 ve paralel teğet noktası c = 1.0; [1, 4] aralığında f(x) = √x için sekant eğimi 1/3 ve c = 2.25.'
              : 'Each snippet evaluates canonical Thomas 13e Section 4.2 golden cases: on [0, 2] for f(x) = x² with secant slope 2.0 and parallel tangent at c = 1.0; on [1, 4] for f(x) = √x with secant slope 1/3 and c = 2.25.'}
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
                id={`mean-value-code-tab-${lang}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`mean-value-code-panel-${lang}`}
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
      </div>

      {/* Code viewer */}
      <div
        id={`mean-value-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`mean-value-code-tab-${selectedLang}`}
        className="code-container"
      >
        <div className="code-meta-bar">
          <span className="code-meta-title">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </span>
          <button
            type="button"
            className="copy-btn"
            onClick={handleCopy}
            aria-label={
              copied
                ? isTr
                  ? 'Kopyalandı'
                  : 'Copied'
                : isTr
                  ? 'Kodu panoya kopyala'
                  : 'Copy code to clipboard'
            }
          >
            {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : isTr ? 'Kopyala' : 'Copy'}
          </button>
        </div>

        <pre className="code-pre" tabIndex={0}>
          <code className={`language-${selectedLang}`}>{currentSnippet.code}</code>
        </pre>

        <p className="code-explanation">
          {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
        </p>
      </div>
    </section>
  );
}
