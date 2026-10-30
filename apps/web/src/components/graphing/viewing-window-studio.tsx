'use client';

import React from 'react';
import type {
  GraphingFunctionId,
  ViewingWindow,
  WindowPreset
} from '@calculus/math-core';
import {GRAPHING_CATALOG} from '@calculus/math-core';

type ViewingWindowStudioProps = Readonly<{
  selectedFn: GraphingFunctionId;
  window: ViewingWindow;
  sampleCount: number;
  smartAsymptote: boolean;
  showSampleDots: boolean;
  isAliased: boolean;
  onChangeFn: (fnId: GraphingFunctionId) => void;
  onChangeWindow: (win: ViewingWindow) => void;
  onChangeSampleCount: (n: number) => void;
  onToggleSmartAsymptote: (val: boolean) => void;
  onToggleShowDots: (val: boolean) => void;
  locale: string;
}>;

const FUNCTIONS_LIST: readonly GraphingFunctionId[] = [
  'cubic-roots',
  'high-freq-sine',
  'rational-asymptote',
  'adversarial-noise'
];

export function ViewingWindowStudio({
  selectedFn,
  window,
  sampleCount,
  smartAsymptote,
  showSampleDots,
  isAliased,
  onChangeFn,
  onChangeWindow,
  onChangeSampleCount,
  onToggleSmartAsymptote,
  onToggleShowDots,
  locale
}: ViewingWindowStudioProps) {
  const isTr = locale === 'tr';
  const info = GRAPHING_CATALOG[selectedFn];

  const handlePresetSelect = (preset: WindowPreset) => {
    onChangeWindow(preset.window);
    if (preset.sampleCount !== undefined) {
      onChangeSampleCount(preset.sampleCount);
    }
  };

  const handleWindowChange = (field: keyof ViewingWindow, val: number) => {
    onChangeWindow({
      ...window,
      [field]: val
    });
  };

  return (
    <div className="viewing-studio-panel">
      {/* Header */}
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '🎛️ Pencere ve Örnekleme Stüdyosu' : '🎛️ Viewing Window & Sampling Studio'}
        </h2>
        <span className="formula-badge">{info.formulaLatex}</span>
      </div>

      {/* Function Selector Nav */}
      <div className="fn-select-group">
        <span className="control-label">
          {isTr ? 'Yanıltıcı Test Fonksiyonu:' : 'Test Function:'}
        </span>
        <div className="fn-button-grid" role="group" aria-label={isTr ? 'Test fonksiyonları' : 'Test functions'}>
          {FUNCTIONS_LIST.map((id) => {
            const item = GRAPHING_CATALOG[id];
            const isSelected = selectedFn === id;
            return (
              <button
                key={id}
                type="button"
                className={`fn-pill-btn ${isSelected ? 'active' : ''}`}
                onClick={() => onChangeFn(id)}
                aria-pressed={isSelected}
              >
                <span className="pill-title">{item.formulaLatex}</span>
                <span className="pill-sub">{isTr ? item.nameTr : item.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preset Windows */}
      <div className="presets-section">
        <span className="control-label">
          {isTr ? 'Pencere Senaryoları (Preset):' : 'Window Scenarios (Presets):'}
        </span>
        <div className="presets-list" role="group" aria-label={isTr ? 'Pencere senaryoları' : 'Window scenarios'}>
          {info.presets.map((preset) => {
            const isMatch =
              window.xMin === preset.window.xMin &&
              window.xMax === preset.window.xMax &&
              window.yMin === preset.window.yMin &&
              window.yMax === preset.window.yMax;
            return (
              <button
                key={preset.id}
                type="button"
                className={`scenario-btn ${isMatch ? 'active' : ''}`}
                onClick={() => handlePresetSelect(preset)}
                aria-pressed={isMatch}
              >
                <strong>{isTr ? preset.labelTr : preset.labelEn}</strong>
                <span>{`[${preset.window.xMin}, ${preset.window.xMax}] × [${preset.window.yMin}, ${preset.window.yMax}]`}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Manual Window Inputs */}
      <div className="window-inputs-grid">
        <div className="input-field">
          <label htmlFor="win-xmin">X Min:</label>
          <input
            id="win-xmin"
            type="number"
            step="1"
            value={window.xMin}
            onChange={(e) => handleWindowChange('xMin', parseFloat(e.target.value) || 0)}
          />
        </div>
        <div className="input-field">
          <label htmlFor="win-xmax">X Max:</label>
          <input
            id="win-xmax"
            type="number"
            step="1"
            value={window.xMax}
            onChange={(e) => handleWindowChange('xMax', parseFloat(e.target.value) || 0)}
          />
        </div>
        <div className="input-field">
          <label htmlFor="win-ymin">Y Min:</label>
          <input
            id="win-ymin"
            type="number"
            step="5"
            value={window.yMin}
            onChange={(e) => handleWindowChange('yMin', parseFloat(e.target.value) || 0)}
          />
        </div>
        <div className="input-field">
          <label htmlFor="win-ymax">Y Max:</label>
          <input
            id="win-ymax"
            type="number"
            step="5"
            value={window.yMax}
            onChange={(e) => handleWindowChange('yMax', parseFloat(e.target.value) || 0)}
          />
        </div>
      </div>

      {/* Sampling Rate Slider */}
      <div className="sampling-control-group">
        <div className="control-label-row">
          <label htmlFor="sample-slider" className="control-label">
            {isTr ? 'Örnekleme Noktası Sayısı (N):' : 'Sample Point Count (N):'}
          </label>
          <span className="sample-badge" id="sample-count-badge">
            {sampleCount} {isTr ? 'Nokta' : 'Points'}
          </span>
        </div>
        <input
          id="sample-slider"
          type="range"
          min="10"
          max="600"
          step="10"
          value={sampleCount}
          onChange={(e) => onChangeSampleCount(parseInt(e.target.value, 10))}
          className="slider-range"
          aria-label={isTr ? 'Örnekleme noktası sürgüsü' : 'Sample count slider'}
        />
        {isAliased && (
          <div className="aliasing-alert" role="alert">
            <span className="alert-icon">⚠️</span>
            <span>
              {isTr
                ? 'Aliasing (Örtüşme) Uyarısı: Örnekleme Nyquist sınırının altında; ekrandaki dalga gerçeği yansıtmayan yapay bir desendir!'
                : 'Aliasing Warning: Sampling is below the Nyquist threshold; visible oscillations are artificial illusions!'}
            </span>
          </div>
        )}
      </div>

      {/* Toggles (Smart Asymptote & Show Dots) */}
      <div className="toggles-row">
        {info.hasAsymptote && (
          <button
            type="button"
            className={`toggle-option-btn ${smartAsymptote ? 'active' : 'warn'}`}
            onClick={() => onToggleSmartAsymptote(!smartAsymptote)}
            aria-pressed={smartAsymptote}
          >
            <span className="toggle-indicator" />
            <span>
              {smartAsymptote
                ? (isTr ? '✓ Akıllı Asimptot (Ayrık Kollar)' : '✓ Smart Asymptote (Split)')
                : (isTr ? '✕ Naive / Hatalı Düşey Çizgi' : '✕ Naive / False Vertical Line')}
            </span>
          </button>
        )}

        <button
          type="button"
          className={`toggle-option-btn ${showSampleDots ? 'active' : ''}`}
          onClick={() => onToggleShowDots(!showSampleDots)}
          aria-pressed={showSampleDots}
        >
          <span className="toggle-indicator" />
          <span>{isTr ? 'Örnek Noktalarını Göster' : 'Show Sample Dots'}</span>
        </button>
      </div>
    </div>
  );
}
