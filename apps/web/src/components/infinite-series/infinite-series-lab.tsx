'use client';

import React from 'react';
import Link from 'next/link';
import { InfiniteSeriesStudio } from './infinite-series-studio';
import { InfiniteSeriesLesson } from './infinite-series-lesson';
import { InfiniteSeriesCodeTabs } from './infinite-series-code-tabs';

interface InfiniteSeriesLabProps {
  locale: 'tr' | 'en';
}

export function InfiniteSeriesLab({ locale }: InfiniteSeriesLabProps) {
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
            {isTr ? '10.2 Sonsuz Seriler' : '10.2 Infinite Series'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §10.2 (s. 584–592)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            {isTr
              ? 'Kısmi Toplamlar {s_n}, Geometrik/Teleskopik Seriler & Teorem 7'
              : 'Partial Sums {s_n}, Geometric/Telescoping Series & Theorem 7'}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr ? 'Sonsuz Seriler' : 'Infinite Series'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Bir sonsuz dizinin terimlerini toplamanın matematiğini; kısmi toplamlar dizisi {s_n}, geometrik serilerin S = a/(1-r) yakınsama formülü, teleskopik serilerde terim iptali, harmonik serinin a_n → 0 tuzağı, Iraksaklık İçin n. Terim Testi (Teorem 7) ve pekiştirmeli öğrenmedeki (RL) indirgenmiş ödül serileriyle interaktif olarak keşfedin.'
            : 'Explore the mathematics of summing infinitely many terms through the sequence of partial sums {s_n}, geometric series convergence S = a/(1-r), telescoping cancellation, the harmonic series a_n → 0 trap, the n-th Term Test for Divergence (Theorem 7), and discounted return series in Reinforcement Learning (RL).'}
        </p>
      </header>

      {/* Interactive Studio + AI Bridge Card */}
      <InfiniteSeriesStudio locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <InfiniteSeriesLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <InfiniteSeriesCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="font-semibold text-slate-800">
            Thomas’ Calculus 13th Edition — §10.2 Infinite Series
          </span>{' '}
          · {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <Link
            href={isTr ? '/tr/konular/diziler' : '/en/topics/sequences'}
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            ← {isTr ? '10.1 Diziler' : '10.1 Sequences'}
          </Link>
        </div>
      </footer>
    </main>
  );
}

