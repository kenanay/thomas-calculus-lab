'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { TrigSubStudio } from './trig-sub-studio';
import { TrigSubAiBridgeCard } from './trig-sub-ai-bridge-card';
import { TrigSubLesson } from './trig-sub-lesson';
import { TrigSubCodeTabs } from './trig-sub-code-tabs';

type TrigSubLabProps = Readonly<{
  locale: string;
}>;

export function TrigSubLab({ locale }: TrigSubLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §8.4 (s. 475–480)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Normalizing Flows, Difeomorfizmler ve 1B Jacobian Koordinat Dönüşümleri'
              : 'BRIDGE: Normalizing Flows, Diffeomorphisms & 1D Jacobian Coordinate Transforms'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '8.4 Trigonometrik Değişken Değiştirme'
            : '8.4 Trigonometric Substitutions'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Karekök içeren cebirsel ifadelerin (√(a²-x²), √(a²+x²), √(x²-a²)) x = a sin θ, x = a tan θ, x = a sec θ dönüşümleriyle trigonometrik integrallere dönüştürülmesi, referans dik üçgeni ile geri yerine koyma, tam kareye tamamlama ve sürekli üretici yapay zeka modellerindeki (Normalizing Flows) Jacobian kuralı bağlantısı.'
            : 'Transforming algebraic radicals (√(a²-x²), √(a²+x²), √(x²-a²)) via x = a sin θ, x = a tan θ, x = a sec θ substitutions into trigonometric integrals, reference right triangle back-substitution, completing the square, and connections to the Jacobian transformation rule in continuous generative AI models (Normalizing Flows).'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Trigonometrik Değişken Değiştirme Çalışma Alanı' : 'Trigonometric Substitutions Workspace'}
      >
        <TrigSubStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <TrigSubAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <TrigSubLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <TrigSubCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
