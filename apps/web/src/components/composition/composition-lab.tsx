'use client';

import {useMemo, useState} from 'react';
import type {
  CompositionOrder,
  FunctionId,
  TransformParams
} from '@calculus/math-core';
import {
  evaluateComposition,
  evaluateTransformation,
  generatePlotSegments,
  generateTransformedPlotSegments
} from '@calculus/math-core';

import {TopicFooter} from '@/components/common/topic-footer';
import {CompositionCodeTabs} from './composition-code-tabs';
import {CompositionGraph} from './composition-graph';
import {CompositionLesson} from './composition-lesson';
import {CompositionPipeline} from './composition-pipeline';
import {TransformationStudio} from './transformation-studio';

type CompositionLabProps = Readonly<{
  locale: string;
}>;

type LabMode = 'transform' | 'compose';

export function CompositionLab({locale}: CompositionLabProps) {
  const isTr = locale === 'tr';
  const [mode, setMode] = useState<LabMode>('transform');

  // Transformation Studio state
  const [baseFn, setBaseFn] = useState<FunctionId>('square');
  const [transformParams, setTransformParams] = useState<TransformParams>({
    a: 1,
    b: 1,
    h: 2,
    k: 1
  });
  const [inputX, setInputX] = useState<number>(2.0);

  // Composition Pipeline state
  const [compOrder, setCompOrder] = useState<CompositionOrder>('f_after_g');
  const fId: FunctionId = 'square-root';
  const gId: FunctionId = 'square';

  // Math evaluation for transformation
  const transformResult = useMemo(() => {
    const res = evaluateTransformation(baseFn, inputX, transformParams);
    if (!res.ok) {
      return {
        inputX,
        baseY: null,
        transformedY: null,
        isInsideDomain: false,
        params: transformParams,
        formulaLatex: ''
      };
    }
    return res.value;
  }, [baseFn, inputX, transformParams]);

  // Base curve segments (ghost dashed)
  const baseSegments = useMemo(() => {
    return generatePlotSegments(baseFn, -7, 7, 240);
  }, [baseFn]);

  // Transformed curve segments
  const transformedSegments = useMemo(() => {
    return generateTransformedPlotSegments(baseFn, transformParams, -7, 7, 240);
  }, [baseFn, transformParams]);

  // Math evaluation for composition
  const compositionResult = useMemo(() => {
    const res = evaluateComposition(fId, gId, compOrder, inputX);
    if (!res.ok) {
      return {
        inputX,
        intermediateName: 'g',
        intermediateValue: null,
        intermediateInsideDomain: false,
        outputName: 'f',
        outputValue: null,
        outputInsideDomain: false,
        order: compOrder,
        formulaLatex: ''
      };
    }
    return res.value;
  }, [fId, gId, compOrder, inputX]);

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §1.2 (s. 14)</span>
          <span className="source-tag bridge-tag">
            {isTr ? 'KÖPRÜ: Katman İstifleme & Afin Dönüşüm' : 'BRIDGE: Layer Stacking & Affine Transforms'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '1.2 Fonksiyonların Bileşimi; Grafik Kaydırma ve Ölçekleme'
            : '1.2 Combining Functions; Shifting and Scaling Graphs'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Grafikleri yatay/düşey öteleme (h, k), ölçekleme ve yansıtma (a, b); fonksiyon bileşkesi ((f ∘ g)(x)) ve yapay zekâ katman zincirleme temelleri.'
            : 'Horizontal/vertical shifts (h, k), scaling, and reflections (a, b); function composition ((f ∘ g)(x)), and foundations of neural layer stacking.'}
        </p>
      </header>

      {/* Mode Navigation Tabs */}
      <nav className="fn-selector-nav" aria-label={isTr ? 'Çalışma modu' : 'Lab mode'}>
        <div className="fn-selector-list" role="tablist">
          <button
            type="button"
            role="tab"
            id="tab-mode-transform"
            aria-selected={mode === 'transform'}
            aria-controls="lab-mode-workspace"
            className={`fn-select-btn ${mode === 'transform' ? 'active' : ''}`}
            onClick={() => setMode('transform')}
          >
            <span className="fn-btn-label">
              {isTr ? '📐 Kaydırma & Ölçekleme' : '📐 Shifting & Scaling'}
            </span>
            <span className="fn-btn-badge">y = a·f(b(x-h)) + k</span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-mode-compose"
            aria-selected={mode === 'compose'}
            aria-controls="lab-mode-workspace"
            className={`fn-select-btn ${mode === 'compose' ? 'active' : ''}`}
            onClick={() => setMode('compose')}
          >
            <span className="fn-btn-label">
              {isTr ? '⛓️ İki Aşamalı Bileşke' : '⛓️ Two-Stage Composition'}
            </span>
            <span className="fn-btn-badge">(f ∘ g)(x) = f(g(x))</span>
          </button>
        </div>
      </nav>

      {/* Workspace panel */}
      <div id="lab-mode-workspace" className="fn-workspace-grid" role="tabpanel" aria-labelledby={`tab-mode-${mode}`}>
        {mode === 'transform' ? (
          <>
            <TransformationStudio
              baseFnId={baseFn}
              params={transformParams}
              onChangeParams={setTransformParams}
              onChangeBaseFn={setBaseFn}
              locale={locale}
            />
            <CompositionGraph
              baseSegments={baseSegments}
              transformedSegments={transformedSegments}
              inputX={inputX}
              baseY={transformResult.baseY}
              transformedY={transformResult.transformedY}
              formulaLatex={transformResult.formulaLatex}
              onSelectX={setInputX}
              locale={locale}
            />
          </>
        ) : (
          <div style={{gridColumn: '1 / -1'}}>
            <CompositionPipeline
              fId={fId}
              gId={gId}
              order={compOrder}
              inputX={inputX}
              result={compositionResult}
              onToggleOrder={() =>
                setCompOrder(compOrder === 'f_after_g' ? 'g_after_f' : 'f_after_g')
              }
              onChangeX={setInputX}
              locale={locale}
            />
          </div>
        )}
      </div>

      {/* 15-Layer Lesson Architecture */}
      <CompositionLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <CompositionCodeTabs locale={locale} />

      {/* Footer attribution & disclaimer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
