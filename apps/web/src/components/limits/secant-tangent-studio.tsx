'use client';

import React from 'react';
import type {RatesCurveId, SecantTangentState} from '@calculus/math-core';
import {RATES_CATALOG} from '@calculus/math-core';

type SecantTangentStudioProps = Readonly<{
  selectedCurve: RatesCurveId;
  x0: number;
  h: number;
  state: SecantTangentState;
  showSecant: boolean;
  showTangent: boolean;
  showDeltaTriangle: boolean;
  onChangeCurve: (curve: RatesCurveId) => void;
  onChangeX0: (x0: number) => void;
  onChangeH: (h: number) => void;
  onToggleSecant: (show: boolean) => void;
  onToggleTangent: (show: boolean) => void;
  onToggleDeltaTriangle: (show: boolean) => void;
  locale: string;
}>;

const CURVES_LIST: readonly RatesCurveId[] = [
  'parabola',
  'free-fall',
  'cubic',
  'sine',
  'reciprocal'
];

export function SecantTangentStudio({
  selectedCurve,
  x0,
  h,
  state,
  showSecant,
  showTangent,
  showDeltaTriangle,
  onChangeCurve,
  onChangeX0,
  onChangeH,
  onToggleSecant,
  onToggleTangent,
  onToggleDeltaTriangle,
  locale
}: SecantTangentStudioProps) {
  const isTr = locale === 'tr';
  const info = RATES_CATALOG[selectedCurve];

  return (
    <div className="viewing-studio-panel">
      {/* Header */}
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '🎛️ Değişim Oranları ve Teğet Stüdyosu' : '🎛️ Rates of Change & Tangent Studio'}
        </h2>
        <span
          id="singularity-badge"
          className="sample-badge"
          style={{
            borderColor: state.isSingular ? '#f59e0b' : '#38bdf8',
            color: state.isSingular ? '#fbbf24' : '#38bdf8',
            background: state.isSingular ? 'rgba(245, 158, 11, 0.1)' : 'rgba(56, 189, 248, 0.1)'
          }}
        >
          {state.isSingular
            ? (isTr ? '⚠️ h = 0: (0/0 Tanımsız)' : '⚠️ h = 0: (0/0 Undefined)')
            : `Δx = h = ${h > 0 ? '+' : ''}${h.toFixed(3)}`}
        </span>
      </div>

      {/* Function Curve Selector */}
      <div className="fn-select-group">
        <span className="control-label">
          {isTr ? 'Model Fonksiyonu:' : 'Model Function:'}
        </span>
        <div className="fn-button-grid" role="group" aria-label={isTr ? 'Fonksiyon modelleri' : 'Function models'}>
          {CURVES_LIST.map((id) => {
            const item = RATES_CATALOG[id];
            const isSelected = selectedCurve === id;
            return (
              <button
                key={id}
                type="button"
                className={`fn-pill-btn ${isSelected ? 'active' : ''}`}
                onClick={() => onChangeCurve(id)}
                aria-pressed={isSelected}
              >
                <span className="pill-title">{item.formulaLatex}</span>
                <span className="pill-sub">{isTr ? item.nameTr : item.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Numerical Comparison Cards */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px'}}>
        {/* Secant Slope Card */}
        <div className="callout-box" style={{margin: '0', padding: '12px'}}>
          <div style={{fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', letterSpacing: '0.05em'}}>
            {isTr ? 'Sekant Eğimi (m_sec):' : 'Secant Slope (m_sec):'}
          </div>
          <div
            id="secant-slope-display"
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              fontFamily: 'monospace',
              color: state.isSingular ? '#f59e0b' : '#38bdf8',
              marginTop: '4px'
            }}
          >
            {state.secantSlope !== null ? state.secantSlope.toFixed(4) : (isTr ? '0/0 Tanımsız' : '0/0 Undefined')}
          </div>
          <div style={{fontSize: '11px', color: '#8b949e', marginTop: '2px'}}>
            Δy / Δx = {state.deltaY !== null ? state.deltaY.toFixed(3) : '0'} / {state.deltaX.toFixed(3)}
          </div>
        </div>

        {/* Tangent Slope Card */}
        <div className="callout-box" style={{margin: '0', padding: '12px'}}>
          <div style={{fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', letterSpacing: '0.05em'}}>
            {isTr ? 'Analitik Teğet Eğimi (m_tan):' : 'Tangent Slope (m_tan):'}
          </div>
          <div
            id="tangent-slope-display"
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              fontFamily: 'monospace',
              color: '#f59e0b',
              marginTop: '4px'
            }}
          >
            {state.tangentSlope.toFixed(4)}
          </div>
          <div style={{fontSize: '11px', color: '#8b949e', marginTop: '2px'}}>
            lim(h→0) Δy/h = f&apos;({x0.toFixed(2)})
          </div>
        </div>

        {/* Error Difference Card */}
        <div className="callout-box" style={{margin: '0', padding: '12px'}}>
          <div style={{fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', letterSpacing: '0.05em'}}>
            {isTr ? 'Hata / Yaklaşım Farkı:' : 'Approximation Error:'}
          </div>
          <div
            id="error-slope-display"
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              fontFamily: 'monospace',
              color: state.error !== null && state.error < 0.05 ? '#10b981' : '#c9d1d9',
              marginTop: '4px'
            }}
          >
            {state.error !== null ? state.error.toFixed(4) : '0.0000'}
          </div>
          <div style={{fontSize: '11px', color: '#8b949e', marginTop: '2px'}}>
            |m_sec - m_tan|
          </div>
        </div>
      </div>

      {/* Pivot Point x0 Slider */}
      <div className="sampling-control-group">
        <div className="control-label-row">
          <label htmlFor="x0-slider" className="control-label">
            {isTr ? 'Sabit Pivot Noktası (x₀):' : 'Fixed Pivot Point (x₀):'}
          </label>
          <span className="sample-badge" id="x0-badge">
            x₀ = {x0.toFixed(2)} → P({state.p.x.toFixed(2)}, {state.p.y.toFixed(2)})
          </span>
        </div>
        <input
          id="x0-slider"
          type="range"
          min={info.xRange[0] + 0.5}
          max={info.xRange[1] - 0.5}
          step="0.1"
          value={x0}
          onChange={(e) => onChangeX0(parseFloat(e.target.value))}
          className="slider-range"
          aria-label={isTr ? 'Pivot noktası sürgüsü' : 'Pivot point slider'}
        />
      </div>

      {/* Step Size h Slider */}
      <div className="sampling-control-group">
        <div className="control-label-row">
          <label htmlFor="h-slider" className="control-label">
            {isTr ? 'Adım Büyüklüğü (h = Δx):' : 'Step Size (h = Δx):'}
          </label>
          <span className="sample-badge" id="h-badge">
            h = {h > 0 ? '+' : ''}{h.toFixed(3)}
          </span>
        </div>
        <input
          id="h-slider"
          type="range"
          min="-2.0"
          max="2.0"
          step="0.01"
          value={h}
          onChange={(e) => onChangeH(parseFloat(e.target.value))}
          className="slider-range"
          aria-label={isTr ? 'Adım büyüklüğü sürgüsü' : 'Step size slider'}
        />
      </div>

      {/* Quick h presets */}
      <div id="studio-h-presets" className="presets-list" role="group" aria-label={isTr ? 'Adım büyüklüğü presetleri' : 'Step size presets'}>
        <button
          id="btn-h-1"
          type="button"
          className={`scenario-btn ${Math.abs(h - 1.0) < 0.001 ? 'active' : ''}`}
          onClick={() => onChangeH(1.0)}
          aria-pressed={Math.abs(h - 1.0) < 0.001}
        >
          <strong>h = 1.0</strong>
          <span>{isTr ? 'Büyük Adım' : 'Coarse'}</span>
        </button>
        <button
          id="btn-h-05"
          type="button"
          className={`scenario-btn ${Math.abs(h - 0.5) < 0.001 ? 'active' : ''}`}
          onClick={() => onChangeH(0.5)}
          aria-pressed={Math.abs(h - 0.5) < 0.001}
        >
          <strong>h = 0.5</strong>
          <span>{isTr ? 'Orta Adım' : 'Medium'}</span>
        </button>
        <button
          id="btn-h-01"
          type="button"
          className={`scenario-btn ${Math.abs(h - 0.1) < 0.001 ? 'active' : ''}`}
          onClick={() => onChangeH(0.1)}
          aria-pressed={Math.abs(h - 0.1) < 0.001}
        >
          <strong>h = 0.1</strong>
          <span>{isTr ? 'İnce Adım' : 'Fine'}</span>
        </button>
        <button
          id="btn-h-001"
          type="button"
          className={`scenario-btn ${Math.abs(h - 0.01) < 0.001 ? 'active' : ''}`}
          onClick={() => onChangeH(0.01)}
          aria-pressed={Math.abs(h - 0.01) < 0.001}
        >
          <strong>h = 0.01</strong>
          <span>{isTr ? 'Çok Yakın' : 'Limit Close'}</span>
        </button>
        <button
          id="btn-h-0"
          type="button"
          className={`scenario-btn ${Math.abs(h) < 0.0001 ? 'active' : ''}`}
          onClick={() => onChangeH(0.0)}
          aria-pressed={Math.abs(h) < 0.0001}
        >
          <strong>h = 0.0</strong>
          <span>{isTr ? '0/0 Tekil Nokta' : '0/0 Singular'}</span>
        </button>
      </div>

      {/* Explanation text */}
      <div
        id="secant-explanation"
        style={{
          fontSize: '12px',
          color: state.isSingular ? '#f59e0b' : '#c9d1d9',
          marginTop: '4px'
        }}
      >
        {isTr ? state.explanationTr : state.explanationEn}
      </div>

      {/* Toggles */}
      <div className="toggles-row">
        <button
          type="button"
          className={`toggle-option-btn ${showSecant ? 'active' : ''}`}
          onClick={() => onToggleSecant(!showSecant)}
          aria-pressed={showSecant}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'Sekant Doğrusunu Göster' : 'Show Secant Line'}</span>
        </button>

        <button
          type="button"
          className={`toggle-option-btn ${showTangent ? 'active' : ''}`}
          onClick={() => onToggleTangent(!showTangent)}
          aria-pressed={showTangent}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'Teğet Doğrusunu Göster (Altın)' : 'Show Tangent Line (Gold)'}</span>
        </button>

        <button
          type="button"
          className={`toggle-option-btn ${showDeltaTriangle ? 'active' : ''}`}
          onClick={() => onToggleDeltaTriangle(!showDeltaTriangle)}
          aria-pressed={showDeltaTriangle}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'Δx, Δy Fark Üçgenini Göster' : 'Show Difference Triangle'}</span>
        </button>
      </div>
    </div>
  );
}
