'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { TrigIntegralsStudio } from './trig-integrals-studio';
import { TrigIntegralsAiBridgeCard } from './trig-integrals-ai-bridge-card';
import { TrigIntegralsLesson } from './trig-integrals-lesson';
import { TrigIntegralsCodeTabs } from './trig-integrals-code-tabs';

type TrigIntegralsLabProps = Readonly<{
  locale: string;
}>;

export function TrigIntegralsLab({ locale }: TrigIntegralsLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §8.3 (s. 469–475)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Fourier Neural Operators (FNO) ve Spektral Mod Ayrışımı'
              : 'BRIDGE: Fourier Neural Operators (FNO) & Spectral Mode Decoupling'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '8.3 Trigonometrik İntegraller'
            : '8.3 Trigonometric Integrals'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Trigonometrik kuvvetlerin ve çarpımların integralleri (∫ sin^m x cos^n x dx, ∫ sec^m x tan^n x dx), tek/çift kuvvet stratejileri, yarım açı indirgeme özdeşlikleri, çarpım-toplam formülleri ve Fourier Neural Operator (FNO) mimarilerinde harmonik ortogonallik ilkeleri.'
            : 'Integrals of trigonometric powers and products (∫ sin^m x cos^n x dx, ∫ sec^m x tan^n x dx), odd/even power strategies, half-angle power reductions, product-to-sum identities, and harmonic orthogonality in Fourier Neural Operators (FNO).'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Trigonometrik İntegraller Çalışma Alanı' : 'Trigonometric Integrals Workspace'}
      >
        <TrigIntegralsStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <TrigIntegralsAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <TrigIntegralsLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <TrigIntegralsCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
