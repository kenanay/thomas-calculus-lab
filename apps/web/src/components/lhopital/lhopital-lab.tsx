'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { SoftmaxLseBridgeCard } from './softmax-lse-bridge-card';
import { LHopitalCodeTabs } from './lhopital-code-tabs';
import { LHopitalLesson } from './lhopital-lesson';
import { LHopitalStudio } from './lhopital-studio';

type LHopitalLabProps = Readonly<{
  locale: string;
}>;

export function LHopitalLab({ locale }: LHopitalLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §4.5 (s. 258–266)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Softmax, Log-Sum-Exp & Sayısal Kararlılık'
              : 'BRIDGE: Softmax, Log-Sum-Exp & Numerical Stability'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? "4.5 Belirsiz Şekiller ve L'Hôpital Kuralı"
            : "4.5 Indeterminate Forms and L'Hôpital's Rule"}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "0/0 ve ∞/∞ gibi doğrudan hesaplanamayan belirsiz oranların limitini keşfedin. Cauchy Ortalama Değer Teoremi ile pay ve payda türevlerinin oranına (f'/g') geçiş yapın; ardışık türev zinciriyle çok adımlı belirsizlikleri çözün. Belirsizlik olmayan durumlarda kuralı uygulamanın ölümcül tuzaklarını gözlemleyin ve yapay zekâda Softmax/Log-Sum-Exp tekniğiyle kayıp fonksiyonu taşmalarının nasıl engellendiğini simüle edin."
            : "Discover how to evaluate indeterminate limits of the form 0/0 and inf/inf. Use the Cauchy Mean Value Theorem to transition to the ratio of derivatives (f'/g'), and resolve multi-step limits sequentially. Beware of applying the rule to determinate forms, and explore how the Log-Sum-Exp trick prevents softmax overflow in deep learning."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? "L'Hôpital ve Belirsizlik Stüdyosu Çalışma Alanı" : "L'Hôpital & Indeterminacy Studio Workspace"}
      >
        <LHopitalStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <SoftmaxLseBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <LHopitalLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <LHopitalCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
