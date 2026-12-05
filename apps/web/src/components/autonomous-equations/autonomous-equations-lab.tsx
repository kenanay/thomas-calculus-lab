'use client';

import React from 'react';
import Link from 'next/link';
import { AutonomousEquationsStudio } from './autonomous-equations-studio';
import { AutonomousEquationsAiBridgeCard } from './autonomous-equations-ai-bridge-card';
import { AutonomousEquationsLesson } from './autonomous-equations-lesson';
import { AutonomousEquationsCodeTabs } from './autonomous-equations-code-tabs';

interface AutonomousEquationsLabProps {
  locale: 'tr' | 'en';
}

export function AutonomousEquationsLab({ locale }: AutonomousEquationsLabProps) {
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
                ? 'Bölüm 9: Birinci Derece Diferansiyel Denklemler'
                : 'Chapter 9: First-Order Differential Equations'}
            </span>
          </li>
          <li>/</li>
          <li className="text-emerald-700 font-semibold" aria-current="page">
            {isTr
              ? '9.4 Otonom Denklemlerin Grafik Çözümleri'
              : '9.4 Graphical Solutions of Autonomous Equations'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §9.4 (s. 556–562)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            Faz Doğrusu, Denge Noktaları & Kararlılık
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr
            ? 'Otonom Denklemlerin Grafik Çözümleri'
            : 'Graphical Solutions of Autonomous Equations'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? "Zamana açıkça bağlı olmayan dy/dt = f(y) otonom diferansiyel denklemlerinde denge noktaları, 1B dikey faz doğrusu yön okları, kararlılık sınıflandırması (asimptotik kararlı çekiciler, kararsız iticiler, yarı-kararlı düğümler), ikinci türev ve büküm seviyeleri ile sürekli zamanlı gradyan akışı optimizasyon bağlantısını interaktif olarak keşfedin."
            : 'Explore qualitative analysis of time-invariant autonomous differential equations dy/dt = f(y), featuring equilibrium points, 1D vertical phase line direction arrows, asymptotic stability classification (sinks, sources, semi-stable nodes), inflection levels, and continuous-time gradient flow optimization.'}
        </p>
      </header>

      {/* Interactive Studio */}
      <AutonomousEquationsStudio locale={locale} />

      {/* AI & Deep Learning Bridge Card */}
      <AutonomousEquationsAiBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <AutonomousEquationsLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <AutonomousEquationsCodeTabs locale={locale} />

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
                ? '/tr/konular/diferansiyel-denklem-uygulamalari'
                : '/en/topics/differential-equation-applications'
            }
            className="hover:text-emerald-700 transition-colors"
          >
            ← {isTr ? 'Önceki: 9.3 Diferansiyel Denklem Uygulamaları' : 'Previous: 9.3 Differential Equation Applications'}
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
