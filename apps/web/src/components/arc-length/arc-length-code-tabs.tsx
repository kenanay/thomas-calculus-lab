'use client';

import React, { useState } from 'react';
import {
  ARC_LENGTH_POLYGLOT_SNIPPETS,
} from './arc-length-snippets';

type Language = 'python' | 'typescript' | 'cpp' | 'rust';

const LANGUAGE_LABELS: Record<Language, string> = {
  python: 'Python',
  typescript: 'TypeScript',
  cpp: 'C++17',
  rust: 'Rust',
};

interface ArcLengthCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function ArcLengthCodeTabs({ locale }: ArcLengthCodeTabsProps) {
  const [activeLang, setActiveLang] = useState<Language>('python');
  const [copied, setCopied] = useState(false);

  const snippet = ARC_LENGTH_POLYGLOT_SNIPPETS[activeLang];
  const isTr = locale === 'tr';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="arc-code-section-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <h2 id="arc-code-section-title" className="text-lg font-bold text-slate-100">
          {isTr
            ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Yay Uzunluğu Hesabı'
            : '💻 Polyglot Code Lab: Arc Length in 4 Languages'}
        </h2>
        <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded">
          {"Thomas' Calculus 13e §6.3"}
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-6 leading-relaxed">
        {isTr
          ? 'y = (4√2/3) x^(3/2) - 1 eğrisinin [0, 1] aralığındaki yay uzunluğu (L = 13/6 ≈ 2.166667), analitik integral F(x) = (1/12)(1+8x)^(3/2) ve Simpson sayısal yay integrasyonu ile Python, TypeScript, C++17 ve Rust dillerinde özdeş altın sonucu vermektedir.'
          : 'The arc length of y = (4√2/3) x^(3/2) - 1 on [0, 1] yields exact L = 13/6 ≈ 2.166667, calculated identically across Python, TypeScript, C++17, and Rust via exact antiderivative and composite Simpson numerical integration.'}
      </p>

      <div className="border border-slate-800 rounded-xl overflow-hidden shadow-lg">
        <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-slate-400 ml-2 font-medium">
              {snippet.filename}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div
              role="tablist"
              aria-label={isTr ? 'Programlama dili seçimi' : 'Programming language selection'}
              className="flex bg-slate-900 p-1 rounded-lg border border-slate-800"
            >
              {(Object.keys(LANGUAGE_LABELS) as Language[]).map((lang) => {
                const isActive = activeLang === lang;
                return (
                  <button
                    key={lang}
                    role="tab"
                    id={`tab-arc-${lang}`}
                    aria-selected={isActive}
                    aria-controls={`panel-arc-${lang}`}
                    onClick={() => setActiveLang(lang)}
                    className={`px-3 py-1 text-xs font-medium rounded transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {LANGUAGE_LABELS[lang]}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleCopy}
              className="px-3 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 transition-colors flex items-center gap-1.5"
              aria-label={
                isTr
                  ? copied
                    ? 'Kopyalandı'
                    : 'Kodu panoya kopyala'
                  : copied
                  ? 'Copied'
                  : 'Copy code to clipboard'
              }
            >
              {copied ? (
                <>
                  <span className="text-emerald-400">✓</span>
                  <span>{isTr ? 'Kopyalandı' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <span>📋</span>
                  <span>{isTr ? 'Kopyala' : 'Copy'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="bg-slate-950/40 p-4 border-b border-slate-800/80">
          <p className="text-xs text-slate-300">
            {isTr ? snippet.descriptionTr : snippet.descriptionEn}
          </p>
        </div>

        <div
          role="tabpanel"
          id={`panel-arc-${activeLang}`}
          aria-labelledby={`tab-arc-${activeLang}`}
          className="relative"
        >
          <pre
            tabIndex={0}
            className="p-4 text-xs font-mono text-emerald-300 bg-slate-950 overflow-x-auto max-h-[380px] scrollbar-thin scrollbar-thumb-slate-700"
          >
            <code>{snippet.code}</code>
          </pre>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/60 flex flex-wrap items-center justify-between text-[11px] text-slate-300">
        <div>
          <span>{isTr ? 'Doğrulanan Altın Durum: ' : 'Verified Golden Case: '}</span>
          <span className="font-mono text-emerald-400 font-semibold">
            {'L = 13/6 ≈ 2.166667'}
          </span>
          <span className="ml-2 text-slate-300">
            {isTr ? '(Thomas 6.3 Örnek 1)' : '(Thomas 6.3 Example 1)'}
          </span>
        </div>
        <div className="text-slate-300">
          {isTr ? 'Geliştirici: ' : 'Developer: '}
          <span className="font-semibold text-slate-200">Kenan AY</span>
        </div>
      </div>
    </section>
  );
}
