'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './linearization-snippets';
import { getLinearizationSnippet } from './linearization-snippets';

type LinearizationCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function LinearizationCodeTabs({ locale }: LinearizationCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = getLinearizationSnippet(selectedLang);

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
      document.getElementById(`linearization-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="linearization-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT LİNEERLEŞTİRME VE DİFERANSİYEL' : 'POLYGLOT LINEARIZATION & DIFFERENTIALS'}
          </span>
          <h2 id="linearization-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Sayısal Doğrulama (Karekök & Küre Hata Modeli)'
              : 'Equivalent Numerical Verification in 4 Languages (Square Root & Sphere Error Model)'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? 'Her kod örneği, Thomas 13e Bölüm 3.11 altın değerlerini hesaplar: f(x) = √(1+x) için (a=0, x=0.2 => L(0.2)=1.1, f(0.2)≈1.0954, Hata≈0.004555) ve Küre için (r=10, dr=0.1 => Bağıl Hata %3.00).'
              : 'Each snippet evaluates canonical Thomas 13e Section 3.11 golden values: f(x) = √(1+x) (a=0, x=0.2 => L(0.2)=1.1, f(0.2)≈1.0954, Error≈0.004555) and Sphere (r=10, dr=0.1 => Relative Error 3.00%).'}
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
                ? 'C++20'
                : lang === 'typescript'
                  ? 'TYPESCRIPT'
                  : lang === 'rust'
                    ? 'RUST'
                    : 'PYTHON';

            return (
              <button
                key={lang}
                id={`linearization-code-tab-${lang}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`linearization-code-panel-${lang}`}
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
        id={`linearization-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`linearization-code-tab-${selectedLang}`}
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
