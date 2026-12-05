'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { ConstrainedOptimizationBridgeCard } from './constrained-optimization-bridge-card';
import { ExtremeValuesCodeTabs } from './extreme-values-code-tabs';
import { ExtremeValuesLesson } from './extreme-values-lesson';
import { ExtremeValuesStudio } from './extreme-values-studio';

type ExtremeValuesLabProps = Readonly<{
  locale: string;
}>;

export function ExtremeValuesLab({ locale }: ExtremeValuesLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §4.1 (s. 223–231)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Kutu Kısıtlı Optimizasyon & Aktif Sınırlar'
              : 'BRIDGE: Box-Constrained Optimization & Active Bounds'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '4.1 Fonksiyonların Ekstremum Değerleri (Extreme Values of Functions)'
            : '4.1 Extreme Values of Functions'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Kapalı ve sınırlı [a, b] aralığında sürekli fonksiyonların mutlak (global) ve yerel ekstremumlarını keşfedin. Ekstremum Değer Teoremi (EVT), Fermat Teoremi (f\'(c)=0), türevin tanımlı olmadığı sivri uçlar (cusp/corner) ve uç nokta adaylarını Thomas 3-adım algoritmasıyla test edin. Yapay zekâ hiperparametre aramasında kutu kısıtlı optimizasyon sınır dinamiklerini inceleyin.'
            : 'Investigate absolute (global) and local extrema on a closed, bounded interval [a, b]. Test the Extreme Value Theorem (EVT), Fermat’s Theorem (f\'(c)=0), non-differentiable cusps/corners, and boundary endpoints using the canonical Thomas 3-step candidate procedure. Explore box-constrained optimization and boundary-pinned active constraints in machine learning.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Ekstremum Değerler Çalışma Alanı' : 'Extreme Values Workspace'}
      >
        <ExtremeValuesStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <ConstrainedOptimizationBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <ExtremeValuesLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <ExtremeValuesCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
