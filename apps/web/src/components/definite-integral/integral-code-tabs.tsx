'use client';

import React, { useState } from 'react';
import { INTEGRAL_POLYGLOT_SNIPPETS } from './integral-snippets';

type IntegralCodeTabsProps = Readonly<{
  locale: string;
}>;

type SupportedLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function IntegralCodeTabs({ locale }: IntegralCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = INTEGRAL_POLYGLOT_SNIPPETS[selectedLang];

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
      document.getElementById(`integral-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="integral-code-section-title"
    >
      <div className="section-header">
        <h2 id="integral-code-section-title" className="section-title">
          {isTr
            ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Belirli İntegral'
            : '💻 Polyglot Code Lab: The Definite Integral in 4 Languages'}
        </h2>
        <span className="source-tag">Thomas 13e §5.3</span>
      </div>

      <p className="mb-4 text-xs text-slate-300">
        {isTr
          ? 'f(x) = x² - 1 eğrisinin [0, 2] aralığında net işaretli integral (2/3 ≈ 0.666667), toplam geometrik alan (2.0), ortalama değer (1/3) ve n = 10 orta nokta Riemann toplamı (0.660000) Python, TypeScript, C++17 ve Rust dillerinde özdeş olarak doğrulanmıştır.'
          : 'Exact verification of the net signed integral (2/3 ≈ 0.666667), total area (2.0), average value (1/3), and n = 10 midpoint Riemann sum (0.660000) for f(x) = x² - 1 on [0, 2] across Python, TypeScript, C++17, and Rust.'}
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
              id={`integral-code-tab-${lang}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`integral-code-panel-${lang}`}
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
        id={`integral-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`integral-code-tab-${selectedLang}`}
        className="code-snippet-container"
      >
        <div className="snippet-meta">
          <div>
            <h3 className="snippet-title">
              {currentSnippet.filename}
            </h3>
            <p className="snippet-desc">
              {isTr ? currentSnippet.descriptionTr : currentSnippet.descriptionEn}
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
