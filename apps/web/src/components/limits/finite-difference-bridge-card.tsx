'use client';

import React, {useState} from 'react';
import type {RatesCurveId} from '@calculus/math-core';
import {computeFiniteDifferences} from '@calculus/math-core';

type FiniteDifferenceBridgeCardProps = Readonly<{
  selectedCurve: RatesCurveId;
  x0: number;
  locale: string;
}>;

const H_PRESETS = [
  {label: 'h = 0.1', value: 0.1},
  {label: 'h = 0.01', value: 0.01},
  {label: 'h = 10⁻⁴ (Optimal)', value: 1e-4},
  {label: 'h = 10⁻⁸ (PyTorch gradcheck)', value: 1e-8},
  {label: 'h = 10⁻¹⁵ (Catastrophic Cancellation)', value: 1e-15}
];

export function FiniteDifferenceBridgeCard({
  selectedCurve,
  x0,
  locale
}: FiniteDifferenceBridgeCardProps) {
  const isTr = locale === 'tr';
  const [hStep, setHStep] = useState<number>(1e-4);

  const fdResult = computeFiniteDifferences(selectedCurve, x0, hStep);

  return (
    <section className="viewing-studio-panel" aria-labelledby="fd-bridge-title">
      <div className="panel-header">
        <div>
          <span className="source-tag bridge-tag" style={{display: 'inline-block', marginBottom: '4px'}}>
            {isTr ? 'YAPAY ZEKÂ KÖPRÜSÜ · SAYISAL TÜREV' : 'AI BRIDGE · NUMERICAL GRADIENTS'}
          </span>
          <h2 id="fd-bridge-title" className="panel-title">
            {isTr
              ? '🤖 Sayısal Gradyan, Merkezi Fark ve Catastrophic Cancellation'
              : '🤖 Numerical Gradients, Central Differences & Catastrophic Cancellation'}
          </h2>
        </div>
        <span className="formula-badge">
          Central: [f(x+h) - f(x-h)] / (2h) ~ O(h²)
        </span>
      </div>

      <p className="insight-body" style={{margin: 0}}>
        {isTr
          ? 'Derin öğrenme kütüphanelerinde (PyTorch, TensorFlow) otomatik türev (Autograd) motorlarının doğruluğunu test etmek için "gradcheck" kullanılır. Analitik türev yerine sonlu farklar hesaplanır. Ancak h sonsuza kadar küçültülemez! h çok büyükse kesme hatası (truncation error), h < 10⁻¹⁴ olduğunda ise iki neredeyse eşit float64 sayısının birbirinden çıkarılmasıyla oluşan katastrofik iptal hatası (catastrophic cancellation) sayısal türevi çökertir.'
          : 'Deep learning frameworks (PyTorch, TensorFlow) employ "gradcheck" to verify automatic differentiation (Autograd) correctness via finite differences. However, h cannot be arbitrarily small! Large h causes truncation error, while h < 10⁻¹⁴ causes catastrophic cancellation in 64-bit floating point arithmetic.'}
      </p>

      {/* Preset Buttons for h */}
      <div className="sampling-control-group">
        <span className="control-label">
          {isTr ? 'Sayısal Adım Büyüklüğü (h Seçimi):' : 'Numerical Step Size (Choose h):'}
        </span>
        <div className="presets-list" role="group" aria-label={isTr ? 'h adımları' : 'h steps'}>
          {H_PRESETS.map((preset) => {
            const isSelected = hStep === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                className={`scenario-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setHStep(preset.value)}
                aria-pressed={isSelected}
              >
                <strong>{preset.label}</strong>
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Grid */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px'}}>
        {/* Forward Difference */}
        <div className="callout-box" style={{margin: 0, padding: '14px'}}>
          <div style={{fontSize: '11px', color: '#8b949e', textTransform: 'uppercase'}}>
            {isTr ? 'İleri Fark (Forward Diff O(h)):' : 'Forward Difference (O(h)):'}
          </div>
          <div
            id="fd-forward-value"
            style={{fontSize: '20px', fontWeight: 'bold', fontFamily: 'monospace', color: '#38bdf8', marginTop: '4px'}}
          >
            {fdResult.forwardSlope.toFixed(6)}
          </div>
          <div style={{fontSize: '12px', color: '#c9d1d9', marginTop: '2px'}}>
            {isTr ? 'Hata: ' : 'Error: '}{fdResult.forwardError.toExponential(4)}
          </div>
        </div>

        {/* Central Difference */}
        <div className="callout-box" style={{margin: 0, padding: '14px'}}>
          <div style={{fontSize: '11px', color: '#8b949e', textTransform: 'uppercase'}}>
            {isTr ? 'Merkezi Fark (Central Diff O(h²)):' : 'Central Difference (O(h²)):'}
          </div>
          <div
            id="fd-central-value"
            style={{fontSize: '20px', fontWeight: 'bold', fontFamily: 'monospace', color: '#10b981', marginTop: '4px'}}
          >
            {fdResult.centralSlope.toFixed(6)}
          </div>
          <div style={{fontSize: '12px', color: '#10b981', marginTop: '2px'}}>
            {isTr ? 'Hata: ' : 'Error: '}{fdResult.centralError.toExponential(4)}
          </div>
        </div>

        {/* Exact Analytic Derivative */}
        <div className="callout-box" style={{margin: 0, padding: '14px'}}>
          <div style={{fontSize: '11px', color: '#8b949e', textTransform: 'uppercase'}}>
            {isTr ? 'Kesin Analitik Teğet (Limit):' : 'Exact Analytic Slope (Limit):'}
          </div>
          <div
            id="fd-exact-value"
            style={{fontSize: '20px', fontWeight: 'bold', fontFamily: 'monospace', color: '#f59e0b', marginTop: '4px'}}
          >
            {fdResult.analyticSlope.toFixed(6)}
          </div>
          <div style={{fontSize: '12px', color: '#c9d1d9', marginTop: '2px'}}>
            f&apos;({x0.toFixed(2)})
          </div>
        </div>
      </div>

      {/* Warning or Status */}
      <div
        id="fd-cancellation-warning"
        style={{
          padding: '12px 14px',
          borderRadius: '6px',
          background: fdResult.isCatastrophicCancellation ? 'rgba(244, 63, 94, 0.15)' : 'rgba(16, 185, 129, 0.1)',
          border: `1px solid ${fdResult.isCatastrophicCancellation ? '#f43f5e' : '#10b981'}`,
          color: fdResult.isCatastrophicCancellation ? '#fb7185' : '#34d399',
          fontSize: '13px',
          lineHeight: '1.5'
        }}
      >
        {isTr ? fdResult.explanationTr : fdResult.explanationEn}
      </div>
    </section>
  );
}
