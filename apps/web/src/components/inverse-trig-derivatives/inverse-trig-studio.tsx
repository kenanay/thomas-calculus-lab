'use client';

import React, { useState, useMemo } from 'react';
import type { InverseTrigModelId } from '@calculus/math-core';
import {
  evaluateInverseTrig,
  generateInverseTrigCurvePoints,
  INVERSE_TRIG_MODELS,
} from '@calculus/math-core';

type InverseTrigStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 520;
const PLOT_HEIGHT = 360;
const PAD = 40;

type PlotBounds = Readonly<{
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}>;

const MODEL_BOUNDS: Record<InverseTrigModelId, PlotBounds> = {
  arcsin: { xMin: -1.3, xMax: 1.3, yMin: -2.0, yMax: 2.0 },
  arccos: { xMin: -1.3, xMax: 1.3, yMin: -0.5, yMax: 3.5 },
  arctan: { xMin: -4.0, xMax: 4.0, yMin: -2.0, yMax: 2.0 },
  arcsec: { xMin: 0.8, xMax: 5.0, yMin: -0.2, yMax: 3.5 },
  'arctan-composite': { xMin: -3.0, xMax: 3.0, yMin: -2.0, yMax: 2.0 },
};

function scaleX(x: number, bounds: PlotBounds): number {
  const clamped = Math.max(bounds.xMin, Math.min(bounds.xMax, x));
  return PAD + ((clamped - bounds.xMin) / (bounds.xMax - bounds.xMin)) * (PLOT_WIDTH - 2 * PAD);
}

function scaleY(y: number, bounds: PlotBounds): number {
  const clamped = Math.max(bounds.yMin, Math.min(bounds.yMax, y));
  return PLOT_HEIGHT - PAD - ((clamped - bounds.yMin) / (bounds.yMax - bounds.yMin)) * (PLOT_HEIGHT - 2 * PAD);
}

export function InverseTrigStudio({ locale }: InverseTrigStudioProps) {
  const isTr = locale === 'tr';
  const [modelId, setModelId] = useState<InverseTrigModelId>('arcsin');
  const meta = INVERSE_TRIG_MODELS[modelId];
  const bounds = MODEL_BOUNDS[modelId];

  const [probeX, setProbeX] = useState<number>(meta.defaultX);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [showAsymptotes, setShowAsymptotes] = useState<boolean>(true);
  const [showTriangle, setShowTriangle] = useState<boolean>(true);

  const handleModelChange = (id: InverseTrigModelId) => {
    setModelId(id);
    setProbeX(INVERSE_TRIG_MODELS[id].defaultX);
  };

  const evalResult = useMemo(() => {
    return evaluateInverseTrig(modelId, probeX);
  }, [modelId, probeX]);

  const curvePoints = useMemo(() => {
    return generateInverseTrigCurvePoints(modelId, bounds.xMin, bounds.xMax, 100);
  }, [modelId, bounds]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  const curvePathData = useMemo(() => {
    return curvePoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(pt.x, bounds).toFixed(1)} ${scaleY(pt.y, bounds).toFixed(1)}`)
      .join(' ');
  }, [curvePoints, bounds]);

  // Tangent segment
  const tangentSegment = useMemo(() => {
    if (!currentEval || !showTangent) return null;
    if (currentEval.tangent.isVertical) {
      const cx = scaleX(currentEval.x, bounds);
      return {
        x1: cx,
        y1: PAD,
        x2: cx,
        y2: PLOT_HEIGHT - PAD,
      };
    }
    const { slope, point } = currentEval.tangent;
    const dx = (bounds.xMax - bounds.xMin) * 0.25;
    const x1 = point.x - dx;
    const y1 = point.y - slope * dx;
    const x2 = point.x + dx;
    const y2 = point.y + slope * dx;
    return {
      x1: scaleX(x1, bounds),
      y1: scaleY(y1, bounds),
      x2: scaleX(x2, bounds),
      y2: scaleY(y2, bounds),
    };
  }, [currentEval, showTangent, bounds]);

  const zeroX = scaleX(0, bounds);
  const zeroY = scaleY(0, bounds);

  return (
    <section
      className="viewing-studio-panel"
      aria-labelledby="inverse-trig-studio-title"
    >
      <header className="studio-header">
        <span className="source-tag">
          {isTr ? "THOMAS' CALCULUS 13E · BÖLÜM 3.9" : "THOMAS' CALCULUS 13E · SECTION 3.9"}
        </span>
        <h2 id="inverse-trig-studio-title" className="studio-title">
          {isTr
            ? 'Ters Trigonometrik Fonksiyonlar ve Türevleri Görsel Laboratuvarı'
            : 'Inverse Trigonometric Functions & Derivatives Visual Studio'}
        </h2>
        <p className="studio-desc">
          {isTr ? meta.descriptionTr : meta.descriptionEn}
        </p>
      </header>

      {/* Model Selection Tabs */}
      <div
        className="tabs-nav"
        role="tablist"
        aria-label={isTr ? 'Ters Trigonometrik Model Seçimi' : 'Inverse Trigonometric Model Selection'}
      >
        {(Object.keys(INVERSE_TRIG_MODELS) as InverseTrigModelId[]).map((id) => {
          const m = INVERSE_TRIG_MODELS[id];
          const isSelected = modelId === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={isSelected}
              className={`tab-btn ${isSelected ? 'active' : ''}`}
              onClick={() => handleModelChange(id)}
            >
              {isTr ? m.nameTr : m.nameEn}
            </button>
          );
        })}
      </div>

      <div className="studio-workspace-grid">
        {/* Left: Interactive Plot */}
        <div className="plot-container">
          <svg
            className="math-plot-svg"
            viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
            role="img"
            aria-label={
              isTr
                ? `${meta.nameTr} eğrisi ve canlı teğet doğrusu grafiği`
                : `Graph of ${meta.nameEn} and live tangent line`
            }
          >
            <rect width={PLOT_WIDTH} height={PLOT_HEIGHT} className="svg-bg" />

            {/* Coordinate Grid & Axes */}
            <line x1={PAD} y1={zeroY} x2={PLOT_WIDTH - PAD} y2={zeroY} className="axis-line" />
            <line x1={zeroX} y1={PAD} x2={zeroX} y2={PLOT_HEIGHT - PAD} className="axis-line" />

            {/* Asymptotes */}
            {showAsymptotes && (modelId === 'arctan' || modelId === 'arctan-composite') && (
              <>
                <line
                  x1={PAD}
                  y1={scaleY(Math.PI / 2, bounds)}
                  x2={PLOT_WIDTH - PAD}
                  y2={scaleY(Math.PI / 2, bounds)}
                  className="asymptote-line"
                  strokeDasharray="4 4"
                />
                <line
                  x1={PAD}
                  y1={scaleY(-Math.PI / 2, bounds)}
                  x2={PLOT_WIDTH - PAD}
                  y2={scaleY(-Math.PI / 2, bounds)}
                  className="asymptote-line"
                  strokeDasharray="4 4"
                />
              </>
            )}

            {showAsymptotes && modelId === 'arcsec' && (
              <line
                x1={PAD}
                y1={scaleY(Math.PI / 2, bounds)}
                x2={PLOT_WIDTH - PAD}
                y2={scaleY(Math.PI / 2, bounds)}
                className="asymptote-line"
                strokeDasharray="4 4"
              />
            )}

            {/* Curve */}
            <path d={curvePathData} className="curve-f" fill="none" />

            {/* Tangent line */}
            {tangentSegment && (
              <line
                x1={tangentSegment.x1}
                y1={tangentSegment.y1}
                x2={tangentSegment.x2}
                y2={tangentSegment.y2}
                className="tangent-f-line"
              />
            )}

            {/* Probe Point */}
            {currentEval && (
              <>
                <circle
                  cx={scaleX(currentEval.x, bounds)}
                  cy={scaleY(currentEval.y, bounds)}
                  r={6}
                  className="probe-point-f"
                />
                <text
                  x={scaleX(currentEval.x, bounds) + 8}
                  y={scaleY(currentEval.y, bounds) - 8}
                  className="point-label-text label-f"
                >
                  ({currentEval.x.toFixed(2)}, {currentEval.y.toFixed(2)})
                </text>
              </>
            )}
          </svg>

          {/* Graph Legend */}
          <div className="plot-legend">
            <span className="legend-item">
              <span className="legend-swatch swatch-f" />
              <span>{meta.nameTr.split(':')[0]}</span>
            </span>
            {showTangent && (
              <span className="legend-item">
                <span className="legend-swatch swatch-tan" />
                <span>{isTr ? 'Teğet Doğrusu' : 'Tangent Line'}</span>
              </span>
            )}
            {showAsymptotes && (
              <span className="legend-item">
                <span className="legend-swatch swatch-diag" />
                <span>{isTr ? 'Esas Asimptotlar' : 'Asymptotes'}</span>
              </span>
            )}
          </div>
        </div>

        {/* Right: Controls & Metrics */}
        <div className="controls-container">
          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="probe-trig-slider" className="control-label">
                {isTr ? 'Sonda Noktası (x):' : 'Probe Point (x):'}
              </label>
              <span className="slider-val">x = {probeX.toFixed(2)}</span>
            </div>
            <input
              id="probe-trig-slider"
              type="range"
              min={meta.minX}
              max={meta.maxX}
              step={meta.stepX}
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          <div className="toggle-group" role="group" aria-label={isTr ? 'Görsel Katmanlar' : 'Visual Layers'}>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showTangent}
                onChange={(e) => setShowTangent(e.target.checked)}
              />
              <span>{isTr ? 'Teğet Doğrusu' : 'Tangent Line'}</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showAsymptotes}
                onChange={(e) => setShowAsymptotes(e.target.checked)}
              />
              <span>{isTr ? 'Esas Sınır Asimptotları' : 'Asymptotes'}</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showTriangle}
                onChange={(e) => setShowTriangle(e.target.checked)}
              />
              <span>{isTr ? 'Pisagor Dik Üçgeni' : 'Right Triangle'}</span>
            </label>
          </div>

          {/* Real-time Math Metrics Panel */}
          {currentEval && (
            <div className="metrics-card-grid">
              <div className="metric-box">
                <span className="metric-title">
                  {isTr ? 'Analitik Değerler' : 'Analytic Values'} <code>{meta.fLatex}</code>
                </span>
                <div className="metric-field">
                  <span>Nokta:</span>
                  <strong>({currentEval.x.toFixed(2)}, {currentEval.y.toFixed(3)} rad)</strong>
                </div>
                <div className="metric-field">
                  <span>Açı Derece:</span>
                  <strong>{currentEval.triangle.angleDeg.toFixed(1)}°</strong>
                </div>
                <div className="metric-field">
                  <span>Eğim dy/dx:</span>
                  <strong className="f-slope-val">
                    {currentEval.isDerivativeDefined ? currentEval.derivative.toFixed(4) : 'DÜŞEY (∞)'}
                  </strong>
                </div>
                <div className="metric-field equation-field">
                  <span>{currentEval.tangent.equationLatex}</span>
                </div>
              </div>

              {/* Right Triangle Trigonometric Identity Card */}
              {showTriangle && (
                <div className="metric-box triangle-card">
                  <span className="metric-title">
                    {isTr ? 'Pisagor Dik Üçgen Geometrisi' : 'Pythagorean Right Triangle'}
                  </span>
                  <div className="metric-field">
                    <span>Karşı Kenar (Opposite):</span>
                    <strong>{currentEval.triangle.opposite.toFixed(3)}</strong>
                  </div>
                  <div className="metric-field">
                    <span>Komşu Kenar (Adjacent):</span>
                    <strong>{currentEval.triangle.adjacent.toFixed(3)}</strong>
                  </div>
                  <div className="metric-field">
                    <span>Hipotenüs (Hypotenuse):</span>
                    <strong>{currentEval.triangle.hypotenuse.toFixed(3)}</strong>
                  </div>
                  <div className="metric-field equation-field">
                    <code>{currentEval.triangle.latexLabel}</code>
                  </div>
                </div>
              )}
            </div>
          )}

          {currentEval && (
            <p className="studio-live-expl">
              {isTr ? currentEval.explanationTr : currentEval.explanationEn}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
