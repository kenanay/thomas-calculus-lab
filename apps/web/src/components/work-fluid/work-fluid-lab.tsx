'use client';

import React from 'react';
import { TopicFooter } from '../common/topic-footer';
import { WorkFluidStudio } from './work-fluid-studio';
import { WorkFluidAiBridgeCard } from './work-fluid-ai-bridge-card';
import { WorkFluidLesson } from './work-fluid-lesson';
import { WorkFluidCodeTabs } from './work-fluid-code-tabs';

type WorkFluidLabProps = Readonly<{
  locale: string;
}>;

export function WorkFluidLab({ locale }: WorkFluidLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">{"Thomas’ Calculus 13e §6.5 (s. 395–404)"}</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Physics-Informed Neural Networks (PINNs) & İş-Enerji Korunumu'
              : 'BRIDGE: Physics-Informed Neural Networks (PINNs) & Work-Energy Conservation'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '6.5 İş ve Akışkan Kuvvetleri'
            : '6.5 Work and Fluid Forces'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Değişken kuvvetin yaptığı mekanik iş integrali (W = ∫ F(x) dx), Hooke yasası ve yay uzama işi, tank boşaltma ve sıvı katmanlarının yerçekimine karşı taşınma integrali, dikey baraj plakalarında hidrostatik basınç ve sıvı kuvveti (F = ∫ ρ g y w(y) dy), ağır asılı kablo çekme dinamiği ve PINNs ile Hamiltonyen enerji korunumu simülasyonları.'
            : 'Mechanical work done by a variable force (W = ∫ F(x) dx), Hooke\'s law spring mechanics, tank pumping and liquid layer elevation against gravity, hydrostatic pressure and fluid force on vertical plates (F = ∫ ρ g y w(y) dy), hanging cable hauling, and Hamiltonian energy conservation in Physics-Informed Neural Networks (PINNs).'}
        </p>
      </header>

      {/* Primary Workspace: Interactive Studio */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'İş ve Akışkan Kuvvetleri Çalışma Alanı' : 'Work and Fluid Forces Workspace'}
      >
        <WorkFluidStudio locale={locale as 'tr' | 'en'} />
      </section>

      {/* AI Bridge Card */}
      <WorkFluidAiBridgeCard locale={locale as 'tr' | 'en'} />

      {/* 15-Layer Pedagogical Lesson */}
      <WorkFluidLesson locale={locale as 'tr' | 'en'} />

      {/* Polyglot Code Tabs */}
      <WorkFluidCodeTabs locale={locale as 'tr' | 'en'} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
