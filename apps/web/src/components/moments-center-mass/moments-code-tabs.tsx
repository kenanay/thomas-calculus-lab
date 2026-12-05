'use client';

import React, { useState } from 'react';
import {
  MOMENTS_POLYGLOT_SNIPPETS,
  MomentsCodeSnippet,
} from './moments-snippets';

interface MomentsCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function MomentsCodeTabs({ locale }: MomentsCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<'python' | 'typescript' | 'cpp' | 'rust'>('python');
  const [copied, setCopied] = useState(false);

  const activeSnippet: MomentsCodeSnippet = MOMENTS_POLYGLOT_SNIPPETS[selectedLang];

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
      aria-labelledby="moments-code-section-title"
    >
      <div className="panel-header">
        <div>
          <span className="panel-badge">
            {isTr ? 'ÇOKLU DİL HESAPLAMA KODLARI' : 'POLYGLOT CODE BENCHMARKS'}
          </span>
          <h2 id="moments-code-section-title" className="section-title">
            {isTr
              ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Momentler ve Kütle Merkezi'
              : '💻 Polyglot Code Lab: Moments & Center of Mass in Four Languages'}
          </h2>
          <p className="panel-desc">
            {isTr
              ? 'Thomas 6.6 Örnek 3: Parabolik levha (y = 4 - x², [-2, 2]) için alan A = 32/3 ≈ 10.666667, momentler My = 0, Mx = 256/15 ve kütle merkezi (0.000000, 1.600000), Python, TypeScript, C++17 ve Rust dillerinde özdeş altın sonucu üretir.'
              : 'Thomas 6.6 Example 3: Parabolic lamina (y = 4 - x^2, [-2, 2]) area A = 32/3 ≈ 10.666667, moments My = 0, Mx = 256/15 and centroid (0.000000, 1.600000) evaluated across Python, TypeScript, C++17, and Rust.'}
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
        <div className="snippet-meta">
          <span className="file-name">{activeSnippet.filename}</span>
          <span className="snippet-desc">
            {isTr ? activeSnippet.descriptionTr : activeSnippet.descriptionEn}
          </span>
        </div>

        <pre tabIndex={0} className="code-block">
          <code>{activeSnippet.code}</code>
        </pre>
      </div>

      <div className="golden-case-banner">
        <span className="badge-check">✓</span>
        <span>
          {isTr
            ? 'Doğrulanan Altın Durum: Kütle Merkezi (x̄, ȳ) = (0.000000, 1.600000) (Thomas 6.6 Örnek 3) · Geliştirici: Kenan AY'
            : 'Verified Golden Case: Centroid (x̄, ȳ) = (0.000000, 1.600000) (Thomas 6.6 Example 3) · Developer: Kenan AY'}
        </span>
      </div>
    </section>
  );
}
