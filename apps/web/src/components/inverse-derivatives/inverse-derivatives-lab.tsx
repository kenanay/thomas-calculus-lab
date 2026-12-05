'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { InverseCodeTabs } from './inverse-code-tabs';
import { InverseDerivativesLesson } from './inverse-derivatives-lesson';
import { LogLossCrossEntropyBridgeCard } from './log-loss-cross-entropy-bridge-card';
import { InverseDerivativesStudio } from './inverse-derivatives-studio';

type InverseLabProps = Readonly<{
  locale: string;
}>;

export function InverseDerivativesLab({ locale }: InverseLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §3.8 (s. 177–187)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Çapraz Entropi (Log-Loss) & Ters Dönüşümler'
              : 'BRIDGE: Cross-Entropy (Log-Loss) & Inverse Transforms'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '3.8 Ters Fonksiyonlar ve Logaritma Türevleri (Derivatives of Inverse Functions and Logarithms)'
            : '3.8 Derivatives of Inverse Functions and Logarithms'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Bir fonksiyon ile tersinin y = x simetri doğrusu üzerindeki karşılıklı teğet eğimlerini (m · m_inv = 1) keşfedin. Doğal ve genel logaritma türevlerini, logaritmik türetme (x^x) tekniğini ve keyfi reel sayılar için kuvvet kuralını deneyimleyin. Derin öğrenmede Çapraz Entropi (Log Loss) fonksiyonunun logaritma türevi sayesinde nasıl doyumsuz ve lineer gradyanlar ürettiğini modelleyin.'
            : 'Explore reciprocal tangent slopes (m · m_inv = 1) across the diagonal mirror y = x. Discover natural and general base logarithm derivatives, logarithmic differentiation (x^x), and the arbitrary real power rule. Bridge into deep learning to understand how the log derivative powers unsaturated, linear error gradients in Cross-Entropy (Log Loss).'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Ters Fonksiyon Türevleri Çalışma Alanı' : 'Inverse Function Derivatives Workspace'}
      >
        <InverseDerivativesStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <LogLossCrossEntropyBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <InverseDerivativesLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <InverseCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
