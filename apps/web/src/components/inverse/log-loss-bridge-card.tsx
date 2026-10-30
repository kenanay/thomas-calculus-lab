'use client';

import React from 'react';
import {computeBinaryCrossEntropy} from '@calculus/math-core';

type LogLossBridgeCardProps = Readonly<{
  trueLabel: 0 | 1;
  predictedProb: number;
  onChangeLabel: (label: 0 | 1) => void;
  onChangeProb: (prob: number) => void;
  locale: string;
}>;

export function LogLossBridgeCard({
  trueLabel,
  predictedProb,
  onChangeLabel,
  onChangeProb,
  locale
}: LogLossBridgeCardProps) {
  const isTr = locale === 'tr';
  const bceResult = computeBinaryCrossEntropy(trueLabel, predictedProb);

  // Generate 20 points for loss curve
  const curvePoints: Array<{p: number; loss: number}> = [];
  for (let i = 1; i <= 99; i += 5) {
    const pVal = i / 100;
    const lossVal = computeBinaryCrossEntropy(trueLabel, pVal).loss;
    curvePoints.push({p: pVal, loss: Math.min(5, lossVal)});
  }

  return (
    <section className="viewing-studio-panel" aria-labelledby="log-loss-title">
      <div className="panel-header">
        <div>
          <span className="source-tag bridge-tag" style={{display: 'inline-block', marginBottom: '4px'}}>
            {isTr ? 'YAPAY ZEKÂ KÖPRÜSÜ · KAYIP FONKSİYONU' : 'AI BRIDGE · LOSS FUNCTION'}
          </span>
          <h2 id="log-loss-title" className="panel-title">
            {isTr
              ? '🤖 Doğal Logaritma ve Binary Cross-Entropy (Log Loss)'
              : '🤖 Natural Logarithm & Binary Cross-Entropy (Log Loss)'}
          </h2>
        </div>
        <span className="formula-badge">
          L(y, p) = - [y · ln(p) + (1 - y) · ln(1 - p)]
        </span>
      </div>

      <p className="insight-body" style={{margin: 0}}>
        {isTr
          ? 'Neden tüm makine öğrenimi modelleri ham olasılıkları değil de logaritmayı (ln) kullanır? Bağımsız olayların ortak olasılığı çarpılır (P = ∏ pᵢ). Binlerce olasılık çarpıldığında sayı sıfıra düşüp float altı-taşma (underflow) yaratır. Doğal logaritma çarpımı toplama çevirir: ln(∏ pᵢ) = ∑ ln(pᵢ).'
          : 'Why do machine learning algorithms optimize log-likelihood instead of raw probabilities? Multiplying thousands of probabilities causes floating-point underflow (P = ∏ pᵢ → 0). The natural logarithm converts products into sums: ln(∏ pᵢ) = ∑ ln(pᵢ).'}
      </p>

      {/* Interactive Controls */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px'}}>
        {/* True Label Selector */}
        <div className="sampling-control-group">
          <span className="control-label">
            {isTr ? 'Gerçek Hedef Etiket (Ground Truth y):' : 'True Target Label (y):'}
          </span>
          <div className="presets-list" role="group" aria-label={isTr ? 'Hedef etiket' : 'Target label'}>
            <button
              type="button"
              className={`scenario-btn ${trueLabel === 1 ? 'active' : ''}`}
              onClick={() => onChangeLabel(1)}
              aria-pressed={trueLabel === 1}
            >
              <strong>y = 1</strong>
              <span>{isTr ? 'Pozitif Sınıf (Kedi)' : 'Positive Class'}</span>
            </button>
            <button
              type="button"
              className={`scenario-btn ${trueLabel === 0 ? 'active' : ''}`}
              onClick={() => onChangeLabel(0)}
              aria-pressed={trueLabel === 0}
            >
              <strong>y = 0</strong>
              <span>{isTr ? 'Negatif Sınıf (Değil)' : 'Negative Class'}</span>
            </button>
          </div>
        </div>

        {/* Predicted Probability Slider */}
        <div className="sampling-control-group">
          <div className="control-label-row">
            <label htmlFor="bce-prob-slider" className="control-label">
              {isTr ? 'Model Tahmin Olasılığı (p):' : 'Model Predicted Probability (p):'}
            </label>
            <span className="sample-badge" id="bce-prob-badge">
              p = {predictedProb.toFixed(2)} ({(predictedProb * 100).toFixed(0)}%)
            </span>
          </div>
          <input
            id="bce-prob-slider"
            type="range"
            min="0.01"
            max="0.99"
            step="0.01"
            value={predictedProb}
            onChange={(e) => onChangeProb(parseFloat(e.target.value))}
            className="slider-range"
            aria-label={isTr ? 'Tahmin olasılığı sürgüsü' : 'Probability slider'}
          />
        </div>
      </div>

      {/* Loss Calculation Metric Display */}
      <div className="callout-box" style={{margin: '0', padding: '16px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px'}}>
          <div>
            <div style={{fontSize: '12px', color: '#8b949e', textTransform: 'uppercase', letterSpacing: '0.05em'}}>
              {isTr ? 'Log-Loss Ceza Değeri:' : 'Log-Loss Penalty Value:'}
            </div>
            <div id="bce-loss-value" style={{fontSize: '24px', fontWeight: 'bold', fontFamily: 'monospace', color: bceResult.loss > 2.0 ? '#f43f5e' : '#10b981', marginTop: '2px'}}>
              {bceResult.loss.toFixed(4)}
            </div>
          </div>
          <div style={{fontFamily: 'monospace', fontSize: '13px', color: '#c9d1d9'}}>
            <code>{bceResult.penaltyBreakdown}</code>
          </div>
        </div>
      </div>

      {/* Mini Visual Bar / Curve */}
      <div style={{display: 'flex', flexDirection: 'column', gap: '6px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#8b949e'}}>
          <span>{trueLabel === 1 ? 'p → 0 (Ağır Ceza / ∞)' : 'p → 0 (Kayıp = 0)'}</span>
          <span>{trueLabel === 1 ? 'p → 1 (Kayıp = 0)' : 'p → 1 (Ağır Ceza / ∞)'}</span>
        </div>
        <div style={{height: '10px', borderRadius: '5px', background: 'rgba(255, 255, 255, 0.08)', overflow: 'hidden'}}>
          <div
            style={{
              width: `${Math.min(100, (bceResult.loss / 4) * 100)}%`,
              height: '100%',
              background: bceResult.loss > 2.0 ? '#f43f5e' : bceResult.loss > 0.7 ? '#f59e0b' : '#10b981',
              borderRadius: '5px',
              transition: 'width 0.2s ease'
            }}
          />
        </div>
      </div>
    </section>
  );
}
