'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { CurvatureNewtonBridgeCard } from './curvature-newton-bridge-card';
import { ConcavityCodeTabs } from './concavity-code-tabs';
import { ConcavityLesson } from './concavity-lesson';
import { ConcavityStudio } from './concavity-studio';

type ConcavityLabProps = Readonly<{
  locale: string;
}>;

export function ConcavityLab({ locale }: ConcavityLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §4.4 (s. 248–258)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Eğrilik, Hessian & 2. Mertebe Optimizasyon (Newton-Raphson)'
              : 'BRIDGE: Curvature, Hessian & 2nd-Order Optimization (Newton-Raphson)'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '4.4 Dışbükeylik ve Eğri Çizimi'
            : '4.4 Concavity and Curve Sketching'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'İkinci türevin geometrisini keşfedin: f\'\'(x) > 0 olduğunda teğetler eğrinin altında kalır (Yukarı Konkav / Çanak), f\'\'(x) < 0 olduğunda teğetler eğrinin üstünde kalır (Aşağı Konkav / Kubbe). Büküm noktalarında konkavlığın yön değişimini izleyin; Teorem 5 (İkinci Türev Testi) ile kritik noktaları anında sınıflandırın. Yapay zekâda kayıp yüzeyinin eğriliğini (Hessian matrisi) ve Newton-Raphson yönteminin kuadratik vadilerde tek adımda çözüme nasıl ulaştığını simüle edin.'
            : 'Explore the geometry of the second derivative: when f\'\'(x) > 0, tangent lines lie below the curve (Concave Up); when f\'\'(x) < 0, tangents lie above (Concave Down). Observe points of inflection where concavity flips, and classify local extrema via Theorem 5 (Second Derivative Test). In AI, explore loss curvature (the Hessian matrix) and simulate how Newton-Raphson reaches quadratic minima in a single leap.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Dışbükeylik ve Teğet Stüdyosu Çalışma Alanı' : 'Concavity and Tangent Studio Workspace'}
      >
        <ConcavityStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <CurvatureNewtonBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <ConcavityLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <ConcavityCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
