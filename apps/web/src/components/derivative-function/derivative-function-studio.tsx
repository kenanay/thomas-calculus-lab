'use client';

import React, {useId, useState} from 'react';
import type {FunctionModelId} from '@calculus/math-core';
import {
  FUNCTION_MODELS,
  evaluateFunctionAndDerivative
} from '@calculus/math-core';
import {SynchronizedDerivativeGraph} from './synchronized-derivative-graph';

type DerivativeFunctionStudioProps = Readonly<{
  locale: string;
}>;

const MODEL_OPTIONS: readonly {id: FunctionModelId; labelTr: string; labelEn: string}[] = [
  {id: 'quadratic', labelTr: '1. Düzgün Parabol: f(x) = x² - 2x', labelEn: '1. Smooth Parabola: f(x) = x² - 2x'},
  {id: 'cubic', labelTr: '2. Kübik Salınım: f(x) = ⅓x³ - x', labelEn: '2. Cubic Oscillation: f(x) = ⅓x³ - x'},
  {id: 'absolute-value', labelTr: '3. Köşe: f(x) = |x| (x=0 tanımsız)', labelEn: '3. Corner: f(x) = |x| (undef at x=0)'},
  {id: 'cube-root', labelTr: '4. Dik Teğet: f(x) = ∛x (x=0 tanımsız)', labelEn: '4. Vertical Tangent: f(x) = ∛x (undef at x=0)'}
];

const PRESETS_BY_MODEL: Record<FunctionModelId, readonly {label: string; x: number}[]> = {
  quadratic: [
    {label: 'Kök: x=0', x: 0},
    {label: 'Tepe (Türev=0): x=1', x: 1},
    {label: 'Kök: x=2', x: 2},
    {label: 'x=3', x: 3}
  ],
  cubic: [
    {label: 'Yerel Maks (Türev=0): x=-1', x: -1},
    {label: 'Dönüm Noktası: x=0', x: 0},
    {label: 'Yerel Min (Türev=0): x=1', x: 1},
    {label: 'x=2', x: 2}
  ],
  'absolute-value': [
    {label: 'Sol Eğim (-1): x=-1.5', x: -1.5},
    {label: '⚠️ Köşe: x=0', x: 0},
    {label: 'Sağ Eğim (+1): x=1.5', x: 1.5}
  ],
  'cube-root': [
    {label: 'x=-1', x: -1},
    {label: '⚠️ Dik Teğet (Eğim=∞): x=0', x: 0},
    {label: 'x=1', x: 1},
    {label: 'x=2', x: 2}
  ]
};

export function DerivativeFunctionStudio({locale}: DerivativeFunctionStudioProps) {
  const isTr = locale === 'tr';
  const modelSelectId = useId();
  const xSliderId = useId();
  const xNumberInputId = useId();

  const [selectedModelId, setSelectedModelId] = useState<FunctionModelId>('quadratic');
  const activeModel = FUNCTION_MODELS[selectedModelId];
  const [xVal, setXVal] = useState<number>(activeModel.defaultX);

  const handleModelChange = (newModelId: FunctionModelId) => {
    setSelectedModelId(newModelId);
    setXVal(FUNCTION_MODELS[newModelId].defaultX);
  };

  const handleReset = () => {
    setXVal(activeModel.defaultX);
  };

  const pointState = evaluateFunctionAndDerivative(selectedModelId, xVal);

  const getStatusBadge = () => {
    switch (pointState.status) {
      case 'differentiable':
        return (
          <span className="status-badge success">
            {isTr ? '✓ Türevlenebilir (Differentiable)' : '✓ Differentiable'}
          </span>
        );
      case 'corner':
        return (
          <span className="status-badge warning">
            {isTr ? '⚠️ Köşe Noktası (f\' Tanımsız)' : '⚠️ Corner Point (f\' Undefined)'}
          </span>
        );
      case 'vertical-tangent':
        return (
          <span className="status-badge danger">
            {isTr ? '⚠️ Dik Teğet (Eğim Sonsuz, f\' Tanımsız)' : '⚠️ Vertical Tangent (Slope Infinite)'}
          </span>
        );
      default:
        return (
          <span className="status-badge">
            {isTr ? 'Tanım Dışı' : 'Out of Domain'}
          </span>
        );
    }
  };

  return (
    <section className="derivative-studio-panel" aria-labelledby="drv-studio-heading">
      <header className="studio-header">
        <div>
          <span className="source-tag">THOMAS §3.2</span>
          <h2 id="drv-studio-heading" className="studio-title">
            {isTr
              ? 'Etkileşimli Türev Fonksiyonu ve İzleme Stüdyosu'
              : 'Interactive Derivative as a Function Studio'}
          </h2>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="reset-btn"
          aria-label={isTr ? 'Varsayılan değerlere sıfırla' : 'Reset to default values'}
        >
          {isTr ? '↺ Sıfırla' : '↺ Reset'}
        </button>
      </header>

      {/* Model Selection and Domain Information */}
      <div className="studio-controls-bar">
        <div className="control-group model-group">
          <label htmlFor={modelSelectId} className="control-label">
            {isTr ? 'Model Fonksiyon:' : 'Model Function:'}
          </label>
          <select
            id={modelSelectId}
            value={selectedModelId}
            onChange={(e) => handleModelChange(e.target.value as FunctionModelId)}
            className="model-select"
          >
            {MODEL_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {isTr ? opt.labelTr : opt.labelEn}
              </option>
            ))}
          </select>
        </div>

        <div className="domain-info-card">
          <div className="domain-row">
            <span className="domain-label">dom(f):</span>
            <code className="domain-value">
              {isTr ? activeModel.domFTextTr : activeModel.domFTextEn}
            </code>
          </div>
          <div className="domain-row">
            <span className="domain-label">dom(f&apos;):</span>
            <code className="domain-value highlight">
              {isTr ? activeModel.domFPrimeTextTr : activeModel.domFPrimeTextEn}
            </code>
          </div>
        </div>
      </div>

      {/* Sliders and Quick Presets */}
      <div className="slider-control-card">
        <div className="slider-header-row">
          <label htmlFor={xSliderId} className="control-label">
            {isTr ? 'İzleme Noktası x:' : 'Tracing Point x:'}
          </label>
          <div className="number-input-wrap">
            <input
              id={xNumberInputId}
              type="number"
              step="0.1"
              min={activeModel.xRange[0]}
              max={activeModel.xRange[1]}
              value={xVal}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (Number.isFinite(val)) setXVal(val);
              }}
              className="number-input"
              aria-label={isTr ? 'x sayısal değeri' : 'x numeric value'}
            />
          </div>
        </div>

        <input
          id={xSliderId}
          type="range"
          min={activeModel.xRange[0]}
          max={activeModel.xRange[1]}
          step="0.05"
          value={xVal}
          onChange={(e) => setXVal(parseFloat(e.target.value))}
          className="studio-slider"
          aria-valuemin={activeModel.xRange[0]}
          aria-valuemax={activeModel.xRange[1]}
          aria-valuenow={xVal}
        />

        <div className="preset-buttons-row">
          <span className="preset-label">{isTr ? 'Önemli Noktalar:' : 'Key Points:'}</span>
          <div className="presets-list">
            {PRESETS_BY_MODEL[selectedModelId].map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setXVal(p.x)}
                className={`preset-chip ${Math.abs(xVal - p.x) < 0.04 ? 'active' : ''}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Synchronized Graph Component */}
      <SynchronizedDerivativeGraph
        model={activeModel}
        pointState={pointState}
        locale={locale}
      />

      {/* Live Readout and Status */}
      <div className="live-readout-card">
        <div className="readout-header">
          <h3>{isTr ? 'Anlık Hesaplama ve Teğet Durumu' : 'Live Computation & Tangent State'}</h3>
          {getStatusBadge()}
        </div>

        <div className="readout-metrics-grid">
          <div className="metric-box">
            <span className="metric-title">{isTr ? 'Nokta x' : 'Point x'}</span>
            <span className="metric-value">{xVal.toFixed(2)}</span>
          </div>

          <div className="metric-box">
            <span className="metric-title">f(x)</span>
            <span className="metric-value">
              {pointState.fx !== null ? pointState.fx.toFixed(3) : isTr ? 'Tanımsız' : 'Undefined'}
            </span>
          </div>

          <div className="metric-box highlight">
            <span className="metric-title">{isTr ? "Türev f'(x) [Eğim m]" : "Derivative f'(x) [Slope m]"}</span>
            <span className="metric-value">
              {pointState.fPrime !== null ? pointState.fPrime.toFixed(3) : isTr ? 'Tanımsız' : 'Undefined'}
            </span>
          </div>

          <div className="metric-box">
            <span className="metric-title">{isTr ? 'Teğet Doğrusu' : 'Tangent Equation'}</span>
            <span className="metric-value small">
              {pointState.status === 'differentiable' && pointState.tangentLine
                ? `y = ${pointState.tangentLine.m.toFixed(2)}x ${
                    pointState.tangentLine.b >= 0 ? '+' : '-'
                  } ${Math.abs(pointState.tangentLine.b).toFixed(2)}`
                : pointState.status === 'vertical-tangent'
                ? `x = 0`
                : isTr
                ? 'Yok'
                : 'None'}
            </span>
          </div>
        </div>

        <p className="readout-explanation">
          {isTr ? pointState.explanationTr : pointState.explanationEn}
        </p>
      </div>
    </section>
  );
}
