'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { LipschitzGradientBridgeCard } from './lipschitz-gradient-bridge-card';
import { MeanValueCodeTabs } from './mean-value-code-tabs';
import { MeanValueLesson } from './mean-value-lesson';
import { MeanValueStudio } from './mean-value-studio';

type MeanValueLabProps = Readonly<{
  locale: string;
}>;

export function MeanValueLab({ locale }: MeanValueLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §4.2 (s. 232–241)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Lipschitz Sürekliliği & İniş Lemması'
              : 'BRIDGE: Lipschitz Continuity & Descent Lemma'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '4.2 Ortalama Değer Teoremi (The Mean Value Theorem)'
            : '4.2 The Mean Value Theorem'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Kapalı ve sınırlı [a, b] aralığında sürekli, açık (a, b)\'de türevlenebilir eğrilerde sekant kirişine paralel teğetlerin varlığını keşfedin. Rolle Teoremi (f\'(c)=0), ortalama hız vs. anlık hız hız radarı mantığı, MVT ispatı ve yapay zekâda gradyan inişinin yakınsamasını garanti eden Lipschitz İniş Lemmasını (Descent Lemma) inceleyin.'
            : 'Explore the existence of parallel tangents matching the secant chord slope on closed and bounded intervals. Investigate Rolle’s Theorem (f\'(c)=0), the physical average vs. instantaneous velocity radar model, rigorous MVT proofs, and the Lipschitz Descent Lemma guaranteeing Gradient Descent convergence in machine learning.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Ortalama Değer Teoremi Çalışma Alanı' : 'Mean Value Theorem Workspace'}
      >
        <MeanValueStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <LipschitzGradientBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <MeanValueLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <MeanValueCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
