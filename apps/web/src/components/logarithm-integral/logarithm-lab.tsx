'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { LogarithmStudio } from './logarithm-studio';
import { LogarithmAiBridgeCard } from './logarithm-ai-bridge-card';
import { LogarithmLesson } from './logarithm-lesson';
import { LogarithmCodeTabs } from './logarithm-code-tabs';

type LogarithmLabProps = Readonly<{
  locale: string;
}>;

export function LogarithmLab({ locale }: LogarithmLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §7.1 (s. 420–429)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Log-Likelihood, Çapraz Entropi & Log-Sum-Exp Sayısal Kararlılığı'
              : 'BRIDGE: Log-Likelihood, Cross-Entropy & Log-Sum-Exp Numerical Stability'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '7.1 İntegral Olarak Tanımlanan Logaritma'
            : '7.1 The Logarithm Defined as an Integral'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Doğal logaritmanın birikimli hiperbolik alan integrali ln(x) = ∫₁ˣ (1/t) dt tanımı, Kalkülüsün Temel Teoremi türevi d/dx ln(x) = 1/x, değişken değiştirme ile ispatlanan cebirsel kurallar (ln(ab) = ln a + ln b), Euler sayısı e'nin alan kökü karakterizasyonu (ln e = 1) ve yapay zekâda olasılık çarpımlarını toplamlara çevirerek sayısal çökmeyi önleyen Log-Sum-Exp kararlılık simülasyonu."
            : 'The definition of the natural logarithm as an accumulated hyperbolic integral ln(x) = ∫₁ˣ (1/t) dt, FTC derivative d/dx ln(x) = 1/x, calculus proofs of algebraic log rules (ln(ab) = ln a + ln b), characterization of Euler e as unit area (ln e = 1), and AI Log-Sum-Exp stabilization transforming catastrophic underflow into numerically robust sums.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'İntegral Logaritma Çalışma Alanı' : 'Integral Logarithm Workspace'}
      >
        <LogarithmStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <LogarithmAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <LogarithmLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <LogarithmCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
