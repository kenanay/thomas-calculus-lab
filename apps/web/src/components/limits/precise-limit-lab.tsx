'use client';

import React, {useMemo, useState} from 'react';
import type {PreciseLimitModelId} from '@calculus/math-core';
import {
  PRECISE_LIMIT_CATALOG,
  samplePreciseLimitPoints,
  verifyEpsilonDeltaCondition
} from '@calculus/math-core';
import {TopicFooter} from '../common/topic-footer';
import {AdversarialToleranceBridgeCard} from './adversarial-tolerance-bridge-card';
import {InteractiveEpsilonDeltaGraph} from './interactive-epsilon-delta-graph';
import {PreciseLimitCodeTabs} from './precise-limit-code-tabs';
import {PreciseLimitLesson} from './precise-limit-lesson';
import {PreciseLimitStudio} from './precise-limit-studio';

type PreciseLimitLabProps = Readonly<{
  locale: string;
}>;

export function PreciseLimitLab({locale}: PreciseLimitLabProps) {
  const isTr = locale === 'tr';

  // State: selected model
  const [selectedModel, setSelectedModel] = useState<PreciseLimitModelId>('linear-proof');

  // Epsilon tolerance band (horizontal)
  const [epsilon, setEpsilon] = useState<number>(1.0);

  // Delta neighborhood radius (vertical)
  const [delta, setDelta] = useState<number>(0.5);

  // Visual toggles
  const [showCorridor, setShowCorridor] = useState<boolean>(true);
  const [showTunnel, setShowTunnel] = useState<boolean>(true);
  const [showViolations, setShowViolations] = useState<boolean>(true);

  const modelInfo = PRECISE_LIMIT_CATALOG[selectedModel];

  // Pure math verification
  const verification = useMemo(() => {
    return verifyEpsilonDeltaCondition(selectedModel, epsilon, delta);
  }, [selectedModel, epsilon, delta]);

  // Pure math SVG samples
  const sampleData = useMemo(() => {
    return samplePreciseLimitPoints(selectedModel, epsilon, delta, 140);
  }, [selectedModel, epsilon, delta]);

  const handleChangeModel = (id: PreciseLimitModelId) => {
    setSelectedModel(id);
    const item = PRECISE_LIMIT_CATALOG[id];
    setEpsilon(item.defaultEpsilon);
    setDelta(item.defaultDelta);
  };

  const handleSetOptimalDelta = () => {
    const optimal = modelInfo.calculateMaxDelta(epsilon);
    if (optimal !== null && optimal > 0) {
      setDelta(Number(optimal.toFixed(4)));
    }
  };

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §2.3 (s. 77)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: ε-Ball Adversarial Robustness & Sayısal Tolerans'
              : 'BRIDGE: ε-Ball Adversarial Robustness & Numerical Tolerance'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '2.3 Bir Limitin Kesin Tanımı'
            : '2.3 The Precise Definition of a Limit'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Cauchy ve Weierstrass formal ε-δ tanımı, tolerans koridoru, asimetrik komşuluklarda min(δ₁, δ₂) kuralı, limitsizlik karşı-örneği ve yapay zekâda adversarial noise dayanıklılığı.'
            : 'Cauchy-Weierstrass formal ε-δ definition, tolerance corridor, asymmetric neighborhood min(δ₁, δ₂) resolution, counter-example violations, and adversarial noise robustness in AI.'}
        </p>
      </header>

      {/* Primary Workspace: Studio + Graph */}
      <section
        className="fn-workspace-grid"
        aria-label={isTr ? 'Kesin Limit Çalışma Alanı' : 'Precise Limit Workspace'}
      >
        <PreciseLimitStudio
          selectedModel={selectedModel}
          epsilon={epsilon}
          delta={delta}
          verification={verification}
          showCorridor={showCorridor}
          showTunnel={showTunnel}
          showViolations={showViolations}
          onChangeModel={handleChangeModel}
          onChangeEpsilon={setEpsilon}
          onChangeDelta={setDelta}
          onSetOptimalDelta={handleSetOptimalDelta}
          onToggleCorridor={setShowCorridor}
          onToggleTunnel={setShowTunnel}
          onToggleViolations={setShowViolations}
          locale={locale}
        />

        <InteractiveEpsilonDeltaGraph
          selectedModel={selectedModel}
          curvePoints={sampleData.curve}
          epsilon={epsilon}
          delta={delta}
          verification={verification}
          showCorridor={showCorridor}
          showTunnel={showTunnel}
          showViolations={showViolations}
          locale={locale}
        />
      </section>

      {/* AI Adversarial Robustness Bridge Card */}
      <AdversarialToleranceBridgeCard locale={locale} />

      {/* 15-Layer Pedagogy Lesson */}
      <PreciseLimitLesson locale={locale} />

      {/* Polyglot Code Verification in 5 Languages */}
      <PreciseLimitCodeTabs locale={locale} />

      {/* Footer & Disclaimer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
