'use client';

import React from 'react';
import type {ApproachingPoint, LimitLawsResult, LimitModelId} from '@calculus/math-core';
import {LIMIT_CATALOG} from '@calculus/math-core';

type LimitStudioProps = Readonly<{
  selectedModel: LimitModelId;
  targetC: number;
  delta: number;
  tableData: readonly ApproachingPoint[];
  limitLaws: LimitLawsResult;
  showHoleMarker: boolean;
  showLimitLine: boolean;
  showBounds: boolean;
  onChangeModel: (model: LimitModelId) => void;
  onChangeDelta: (delta: number) => void;
  onToggleHoleMarker: (show: boolean) => void;
  onToggleLimitLine: (show: boolean) => void;
  onToggleBounds: (show: boolean) => void;
  locale: string;
}>;

const MODELS_LIST: readonly LimitModelId[] = [
  'rational-hole',
  'conjugate-cancellation',
  'squeeze-sinc',
  'polynomial-limits'
];

export function LimitStudio({
  selectedModel,
  targetC,
  delta,
  tableData,
  limitLaws,
  showHoleMarker,
  showLimitLine,
  showBounds,
  onChangeModel,
  onChangeDelta,
  onToggleHoleMarker,
  onToggleLimitLine,
  onToggleBounds,
  locale
}: LimitStudioProps) {
  const isTr = locale === 'tr';
  const info = LIMIT_CATALOG[selectedModel];

  return (
    <div className="viewing-studio-panel">
      {/* Header */}
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '🎛️ Limit ve Yaklaşım Stüdyosu' : '🎛️ Limit & Approaching Studio'}
        </h2>
        <span
          id="limit-status-badge"
          className="sample-badge"
          style={{
            borderColor: '#10b981',
            color: '#34d399',
            background: 'rgba(16, 185, 129, 0.1)'
          }}
        >
          {`lim(x → ${targetC}) = ${info.analyticLimit.toFixed(4)}`}
        </span>
      </div>

      {/* Model Function Selector */}
      <div className="fn-select-group">
        <span className="control-label">
          {isTr ? 'Limit Senaryosu:' : 'Limit Scenario:'}
        </span>
        <div className="fn-button-grid" role="group" aria-label={isTr ? 'Limit senaryoları' : 'Limit scenarios'}>
          {MODELS_LIST.map((id) => {
            const item = LIMIT_CATALOG[id];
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

      {/* Hole Warning / Domain Note */}
      <div className="callout-box" style={{margin: '0', padding: '12px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px'}}>
          <div>
            <strong style={{color: info.hasHole ? '#f59e0b' : '#38bdf8', fontSize: '13px'}}>
              {info.hasHole
                ? (isTr ? `Tanımsızlık: f(${targetC}) = 0/0 (Grafikte Delik)` : `Discontinuity: f(${targetC}) is Undefined (Hole)`)
                : (isTr ? `Sürekli Nokta: f(${targetC}) = ${info.analyticLimit}` : `Continuous Point: f(${targetC}) = ${info.analyticLimit}`)}
            </strong>
            <p style={{margin: '4px 0 0 0', fontSize: '12px', color: '#c9d1d9'}}>
              {isTr
                ? 'Limit kavramı x = c anındaki değerle değil, c noktasına sonsuz yaklaşıldığındaki hedef değerle ilgilenir.'
                : 'The limit does not depend on whether f(c) is defined, only on the value f(x) approaches near c.'}
            </p>
          </div>
          <span
            id="hole-indicator-badge"
            className="formula-badge"
            style={{borderColor: info.hasHole ? '#f59e0b' : '#10b981'}}
          >
            {info.hasHole ? (isTr ? 'Delik Nokta Var' : 'Hole Exists') : (isTr ? 'Delik Yok' : 'No Hole')}
          </span>
        </div>
      </div>

      {/* Approaching Delta Slider */}
      <div className="sampling-control-group">
        <div className="control-label-row">
          <label htmlFor="delta-slider" className="control-label">
            {isTr ? 'Yaklaşım Adımı (δ Mesafesi):' : 'Approaching Distance (δ):'}
          </label>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <input
              id="delta-input-number"
              type="number"
              min="0.0001"
              max="0.5"
              step="0.001"
              value={delta}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (Number.isFinite(val) && val > 0) {
                  onChangeDelta(val);
                }
              }}
              style={{
                width: '90px',
                padding: '3px 6px',
                borderRadius: '4px',
                border: '1px solid #334155',
                background: '#090d16',
                color: '#38bdf8',
                fontSize: '12px',
                fontFamily: 'monospace'
              }}
              aria-label={isTr ? 'Sayısal delta girdisi' : 'Numeric delta input'}
            />
            <span className="sample-badge" id="delta-badge">
              δ = {delta < 0.001 ? delta.toExponential(1) : delta.toFixed(4)}
            </span>
          </div>
        </div>
        <input
          id="delta-slider"
          type="range"
          min="0.0001"
          max="0.2"
          step="0.0001"
          value={delta}
          onChange={(e) => onChangeDelta(parseFloat(e.target.value))}
          className="slider-range"
          aria-label={isTr ? 'Delta mesafesi sürgüsü' : 'Delta distance slider'}
        />
      </div>

      {/* Quick Delta Preset Buttons */}
      <div className="presets-list" role="group" aria-label={isTr ? 'Delta presetleri' : 'Delta presets'}>
        <button
          id="btn-delta-01"
          type="button"
          className={`scenario-btn ${Math.abs(delta - 0.1) < 0.001 ? 'active' : ''}`}
          onClick={() => onChangeDelta(0.1)}
          aria-pressed={Math.abs(delta - 0.1) < 0.001}
        >
          <strong>δ = 0.1</strong>
          <span>{isTr ? 'Uzak Yaklaşım' : 'Coarse'}</span>
        </button>
        <button
          id="btn-delta-001"
          type="button"
          className={`scenario-btn ${Math.abs(delta - 0.01) < 0.0005 ? 'active' : ''}`}
          onClick={() => onChangeDelta(0.01)}
          aria-pressed={Math.abs(delta - 0.01) < 0.0005}
        >
          <strong>δ = 0.01</strong>
          <span>{isTr ? 'Yakın' : 'Close'}</span>
        </button>
        <button
          id="btn-delta-0001"
          type="button"
          className={`scenario-btn ${Math.abs(delta - 0.001) < 0.0001 ? 'active' : ''}`}
          onClick={() => onChangeDelta(0.001)}
          aria-pressed={Math.abs(delta - 0.001) < 0.0001}
        >
          <strong>δ = 0.001</strong>
          <span>{isTr ? 'Çok Yakın' : 'Very Close'}</span>
        </button>
        <button
          id="btn-delta-micro"
          type="button"
          className={`scenario-btn ${Math.abs(delta - 0.0001) < 0.00005 ? 'active' : ''}`}
          onClick={() => onChangeDelta(0.0001)}
          aria-pressed={Math.abs(delta - 0.0001) < 0.00005}
        >
          <strong>δ = 0.0001</strong>
          <span>{isTr ? 'Limit Sınırı' : 'Infinitesimal'}</span>
        </button>
      </div>

      {/* Two-Sided Approaching Value Table */}
      <div style={{overflowX: 'auto'}}>
        <table className="step-table" style={{width: '100%', fontSize: '12px'}} id="table-approaching-values">
          <thead>
            <tr>
              <th scope="col">{isTr ? 'Uzaklık (δ)' : 'Distance (δ)'}</th>
              <th scope="col" style={{color: '#38bdf8'}}>{isTr ? 'Soldan (x → c⁻)' : 'Left (x → c⁻)'}</th>
              <th scope="col" style={{color: '#38bdf8'}}>f(c - δ)</th>
              <th scope="col" style={{color: '#ec4899'}}>{isTr ? 'Sağdan (x → c⁺)' : 'Right (x → c⁺)'}</th>
              <th scope="col" style={{color: '#ec4899'}}>f(c + δ)</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, idx) => (
              <tr key={row.delta} id={`table-row-${idx}`}>
                <td style={{fontFamily: 'monospace'}}>{row.delta < 0.001 ? row.delta.toExponential(1) : row.delta.toFixed(4)}</td>
                <td style={{fontFamily: 'monospace', color: '#38bdf8'}}>{row.xLeft.toFixed(4)}</td>
                <td style={{fontFamily: 'monospace', color: '#38bdf8', fontWeight: 'bold'}}>
                  {row.yLeft !== null ? row.yLeft.toFixed(6) : 'Tanımsız'}
                </td>
                <td style={{fontFamily: 'monospace', color: '#ec4899'}}>{row.xRight.toFixed(4)}</td>
                <td style={{fontFamily: 'monospace', color: '#ec4899', fontWeight: 'bold'}}>
                  {row.yRight !== null ? row.yRight.toFixed(6) : 'Tanımsız'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Squeeze Theorem Information Card */}
      {selectedModel === 'squeeze-sinc' && (
        <div className="callout-box" style={{margin: '0', padding: '14px'}} id="squeeze-card-info">
          <h3 style={{fontSize: '13px', margin: '0 0 8px 0', color: '#10b981'}}>
            {isTr ? 'Sıkıştırma (Sandwich) Teoremi: 1 - x²/6 ≤ (sin x)/x ≤ 1' : 'Squeeze Theorem: 1 - x²/6 ≤ (sin x)/x ≤ 1'}
          </h3>
          <p style={{margin: '0', fontSize: '12px', color: '#cbd5e1'}}>
            {isTr
              ? 'x = 0 noktasında alt sınır g(0) = 1 ve üst sınır h(0) = 1 olduğundan, ortadaki (sin x)/x fonksiyonu tam 1 değerine sıkışır.'
              : 'At x = 0, both lower bound g(0) = 1 and upper bound h(0) = 1, forcing (sin x)/x to converge to 1.'}
          </p>
        </div>
      )}

      {/* Special Limit Laws Display if selected */}
      {selectedModel === 'polynomial-limits' && (
        <div className="callout-box" style={{margin: '0', padding: '14px'}} id="limit-laws-summary-card">
          <h3 style={{fontSize: '13px', margin: '0 0 8px 0', color: '#f59e0b'}}>
            {isTr ? 'Doğrulanmış Limit Yasaları (x → 2)' : 'Verified Limit Laws (x → 2)'}
          </h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '8px', fontSize: '12px', fontFamily: 'monospace'}}>
            <div>lim f = {limitLaws.fLimit.toFixed(1)}</div>
            <div>lim g = {limitLaws.gLimit.toFixed(1)}</div>
            <div>lim(f+g) = {limitLaws.sumLimit.toFixed(1)}</div>
            <div>lim(f-g) = {limitLaws.diffLimit.toFixed(1)}</div>
            <div>lim(f·g) = {limitLaws.productLimit.toFixed(1)}</div>
            <div>lim(f/g) = {limitLaws.quotientLimit !== null ? limitLaws.quotientLimit.toFixed(1) : 'Tanımsız'}</div>
          </div>
        </div>
      )}

      {/* Toggles */}
      <div className="toggles-row">
        <button
          type="button"
          className={`toggle-option-btn ${showHoleMarker ? 'active' : ''}`}
          onClick={() => onToggleHoleMarker(!showHoleMarker)}
          aria-pressed={showHoleMarker}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'Tanımsızlık Deliğini Vurgula (○)' : 'Show Hole Marker (○)'}</span>
        </button>

        <button
          type="button"
          className={`toggle-option-btn ${showLimitLine ? 'active' : ''}`}
          onClick={() => onToggleLimitLine(!showLimitLine)}
          aria-pressed={showLimitLine}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'Yatay Limit Çizgisini Göster (y = L)' : 'Show Limit Line (y = L)'}</span>
        </button>

        {info.lowerBoundFn && (
          <button
            type="button"
            className={`toggle-option-btn ${showBounds ? 'active' : ''}`}
            onClick={() => onToggleBounds(!showBounds)}
            aria-pressed={showBounds}
          >
            <span className="toggle-indicator" />
            <span>{isTr ? 'Sıkıştırma Sınırlarını Göster' : 'Show Squeeze Bounds'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
