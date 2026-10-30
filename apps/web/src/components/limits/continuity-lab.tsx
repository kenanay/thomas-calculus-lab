'use client';

import React, {useMemo, useState} from 'react';
import type {ContinuityModelId} from '@calculus/math-core';
import {
  CONTINUITY_CATALOG,
  evaluateContinuityAtPoint,
  evaluateIntermediateValueTheorem
} from '@calculus/math-core';
import {TopicFooter} from '../common/topic-footer';
import {ContinuityCodeTabs} from './continuity-code-tabs';
import {ContinuityLesson} from './continuity-lesson';
import {ContinuityStudio} from './continuity-studio';
import {InteractiveContinuityGraph} from './interactive-continuity-graph';
import {SmoothOptimizationBridgeCard} from './smooth-optimization-bridge-card';

type ContinuityLabProps = Readonly<{
  locale: string;
}>;

export function ContinuityLab({locale}: ContinuityLabProps) {
  const isTr = locale === 'tr';

  // State: selected model
  const [selectedModel, setSelectedModel] = useState<ContinuityModelId>('removable-hole');

  // Custom f(c) value (for removable hole tuning)
  const [customFc, setCustomFc] = useState<number | null>(null);

  // Target Y0 for IVT bisection
  const [targetY, setTargetY] = useState<number>(0.0);

  const modelInfo = CONTINUITY_CATALOG[selectedModel];

  // Pure math: 3-condition continuity check
  const conditionCheck = useMemo(() => {
    return evaluateContinuityAtPoint(selectedModel, modelInfo.defaultC, customFc);
  }, [selectedModel, modelInfo.defaultC, customFc]);

  // Pure math: IVT evaluation
  const ivtEval = useMemo(() => {
    return evaluateIntermediateValueTheorem(selectedModel, 1.0, 2.0, targetY);
  }, [selectedModel, targetY]);

  const handleSelectModel = (id: ContinuityModelId) => {
    setSelectedModel(id);
    setCustomFc(CONTINUITY_CATALOG[id].defaultFc);
    setTargetY(0.0);
  };

  const handleReset = () => {
    setSelectedModel('removable-hole');
    setCustomFc(null);
    setTargetY(0.0);
  };

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §2.5 (s. 93)</span>
          <span className="source-tag bridge-tag">
            {isTr ? 'Yapay Zekâ Köprüsü: Sürekli Optimizasyon & Sigmoid Yaklaşımı' : 'AI Bridge: Continuous Optimization & Sigmoid Surrogate'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '2.5 Süreklilik ve Ara Değer Teoremi' : '2.5 Continuity & Intermediate Value Theorem'}
        </h1>
        <p className="topic-lead">
          {isTr
            ? 'Bir noktada 3 koşullu süreklilik testi (f(c) tanımlı, limit mevcut ve eşit), kaldırılabilir delik, sıçrama ve sonsuz süreksizlik sınıflandırması, Thomas Teorem 11 Ara Değer Teoremi (IVT) ile kök bulma ve yapay zekâda gradyan inişinin süreklilik ön şartı.'
            : 'The 3-condition continuity test at a point (f(c) defined, limit exists, and equal), taxonomy of removable, jump, and infinite discontinuities, Theorem 11 Intermediate Value Theorem (IVT) root finding, and why continuous surrogates are mandatory for gradient descent.'}
        </p>
      </header>

      {/* Main Interactive Studio & Graph Section */}
      <section className="workbench-section" aria-labelledby="continuity-studio-heading">
        <h2 id="continuity-studio-heading" className="sr-only">
          {isTr ? 'Süreklilik Etkileşimli Çalışma Alanı' : 'Continuity Interactive Studio'}
        </h2>

        <div className="workbench-grid">
          {/* Controls Panel */}
          <ContinuityStudio
            selectedModel={selectedModel}
            onSelectModel={handleSelectModel}
            customFc={customFc}
            onChangeCustomFc={setCustomFc}
            targetY={targetY}
            onChangeTargetY={setTargetY}
            conditionCheck={conditionCheck}
            ivtEval={ivtEval}
            onReset={handleReset}
            locale={locale}
          />

          {/* Interactive SVG Graph */}
          <div className="studio-card graph-display-card">
            <div className="graph-card-header">
              <h3 className="card-label" style={{margin: 0}}>
                {isTr ? modelInfo.nameTr : modelInfo.nameEn}
              </h3>
              <span className="card-badge">
                {isTr ? `Hedef Nokta: c = ${conditionCheck.c}` : `Target Point: c = ${conditionCheck.c}`}
              </span>
            </div>

            <InteractiveContinuityGraph
              selectedModel={selectedModel}
              conditionCheck={conditionCheck}
              customFc={customFc}
              ivtEval={ivtEval}
              locale={locale}
            />
          </div>
        </div>
      </section>

      {/* Modern AI Bridge: Continuous Optimization & Sigmoid Surrogate */}
      <SmoothOptimizationBridgeCard locale={locale} />

      {/* 15-Layer Pedagogy Lesson */}
      <ContinuityLesson locale={locale} />

      {/* 5-Language Polyglot Code Tabs */}
      <ContinuityCodeTabs locale={locale} />

      {/* Topic Footer with Mandatory Disclaimer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
