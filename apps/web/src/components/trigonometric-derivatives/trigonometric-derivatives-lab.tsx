'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { PeriodicLossBridgeCard } from './periodic-loss-bridge-card';
import { TrigDerivativesCodeTabs } from './trigonometric-derivatives-code-tabs';
import { TrigDerivativesLesson } from './trigonometric-derivatives-lesson';
import { TrigDerivativesStudio } from './trigonometric-derivatives-studio';

type TrigDerivativesLabProps = Readonly<{
  locale: string;
}>;

export function TrigDerivativesLab({ locale }: TrigDerivativesLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §3.5 (s. 156–163)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Transformer Konum Kodlaması & SIREN'
              : 'BRIDGE: Transformer Positional Encoding & SIREN'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '3.5 Trigonometrik Fonksiyonların Türevleri' : '3.5 Derivatives of Trigonometric Functions'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Birim çember üzerindeki dairesel hareketten sinüs ve kosinüsün değişim oranını görselleştirin. d/dx[sin x] = cos x ve d/dx[cos x] = -sin x türev kurallarını, çember teğet hız vektörünü ve dalga üzerindeki teğet doğrusunu dinamik olarak keşfedin. Transformer konumsal dikkat gradyanları ve sinirsel dalga temsillerindeki yapay zekâ köprüsünü kavrayın.'
            : 'Visualize the rates of change of sine and cosine directly from circular motion on the unit circle. Dynamically explore d/dx[sin x] = cos x and d/dx[cos x] = -sin x alongside tangential velocity vectors and wave tangent lines. Bridge mathematical periodicity into Transformer positional attention gradients and neural wave representations.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Trig Derivatives Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Trigonometrik Türevler Çalışma Alanı' : 'Trigonometric Derivatives Workspace'}
      >
        <TrigDerivativesStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <PeriodicLossBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <TrigDerivativesLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <TrigDerivativesCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
