'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SlopeFieldsEulerStudio } from './slope-fields-euler-studio';
import { SlopeFieldsEulerAiBridgeCard } from './slope-fields-euler-ai-bridge-card';
import { SlopeFieldsEulerLesson } from './slope-fields-euler-lesson';
import { SlopeFieldsEulerCodeTabs } from './slope-fields-euler-code-tabs';
import {
  runEulerSimulation,
  computeNeuralOdeMetrics,
  type EulerSimulationResult,
  type NeuralOdeBridgeMetrics
} from '@calculus/math-core';

interface SlopeFieldsEulerLabProps {
  locale: 'tr' | 'en';
}

export function SlopeFieldsEulerLab({ locale }: SlopeFieldsEulerLabProps) {
  const isTr = locale === 'tr';

  const initialSim = runEulerSimulation('exponential', 0, 1, 2, 0.2);
  const initialMetrics = computeNeuralOdeMetrics(initialSim);

  const [currentSim, setCurrentSim] = useState<EulerSimulationResult>(initialSim);
  const [currentMetrics, setCurrentMetrics] = useState<NeuralOdeBridgeMetrics>(initialMetrics);

  const handleSimulationChange = (sim: EulerSimulationResult, metrics: NeuralOdeBridgeMetrics) => {
    setCurrentSim(sim);
    setCurrentMetrics(metrics);
  };

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-container max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb Navigation */}
      <nav aria-label={isTr ? 'Gezinti çubuğu' : 'Breadcrumb'} className="text-xs text-slate-400 mb-6 font-mono">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href={isTr ? '/tr' : '/en'} className="hover:text-amber-400 transition-colors">
              {isTr ? 'Ana Sayfa' : 'Home'}
            </Link>
          </li>
          <li>/</li>
          <li>
            <span className="text-slate-300">
              {isTr ? 'Bölüm 9: Birinci Derece Diferansiyel Denklemler' : 'Chapter 9: First-Order Differential Equations'}
            </span>
          </li>
          <li>/</li>
          <li className="text-amber-400 font-semibold" aria-current="page">
            {isTr ? '9.1 Çözümler, Eğim Alanları ve Euler Yöntemi' : '9.1 Solutions, Slope Fields, and Euler’s Method'}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-slate-800 pb-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-amber-950 text-amber-400 border border-amber-800">
            Thomas 13e §9.1 (s. 536–543)
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            Sürekli Dinamik Sistemler & Sayısal Simülasyon
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-slate-300 border border-slate-700">
            {isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          {isTr
            ? 'Çözümler, Eğim Alanları ve Euler Yöntemi'
            : 'Solutions, Slope Fields, and Euler’s Method'}
        </h1>

        <p className="text-base text-slate-700 max-w-4xl leading-relaxed">
          {isTr
            ? 'Birinci derece diferansiyel denklemler (dy/dx = f(x, y)), integral eğrileri ailesi, yön/eğim alanı kafesi, adım adım sayısal Euler integrasyonu, yerel O(h²) ve küresel O(h) kesme hataları ile ResNet ve Neural ODEs derin öğrenme mimarisini interaktif olarak deneyimleyin.'
            : 'First-order differential equations (dy/dx = f(x, y)), family of integral curves, slope/direction fields, step-by-step numerical Euler integration, local O(h²) vs global O(h) truncation errors, and connections to ResNet & Neural ODEs.'}
        </p>
      </header>

      {/* Interactive Studio */}
      <SlopeFieldsEulerStudio locale={locale} onSimulationChange={handleSimulationChange} />

      {/* AI & Deep Learning Bridge Card */}
      <SlopeFieldsEulerAiBridgeCard locale={locale} simulation={currentSim} metrics={currentMetrics} />

      {/* 15-Layer Pedagogical Lesson */}
      <SlopeFieldsEulerLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <SlopeFieldsEulerCodeTabs locale={locale} />

      {/* Footer Navigation */}
      <footer className="mt-12 pt-6 border-t border-slate-300 text-xs text-slate-600 flex flex-wrap justify-between items-center gap-4">
        <div>
          <span>Thomas’ Calculus 13e Lab · </span>
          <span className="font-mono">{isTr ? 'Geliştirici: Kenan AY' : 'Developer: Kenan AY'}</span>
        </div>
        <div className="flex gap-4">
          <Link
            href={isTr ? '/tr/konular/olasilik' : '/en/topics/probability'}
            className="hover:text-amber-600 transition-colors"
          >
            ← {isTr ? 'Önceki: 8.9 Olasılık' : 'Previous: 8.9 Probability'}
          </Link>
          <Link
            href={isTr ? '/tr' : '/en'}
            className="hover:text-amber-600 transition-colors"
          >
            {isTr ? 'Dizin: Laboratuvar Kataloğu' : 'Directory: Labs Catalog'} →
          </Link>
        </div>
      </footer>
    </main>
  );
}
