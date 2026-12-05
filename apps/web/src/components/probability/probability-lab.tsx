'use client';

import React from 'react';
import Link from 'next/link';
import { ProbabilityStudio } from './probability-studio';
import { ProbabilityAiBridgeCard } from './probability-ai-bridge-card';
import { ProbabilityLesson } from './probability-lesson';
import { ProbabilityCodeTabs } from './probability-code-tabs';

interface ProbabilityLabProps {
  locale: 'tr' | 'en';
}

export function ProbabilityLab({ locale }: ProbabilityLabProps) {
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
            {isTr ? '8.9 Olasılık' : '8.9 Probability'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-800 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-950 text-cyan-400 border border-cyan-800">
            Thomas 13e §8.9 (s. 515–526)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-purple-950 text-purple-300 border border-purple-800 font-mono">
            Sürekli Rastgele Değişkenler & Yoğunluk İntegralleri
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-amber-950 text-amber-300 border border-amber-800">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          {isTr
            ? 'Olasılık: Sürekli Rastgele Değişkenler, Yoğunluk Fonksiyonları ve Beklenen Değer'
            : 'Probability: Continuous Random Variables, Density Functions & Expected Value'}
        </h1>

        <p className="text-base text-slate-300 max-w-4xl leading-relaxed">
          {isTr
            ? 'Sürekli uzayda olasılık hesabı: Olasılık yoğunluk fonksiyonları (PDF), kümülatif dağılım (CDF) ve Kalkülüsün Temel Teoremi, beklenen değer (kütle merkezi), varyans ve standart sapma yayılımı, üstel/Gauss/tekdüze kanonik modelleri ve yapay zekâda Maksimum Olabilirlik (MLE) ile varyans çöküşü analizi.'
            : 'Probability in continuous domains: Probability density functions (PDF), cumulative distribution (CDF) duality via the Fundamental Theorem of Calculus, expected value (center of mass), variance and standard deviation, canonical exponential/Gaussian/uniform models, and machine learning Maximum Likelihood Estimation (MLE) variance collapse.'}
        </p>
      </header>

      {/* Interactive Studio Section */}
      <ProbabilityStudio locale={locale} />

      {/* AI & Machine Learning Bridge */}
      <ProbabilityAiBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson & Traps */}
      <ProbabilityLesson locale={locale} />

      {/* Polyglot Code Examples (Python, TS, C++, Rust) */}
      <ProbabilityCodeTabs locale={locale} />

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
                ? '/tr/konular/has-olmayan-integraller'
                : '/en/topics/improper-integrals'
            }
            className="hover:text-cyan-400 transition-colors"
          >
            ← {isTr ? 'Önceki: 8.8 Has Olmayan İntegraller' : 'Previous: 8.8 Improper Integrals'}
          </Link>
          <Link
            href={
              isTr
                ? '/tr/konular/matris'
                : '/en/topics/matrices'
            }
            className="hover:text-cyan-400 transition-colors"
          >
            {isTr ? 'Dizin: Laboratuvar Kataloğu' : 'Directory: Labs Catalog'} →
          </Link>
        </div>
      </footer>
    </main>
  );
}
