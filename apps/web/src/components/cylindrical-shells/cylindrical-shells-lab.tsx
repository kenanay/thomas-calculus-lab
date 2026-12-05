'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { CylindricalShellsStudio } from './cylindrical-shells-studio';
import { CylindricalAiBridgeCard } from './cylindrical-ai-bridge-card';
import { CylindricalShellsLesson } from './cylindrical-shells-lesson';
import { ShellsCodeTabs } from './shells-code-tabs';

type CylindricalShellsLabProps = Readonly<{
  locale: string;
}>;

export function CylindricalShellsLab({ locale }: CylindricalShellsLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §6.2 (s. 376–383)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: 3D LiDAR Radyal Voksel Izgarası & CUDA'
              : 'BRIDGE: 3D LiDAR Radial Voxel Grid & CUDA'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '6.2 Silindirik Kabuklarla Hacim Hesabı'
            : '6.2 Volumes Using Cylindrical Shells'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Dönme eksenine paralel silindirik kabuklar yöntemi (V = 2π ∫ r(x) h(x) dx), cebirsel kilitlenmeyi (inversion deadlock) aşma, y-ekseni ve x-ekseni etrafında dönme, kaydırılmış eksenler (x = k, y = m), kabuğun düzlemsel dikdörtgen şeride açılması animasyonu ve modern otonom araçlarda 3D LiDAR radyal vokselleştirme ile GPU bellek optimizasyonu.'
            : 'Cylindrical shell integration parallel to the axis of rotation (V = 2π ∫ r(x) h(x) dx), overcoming algebraic inversion deadlock, revolutions about y-axis and x-axis, shifted rotation axes, animated unrolling of cylindrical shells into flat rectangular slabs, and modern 3D LiDAR radial voxelization in autonomous driving.'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Silindirik Kabuklarla Hacim Hesabı Çalışma Alanı' : 'Volumes Using Cylindrical Shells Workspace'}
      >
        <CylindricalShellsStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <CylindricalAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <CylindricalShellsLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <ShellsCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
