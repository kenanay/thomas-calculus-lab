'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { CrossSectionVolumeStudio } from './cross-section-volume-studio';
import { VolumetricAiBridgeCard } from './volumetric-ai-bridge-card';
import { CrossSectionVolumeLesson } from './cross-section-volume-lesson';
import { VolumeCodeTabs } from './volume-code-tabs';

type CrossSectionVolumeLabProps = Readonly<{
  locale: string;
}>;

export function CrossSectionVolumeLab({ locale }: CrossSectionVolumeLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §6.1 (s. 365–375)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: BT/MRI Dilimleme & NeRF'
              : 'BRIDGE: CT/MRI Slicing & NeRF'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '6.1 Kesitlerle Hacim Hesabı'
            : '6.1 Volumes Using Cross-Sections'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Cavalieri İlkesi, genel dilimleme yöntemi (V = ∫ A(x) dx), dönel katı cisimlerde Disk Yöntemi (V = π ∫ [R(x)]² dx), içi delikli dönel katı cisimlerde Halka (Washer) Yöntemi (V = π ∫ ([R(x)]² - [r(x)]²) dx), tabanı dairesel ve kesitleri kare/üçgen olan dönel olmayan katılar, y-eksenine göre dilimleme (dy) ve modern yapay zekâda medikal BT/MRI voksel dilimleme ile NeRF ışın yoğunluk integrasyonu.'
            : "Cavalieri's Principle, general slicing method (V = ∫ A(x) dx), solids of revolution via the Disk Method (V = π ∫ [R(x)]² dx), hollow solids via the Washer Method (V = π ∫ ([R(x)]² - [r(x)]²) dx), non-rotational solids with geometric cross-sections, dy-slicing, and modern AI medical CT/MRI voxel integration & NeRF volumetric radiance rendering."}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Kesitlerle Hacim Hesabı Çalışma Alanı' : 'Volumes Using Cross-Sections Workspace'}
      >
        <CrossSectionVolumeStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <VolumetricAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <CrossSectionVolumeLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <VolumeCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
