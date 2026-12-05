'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { NewtonCodeTabs } from './newton-code-tabs';
import { NewtonLesson } from './newton-lesson';
import { NewtonOptimizationBridgeCard } from './newton-optimization-bridge-card';
import { NewtonStudio } from './newton-studio';

type NewtonLabProps = Readonly<{
  locale: string;
}>;

export function NewtonLab({ locale }: NewtonLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §4.7 (s. 276–284)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: 2. Mertebe Newton & Hessian'
              : 'BRIDGE: 2nd-Order Newton & Hessian'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '4.7 Newton Yöntemi' : "4.7 Newton's Method"}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Teğet doğruları ile lineerleştirme yaparak cebirsel ve transandantal denklemlerin köklerini karesel hızla bulun. Babil karekök algoritması (x² - 2 = 0), Thomas 13e kanonik kübik kök örneği (x³ - x - 1 = 0), kosinüs kesişimi ve periyodik döngü tuzaklarını (x³ - 5x = 0) canlı teğet animasyonlarıyla inceleyin; makine öğrenmesinde 1. mertebe Kademeli İniş (GD) ile 2. mertebe Newton-Raphson optimizasyonu arasındaki hız farkını keşfedin."
            : "Locate roots of algebraic and transcendental equations with quadratic convergence through tangent line linearization. Explore the ancient Babylonian square root algorithm (x² - 2 = 0), the canonical Thomas 13e cubic example (x³ - x - 1 = 0), cosine crossing, and pathological 2-cycle traps (x³ - 5x = 0) via live tangent graphics; then bridge to AI by contrasting 1st-order Gradient Descent with 2nd-order Newton-Raphson optimization."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Newton Yöntemi Stüdyosu Çalışma Alanı' : "Newton's Method Studio Workspace"}
      >
        <NewtonStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <NewtonOptimizationBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <NewtonLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <NewtonCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
