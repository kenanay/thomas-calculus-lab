'use client';

import React from 'react';
import {TopicFooter} from '../common/topic-footer';
import {AutodiffDualNumberBridgeCard} from './autodiff-dual-number-bridge-card';
import {DerivativeFunctionCodeTabs} from './derivative-function-code-tabs';
import {DerivativeFunctionLesson} from './derivative-function-lesson';
import {DerivativeFunctionStudio} from './derivative-function-studio';

type DerivativeFunctionLabProps = Readonly<{
  locale: string;
}>;

export function DerivativeFunctionLab({locale}: DerivativeFunctionLabProps) {
  const isTr = locale === 'tr';

  return (
    <main id="main-content" tabIndex={-1} className="function-lab-layout">
      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-meta-bar">
          <span className="source-tag">Thomas’ Calculus 13e §3.2 (s. 128)</span>
          <span className="source-tag bridge-tag">
            {isTr
              ? 'KÖPRÜ: Dual Sayılar & İleri Yönlü Autodiff (PyTorch/JAX)'
              : 'BRIDGE: Dual Numbers & Forward Autodiff (PyTorch/JAX)'}
          </span>
        </div>
        <h1 className="topic-title">
          {isTr
            ? '3.2 Bir Fonksiyon Olarak Türev'
            : '3.2 The Derivative as a Function'}
        </h1>
        <p className="topic-desc">
          {isTr
            ? 'Türev yalnızca tek bir x noktasındaki sayısal eğim değildir; tanım kümesindeki her noktayı o noktadaki anlık değişim oranına eşleyen bağımsız bir yeni fonksiyondur: f\'(x). Üst grafikteki teğet eğiminin alt panelde türev fonksiyonu eğrisini nasıl adım adım çizdiğini (derivative tracing) ve modern yapay zekânın autodiff mantığını keşfedin.'
            : 'The derivative is not merely a static numeric slope at one point; it is a full-fledged derived mapping f\'(x) relating every domain point to its instantaneous rate of change. Discover how the tangent slope traces the derivative curve step-by-step and powers modern AI automatic differentiation.'}
        </p>
      </header>

      {/* Primary Workspace: Studio with synchronized dual graph */}
      <section
        className="fn-workspace-single"
        aria-label={isTr ? 'Türev Fonksiyonu Çalışma Alanı' : 'Derivative as Function Workspace'}
      >
        <DerivativeFunctionStudio locale={locale} />
      </section>

      {/* AI Bridge Card */}
      <AutodiffDualNumberBridgeCard locale={locale} />

      {/* 15-Layer Pedagogical Lesson */}
      <DerivativeFunctionLesson locale={locale} />

      {/* Polyglot Code Tabs */}
      <DerivativeFunctionCodeTabs locale={locale} />

      {/* Footer */}
      <TopicFooter locale={locale} />
    </main>
  );
}
