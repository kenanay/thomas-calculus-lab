'use client';

import React, { useState } from 'react';
import {
  LOGARITHM_POLYGLOT_SNIPPETS,
  LogarithmCodeSnippet,
} from './logarithm-snippets';

interface LogarithmCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function LogarithmCodeTabs({ locale }: LogarithmCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<'python' | 'typescript' | 'cpp' | 'rust'>('python');
  const [copied, setCopied] = useState(false);

  const activeSnippet: LogarithmCodeSnippet = LOGARITHM_POLYGLOT_SNIPPETS[selectedLang];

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
      aria-labelledby="logarithm-code-section-title"
    >
      <div className="panel-header">
        <div>
          <span className="panel-badge">
            {isTr ? 'ÇOKLU DİL HESAPLAMA KODLARI' : 'POLYGLOT CODE BENCHMARKS'}
          </span>
          <h2 id="logarithm-code-section-title" className="section-title">
            {isTr
              ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde İntegral Logaritma ve Log-Sum-Exp'
              : '💻 Polyglot Code Lab: Integral Logarithm & Log-Sum-Exp in Four Languages'}
          </h2>
          <p className="panel-desc">
            {isTr
              ? 'Thomas 7.1 Altın Durum: ln(2) = ∫₁² (1/t) dt ≈ 0.69314718 integrali, d/dx ln(x)|_{x=2} = 0.5 türevi, Newton-Raphson ile e sayısı kök çözümü ve makine öğrenmesinde Log-Sum-Exp kararlılık hilesi, Python, TypeScript, C++17 ve Rust dillerinde özdeş altın sonuçları üretir.'
              : 'Thomas 7.1 Golden Case: ln(2) = ∫₁² (1/t) dt ≈ 0.69314718 integral, derivative d/dx ln(x)|_{x=2} = 0.5, Newton-Raphson root finding for Euler e, and the AI Log-Sum-Exp numerical stabilization trick implemented across Python, TypeScript, C++17, and Rust.'}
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
          ln(2) = ∫₁² (1/t) dt ≈ 0.69314718056 | e ≈ 2.71828182846 | LSE ≈ 1005.109886
        </span>
      </div>
    </section>
  );
}
