'use client';

import React from 'react';
import Link from 'next/link';
import { ImproperIntegralsStudio } from './improper-integrals-studio';
import { ImproperIntegralsAiBridgeCard } from './improper-integrals-ai-bridge-card';
import { ImproperIntegralsLesson } from './improper-integrals-lesson';
import { ImproperIntegralsCodeTabs } from './improper-integrals-code-tabs';

interface ImproperIntegralsLabProps {
  locale: 'tr' | 'en';
}

export function ImproperIntegralsLab({ locale }: ImproperIntegralsLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-container max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb Navigation */}
      <nav aria-label={isTr ? 'Gezinti çubuğu' : 'Breadcrumb'} className="text-xs text-slate-400 mb-6 font-mono">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href={isTr ? '/tr' : '/en'} className="hover:text-cyan-400 transition-colors">
              {isTr ? 'Ana Sayfa' : 'Home'}
            </Link>
          </li>
          <li>/</li>
          <li>
            <span className="text-slate-300">
              {isTr ? 'Bölüm 8: İntegrasyon Teknikleri' : 'Chapter 8: Techniques of Integration'}
            </span>
          </li>
          <li>/</li>
          <li className="text-cyan-400 font-semibold" aria-current="page">
            {isTr ? '8.8 Has Olmayan İntegraller' : '8.8 Improper Integrals'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-800 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-950 text-cyan-400 border border-cyan-800">
            Thomas 13e §8.8 (s. 504–515)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-purple-950 text-purple-300 border border-purple-800 font-mono">
            Tip I Sonsuz Sınırlar & Tip II Düşey Asimptotlar
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-amber-950 text-amber-300 border border-amber-800">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          {isTr
            ? 'Has Olmayan İntegraller: Sonsuz Sınırlar ve Düşey Asimptotlar'
            : 'Improper Integrals: Infinite Limits and Vertical Asymptotes'}
        </h1>

        <p className="text-base text-slate-300 max-w-4xl leading-relaxed">
          {isTr
            ? 'Sonsuz aralıklarda ve sınırsız tekilliklerde alan hesaplama: Tip I sonsuz entegrasyon sınırları, Tip II düşey asimptotlar, p-integrali kriterleri, Gabriel Borusu paradoksu, üstel ve Gauss sönümleme kuyrukları ve derin öğrenmede bölüşüm fonksiyonu (Z) ile gradyan kırpma denetimi.'
            : 'Evaluating areas across unbounded domains and vertical singularities: Type I infinite limits, Type II vertical asymptotes, p-integral criteria, Gabriel\'s horn paradox, exponential and Gaussian tail decays, and deep learning partition function (Z) gradient clipping.'}
        </p>
      </header>

      {/* Interactive Studio Section */}
      <ImproperIntegralsStudio locale={locale} />

      {/* AI & Scientific Machine Learning Bridge */}
      <ImproperIntegralsAiBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson & Traps */}
      <ImproperIntegralsLesson locale={locale} />

      {/* Polyglot Code Examples (Python, TS, C++, Rust) */}
      <ImproperIntegralsCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span>Thomas’ Calculus 13e Lab · </span>
          <span className="text-slate-400 font-mono">{isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}</span>
        </div>
        <div className="flex gap-4">
          <Link
            href={
              isTr
                ? '/tr/konular/sayisal-integrasyon'
                : '/en/topics/numerical-integration'
            }
            className="hover:text-cyan-400 transition-colors"
          >
            ← {isTr ? 'Önceki: 8.7 Sayısal İntegrasyon' : 'Previous: 8.7 Numerical Integration'}
          </Link>
          <Link
            href={
              isTr
                ? '/tr/konular/olasilik'
                : '/en/topics/probability'
            }
            className="hover:text-cyan-400 transition-colors"
          >
            {isTr ? 'Sonraki: 8.9 Olasılık' : 'Next: 8.9 Probability'} →
          </Link>
        </div>
      </footer>
    </main>
  );
}
