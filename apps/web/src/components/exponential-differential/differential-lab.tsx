'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { DifferentialStudio } from './differential-studio';
import { DifferentialAiBridgeCard } from './differential-ai-bridge-card';
import { DifferentialLesson } from './differential-lesson';
import { DifferentialCodeTabs } from './differential-code-tabs';

type DifferentialLabProps = Readonly<{
  locale: string;
}>;

export function DifferentialLab({ locale }: DifferentialLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §7.2 (s. 429–438)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Öğrenme Oranı Azalımı, Ağırlık Çürümesi (Weight Decay) ve Gradyan Akışı'
              : 'BRIDGE: Learning Rate Decay, Weight Decay & Gradient Flow Dynamics'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '7.2 Üstel Değişim ve Ayrılabilir Diferansiyel Denklemler'
            : '7.2 Exponential Change and Separable Differential Equations'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Üstel büyüme ve bozunma yasası dy/dt = ky (y = y₀ e^{kt}), yarı ömür t₁/₂ = (ln 2)/|k| ve ikiye katlanma süresi, Newton'un Soğuma Yasası dT/dt = -k(T - T_s), ayrılabilir birinci mertebe diferansiyel denklemlerin analitik integrasyonu, eğim alanları (slope field), Euler sayısal adım yöntemi ve yapay zekâ optimizasyonunda öğrenme oranı zaman çizelgesi ile ağırlık çürümesi (weight decay) regülarizasyonunun diferansiyel denklem karşılığı."
            : "The law of exponential change dy/dt = ky (y = y₀ e^{kt}), radioactive half-life and doubling time, Newton's law of cooling dT/dt = -k(T - T_s), analytical integration of separable first-order differential equations, slope fields, Euler's numerical polygonal step method, and the AI bridge connecting continuous gradient flows to exponential learning rate schedules and weight decay regularization."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Diferansiyel Denklem ve Üstel Değişim Çalışma Alanı' : 'Differential Equations & Exponential Change Workspace'}
      >
        <DifferentialStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <DifferentialAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <DifferentialLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <DifferentialCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
