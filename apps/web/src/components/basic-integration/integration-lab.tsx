'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { IntegrationStudio } from './integration-studio';
import { IntegrationAiBridgeCard } from './integration-ai-bridge-card';
import { IntegrationLesson } from './integration-lesson';
import { IntegrationCodeTabs } from './integration-code-tabs';

type IntegrationLabProps = Readonly<{
  locale: string;
}>;

export function IntegrationLab({ locale }: IntegrationLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §8.1 (s. 456–460)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Bilgisayarlı Cebir Sistemleri (CAS), Risch Algoritması ve Nöro-Sembolik İntegrasyon'
              : 'BRIDGE: Computer Algebra Systems (CAS), Risch Algorithm & Neural-Symbolic Integration'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '8.1 Temel İntegral Formüllerinin Kullanımı'
            : '8.1 Using Basic Integration Formulas'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Standart formüller tablosu, tam kareye tamamlama cebirsel manipülasyonu, payı parçalama ve değişken değiştirme, trigonometrik eşlenikle genişletme, Kalkülüsün Temel Teoremi (FTC) ile türev doğrulaması ve yapay zekâ sembolik hesaplama motorları."
            : "Table of basic integrals, completing the square algebraic manipulation, fraction splitting and substitution, trigonometric conjugate expansion, FTC derivative verification, and neural-symbolic CAS AI engines."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Temel İntegral Formülleri Çalışma Alanı' : 'Basic Integration Formulas Workspace'}
      >
        <IntegrationStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <IntegrationAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <IntegrationLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <IntegrationCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
