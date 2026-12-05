'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { DefiniteSubAreaStudio } from './definite-sub-area-studio';
import { ModelComparisonBridgeCard } from './model-comparison-bridge-card';
import { DefiniteSubAreaLesson } from './definite-sub-area-lesson';
import { AreaCodeTabs } from './area-code-tabs';

type DefiniteSubAreaLabProps = Readonly<{
  locale: string;
}>;

export function DefiniteSubAreaLab({ locale }: DefiniteSubAreaLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §5.6 (s. 347–356)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Wasserstein & TV Mesafesi'
              : 'BRIDGE: Wasserstein & TV Distance'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '5.6 Belirli İntegralde Değişken Değiştirme ve Eğriler Arasındaki Alan'
            : '5.6 Definite Integral Substitutions and the Area Between Curves'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? "Belirli integralde sınırların u-uzayına taşınması (∫_a^b f(g(x))g'(x)dx = ∫_{g(a)}^{g(b)} f(u)du), x'e geri dönüşsüz doğrudan değerlendirme, çift ve tek fonksiyon simetrileri, iki eğri arasındaki alan (A = ∫ [f_üst - f_alt] dx), kesişen eğrilerin parçalanması, y-eksenine göre yatay dilimlerle entegrasyon (dy) ve üretici yapay zekâda (GAN) iki sürekli olasılık yoğunluğu arasındaki Total Variation ve Wasserstein mesafesi."
            : "Transforming integration limits in definite substitution (∫_a^b f(g(x))g'(x)dx = ∫_{g(a)}^{g(b)} f(u)du), evaluation without back-substitution, even/odd function symmetries, area between curves (A = ∫ [f_upper - f_lower] dx), intersecting curve partitioning, horizontal slice dy-integration, and continuous model divergence via Total Variation and Wasserstein distances in generative AI."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Belirli İntegral ve Alan Çalışma Alanı' : 'Definite Integral & Area Workspace'}
      >
        <DefiniteSubAreaStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <ModelComparisonBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <DefiniteSubAreaLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <AreaCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
