'use client';

import React from 'react';
import type {CompoundLimitStep, ExponentialBehavior} from '@calculus/math-core';
import {PRESET_BASES} from '@calculus/math-core';

type ExponentialStudioProps = Readonly<{
  base: number;
  behavior: ExponentialBehavior;
  tangentSlope: number;
  showTangent: boolean;
  compoundN: number;
  compoundStep: CompoundLimitStep;
  onChangeBase: (newBase: number) => void;
  onToggleTangent: (show: boolean) => void;
  onChangeCompoundN: (n: number) => void;
  locale: string;
}>;

export function ExponentialStudio({
  base,
  behavior,
  tangentSlope,
  showTangent,
  compoundN,
  compoundStep,
  onChangeBase,
  onToggleTangent,
  onChangeCompoundN,
  locale
}: ExponentialStudioProps) {
  const isTr = locale === 'tr';

  const behaviorColor =
    behavior === 'growth' ? '#10b981' : behavior === 'decay' ? '#f59e0b' : '#64748b';

  return (
    <div className="viewing-studio-panel">
      {/* Header */}
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '🎛️ Üstel Taban ve Dinamik Stüdyosu' : '🎛️ Exponential Base & Dynamics Studio'}
        </h2>
        <span
          id="behavior-badge"
          className="sample-badge"
          style={{
            borderColor: behaviorColor,
            color: behaviorColor,
            background: `${behaviorColor}1a`
          }}
        >
          {behavior === 'growth'
            ? (isTr ? '📈 Büyüme (a > 1)' : '📈 Growth (a > 1)')
            : behavior === 'decay'
              ? (isTr ? '📉 Azalma (0 < a < 1)' : '📉 Decay (0 < a < 1)')
              : (isTr ? '➖ Sabit Doğru (a = 1)' : '➖ Constant Line (a = 1)')}
        </span>
      </div>

      {/* Preset base buttons */}
      <div className="presets-section">
        <span className="control-label">
          {isTr ? 'Standart Taban Senaryoları (Thomas 1.5):' : 'Standard Base Scenarios (Thomas 1.5):'}
        </span>
        <div className="presets-list" role="group" aria-label={isTr ? 'Taban senaryoları' : 'Base scenarios'}>
          {PRESET_BASES.map((preset) => {
            const isMatch = Math.abs(base - preset.value) < 0.005;
            return (
              <button
                key={preset.id}
                type="button"
                className={`scenario-btn ${isMatch ? 'active' : ''}`}
                onClick={() => onChangeBase(preset.value)}
                aria-pressed={isMatch}
              >
                <strong>{preset.id === 'e' ? 'e ≈ 2.718' : `a = ${preset.value}`}</strong>
                <span>{isTr ? preset.labelTr : preset.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Base Slider & Input */}
      <div className="sampling-control-group">
        <div className="control-label-row">
          <label htmlFor="base-slider" className="control-label">
            {isTr ? 'Taban Değeri (a):' : 'Base Value (a):'}
          </label>
          <span className="sample-badge" id="base-value-badge">
            a = {base.toFixed(3)}
          </span>
        </div>
        <input
          id="base-slider"
          type="range"
          min="0.1"
          max="6.0"
          step="0.05"
          value={base}
          onChange={(e) => onChangeBase(parseFloat(e.target.value))}
          className="slider-range"
          aria-label={isTr ? 'Taban a sürgüsü' : 'Base a slider'}
        />
      </div>

      {/* Pivot and Tangent info */}
      <div className="callout-box" style={{margin: '0', padding: '14px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px'}}>
          <div>
            <strong style={{color: '#f0f6fc', fontSize: '13px'}}>
              {isTr ? 'Sabit Kesişim Noktası:' : 'Fixed Intercept:'}
            </strong>{' '}
            <span style={{fontFamily: 'monospace', color: '#38bdf8', fontWeight: 'bold'}}>(0, 1)</span>
            <span style={{fontSize: '12px', color: '#8b949e', marginLeft: '6px'}}>
              ({isTr ? 'tüm a > 0 için a⁰ = 1' : 'for all a > 0, a⁰ = 1'})
            </span>
          </div>
          <div>
            <strong style={{color: '#f0f6fc', fontSize: '13px'}}>
              {isTr ? 'x=0 Teğet Eğimi:' : 'Tangent Slope at x=0:'}
            </strong>{' '}
            <span
              style={{
                fontFamily: 'monospace',
                fontWeight: 'bold',
                color: Math.abs(tangentSlope - 1.0) < 0.05 ? '#10b981' : '#38bdf8'
              }}
              id="tangent-slope-display"
            >
              m = {tangentSlope.toFixed(4)}
            </span>
            {Math.abs(base - Math.E) < 0.01 && (
              <span className="sample-badge" style={{marginLeft: '6px', fontSize: '11px', color: '#10b981'}}>
                {isTr ? '★ Doğal Taban (Eğim = 1.000)' : '★ Natural Base (Slope = 1.000)'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Tangent Line Toggle */}
      <div className="toggles-row">
        <button
          type="button"
          className={`toggle-option-btn ${showTangent ? 'active' : ''}`}
          onClick={() => onToggleTangent(!showTangent)}
          aria-pressed={showTangent}
        >
          <span className="toggle-indicator" />
          <span>
            {showTangent
              ? (isTr ? '✓ x=0 Teğet Doğrusunu Gizle' : '✓ Hide Tangent at x=0')
              : (isTr ? 'Teğet Doğrusunu Göster (y = mx + 1)' : 'Show Tangent Line (y = mx + 1)')}
          </span>
        </button>
      </div>

      {/* Compound interest / e limit step simulator */}
      <div className="presets-section" style={{borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px'}}>
        <div className="control-label-row">
          <label htmlFor="compound-slider" className="control-label">
            {isTr ? 'Bileşik Büyüme Limiti (1 + 1/n)ⁿ → e:' : 'Compound Limit (1 + 1/n)ⁿ → e:'}
          </label>
          <span className="sample-badge" id="compound-n-badge">
            n = {compoundN}
          </span>
        </div>
        <input
          id="compound-slider"
          type="range"
          min="1"
          max="2000"
          step="5"
          value={compoundN}
          onChange={(e) => onChangeCompoundN(parseInt(e.target.value, 10))}
          className="slider-range"
          aria-label={isTr ? 'Bileşik n adımı sürgüsü' : 'Compound step slider'}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'monospace',
            fontSize: '12px',
            color: '#c9d1d9',
            marginTop: '4px'
          }}
        >
          <span>
            (1 + 1/{compoundN})<sup>{compoundN}</sup> ={' '}
            <strong id="compound-approx-value" style={{color: '#38bdf8'}}>{compoundStep.approximation.toFixed(6)}</strong>
          </span>
          <span style={{color: '#8b949e'}}>
            {isTr ? 'Fark |e - Yaklaşım|:' : 'Error |e - Appx|:'}{' '}
            <span style={{color: '#f59e0b'}}>{compoundStep.error.toExponential(3)}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
