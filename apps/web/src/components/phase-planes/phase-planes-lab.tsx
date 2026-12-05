'use client';

import React from 'react';
import Link from 'next/link';
import { PhasePlanesStudio } from './phase-planes-studio';
import { PhasePlanesAiBridgeCard } from './phase-planes-ai-bridge-card';
import { PhasePlanesLesson } from './phase-planes-lesson';
import { PhasePlanesCodeTabs } from './phase-planes-code-tabs';

interface PhasePlanesLabProps {
  locale: 'tr' | 'en';
}

export function PhasePlanesLab({ locale }: PhasePlanesLabProps) {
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
              ? '9.5 Denklem Sistemleri ve Faz Düzlemleri'
              : '9.5 Systems of Equations and Phase Planes'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-300 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
            Thomas 13e §9.5 (s. 563–570)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            Faz Düzlemi, Sıfır Eğrileri & Lotka–Volterra
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-200 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {isTr
            ? 'Denklem Sistemleri ve Faz Düzlemleri'
            : 'Systems of Equations and Phase Planes'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Birbirine bağlı iki birinci derece otonom diferansiyel denklemden oluşan dx/dt = F(x,y), dy/dt = G(x,y) sistemlerinde 2B faz düzlemi yörüngelerini, sıfır eğrilerini (nullclines), Jacobian kararlılık sınıflandırmasını, Lotka–Volterra av-avcı döngülerini, rekabetçi türleri, sönümlü sarkacı ve yapay zekâ Min-Max (GAN) dönel vektör alanlarını interaktif olarak keşfedin.'
            : 'Explore coupled first-order autonomous differential systems dx/dt = F(x,y), dy/dt = G(x,y), featuring 2D phase plane trajectories, nullclines, Jacobian stability classification, Lotka–Volterra predator-prey cycles, competitive species coexistence, damped pendulums, and rotational vector fields in Min-Max GAN optimization.'}
        </p>
      </header>

      {/* Interactive Studio */}
      <PhasePlanesStudio locale={locale} />

      {/* AI & Deep Learning Bridge Card */}
      <PhasePlanesAiBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <PhasePlanesLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <PhasePlanesCodeTabs locale={locale} />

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
                ? '/tr/konular/otonom-denklemlerin-grafik-cozumleri'
                : '/en/topics/graphical-solutions-of-autonomous-equations'
            }
            className="hover:text-emerald-700 transition-colors"
          >
            ←{' '}
            {isTr
              ? 'Önceki: 9.4 Otonom Denklemlerin Grafik Çözümleri'
              : 'Previous: 9.4 Graphical Solutions of Autonomous Equations'}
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

