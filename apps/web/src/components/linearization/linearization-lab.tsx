'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { FirstOrderBridgeCard } from './first-order-bridge-card';
import { LinearizationCodeTabs } from './linearization-code-tabs';
import { LinearizationLesson } from './linearization-lesson';
import { LinearizationStudio } from './linearization-studio';

type LinearizationLabProps = Readonly<{
  locale: string;
}>;

export function LinearizationLab({ locale }: LinearizationLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §3.11 (s. 202–211)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: 1. Mertebe Taylor & Gradyan İnişi Güven Bölgesi'
              : 'BRIDGE: 1st-Order Taylor & Gradient Descent Trust Region'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '3.11 Lineerleştirme ve Diferansiyeller (Linearization & Differentials)'
            : '3.11 Linearization and Differentials'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Karmaşık eğrileri çalışma noktası civarında teğet doğrusu L(x) ile modelleyin. Diferansiyel dy ile gerçek değişim Δy arasındaki farkı, yaklaşım hatasını ve küre hacminde hata yayılımını dinamik mikroskopla inceleyin. Yapay zekâda gradyan inişinin (SGD) yerel 1. mertebe güven bölgesi varsayımını keşfedin.'
            : 'Approximate non-linear curves locally using tangent line linearization L(x). Dissect the critical distinction between differential dy and actual change Δy, visualize error convergence via a dynamic microscope, and explore first-order Taylor surrogate trust regions in gradient descent optimization.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Lineerleştirme Çalışma Alanı' : 'Linearization Workspace'}
      >
        <LinearizationStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <FirstOrderBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <LinearizationLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <LinearizationCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
