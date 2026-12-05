'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { GradientDirectionMomentumCard } from './gradient-direction-momentum-card';
import { MonotonicityCodeTabs } from './monotonicity-code-tabs';
import { MonotonicityLesson } from './monotonicity-lesson';
import { MonotonicityStudio } from './monotonicity-studio';

type MonotonicityLabProps = Readonly<{
  locale: string;
}>;

export function MonotonicityLab({ locale }: MonotonicityLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §4.3 (s. 242–248)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Gradyan Yönü, Eyer Noktaları & Momentum'
              : 'BRIDGE: Gradient Direction, Saddle Points & Momentum'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '4.3 Monoton Fonksiyonlar ve Birinci Türev Testi'
            : '4.3 Monotonic Functions and the First Derivative Test'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Birinci türevin cebirsel işaretiyle (f\'(x) > 0 artan, f\'(x) < 0 azalan) fonksiyonun geometrik davranışını keşfedin. Thomas 4 adımlı işaret tablosu (sign chart) ile sayı doğrusunu aralıklara bölün, test noktalarıyla işaret haritasını çıkarın; kritik noktalarda tepe (+ → -) ve çukurları (- → +) belirleyin. Derin öğrenmede gradyan inişinin yönünü ve eyer/plato düzlüklerinde momentumun kurtarıcı rolünü simüle edin.'
            : 'Discover the geometric behavior of functions through the algebraic sign of the first derivative (f\'(x) > 0 increasing, f\'(x) < 0 decreasing). Use the Thomas 4-step sign chart to partition the real line, evaluate test values, and classify local extrema at critical points. Simulate gradient descent direction in deep learning and explore how momentum overcomes flat saddle point plateaus.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Monotonluk ve Birinci Türev Testi Çalışma Alanı' : 'Monotonicity & First Derivative Test Workspace'}
      >
        <MonotonicityStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <GradientDirectionMomentumCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <MonotonicityLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <MonotonicityCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
