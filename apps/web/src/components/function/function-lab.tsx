'use client';

import {useMemo, useState} from 'react';
import type {RelationId} from '@calculus/math-core';
import {
  evaluateRelation,
  FUNCTION_CATALOG,
  generatePlotSegments
} from '@calculus/math-core';

import {TopicFooter} from '@/components/common/topic-footer';
import {FunctionCodeTabs} from './function-code-tabs';
import {FunctionGraph} from './function-graph';
import {FunctionLesson} from './function-lesson';
import {FunctionMachine} from './function-machine';

type FunctionLabProps = Readonly<{
  locale: string;
}>;

const RELATIONS_LIST: readonly {id: RelationId; label: string; badge: string}[] = [
  {id: 'square', label: 'f(x) = x²', badge: 'Polinom'},
  {id: 'square-root', label: 'f(x) = √x', badge: 'Karekök'},
  {id: 'reciprocal', label: 'f(x) = 1/x', badge: 'Rasyonel'},
  {id: 'circle', label: 'x² + y² = 4', badge: 'Çember (Test)'},
  {id: 'relu', label: 'ReLU(x)', badge: 'AI Aktivasyon'},
  {id: 'sigmoid', label: 'Sigmoid(x)', badge: 'AI Lojistik'}
];

export function FunctionLab({locale}: FunctionLabProps) {
  const isTr = locale === 'tr';
  const [selectedRelation, setSelectedRelation] = useState<RelationId>('square');
  const [inputX, setInputX] = useState<number>(2.0);

  // Pure-math single source of truth evaluation
  const evaluationResult = useMemo(() => {
    const res = evaluateRelation(selectedRelation, inputX);
    if (!res.ok) {
      return {
        id: selectedRelation,
        inputX,
        isInsideDomain: false,
        outputsY: [],
        isFunction: false,
        intersections: []
      };
    }
    return res.value;
  }, [selectedRelation, inputX]);

  // Continuous curve segments for SVG plotting
  const plotSegments = useMemo(() => {
    return generatePlotSegments(selectedRelation, -6, 6, 240);
  }, [selectedRelation]);

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero / Topic Title Banner */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §1.1 (s. 1)</span>
          <span className="source-tag bridge-tag">{isTr ? 'KÖPRÜ: AI Aktivasyon' : 'BRIDGE: AI Activation'}</span>
        </div>
        <h1 className="topic-title">
          {isTr ? '1.1 Fonksiyonlar ve Grafikleri' : '1.1 Functions and Their Graphs'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Fonksiyon makinesi, doğal tanım kümesi, düşey doğru testi ve yapay sinir ağlarındaki doğrusal olmayan aktivasyon fonksiyonları.'
            : 'The function machine, natural domain, vertical line test, and non-linear activation functions in deep neural networks.'}
        </p>
      </header>

      {/* Function Selector Tabs */}
      <nav className="fn-selector-nav" aria-label={isTr ? 'Fonksiyon seçici' : 'Function selector'}>
        <div className="fn-selector-list" role="tablist">
          {RELATIONS_LIST.map(({id, label, badge}) => {
            const isSelected = selectedRelation === id;
            return (
              <button
                key={id}
                role="tab"
                id={`fn-tab-${id}`}
                aria-selected={isSelected}
                aria-controls="fn-workspace"
                type="button"
                className={`fn-select-btn ${isSelected ? 'active' : ''}`}
                onClick={() => {
                  setSelectedRelation(id);
                  // Sensible default x for domain
                  if (id === 'square-root' && inputX < 0) {
                    setInputX(4.0);
                  } else if (id === 'circle') {
                    setInputX(0.0);
                  }
                }}
              >
                <span className="fn-btn-label">{label}</span>
                <span className="fn-btn-badge">{badge}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Interactive Two-Column Lab Workspace */}
      <div id="fn-workspace" className="fn-workspace-grid" role="tabpanel" aria-labelledby={`fn-tab-${selectedRelation}`}>
        {/* Left: Function Machine */}
        <FunctionMachine
          relationId={selectedRelation}
          inputX={inputX}
          evaluation={evaluationResult}
          onChangeX={setInputX}
          locale={locale}
        />

        {/* Right: 2D Interactive Coordinate Graph */}
        <FunctionGraph
          relationId={selectedRelation}
          inputX={inputX}
          segments={plotSegments}
          intersections={evaluationResult.intersections}
          isInsideDomain={evaluationResult.isInsideDomain}
          isFunction={FUNCTION_CATALOG[selectedRelation].isFunction}
          onSelectX={setInputX}
          locale={locale}
        />
      </div>

      {/* 15-Layer Rigorous Lesson Panel */}
      <FunctionLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <FunctionCodeTabs locale={locale} />

      {/* Footer attribution & disclaimer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
