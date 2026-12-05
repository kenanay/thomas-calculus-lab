'use client';

import React from 'react';
import Link from 'next/link';
import { ComparisonTestsStudio } from './comparison-tests-studio';
import { ComparisonTestsLesson } from './comparison-tests-lesson';
import { ComparisonTestsCodeTabs } from './comparison-tests-code-tabs';

interface ComparisonTestsLabProps {
  locale: 'tr' | 'en';
}

export function ComparisonTestsLab({ locale }: ComparisonTestsLabProps) {
  const isTr = locale === 'tr';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="function-lab-container max-w-7xl mx-auto px-4 py-8"
    >
      {/* Breadcrumb Navigation */}
      <nav
        aria-label={isTr ? 'Gezinti çubuğu' : 'Breadcrumb'}
        className="text-xs text-slate-600 mb-6 font-mono"
      >
        <ol className="flex items-center space-x-2">
          <li>
            <Link
              href={isTr ? '/tr' : '/en'}
              className="hover:text-emerald-600 transition-colors"
            >
              {isTr ? 'Ana Sayfa' : 'Home'}
            </Link>
          </li>
          <li>/</li>
          <li>
            <span className="text-slate-700">
              {isTr
                ? 'Bölüm 10: Sonsuz Diziler ve Seriler'
                : 'Chapter 10: Infinite Sequences and Series'}
            </span>
          </li>
          <li>/</li>
          <li className="text-emerald-700 font-semibold" aria-current="page">
            {isTr ? '10.4 Karşılaştırma Testleri' : '10.4 Comparison Tests'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §10.4 (s. 600–604)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            {isTr
              ? 'Teorem 10 Doğrudan & Teorem 11 Limit Karşılaştırma Testleri'
              : 'Theorem 10 Direct & Theorem 11 Limit Comparison Tests'}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr ? 'Karşılaştırma Testleri' : 'Comparison Tests'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Pozitif terimli serilerin yakınsaklığını bilinen p-serileri ve geometrik serilerle kıyaslayarak belirleyen Doğrudan Karşılaştırma Testini (Teorem 10: 0 ≤ a_n ≤ b_n), asimptotik oran limitine dayanan Limit Karşılaştırma Testini (Teorem 11: lim a_n/b_n = c) ve sayısal çekirdeklerde kesme hatası üst sınırını interaktif olarak keşfedin.'
            : 'Explore the Direct Comparison Test (Theorem 10: 0 ≤ a_n ≤ b_n) and Limit Comparison Test (Theorem 11: lim a_n/b_n = c) against benchmark p-series and geometric series, alongside asymptotic Θ(b_n) complexity and truncation error upper bounds in numerical kernels.'}
        </p>
      </header>

      {/* Interactive Studio + AI Bridge Card */}
      <ComparisonTestsStudio locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <ComparisonTestsLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <ComparisonTestsCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="font-semibold text-slate-800">
            Thomas’ Calculus 13th Edition — §10.4 Comparison Tests
          </span>{' '}
          · {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <Link
            href={isTr ? '/tr/konular/integral-testi' : '/en/topics/the-integral-test'}
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            ← {isTr ? '10.3 İntegral Testi' : '10.3 The Integral Test'}
          </Link>
          <Link
            href={
              isTr
                ? '/tr/konular/mutlak-yakinsama-oran-ve-kok-testleri'
                : '/en/topics/absolute-convergence-ratio-and-root-tests'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            {isTr
              ? '10.5 Mutlak Yakınsama; Oran ve Kök Testleri'
              : '10.5 Absolute Convergence; The Ratio and Root Tests'}{' '}
            →
          </Link>
        </div>
      </footer>
    </main>
  );
}

