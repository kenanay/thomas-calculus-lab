'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { IntegralTablesCasStudio } from './integral-tables-cas-studio';
import { IntegralTablesCasAiBridgeCard } from './integral-tables-cas-ai-bridge-card';
import { IntegralTablesCasLesson } from './integral-tables-cas-lesson';
import { IntegralTablesCasCodeTabs } from './integral-tables-cas-code-tabs';

type IntegralTablesCasLabProps = Readonly<{
  locale: string;
}>;

export function IntegralTablesCasLab({ locale }: IntegralTablesCasLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §8.6 (s. 489–494)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Nöro-Sembolik Yapay Zekâ, Lean 4 / AlphaProof ve Otomatik CAS Denetimi'
              : 'BRIDGE: Neuro-Symbolic AI, Lean 4 / AlphaProof & Automated CAS Auditing'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '8.6 İntegral Tabloları ve Bilgisayarlı Cebir Sistemleri'
            : '8.6 Integral Tables and Computer Algebra Systems'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'İntegral tabloları ve indirgeme bağıntıları, değişken değiştirme ile şablon eşleme, Bilgisayarlı Cebir Sistemleri (CAS) sembolik çözümleri, farklı görünen eşdeğer formlar, dal kesimi sahte süreksizlikleri ve AlphaProof/Lean 4 nöro-sembolik doğrulama döngüleri.'
            : 'Integral tables and reduction formulas, template matching via substitution, Computer Algebra System (CAS) symbolic solutions, nonequivalent-looking forms, branch cut spurious discontinuities, and AlphaProof/Lean 4 neuro-symbolic verification loops.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'İntegral Tabloları ve CAS Çalışma Alanı' : 'Integral Tables & CAS Workspace'}
      >
        <IntegralTablesCasStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <IntegralTablesCasAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <IntegralTablesCasLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <IntegralTablesCasCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
