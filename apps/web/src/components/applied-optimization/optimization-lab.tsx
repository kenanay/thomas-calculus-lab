'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { GradientTuningBridgeCard } from './gradient-tuning-bridge-card';
import { OptimizationCodeTabs } from './optimization-code-tabs';
import { OptimizationLesson } from './optimization-lesson';
import { OptimizationStudio } from './optimization-studio';

type AppliedOptimizationLabProps = Readonly<{
  locale: string;
}>;

export function AppliedOptimizationLab({ locale }: AppliedOptimizationLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §4.6 (s. 264–276)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Kademeli İniş (PGD) & Kısıtlı Tasarım'
              : 'BRIDGE: Projected Gradient Descent & Constrained Tuning'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '4.6 Uygulamalı Optimizasyon' : '4.6 Applied Optimization'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Maksimum hacimli açık kutu katlama, en az maliyetli silindir konserve tasarımı (h = 2r), Fermat en az zaman ilkesi (Snell kırılma yasası) ve nehir kenarı çit problemlerini inceleyin. Thomas 6-adımlı optimizasyon prosedürü ile fiziksel kısıtları tek değişkene indirgeyin, türev köküyle f'(x) = 0 ekstremumu yakalayın ve derin öğrenmede Projected Gradient Descent (PGD) ile kısıtlı hiperparametre eğitimini canlı deneyimleyin."
            : "Explore maximum-volume box folding, minimum-cost cylindrical can design (h = 2r), Fermat's principle of least time (Snell's Law), and riverbank fencing. Use the Thomas 6-step optimization procedure to reduce physical constraints into a single variable, locate optimal extrema where f'(x) = 0, and experience constrained hyperparameter tuning via Projected Gradient Descent (PGD) in AI."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Uygulamalı Optimizasyon Stüdyosu Çalışma Alanı' : 'Applied Optimization Studio Workspace'}
      >
        <OptimizationStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <GradientTuningBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <OptimizationLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <OptimizationCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
