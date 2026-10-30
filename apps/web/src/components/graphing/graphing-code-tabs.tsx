'use client';

import {useRef, useState} from 'react';
import type {GraphingLangId} from './graphing-snippets';
import {GRAPHING_SNIPPETS} from './graphing-snippets';

type GraphingCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANG_ORDER: readonly GraphingLangId[] = ['python', 'c', 'cpp', 'rust', 'typescript'];

export function GraphingCodeTabs({locale}: GraphingCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<GraphingLangId>('python');
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Record<GraphingLangId, HTMLButtonElement | null>>({
    python: null,
    c: null,
    cpp: null,
    rust: null,
    typescript: null
  });

  const currentSnippet = GRAPHING_SNIPPETS[selectedLang];

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, currentLang: GraphingLangId) {
    const currentIndex = LANG_ORDER.indexOf(currentLang);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % LANG_ORDER.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + LANG_ORDER.length) % LANG_ORDER.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = LANG_ORDER.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextLang = LANG_ORDER[nextIndex]!;
    setSelectedLang(nextLang);
    tabRefs.current[nextLang]?.focus();
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  }

  return (
    <section className="code-tabs-section" aria-label={isTr ? 'Grafik Çizim Kod Örnekleri' : 'Graphing Code Implementations'}>
      <div className="code-tabs-header">
        <div>
          <h2 className="code-tabs-title">
            {isTr ? '💻 5 Dilde Örnekleme, Aliasing ve Asimptot Analizi' : '💻 Polyglot Sampling, Aliasing & Asymptote Handling'}
          </h2>
          <p className="code-tabs-subtitle">
            {isTr
              ? 'Python, C, C++, Rust ve TypeScript ile Nyquist-Shannon kriteri, rasyonel fonksiyonlarda asimptot kopukluğu ve ayrık örnekleme algoritmaları.'
              : 'Nyquist-Shannon sampling check, asymptote decoupling, and discrete sampling algorithms across Python, C, C++, Rust, and TypeScript.'}
          </p>
        </div>
      </div>

      <div className="code-tabs-container">
        {/* Tab List */}
        <div role="tablist" aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'} className="tab-list">
          {LANG_ORDER.map((lang) => {
            const isSelected = selectedLang === lang;
            return (
              <button
                key={lang}
                ref={(el) => {
                  tabRefs.current[lang] = el;
                }}
                role="tab"
                id={`graph-tab-${lang}`}
                aria-selected={isSelected}
                aria-controls={`graph-panel-${lang}`}
                tabIndex={isSelected ? 0 : -1}
                className={`tab-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedLang(lang)}
                onKeyDown={(e) => handleKeyDown(e, lang)}
                type="button"
              >
                <span className="lang-name">{GRAPHING_SNIPPETS[lang].name}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panel */}
        <div
          role="tabpanel"
          id={`graph-panel-${selectedLang}`}
          aria-labelledby={`graph-tab-${selectedLang}`}
          className="tab-panel"
        >
          <div className="code-panel-meta">
            <div className="compiler-badge">
              <span className="badge-dot" aria-hidden="true" />
              <span>{currentSnippet.compiler}</span>
            </div>
            <div className="panel-actions">
              <span className="filename-tag">{currentSnippet.filename}</span>
              <button
                type="button"
                className={`copy-btn ${copied ? 'copied' : ''}`}
                onClick={handleCopy}
                aria-label={
                  copied
                    ? (isTr ? 'Kod panoya kopyalandı' : 'Code copied to clipboard')
                    : (isTr ? 'Kodu panoya kopyala' : 'Copy code to clipboard')
                }
              >
                {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : (isTr ? 'Kopyala' : 'Copy')}
              </button>
            </div>
          </div>

          <pre className="code-block" tabIndex={0}>
            <code>{currentSnippet.code}</code>
          </pre>

          <div className="sr-only" aria-live="polite">
            {copied
              ? (isTr ? 'Kod başarıyla panoya kopyalandı.' : 'Code successfully copied to clipboard.')
              : ''}
          </div>
        </div>
      </div>
    </section>
  );
}
