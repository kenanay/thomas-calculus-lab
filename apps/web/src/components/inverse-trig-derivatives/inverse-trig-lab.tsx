'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { InverseTrigCodeTabs } from './inverse-trig-code-tabs';
import { InverseTrigLesson } from './inverse-trig-lesson';
import { RobotLocalizationAtan2BridgeCard } from './robot-localization-atan2-bridge-card';
import { InverseTrigStudio } from './inverse-trig-studio';

type InverseTrigLabProps = Readonly<{
  locale: string;
}>;

export function InverseTrigLab({ locale }: InverseTrigLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §3.9 (s. 187–193)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Robotik Lokalizasyon & atan2 Jacobian'
              : 'BRIDGE: Robot Localization & atan2 Jacobian'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '3.9 Ters Trigonometrik Fonksiyonlar (Inverse Trigonometric Functions)'
            : '3.9 Inverse Trigonometric Functions'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Trigonometrik fonksiyonların esas değer aralıklarına kısıtlanarak terslerinin nasıl türetildiğini keşfedin. Dik üçgen geometrisi ve kapalı türevle arcsin, arccos, arctan ve arcsec analitik türevlerini inceleyin. Otonom robotlarda LiDAR işaretçilerinden yönelim açısı kestirimini (atan2) ve Genişletilmiş Kalman Filtresi (EKF) Jacobian duyarlılık matrisini modelleyin.'
            : 'Discover how trigonometric functions are inverted via restricted principal intervals. Explore analytical derivatives for arcsin, arccos, arctan, and arcsec using right-triangle geometry and implicit differentiation. Bridge into robotics to simulate heading angle recovery (atan2) and Extended Kalman Filter (EKF) Jacobian sensitivity matrices.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Ters Trigonometri Çalışma Alanı' : 'Inverse Trigonometric Workspace'}
      >
        <InverseTrigStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <RobotLocalizationAtan2BridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <InverseTrigLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <InverseTrigCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
