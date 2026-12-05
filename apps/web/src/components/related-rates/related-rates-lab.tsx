'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { RelatedRatesCodeTabs } from './related-rates-code-tabs';
import { RelatedRatesLesson } from './related-rates-lesson';
import { PinnCoupledRatesBridgeCard } from './pinn-coupled-rates-bridge-card';
import { RelatedRatesStudio } from './related-rates-studio';

type RelatedRatesLabProps = Readonly<{
  locale: string;
}>;

export function RelatedRatesLab({ locale }: RelatedRatesLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §3.10 (s. 193–201)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Fizik Bilgili Sinir Ağları (PINN) & Kinematik'
              : 'BRIDGE: Physics-Informed Neural Networks (PINN) & Kinematics'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '3.10 İlişkili Değişim Oranları (Related Rates)'
            : '3.10 Related Rates'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Zamana bağlı olarak değişen fiziksel büyüklüklerin oranlarını Zincir Kuralı ve kapalı diferansiyel ile ilişkilendirin. Kayan merdiven, dolan konik depo, dairesel dalga ve radar takip modellerini anlık hız vektörleriyle inceleyin. Fizik Bilgili Sinir Ağlarında (PINN) türevsel kısıt kaybını ve diferansiyel kinematik köprüsünü deneyimleyin.'
            : 'Link rates of change of interrelated physical variables using the Chain Rule and implicit differentiation. Explore sliding ladders, draining conical tanks, expanding ripples, and radar tracking through live vectors. Bridge into Physics-Informed Neural Networks (PINN) and differential kinematics.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'İlişkili Hızlar Çalışma Alanı' : 'Related Rates Workspace'}
      >
        <RelatedRatesStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <PinnCoupledRatesBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <RelatedRatesLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <RelatedRatesCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
