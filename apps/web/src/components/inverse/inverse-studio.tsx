'use client';

import React from 'react';
import type {HorizontalLineTestResult, InversePairId, ReflectionPair} from '@calculus/math-core';
import {INVERSE_CATALOG} from '@calculus/math-core';

type InverseStudioProps = Readonly<{
  selectedPair: InversePairId;
  horizontalY: number;
  probeX: number;
  hltResult: HorizontalLineTestResult;
  reflection: ReflectionPair | null;
  showHorizontalLine: boolean;
  showReflectionLine: boolean;
  onChangePair: (pair: InversePairId) => void;
  onChangeHorizontalY: (y: number) => void;
  onChangeProbeX: (x: number) => void;
  onToggleHorizontalLine: (show: boolean) => void;
  onToggleReflectionLine: (show: boolean) => void;
  locale: string;
}>;

const PAIRS_LIST: readonly InversePairId[] = [
  'exp-ln',
  'cube-cbrt',
  'square-restricted',
  'square-unrestricted',
  'exp2-log2'
];

export function InverseStudio({
  selectedPair,
  horizontalY,
  probeX,
  hltResult,
  reflection,
  showHorizontalLine,
  showReflectionLine,
  onChangePair,
  onChangeHorizontalY,
  onChangeProbeX,
  onToggleHorizontalLine,
  onToggleReflectionLine,
  locale
}: InverseStudioProps) {
  const isTr = locale === 'tr';
  const info = INVERSE_CATALOG[selectedPair];

  return (
    <div className="viewing-studio-panel">
      {/* Header */}
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '🎛️ Ters Fonksiyon ve Simetri Stüdyosu' : '🎛️ Inverse Function & Symmetry Studio'}
        </h2>
        <span
          id="one-to-one-badge"
          className="sample-badge"
          style={{
            borderColor: info.isOneToOne ? '#10b981' : '#f43f5e',
            color: info.isOneToOne ? '#10b981' : '#fb7185',
            background: info.isOneToOne ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)'
          }}
        >
          {info.isOneToOne
            ? (isTr ? '✓ Birebir (Tersi Var)' : '✓ One-to-One (Inverse Exists)')
            : (isTr ? '✕ Birebir Değil (Tersi Yok)' : '✕ Not One-to-One (No Inverse)')}
        </span>
      </div>

      {/* Function Pair Selector */}
      <div className="fn-select-group">
        <span className="control-label">
          {isTr ? 'Test Fonksiyonu Çifti:' : 'Test Function Pair:'}
        </span>
        <div className="fn-button-grid" role="group" aria-label={isTr ? 'Fonksiyon çiftleri' : 'Function pairs'}>
          {PAIRS_LIST.map((id) => {
            const item = INVERSE_CATALOG[id];
            const isSelected = selectedPair === id;
            return (
              <button
                key={id}
                type="button"
                className={`fn-pill-btn ${isSelected ? 'active' : ''}`}
                onClick={() => onChangePair(id)}
                aria-pressed={isSelected}
              >
                <span className="pill-title">{item.fLatex}</span>
                <span className="pill-sub">{isTr ? item.nameTr : item.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Domain & Range Summary Box */}
      <div className="callout-box" style={{margin: '0', padding: '14px'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '13px'}}>
          <div>
            <strong style={{color: '#38bdf8'}}>f(x):</strong>
            <div style={{color: '#c9d1d9', marginTop: '2px'}}>
              {isTr ? 'Tanım: ' : 'Domain: '}{isTr ? info.domainFTr : info.domainFEn}
            </div>
            <div style={{color: '#c9d1d9'}}>
              {isTr ? 'Görüntü: ' : 'Range: '}{isTr ? info.rangeFTr : info.rangeFEn}
            </div>
          </div>
          <div>
            <strong style={{color: '#ec4899'}}>f⁻¹(x):</strong>
            <div style={{color: '#c9d1d9', marginTop: '2px'}}>
              {isTr ? 'Tanım: ' : 'Domain: '}{isTr ? info.domainFInvTr : info.domainFInvEn}
            </div>
            <div style={{color: '#c9d1d9'}}>
              {isTr ? 'Görüntü: ' : 'Range: '}{isTr ? info.domainFTr : info.domainFEn}
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Line Test Slider */}
      <div className="sampling-control-group">
        <div className="control-label-row">
          <label htmlFor="hlt-slider" className="control-label">
            {isTr ? 'Yatay Doğru Testi Seviyesi (y = c):' : 'Horizontal Line Test Level (y = c):'}
          </label>
          <span className="sample-badge" id="hlt-badge">
            y = {horizontalY.toFixed(2)} ({hltResult.intersections.length} {isTr ? 'Kesişim' : 'Points'})
          </span>
        </div>
        <input
          id="hlt-slider"
          type="range"
          min="-2.0"
          max="5.0"
          step="0.1"
          value={horizontalY}
          onChange={(e) => onChangeHorizontalY(parseFloat(e.target.value))}
          className="slider-range"
          aria-label={isTr ? 'Yatay doğru seviyesi sürgüsü' : 'Horizontal line level slider'}
        />
        <div
          id="hlt-explanation"
          style={{
            fontSize: '12px',
            color: hltResult.passesTest ? '#10b981' : '#fb7185',
            marginTop: '2px'
          }}
        >
          {isTr ? hltResult.explanationTr : hltResult.explanationEn}
        </div>
      </div>

      {/* Probe Point Slider (a, f(a)) <-> (f(a), a) */}
      {info.hasInverse && reflection && (
        <div className="sampling-control-group">
          <div className="control-label-row">
            <label htmlFor="probe-slider" className="control-label">
              {isTr ? 'Probe Noktası (x = a):' : 'Probe Point (x = a):'}
            </label>
            <span className="sample-badge" id="probe-coords-badge">
              f({reflection.original.x.toFixed(1)}) = {reflection.original.y.toFixed(2)}
            </span>
          </div>
          <input
            id="probe-slider"
            type="range"
            min={selectedPair === 'square-restricted' ? '0' : '-2.5'}
            max="2.5"
            step="0.1"
            value={probeX}
            onChange={(e) => onChangeProbeX(parseFloat(e.target.value))}
            className="slider-range"
            aria-label={isTr ? 'Probe noktası x sürgüsü' : 'Probe x slider'}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'monospace',
              fontSize: '12px',
              color: '#c9d1d9',
              marginTop: '2px'
            }}
          >
            <span>
              {isTr ? 'Orijinal Nokta: ' : 'Original: '}
              <strong style={{color: '#38bdf8'}}>
                ({reflection.original.x.toFixed(2)}, {reflection.original.y.toFixed(2)})
              </strong>
            </span>
            <span>
              {isTr ? 'y=x Yansıması: ' : 'Reflected: '}
              <strong style={{color: '#ec4899'}}>
                ({reflection.reflected.x.toFixed(2)}, {reflection.reflected.y.toFixed(2)})
              </strong>
            </span>
          </div>
        </div>
      )}

      {/* Toggles */}
      <div className="toggles-row">
        <button
          type="button"
          className={`toggle-option-btn ${showHorizontalLine ? 'active' : ''}`}
          onClick={() => onToggleHorizontalLine(!showHorizontalLine)}
          aria-pressed={showHorizontalLine}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'Yatay Test Doğrusunu Göster' : 'Show Horizontal Line'}</span>
        </button>

        <button
          type="button"
          className={`toggle-option-btn ${showReflectionLine ? 'active' : ''}`}
          onClick={() => onToggleReflectionLine(!showReflectionLine)}
          aria-pressed={showReflectionLine}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'y=x Yansıma Kılavuzunu Göster' : 'Show y=x Reflection Guide'}</span>
        </button>
      </div>
    </div>
  );
}
