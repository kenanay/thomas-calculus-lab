'use client';

import React, {useMemo, useState} from 'react';
import {
  computeCompoundLimitStep,
  computeSoftmax,
  generateExponentialCurve,
  getExponentialBehavior,
  getTangentSlopeAtZero
} from '@calculus/math-core';
import {TopicFooter} from '../common/topic-footer';
import {ExponentialCodeTabs} from './exponential-code-tabs';
import {ExponentialLesson} from './exponential-lesson';
import {ExponentialStudio} from './exponential-studio';
import {InteractiveExponentialGraph} from './interactive-exponential-graph';
import {SoftmaxBridgeCard} from './softmax-bridge-card';

type ExponentialLabProps = Readonly<{
  locale: string;
}>;

export function ExponentialLab({locale}: ExponentialLabProps) {
  const isTr = locale === 'tr';

  // Base state (default a = 2.0)
  const [base, setBase] = useState<number>(2.0);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [compoundN, setCompoundN] = useState<number>(100);

  // AI Softmax state
  const [logits, setLogits] = useState<readonly [number, number, number]>([2.5, 1.0, 0.2]);
  const [temperature, setTemperature] = useState<number>(1.0);

  // Pure math calculations
  const behavior = useMemo(() => getExponentialBehavior(base), [base]);
  const tangentSlope = useMemo(() => getTangentSlopeAtZero(base), [base]);

  const curve = useMemo(() => {
    return generateExponentialCurve(base, -3, 3, 120);
  }, [base]);

  const compoundStep = useMemo(() => {
    return computeCompoundLimitStep(compoundN);
  }, [compoundN]);

  const softmaxResult = useMemo(() => {
    return computeSoftmax(logits, temperature);
  }, [logits, temperature]);

  const handleChangeLogit = (index: number, val: number) => {
    const next: [number, number, number] = [...logits];
    next[index] = val;
    setLogits(next);
  };

  const handleSetPreset = (preset: readonly [number, number, number]) => {
    setLogits(preset);
  };

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §1.5 (s. 36)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Softmax, Entropi & Olasılık Dağılımları'
              : 'BRIDGE: Softmax, Entropy & Probability Distributions'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '1.5 Üstel Fonksiyonlar'
            : '1.5 Exponential Functions'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Üstel büyüme ve azalma davranışı, doğal taban e sayısının türetilişi, (0, 1) pivot noktası ve yapay zekâda çok sınıflı olasılıkları üreten Softmax aktivasyonu.'
            : 'Exponential growth and decay dynamics, derivation of Euler’s natural base e, the (0, 1) pivot intercept, and the Softmax activation that yields multi-class probabilities in modern AI.'}
        </p>
      </header>

      {/* Primary Workspace: Studio + Graph */}
      <section
        className="fn-workspace-grid"
        aria-label={isTr ? 'Üstel Fonksiyon Çalışma Alanı' : 'Exponential Function Workspace'}
      >
        <ExponentialStudio
          base={base}
          behavior={behavior}
          tangentSlope={tangentSlope}
          showTangent={showTangent}
          compoundN={compoundN}
          compoundStep={compoundStep}
          onChangeBase={setBase}
          onToggleTangent={setShowTangent}
          onChangeCompoundN={setCompoundN}
          locale={locale}
        />

        <InteractiveExponentialGraph
          curve={curve}
          showTangent={showTangent}
          locale={locale}
        />
      </section>

      {/* AI Softmax Bridge Lab */}
      <SoftmaxBridgeCard
        softmaxResult={softmaxResult}
        temperature={temperature}
        logits={logits}
        onChangeLogit={handleChangeLogit}
        onChangeTemperature={setTemperature}
        onSetPreset={handleSetPreset}
        locale={locale}
      />

      {/* 15-Layer Pedagogy Lesson */}
      <ExponentialLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <ExponentialCodeTabs locale={locale} />

      {/* Topic Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
