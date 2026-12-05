'use client';

import React, { useState } from 'react';
import type { CodeLanguage } from './lhopital-snippets';
import { getLHopitalSnippet } from './lhopital-snippets';

type LHopitalCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly CodeLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function LHopitalCodeTabs({ locale }: LHopitalCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<CodeLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = getLHopitalSnippet(selectedLang);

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
      document.getElementById(`lhopital-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="lhopital-code-section-title"
    >
      <header className="code-header">
        <div>
          <span className="source-tag">
            {isTr ? "POLİGLOT L'HÔPİTAL ZİNCİRİ & BELİRSİZLİK DOĞRULAYICI" : "POLYGLOT L'HÔPITAL CHAIN & INDETERMINACY"}
          </span>
          <h2 id="lhopital-code-section-title" className="code-title">
            {isTr
              ? "4 Dilde Eşdeğer Sayısal Doğrulama (İki Adımlı L'Hôpital ve Yakınsama)"
              : "Equivalent Numerical Verification in 4 Languages (Two-Step L'Hôpital & Convergence)"}
          </h2>
          <p className="code-subtitle">
            {isTr
              ? "Her kod örneği, Thomas 13e Bölüm 4.5 altın durumunu hesaplar: lim_{x→0} (1 - cos x)/x² ifadesinde 0. adımda 0/0, 1. adımda sin(x)/(2x) -> 0/0 ve 2. adımda cos(0)/2 = 0.5 limitine ulaşan ardışık türev zinciri ve x = 0.0001 için sonlu fark sayısal doğrulaması."
              : "Each snippet evaluates canonical Thomas 13e Section 4.5 golden cases: for lim_{x->0} (1 - cos x)/x^2 with step 0 (0/0), step 1 (sin(x)/2x -> 0/0), and step 2 determining the limit as cos(0)/2 = 0.5, alongside numerical evaluation at x = 0.0001."}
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
                id={`lhopital-code-tab-${lang}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`lhopital-code-panel-${lang}`}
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
        id={`lhopital-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`lhopital-code-tab-${selectedLang}`}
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
