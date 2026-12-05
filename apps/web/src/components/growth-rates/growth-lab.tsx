'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { GrowthStudio } from './growth-studio';
import { GrowthAiBridgeCard } from './growth-ai-bridge-card';
import { GrowthLesson } from './growth-lesson';
import { GrowthCodeTabs } from './growth-code-tabs';

type GrowthLabProps = Readonly<{
  locale: string;
}>;

export function GrowthLab({ locale }: GrowthLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §7.4 (s. 449–455)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Büyük Dil Modellerinde (LLM) Transformer Dikkat Matrisi O(N²) Karmaşıklığı'
              : 'BRIDGE: Transformer Self-Attention O(N²) Quadratic Complexity in Large Language Models'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '7.4 Bağıl Büyüme Oranları'
            : '7.4 Relative Rates of Growth'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Sonsuza gidişte limit oranları (lim f(x)/g(x)), üstel fonksiyonların polinomlar üzerindeki mutlak hakimiyeti (eˣ ≫ xᵏ), logaritmanın yavaşlığı (ln x ≪ xᵃ), aynı hızda büyüme (f = O(g)), Büyük-O / Küçük-o hiyerarşisi ve yapay zekâda Transformer Self-Attention kuadratik bellek patlaması."
            : "Limit ratios at infinity (lim f(x)/g(x)), exponential dominance over polynomials (eˣ ≫ xᵏ), logarithmic slowness (ln x ≪ xᵃ), same-rate growth (f = O(g)), Big-O / Little-o asymptotic hierarchies, and Transformer Self-Attention quadratic scaling in modern AI."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Bağıl Büyüme Oranları Çalışma Alanı' : 'Relative Rates of Growth Workspace'}
      >
        <GrowthStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <GrowthAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <GrowthLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <GrowthCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
