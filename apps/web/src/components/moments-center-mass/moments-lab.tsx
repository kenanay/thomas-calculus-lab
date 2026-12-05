'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { MomentsStudio } from './moments-studio';
import { MomentsAiBridgeCard } from './moments-ai-bridge-card';
import { MomentsLesson } from './moments-lesson';
import { MomentsCodeTabs } from './moments-code-tabs';

type MomentsLabProps = Readonly<{
  locale: string;
}>;

export function MomentsLab({ locale }: MomentsLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §6.6 (s. 404–416)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: İnsansı Robotik, ZMP & Kütle Merkezi (CoM) Denge Kontrolü'
              : 'BRIDGE: Humanoid Robotics, ZMP & Center of Mass (CoM) Stability'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '6.6 Momentler ve Kütle Merkezleri'
            : '6.6 Moments and Centers of Mass'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? '1B doğrusal çubuk kütle merkezi, 2B düzlemsel homojen levhalarda eksen momentleri (My = ∫ x(f-g) dx, Mx = ½ ∫ (f²-g²) dx), ağırlık merkezi koordinatları (x̄ = My/A, ȳ = Mx/A), Pappus dönel hacim teoremi (V = 2π ȳ A) ve iki ayaklı insansı robotlarda Sıfır Moment Noktası (ZMP) dinamik denge simülasyonları.'
            : '1D linear rod centers of mass, 2D planar lamina moments about axes (My = ∫ x(f-g) dx, Mx = ½ ∫ (f²-g²) dx), centroid coordinates (x̄ = My/A, ȳ = Mx/A), Theorem of Pappus for volumes (V = 2π ȳ A), and Zero Moment Point (ZMP) dynamic balance simulations in bipedal humanoid robotics.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Momentler ve Kütle Merkezleri Çalışma Alanı' : 'Moments and Centers of Mass Workspace'}
      >
        <MomentsStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <MomentsAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <MomentsLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <MomentsCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
