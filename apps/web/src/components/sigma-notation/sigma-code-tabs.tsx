'use client';

import React, { useState } from 'react';
import type { SupportedLanguage } from './sigma-snippets';
import { SIGMA_SNIPPETS } from './sigma-snippets';

type SigmaCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function SigmaCodeTabs({ locale }: SigmaCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = SIGMA_SNIPPETS[selectedLang];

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
      document.getElementById(`sigma-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="sigma-code-section-title"
    >
      <div className="section-header">
        <h2 id="sigma-code-section-title" className="section-title">
          {isTr
            ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Sigma ve Riemann Limiti'
            : '💻 Polyglot Code Lab: Sigma and Riemann Limits in 4 Languages'}
        </h2>
        <span className="source-tag">Thomas 13e §5.2</span>
      </div>

      <p className="mb-4 text-xs text-slate-300">
        {isTr
          ? 'f(x) = x² eğrisinin [0, 1] aralığında n = 10 için kapalı formül n(n+1)(2n+1)/6 ve R_n = 1/3 + 1/(2n) + 1/(6n²) açılımı; n -> ∞ limitinde analitik 1/3 değerine yakınsama Python, TypeScript, C++17 ve Rust dillerinde özdeş olarak doğrulanmıştır.'
          : 'Exact verification of the sum of squares closed form n(n+1)(2n+1)/6 and rational R_n = 1/3 + 1/(2n) + 1/(6n²) convergence for f(x) = x² on [0, 1], yielding analytical 1/3 in Python, TypeScript, C++17, and Rust.'}
      </p>

      {/* Tabs list */}
      <div
        className="tab-bar"
        role="tablist"
        aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'}
      >
        {LANGUAGES.map((lang, idx) => {
          const isActive = selectedLang === lang;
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
              id={`sigma-code-tab-${lang}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`sigma-code-panel-${lang}`}
              tabIndex={isActive ? 0 : -1}
              className={`tab-btn ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedLang(lang)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Active Snippet Content */}
      <div
        id={`sigma-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`sigma-code-tab-${selectedLang}`}
        className="code-snippet-container"
      >
        <div className="snippet-meta">
          <div>
            <h3 className="snippet-title">
              {isTr ? currentSnippet.title.tr : currentSnippet.title.en}
            </h3>
            <p className="snippet-desc">
              {isTr ? currentSnippet.explanation.tr : currentSnippet.explanation.en}
            </p>
          </div>
          <button
            type="button"
            className="copy-btn"
            onClick={handleCopy}
            aria-label={isTr ? 'Kodu panoya kopyala' : 'Copy code to clipboard'}
          >
            {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : (isTr ? 'Kopyala' : 'Copy')}
          </button>
        </div>

        <pre className="code-block" tabIndex={0}>
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
