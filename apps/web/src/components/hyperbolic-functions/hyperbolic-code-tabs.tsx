'use client';

import React, { useState } from 'react';
import {
  HYPERBOLIC_SNIPPETS,
  CodeSnippet,
} from './hyperbolic-snippets';

interface HyperbolicCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function HyperbolicCodeTabs({ locale }: HyperbolicCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<'python' | 'typescript' | 'cpp' | 'rust'>('python');
  const [copied, setCopied] = useState(false);

  const activeSnippet: CodeSnippet = HYPERBOLIC_SNIPPETS[selectedLang];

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
      aria-labelledby="hyperbolic-code-section-title"
    >
      <div className="panel-header">
        <div>
          <span className="panel-badge">
            {isTr ? 'ÇOKLU DİL HESAPLAMA KODLARI' : 'POLYGLOT CODE BENCHMARKS'}
          </span>
          <h2 id="hyperbolic-code-section-title" className="section-title">
            {isTr
              ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Hiperbolik Fonksiyonlar ve Katenar'
              : '💻 Polyglot Code Lab: Hyperbolic Functions & Catenary in Four Languages'}
          </h2>
          <p className="panel-desc">
            {isTr
              ? 'Thomas 7.3 Altın Durum: t = ln(2) noktasında cosh = 1.25, sinh = 0.75, tanh = 0.60 ve cosh² - sinh² = 1.0000 özdeşliği ile asılı katenar kablo sarkması ve AI Tanh aktivasyon türevi, Python, TypeScript, C++17 ve Rust dillerinde özdeş altın sonuçları üretir.'
              : 'Thomas 7.3 Golden Case: Evaluating cosh = 1.25, sinh = 0.75, tanh = 0.60, cosh² - sinh² = 1.0000 at t = ln(2), catenary cable sag, and AI Tanh activation derivative across Python, TypeScript, C++17, and Rust.'}
          </p>
        </div>

        <div className="tab-actions">
          <div className="code-lang-selector" role="tablist" aria-label={isTr ? 'Programlama dili seçimi' : 'Programming language selection'}>
            <button
              role="tab"
              type="button"
              aria-selected={selectedLang === 'python'}
              className={`lang-tab-btn ${selectedLang === 'python' ? 'active' : ''}`}
              onClick={() => setSelectedLang('python')}
            >
              Python
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={selectedLang === 'typescript'}
              className={`lang-tab-btn ${selectedLang === 'typescript' ? 'active' : ''}`}
              onClick={() => setSelectedLang('typescript')}
            >
              TypeScript
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={selectedLang === 'cpp'}
              className={`lang-tab-btn ${selectedLang === 'cpp' ? 'active' : ''}`}
              onClick={() => setSelectedLang('cpp')}
            >
              C++17
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={selectedLang === 'rust'}
              className={`lang-tab-btn ${selectedLang === 'rust' ? 'active' : ''}`}
              onClick={() => setSelectedLang('rust')}
            >
              Rust
            </button>
          </div>

          <button
            type="button"
            className="copy-btn"
            onClick={handleCopy}
            aria-label={
              copied
                ? (isTr ? 'Kopyalandı' : 'Copied')
                : (isTr ? 'Kodu panoya kopyala' : 'Copy code to clipboard')
            }
          >
            {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : (isTr ? '📋 Kopyala' : '📋 Copy')}
          </button>
        </div>
      </div>

      <div className="snippet-body">
        <div className="snippet-info-bar">
          <span className="snippet-filename">📄 {activeSnippet.filename}</span>
          <span className="snippet-benchmark">
            {isTr
              ? activeSnippet.descriptionTr
              : activeSnippet.descriptionEn}
          </span>
        </div>

        <div className="code-viewer-container">
          <pre tabIndex={0} className="code-viewer">
            <code>{activeSnippet.code}</code>
          </pre>
        </div>
      </div>

      <div className="snippet-footer">
        <span className="source-note">
          {isTr
            ? 'Thomas’ Calculus 13e Bölüm 7.3 (s. 439–448) · Geliştirici: Kenan AY'
            : 'Thomas’ Calculus 13e Section 7.3 (pp. 439–448) · Developer: Kenan AY'}
        </span>
        <span className="gold-indicator">
          cosh(ln 2) = 1.25 | sinh(ln 2) = 0.75 | tanh(ln 2) = 0.60 | cosh² - sinh² = 1.0000
        </span>
      </div>
    </section>
  );
}
