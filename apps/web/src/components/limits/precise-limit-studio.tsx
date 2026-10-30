'use client';

import React from 'react';
import type {EpsilonDeltaVerification, PreciseLimitModelId} from '@calculus/math-core';
import {PRECISE_LIMIT_CATALOG} from '@calculus/math-core';

type PreciseLimitStudioProps = Readonly<{
  selectedModel: PreciseLimitModelId;
  epsilon: number;
  delta: number;
  verification: EpsilonDeltaVerification;
  showCorridor: boolean;
  showTunnel: boolean;
  showViolations: boolean;
  onChangeModel: (model: PreciseLimitModelId) => void;
  onChangeEpsilon: (eps: number) => void;
  onChangeDelta: (del: number) => void;
  onSetOptimalDelta: () => void;
  onToggleCorridor: (show: boolean) => void;
  onToggleTunnel: (show: boolean) => void;
  onToggleViolations: (show: boolean) => void;
  locale: string;
}>;

const MODELS_LIST: readonly PreciseLimitModelId[] = [
  'linear-proof',
  'sqrt-asymmetric',
  'rational-hyperbola',
  'step-jump-discontinuity'
];

export function PreciseLimitStudio({
  selectedModel,
  epsilon,
  delta,
  verification,
  showCorridor,
  showTunnel,
  showViolations,
  onChangeModel,
  onChangeEpsilon,
  onChangeDelta,
  onSetOptimalDelta,
  onToggleCorridor,
  onToggleTunnel,
  onToggleViolations,
  locale
}: PreciseLimitStudioProps) {
  const isTr = locale === 'tr';
  const info = PRECISE_LIMIT_CATALOG[selectedModel];
  const leftRightDeltas = info.calculateLeftRightDeltas ? info.calculateLeftRightDeltas(epsilon) : null;

  return (
    <div className="viewing-studio-panel">
      {/* Header */}
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '🎯 Kesin Limit & ε-δ Stüdyosu' : '🎯 Precise Limit & ε-δ Studio'}
        </h2>
        <span
          id="corridor-status-badge"
          className="sample-badge"
          style={{
            borderColor: verification.status === 'safe' ? '#10b981' : '#ef4444',
            color: verification.status === 'safe' ? '#34d399' : '#f87171',
            background: verification.status === 'safe'
              ? 'rgba(16, 185, 129, 0.15)'
              : 'rgba(239, 68, 68, 0.15)'
          }}
        >
          {verification.status === 'safe'
            ? isTr ? '✅ Güvenli: |f(x) - L| < ε' : '✅ Safe: |f(x) - L| < ε'
            : verification.status === 'no-limit'
              ? isTr ? '❌ Limit Yok: ε-Koridoru İmkansız' : '❌ No Limit: Impossible'
              : isTr ? '⚠️ İhlal: Koridor Dışına Taştı' : '⚠️ Violation: Out of Bounds'}
        </span>
      </div>

      {/* Model Selector */}
      <div className="fn-select-group">
        <span className="control-label">
          {isTr ? 'Model ve Limit Durumu:' : 'Model & Limit Scenario:'}
        </span>
        <div className="fn-button-grid" role="group" aria-label={isTr ? 'Limit senaryoları' : 'Limit scenarios'}>
          {MODELS_LIST.map((id) => {
            const item = PRECISE_LIMIT_CATALOG[id];
            const isSelected = selectedModel === id;
            return (
              <button
                key={id}
                id={`btn-model-${id}`}
                type="button"
                className={`fn-pill-btn ${isSelected ? 'active' : ''}`}
                onClick={() => onChangeModel(id)}
                aria-pressed={isSelected}
              >
                <span className="pill-title">{item.formulaLatex}</span>
                <span className="pill-sub">{isTr ? item.nameTr : item.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Target Definition Banner */}
      <div className="callout-box" style={{margin: '0', padding: '12px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px'}}>
          <div>
            <strong style={{color: '#38bdf8', fontSize: '13px'}}>
              c = {info.c}, L = {info.L} | lim(x → {info.c}) f(x) = {info.hasLimit ? info.L : (isTr ? 'Mevcut Değil' : 'Does Not Exist')}
            </strong>
            <p style={{margin: '4px 0 0 0', fontSize: '12px', color: '#c9d1d9'}}>
              {isTr
                ? 'Hedef: Verilen her ε > 0 için, 0 < |x - c| < δ iken |f(x) - L| < ε eşitsizliğini garanti eden bir δ > 0 bulmak.'
                : 'Goal: For every ε > 0, find δ > 0 such that 0 < |x - c| < δ guarantees |f(x) - L| < ε.'}
            </p>
          </div>
          {info.hasLimit && (
            <button
              id="btn-find-optimal-delta"
              type="button"
              className="quick-step-btn"
              onClick={onSetOptimalDelta}
              style={{
                background: 'rgba(56, 189, 248, 0.15)',
                borderColor: '#38bdf8',
                color: '#38bdf8',
                fontWeight: 'bold',
                padding: '6px 12px'
              }}
            >
              {isTr ? '⚡ En Büyük δ Eşiğini Ayarla' : '⚡ Set Optimal δ'}
            </button>
          )}
        </div>
      </div>

      {/* Epsilon Controls */}
      <div className="sampling-control-group">
        <div className="control-label-row">
          <label htmlFor="epsilon-slider" className="control-label" style={{color: '#f59e0b'}}>
            {isTr ? 'Hedef Hata Toleransı (ε Bant Genişliği):' : 'Target Error Tolerance (ε Corridor Band):'}
          </label>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <input
              id="epsilon-input-number"
              type="number"
              min="0.01"
              max="2.0"
              step="0.05"
              value={epsilon}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (Number.isFinite(val) && val > 0) onChangeEpsilon(val);
              }}
              style={{
                width: '85px',
                padding: '3px 6px',
                borderRadius: '4px',
                border: '1px solid #334155',
                background: '#090d16',
                color: '#f59e0b',
                fontSize: '12px',
                fontFamily: 'monospace'
              }}
              aria-label={isTr ? 'Epsilon sayısal girdisi' : 'Epsilon numeric input'}
            />
            <span className="sample-badge" id="epsilon-badge" style={{color: '#f59e0b', borderColor: '#f59e0b'}}>
              ε = {epsilon.toFixed(2)}
            </span>
          </div>
        </div>
        <input
          id="epsilon-slider"
          type="range"
          min="0.05"
          max="2.0"
          step="0.05"
          value={epsilon}
          onChange={(e) => onChangeEpsilon(parseFloat(e.target.value))}
          className="slider-range"
          aria-label={isTr ? 'Epsilon sürgüsü' : 'Epsilon slider'}
        />
      </div>

      {/* Delta Controls */}
      <div className="sampling-control-group">
        <div className="control-label-row">
          <label htmlFor="delta-slider" className="control-label" style={{color: '#38bdf8'}}>
            {isTr ? 'Komşuluk Yarıçapı (δ Tünel Mesafesi):' : 'Neighborhood Radius (δ Tunnel):'}
          </label>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <input
              id="delta-input-number"
              type="number"
              min="0.01"
              max="3.0"
              step="0.05"
              value={delta}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (Number.isFinite(val) && val > 0) onChangeDelta(val);
              }}
              style={{
                width: '85px',
                padding: '3px 6px',
                borderRadius: '4px',
                border: '1px solid #334155',
                background: '#090d16',
                color: '#38bdf8',
                fontSize: '12px',
                fontFamily: 'monospace'
              }}
              aria-label={isTr ? 'Delta sayısal girdisi' : 'Delta numeric input'}
            />
            <span className="sample-badge" id="delta-badge" style={{color: '#38bdf8', borderColor: '#38bdf8'}}>
              δ = {delta.toFixed(4)}
            </span>
          </div>
        </div>
        <input
          id="delta-slider"
          type="range"
          min="0.01"
          max="3.0"
          step="0.01"
          value={delta}
          onChange={(e) => onChangeDelta(parseFloat(e.target.value))}
          className="slider-range"
          aria-label={isTr ? 'Delta sürgüsü' : 'Delta slider'}
        />
      </div>

      {/* Asymmetric / Analytical Delta Card */}
      {leftRightDeltas && (
        <div className="callout-box" style={{margin: '0', padding: '12px'}} id="asymmetric-delta-info">
          <h3 style={{fontSize: '12px', margin: '0 0 6px 0', color: '#10b981'}}>
            {isTr ? 'Asimetrik δ Ayrımı (Thomas s. 79):' : 'Asymmetric δ Resolution (Thomas p. 79):'}
          </h3>
          <div style={{display: 'flex', gap: '16px', fontSize: '12px', flexWrap: 'wrap'}}>
            <div>
              <span style={{color: '#94a3b8'}}>{isTr ? 'Sol Mesafe (δ₁): ' : 'Left Distance (δ₁): '}</span>
              <strong style={{color: '#38bdf8'}}>{leftRightDeltas.leftDelta.toFixed(4)}</strong>
            </div>
            <div>
              <span style={{color: '#94a3b8'}}>{isTr ? 'Sağ Mesafe (δ₂): ' : 'Right Distance (δ₂): '}</span>
              <strong style={{color: '#ec4899'}}>{leftRightDeltas.rightDelta.toFixed(4)}</strong>
            </div>
            <div>
              <span style={{color: '#94a3b8'}}>{isTr ? 'Güvenli δ = min(δ₁, δ₂): ' : 'Safe δ = min(δ₁, δ₂): '}</span>
              <strong style={{color: '#10b981'}}>{Math.min(leftRightDeltas.leftDelta, leftRightDeltas.rightDelta).toFixed(4)}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Verification Summary */}
      <div
        style={{
          padding: '10px 14px',
          borderRadius: '6px',
          background: verification.isSatisfied ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
          border: `1px solid ${verification.isSatisfied ? '#10b981' : '#ef4444'}`,
          fontSize: '12px',
          lineHeight: '1.5',
          color: '#e2e8f0'
        }}
        id="verification-explanation-box"
      >
        <strong>{isTr ? 'Doğrulama Teşhisi: ' : 'Verification Analysis: '}</strong>
        {isTr ? verification.explanationTr : verification.explanationEn}
      </div>

      {/* Toggles */}
      <div className="toggles-row">
        <button
          type="button"
          id="btn-toggle-corridor"
          className={`toggle-option-btn ${showCorridor ? 'active' : ''}`}
          onClick={() => onToggleCorridor(!showCorridor)}
          aria-pressed={showCorridor}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'Yatay ε-Koridoru (L ± ε)' : 'Horizontal ε-Corridor (L ± ε)'}</span>
        </button>

        <button
          type="button"
          id="btn-toggle-tunnel"
          className={`toggle-option-btn ${showTunnel ? 'active' : ''}`}
          onClick={() => onToggleTunnel(!showTunnel)}
          aria-pressed={showTunnel}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'Dikey δ-Tüneli (c ± δ)' : 'Vertical δ-Tunnel (c ± δ)'}</span>
        </button>

        <button
          type="button"
          id="btn-toggle-violations"
          className={`toggle-option-btn ${showViolations ? 'active' : ''}`}
          onClick={() => onToggleViolations(!showViolations)}
          aria-pressed={showViolations}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'İhlal Noktalarını Vurgula' : 'Highlight Violations'}</span>
        </button>
      </div>
    </div>
  );
}
