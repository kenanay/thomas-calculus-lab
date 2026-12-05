'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { PartialFractionsStudio } from './partial-fractions-studio';
import { PartialFractionsAiBridgeCard } from './partial-fractions-ai-bridge-card';
import { PartialFractionsLesson } from './partial-fractions-lesson';
import { PartialFractionsCodeTabs } from './partial-fractions-code-tabs';

type PartialFractionsLabProps = Readonly<{
  locale: string;
}>;

export function PartialFractionsLab({ locale }: PartialFractionsLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §8.5 (s. 480–489)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: State-Space AI Modelleri (S4, Mamba), Transfer Fonksiyonları ve Kutup Ayrışımı'
              : 'BRIDGE: State-Space AI Models (S4, Mamba), Transfer Functions & Pole Decomposition'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '8.5 Basit Kesirler Yöntemiyle Rasyonel Fonksiyonların İntegrasyonu'
            : '8.5 Integration of Rational Functions by Partial Fractions'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Rasyonel fonksiyonların P(x)/Q(x) integrasyonu: Polinom uzun bölmesi, doğrusal ve tekrarlayan çarpanlar, Heaviside örtme yöntemi, indirgenemeyen ikinci derece terimler, analitik ters türev formülleri ve State-Space (S4/Mamba) yapay zekâ mimarilerinde kutup ayrışımı.'
            : 'Integration of rational functions P(x)/Q(x): Polynomial long division, distinct and repeated linear factors, Heaviside cover-up method, irreducible quadratic factors, analytical antiderivatives, and pole decomposition in State-Space AI architectures (S4/Mamba).'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Basit Kesirler Çalışma Alanı' : 'Partial Fractions Workspace'}
      >
        <PartialFractionsStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <PartialFractionsAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <PartialFractionsLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <PartialFractionsCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
