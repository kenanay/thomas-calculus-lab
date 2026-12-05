'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { FundamentalTheoremStudio } from './fundamental-theorem-studio';
import { NeuralODEBridgeCard } from './neural-ode-bridge-card';
import { FundamentalTheoremLesson } from './fundamental-theorem-lesson';
import { FTCCodeTabs } from './ftc-code-tabs';

type FundamentalTheoremLabProps = Readonly<{
  locale: string;
}>;

export function FundamentalTheoremLab({ locale }: FundamentalTheoremLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §5.4 (s. 328–339)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Nöral ODE & Sürekli Akışlar'
              : 'BRIDGE: Neural ODEs & Continuous Flows'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '5.4 Kalkülüsün Temel Teoremi' : '5.4 The Fundamental Theorem of Calculus'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Türev ve integralin ters işlemsel birliği: F(x) = ∫_a^x f(t) dt birikim fonksiyonu, FTC 1. Kısım d/dx ∫_a^x f(t) dt = f(x), Leibniz zincir kuralı genellemesi, FTC 2. Kısım ∫_a^b f(x) dx = F(b) - F(a) değerlendirme teoremi, net yer değiştirme ile toplam yol kinematik ayrımı ve yapay zekâda sürekli ResNet sınırı olan Nöral Diferansiyel Denklemler (Neural ODEs)."
            : "The inverse unification of derivatives and integrals: accumulation function F(x) = ∫_a^x f(t) dt, FTC Part 1 d/dx ∫_a^x f(t) dt = f(x), Leibniz chain rule generalization, FTC Part 2 evaluation theorem ∫_a^b f(x) dx = F(b) - F(a), kinematics net displacement vs total distance, and continuous-depth Neural Ordinary Differential Equations (Neural ODEs) in modern AI."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Kalkülüsün Temel Teoremi Çalışma Alanı' : 'Fundamental Theorem of Calculus Workspace'}
      >
        <FundamentalTheoremStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <NeuralODEBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <FundamentalTheoremLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <FTCCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
