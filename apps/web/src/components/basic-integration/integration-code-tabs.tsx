'use client';

import React, { useState } from 'react';
import {
  INTEGRATION_SNIPPETS,
  CodeSnippet,
} from './integration-snippets';

interface IntegrationCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function IntegrationCodeTabs({ locale }: IntegrationCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<'python' | 'typescript' | 'cpp' | 'rust'>('python');
  const [copied, setCopied] = useState(false);

  const activeSnippet: CodeSnippet = INTEGRATION_SNIPPETS[selectedLang];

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
      aria-labelledby="integration-code-section-title"
    >
      <div className="panel-header">
        <div>
          <span className="panel-badge">
            {isTr ? 'ÇOKLU DİL HESAPLAMA KODLARI' : 'POLYGLOT CODE BENCHMARKS'}
          </span>
          <h2 id="integration-code-section-title" className="section-title">
            {isTr
              ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Temel İntegral Formülleri ve FTC Doğrulaması'
              : '💻 Polyglot Code Lab: Basic Integration Formulas & FTC Verification in Four Languages'}
          </h2>
          <p className="panel-desc">
            {isTr
              ? "Thomas 8.1 Altın Durumlar: Standart ark-tanjant (π/4 ≈ 0.785398), tam kareye tamamlama (≈ 0.321751), kesir parçalama (≈ 0.791548) ve eşlenik formülü (1.000000), Python, TypeScript, C++17 ve Rust dillerinde özdeş analitik ve sayısal türev doğrulaması (FTC) ile çalışır."
              : "Thomas 8.1 Golden Cases: Standard arctan (pi/4 ~ 0.785398), completing the square (~ 0.321751), splitting fractions (~ 0.791548), and conjugate multiplication (1.000000) evaluated across Python, TypeScript, C++17, and Rust with numerical FTC derivative checks."}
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

      <div className="code-display-card">
        <div className="code-meta-bar">
          <span className="file-indicator">
            <span className="dot" />
            {activeSnippet.filename}
          </span>
          <span className="code-author-tag">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <p className="code-commentary">
          {isTr ? activeSnippet.descriptionTr : activeSnippet.descriptionEn}
        </p>

        <pre className="code-content" tabIndex={0}>
          <code>{activeSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
