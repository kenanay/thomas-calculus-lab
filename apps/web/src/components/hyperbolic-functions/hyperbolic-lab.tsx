'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { HyperbolicStudio } from './hyperbolic-studio';
import { HyperbolicAiBridgeCard } from './hyperbolic-ai-bridge-card';
import { HyperbolicLesson } from './hyperbolic-lesson';
import { HyperbolicCodeTabs } from './hyperbolic-code-tabs';

type HyperbolicLabProps = Readonly<{
  locale: string;
}>;

export function HyperbolicLab({ locale }: HyperbolicLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §7.3 (s. 439–448)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Derin Öğrenmede Tanh Aktivasyonu, Sıfır-Merkezlilik ve Gradyan Doyumu'
              : 'BRIDGE: Deep Learning Tanh Activation, Zero-Centered Dynamics & Vanishing Gradients'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '7.3 Hiperbolik Fonksiyonlar'
            : '7.3 Hyperbolic Functions'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Birim hiperbol x² - y² = 1 parametrizasyonu, sinh(x), cosh(x), tanh(x) tanımları ve temel özdeşliği (cosh² - sinh² = 1), asılı katenar kablo denklemi y = a cosh(x/a) ve sarkma (sag) hesabı, ters hiperbolik fonksiyonların doğal logaritmik formülleri ve yapay sinir ağlarında sıfır-merkezli Tanh aktivasyonu ile kaybolan gradyan problemi."
            : "Unit hyperbola x² - y² = 1 geometry, definitions of sinh(x), cosh(x), tanh(x) and fundamental identity cosh² - sinh² = 1, catenary hanging cable equation y = a cosh(x/a) with sag and arc length, inverse hyperbolic logarithmic forms, and zero-centered Tanh activation dynamics and vanishing gradients in deep learning."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Hiperbolik Fonksiyonlar ve Katenar Çalışma Alanı' : 'Hyperbolic Functions & Catenary Workspace'}
      >
        <HyperbolicStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <HyperbolicAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <HyperbolicLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <HyperbolicCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
