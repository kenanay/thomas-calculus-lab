'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { MomentumSensitivityBridgeCard } from './momentum-sensitivity-bridge-card';
import { RateOfChangeCodeTabs } from './rate-of-change-code-tabs';
import { RateOfChangeLesson } from './rate-of-change-lesson';
import { RateOfChangeStudio } from './rate-of-change-studio';

type RateOfChangeLabProps = Readonly<{
  locale: string;
}>;

export function RateOfChangeLab({ locale }: RateOfChangeLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §3.4 (s. 146)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: SGD Momentum & Parametre Duyarlılığı'
              : 'BRIDGE: SGD Momentum & Parameter Sensitivity'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '3.4 Değişim Oranı Olarak Türev' : '3.4 The Derivative as a Rate of Change'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Bir hareketlinin hız göstergesi tek bir anda ne ölçer? Konum s(t), hız v(t) = s\'(t), sürat |v(t)| ve ivme a(t) = v\'(t) arasındaki türev hiyerarşisini canlı parçacık ve eşzamanlı grafiklerle keşfedin. Hızlanma ve yavaşlama durumlarının v ve a işaret uyumuna nasıl dayandığını ve yapay zekâ optimizasyonundaki momentum bağlantısını öğrenin.'
            : 'What does a speedometer measure at a single instant? Explore the kinematic derivative hierarchy relating position s(t), velocity v(t) = s\'(t), speed |v(t)|, and acceleration a(t) = v\'(t) with real-time particle dynamics and synchronized graphs. Understand how speeding up and slowing down govern physical trajectories and deep learning momentum.'}
        </p>
      </header>

      {/* Primary Workspace: Synchronized Kinematics Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Kinematik Değişim Oranı Çalışma Alanı' : 'Kinematic Rate of Change Workspace'}
      >
        <RateOfChangeStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <MomentumSensitivityBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <RateOfChangeLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <RateOfChangeCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
