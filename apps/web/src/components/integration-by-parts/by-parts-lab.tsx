'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { ByPartsStudio } from './by-parts-studio';
import { ByPartsAiBridgeCard } from './by-parts-ai-bridge-card';
import { ByPartsLesson } from './by-parts-lesson';
import { ByPartsCodeTabs } from './by-parts-code-tabs';

type ByPartsLabProps = Readonly<{
  locale: string;
}>;

export function ByPartsLab({ locale }: ByPartsLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §8.2 (s. 461–468)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Neural ODE Adjoint Yöntemi ve Sürekli Geriye Yayılım'
              : 'BRIDGE: Neural ODE Adjoint State & Continuous Backpropagation'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '8.2 Kısmi İntegrasyon'
            : '8.2 Integration by Parts'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Çarpım kuralının integrasyon eşleniği (∫ u dv = uv - ∫ v du), LIATE öncelik hiyerarşisi, polinom türevlerini sıfıra indiren Tablo Yöntemi (Tabular Integration), döngüsel trigonometrik integraller, gizli çarpan tekniği ve yapay zekâda Neural ODE Adjoint State bellek optimizasyonu."
            : "Product rule counterpart in integration (∫ u dv = uv - ∫ v du), LIATE priority hierarchy, Tabular Integration for polynomial termination, looping trigonometric integrals, hidden factor technique, and Neural ODE Adjoint State constant-memory backpropagation in modern AI."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Kısmi İntegrasyon Çalışma Alanı' : 'Integration by Parts Workspace'}
      >
        <ByPartsStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <ByPartsAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <ByPartsLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <ByPartsCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
