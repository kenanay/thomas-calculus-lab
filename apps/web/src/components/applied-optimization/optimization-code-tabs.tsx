'use client';

import React, { useState } from 'react';
import type { SupportedLanguage } from './optimization-snippets';
import { OPTIMIZATION_CODE_SNIPPETS } from './optimization-snippets';

type OptimizationCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function OptimizationCodeTabs({ locale }: OptimizationCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = OPTIMIZATION_CODE_SNIPPETS[selectedLang];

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
      document.getElementById(`opt-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="opt-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? 'POLİGLOT OPTİMİZASYON & KRİTİK NOKTA ÇÖZÜCÜ' : 'POLYGLOT OPTIMIZATION & CRITICAL POINT SOLVER'}
          </span>
          <h2 id="opt-code-section-title" className="code-title">
            {isTr
              ? '4 Dilde Eşdeğer Kısıtlı Optimizasyon ve Türev Doğrulaması'
              : 'Equivalent Constrained Optimization in 4 Languages'}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? "Her kod örneği Thomas 13e Bölüm 4.6 altın durumunu bağımsız olarak hesaplar: L = 24 cm levha için V'(x) = 12x² - 192x + 576 = 0 türev kökünü x = 4 cm olarak çözer, V''(4) = -96 < 0 ikinci türev testini uygular ve taban 16×16 cm ile 1024 cm³ mutlak maksimum hacmi kanıtlar."
              : "Each code snippet independently computes the Thomas 13e Section 4.6 golden case: for a sheet L = 24 cm, solving V'(x) = 12x² - 192x + 576 = 0 root at x = 4 cm, evaluating V''(4) = -96 < 0, and confirming the absolute maximum volume 1024 cm³ with a 16x16 cm base."}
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
          {LANGUAGES.map((lang, idx) => {
            const isSelected = selectedLang === lang;
            const label =
              lang === 'python'
                ? 'PYTHON'
                : lang === 'typescript'
                  ? 'TYPESCRIPT'
                  : lang === 'cpp'
                    ? 'C++17'
                    : 'RUST';

            return (
              <button
                key={lang}
                id={`opt-code-tab-${lang}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`opt-code-panel-${lang}`}
                tabIndex={isSelected ? 0 : -1}
                className={`code-tab-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedLang(lang)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                {label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="copy-btn"
          onClick={handleCopy}
          aria-label={copied ? (isTr ? 'Kopyalandı' : 'Copied') : isTr ? 'Kodu kopyala' : 'Copy code'}
        >
          {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : isTr ? 'Kopyala' : 'Copy'}
        </button>
      </div>

      {/* Code Display */}
      <div
        id={`opt-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`opt-code-tab-${selectedLang}`}
        className="code-block-container"
      >
        <div className="code-title-bar">
          <span className="code-lang-tag">
            {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
          </span>
        </div>
        <pre className="code-pre">
          <code className={`language-${selectedLang}`}>{currentSnippet.code}</code>
        </pre>
        <footer className="code-explanation">
          <p>{isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}</p>
        </footer>
      </div>
    </section>
  );
}
