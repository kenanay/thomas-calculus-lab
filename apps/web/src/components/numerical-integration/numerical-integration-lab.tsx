'use client';

import React from 'react';
import Link from 'next/link';
import { NumericalIntegrationStudio } from './numerical-integration-studio';
import { NumericalIntegrationAiBridgeCard } from './numerical-integration-ai-bridge-card';
import { NumericalIntegrationLesson } from './numerical-integration-lesson';
import { NumericalIntegrationCodeTabs } from './numerical-integration-code-tabs';

interface NumericalIntegrationLabProps {
  locale: 'tr' | 'en';
}

export function NumericalIntegrationLab({ locale }: NumericalIntegrationLabProps) {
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
            {isTr ? '8.7 Sayısal İntegrasyon' : '8.7 Numerical Integration'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-800 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-950 text-cyan-400 border border-cyan-800">
            Thomas 13e §8.7 (s. 494–504)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-purple-950 text-purple-300 border border-purple-800 font-mono">
            O(h²) Trapez & O(h⁴) Simpson 1/3
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-amber-950 text-amber-300 border border-amber-800">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          {isTr
            ? 'Sayısal İntegrasyon: Trapez ve Simpson Yöntemleri'
            : 'Numerical Integration: Trapezoidal and Simpson\'s Rules'}
        </h1>

        <p className="text-base text-slate-300 max-w-4xl leading-relaxed">
          {isTr
            ? 'Analitik ters türevi bulunamayan fonksiyonlar (e^(-x²), √(1+x⁴)) ve ayrık ölçüm tabloları için sayısal kuadratür algoritmaları. Doğrusal parçalarla Trapez kuralı, parabolik yaylarla Simpson 1/3 kuralı, teorik hata sınırları, log-log yakınsama oranları ve 3. dereceye kadar polinomlarda kesinlik.'
            : 'Numerical quadrature algorithms for functions lacking elementary antiderivatives (e^(-x²), √(1+x⁴)) and discrete experimental tables. Trapezoidal rule via linear interpolants, Simpson\'s 1/3 rule via parabolic strips, theoretical error bounds, log-log convergence rates, and cubic polynomial exactness.'}
        </p>
      </header>

      {/* Interactive Studio Section */}
      <NumericalIntegrationStudio locale={locale} />

      {/* AI & Scientific Machine Learning Bridge */}
      <NumericalIntegrationAiBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson & Traps */}
      <NumericalIntegrationLesson locale={locale} />

      {/* Polyglot Code Examples (Python, TS, C++, Rust) */}
      <NumericalIntegrationCodeTabs locale={locale} />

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
                ? '/tr/konular/integral-tablolari-ve-bilgisayarli-cebir'
                : '/en/topics/integral-tables-and-cas'
            }
            className="hover:text-cyan-400 transition-colors"
          >
            ← {isTr ? 'Önceki: 8.6 İntegral Tabloları ve CAS' : 'Previous: 8.6 Integral Tables and CAS'}
          </Link>
          <Link
            href={
              isTr
                ? '/tr/konular/has-olmayan-integraller'
                : '/en/topics/improper-integrals'
            }
            className="hover:text-cyan-400 transition-colors"
          >
            {isTr ? 'Sonraki: 8.8 Has Olmayan İntegraller' : 'Next: 8.8 Improper Integrals'} →
          </Link>
        </div>
      </footer>
    </main>
  );
}
