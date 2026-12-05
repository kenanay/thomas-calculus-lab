'use client';

import React, { useState } from 'react';
import { AREA_POLYGLOT_SNIPPETS } from './area-snippets';

type AreaCodeTabsProps = Readonly<{
  locale: string;
}>;

type SupportedLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

const LANGUAGES: readonly SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

export function AreaCodeTabs({ locale }: AreaCodeTabsProps) {
  const isTr = locale === 'tr';
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('python');
  const [copied, setCopied] = useState(false);

  const currentSnippet = AREA_POLYGLOT_SNIPPETS[selectedLang];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % LANGUAGES.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + LANGUAGES.length) % LANGUAGES.length;
    } else {
      return;
    }
    e.preventDefault();
    const nextLang = LANGUAGES[nextIndex];
    if (nextLang) {
      setSelectedLang(nextLang);
      document.getElementById(`area-code-tab-${nextLang}`)?.focus();
    }
  };

  return (
    <section
      className="code-tabs-panel"
      aria-labelledby="area-code-section-title"
    >
      <div className="section-header">
        <h2 id="area-code-section-title" className="section-title">
          {isTr
            ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Eğriler Arasındaki Alan Hesabı'
            : '💻 Polyglot Code Lab: Area Between Curves in 4 Languages'}
        </h2>
        <span className="source-tag">Thomas 13e §5.6</span>
      </div>

      <p className="text-xs text-slate-400 mt-2 mb-4 leading-relaxed">
        {isTr
          ? 'y = 2 - x² parabolü ile y = -x doğrusu arasındaki alan (x ∈ [-1, 2]), analitik F(x) ilkel fonksiyonu ve kompozit Simpson sayısal integrasyonu ile Python, TypeScript, C++17 ve Rust dillerinde özdeş 4.500000 altın sonucunu vermektedir.'
          : 'The area between the parabola y = 2 - x² and line y = -x (x ∈ [-1, 2]) evaluates identically to exact 4.500000 across Python, TypeScript, C++17, and Rust using analytical antiderivatives and composite Simpson integration.'}
      </p>

      {/* Tabs list */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-slate-700/80 pb-2"
        role="tablist"
        aria-label={isTr ? 'Programlama dili sekmeleri' : 'Programming language tabs'}
      >
        {LANGUAGES.map((lang, index) => {
          const isSelected = selectedLang === lang;
          const label =
            lang === 'python'
              ? 'PYTHON'
              : lang === 'typescript'
              ? 'TYPESCRIPT'
              : lang === 'cpp'
              ? 'C++17'
              : 'RUST';

          return (
            <button
              key={lang}
              id={`area-code-tab-${lang}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`area-code-panel-${lang}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedLang(lang)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold tracking-wider transition-colors ${
                isSelected
                  ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Code Display */}
      <div
        id={`area-code-panel-${selectedLang}`}
        role="tabpanel"
        aria-labelledby={`area-code-tab-${selectedLang}`}
        className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span className="text-slate-300 font-medium">
              {currentSnippet.filename}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            {copied ? (isTr ? '✓ Kopyalandı' : '✓ Copied') : isTr ? 'Kopyala' : 'Copy'}
          </button>
        </div>

        <p className="text-[11px] text-slate-400 font-sans mb-3">
          {isTr ? currentSnippet.descriptionTr : currentSnippet.descriptionEn}
        </p>

        <pre
          tabIndex={0}
          aria-label={isTr ? 'Kod bloğu' : 'Code block'}
          className="overflow-x-auto text-slate-200 leading-relaxed max-h-96 focus:outline-none focus:ring-1 focus:ring-sky-500 rounded"
        >
          <code>{currentSnippet.code}</code>
        </pre>
      </div>
    </section>
  );
}
