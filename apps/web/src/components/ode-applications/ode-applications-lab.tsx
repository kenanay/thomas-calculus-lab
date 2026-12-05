'use client';

import React from 'react';
import Link from 'next/link';
import { OdeApplicationsStudio } from './ode-applications-studio';
import { OdeApplicationsAiBridgeCard } from './ode-applications-ai-bridge-card';
import { OdeApplicationsLesson } from './ode-applications-lesson';
import { OdeApplicationsCodeTabs } from './ode-applications-code-tabs';

interface OdeApplicationsLabProps {
  locale: 'tr' | 'en';
}

export function OdeApplicationsLab({ locale }: OdeApplicationsLabProps) {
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
              ? '9.3 Diferansiyel Denklem Uygulamaları'
              : '9.3 Differential Equation Applications'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-cyan-950 text-cyan-300 border border-cyan-800">
            Thomas 13e §9.3 (s. 550–555)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            Karışım Tankları, Newton Soğuma & RL Devreleri
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr
            ? 'Diferansiyel Denklem Uygulamaları'
            : 'Differential Equation Applications'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? "Sabit ve değişken hacimli tuzlu su karışım tankları, Newton'ın soğuma kanunu ve seri RL elektrik devrelerinde birinci derece diferansiyel denklem modellemesi, zaman sabiti (τ), kararlı durum dengesi ve Fizik Bilgili Sinir Ağları (PINNs) ile sistem tanılama köprüsünü interaktif keşfedin."
            : 'Explore first-order differential equation modeling in constant and variable volume brine mixing tanks, Newton’s law of cooling, and series RL circuits, featuring time constant (τ), steady-state equilibrium, and Physics-Informed Neural Networks (PINNs) system identification.'}
        </p>
      </header>

      {/* Interactive Studio */}
      <OdeApplicationsStudio locale={locale} />

      {/* AI & Deep Learning Bridge Card */}
      <OdeApplicationsAiBridgeCard
        modelId="brine-tank"
        locale={locale}
      />

      {/* 15-Layer Pedagogical Lesson */}
      <OdeApplicationsLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <OdeApplicationsCodeTabs locale={locale} />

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
                ? '/tr/konular/birinci-derece-lineer-denklemler'
                : '/en/topics/first-order-linear-equations'
            }
            className="hover:text-cyan-700 transition-colors"
          >
            ← {isTr ? 'Önceki: 9.2 Birinci Derece Lineer Denklemler' : 'Previous: 9.2 First-Order Linear Equations'}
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
