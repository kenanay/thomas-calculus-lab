'use client';

import React, { useState } from 'react';
import { FTC_POLYGLOT_SNIPPETS } from './ftc-snippets';

type FTCCodeTabsProps = Readonly<{
  locale: string;
}>;

type SupportedLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function FTCCodeTabs({ locale }: FTCCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = FTC_POLYGLOT_SNIPPETS[selectedLang];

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
      document.getElementById(`ftc-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="ftc-code-section-title"
    >
      <div className="section-header">
        <h2 id="ftc-code-section-title" className="section-title">
          {isTr
            ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Kalkülüsün Temel Teoremi'
            : '💻 Polyglot Code Lab: The Fundamental Theorem of Calculus in 4 Languages'}
        </h2>
        <span className="source-tag">Thomas 13e §5.4</span>
      </div>

      <p className="mb-4 text-xs text-slate-300">
        {isTr
          ? "f(t) = t² eğrisinin [0, 3] aralığında F(x) = ∫₀ˣ t² dt birikim fonksiyonu (x=2'de F(2) = 8/3 ≈ 2.666667), F'(2) = f(2) = 4.0 türevi ve FTC 2 ile ∫₀³ t² dt = 9.0 hesabı Python, TypeScript, C++17 ve Rust dillerinde özdeş olarak doğrulanmıştır."
          : "Exact calculation of the accumulation function F(x) = ∫₀ˣ t² dt (F(2) = 8/3 ≈ 2.666667 at x=2), FTC 1 derivative F'(2) = f(2) = 4.0, and FTC 2 evaluation ∫₀³ t² dt = 9.0 across Python, TypeScript, C++17, and Rust."}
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
              id={`ftc-code-tab-${lang}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`ftc-code-panel-${lang}`}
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
        id={`ftc-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`ftc-code-tab-${selectedLang}`}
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
