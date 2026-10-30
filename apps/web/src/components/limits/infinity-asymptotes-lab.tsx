'use client';

import {useMemo, useState} from 'react';
import type {InfinityAsymptoteModelId} from '@calculus/math-core';
import {
  evaluateInfinityAsymptotes,
  evaluateVerticalAsymptote,
  INFINITY_ASYMPTOTE_CATALOG
} from '@calculus/math-core';

import {TopicFooter} from '../common/topic-footer';
import {InfinityAsymptotesCodeTabs} from './infinity-asymptotes-code-tabs';
import {InfinityAsymptotesLesson} from './infinity-asymptotes-lesson';
import {InfinityAsymptotesStudio} from './infinity-asymptotes-studio';
import {InteractiveAsymptoteGraph} from './interactive-asymptote-graph';
import {OverflowNormalizationBridgeCard} from './overflow-normalization-bridge-card';

type InfinityAsymptotesLabProps = Readonly<{locale: string}>;

export function InfinityAsymptotesLab({locale}: InfinityAsymptotesLabProps) {
  const isTr = locale === 'tr';
  const [selectedModel, setSelectedModel] =
    useState<InfinityAsymptoteModelId>('shifted-reciprocal');
  const [magnitude, setMagnitude] = useState(10);
  const [verticalDistance, setVerticalDistance] = useState(0.25);

  const evaluation = useMemo(
    () => evaluateInfinityAsymptotes(selectedModel, magnitude),
    [selectedModel, magnitude]
  );
  const verticalEvaluation = useMemo(
    () => evaluateVerticalAsymptote(selectedModel, verticalDistance),
    [selectedModel, verticalDistance]
  );
  const model = INFINITY_ASYMPTOTE_CATALOG[selectedModel];

  const handleModelChange = (modelId: InfinityAsymptoteModelId) => {
    setSelectedModel(modelId);
    setMagnitude(10);
    setVerticalDistance(0.25);
  };

  const handleReset = () => {
    setSelectedModel('shifted-reciprocal');
    setMagnitude(10);
    setVerticalDistance(0.25);
  };

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §2.6 (s. 104)</span>
          <span className="source-tag bridge-tag">
            {isTr ? 'KÖPRÜ: Overflow ve Max-Shift Normalization' : 'BRIDGE: Overflow & Max-Shift Normalization'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '2.6 Sonsuzluk İçeren Limitler ve Asimptotlar'
            : '2.6 Limits Involving Infinity & Asymptotes'}
        </h1>
        <p className="topic-lead">
          {isTr
            ? 'Uzaklaşma (x→±∞) ile bir noktaya yaklaşırken sınırsız büyümeyi ayırın; yatay, dikey ve eğik asimptotları aynı hesaplanmış tablo ve grafikte inceleyin.'
            : 'Separate end behavior (x→±∞) from unbounded growth near a finite point, then inspect horizontal, vertical, and oblique asymptotes in one computed table and graph.'}
        </p>
      </header>

      <section className="workbench-section" aria-labelledby="infinity-studio-heading">
        <h2 id="infinity-studio-heading" className="sr-only">
          {isTr ? 'Sonsuzluk ve asimptot çalışma alanı' : 'Infinity and asymptote workspace'}
        </h2>
        <div className="workbench-grid">
          <InfinityAsymptotesStudio
            locale={locale}
            selectedModel={selectedModel}
            onSelectModel={handleModelChange}
            magnitude={magnitude}
            onChangeMagnitude={setMagnitude}
            verticalDistance={verticalDistance}
            onChangeVerticalDistance={setVerticalDistance}
            evaluation={evaluation}
            verticalEvaluation={verticalEvaluation}
            onReset={handleReset}
          />
          <div id="asymptote-graph-card" className="studio-card graph-display-card">
            <div className="graph-card-header">
              <h3 className="card-label" style={{margin: 0}}>
                {isTr ? model.nameTr : model.nameEn}
              </h3>
              <span className="card-badge">|x| = {magnitude}</span>
            </div>
            <InteractiveAsymptoteGraph
              locale={locale}
              selectedModel={selectedModel}
              magnitude={magnitude}
            />
          </div>
        </div>
      </section>

      <OverflowNormalizationBridgeCard locale={locale} />
      <InfinityAsymptotesLesson locale={locale} />
      <InfinityAsymptotesCodeTabs locale={locale} />
      <TopicFooter locale={locale} />
    </main>
  );
}
