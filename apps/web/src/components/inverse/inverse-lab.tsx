'use client';

import React, {useMemo, useState} from 'react';
import type {InversePairId} from '@calculus/math-core';
import {
  computePointReflection,
  evaluateForwardFunction,
  generatePairCurvePoints,
  INVERSE_CATALOG,
  testHorizontalLine
} from '@calculus/math-core';
import {TopicFooter} from '../common/topic-footer';
import {InteractiveReflectionGraph} from './interactive-reflection-graph';
import {InverseCodeTabs} from './inverse-code-tabs';
import {InverseLesson} from './inverse-lesson';
import {InverseStudio} from './inverse-studio';
import {LogLossBridgeCard} from './log-loss-bridge-card';

type InverseLabProps = Readonly<{
  locale: string;
}>;

export function InverseLab({locale}: InverseLabProps) {
  const isTr = locale === 'tr';

  // Pair selection
  const [selectedPair, setSelectedPair] = useState<InversePairId>('exp-ln');

  // Horizontal line test level
  const [horizontalY, setHorizontalY] = useState<number>(2.0);

  // Probe point x coordinate
  const [probeX, setProbeX] = useState<number>(1.0);

  // Visual toggles
  const [showHorizontalLine, setShowHorizontalLine] = useState<boolean>(true);
  const [showReflectionLine, setShowReflectionLine] = useState<boolean>(true);

  // AI Loss state
  const [trueLabel, setTrueLabel] = useState<0 | 1>(1);
  const [predictedProb, setPredictedProb] = useState<number>(0.85);

  // When changing pair, reset probe and hlt defaults
  const handleChangePair = (id: InversePairId) => {
    setSelectedPair(id);
    const item = INVERSE_CATALOG[id];
    setProbeX(item.defaultProbeX);
    setHorizontalY(item.defaultHorizontalLineY);
  };

  // Pure math: Horizontal line test
  const hltResult = useMemo(() => {
    return testHorizontalLine(selectedPair, horizontalY);
  }, [selectedPair, horizontalY]);

  // Pure math: Probe point & Reflection
  const reflection = useMemo(() => {
    const y = evaluateForwardFunction(selectedPair, probeX);
    if (y === null || !Number.isFinite(y)) return null;
    return computePointReflection(probeX, y);
  }, [selectedPair, probeX]);

  // Pure math: Curve samples for f and f^-1
  const {fPoints, fInvPoints} = useMemo(() => {
    return generatePairCurvePoints(selectedPair, -3.5, 3.5, 140);
  }, [selectedPair]);

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §1.6 (s. 41)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Log-Likelihood & Cross-Entropy Kaybı'
              : 'BRIDGE: Log-Likelihood & Cross-Entropy Loss'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '1.6 Ters Fonksiyonlar ve Logaritma'
            : '1.6 Inverse Functions and Logarithms'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Birebirlik koşulu, yatay doğru testi, y = x doğrusuna göre geometrik yansıma, doğal logaritma ln(x) ve yapay zekâda olasılık çarpımlarını toplama çeviren Cross-Entropy kaybı.'
            : 'One-to-one criteria, horizontal line test, geometric reflection across y = x, natural logarithm ln(x), and Cross-Entropy loss converting probability products to stable sums in AI.'}
        </p>
      </header>

      {/* Primary Workspace: Studio + Graph */}
      <section
        className="fn-workspace-grid"
        aria-label={isTr ? 'Ters Fonksiyon Çalışma Alanı' : 'Inverse Function Workspace'}
      >
        <InverseStudio
          selectedPair={selectedPair}
          horizontalY={horizontalY}
          probeX={probeX}
          hltResult={hltResult}
          reflection={reflection}
          showHorizontalLine={showHorizontalLine}
          showReflectionLine={showReflectionLine}
          onChangePair={handleChangePair}
          onChangeHorizontalY={setHorizontalY}
          onChangeProbeX={setProbeX}
          onToggleHorizontalLine={setShowHorizontalLine}
          onToggleReflectionLine={setShowReflectionLine}
          locale={locale}
        />

        <InteractiveReflectionGraph
          selectedPair={selectedPair}
          fPoints={fPoints}
          fInvPoints={fInvPoints}
          reflection={reflection}
          hltResult={hltResult}
          showHorizontalLine={showHorizontalLine}
          showReflectionLine={showReflectionLine}
          locale={locale}
        />
      </section>

      {/* AI Log-Loss Bridge Card */}
      <LogLossBridgeCard
        trueLabel={trueLabel}
        predictedProb={predictedProb}
        onChangeLabel={setTrueLabel}
        onChangeProb={setPredictedProb}
        locale={locale}
      />

      {/* 15-Layer Pedagogy Lesson */}
      <InverseLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <InverseCodeTabs locale={locale} />

      {/* Topic Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
