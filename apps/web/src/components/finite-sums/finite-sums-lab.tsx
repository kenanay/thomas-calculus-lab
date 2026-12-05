'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { FiniteSumsStudio } from './finite-sums-studio';
import { AccumulatedMetricsBridgeCard } from './accumulated-metrics-bridge-card';
import { FiniteSumsLesson } from './finite-sums-lesson';
import { FiniteSumsCodeTabs } from './finite-sums-code-tabs';

type FiniteSumsLabProps = Readonly<{
  locale: string;
}>;

export function FiniteSumsLab({ locale }: FiniteSumsLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §5.1 (s. 299–310)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Kümülatif Metrikler & AUC-ROC'
              : 'BRIDGE: Cumulative Metrics & AUC-ROC'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '5.1 Alan ve Sonlu Toplamlarla Tahmin' : '5.1 Area and Estimating with Finite Sums'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Eğrilerin altındaki alanı sonlu sayıda dikdörtgenle yaklaştırma: LRAM (sol uç), RRAM (sağ uç), MRAM (orta nokta) ve Yamuk (trapezoidal) kurallarını, alt ve üst toplam sıkıştırma teoremini, hızdan katedilen mesafe hesabını ve yapay zekâda kümülatif sınıflandırma metrikleri (AUC-ROC) entegrasyonunu interaktif deneyimleyin."
            : "Approximating area under continuous curves using finite sums: explore LRAM (left-endpoint), RRAM (right-endpoint), MRAM (midpoint), and Trapezoidal rules. Experience upper and lower sum sandwich bounds, kinematics distance accumulation from velocity, and cumulative AUC-ROC integration in machine learning."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Sonlu Toplamlar ve Alan Stüdyosu Çalışma Alanı' : 'Finite Sums and Area Studio Workspace'}
      >
        <FiniteSumsStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <AccumulatedMetricsBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <FiniteSumsLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <FiniteSumsCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
