'use client';

import React from 'react';
import Link from 'next/link';
import { TaylorConvergenceStudio } from './taylor-convergence-studio';
import { TaylorConvergenceLesson } from './taylor-convergence-lesson';
import { TaylorConvergenceCodeTabs } from './taylor-convergence-code-tabs';

interface TaylorConvergenceLabProps {
  locale: 'tr' | 'en';
}

export function TaylorConvergenceLab({ locale }: TaylorConvergenceLabProps) {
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
              ? '10.9 Taylor Serilerinin Yakınsaklığı'
              : '10.9 Convergence of Taylor Series'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §10.9 (s. 631–637)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            {isTr
              ? 'Teorem 23 Taylor Formülü · Teorem 24 Kalan Kestirimi · Euler Özdeşliği'
              : 'Theorem 23 Taylor’s Formula · Theorem 24 Remainder Estimation · Euler’s Identity'}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr
            ? 'Taylor Serilerinin Yakınsaklığı'
            : 'Convergence of Taylor Series'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Bir fonksiyonun ürettiği Taylor serisinin gerçekten f(x)’e yakınsama koşulunu (lim R_n(x) = 0) belirleyen Taylor Teoremini (Teorem 23), kesme hatasını |R_n(x)| ≤ M|x - a|^(n+1)/(n + 1)! üst sınırıyla kontrol altına alan Kalan Kestirimi Teoremini (Teorem 24), Euler Özdeşliğini (e^(iθ) = cos θ + i sin θ) ve yapay zekâ çekirdeklerinde yaklaşım geçerliliğini interaktif olarak keşfedin.'
            : 'Explore Taylor’s Theorem (Theorem 23) and the condition lim R_n(x) = 0 for a Taylor series to converge to f(x), the Remainder Estimation Theorem (Theorem 24) bounding |R_n(x)| ≤ M|x - a|^(n+1)/(n + 1)!, Euler’s Identity (e^(iθ) = cos θ + i sin θ), and approximation validity and stability in AI.'}
        </p>
      </header>

      {/* Interactive Studio + AI Bridge Card */}
      <TaylorConvergenceStudio locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <TaylorConvergenceLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <TaylorConvergenceCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="font-semibold text-slate-800">
            Thomas’ Calculus 13th Edition — §10.9 Convergence of Taylor Series
          </span>{' '}
          · {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <Link
            href={
              isTr
                ? '/tr/konular/taylor-ve-maclaurin-serileri'
                : '/en/topics/taylor-and-maclaurin-series'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            ←{' '}
            {isTr
              ? '10.8 Taylor ve Maclaurin Serileri'
              : '10.8 Taylor and Maclaurin Series'}
          </Link>
          <Link
            href={
              isTr
                ? '/tr/konular/binom-serisi-ve-taylor-uygulamalari'
                : '/en/topics/the-binomial-series-and-applications-of-taylor-series'
            }
            className="text-indigo-700 hover:text-indigo-900 transition-colors"
          >
            {isTr
              ? '10.10 Binom Serisi ve Taylor Uygulamaları'
              : '10.10 The Binomial Series & Applications'}{' '}
            →
          </Link>
        </div>
      </footer>
    </main>
  );
}

