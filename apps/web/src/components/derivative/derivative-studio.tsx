'use client';

import React from 'react';
import type {
  DerivativeAtPointResult,
  DerivativeModelId
} from '@calculus/math-core';
import {DERIVATIVE_AT_POINT_CATALOG} from '@calculus/math-core';

type DerivativeStudioProps = Readonly<{
  selectedModel: DerivativeModelId;
  a: number;
  h: number;
  result: DerivativeAtPointResult;
  showSecant: boolean;
  showTangent: boolean;
  onSelectModel: (model: DerivativeModelId) => void;
  onChangeA: (a: number) => void;
  onChangeH: (h: number) => void;
  onToggleSecant: (show: boolean) => void;
  onToggleTangent: (show: boolean) => void;
  onReset: () => void;
  locale: string;
}>;

const MODELS_LIST: readonly DerivativeModelId[] = [
  'quadratic',
  'absolute-value',
  'cube-root',
  'square-root-boundary'
];

const H_PRESETS = [
  {id: 'btn-h-05', label: 'h = 0.5', value: 0.5},
  {id: 'btn-h-01', label: 'h = 0.1', value: 0.1},
  {id: 'btn-h-001', label: 'h = 0.01', value: 0.01},
  {id: 'btn-h-0001', label: 'h = 0.001', value: 0.001},
  {id: 'btn-h-0', label: 'h = 0 (0/0)', value: 0.0}
];

export function DerivativeStudio({
  selectedModel,
  a,
  h,
  result,
  showSecant,
  showTangent,
  onSelectModel,
  onChangeA,
  onChangeH,
  onToggleSecant,
  onToggleTangent,
  onReset,
  locale
}: DerivativeStudioProps) {
  const isTr = locale === 'tr';
  const info = DERIVATIVE_AT_POINT_CATALOG[selectedModel];
  const [aMin, aMax] = info.aRange;

  const isSingular = h <= 1e-12;

  // Format slope helper
  const formatSlope = (slope: number | null): string => {
    if (slope === null) return isTr ? 'Tanımsız' : 'Undefined';
    return slope.toFixed(4);
  };

  // Format analytic derivative
  const formatDerivative = (): string => {
    if (result.classification === 'vertical-tangent') {
      return isTr ? 'Dik Teğet (∞)' : 'Vertical Tangent (∞)';
    }
    if (result.classification === 'corner') {
      return isTr ? 'Yok (Köşe Noktası)' : 'None (Corner Point)';
    }
    if (result.classification === 'domain-boundary') {
      return isTr ? 'Yok (Tanım Kümesi Sınırı)' : 'None (Domain Boundary)';
    }
    if (result.classification === 'undefined-domain') {
      return isTr ? 'Tanım Dışı' : 'Outside Domain';
    }
    if (result.derivative === null) return isTr ? 'Tanımsız' : 'Undefined';
    return result.derivative.toFixed(4);
  };

  // Classification label and color
  const getClassificationBadge = () => {
    switch (result.classification) {
      case 'finite':
        return {
          text: isTr ? '✓ Türevlenebilir (Sonlu Eğim)' : '✓ Differentiable (Finite Slope)',
          color: '#34d399',
          bg: 'rgba(52, 211, 153, 0.1)'
        };
      case 'corner':
        return {
          text: isTr ? '⚠️ Türevlenemez: Köşe (Sol ≠ Sağ Eğim)' : '⚠️ Not Differentiable: Corner (Left ≠ Right)',
          color: '#f59e0b',
          bg: 'rgba(245, 158, 11, 0.1)'
        };
      case 'vertical-tangent':
        return {
          text: isTr ? '⚠️ Türevlenemez: Dik Teğet (Eğim → ∞)' : '⚠️ Not Differentiable: Vertical Tangent (Slope → ∞)',
          color: '#38bdf8',
          bg: 'rgba(56, 189, 248, 0.1)'
        };
      case 'domain-boundary':
        return {
          text: isTr ? '⚠️ Tanım Kümesi Sınırı (Tek Taraflı)' : '⚠️ Domain Endpoint (One-Sided)',
          color: '#ec4899',
          bg: 'rgba(236, 72, 153, 0.1)'
        };
      case 'undefined-domain':
        return {
          text: isTr ? '❌ Tanım Kümesi Dışında' : '❌ Outside Domain',
          color: '#f43f5e',
          bg: 'rgba(244, 63, 94, 0.1)'
        };
    }
  };

  const badge = getClassificationBadge();

  return (
    <div className="viewing-studio-panel">
      {/* Header */}
      <div className="panel-header">
        <div>
          <h2 className="panel-title">
            {isTr ? '🎛️ Teğetler ve Bir Noktada Türev Stüdyosu' : '🎛️ Tangents & Derivative Studio'}
          </h2>
          <span
            id="classification-badge"
            className="sample-badge"
            style={{
              marginTop: '4px',
              display: 'inline-block',
              borderColor: badge.color,
              color: badge.color,
              background: badge.bg
            }}
          >
            {badge.text}
          </span>
        </div>
        <span
          id="singularity-badge"
          className="sample-badge"
          style={{
            borderColor: isSingular ? '#f59e0b' : '#38bdf8',
            color: isSingular ? '#fbbf24' : '#38bdf8',
            background: isSingular ? 'rgba(245, 158, 11, 0.1)' : 'rgba(56, 189, 248, 0.1)'
          }}
        >
          {isSingular
            ? (isTr ? '⚠️ h = 0: (0/0 Tanımsız Fark)' : '⚠️ h = 0: (0/0 Undefined Quotient)')
            : `Δx = h = ${h > 0 ? '+' : ''}${h.toFixed(3)}`}
        </span>
      </div>

      {/* Model Selector */}
      <div className="fn-select-group">
        <span className="control-label">
          {isTr ? 'Model Fonksiyonu Seçin:' : 'Select Model Function:'}
        </span>
        <div className="fn-button-grid" role="group" aria-label={isTr ? 'Fonksiyon modelleri' : 'Function models'}>
          {MODELS_LIST.map((id) => {
            const item = DERIVATIVE_AT_POINT_CATALOG[id];
            const isSelected = selectedModel === id;
            return (
              <button
                key={id}
                id={`btn-model-${id}`}
                type="button"
                className={`fn-pill-btn ${isSelected ? 'active' : ''}`}
                onClick={() => onSelectModel(id)}
                aria-pressed={isSelected}
              >
                <span className="pill-title">{item.formulaLatex}</span>
                <span className="pill-sub">{isTr ? item.nameTr : item.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Numerical Sliders & Controls */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px'}}>
        {/* Point a Slider */}
        <div className="control-card">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <label htmlFor="input-a-slider" className="control-label">
              {isTr ? `Teğet Noktası a: ${a.toFixed(2)}` : `Point of Tangency a: ${a.toFixed(2)}`}
            </label>
            <input
              id="input-a-number"
              type="number"
              step="0.05"
              min={aMin}
              max={aMax}
              value={a}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (Number.isFinite(val)) onChangeA(val);
              }}
              style={{width: '70px', padding: '2px 6px', fontSize: '12px'}}
              aria-label={isTr ? 'a noktası değeri' : 'Point a value'}
            />
          </div>
          <input
            id="input-a-slider"
            type="range"
            min={aMin}
            max={aMax}
            step="0.05"
            value={a}
            onChange={(e) => onChangeA(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Step h Slider */}
        <div className="control-card">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <label htmlFor="input-h-slider" className="control-label">
              {isTr ? `Yaklaşım Adımı h: ${h.toFixed(3)}` : `Approach Step h: ${h.toFixed(3)}`}
            </label>
            <input
              id="input-h-number"
              type="number"
              step="0.01"
              min="0"
              max="2"
              value={h}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (Number.isFinite(val) && val >= 0) onChangeH(val);
              }}
              style={{width: '70px', padding: '2px 6px', fontSize: '12px'}}
              aria-label={isTr ? 'h adımı değeri' : 'Step h value'}
            />
          </div>
          <input
            id="input-h-slider"
            type="range"
            min="0"
            max="1.5"
            step="0.01"
            value={h}
            onChange={(e) => onChangeH(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      {/* Preset h Buttons */}
      <div className="sampling-control-group">
        <span className="control-label">
          {isTr ? 'h Yaklaşım Önayarları (Sekant → Teğet):' : 'h Approach Presets (Secant → Tangent):'}
        </span>
        <div className="presets-list" role="group" aria-label={isTr ? 'h adımı önayarları' : 'Step h presets'}>
          {H_PRESETS.map((preset) => (
            <button
              key={preset.id}
              id={preset.id}
              type="button"
              className={`preset-chip ${Math.abs(h - preset.value) < 1e-4 ? 'active' : ''}`}
              onClick={() => onChangeH(preset.value)}
            >
              {preset.label}
            </button>
          ))}
          <button
            id="btn-reset"
            type="button"
            className="preset-chip"
            style={{marginLeft: 'auto', background: 'rgba(239, 68, 68, 0.15)', borderColor: '#ef4444', color: '#fca5a5'}}
            onClick={onReset}
          >
            {isTr ? '↺ Sıfırla' : '↺ Reset'}
          </button>
        </div>
      </div>

      {/* Visual Line Toggles */}
      <div style={{display: 'flex', gap: '16px', flexWrap: 'wrap'}}>
        <label style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer'}}>
          <input
            type="checkbox"
            checked={showSecant}
            onChange={(e) => onToggleSecant(e.target.checked)}
          />
          <span style={{color: '#38bdf8'}}>
            {isTr ? 'Sekant Doğrusunu Göster' : 'Show Secant Line'}
          </span>
        </label>
        <label style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer'}}>
          <input
            type="checkbox"
            checked={showTangent}
            onChange={(e) => onToggleTangent(e.target.checked)}
          />
          <span style={{color: '#f59e0b'}}>
            {isTr ? 'Teğet Doğrusunu Göster' : 'Show Tangent Line'}
          </span>
        </label>
      </div>

      {/* Numerical Cards */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '10px'}}>
        {/* Point P */}
        <div className="card-numeric">
          <span className="card-label">P(a, f(a))</span>
          <span id="point-p-display" className="stat-value" style={{color: '#f8fafc'}}>
            {result.point ? `(${result.point.x.toFixed(2)}, ${result.point.y.toFixed(2)})` : 'Tanımsız'}
          </span>
          <span className="stat-sub">{isTr ? 'Teğet Noktası' : 'Tangent Point'}</span>
        </div>

        {/* Secant Slope */}
        <div className="card-numeric">
          <span className="card-label">[f(a+h) - f(a)] / h</span>
          <span id="secant-slope-display" className="stat-value" style={{color: '#38bdf8'}}>
            {isSingular ? (isTr ? '0/0 Tanımsız' : '0/0 Undefined') : formatSlope(result.right.slope)}
          </span>
          <span className="stat-sub">{isTr ? 'Sekant Eğimi (m_sec)' : 'Secant Slope (m_sec)'}</span>
        </div>

        {/* Tangent Slope */}
        <div className="card-numeric">
          <span className="card-label">f&apos;(a) = lim_{'{h→0}'} [f(a+h)-f(a)]/h</span>
          <span id="tangent-slope-display" className="stat-value" style={{color: '#f59e0b'}}>
            {formatDerivative()}
          </span>
          <span className="stat-sub">{isTr ? 'Analitik Teğet Eğimi' : 'Analytic Tangent Slope'}</span>
        </div>

        {/* Error / Delta */}
        <div className="card-numeric">
          <span className="card-label">|m_sec - f&apos;(a)|</span>
          <span id="slope-error-display" className="stat-value" style={{color: '#94a3b8'}}>
            {isSingular || result.right.slope === null || result.derivative === null
              ? '—'
              : Math.abs(result.right.slope - result.derivative).toFixed(4)}
          </span>
          <span className="stat-sub">{isTr ? 'Yaklaşım Hatası' : 'Approximation Error'}</span>
        </div>
      </div>

      {/* Approach Table */}
      <div style={{marginTop: '10px'}}>
        <h3 style={{fontSize: '0.9rem', marginBottom: '8px', color: '#cbd5e1'}}>
          {isTr ? '📊 Fark Bölümü Yaklaşım Tablosu (h → 0)' : '📊 Difference Quotient Approach Table (h → 0)'}
        </h3>
        <div style={{overflowX: 'auto'}}>
          <table className="comparison-table" style={{width: '100%', fontSize: '12px'}}>
            <thead>
              <tr>
                <th scope="col">{isTr ? 'Adım h' : 'Step h'}</th>
                <th scope="col">{isTr ? 'Sol Sekant [f(a-h)-f(a)]/(-h)' : 'Left Secant [f(a-h)-f(a)]/(-h)'}</th>
                <th scope="col">{isTr ? 'Sağ Sekant [f(a+h)-f(a)]/h' : 'Right Secant [f(a+h)-f(a)]/h'}</th>
                <th scope="col">{isTr ? 'Durum' : 'Status'}</th>
              </tr>
            </thead>
            <tbody>
              {result.approachRows.map((row) => {
                const isCurrent = Math.abs(row.h - h) < 1e-4;
                return (
                  <tr
                    key={`step-${row.h}`}
                    style={{
                      background: isCurrent ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
                      fontWeight: isCurrent ? 'bold' : 'normal'
                    }}
                  >
                    <td>
                      {isCurrent ? '▶ ' : ''}{row.h.toString()}
                    </td>
                    <td>{formatSlope(row.left.slope)}</td>
                    <td>{formatSlope(row.right.slope)}</td>
                    <td>
                      {row.right.status === 'finite'
                        ? (isTr ? 'Sonlu' : 'Finite')
                        : row.right.status === 'outside-domain'
                        ? (isTr ? 'Tanım Dışı' : 'Outside Domain')
                        : (isTr ? 'Tekil' : 'Singular')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
