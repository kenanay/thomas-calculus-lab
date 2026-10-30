'use client';

import React, {useMemo, useState} from 'react';
import type {DerivativeModelId} from '@calculus/math-core';
import {
  DERIVATIVE_AT_POINT_CATALOG,
  evaluateDerivativeAtPoint,
  sampleDerivativeCurve
} from '@calculus/math-core';
import {TopicFooter} from '../common/topic-footer';
import {DerivativeCodeTabs} from './derivative-code-tabs';
import {DerivativeLesson} from './derivative-lesson';
import {DerivativeStudio} from './derivative-studio';
import {InteractiveDerivativeGraph} from './interactive-derivative-graph';
import {LossGradientBridgeCard} from './loss-gradient-bridge-card';

type DerivativeLabProps = Readonly<{
  locale: string;
}>;

export function DerivativeLab({locale}: DerivativeLabProps) {
  const isTr = locale === 'tr';

  // State: selected function model
  const [selectedModel, setSelectedModel] = useState<DerivativeModelId>('quadratic');

  // Pivot point a
  const [a, setA] = useState<number>(1.0);

  // Approach step h
  const [h, setH] = useState<number>(0.5);

  // Visual toggles
  const [showSecant, setShowSecant] = useState<boolean>(true);
  const [showTangent, setShowTangent] = useState<boolean>(true);

  // Handle model change
  const handleSelectModel = (modelId: DerivativeModelId) => {
    setSelectedModel(modelId);
    const item = DERIVATIVE_AT_POINT_CATALOG[modelId];
    setA(item.defaultA);
    setH(item.defaultH);
  };

  // Reset to default
  const handleReset = () => {
    setSelectedModel('quadratic');
    setA(1.0);
    setH(0.5);
    setShowSecant(true);
    setShowTangent(true);
  };

  // Pure math: single validated calculation
  const result = useMemo(() => {
    return evaluateDerivativeAtPoint(selectedModel, a, h);
  }, [selectedModel, a, h]);

  // Pure math: smooth curve sampling
  const curvePoints = useMemo(() => {
    return sampleDerivativeCurve(selectedModel, 180);
  }, [selectedModel]);

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §3.1 (s. 123)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Tek Parametreli Loss Eğimi & Gradyan İnişi'
              : 'BRIDGE: Single-Parameter Loss Gradient & Gradient Descent'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '3.1 Teğetler ve Bir Noktada Türev'
            : '3.1 Tangents and the Derivative at a Point'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Bir eğrinin teğet doğrusu, sekant doğrularının h → 0 yaklaşımındaki sınırıdır. Fark bölümünün limiti, o noktadaki anlık değişim oranını ve türevi verir. Aynı türev kavramı yapay zekâda loss gradyanını oluşturur.'
            : 'The tangent to a curve is the limiting position of secants as h → 0. The limit of the difference quotient yields the instantaneous rate of change and the derivative at that point. The same derivative forms the loss gradient in AI.'}
        </p>
      </header>

      {/* Primary Workspace: Studio + Graph */}
      <section
        className="fn-workspace-grid"
        aria-label={isTr ? 'Türev Çalışma Alanı' : 'Derivative Workspace'}
      >
        <DerivativeStudio
          selectedModel={selectedModel}
          a={a}
          h={h}
          result={result}
          showSecant={showSecant}
          showTangent={showTangent}
          onSelectModel={handleSelectModel}
          onChangeA={setA}
          onChangeH={setH}
          onToggleSecant={setShowSecant}
          onToggleTangent={setShowTangent}
          onReset={handleReset}
          locale={locale}
        />

        <div id="derivative-graph-card" className="studio-card graph-display-card">
          <InteractiveDerivativeGraph
            modelId={selectedModel}
            curvePoints={curvePoints}
            result={result}
            showSecant={showSecant}
            showTangent={showTangent}
            locale={locale}
          />
        </div>
      </section>

      {/* AI Bridge Card */}
      <LossGradientBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <DerivativeLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <DerivativeCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
