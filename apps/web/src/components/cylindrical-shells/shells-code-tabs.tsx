'use client';

import React, { useState } from 'react';
import {
  SHELLS_POLYGLOT_SNIPPETS,
} from './shells-snippets';

type Language = 'python' | 'typescript' | 'cpp' | 'rust';

const LANGUAGE_LABELS: Record<Language, string> = {
  python: 'Python',
  typescript: 'TypeScript',
  cpp: 'C++17',
  rust: 'Rust',
};

interface ShellsCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function ShellsCodeTabs({ locale }: ShellsCodeTabsProps) {
  const [activeLang, setActiveLang] = useState<Language>('python');
  const [copied, setCopied] = useState(false);

  const snippet = SHELLS_POLYGLOT_SNIPPETS[activeLang];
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
      aria-labelledby="shells-code-section-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <h2 id="shells-code-section-title" className="text-lg font-bold text-slate-100">
          {isTr
            ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Silindirik Kabuk Hesabı'
            : '💻 Polyglot Code Lab: Cylindrical Shells in 4 Languages'}
        </h2>
        <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded">
          {"Thomas' Calculus 13e §6.2"}
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-6 leading-relaxed">
        {isTr
          ? 'y = 2x² - x³ eğrisi ile y = 0 arasındaki bölgenin [0, 2] aralığında y-ekseni etrafında döndürülmesiyle oluşan katının hacmi (V = 16π/5 ≈ 10.053096), analitik integral ve Simpson sayısal kabuk integrasyonu ile Python, TypeScript, C++17 ve Rust dillerinde özdeş altın sonucu vermektedir.'
          : 'The solid formed by revolving y = 2x² - x³ on [0, 2] about the y-axis yields volume V = 16π/5 ≈ 10.053096, calculated identically across Python, TypeScript, C++17, and Rust via exact antiderivative and composite Simpson numerical integration.'}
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
                    id={`tab-shell-${lang}`}
                    aria-selected={isActive}
                    aria-controls={`panel-shell-${lang}`}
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
              className="px-3 py-1 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition flex items-center gap-1.5"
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
              <span aria-hidden="true">{copied ? '✓' : '📋'}</span>
              <span>{isTr ? (copied ? 'Kopyalandı!' : 'Kopyala') : copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="px-4 py-2 bg-slate-950/40 border-b border-slate-800/60 text-xs text-slate-400">
          <p>{isTr ? snippet.descriptionTr : snippet.descriptionEn}</p>
        </div>

        <div
          id={`panel-shell-${activeLang}`}
          role="tabpanel"
          aria-labelledby={`tab-shell-${activeLang}`}
          className="p-4 bg-slate-950 overflow-x-auto"
        >
          <pre
            tabIndex={0}
            aria-label={
              isTr
                ? `${LANGUAGE_LABELS[activeLang]} ile silindirik kabuk hesabı kod örneği`
                : `${LANGUAGE_LABELS[activeLang]} cylindrical shells volume code snippet`
            }
            className="text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed max-h-96"
          >
            <code>{snippet.code}</code>
          </pre>
        </div>

        <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-500">
          <span>Thomas’ Calculus 13e — §6.2</span>
          <span>
            {isTr ? 'Geliştirici:' : 'Developer:'}{' '}
            <strong className="text-slate-400">Kenan AY</strong>
          </span>
        </div>
      </div>
    </section>
  );
}
