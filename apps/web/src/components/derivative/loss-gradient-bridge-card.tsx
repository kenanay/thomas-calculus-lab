'use client';

import React, {useState} from 'react';
import {evaluateSingleParameterLoss} from '@calculus/math-core';

type LossGradientBridgeCardProps = Readonly<{
  locale: string;
}>;

const WEIGHT_PRESETS = [
  {id: 'btn-weight-5_0', label: 'w = 5.0 (Başlangıç/Default)', value: 5.0},
  {id: 'btn-weight-4_0', label: 'w = 4.0', value: 4.0},
  {id: 'btn-weight-3_5', label: 'w = 3.5', value: 3.5},
  {id: 'btn-weight-3_0', label: 'w = 3.0 (Minimum L=1)', value: 3.0},
  {id: 'btn-weight-1_0', label: 'w = 1.0 (Sol taraf)', value: 1.0}
];

const LR_PRESETS = [
  {id: 'btn-lr-0_05', label: 'η = 0.05 (Temkinli/Slow)', value: 0.05},
  {id: 'btn-lr-0_10', label: 'η = 0.10 (Dengeli/Optimal)', value: 0.10},
  {id: 'btn-lr-0_50', label: 'η = 0.50 (Hızlı/Aggressive)', value: 0.50},
  {id: 'btn-lr-1_05', label: 'η = 1.05 (Salınım/Overshoot)', value: 1.05}
];

export function LossGradientBridgeCard({locale}: LossGradientBridgeCardProps) {
  const isTr = locale === 'tr';
  const [weight, setWeight] = useState<number>(5.0);
  const [learningRate, setLearningRate] = useState<number>(0.10);

  const result = evaluateSingleParameterLoss(weight, learningRate);

  return (
    <section className="viewing-studio-panel" aria-labelledby="loss-bridge-title">
      <div className="panel-header">
        <div>
          <span className="source-tag bridge-tag" style={{display: 'inline-block', marginBottom: '4px'}}>
            {isTr ? 'YAPAY ZEKÂ KÖPRÜSÜ · OPTİMİZASYON' : 'AI BRIDGE · OPTIMIZATION'}
          </span>
          <h2 id="loss-bridge-title" className="panel-title">
            {isTr
              ? '🤖 Tek Parametreli Loss Eğimi ve Gradyan İnişi (Gradient Descent)'
              : '🤖 Single-Parameter Loss Gradient & Gradient Descent'}
          </h2>
        </div>
        <span className="formula-badge">
          w_{'{new}'} = w - η · (dL/dw)
        </span>
      </div>

      <p className="insight-body" style={{margin: 0}}>
        {isTr
          ? 'Modern yapay zekâ modellerinin (GPT, ResNet, Diffusion) kalbinde optimizasyon yatar. Modelin hatası bir kayıp fonksiyonuyla L(w) ölçülür. Bir parametredeki anlık değişim oranı—yani o noktadaki türev dL/dw—loss yüzeyinin eğimini verir! Gradyan inişi, ağırlığı eğimin tersi yönünde kaydırarak hatayı azaltır: w_yeni = w - η · L\'(w).'
          : 'At the heart of deep learning models lies optimization. A loss function L(w) quantifies error. The instantaneous rate of change with respect to a weight—its derivative dL/dw at that point—gives the slope of the loss curve. Gradient descent updates weights in the opposite direction of the slope to reduce loss: w_next = w - η · L\'(w).'}
      </p>

      {/* Preset Buttons for Weight */}
      <div className="sampling-control-group">
        <span className="control-label">
          {isTr ? 'Parametre Ağırlığı w Seçimi:' : 'Parameter Weight w:'}
        </span>
        <div className="presets-list" role="group" aria-label={isTr ? 'Ağırlık önayarları' : 'Weight presets'}>
          {WEIGHT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              id={preset.id}
              type="button"
              className={`preset-chip ${Math.abs(weight - preset.value) < 1e-4 ? 'active' : ''}`}
              onClick={() => setWeight(preset.value)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preset Buttons for Learning Rate */}
      <div className="sampling-control-group">
        <span className="control-label">
          {isTr ? 'Öğrenme Oranı η (Learning Rate):' : 'Learning Rate η:'}
        </span>
        <div className="presets-list" role="group" aria-label={isTr ? 'Öğrenme oranı önayarları' : 'Learning rate presets'}>
          {LR_PRESETS.map((preset) => (
            <button
              key={preset.id}
              id={preset.id}
              type="button"
              className={`preset-chip ${Math.abs(learningRate - preset.value) < 1e-4 ? 'active' : ''}`}
              onClick={() => setLearningRate(preset.value)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Sliders */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px'}}>
        <div className="control-card">
          <label htmlFor="input-weight-slider" className="control-label">
            {isTr ? `Ağırlık w: ${weight.toFixed(2)}` : `Weight w: ${weight.toFixed(2)}`}
          </label>
          <input
            id="input-weight-slider"
            type="range"
            min="0"
            max="6"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="control-card">
          <label htmlFor="input-lr-slider" className="control-label">
            {isTr ? `Öğrenme Oranı η: ${learningRate.toFixed(2)}` : `Learning Rate η: ${learningRate.toFixed(2)}`}
          </label>
          <input
            id="input-lr-slider"
            type="range"
            min="0.01"
            max="1.2"
            step="0.01"
            value={learningRate}
            onChange={(e) => setLearningRate(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      {/* Numerical Results Grid */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px'}}>
        <div className="card-numeric">
          <span className="card-label">L(w) = (w - 3)² + 1</span>
          <span id="loss-value-display" className="stat-value" style={{color: '#f8fafc'}}>
            {result.loss.toFixed(4)}
          </span>
          <span className="stat-sub">{isTr ? 'Mevcut Hata' : 'Current Loss'}</span>
        </div>

        <div className="card-numeric">
          <span className="card-label">L&apos;(w) = 2(w - 3)</span>
          <span id="loss-gradient-display" className="stat-value" style={{color: '#38bdf8'}}>
            {result.gradient > 0 ? `+${result.gradient.toFixed(4)}` : result.gradient.toFixed(4)}
          </span>
          <span className="stat-sub">{isTr ? 'Türev (Eğim / Gradyan)' : 'Derivative (Gradient)'}</span>
        </div>

        <div className="card-numeric">
          <span className="card-label">w_{'{yeni}'} = w - η · L&apos;(w)</span>
          <span id="loss-next-weight-display" className="stat-value" style={{color: '#34d399'}}>
            {result.nextWeight.toFixed(4)}
          </span>
          <span className="stat-sub">{isTr ? 'Güncellenen Ağırlık' : 'Updated Weight'}</span>
        </div>

        <div className="card-numeric">
          <span className="card-label">L(w_{'{yeni}'})</span>
          <span id="loss-next-loss-display" className="stat-value" style={{color: result.decreasesLoss ? '#34d399' : '#f43f5e'}}>
            {result.nextLoss.toFixed(4)}
          </span>
          <span
            id="loss-decrease-badge"
            className="sample-badge"
            style={{
              marginTop: '4px',
              borderColor: result.decreasesLoss ? '#34d399' : '#f43f5e',
              color: result.decreasesLoss ? '#34d399' : '#f43f5e',
              background: result.decreasesLoss ? 'rgba(52, 211, 153, 0.1)' : 'rgba(244, 63, 94, 0.1)'
            }}
          >
            {result.decreasesLoss
              ? (isTr ? `✓ Hata azaldı (Δ = ${(result.nextLoss - result.loss).toFixed(4)})` : `✓ Loss decreased (Δ = ${(result.nextLoss - result.loss).toFixed(4)})`)
              : (isTr ? `⚠️ Hata arttı! (Overshoot)` : `⚠️ Loss increased! (Overshoot)`)}
          </span>
        </div>
      </div>
    </section>
  );
}
