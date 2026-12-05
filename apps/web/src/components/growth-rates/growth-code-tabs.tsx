'use client';

import React, { useState } from 'react';
import {
  GROWTH_SNIPPETS,
  CodeSnippet,
} from './growth-snippets';

interface GrowthCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function GrowthCodeTabs({ locale }: GrowthCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<'python' | 'typescript' | 'cpp' | 'rust'>('python');
  const [copied, setCopied] = useState(false);

  const activeSnippet: CodeSnippet = GROWTH_SNIPPETS[selectedLang];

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
      aria-labelledby="growth-code-section-title"
    >
      <div className="panel-header">
        <div>
          <span className="panel-badge">
            {isTr ? 'ÇOKLU DİL HESAPLAMA KODLARI' : 'POLYGLOT CODE BENCHMARKS'}
          </span>
          <h2 id="growth-code-section-title" className="section-title">
            {isTr
              ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Bağıl Büyüme Oranları ve Büyük-O'
              : '💻 Polyglot Code Lab: Relative Rates of Growth & Big-O in Four Languages'}
          </h2>
          <p className="panel-desc">
            {isTr
              ? "Thomas 7.4 Altın Durum: e^10 / 10³ ≈ 22.0265 üstel baskınlığı, ln(100)/√100 ≈ 0.4605 logaritmik sönümlemesi ve Transformer N=2048, d=64 bellek/FLOPs karmaşıklık analizi, Python, TypeScript, C++17 ve Rust dillerinde özdeş altın sonuçları üretir."
              : "Thomas 7.4 Golden Case: Evaluating exponential dominance (e^10 / 10³ ~ 22.0265), logarithmic slowness (ln(100)/sqrt(100) ~ 0.4605), and Transformer N=2048, d=64 complexity across Python, TypeScript, C++17, and Rust."}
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
            {copied
              ? (isTr ? '✓ Kopyalandı' : '✓ Copied')
              : (isTr ? '📋 Kopyala' : '📋 Copy')}
          </button>
        </div>
      </div>

      <div className="code-block-container">
        <div className="code-block-meta">
          <span className="file-name">📄 {activeSnippet.filename}</span>
          <span className="code-desc">
            {isTr ? activeSnippet.descriptionTr : activeSnippet.descriptionEn}
          </span>
        </div>
        <pre className="code-display" tabIndex={0}>
          <code>{activeSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
