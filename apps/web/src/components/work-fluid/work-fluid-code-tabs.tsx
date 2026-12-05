'use client';

import React, { useState } from 'react';
import { WORK_FLUID_POLYGLOT_SNIPPETS } from './work-fluid-snippets';

type Language = 'python' | 'typescript' | 'cpp' | 'rust';

const LANGUAGE_LABELS: Record<Language, string> = {
  python: 'Python',
  typescript: 'TypeScript',
  cpp: 'C++17',
  rust: 'Rust',
};

interface WorkFluidCodeTabsProps {
  readonly locale: 'tr' | 'en';
}

export function WorkFluidCodeTabs({ locale }: WorkFluidCodeTabsProps) {
  const [activeLang, setActiveLang] = useState<Language>('python');
  const [copied, setCopied] = useState(false);

  const snippet = WORK_FLUID_POLYGLOT_SNIPPETS[activeLang];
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
      aria-labelledby="work-code-section-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <h2 id="work-code-section-title" className="text-lg font-bold text-slate-100">
          {isTr
            ? '💻 Poliglot Kod Laboratuvarı: Dört Dilde Değişken Kuvvet & İş Hesabı'
            : '💻 Polyglot Code Lab: Variable Force & Work in 4 Languages'}
        </h2>
        <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded">
          {"Thomas' Calculus 13e §6.5"}
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-6 leading-relaxed">
        {isTr
          ? 'Hooke yasasına uyan bir yayın (k = 800 N/m) 0.05 m\'den 0.08 m\'ye gerilmesinde yapılan iş W = 400 * (0.08² - 0.05²) = 1.56 J, analitik integral ve Simpson sayısal kuralı ile Python, TypeScript, C++17 ve Rust dillerinde özdeş altın sonucu üretir.'
          : 'The work done in stretching a Hooke\'s law spring (k = 800 N/m) from 0.05 m to 0.08 m yields exact W = 400 * (0.08² - 0.05²) = 1.56 J, calculated identically across Python, TypeScript, C++17, and Rust via exact antiderivative and composite Simpson numerical integration.'}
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
                    id={`tab-work-${lang}`}
                    aria-selected={isActive}
                    aria-controls={`panel-work-${lang}`}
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
          id={`panel-work-${activeLang}`}
          aria-labelledby={`tab-work-${activeLang}`}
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
            {'W = 1.560000 J (Joules)'}
          </span>
          <span className="ml-2 text-slate-300">
            {isTr ? '(Thomas 6.5 Örnek 1)' : '(Thomas 6.5 Example 1)'}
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
