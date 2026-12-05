'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { ImplicitCodeTabs } from './implicit-code-tabs';
import { ImplicitLesson } from './implicit-lesson';
import { ImplicitSurfaceLevelSetBridgeCard } from './implicit-surface-level-set-bridge-card';
import { ImplicitDifferentiationStudio } from './implicit-differentiation-studio';

type ImplicitLabProps = Readonly<{
  locale: string;
}>;

export function ImplicitDifferentiationLab({ locale }: ImplicitLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §3.7 (s. 171–177)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: 3B Sinirsel Örtük Yüzeyler & SDF'
              : 'BRIDGE: 3D Neural Implicit Surfaces & SDF'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr ? '3.7 Kapalı Fonksiyon Türevi (Implicit Differentiation)' : '3.7 Implicit Differentiation'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'y değişkenini tek başına bırakmanın imkansız olduğu kapalı eğrilerde (çemberler, Descartes yaprağı, lemniskatlar) diferansiyel almayı keşfedin. Zincir kuralını y terimlerine uygulayarak dy/dx eğimini, teğet ve normal doğrularını dinamik olarak inceleyin. 3B bilgisayarlı görüde ve sinirsel ışın izlemede (NeRF/DeepSDF) seviye kümeleri ve yüzey normali gradyanlarıyla köprü kurun.'
            : 'Differentiate curves where y cannot be solved explicitly (circles, folium of Descartes, lemniscates). Dynamically explore dy/dx, tangent, and normal lines by applying the Chain Rule to y-terms. Bridge implicit level sets and surface normals into modern 3D neural rendering and Signed Distance Fields (NeRF/DeepSDF).'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Implicit Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Kapalı Fonksiyon Türevi Çalışma Alanı' : 'Implicit Differentiation Workspace'}
      >
        <ImplicitDifferentiationStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <ImplicitSurfaceLevelSetBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <ImplicitLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <ImplicitCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
