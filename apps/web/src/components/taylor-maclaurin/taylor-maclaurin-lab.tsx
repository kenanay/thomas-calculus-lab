'use client';

import React from 'react';
import Link from 'next/link';
import { TaylorMaclaurinStudio } from './taylor-maclaurin-studio';
import { TaylorMaclaurinLesson } from './taylor-maclaurin-lesson';
import { TaylorMaclaurinCodeTabs } from './taylor-maclaurin-code-tabs';

interface TaylorMaclaurinLabProps {
  locale: 'tr' | 'en';
}

export function TaylorMaclaurinLab({ locale }: TaylorMaclaurinLabProps) {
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
              ? '10.8 Taylor ve Maclaurin Serileri'
              : '10.8 Taylor and Maclaurin Series'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §10.8 (s. 626–630)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            {isTr
              ? 'c_k = f^(k)(a)/k! · n. Mertebe Taylor Polinomu P_n(x) · Mertebe vs Derece'
              : 'c_k = f^(k)(a)/k! · Order-n Taylor Polynomial P_n(x) · Order vs. Degree'}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr ? 'Taylor ve Maclaurin Serileri' : 'Taylor and Maclaurin Series'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Bir fonksiyonun x = a merkezindeki türevlerinden üretilen Taylor serisini ∑ [f^(k)(a)/k!](x - a)^k ve a = 0 merkezli Maclaurin serisini, n. mertebe Taylor polinomlarının P_n(x) sinüs, üstel ve kosinüs fonksiyonlarına yaklaşım hatasını, mertebe ile cebirsel derece arasındaki farkı (Örnek 3) ve yapay zekâ hesaplamasında fonksiyon yaklaşımlarını interaktif olarak keşfedin.'
            : 'Explore Taylor series ∑ [f^(k)(a)/k!](x - a)^k centered at x = a and Maclaurin series at a = 0, approximation error of order-n Taylor polynomials P_n(x) for exponential, sine, and cosine functions, the distinction between order and algebraic degree (Example 3), and function approximations in AI computing.'}
        </p>
      </header>

      {/* Interactive Studio + AI Bridge Card */}
      <TaylorMaclaurinStudio locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <TaylorMaclaurinLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <TaylorMaclaurinCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span className="font-semibold text-slate-800">
            Thomas’ Calculus 13th Edition — §10.8 Taylor and Maclaurin Series
          </span>{' '}
          · {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <Link
            href={
              isTr ? '/tr/konular/kuvvet-serileri' : '/en/topics/power-series'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            ← {isTr ? '10.7 Kuvvet Serileri' : '10.7 Power Series'}
          </Link>
          <Link
            href={
              isTr
                ? '/tr/konular/taylor-serilerinin-yakinsakligi'
                : '/en/topics/convergence-of-taylor-series'
            }
            className="text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            {isTr
              ? '10.9 Taylor Serilerinin Yakınsaklığı'
              : '10.9 Convergence of Taylor Series'}{' '}
            →
          </Link>
        </div>
      </footer>
    </main>
  );
}

