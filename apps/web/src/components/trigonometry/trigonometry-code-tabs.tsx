'use client';

import {useRef, useState} from 'react';
import type {TrigLangId} from './trigonometry-snippets';
import {TRIG_SNIPPETS} from './trigonometry-snippets';

type TrigonometryCodeTabsProps = Readonly<{
  locale: string;
}>;

const LANG_ORDER: readonly TrigLangId[] = ['python', 'c', 'cpp', 'rust', 'typescript'];

export function TrigonometryCodeTabs({locale}: TrigonometryCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<TrigLangId>('python');
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Record<TrigLangId, HTMLButtonElement | null>>({
    python: null,
    c: null,
    cpp: null,
    rust: null,
    typescript: null
  });

  const currentSnippet = TRIG_SNIPPETS[selectedLang];

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, currentLang: TrigLangId) {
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
    <section className="code-tabs-section" aria-label={isTr ? 'Trigonometri Kod Örnekleri' : 'Trigonometry Code Implementations'}>
      <div className="code-tabs-header">
        <div>
          <h2 className="code-tabs-title">
            {isTr ? '💻 5 Dilde Trigonometri ve Transformer Konum Kodlaması' : '💻 Polyglot Trigonometry & Transformer Positional Encoding'}
          </h2>
          <p className="code-tabs-subtitle">
            {isTr
              ? 'Python, C, C++, Rust ve TypeScript ile Pisagor özdeşliği, tanjant asimptot kontrolü ve Transformer Positional Encoding hesabı.'
              : 'Pythagorean identity verification, tangent asymptote handling, and Transformer Positional Encoding across Python, C, C++, Rust, and TypeScript.'}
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
                id={`trig-tab-${lang}`}
                aria-selected={isSelected}
                aria-controls={`trig-panel-${lang}`}
                tabIndex={isSelected ? 0 : -1}
                className={`tab-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedLang(lang)}
                onKeyDown={(e) => handleKeyDown(e, lang)}
                type="button"
              >
                <span className="lang-name">{TRIG_SNIPPETS[lang].name}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panel */}
        <div
          role="tabpanel"
          id={`trig-panel-${selectedLang}`}
          aria-labelledby={`trig-tab-${selectedLang}`}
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
