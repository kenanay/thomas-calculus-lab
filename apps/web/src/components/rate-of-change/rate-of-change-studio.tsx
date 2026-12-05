'use client';

import React, { useState, useMemo } from 'react';
import type { RateOfChangeModelId } from '@calculus/math-core';
import {
  computeRateOfChangeState,
  sampleRateOfChangeCurves,
  RATE_OF_CHANGE_MODELS,
} from '@calculus/math-core';

type RateOfChangeStudioProps = Readonly<{
  locale: string;
}>;

function computeCurveBounds(
  points: readonly { s: number; v: number; a: number }[],
  key: 's' | 'v' | 'a'
) {
  const vals = points.map((p) => p[key]);
  const minVal = Math.min(...vals);
  const maxVal = Math.max(...vals);
  const range = maxVal - minVal || 1;
  return {
    min: minVal - 0.1 * range,
    max: maxVal + 0.1 * range,
  };
}

export function RateOfChangeStudio({ locale }: RateOfChangeStudioProps) {
  const isTr = locale === 'tr';
  const [selectedModel, setSelectedModel] = useState<RateOfChangeModelId>('cubic-motion');
  const meta = RATE_OF_CHANGE_MODELS[selectedModel];

  const [t, setT] = useState<number>(meta.defaultT);

  const handleModelChange = (id: RateOfChangeModelId) => {
    setSelectedModel(id);
    setT(RATE_OF_CHANGE_MODELS[id].defaultT);
  };

  // Pure kinematic state from math-core
  const state = useMemo(() => {
    return computeRateOfChangeState(selectedModel, t);
  }, [selectedModel, t]);

  // Pure sampled curve points
  const curvePoints = useMemo(() => {
    return sampleRateOfChangeCurves(selectedModel, 80);
  }, [selectedModel]);

  const [tMin, tMax] = meta.tRange;

  // SVG dimensions for plots
  const width = 360;
  const height = 150;
  const pad = 30;

  const sBounds = useMemo(() => computeCurveBounds(curvePoints, 's'), [curvePoints]);
  const vBounds = useMemo(() => computeCurveBounds(curvePoints, 'v'), [curvePoints]);
  const aBounds = useMemo(() => computeCurveBounds(curvePoints, 'a'), [curvePoints]);

  const scale = (val: number, min: number, max: number, outMin: number, outMax: number) => {
    return outMin + ((val - min) / (max - min)) * (outMax - outMin);
  };

  const renderSvgPlot = (
    key: 's' | 'v' | 'a',
    title: string,
    color: string,
    currentVal: number,
    bounds: { min: number; max: number },
    unit: string
  ) => {
    const scaleX = (timeVal: number) => scale(timeVal, tMin, tMax, pad, width - pad);
    const scaleY = (yVal: number) => scale(yVal, bounds.min, bounds.max, height - pad, pad);

    const polylinePoints = curvePoints
      .map((p) => `${scaleX(p.t).toFixed(1)},${scaleY(p[key]).toFixed(1)}`)
      .join(' ');

    const curX = scaleX(t);
    const curY = scaleY(currentVal);
    const zeroY = bounds.min <= 0 && bounds.max >= 0 ? scaleY(0) : null;

    return (
      <div className="roc-graph-card">
        <div className="roc-graph-header">
          <span className="roc-graph-title" style={{ color }}>
            {title}
          </span>
          <span className="roc-graph-badge">
            {currentVal.toFixed(2)} {unit}
          </span>
        </div>
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="graph-svg"
          aria-label={`${title} grafiği`}
        >
          {/* Grid lines */}
          <line
            x1={pad}
            y1={pad}
            x2={pad}
            y2={height - pad}
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          {zeroY !== null && (
            <line
              x1={pad}
              y1={zeroY}
              x2={width - pad}
              y2={zeroY}
              stroke="rgba(255,255,255,0.25)"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
          )}

          {/* Time axis label */}
          <text x={width - pad} y={height - 8} fill="#94a3b8" fontSize="11" textAnchor="end">
            t ({meta.tUnit})
          </text>
          <text x={pad - 4} y={pad} fill="#94a3b8" fontSize="11" textAnchor="end">
            {bounds.max.toFixed(0)}
          </text>
          <text x={pad - 4} y={height - pad} fill="#94a3b8" fontSize="11" textAnchor="end">
            {bounds.min.toFixed(0)}
          </text>

          {/* Curve */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Current cursor indicator */}
          <line
            x1={curX}
            y1={pad}
            x2={curX}
            y2={height - pad}
            stroke="rgba(255,255,255,0.3)"
            strokeDasharray="2 2"
            strokeWidth="1"
          />
          <circle cx={curX} cy={curY} r="5" fill={color} stroke="#ffffff" strokeWidth="2" />
        </svg>
      </div>
    );
  };

  // Particle track: calculate normalized position for horizontal track
  const trackMin = sBounds.min;
  const trackMax = sBounds.max;
  const particlePercent = Math.min(
    100,
    Math.max(0, ((state.s - trackMin) / (trackMax - trackMin)) * 100)
  );

  return (
    <section className="studio-panel" aria-labelledby="roc-studio-heading">
      <div className="panel-header">
        <div>
          <h2 id="roc-studio-heading" className="panel-title">
            {isTr
              ? '🎮 Kinematik Stüdyo: Konum, Hız ve İvme Simülasyonu'
              : '🎮 Kinematics Studio: Position, Velocity & Acceleration'}
          </h2>
          <p className="panel-subtitle">
            {isTr ? meta.description.tr : meta.description.en}
          </p>
        </div>
      </div>

      <div className="studio-content">
        {/* Model Selection Tabs */}
        <div className="control-group">
          <label className="control-label" id="model-select-label">
            {isTr ? 'Hareket Modeli Seçin:' : 'Select Motion Model:'}
          </label>
          <div className="button-group" role="group" aria-labelledby="model-select-label">
            <button
              type="button"
              className={`btn ${selectedModel === 'cubic-motion' ? 'btn-active' : 'btn-secondary'}`}
              onClick={() => handleModelChange('cubic-motion')}
            >
              {isTr ? 'Kübik Hareket (Thomas Örnek 2)' : 'Cubic Motion (Thomas Ex. 2)'}
            </button>
            <button
              type="button"
              className={`btn ${selectedModel === 'vertical-projectile' ? 'btn-active' : 'btn-secondary'}`}
              onClick={() => handleModelChange('vertical-projectile')}
            >
              {isTr ? 'Düşey Atış (Yerçekimi)' : 'Vertical Projectile (Gravity)'}
            </button>
            <button
              type="button"
              className={`btn ${selectedModel === 'harmonic-oscillator' ? 'btn-active' : 'btn-secondary'}`}
              onClick={() => handleModelChange('harmonic-oscillator')}
            >
              {isTr ? 'Harmonik Salınım' : 'Harmonic Oscillator'}
            </button>
          </div>
        </div>

        {/* Live Particle Axis Simulation Track */}
        <div className="roc-track-panel">
          <div className="roc-track-header">
            <span className="track-title">
              {isTr ? '📍 Koordinat Doğrusunda Canlı Parçacık Hareketi:' : '📍 Real-Time Coordinate Line Particle:'}
            </span>
            <span className="track-status">
              {state.isTurningPoint ? (
                <span className="badge badge-warning">
                  {isTr ? '🛑 ANLIK DURAKLAMA (v = 0)' : '🛑 AT REST (v = 0)'}
                </span>
              ) : state.direction === 'forward' ? (
                <span className="badge badge-success">
                  {isTr ? '➡️ İLERİ HAREKET (v > 0)' : '➡️ FORWARD (v > 0)'}
                </span>
              ) : (
                <span className="badge badge-danger">
                  {isTr ? '⬅️ GERİ HAREKET (v < 0)' : '⬅️ BACKWARD (v < 0)'}
                </span>
              )}
            </span>
          </div>

          <div className="coordinate-axis-container">
            <div className="axis-line" />
            <div
              className={`particle-dot ${state.isTurningPoint ? 'pulse' : ''}`}
              style={{ left: `${particlePercent}%` }}
              aria-label={`Parçacık konumu ${state.s.toFixed(2)} m`}
            >
              {/* Velocity Arrow */}
              {Math.abs(state.v) > 0.1 && (
                <div
                  className={`velocity-arrow ${state.v > 0 ? 'arrow-right' : 'arrow-left'}`}
                  style={{ width: `${Math.min(60, Math.abs(state.v) * 6)}px` }}
                  title={`v = ${state.v.toFixed(2)} m/s`}
                />
              )}
            </div>
            <div className="axis-labels">
              <span>s = {trackMin.toFixed(0)}m</span>
              <span>s = 0m</span>
              <span>s = {trackMax.toFixed(0)}m</span>
            </div>
          </div>
        </div>

        {/* Interactive Time Slider */}
        <div className="control-section">
          <div className="slider-container">
            <div className="slider-header">
              <label htmlFor="time-slider" className="control-label">
                {isTr ? 'Zaman t:' : 'Time t:'} <strong>{t.toFixed(2)} s</strong>
              </label>
              <div className="slider-actions">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setT(Math.max(tMin, +(t - meta.tStep).toFixed(2)))}
                >
                  − {meta.tStep}s
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setT(Math.min(tMax, +(t + meta.tStep).toFixed(2)))}
                >
                  + {meta.tStep}s
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setT(meta.defaultT)}
                >
                  {isTr ? 'Sıfırla' : 'Reset'}
                </button>
              </div>
            </div>
            <input
              type="range"
              id="time-slider"
              className="range-slider"
              min={tMin}
              max={tMax}
              step={meta.tStep}
              value={t}
              onChange={(e) => setT(parseFloat(e.target.value))}
            />
          </div>

          {/* Quick Presets for Current Model */}
          <div className="preset-buttons">
            <span className="preset-label">{isTr ? 'Özel Noktalar:' : 'Key Points:'}</span>
            {selectedModel === 'cubic-motion' && (
              <>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(0)}>
                  t = 0 (Başlangıç)
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(1)}>
                  t = 1 (1. Dönüm, v=0)
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(2)}>
                  t = 2 (İvme a=0)
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(3)}>
                  t = 3 (2. Dönüm, v=0)
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(4)}>
                  t = 4 (İleri Hızlanma)
                </button>
              </>
            )}
            {selectedModel === 'vertical-projectile' && (
              <>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(0)}>
                  t = 0 (Atış)
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(4)}>
                  t = 4 (Tepe, v=0)
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(6)}>
                  t = 6 (Düşüş)
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(8)}>
                  t = 8 (Yere Çarpma)
                </button>
              </>
            )}
            {selectedModel === 'harmonic-oscillator' && (
              <>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setT(0)}>
                  t = 0 (Maks Konum)
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setT(1.57)}
                >
                  t = π/2 (Maks Hız)
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setT(3.14)}
                >
                  t = π (Ters Tepe)
                </button>
              </>
            )}
          </div>
        </div>

        {/* Live Kinematic Readout Cards */}
        <div className="metrics-grid">
          <div className="metric-box">
            <span className="metric-label">{isTr ? 'Konum s(t)' : 'Position s(t)'}</span>
            <span className="metric-value">{state.s.toFixed(2)} m</span>
          </div>

          <div className="metric-box highlight">
            <span className="metric-label">{isTr ? "Hız v(t) = s'(t)" : "Velocity v(t) = s'(t)"}</span>
            <span className="metric-value" style={{ color: state.v >= 0 ? '#34d399' : '#f87171' }}>
              {state.v.toFixed(2)} m/s
            </span>
          </div>

          <div className="metric-box">
            <span className="metric-label">{isTr ? 'Sürat |v(t)|' : 'Speed |v(t)|'}</span>
            <span className="metric-value">{state.speed.toFixed(2)} m/s</span>
          </div>

          <div className="metric-box">
            <span className="metric-label">{isTr ? "İvme a(t) = v'(t)" : "Acceleration a(t) = v'(t)"}</span>
            <span className="metric-value">{state.a.toFixed(2)} m/s²</span>
          </div>

          <div className="metric-box">
            <span className="metric-label">{isTr ? 'Hareket Dinamiği' : 'Dynamic State'}</span>
            <span className="metric-value small">
              {state.motionState === 'speeding-up' && (
                <span style={{ color: '#34d399' }}>
                  {isTr ? '⚡ Hızlanıyor (v·a > 0)' : '⚡ Speeding Up (v·a > 0)'}
                </span>
              )}
              {state.motionState === 'slowing-down' && (
                <span style={{ color: '#fbbf24' }}>
                  {isTr ? '🛑 Yavaşlıyor (v·a < 0)' : '🛑 Slowing Down (v·a < 0)'}
                </span>
              )}
              {state.motionState === 'constant-speed' && (
                <span style={{ color: '#60a5fa' }}>
                  {isTr ? '➡️ Sabit Hız (a = 0)' : '➡️ Constant Speed (a = 0)'}
                </span>
              )}
              {state.motionState === 'rest' && (
                <span style={{ color: '#f87171' }}>
                  {isTr ? '⭕ Durgun (v = 0)' : '⭕ At Rest (v = 0)'}
                </span>
              )}
            </span>
          </div>
        </div>

        {/* 3 Synchronized Graph Views: s(t), v(t), a(t) */}
        <div className="roc-graphs-container">
          {renderSvgPlot('s', isTr ? 'Konum s(t)' : 'Position s(t)', '#60a5fa', state.s, sBounds, 'm')}
          {renderSvgPlot('v', isTr ? "Hız v(t) = s'(t)" : "Velocity v(t)", '#34d399', state.v, vBounds, 'm/s')}
          {renderSvgPlot('a', isTr ? "İvme a(t) = v'(t)" : "Acceleration a(t)", '#f472b6', state.a, aBounds, 'm/s²')}
        </div>
      </div>
    </section>
  );
}
