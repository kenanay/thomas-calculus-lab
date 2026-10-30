'use client';

import React, {useMemo, useState} from 'react';
import type {OneSidedModelId} from '@calculus/math-core';
import {
  DEFAULT_DIRECTIONAL_STEPS,
  evaluateOneSidedLimits,
  ONE_SIDED_CATALOG
} from '@calculus/math-core';
import {TopicFooter} from '../common/topic-footer';
import {InteractiveOneSidedGraph} from './interactive-one-sided-graph';
import {OneSidedCodeTabs} from './one-sided-code-tabs';
import {OneSidedLesson} from './one-sided-lesson';
import {OneSidedStudio} from './one-sided-studio';
import {ReluSubgradientBridgeCard} from './relu-subgradient-bridge-card';

type ApproachDirection = 'both' | 'left' | 'right';

type OneSidedLabProps = Readonly<{
  locale: string;
}>;

export function OneSidedLab({locale}: OneSidedLabProps) {
  const isTr = locale === 'tr';

  // State: selected model
  const [selectedModel, setSelectedModel] = useState<OneSidedModelId>('step-heaviside');

  // Approach direction: both, left-only, right-only
  const [approachDirection, setApproachDirection] = useState<ApproachDirection>('both');

  // Current approaching step size h
  const [currentStep, setCurrentStep] = useState<number>(0.05);

  const modelInfo = ONE_SIDED_CATALOG[selectedModel];

  // Pure mathematical evaluation
  const evaluation = useMemo(() => {
    return evaluateOneSidedLimits(selectedModel, undefined, DEFAULT_DIRECTIONAL_STEPS);
  }, [selectedModel]);

  const handleSelectModel = (id: OneSidedModelId) => {
    setSelectedModel(id);
    setCurrentStep(0.05);
  };

  const handleReset = () => {
    setSelectedModel('step-heaviside');
    setApproachDirection('both');
    setCurrentStep(0.05);
  };

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §2.4 (s. 86)</span>
          <span className="source-tag bridge-tag">
            {isTr ? 'Yapay Zekâ Köprüsü: ReLU & Subgradient Calculus' : 'AI Bridge: ReLU & Subgradient Calculus'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '2.4 Tek Taraflı Limitler ve Parçalı Modeller' : '2.4 One-Sided Limits & Piecewise Models'}
        </h1>
        <p className="topic-lead">
          {isTr
            ? 'Bir noktaya soldan (x → c⁻) ve sağdan (x → c⁺) yaklaşımın bağımsız limitleri, Thomas Teorem 6 iki taraflı limit varlık kriteri, sıçrama süreksizlikleri, uç nokta sınırları ve modern yapay zekâda ReLU aktivasyonunun alt-gradyan hesabı.'
            : 'Independent left-hand (x → c⁻) and right-hand (x → c⁺) limits, Thomas Theorem 6 two-sided limit existence criteria, jump discontinuities, domain endpoints, and subgradient calculus for deep learning ReLU activations.'}
        </p>
      </header>

      {/* Main Interactive Studio & Graph Section */}
      <section className="workbench-section" aria-labelledby="one-sided-studio-heading">
        <h2 id="one-sided-studio-heading" className="sr-only">
          {isTr ? 'Tek Taraflı Limit Etkileşimli Çalışma Alanı' : 'One-Sided Limits Interactive Studio'}
        </h2>

        <div className="workbench-grid">
          {/* Controls Panel */}
          <OneSidedStudio
            selectedModel={selectedModel}
            onSelectModel={handleSelectModel}
            approachDirection={approachDirection}
            onChangeDirection={setApproachDirection}
            currentStep={currentStep}
            onChangeStep={setCurrentStep}
            evaluation={evaluation}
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
                {isTr ? `Hedef Nokta: c = ${evaluation.targetC}` : `Target Point: c = ${evaluation.targetC}`}
              </span>
            </div>

            <InteractiveOneSidedGraph
              selectedModel={selectedModel}
              approachDirection={approachDirection}
              currentStep={currentStep}
              evaluation={evaluation}
              locale={locale}
            />
          </div>
        </div>
      </section>

      {/* Modern AI Bridge: ReLU & Subgradient Calculus */}
      <ReluSubgradientBridgeCard locale={locale} />

      {/* 15-Layer Pedagogy Lesson */}
      <OneSidedLesson locale={locale} />

      {/* 5-Language Polyglot Code Tabs */}
      <OneSidedCodeTabs locale={locale} />

      {/* Topic Footer with Mandatory Disclaimer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
