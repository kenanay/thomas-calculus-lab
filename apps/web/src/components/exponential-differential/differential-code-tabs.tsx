'use client';

import React, { useState } from 'react';
import {
  DIFFERENTIAL_POLYGLOT_SNIPPETS,
  DifferentialCodeSnippet,
} from './differential-snippets';

interface DifferentialCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function DifferentialCodeTabs({ locale }: DifferentialCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<'python' | 'typescript' | 'cpp' | 'rust'>('python');
  const [copied, setCopied] = useState(false);

  const activeSnippet: DifferentialCodeSnippet = DIFFERENTIAL_POLYGLOT_SNIPPETS[selectedLang];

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
      aria-labelledby="differential-code-section-title"
    >
      <div className="panel-header">
        <div>
          <span className="panel-badge">
            {isTr ? 'ÇOKLU DİL HESAPLAMA KODLARI' : 'POLYGLOT CODE BENCHMARKS'}
          </span>
          <h2 id="differential-code-section-title" className="section-title">
            {isTr
              ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Üstel Değişim ve Diferansiyel Denklemler'
              : '💻 Polyglot Code Lab: Exponential Change & Differential Equations in Four Languages'}
          </h2>
          <p className="panel-desc">
            {isTr
              ? 'Thomas 7.2 Altın Durum: Karbon-14 radyoaktif yarılanma ömrü (t₁/₂ = 5730 yıl), Newton soğuma modeli, Euler sayısal basamağı ve sinir ağlarında Weight Decay sürekli akışı, Python, TypeScript, C++17 ve Rust dillerinde özdeş altın sonuçları üretir.'
              : 'Thomas 7.2 Golden Case: Carbon-14 radioactive decay (half-life 5730 years), Newton’s law of cooling, Euler numerical steps, and continuous weight decay in neural networks evaluated across Python, TypeScript, C++17, and Rust.'}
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
        <span className="developer-tag">
          {isTr ? 'Geliştirici:' : 'Developer:'} Kenan AY
        </span>
        <span className="math-target">
          C-14 (5730y) = 50.0% | C-14 (17190y) = 12.5% | Newton Cooling (20m) = 45.7516°C
        </span>
      </div>
    </section>
  );
}
