'use client';

import {useMemo, useState} from 'react';
import type {
  GraphingFunctionId,
  ViewingWindow
} from '@calculus/math-core';
import {
  GRAPHING_CATALOG,
  generateGraphSamples
} from '@calculus/math-core';

import {TopicFooter} from '@/components/common/topic-footer';
import {GraphingCodeTabs} from './graphing-code-tabs';
import {GraphingLesson} from './graphing-lesson';
import {InteractiveGraphPlotter} from './interactive-graph-plotter';
import {ViewingWindowStudio} from './viewing-window-studio';

type GraphingLabProps = Readonly<{
  locale: string;
}>;

export function GraphingLab({locale}: GraphingLabProps) {
  const isTr = locale === 'tr';

  const [selectedFn, setSelectedFn] = useState<GraphingFunctionId>('cubic-roots');
  const [window, setWindow] = useState<ViewingWindow>(
    GRAPHING_CATALOG['cubic-roots'].defaultWindow
  );
  const [sampleCount, setSampleCount] = useState<number>(120);
  const [smartAsymptote, setSmartAsymptote] = useState<boolean>(true);
  const [showSampleDots, setShowSampleDots] = useState<boolean>(false);

  // Switch function updates window to default
  const handleSelectFn = (id: GraphingFunctionId) => {
    setSelectedFn(id);
    setWindow(GRAPHING_CATALOG[id].defaultWindow);
    setSampleCount(GRAPHING_CATALOG[id].recommendedSampleCount);
  };

  // Pure math sampling evaluation
  const samplingResult = useMemo(() => {
    const res = generateGraphSamples(selectedFn, window, sampleCount, smartAsymptote);
    if (!res.ok) {
      return {
        points: [],
        smartSegments: [],
        naiveSegments: [],
        sampleCount,
        hasAsymptoteJump: false,
        isAliased: false
      };
    }
    return res.value;
  }, [selectedFn, window, sampleCount, smartAsymptote]);

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §1.4 (s. 29)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Kayıp Yüzeyi (Loss Surface) & Model Hata Ayıklama'
              : 'BRIDGE: Loss Surface & Model Debugging'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '1.4 Bilgisayar ve Hesap Makineleri ile Grafik Çizimi'
            : '1.4 Graphing with Software and Calculators'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Görüntüleme pencereleri, örnekleme yapay olguları (aliasing), rasyonel asimptot yanılsamaları ve modern yapay zekâ kayıp yüzeyi görselleştirme ilkeleri.'
            : 'Viewing windows, sampling artifacts (aliasing), misleading asymptotes, and neural loss landscape visualization principles.'}
        </p>
      </header>

      {/* Main Studio Grid */}
      <div
        className="fn-workspace-grid"
        role="region"
        aria-label={isTr ? 'Grafik Çizim Çalışma Alanı' : 'Graphing Workspace'}
      >
        <ViewingWindowStudio
          selectedFn={selectedFn}
          window={window}
          sampleCount={sampleCount}
          smartAsymptote={smartAsymptote}
          showSampleDots={showSampleDots}
          isAliased={samplingResult.isAliased}
          onChangeFn={handleSelectFn}
          onChangeWindow={setWindow}
          onChangeSampleCount={setSampleCount}
          onToggleSmartAsymptote={setSmartAsymptote}
          onToggleShowDots={setShowSampleDots}
          locale={locale}
        />
        <InteractiveGraphPlotter
          fnId={selectedFn}
          window={window}
          samplingResult={samplingResult}
          showDots={showSampleDots}
          locale={locale}
        />
      </div>

      {/* 15-Layer Lesson Architecture */}
      <GraphingLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <GraphingCodeTabs locale={locale} />

      {/* Footer attribution & disclaimer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
