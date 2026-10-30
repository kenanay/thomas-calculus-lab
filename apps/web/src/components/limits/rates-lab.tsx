'use client';

import React, {useMemo, useState} from 'react';
import type {RatesCurveId} from '@calculus/math-core';
import {
  computeSecantTangentState,
  RATES_CATALOG,
  sampleRatesCurvePoints
} from '@calculus/math-core';
import {TopicFooter} from '../common/topic-footer';
import {FiniteDifferenceBridgeCard} from './finite-difference-bridge-card';
import {InteractiveSecantGraph} from './interactive-secant-graph';
import {RatesCodeTabs} from './rates-code-tabs';
import {RatesLesson} from './rates-lesson';
import {SecantTangentStudio} from './secant-tangent-studio';

type RatesLabProps = Readonly<{
  locale: string;
}>;

export function RatesLab({locale}: RatesLabProps) {
  const isTr = locale === 'tr';

  // State: selected function curve
  const [selectedCurve, setSelectedCurve] = useState<RatesCurveId>('free-fall');

  // Pivot point x0
  const [x0, setX0] = useState<number>(2.0);

  // Step size h
  const [h, setH] = useState<number>(1.0);

  // Visual toggles
  const [showSecant, setShowSecant] = useState<boolean>(true);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [showDeltaTriangle, setShowDeltaTriangle] = useState<boolean>(true);

  // Handle switching curve
  const handleChangeCurve = (id: RatesCurveId) => {
    setSelectedCurve(id);
    const item = RATES_CATALOG[id];
    setX0(item.defaultX0);
    setH(item.defaultH);
  };

  // Pure math: secant and tangent state
  const state = useMemo(() => {
    return computeSecantTangentState(selectedCurve, x0, h);
  }, [selectedCurve, x0, h]);

  // Pure math: smooth curve sampling
  const curvePoints = useMemo(() => {
    const item = RATES_CATALOG[selectedCurve];
    return sampleRatesCurvePoints(selectedCurve, item.xRange[0], item.xRange[1], 120);
  }, [selectedCurve]);

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §2.1 (s. 59)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Sayısal Gradyan & Catastrophic Cancellation'
              : 'BRIDGE: Numerical Gradients & Catastrophic Cancellation'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '2.1 Değişim Oranları ve Eğrilere Teğetler'
            : '2.1 Rates of Change and Tangents to Curves'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Ortalama değişim oranı, sekant doğrusu, h → 0 yaklaşımında teğet eğimine dönüşüm, serbest düşen cisimlerde anlık hız ve yapay zekâda sayısal gradyan optimizasyonu.'
            : 'Average rate of change, secant line slope, convergence to tangent slope as h → 0, instantaneous velocity in free fall, and numerical gradient optimization in AI.'}
        </p>
      </header>

      {/* Primary Workspace: Studio + Graph */}
      <section
        className="fn-workspace-grid"
        aria-label={isTr ? 'Değişim Oranları Çalışma Alanı' : 'Rates of Change Workspace'}
      >
        <SecantTangentStudio
          selectedCurve={selectedCurve}
          x0={x0}
          h={h}
          state={state}
          showSecant={showSecant}
          showTangent={showTangent}
          showDeltaTriangle={showDeltaTriangle}
          onChangeCurve={handleChangeCurve}
          onChangeX0={setX0}
          onChangeH={setH}
          onToggleSecant={setShowSecant}
          onToggleTangent={setShowTangent}
          onToggleDeltaTriangle={setShowDeltaTriangle}
          locale={locale}
        />

        <InteractiveSecantGraph
          selectedCurve={selectedCurve}
          curvePoints={curvePoints}
          state={state}
          showSecant={showSecant}
          showTangent={showTangent}
          showDeltaTriangle={showDeltaTriangle}
          locale={locale}
        />
      </section>

      {/* AI Numerical Gradient Bridge Card */}
      <FiniteDifferenceBridgeCard
        selectedCurve={selectedCurve}
        x0={x0}
        locale={locale}
      />

      {/* 15-Layer Pedagogy Lesson */}
      <RatesLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <RatesCodeTabs locale={locale} />

      {/* Topic Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
