'use client';

import React, { useState } from 'react';
import { SUBSTITUTION_POLYGLOT_SNIPPETS } from './substitution-snippets';

type SubstitutionCodeTabsProps = Readonly<{
  locale: string;
}>;

type SupportedLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function SubstitutionCodeTabs({ locale }: SubstitutionCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = SUBSTITUTION_POLYGLOT_SNIPPETS[selectedLang];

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
      document.getElementById(`sub-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="sub-code-section-title"
    >
      <div className="section-header">
        <h2 id="sub-code-section-title" className="section-title">
          {isTr
            ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Değişken Değiştirme Yöntemi'
            : '💻 Polyglot Code Lab: The Substitution Method in 4 Languages'}
        </h2>
        <span className="source-tag">Thomas 13e §5.5</span>
      </div>

      <p className="mb-4 text-xs text-slate-300">
        {isTr
          ? '∫ 2x √(1 + x²) dx integralinin u = 1 + x² ikamesiyle F(x) = (2/3)(1 + x²)^(3/2) + C analitik ters türevi ve x = 1.0 için F\'(1) = 2√2 ≈ 2.828427 türev sağlaması Python, TypeScript, C++17 ve Rust dillerinde özdeş olarak doğrulanmıştır.'
          : 'Exact verification of the substitution u = 1 + x² for ∫ 2x √(1 + x²) dx, yielding F(x) = (2/3)(1 + x²)^(3/2) + C and derivative verification F\'(1) = 2√2 ≈ 2.828427 at x = 1.0 across Python, TypeScript, C++17, and Rust.'}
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
              id={`sub-code-tab-${lang}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`sub-code-panel-${lang}`}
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

      {/* Tab panel */}
      <div
        id={`sub-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`sub-code-tab-${selectedLang}`}
        className="code-view"
        tabIndex={0}
      >
        <div className="code-view-header">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-amber-400 font-semibold">
              {currentSnippet.filename}
            </span>
            <span className="text-xs text-slate-400">
              {isTr ? currentSnippet.descriptionTr : currentSnippet.descriptionEn}
            </span>
          </div>
          <button
            type="button"
            className="copy-btn"
            onClick={handleCopy}
            aria-label={
              isTr
                ? copied
                  ? 'Kod panoya kopyalandı'
                  : 'Kodu panoya kopyala'
                : copied
                ? 'Code copied to clipboard'
                : 'Copy code to clipboard'
            }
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
