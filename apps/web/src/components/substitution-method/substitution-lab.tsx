'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { SubstitutionStudio } from './substitution-studio';
import { NormalizingFlowBridgeCard } from './normalizing-flow-bridge-card';
import { SubstitutionLesson } from './substitution-lesson';
import { SubstitutionCodeTabs } from './substitution-code-tabs';

type SubstitutionLabProps = Readonly<{
  locale: string;
}>;

export function SubstitutionLab({ locale }: SubstitutionLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §5.5 (s. 339–347)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Normalizing Flows & Jacobi'
              : 'BRIDGE: Normalizing Flows & Jacobians'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '5.5 Belirsiz İntegraller ve Değişken Değiştirme Yöntemi'
            : '5.5 Indefinite Integrals and the Substitution Method'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Tersine zincir kuralı ve diferansiyel dönüşüm sanatı: ∫ f(g(x)) g'(x) dx = ∫ f(u) du = F(u) + C formülasyonu, 5 aşamalı u-ikamesi metodu, cebirsel sabit ayarlamaları, ters türev ailesi (F(x) + C) ve üretici yapay zekâda çok boyutlu olasılık yoğunluklarının tersinir Normalizing Flows (RealNVP, Glow) ile dönüştürülmesi."
            : "The Chain Rule in reverse and the art of differential transformation: ∫ f(g(x)) g'(x) dx = ∫ f(u) du = F(u) + C, the canonical 5-step substitution method, algebraic constant adjustments, the antiderivative family F(x) + C, and invertible density transformations via Normalizing Flows in generative AI."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Değişken Değiştirme Yöntemi Çalışma Alanı' : 'Substitution Method Workspace'}
      >
        <SubstitutionStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <NormalizingFlowBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <SubstitutionLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <SubstitutionCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
