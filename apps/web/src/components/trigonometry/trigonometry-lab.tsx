'use client';

import {useMemo, useState} from 'react';
import type {AngleMode} from '@calculus/math-core';
import {evaluateUnitCircle} from '@calculus/math-core';

import {TopicFooter} from '@/components/common/topic-footer';
import {TrigonometryCodeTabs} from './trigonometry-code-tabs';
import {TrigonometryLesson} from './trigonometry-lesson';
import {UnitCircle} from './unit-circle';
import {WaveGraph} from './wave-graph';

type TrigonometryLabProps = Readonly<{
  locale: string;
}>;

export function TrigonometryLab({locale}: TrigonometryLabProps) {
  const isTr = locale === 'tr';

  const [thetaRad, setThetaRad] = useState<number>(Math.PI / 3); // 60 degrees default
  const [angleMode, setAngleMode] = useState<AngleMode>('radians');

  // Pure math evaluation
  const unitCircleState = useMemo(() => {
    const res = evaluateUnitCircle(thetaRad);
    if (!res.ok) {
      return {
        thetaRadians: thetaRad,
        thetaDegrees: (thetaRad * 180) / Math.PI,
        cos: 1,
        sin: 0,
        tan: 0,
        sec: 1,
        csc: null,
        cot: null,
        isTanDefined: true,
        pythagoreanSum: 1,
        quadrant: 1 as const,
        circlePoint: {x: 1, y: 0}
      };
    }
    return res.value;
  }, [thetaRad]);

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §1.3 (s. 21)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Transformer Konumsal Kodlama (Positional Encoding)'
              : 'BRIDGE: Transformer Positional Encoding'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '1.3 Trigonometrik Fonksiyonlar (Trigonometric Functions)'
            : '1.3 Trigonometric Functions'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Birim çember, radyan/derece dönüşümleri, dönen yarıçap vektörü, eşzamanlı sinüs/kosinüs/tanjant dalgaları, Pisagor özdeşliği ve modern yapay zekâdaki Transformer konum kodlaması.'
            : 'Unit circle, radian/degree conversions, rotating radius vector, concurrent sine/cosine/tangent waves, the Pythagorean identity, and modern Transformer positional encodings.'}
        </p>
      </header>

      {/* Main Interactive Studio Grid */}
      <div className="fn-workspace-grid" role="region" aria-label={isTr ? 'Trigonometri Çalışma Alanı' : 'Trigonometry Workspace'}>
        <UnitCircle
          state={unitCircleState}
          mode={angleMode}
          onAngleChange={setThetaRad}
          onModeToggle={setAngleMode}
          locale={locale}
        />
        <WaveGraph
          theta={thetaRad}
          onSelectTheta={setThetaRad}
          locale={locale}
        />
      </div>

      {/* 15-Layer Lesson Architecture */}
      <TrigonometryLesson locale={locale} />

      {/* Polyglot Code Implementations */}
      <TrigonometryCodeTabs locale={locale} />

      {/* Footer attribution & disclaimer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
