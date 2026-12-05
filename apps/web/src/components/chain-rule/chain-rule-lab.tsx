'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { BackpropComputationalGraphBridgeCard } from './backprop-computational-graph-bridge-card';
import { ChainRuleCodeTabs } from './chain-rule-code-tabs';
import { ChainRuleLesson } from './chain-rule-lesson';
import { ChainRuleStudio } from './chain-rule-studio';

type ChainRuleLabProps = Readonly<{
  locale: string;
}>;

export function ChainRuleLab({ locale }: ChainRuleLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §3.6 (s. 163–170)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Geriye Yayılım (Backprop) & Autodiff'
              : 'BRIDGE: Backpropagation & Autodiff'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '3.6 Zincir Kuralı (The Chain Rule)' : '3.6 The Chain Rule'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Bileşke fonksiyonların değişim oranlarını dişli çarklar gibi birbirine bağlayın. d/dx[f(g(x))] = f\'(g(x)) · g\'(x) ve dy/dx = (dy/du) · (du/dx) bağıntılarını, dış-iç kuralını ve çok kademeli çarpan mekanizmalarını görselleştirin. Derin öğrenmede yapay sinir ağlarının temel öğrenme algoritması olan geriye yayılımın (backpropagation) matematiksel kökenini keşfedin.'
            : 'Link rates of change of composite functions like mechanical gear trains. Visualize d/dx[f(g(x))] = f\'(g(x)) · g\'(x) and dy/dx = (dy/du) · (du/dx), the outside-inside rule, and multi-stage multipliers. Discover how backpropagation in deep neural networks stems directly from the chain rule.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Chain Rule Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Zincir Kuralı Çalışma Alanı' : 'Chain Rule Workspace'}
      >
        <ChainRuleStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <BackpropComputationalGraphBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <ChainRuleLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <ChainRuleCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
