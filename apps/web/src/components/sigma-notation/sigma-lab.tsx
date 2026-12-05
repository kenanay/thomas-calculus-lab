'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { SigmaStudio } from './sigma-studio';
import { VectorReductionBridgeCard } from './vector-reduction-bridge-card';
import { SigmaLesson } from './sigma-lesson';
import { SigmaCodeTabs } from './sigma-code-tabs';

type SigmaLabProps = Readonly<{
  locale: string;
}>;

export function SigmaLab({ locale }: SigmaLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §5.2 (s. 309–316)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Vektörel İndirgeme & Kahan Toplamı'
              : 'BRIDGE: Vector Reduction & Kahan Sums'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '5.2 Sigma Gösterimi ve Sonlu Toplamların Limitleri' : '5.2 Sigma Notation and Limits of Finite Sums'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Milyarlarca terimi kompakt sembolik kurallarla toplama sanatı: Büyük Sigma (∑) operatörü, Gauss aritmetik formülü n(n+1)/2, kareler ve küpler toplamı kapalı formülleri, dikdörtgen toplamlarının n sonsuza giderken analitik integrale yakınsaması ve yapay zekâda GPU tensör indirgemeleri ile Kahan kayan nokta telafi algoritmasını interaktif keşfedin."
            : "The art of compressing billions of terms into compact symbolic algebra: master the capital Sigma (∑) operator, Gauss arithmetic formula n(n+1)/2, closed forms for squares and cubes, limits of Riemann sums as n -> inf, and parallel GPU tensor reductions with Kahan compensated summation in machine learning."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Sigma Notasyonu ve Riemann Limitleri Çalışma Alanı' : 'Sigma Notation and Riemann Limits Workspace'}
      >
        <SigmaStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <VectorReductionBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <SigmaLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <SigmaCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
