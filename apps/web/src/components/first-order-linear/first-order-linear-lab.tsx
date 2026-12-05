'use client';

import React from 'react';
import Link from 'next/link';
import { FirstOrderLinearStudio } from './first-order-linear-studio';
import { FirstOrderLinearAiBridgeCard } from './first-order-linear-ai-bridge-card';
import { FirstOrderLinearLesson } from './first-order-linear-lesson';
import { FirstOrderLinearCodeTabs } from './first-order-linear-code-tabs';

interface FirstOrderLinearLabProps {
  locale: 'tr' | 'en';
}

export function FirstOrderLinearLab({ locale }: FirstOrderLinearLabProps) {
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
              className="hover:text-cyan-600 transition-colors"
            >
              {isTr ? 'Ana Sayfa' : 'Home'}
            </Link>
          </li>
          <li>/</li>
          <li>
            <span className="text-slate-700">
              {isTr
                ? 'Bölüm 9: Birinci Derece Diferansiyel Denklemler'
                : 'Chapter 9: First-Order Differential Equations'}
            </span>
          </li>
          <li>/</li>
          <li className="text-cyan-700 font-semibold" aria-current="page">
            {isTr
              ? '9.2 Birinci Derece Lineer Denklemler'
              : '9.2 First-Order Linear Equations'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-950 text-cyan-300 border border-cyan-800">
            Thomas 13e §9.2 (s. 544–550)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            Lineer Dinamik Sistemler & İntegral Çarpanı
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr
            ? 'Birinci Derece Lineer Diferansiyel Denklemler'
            : 'First-Order Linear Differential Equations'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? "Standart form (dy/dx + P(x)y = Q(x)), v(x) = exp(∫ P(x)dx) integral çarpanı ile çarpım türevi kuralına dönüşüm, geçici (transient) ve kararlı (steady-state) durum ayrışımı ile Mamba ve S4 durum-uzay modellerindeki O(log L) paralel associative scan bağlantısını interaktif olarak keşfedin."
            : 'Standard form (dy/dx + P(x)y = Q(x)), product rule transformation via integrating factor v(x) = exp(∫ P(x)dx), transient vs steady-state response decomposition, and connections to O(log L) parallel associative scans in Mamba & S4 state-space models.'}
        </p>
      </header>

      {/* Interactive Studio */}
      <FirstOrderLinearStudio locale={locale} />

      {/* AI & Deep Learning Bridge Card */}
      <FirstOrderLinearAiBridgeCard
        modelId="variable-rational"
        locale={locale}
      />

      {/* 15-Layer Pedagogical Lesson */}
      <FirstOrderLinearLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <FirstOrderLinearCodeTabs locale={locale} />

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
                ? '/tr/konular/egim-alanlari-ve-euler-yontemi'
                : '/en/topics/slope-fields-and-eulers-method'
            }
            className="hover:text-cyan-700 transition-colors"
          >
            ← {isTr ? 'Önceki: 9.1 Eğim Alanları ve Euler Yöntemi' : 'Previous: 9.1 Slope Fields and Euler’s Method'}
          </Link>
          <Link
            href={isTr ? '/tr' : '/en'}
            className="hover:text-cyan-700 transition-colors"
          >
            {isTr ? 'Dizin: Laboratuvar Kataloğu' : 'Directory: Labs Catalog'} →
          </Link>
        </div>
      </footer>
    </main>
  );
}
