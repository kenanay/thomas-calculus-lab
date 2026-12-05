'use client';

import React from 'react';
import Link from 'next/link';
import { IntegralTestStudio } from './integral-test-studio';
import { IntegralTestLesson } from './integral-test-lesson';
import { IntegralTestCodeTabs } from './integral-test-code-tabs';

interface IntegralTestLabProps {
  locale: 'tr' | 'en';
}

export function IntegralTestLab({ locale }: IntegralTestLabProps) {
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
            {isTr ? '10.3 İntegral Testi' : '10.3 The Integral Test'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §10.3 (s. 593–599)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            {isTr
              ? 'Teorem 9 İntegral Testi, p-Serileri (p > 1) & Kalan Kıskacı'
              : 'Theorem 9 Integral Test, p-Series (p > 1) & Remainder Bounds'}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr ? 'İntegral Testi' : 'The Integral Test'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Pozitif terimli azalan serilerin yakınsaklığını sürekli ∫₁^∞ f(x) dx integrali ve birim dikdörtgen kutularıyla sınayan İntegral Testini (Teorem 9), p-serilerinin p > 1 yakınsama eşiğini, İntegral Kalan Kestirimi kıskacını ve stokastik gradyan inişindeki (SGD) Robbins–Monro adım boyu koşullarını interaktif olarak keşfedin.'
            : 'Explore the Integral Test (Theorem 9) comparing positive decreasing series rectangles with the improper integral ∫₁^∞ f(x) dx, the sharp p > 1 convergence threshold for p-series, the Integral Remainder Estimate bounds, and Robbins–Monro SGD step-size conditions in machine learning.'}
        </p>
      </header>

      {/* Interactive Studio + AI Bridge Card */}
      <IntegralTestStudio locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <IntegralTestLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <IntegralTestCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="font-semibold text-slate-800">
            Thomas’ Calculus 13th Edition — §10.3 The Integral Test
          </span>{' '}
          · {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <Link
            href={isTr ? '/tr/konular/sonsuz-seriler' : '/en/topics/infinite-series'}
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            ← {isTr ? '10.2 Sonsuz Seriler' : '10.2 Infinite Series'}
          </Link>
        </div>
      </footer>
    </main>
  );
}

