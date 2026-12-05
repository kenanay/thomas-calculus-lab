'use client';

import React, { useState } from 'react';
import {
  ALTERNATING_SERIES_SNIPPETS,
  type AlternatingSeriesSnippetLang,
} from './alternating-series-snippets';

interface AlternatingSeriesCodeTabsProps {
  locale: 'tr' | 'en';
}

export function AlternatingSeriesCodeTabs({ locale }: AlternatingSeriesCodeTabsProps) {
  const isTr = locale === 'tr';
  const [activeLang, setActiveLang] = useState<AlternatingSeriesSnippetLang>('python');

  const langs: AlternatingSeriesSnippetLang[] = ['python', 'typescript', 'cpp', 'rust'];
  const currentSnippet = ALTERNATING_SERIES_SNIPPETS[activeLang];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="alternating-series-code-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'ÇOK DİLLİ KOD İKİZLERİ · KENAN AY'
              : 'POLYGLOT CODE TWINS · KENAN AY'}
          </span>
          <h2 id="alternating-series-code-heading" className="text-xl font-bold text-slate-100">
            {isTr
              ? '4 Dilde Alternanslı Seri ve Teorem 16 Kalan Kestirimi Çözücüsü'
              : 'Alternating Series & Theorem 16 Remainder Estimator in 4 Languages'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isTr
              ? 'Python, TypeScript, C++17 ve Rust dillerinde aynı altın durumu (N = 10 için s₁₀ = 0.6456, |R₁₀| = 0.0475 ≤ u₁₁ = 0.0909 ve s₁₀ = 0.8180, |R₁₀| = 0.0045 ≤ 0.0083) hesaplayan doğrulanmış kod örnekleri.'
              : 'Verified code twins in Python, TypeScript, C++17, and Rust computing the exact same golden case (s₁₀ = 0.6456, |R₁₀| = 0.0475 ≤ u₁₁ = 0.0909 and s₁₀ = 0.8180, |R₁₀| = 0.0045 ≤ 0.0083 at N = 10).'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Code language tabs">
          {langs.map((lang) => {
            const s = ALTERNATING_SERIES_SNIPPETS[lang];
            const isSelected = activeLang === lang;
            return (
              <button
                key={lang}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveLang(lang)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  isSelected
                    ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 shadow-sm'
                    : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-slate-900/70 border-b border-slate-800 text-xs text-slate-400 font-mono">
          <span>{currentSnippet.filename}</span>
          <span className="text-emerald-400 font-semibold">Author: Kenan AY</span>
        </div>
        <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
          <code>{currentSnippet.code}</code>
        </pre>
      </div>

      <div className="mt-4 bg-slate-950/80 border border-emerald-900/50 rounded-lg p-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
          {isTr
            ? 'Doğrulanmış Ortak Konsol Çıktısı (Altın Durum)'
            : 'Verified Identical Console Output (Golden Case)'}
        </div>
        <pre className="text-xs font-mono text-emerald-200 overflow-x-auto">
          <code>{currentSnippet.expectedOutput}</code>
        </pre>
      </div>
    </section>
  );
}

