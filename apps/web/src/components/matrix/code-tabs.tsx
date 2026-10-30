'use client';

import {useTranslations} from 'next-intl';
import {useState, type KeyboardEvent} from 'react';

import type {Locale} from '@/i18n/routing';
import {CODE_SNIPPETS, LANGUAGES, type SupportedLanguage} from './code-snippets';

export function CodeTabs({locale}: {locale: Locale}) {
  const t = useTranslations('MatrixLab');
  const [activeLang, setActiveLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = CODE_SNIPPETS[activeLang];

  async function handleCopy() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = LANGUAGES.indexOf(activeLang);
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % LANGUAGES.length;
      setActiveLang(LANGUAGES[nextIndex]!);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + LANGUAGES.length) % LANGUAGES.length;
      setActiveLang(LANGUAGES[prevIndex]!);
    }
  }

  return (
    <section className="code-section" aria-labelledby="code-section-title">
      <div className="code-section-header">
        <div>
          <p className="section-index">POLYGLOT CODE</p>
          <h2 id="code-section-title">{t('codeSectionTitle')}</h2>
        </div>
        <p className="code-section-intro">{t('codeSectionIntro')}</p>
      </div>

      <div className="code-tabs-container">
        <div
          role="tablist"
          aria-label={t('codeTabsAria')}
          className="code-tabs-list"
          onKeyDown={handleKeyDown}
        >
          {LANGUAGES.map((lang) => {
            const isSelected = lang === activeLang;
            return (
              <button
                key={lang}
                type="button"
                role="tab"
                id={`tab-${lang}`}
                aria-selected={isSelected}
                aria-controls={`panel-${lang}`}
                tabIndex={isSelected ? 0 : -1}
                className={`code-tab-button ${isSelected ? 'active' : ''}`}
                onClick={() => setActiveLang(lang)}
              >
                {CODE_SNIPPETS[lang].label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${activeLang}`}
          aria-labelledby={`tab-${activeLang}`}
          className="code-panel"
        >
          <div className="code-panel-toolbar">
            <div className="code-panel-meta">
              <span className="compiler-badge">{currentSnippet.compiler}</span>
              <span className="verification-badge">✓ {t('verifiedBadge')}</span>
            </div>
            <button
              type="button"
              className="copy-button"
              onClick={handleCopy}
              aria-label={t('copyCode')}
            >
              {copied ? t('copied') : t('copyCode')}
            </button>
          </div>

          <p className="code-description">
            {locale === 'tr' ? currentSnippet.descriptionTr : currentSnippet.descriptionEn}
          </p>

          <pre className="code-block" tabIndex={0}>
            <code>{currentSnippet.code}</code>
          </pre>

          <div className="code-output-box">
            <span className="output-label">{t('expectedOutput')}</span>
            <code>{currentSnippet.expectedOutput}</code>
          </div>
        </div>
      </div>

      <div className="ai-bridge-card">
        <p className="section-index">AI & HARDWARE BRIDGE</p>
        <h3>{t('aiBridgeTitle')}</h3>
        <p>{t('aiBridgeBody')}</p>
      </div>
    </section>
  );
}
