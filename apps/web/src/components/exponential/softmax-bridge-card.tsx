'use client';

import React from 'react';
import type {SoftmaxResult} from '@calculus/math-core';

type SoftmaxBridgeCardProps = Readonly<{
  softmaxResult: SoftmaxResult;
  temperature: number;
  logits: readonly [number, number, number];
  onChangeLogit: (index: number, val: number) => void;
  onChangeTemperature: (temp: number) => void;
  onSetPreset: (logits: readonly [number, number, number]) => void;
  locale: string;
}>;

const CLASS_NAMES = ['Kedi (Cat)', 'Köpek (Dog)', 'Kuş (Bird)'];
const CLASS_NAMES_EN = ['Cat', 'Dog', 'Bird'];
const COLORS = ['#38bdf8', '#10b981', '#f59e0b'];

export function SoftmaxBridgeCard({
  softmaxResult,
  temperature,
  logits,
  onChangeLogit,
  onChangeTemperature,
  onSetPreset,
  locale
}: SoftmaxBridgeCardProps) {
  const isTr = locale === 'tr';

  return (
    <section className="viewing-studio-panel" aria-labelledby="softmax-bridge-title">
      <div className="panel-header">
        <div>
          <span className="source-tag bridge-tag" style={{display: 'inline-block', marginBottom: '4px'}}>
            {isTr ? 'YAPAY ZEKÂ KÖPRÜSÜ · DERİN ÖĞRENME' : 'AI BRIDGE · DEEP LEARNING'}
          </span>
          <h2 id="softmax-bridge-title" className="panel-title">
            {isTr ? '🤖 Softmax Olasılık Dağılımı ve Doğal Üstel Taban' : '🤖 Softmax Probability Distribution & Natural Base'}
          </h2>
        </div>
        <span className="formula-badge">
          σ(z)ᵢ = exp(zᵢ / T) / ∑ exp(zⱼ / T)
        </span>
      </div>

      <p className="insight-body" style={{margin: 0}}>
        {isTr
          ? 'Modern büyük dil modelleri (LLM) ve sınıflandırıcılar ham model çıktılarını (logit) doğal üstel fonksiyon eᶻ yardımıyla pozitif ağırlıklara dönüştürür ve normalize ederek bir olasılık dağılımı elde eder.'
          : 'Modern LLMs and neural classifiers convert raw network outputs (logits) into positive values using natural exponential eᶻ, then normalize them into a valid probability distribution.'}
      </p>

      {/* Preset logit scenarios */}
      <div className="presets-section">
        <span className="control-label">{isTr ? 'Logit Senaryoları:' : 'Logit Scenarios:'}</span>
        <div className="presets-list" role="group" aria-label={isTr ? 'Logit senaryoları' : 'Logit scenarios'}>
          <button
            type="button"
            className="scenario-btn"
            onClick={() => onSetPreset([2.5, 1.0, 0.2])}
          >
            <strong>{isTr ? 'Belirgin Sınıf' : 'Clear Favorite'}</strong>
            <span>[2.5, 1.0, 0.2]</span>
          </button>
          <button
            type="button"
            className="scenario-btn"
            onClick={() => onSetPreset([1.5, 1.5, 1.5])}
          >
            <strong>{isTr ? 'Eşit Dağılım' : 'Uniform / Equi'}</strong>
            <span>[1.5, 1.5, 1.5]</span>
          </button>
          <button
            type="button"
            className="scenario-btn"
            onClick={() => onSetPreset([800, 802, 798])}
          >
            <strong style={{color: '#f59e0b'}}>{isTr ? '⚠️ Aşırı Taşma (z > 700)' : '⚠️ Overflow Test'}</strong>
            <span>[800, 802, 798]</span>
          </button>
        </div>
      </div>

      {/* Logits Inputs */}
      <div className="window-inputs-grid" style={{gridTemplateColumns: 'repeat(3, 1fr)'}}>
        {logits.map((val, idx) => (
          <div key={`logit-${idx}`} className="input-field">
            <label htmlFor={`logit-input-${idx}`}>
              {isTr ? CLASS_NAMES[idx] : CLASS_NAMES_EN[idx]} (z{idx + 1}):
            </label>
            <input
              id={`logit-input-${idx}`}
              type="number"
              step="0.5"
              value={val}
              onChange={(e) => onChangeLogit(idx, parseFloat(e.target.value) || 0)}
            />
          </div>
        ))}
      </div>

      {/* Temperature Slider */}
      <div className="sampling-control-group">
        <div className="control-label-row">
          <label htmlFor="temp-slider" className="control-label">
            {isTr ? 'Sıcaklık Parametresi (Temperature T):' : 'Temperature Parameter (T):'}
          </label>
          <span className="sample-badge" id="temp-badge">
            T = {temperature.toFixed(2)}
          </span>
        </div>
        <input
          id="temp-slider"
          type="range"
          min="0.1"
          max="3.0"
          step="0.05"
          value={temperature}
          onChange={(e) => onChangeTemperature(parseFloat(e.target.value))}
          className="slider-range"
          aria-label={isTr ? 'Sıcaklık sürgüsü' : 'Temperature slider'}
        />
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#8b949e'}}>
          <span>{isTr ? '← Düşük T: Keskin (Argmax / Kararlı)' : '← Low T: Sharp (Argmax)'}</span>
          <span>{isTr ? 'Yüksek T: Düzgün (Yaratıcı / Entropik) →' : 'High T: Uniform (Creative) →'}</span>
        </div>
      </div>

      {/* Probability Bars Output */}
      <div style={{display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px'}}>
        {softmaxResult.probabilities.map((prob, idx) => {
          const pct = (prob * 100).toFixed(1);
          return (
            <div key={`prob-bar-${idx}`} style={{display: 'flex', flexDirection: 'column', gap: '4px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#c9d1d9'}}>
                <span style={{fontWeight: 600}}>
                  {isTr ? CLASS_NAMES[idx] : CLASS_NAMES_EN[idx]}
                </span>
                <span style={{fontFamily: 'monospace', fontWeight: 'bold', color: COLORS[idx]}}>
                  {pct}% ({prob.toFixed(4)})
                </span>
              </div>
              <div
                style={{
                  height: '14px',
                  borderRadius: '7px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: COLORS[idx],
                    borderRadius: '7px',
                    transition: 'width 0.25s ease'
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Metrics footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '12px',
          fontFamily: 'monospace',
          fontSize: '12px'
        }}
      >
        <div style={{color: '#8b949e'}}>
          {isTr ? 'Olasılıklar Toplamı:' : 'Sum of Probabilities:'}{' '}
          <strong style={{color: '#10b981'}}>{softmaxResult.sumProbabilities.toFixed(4)}</strong>
        </div>
        <div style={{color: '#8b949e'}}>
          {isTr ? 'Shannon Entropisi:' : 'Shannon Entropy:'}{' '}
          <strong style={{color: '#38bdf8'}}>{softmaxResult.entropy.toFixed(3)} nats</strong>
        </div>
        {softmaxResult.overflowProtected && (
          <div className="sample-badge" style={{color: '#10b981', borderColor: '#10b981'}}>
            {isTr ? '✓ Numerik Taşma Koruması Devrede [z - max(z)]' : '✓ Overflow Protection Engaged [z - max(z)]'}
          </div>
        )}
      </div>
    </section>
  );
}
