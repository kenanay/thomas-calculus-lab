'use client';

import {useState} from 'react';

import type {InfinitySnippetLanguage} from './infinity-asymptotes-snippets';
import {INFINITY_ASYMPTOTE_SNIPPETS} from './infinity-asymptotes-snippets';

type InfinityAsymptotesCodeTabsProps = Readonly<{locale: string}>;
const LANGUAGES: readonly InfinitySnippetLanguage[] = ['typescript', 'python', 'rust', 'cpp', 'c'];

export function InfinityAsymptotesCodeTabs({locale}: InfinityAsymptotesCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLanguage, setSelectedLanguage] = useState<InfinitySnippetLanguage>('typescript');
  const current = INFINITY_ASYMPTOTE_SNIPPETS.find(({language}) => language === selectedLanguage)!;

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (delta === 0) return;
    event.preventDefault();
    const next = LANGUAGES[(index + delta + LANGUAGES.length) % LANGUAGES.length]!;
    setSelectedLanguage(next);
    document.getElementById(`infinity-code-tab-${next}`)?.focus();
  };

  return (
    <section className="code-tabs-panel" aria-labelledby="infinity-code-title">
      <header className="code-header">
        <div>
          <span className="source-tag">{isTr ? 'KOD İKİZLERİ · AYNI VAKA' : 'CODE TWINS · SAME CASE'}</span>
          <h2 id="infinity-code-title" className="code-title">
            {isTr ? '5 Dilde Asimptot ve Kararlı Normalization' : 'Asymptotes & Stable Normalization in 5 Languages'}
          </h2>
        </div>
      </header>
      <p className="code-description">
        {isTr
          ? 'Her dil f(100)=1.01020408 ve Softmax([1000,999,998])=[0.66524096,0.24472847,0.09003057] vakasını hesaplar.'
          : 'Every language computes f(100)=1.01020408 and Softmax([1000,999,998])=[0.66524096,0.24472847,0.09003057].'}
      </p>
      <div role="tablist" aria-label={isTr ? 'Programlama dilleri' : 'Programming languages'} className="tab-buttons">
        {LANGUAGES.map((language, index) => {
          const snippet = INFINITY_ASYMPTOTE_SNIPPETS.find((item) => item.language === language)!;
          const selected = language === selectedLanguage;
          return (
            <button
              key={language}
              id={`infinity-code-tab-${language}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`infinity-code-panel-${language}`}
              tabIndex={selected ? 0 : -1}
              className={`tab-btn ${selected ? 'active' : ''}`}
              onClick={() => setSelectedLanguage(language)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {snippet.label}
            </button>
          );
        })}
      </div>
      <div
        id={`infinity-code-panel-${selectedLanguage}`}
        role="tabpanel"
        aria-labelledby={`infinity-code-tab-${selectedLanguage}`}
        tabIndex={0}
        className="code-snippet-body"
      >
        <div className="compiler-badge">{current.compiler}</div>
        <pre className="code-pre"><code>{current.code}</code></pre>
      </div>
    </section>
  );
}
