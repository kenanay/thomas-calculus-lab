'use client';

import React from 'react';
import Link from 'next/link';
import { AlternatingSeriesStudio } from './alternating-series-studio';
import { AlternatingSeriesLesson } from './alternating-series-lesson';
import { AlternatingSeriesCodeTabs } from './alternating-series-code-tabs';

interface AlternatingSeriesLabProps {
  locale: 'tr' | 'en';
}

export function AlternatingSeriesLab({ locale }: AlternatingSeriesLabProps) {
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
              ? '10.6 Alternanslı Seriler ve Koşullu Yakınsama'
              : '10.6 Alternating Series and Conditional Convergence'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §10.6 (s. 610–615)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            {isTr
              ? 'Teorem 15 Leibniz · Teorem 16 Kalan Kestirimi · Teorem 17 Yeniden Düzenleme'
              : 'Theorem 15 Leibniz · Theorem 16 Estimation · Theorem 17 Rearrangement'}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr
            ? 'Alternanslı Seriler ve Koşullu Yakınsama'
            : 'Alternating Series and Conditional Convergence'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Terimleri sırayla pozitif ve negatif olan serilerin yakınsaklığını belirleyen Alternanslı Seri Testini (Leibniz Teoremi — Teorem 15), kesme hatasını kullanılmayan ilk terimle sınırlayan Kestirim Teoremini (Teorem 16: |L - s_n| ≤ u_{n+1}), koşullu yakınsama ile mutlak yakınsama ayrımını (Teorem 17) ve sayısal çekirdeklerde alternanslı yaklaşımı interaktif olarak keşfedin.'
            : 'Explore the Alternating Series Test (Leibniz’s Theorem — Theorem 15), the Alternating Series Estimation Theorem bounding truncation error by the first unused term (Theorem 16: |L - s_n| ≤ u_{n+1}), conditional versus absolute convergence (Theorem 17), and alternating numerical approximation in AI kernels.'}
        </p>
      </header>

      {/* Interactive Studio + AI Bridge Card */}
      <AlternatingSeriesStudio locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <AlternatingSeriesLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <AlternatingSeriesCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="font-semibold text-slate-800">
            Thomas’ Calculus 13th Edition — §10.6 Alternating Series and Conditional Convergence
          </span>{' '}
          · {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <Link
            href={
              isTr
                ? '/tr/konular/mutlak-yakinsama-oran-ve-kok-testleri'
                : '/en/topics/absolute-convergence-ratio-and-root-tests'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            ←{' '}
            {isTr
              ? '10.5 Mutlak Yakınsama; Oran ve Kök Testleri'
              : '10.5 Absolute Convergence; The Ratio and Root Tests'}
          </Link>
          <Link
            href={
              isTr
                ? '/tr/konular/kuvvet-serileri'
                : '/en/topics/power-series'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            {isTr ? '10.7 Kuvvet Serileri' : '10.7 Power Series'} →
          </Link>
        </div>
      </footer>
    </main>
  );
}

