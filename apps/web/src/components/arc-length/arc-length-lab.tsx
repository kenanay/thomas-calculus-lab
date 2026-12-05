'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { ArcLengthStudio } from './arc-length-studio';
import { ArcLengthAiBridgeCard } from './arc-length-ai-bridge-card';
import { ArcLengthLesson } from './arc-length-lesson';
import { ArcLengthCodeTabs } from './arc-length-code-tabs';

type ArcLengthLabProps = Readonly<{
  locale: string;
}>;

export function ArcLengthLab({ locale }: ArcLengthLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §6.3 (s. 384–391)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Robotik Yörünge Parametrelendirmesi & Sarsıntı (Jerk) Yok Etme'
              : 'BRIDGE: Robotics Trajectory Arc-Length Parameterization'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '6.3 Yay Uzunluğu'
            : '6.3 Arc Length'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Düzgün bir eğrinin yay uzunluğu formülü (L = ∫ √(1 + [f\'(x)]²) dx), Pisagor bağıntısı ve Ortalama Değer Teoremi ile çokgen kiriş yaklaşımından Riemann integraline geçiş kanıtı, y-eksenine göre integral (dy), düşey teğet tekilliklerini aşma ve otonom araçlarda sabit hızlı sarsıntısız (zero-jerk) spline yörünge parametrelendirmesi.'
            : 'Smooth curve arc length formulation (L = ∫ √(1 + [f\'(x)]²) dx), proof connecting polygonal chord approximations to Riemann integrals via the Mean Value Theorem, integration with respect to y (dy), overcoming vertical tangent singularities, and constant-speed zero-jerk spline parameterization in robotics.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Yay Uzunluğu Çalışma Alanı' : 'Arc Length Workspace'}
      >
        <ArcLengthStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <ArcLengthAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <ArcLengthLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <ArcLengthCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
