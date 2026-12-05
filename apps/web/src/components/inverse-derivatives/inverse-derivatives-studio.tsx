'use client';

import React, { useState, useMemo } from 'react';
import type { InverseDerivativeModelId } from '@calculus/math-core';
import {
  evaluateInverseDerivative,
  generateFPoints,
  generateFInversePoints,
  getLogarithmicDiffSteps,
  INVERSE_DERIVATIVE_MODELS,
} from '@calculus/math-core';

type InverseStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 520;
const PLOT_HEIGHT = 380;
const PAD = 40;

type PlotBounds = Readonly<{
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}>;

const MODEL_BOUNDS: Record<InverseDerivativeModelId, PlotBounds> = {
  'cubic-cbrt': { xMin: -10, xMax: 10, yMin: -10, yMax: 10 },
  'exp-ln': { xMin: -3, xMax: 8, yMin: -3, yMax: 8 },
  'square-sqrt': { xMin: -1, xMax: 10, yMin: -1, yMax: 10 },
  'log-diff-power': { xMin: 0, xMax: 4, yMin: 0, yMax: 8 },
  'general-log-base': { xMin: -2, xMax: 8, yMin: -2, yMax: 8 },
};

function scaleX(x: number, bounds: PlotBounds): number {
  const clamped = Math.max(bounds.xMin, Math.min(bounds.xMax, x));
  return PAD + ((clamped - bounds.xMin) / (bounds.xMax - bounds.xMin)) * (PLOT_WIDTH - 2 * PAD);
}

function scaleY(y: number, bounds: PlotBounds): number {
  const clamped = Math.max(bounds.yMin, Math.min(bounds.yMax, y));
  return PLOT_HEIGHT - PAD - ((clamped - bounds.yMin) / (bounds.yMax - bounds.yMin)) * (PLOT_HEIGHT - 2 * PAD);
}

export function InverseDerivativesStudio({ locale }: InverseStudioProps) {
  const isTr = locale === 'tr';
  const [modelId, setModelId] = useState<InverseDerivativeModelId>('cubic-cbrt');
  const meta = INVERSE_DERIVATIVE_MODELS[modelId];
  const bounds = MODEL_BOUNDS[modelId];

  const [probeA, setProbeA] = useState<number>(meta.defaultA);
  const [showDiagonal, setShowDiagonal] = useState<boolean>(true);
  const [showTangents, setShowTangents] = useState<boolean>(true);
  const [showReflection, setShowReflection] = useState<boolean>(true);

  const handleModelChange = (id: InverseDerivativeModelId) => {
    setModelId(id);
    setProbeA(INVERSE_DERIVATIVE_MODELS[id].defaultA);
  };

  const evalResult = useMemo(() => {
    return evaluateInverseDerivative(modelId, probeA);
  }, [modelId, probeA]);

  const fPoints = useMemo(() => {
    return generateFPoints(modelId, bounds.xMin, bounds.xMax, 100);
  }, [modelId, bounds]);

  const finvPoints = useMemo(() => {
    if (!meta.hasStandardInverse) return [];
    return generateFInversePoints(modelId, bounds.yMin, bounds.yMax, 100);
  }, [modelId, meta.hasStandardInverse, bounds]);

  const logDiffSteps = useMemo(() => {
    if (modelId !== 'log-diff-power') return [];
    return getLogarithmicDiffSteps(probeA);
  }, [modelId, probeA]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // Build SVG path strings
  const fPathData = useMemo(() => {
    return fPoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(pt.x, bounds).toFixed(1)} ${scaleY(pt.y, bounds).toFixed(1)}`)
      .join(' ');
  }, [fPoints, bounds]);

  const finvPathData = useMemo(() => {
    return finvPoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(pt.x, bounds).toFixed(1)} ${scaleY(pt.y, bounds).toFixed(1)}`)
      .join(' ');
  }, [finvPoints, bounds]);

  // Tangent lines endpoints in pixel coordinates
  const tangentSegmentF = useMemo(() => {
    if (!currentEval || !showTangents) return null;
    const { slope, point } = currentEval.tangentF;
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
  }, [currentEval, showTangents, bounds]);

  const tangentSegmentFinv = useMemo(() => {
    if (!currentEval || !showTangents || !meta.hasStandardInverse) return null;
    const { slope, point } = currentEval.tangentFinv;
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
  }, [currentEval, showTangents, meta.hasStandardInverse, bounds]);

  // Zero axes positions
  const zeroX = scaleX(0, bounds);
  const zeroY = scaleY(0, bounds);

  // Diagonal line y = x endpoints
  const diagStart = { x: scaleX(bounds.xMin, bounds), y: scaleY(bounds.xMin, bounds) };
  const diagEnd = { x: scaleX(bounds.xMax, bounds), y: scaleY(bounds.xMax, bounds) };

  return (
    <section
      className="viewing-studio-panel"
      aria-labelledby="inverse-studio-title"
    >
      <header className="studio-header">
        <span className="source-tag">
          {isTr ? "THOMAS' CALCULUS 13E · BÖLÜM 3.8" : "THOMAS' CALCULUS 13E · SECTION 3.8"}
        </span>
        <h2 id="inverse-studio-title" className="studio-title">
          {isTr
            ? 'Ters Fonksiyon ve Logaritma Türevleri Görsel Laboratuvarı'
            : 'Inverse Function and Logarithm Derivatives Visual Studio'}
        </h2>
        <p className="studio-desc">
          {isTr ? meta.descriptionTr : meta.descriptionEn}
        </p>
      </header>

      {/* Model Selection Tabs */}
      <div
        className="tabs-nav"
        role="tablist"
        aria-label={isTr ? 'Fonksiyon ve Ters Model Seçimi' : 'Function and Inverse Model Selection'}
      >
        {(Object.keys(INVERSE_DERIVATIVE_MODELS) as InverseDerivativeModelId[]).map((id) => {
          const m = INVERSE_DERIVATIVE_MODELS[id];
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
        {/* Left: Interactive Graph */}
        <div className="plot-container">
          <svg
            className="math-plot-svg"
            viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
            role="img"
            aria-label={
              isTr
                ? `${meta.nameTr} fonksiyonu, tersi ve teğet doğruları grafiği`
                : `Graph of ${meta.nameEn}, its inverse, and tangent lines`
            }
          >
            <rect width={PLOT_WIDTH} height={PLOT_HEIGHT} className="svg-bg" />

            {/* Coordinate Grid & Axes */}
            <line x1={PAD} y1={zeroY} x2={PLOT_WIDTH - PAD} y2={zeroY} className="axis-line" />
            <line x1={zeroX} y1={PAD} x2={zeroX} y2={PLOT_HEIGHT - PAD} className="axis-line" />

            {/* Diagonal line y = x */}
            {showDiagonal && (
              <line
                x1={diagStart.x}
                y1={diagStart.y}
                x2={diagEnd.x}
                y2={diagEnd.y}
                className="diagonal-line"
                strokeDasharray="4 4"
              />
            )}

            {/* Curve f(x) */}
            <path d={fPathData} className="curve-f" fill="none" />

            {/* Curve f^-1(x) */}
            {meta.hasStandardInverse && (
              <path d={finvPathData} className="curve-finv" fill="none" />
            )}

            {/* Perpendicular reflection connector */}
            {showReflection && currentEval && meta.hasStandardInverse && (
              <line
                x1={scaleX(currentEval.a, bounds)}
                y1={scaleY(currentEval.b, bounds)}
                x2={scaleX(currentEval.b, bounds)}
                y2={scaleY(currentEval.a, bounds)}
                className="reflection-connector"
                strokeDasharray="3 3"
              />
            )}

            {/* Tangent to f */}
            {tangentSegmentF && (
              <line
                x1={tangentSegmentF.x1}
                y1={tangentSegmentF.y1}
                x2={tangentSegmentF.x2}
                y2={tangentSegmentF.y2}
                className="tangent-f-line"
              />
            )}

            {/* Tangent to f^-1 */}
            {tangentSegmentFinv && (
              <line
                x1={tangentSegmentFinv.x1}
                y1={tangentSegmentFinv.y1}
                x2={tangentSegmentFinv.x2}
                y2={tangentSegmentFinv.y2}
                className="tangent-finv-line"
              />
            )}

            {/* Points on f and f^-1 */}
            {currentEval && (
              <>
                {/* Point (a, b) on f */}
                <circle
                  cx={scaleX(currentEval.a, bounds)}
                  cy={scaleY(currentEval.b, bounds)}
                  r={6}
                  className="probe-point-f"
                />
                <text
                  x={scaleX(currentEval.a, bounds) + 8}
                  y={scaleY(currentEval.b, bounds) - 8}
                  className="point-label-text label-f"
                >
                  ({currentEval.a.toFixed(1)}, {currentEval.b.toFixed(1)})
                </text>

                {/* Point (b, a) on f^-1 */}
                {meta.hasStandardInverse && (
                  <>
                    <circle
                      cx={scaleX(currentEval.b, bounds)}
                      cy={scaleY(currentEval.a, bounds)}
                      r={6}
                      className="probe-point-finv"
                    />
                    <text
                      x={scaleX(currentEval.b, bounds) + 8}
                      y={scaleY(currentEval.a, bounds) + 16}
                      className="point-label-text label-finv"
                    >
                      ({currentEval.b.toFixed(1)}, {currentEval.a.toFixed(1)})
                    </text>
                  </>
                )}
              </>
            )}
          </svg>

          {/* Graph Legend */}
          <div className="plot-legend">
            <span className="legend-item">
              <span className="legend-swatch swatch-f" />
              <span>f(x)</span>
            </span>
            {meta.hasStandardInverse && (
              <span className="legend-item">
                <span className="legend-swatch swatch-finv" />
                <span>f⁻¹(x)</span>
              </span>
            )}
            {showDiagonal && (
              <span className="legend-item">
                <span className="legend-swatch swatch-diag" />
                <span>y = x {isTr ? 'Aynası' : 'Mirror'}</span>
              </span>
            )}
            {showTangents && (
              <span className="legend-item">
                <span className="legend-swatch swatch-tan" />
                <span>{isTr ? 'Teğetler' : 'Tangents'}</span>
              </span>
            )}
          </div>
        </div>

        {/* Right: Controls & Metrics */}
        <div className="controls-container">
          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="probe-a-slider" className="control-label">
                {isTr ? 'Sonda Noktası (a):' : 'Probe Point (a):'}
              </label>
              <span className="slider-val">a = {probeA.toFixed(2)}</span>
            </div>
            <input
              id="probe-a-slider"
              type="range"
              min={meta.minA}
              max={meta.maxA}
              step={meta.stepA}
              value={probeA}
              onChange={(e) => setProbeA(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          {/* Visibility Toggles */}
          <div className="toggle-group" role="group" aria-label={isTr ? 'Görsel Katmanlar' : 'Visual Layers'}>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showDiagonal}
                onChange={(e) => setShowDiagonal(e.target.checked)}
              />
              <span>{isTr ? 'y = x Simetri Doğrusu' : 'y = x Line of Symmetry'}</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showTangents}
                onChange={(e) => setShowTangents(e.target.checked)}
              />
              <span>{isTr ? 'Karşılıklı Teğet Doğruları' : 'Reciprocal Tangent Lines'}</span>
            </label>
            {meta.hasStandardInverse && (
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={showReflection}
                  onChange={(e) => setShowReflection(e.target.checked)}
                />
                <span>{isTr ? 'Yansıma Bağıntı Çizgisi' : 'Reflection Normal Segment'}</span>
              </label>
            )}
          </div>

          {/* Real-time Math Metrics Panel */}
          {currentEval && (
            <div className="metrics-card-grid">
              <div className="metric-box">
                <span className="metric-title">
                  {isTr ? 'Orijinal Fonksiyon' : 'Original Function'} <code>{meta.fLatex}</code>
                </span>
                <div className="metric-field">
                  <span>Nokta:</span>
                  <strong>({currentEval.a.toFixed(2)}, {currentEval.b.toFixed(2)})</strong>
                </div>
                <div className="metric-field">
                  <span>Eğim m_f = f&apos;(a):</span>
                  <strong className="f-slope-val">{currentEval.dfda.toFixed(3)}</strong>
                </div>
                <div className="metric-field equation-field">
                  <span>{currentEval.tangentF.equationLatex}</span>
                </div>
              </div>

              {meta.hasStandardInverse && (
                <div className="metric-box">
                  <span className="metric-title">
                    {isTr ? 'Ters Fonksiyon' : 'Inverse Function'} <code>{meta.fInvLatex}</code>
                  </span>
                  <div className="metric-field">
                    <span>Nokta:</span>
                    <strong>({currentEval.b.toFixed(2)}, {currentEval.a.toFixed(2)})</strong>
                  </div>
                  <div className="metric-field">
                    <span>Eğim m_inv = (f⁻¹)&apos;(b):</span>
                    <strong className="finv-slope-val">{currentEval.dfinvDb.toFixed(4)}</strong>
                  </div>
                  <div className="metric-field equation-field">
                    <span>{currentEval.tangentFinv.equationLatex}</span>
                  </div>
                </div>
              )}

              {/* Reciprocal Verification */}
              {meta.hasStandardInverse && (
                <div className="reciprocal-badge-card">
                  <div className="reciprocal-header">
                    <span className="theorem-tag">
                      {isTr ? 'THOMAS TEOREM 1 (s. 178)' : 'THOMAS THEOREM 1 (p. 178)'}
                    </span>
                    <span className="check-badge">✓ {isTr ? 'DOĞRULANDI' : 'VERIFIED'}</span>
                  </div>
                  <div className="reciprocal-formula">
                    <code>{"(f⁻¹)'(b) = 1 / f'(a)"}</code>
                  </div>
                  <div className="reciprocal-calc">
                    <span>{currentEval.dfda.toFixed(3)} × {currentEval.dfinvDb.toFixed(4)} = </span>
                    <strong className="golden-product">{currentEval.slopesProduct.toFixed(3)}</strong>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Explanation Text */}
          {currentEval && (
            <p className="studio-live-expl">
              {isTr ? currentEval.explanationTr : currentEval.explanationEn}
            </p>
          )}
        </div>
      </div>

      {/* Logarithmic Differentiation Steps Breakdown for x^x */}
      {modelId === 'log-diff-power' && logDiffSteps.length > 0 && (
        <div className="log-diff-steps-container">
          <h3 className="steps-header">
            {isTr
              ? 'Logaritmik Türetme Adımları (Logarithmic Differentiation Steps)'
              : 'Logarithmic Differentiation Step-by-Step Proof'}
          </h3>
          <div className="steps-timeline">
            {logDiffSteps.map((step) => (
              <div key={step.stepNumber} className="step-card">
                <div className="step-badge-title">
                  <span className="step-num">{step.stepNumber}</span>
                  <h4>{isTr ? step.titleTr : step.titleEn}</h4>
                </div>
                <div className="step-latex">
                  <code>{step.latex}</code>
                </div>
                <p className="step-desc">
                  {isTr ? step.descriptionTr : step.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
