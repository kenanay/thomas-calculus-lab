'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { DefiniteIntegralStudio } from './definite-integral-studio';
import { ExpectationMonteCarloBridgeCard } from './expectation-monte-carlo-bridge-card';
import { DefiniteIntegralLesson } from './definite-integral-lesson';
import { IntegralCodeTabs } from './integral-code-tabs';

type DefiniteIntegralLabProps = Readonly<{
  locale: string;
}>;

export function DefiniteIntegralLab({ locale }: DefiniteIntegralLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §5.3 (s. 316–328)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Sürekli Beklenti & Monte Carlo'
              : 'BRIDGE: Continuous Expectation & Monte Carlo'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '5.3 Belirli İntegral' : '5.3 The Definite Integral'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Riemann toplamlarının sonsuz küçükler limitine geçişi: Keyfi bölüntü P, bölüntü normu ||P|| -> 0, sürekli fonksiyonların integrallenebilirliği, net işaretli alan (A_poz - A_neg) ile toplam geometrik alan farkı, belirli integralin temel cebirsel kuralları, ortalama değer teoremi ve yapay zekâda sürekli olasılık yoğunlukları ile Monte Carlo entegrasyonu."
            : "Transitioning Riemann sums to the infinitesimal limit: arbitrary partitions P, mesh norm ||P|| -> 0, integrability of continuous functions, net signed area vs total geometric area, seven fundamental algebraic rules, mean value of a function, and continuous expectations with Monte Carlo integration in deep learning."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Belirli İntegral Çalışma Alanı' : 'Definite Integral Workspace'}
      >
        <DefiniteIntegralStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <ExpectationMonteCarloBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <DefiniteIntegralLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <IntegralCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
