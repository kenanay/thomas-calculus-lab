'use client';

import React from 'react';
import Link from 'next/link';
import { RatioRootTestsStudio } from './ratio-root-tests-studio';
import { RatioRootTestsLesson } from './ratio-root-tests-lesson';
import { RatioRootTestsCodeTabs } from './ratio-root-tests-code-tabs';

interface RatioRootTestsLabProps {
  locale: 'tr' | 'en';
}

export function RatioRootTestsLab({ locale }: RatioRootTestsLabProps) {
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
            {isTr
              ? '10.5 Mutlak Yakınsama; Oran ve Kök Testleri'
              : '10.5 Absolute Convergence; The Ratio and Root Tests'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §10.5 (s. 604–609)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            {isTr
              ? 'Teorem 12 Mutlak Yakınsama · Teorem 13 Oran · Teorem 14 Kök Testi'
              : 'Theorem 12 Abs. Convergence · Theorem 13 Ratio · Theorem 14 Root Test'}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr
            ? 'Mutlak Yakınsama; Oran ve Kök Testleri'
            : 'Absolute Convergence; The Ratio and Root Tests'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Mutlak değer serisinin yakınsamasının serinin kendisini yakınsattığını gösteren Mutlak Yakınsama Teoremini (Teorem 12: ∑|a_n| < ∞ ⟹ ∑a_n yakınsar), faktöriyel ve üstel seriler için Oran Testini (Teorem 13: lim|a_{n+1}/a_n| = ρ), n. kuvvet serileri için Kök Testini (Teorem 14: lim|a_n|^(1/n) = ρ) ve derin ağlarda spektral yarıçap / gradyan kararlılığı eşiğini (ρ < 1) interaktif olarak keşfedin.'
            : 'Explore Absolute Convergence (Theorem 12: ∑|a_n| < ∞ ⟹ ∑a_n converges), the Ratio Test for factorial and exponential series (Theorem 13: lim|a_{n+1}/a_n| = ρ), the Root Test for n-th power series (Theorem 14: lim|a_n|^(1/n) = ρ), and the spectral radius / gradient stability threshold (ρ < 1) in deep networks.'}
        </p>
      </header>

      {/* Interactive Studio + AI Bridge Card */}
      <RatioRootTestsStudio locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <RatioRootTestsLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <RatioRootTestsCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="font-semibold text-slate-800">
            Thomas’ Calculus 13th Edition — §10.5 Absolute Convergence; The Ratio and Root Tests
          </span>{' '}
          · {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <Link
            href={
              isTr ? '/tr/konular/karsilastirma-testleri' : '/en/topics/comparison-tests'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            ← {isTr ? '10.4 Karşılaştırma Testleri' : '10.4 Comparison Tests'}
          </Link>
          <Link
            href={
              isTr
                ? '/tr/konular/alternansli-seriler-ve-kosullu-yakinsama'
                : '/en/topics/alternating-series-and-conditional-convergence'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            {isTr
              ? '10.6 Alternanslı Seriler ve Koşullu Yakınsama'
              : '10.6 Alternating Series and Conditional Convergence'}{' '}
            →
          </Link>
        </div>
      </footer>
    </main>
  );
}

