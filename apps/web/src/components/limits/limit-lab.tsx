'use client';

import React, {useMemo, useState} from 'react';
import type {LimitModelId} from '@calculus/math-core';
import {
  evaluateLimitLaws,
  generateApproachingTable,
  LIMIT_CATALOG,
  sampleLimitModelPoints
} from '@calculus/math-core';
import {TopicFooter} from '../common/topic-footer';
import {InteractiveLimitGraph} from './interactive-limit-graph';
import {LimitCodeTabs} from './limit-code-tabs';
import {LimitLesson} from './limit-lesson';
import {LimitStudio} from './limit-studio';
import {NumericalStabilityBridgeCard} from './numerical-stability-bridge-card';

type LimitLabProps = Readonly<{
  locale: string;
}>;

export function LimitLab({locale}: LimitLabProps) {
  const isTr = locale === 'tr';

  // State: selected limit model
  const [selectedModel, setSelectedModel] = useState<LimitModelId>('rational-hole');

  // Step size delta for dynamic evaluation
  const [delta, setDelta] = useState<number>(0.01);

  // Visual toggles
  const [showHoleMarker, setShowHoleMarker] = useState<boolean>(true);
  const [showLimitLine, setShowLimitLine] = useState<boolean>(true);
  const [showBounds, setShowBounds] = useState<boolean>(true);

  const modelInfo = LIMIT_CATALOG[selectedModel];

  // Pure math: two-sided approaching table
  const tableData = useMemo(() => {
    return generateApproachingTable(selectedModel, modelInfo.targetC);
  }, [selectedModel, modelInfo.targetC]);

  // Pure math: limit laws evaluation
  const limitLaws = useMemo(() => {
    return evaluateLimitLaws(modelInfo.targetC);
  }, [modelInfo.targetC]);

  // Pure math: SVG sample points
  const sampleData = useMemo(() => {
    return sampleLimitModelPoints(
      selectedModel,
      modelInfo.xRange[0],
      modelInfo.xRange[1],
      140
    );
  }, [selectedModel, modelInfo.xRange]);

  const handleChangeModel = (id: LimitModelId) => {
    setSelectedModel(id);
    setDelta(0.01);
  };

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §2.2 (s. 66)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Kayan Nokta Çöküşü & Log-Sum-Exp Kararlılığı'
              : 'BRIDGE: Float Cancellation & Log-Sum-Exp Stability'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '2.2 Bir Fonksiyonun Limiti ve Limit Yasaları'
            : '2.2 Limit of a Function and Limit Laws'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'İki taraflı limit yaklaşımı, x = c noktasındaki delikler (kaldırılabilir süreksizlikler), 6 temel limit yasası, Sıkıştırma (Sandwich) Teoremi ve kayan nokta aritmetiğinde eşlenik rasyonelleştirme.'
            : 'Two-sided limits, removable discontinuity holes at x = c, fundamental limit laws, Squeeze (Sandwich) Theorem, and algebraic conjugate stabilization in floating-point arithmetic.'}
        </p>
      </header>

      {/* Primary Workspace: Studio + Graph */}
      <section
        className="fn-workspace-grid"
        aria-label={isTr ? 'Limit Çalışma Alanı' : 'Limit Workspace'}
      >
        <LimitStudio
          selectedModel={selectedModel}
          targetC={modelInfo.targetC}
          delta={delta}
          tableData={tableData}
          limitLaws={limitLaws}
          showHoleMarker={showHoleMarker}
          showLimitLine={showLimitLine}
          showBounds={showBounds}
          onChangeModel={handleChangeModel}
          onChangeDelta={setDelta}
          onToggleHoleMarker={setShowHoleMarker}
          onToggleLimitLine={setShowLimitLine}
          onToggleBounds={setShowBounds}
          locale={locale}
        />

        <InteractiveLimitGraph
          selectedModel={selectedModel}
          curvePoints={sampleData.curve}
          lowerCurvePoints={sampleData.lower}
          upperCurvePoints={sampleData.upper}
          holePoint={sampleData.hole}
          c={modelInfo.targetC}
          delta={delta}
          showHoleMarker={showHoleMarker}
          showLimitLine={showLimitLine}
          showBounds={showBounds}
          locale={locale}
        />
      </section>

      {/* AI & Floating-Point Numerical Stability Bridge Card */}
      <NumericalStabilityBridgeCard locale={locale} />

      {/* 15-Layer Pedagogy Lesson */}
      <LimitLesson locale={locale} />

      {/* Polyglot Code Verification in 5 Languages */}
      <LimitCodeTabs locale={locale} />

      {/* Footer & Disclaimer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
