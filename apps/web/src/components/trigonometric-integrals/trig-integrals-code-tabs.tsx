'use client';

import React, { useState } from 'react';
import {
  TRIG_INTEGRAL_SNIPPETS,
  CodeSnippet
} from './trig-integrals-snippets';

interface TrigIntegralsCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function TrigIntegralsCodeTabs({ locale }: TrigIntegralsCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<'python' | 'typescript' | 'cpp' | 'rust'>('python');
  const [copied, setCopied] = useState(false);

  const activeSnippet: CodeSnippet = TRIG_INTEGRAL_SNIPPETS[selectedLang];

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
      aria-labelledby="trig-integrals-code-section-title"
    >
      <div className="panel-header">
        <div>
          <span className="panel-badge">
            {isTr ? 'ÇOKLU DİL HESAPLAMA KODLARI' : 'POLYGLOT CODE BENCHMARKS'}
          </span>
          <h2 id="trig-integrals-code-section-title" className="section-title">
            {isTr
              ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Trigonometrik İntegraller ve Ortogonallik'
              : '💻 Polyglot Code Lab: Trigonometric Integrals & Orthogonality in Four Languages'}
          </h2>
          <p className="panel-desc">
            {isTr
              ? 'Thomas 8.3 Altın Durumlar: Tek sinüs (2/15 ≈ 0.133333), tek kosinüs (2/3 ≈ 0.666667), çift kuvvet yarım açı (π/16 ≈ 0.196350) ve frekans çarpımı (3/5 = 0.600000), Python, TypeScript, C++17 ve Rust dillerinde özdeş analitik ve sayısal FTC türev doğrulaması ile çalışır.'
              : 'Thomas 8.3 Golden Cases: Odd sine (2/15 ≈ 0.133333), odd cosine (2/3 ≈ 0.666667), even powers half-angle (π/16 ≈ 0.196350), and product-to-sum (3/5 = 0.600000) evaluated across Python, TypeScript, C++17, and Rust with numerical FTC derivative checks.'}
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
            className="copy-code-btn"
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

      <div className="code-snippet-body">
        <div className="snippet-meta">
          <span className="file-tag">{activeSnippet.filename}</span>
          <span className="file-desc">{isTr ? activeSnippet.descriptionTr : activeSnippet.descriptionEn}</span>
        </div>
        <pre className="code-block" tabIndex={0} aria-label={`${activeSnippet.label} code snippet`}>
          <code>{activeSnippet.code}</code>
        </pre>
      </div>

      <div className="developer-signature">
        <span>Geliştirici & Matematiksel Doğrulama: <strong>Kenan AY</strong></span>
      </div>
    </section>
  );
}
