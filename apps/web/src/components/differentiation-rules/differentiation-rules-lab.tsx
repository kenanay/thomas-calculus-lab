'use client';

import React from 'react';
import {TopicFooter} from '../common/topic-footer';
import {ComputationalDiffRulesBridgeCard} from './computational-diff-rules-bridge-card';
import {DifferentiationRulesCalculator} from './differentiation-rules-calculator';
import {DifferentiationRulesCodeTabs} from './differentiation-rules-code-tabs';
import {DifferentiationRulesLesson} from './differentiation-rules-lesson';
import {DifferentiationRulesStudio} from './differentiation-rules-studio';

type DifferentiationRulesLabProps = Readonly<{
  locale: string;
}>;

export function DifferentiationRulesLab({locale}: DifferentiationRulesLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §3.3 (s. 136)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Hesaplamalı Türevleme & Sembolik Autodiff'
              : 'BRIDGE: Computational Differentiation & Symbolic Autodiff'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '3.3 Türev Kuralları' : '3.3 Differentiation Rules'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Her fonksiyonun türevini limit tanımıyla hesaplamak yerine; kuvvet, sabit çarpan, toplam, çarpım ve bölüm kurallarını adım adım uygulayarak polinom ve rasyonel fonksiyonların türevlerini doğrudan elde edin. Sembolik türev kurallarının modern hesaplama ve autodiff mimarilerindeki rolünü keşfedin.'
            : 'Instead of computing every derivative via the limit definition, apply the power, constant multiple, sum, product, and quotient rules step-by-step to instantaneously derive polynomial and rational expressions. Discover how symbolic differentiation rules underpin modern computational graph architectures.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Calculator */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Türev Kuralları Hesaplayıcı' : 'Differentiation Rules Calculator'}
      >
        <DifferentiationRulesCalculator locale={locale} />
      </section>

      {/* Synchronized Graph Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Türev Grafiği Stüdyosu' : 'Derivative Graph Studio'}
      >
        <DifferentiationRulesStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <ComputationalDiffRulesBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <DifferentiationRulesLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <DifferentiationRulesCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
