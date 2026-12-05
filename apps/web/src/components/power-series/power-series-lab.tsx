'use client';

import React from 'react';
import Link from 'next/link';
import { PowerSeriesStudio } from './power-series-studio';
import { PowerSeriesLesson } from './power-series-lesson';
import { PowerSeriesCodeTabs } from './power-series-code-tabs';

interface PowerSeriesLabProps {
  locale: 'tr' | 'en';
}

export function PowerSeriesLab({ locale }: PowerSeriesLabProps) {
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
            {isTr ? '10.7 Kuvvet Serileri' : '10.7 Power Series'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §10.7 (s. 616–625)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            {isTr
              ? 'Teorem 18 Yakınsama Yarıçapı · Teorem 21 Türev · Teorem 22 İntegral'
              : 'Theorem 18 Radius of Convergence · Theorem 21 Derivative · Theorem 22 Integral'}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr ? 'Kuvvet Serileri' : 'Power Series'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? '∑ c_n (x - a)^n kuvvet serilerinin yakınsama yarıçapını (R) ve yakınsama aralığını (I) belirleyen Teorem 18’i (R > 0, R = ∞, R = 0 üçlü sınıflandırması), açık aralık (a - R, a + R) içinde terim terim türev (Teorem 21) ve terim terim integrasyonun (Teorem 22) aynı yakınsama yarıçapını nasıl koruduğunu ve yapay zekâda yerel fonksiyon temsillerini interaktif olarak keşfedin.'
            : 'Explore Theorem 18 for the radius (R) and interval (I) of convergence of power series ∑ c_n (x - a)^n (the three possibilities R > 0, R = ∞, R = 0), how term-by-term differentiation (Theorem 21) and integration (Theorem 22) preserve the exact radius of convergence on (a - R, a + R), and local function representations in AI.'}
        </p>
      </header>

      {/* Interactive Studio + AI Bridge Card */}
      <PowerSeriesStudio locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <PowerSeriesLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <PowerSeriesCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="font-semibold text-slate-800">
            Thomas’ Calculus 13th Edition — §10.7 Power Series
          </span>{' '}
          · {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <Link
            href={
              isTr
                ? '/tr/konular/alternansli-seriler-ve-kosullu-yakinsama'
                : '/en/topics/alternating-series-and-conditional-convergence'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            ←{' '}
            {isTr
              ? '10.6 Alternanslı Seriler ve Koşullu Yakınsama'
              : '10.6 Alternating Series and Conditional Convergence'}
          </Link>
          <Link
            href={
              isTr
                ? '/tr/konular/taylor-ve-maclaurin-serileri'
                : '/en/topics/taylor-and-maclaurin-series'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            {isTr
              ? '10.8 Taylor ve Maclaurin Serileri'
              : '10.8 Taylor and Maclaurin Series'}{' '}
            →
          </Link>
        </div>
      </footer>
    </main>
  );
}

