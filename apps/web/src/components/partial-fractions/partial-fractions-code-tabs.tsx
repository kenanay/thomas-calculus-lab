'use client';

import React, { useState } from 'react';
import {
  PARTIAL_FRACTIONS_SNIPPETS,
  type CodeSnippet
} from './partial-fractions-snippets';

type PartialFractionsCodeTabsProps = Readonly<{
  locale: 'tr' | 'en';
}>;

export function PartialFractionsCodeTabs({ locale }: PartialFractionsCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<'python' | 'typescript' | 'cpp' | 'rust'>('python');
  const [copied, setCopied] = useState(false);

  const activeSnippet: CodeSnippet = PARTIAL_FRACTIONS_SNIPPETS[selectedLang];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      className="code-snippets-panel"
      aria-labelledby="partial-fractions-code-section-title"
    >
      <div className="panel-header">
        <div>
          <span className="panel-badge">
            {isTr ? 'ÇOKLU DİL HESAPLAMA KODLARI' : 'POLYGLOT CODE BENCHMARKS'}
          </span>
          <h2 id="partial-fractions-code-section-title" className="section-title">
            {isTr
              ? 'Basit Kesirler Yöntemi ile Analitik İntegral Çözümleri'
              : 'Analytical Integration of Partial Fractions in 4 Languages'}
          </h2>
          <p className="panel-description">
            {isTr
              ? 'Python, TypeScript, C++17 ve Rust dillerinde doğrulanmış analitik ters türev fonksiyonları, Heaviside katsayıları ve FTC türev testleri.'
              : 'Validated analytical antiderivative functions, Heaviside coefficients, and FTC derivative checks in Python, TypeScript, C++17, and Rust.'}
          </p>
        </div>

        <div className="language-tabs" role="tablist" aria-label={isTr ? 'Programlama dili seçimi' : 'Programming language selection'}>
          {(['python', 'typescript', 'cpp', 'rust'] as const).map((lang) => {
            const isSelected = selectedLang === lang;
            return (
              <button
                key={lang}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedLang(lang)}
                className={`tab-btn ${isSelected ? 'active' : ''}`}
              >
                {PARTIAL_FRACTIONS_SNIPPETS[lang].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="code-content-wrapper">
        <div className="code-meta-bar">
          <div className="file-info">
            <span className="file-icon" aria-hidden="true">📄</span>
            <span className="file-name">{activeSnippet.filename}</span>
            <span className="file-desc">
              {isTr ? activeSnippet.descriptionTr : activeSnippet.descriptionEn}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="copy-btn"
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
            {copied ? (
              <>
                <span aria-hidden="true">✓</span> {isTr ? 'Kopyalandı' : 'Copied'}
              </>
            ) : (
              <>
                <span aria-hidden="true">📋</span> {isTr ? 'Kopyala' : 'Copy'}
              </>
            )}
          </button>
        </div>

        <pre className="code-block" tabIndex={0}>
          <code>{activeSnippet.code}</code>
        </pre>
      </div>

      <div className="panel-footer">
        <span className="footer-note">
          {isTr
            ? 'Geliştirici & Matematiksel Doğrulama: Kenan AY'
            : 'Developer & Mathematical Verification: Kenan AY'}
        </span>
      </div>
    </section>
  );
}
