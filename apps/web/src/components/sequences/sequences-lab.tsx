'use client';

import React from 'react';
import Link from 'next/link';
import { SequencesStudio } from './sequences-studio';
import { SequencesAiBridgeCard } from './sequences-ai-bridge-card';
import { SequencesLesson } from './sequences-lesson';
import { SequencesCodeTabs } from './sequences-code-tabs';

interface SequencesLabProps {
  locale: 'tr' | 'en';
}

export function SequencesLab({ locale }: SequencesLabProps) {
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
            {isTr ? '10.1 Diziler' : '10.1 Sequences'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §10.1 (s. 572–583)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            ε-N Yakınsama Tüpü, Sıkıştırma & Monoton Diziler
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr ? 'Diziler' : 'Sequences'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Tanım kümesi pozitif tam sayılar olan sonsuz sayı dizilerinde {a_n} yakınsama ve ıraksama kavramlarını, kesin ε-N limit koridorunu, Diziler İçin Sıkıştırma (Sandwich) Teoremini (Teorem 2), 6 Temel Limit Tablosunu (Teorem 5), Monoton Dizi Teoremini (Teorem 6) ve yapay zekâ iteratif optimizasyon yakınsama garantilerini interaktif olarak keşfedin.'
            : 'Explore convergence and divergence of infinite sequences {a_n}, featuring the formal ε-N convergence tube, the Sandwich Theorem for Sequences (Theorem 2), the Table of 6 Fundamental Limits (Theorem 5), the Monotonic Sequence Theorem (Theorem 6), and iterative optimization convergence guarantees in machine learning.'}
        </p>
      </header>

      {/* Interactive Studio */}
      <SequencesStudio locale={locale} />

      {/* AI & Deep Learning Bridge Card */}
      <SequencesAiBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <SequencesLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <SequencesCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span>Thomas’ Calculus 13e Lab · </span>
          <span className="font-mono">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>
        <div className="flex gap-4">
          <Link
            href={
              isTr
                ? '/tr/konular/denklem-sistemleri-ve-faz-duzlemleri'
                : '/en/topics/systems-of-equations-and-phase-planes'
            }
            className="hover:text-emerald-700 transition-colors"
          >
            ←{' '}
            {isTr
              ? 'Önceki: 9.5 Denklem Sistemleri ve Faz Düzlemleri'
              : 'Previous: 9.5 Systems of Equations and Phase Planes'}
          </Link>
          <Link
            href={isTr ? '/tr' : '/en'}
            className="hover:text-emerald-700 transition-colors"
          >
            {isTr ? 'Dizin: Laboratuvar Kataloğu' : 'Directory: Labs Catalog'} →
          </Link>
        </div>
      </footer>
    </main>
  );
}

