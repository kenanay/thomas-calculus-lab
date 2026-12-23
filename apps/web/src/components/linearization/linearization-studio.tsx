'use client';

import React, { useState, useMemo } from 'react';
import type { LinearizationModelId } from '@calculus/math-core';
import {
  computeSphereMeasurementError,
  evaluateLinearization,
  getLinearizationModelMeta,
  LINEARIZATION_MODELS
} from '@calculus/math-core';

type LinearizationStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 560;
const PLOT_HEIGHT = 380;
const MARGIN = { top: 25, right: 30, bottom: 45, left: 60 };

export function LinearizationStudio({ locale }: LinearizationStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<LinearizationModelId>('sqrt-one-plus-x');
  const meta = getLinearizationModelMeta(modelId);

  const [evalX, setEvalX] = useState<number>(meta.defaultEvalX);
  const [zoomMicroscope, setZoomMicroscope] = useState<boolean>(false);
  const [showDifferentials, setShowDifferentials] = useState<boolean>(true);

  // Sphere specific state
  const [sphereRadius, setSphereRadius] = useState<number>(10.0);
  const [sphereDr, setSphereDr] = useState<number>(0.1);

  const handleModelChange = (newId: LinearizationModelId) => {
    setModelId(newId);
    const newMeta = getLinearizationModelMeta(newId);
    setEvalX(newMeta.defaultEvalX);
    setZoomMicroscope(false);
  };

  const centerA = meta.defaultCenterA;

  // Linearization evaluation
  const evalResult = useMemo(() => {
    return evaluateLinearization(modelId, centerA, evalX);
  }, [modelId, centerA, evalX]);

  const sphereResult = useMemo(() => {
    if (modelId === 'sphere-volume') {
      return computeSphereMeasurementError(sphereRadius, sphereDr);
    }
    return null;
  }, [modelId, sphereRadius, sphereDr]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // Coordinate scales for SVG plotting
  const { xScale, yScale, plotXMin, plotXMax, plotYMin, plotYMax } = useMemo(() => {
    if (!currentEval) {
      return {
        xScale: (x: number) => x,
        yScale: (y: number) => y,
        plotXMin: 0,
        plotXMax: 1,
        plotYMin: 0,
        plotYMax: 1
      };
    }

    let pXMin = meta.minX;
    let pXMax = meta.maxX;

    if (zoomMicroscope) {
      const zoomSpan = Math.max(Math.abs(evalX - centerA) * 1.5, 0.15);
      pXMin = centerA - zoomSpan;
      pXMax = centerA + zoomSpan;
    }

    // Determine Y bounds from curve & tangent
    const sampleYValues: number[] = [currentEval.fOfA, currentEval.linearizationVal, currentEval.actualVal];
    for (const pt of currentEval.curvePoints) {
      if (pt.x >= pXMin && pt.x <= pXMax && Number.isFinite(pt.y)) {
        sampleYValues.push(pt.y);
      }
    }
    for (const pt of currentEval.tangentPoints) {
      if (pt.x >= pXMin && pt.x <= pXMax && Number.isFinite(pt.y)) {
        sampleYValues.push(pt.y);
      }
    }

    let pYMin = Math.min(...sampleYValues);
    let pYMax = Math.max(...sampleYValues);

    const yPad = Math.max((pYMax - pYMin) * 0.15, 0.2);
    pYMin -= yPad;
    pYMax += yPad;

    const innerWidth = PLOT_WIDTH - MARGIN.left - MARGIN.right;
    const innerHeight = PLOT_HEIGHT - MARGIN.top - MARGIN.bottom;

    const toSvgX = (valX: number) =>
      MARGIN.left + ((valX - pXMin) / (pXMax - pXMin)) * innerWidth;

    const toSvgY = (valY: number) =>
      MARGIN.top + innerHeight - ((valY - pYMin) / (pYMax - pYMin)) * innerHeight;

    return {
      xScale: toSvgX,
      yScale: toSvgY,
      plotXMin: pXMin,
      plotXMax: pXMax,
      plotYMin: pYMin,
      plotYMax: pYMax
    };
  }, [currentEval, meta, zoomMicroscope, evalX, centerA]);

  // SVG path generation
  const curvePathD = useMemo(() => {
    if (!currentEval) return '';
    const valid = currentEval.curvePoints.filter(
      (p) => p.x >= plotXMin && p.x <= plotXMax && Number.isFinite(p.y)
    );
    if (valid.length === 0) return '';
    return valid
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(p.x).toFixed(1)} ${yScale(p.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, plotXMin, plotXMax, xScale, yScale]);

  const tangentPathD = useMemo(() => {
    if (!currentEval) return '';
    const valid = currentEval.tangentPoints.filter(
      (p) => p.x >= plotXMin && p.x <= plotXMax && Number.isFinite(p.y)
    );
    if (valid.length === 0) return '';
    return valid
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(p.x).toFixed(1)} ${yScale(p.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, plotXMin, plotXMax, xScale, yScale]);

  return (
    <div className="viewing-studio-panel" aria-label={isTr ? 'Lineerleştirme Stüdyosu' : 'Linearization Studio'}>
      {/* Model Selection Tabs */}
      <div
        role="tablist"
        aria-label={isTr ? 'Lineerleştirme Modelleri' : 'Linearization Models'}
        className="studio-tab-bar"
      >
        {LINEARIZATION_MODELS.map((m) => {
          const isSelected = modelId === m.id;
          return (
            <button
              key={m.id}
              role="tab"
              aria-selected={isSelected}
              className={`tab-btn ${isSelected ? 'active' : ''}`}
              onClick={() => handleModelChange(m.id)}
            >
              {isTr ? m.nameTr : m.nameEn}
            </button>
          );
        })}
      </div>

      <div className="studio-main-grid">
        {/* Interactive SVG Plot */}
        <div className="graph-container">
          <div className="graph-toolbar">
            <span className="graph-badge">
              {meta.formulaLatex} · a = {centerA}
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className={`tool-toggle-btn ${zoomMicroscope ? 'active' : ''}`}
                onClick={() => setZoomMicroscope(!zoomMicroscope)}
                aria-pressed={zoomMicroscope}
                title={isTr ? 'Merkez etrafında mikroskop yakınlaştırması' : 'Zoom microscope around center'}
              >
                🔬 {isTr ? 'Mikroskop Yakınlaştırma' : 'Microscope Zoom'}
              </button>
              <button
                type="button"
                className={`tool-toggle-btn ${showDifferentials ? 'active' : ''}`}
                onClick={() => setShowDifferentials(!showDifferentials)}
                aria-pressed={showDifferentials}
              >
                📐 {isTr ? 'Diferansiyel Göstergeleri' : 'Show Differentials'}
              </button>
            </div>
          </div>

          <svg
            className="screen-viewport"
            viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
            width="100%"
            height="auto"
            role="img"
            aria-label={
              isTr
                ? `${meta.nameTr} için teğet lineerleştirmesi ve hata grafiği`
                : `Tangent linearization and error plot for ${meta.nameEn}`
            }
          >
            <defs>
              <linearGradient id="curveGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#0ea5e9" />
              </linearGradient>
            </defs>

            {/* Background Grid */}
            <rect
              x={MARGIN.left}
              y={MARGIN.top}
              width={PLOT_WIDTH - MARGIN.left - MARGIN.right}
              height={PLOT_HEIGHT - MARGIN.top - MARGIN.bottom}
              fill="var(--surface-sunken, #0f172a)"
              stroke="var(--border-subtle, #334155)"
            />

            {/* Axes */}
            {plotYMin <= 0 && plotYMax >= 0 && (
              <line
                x1={MARGIN.left}
                y1={yScale(0)}
                x2={PLOT_WIDTH - MARGIN.right}
                y2={yScale(0)}
                stroke="var(--border-strong, #64748b)"
                strokeDasharray="4 4"
              />
            )}
            {plotXMin <= 0 && plotXMax >= 0 && (
              <line
                x1={xScale(0)}
                y1={MARGIN.top}
                x2={xScale(0)}
                y2={PLOT_HEIGHT - MARGIN.bottom}
                stroke="var(--border-strong, #64748b)"
                strokeDasharray="4 4"
              />
            )}

            {/* Tangent Line L(x) in Amber/Orange */}
            {tangentPathD && (
              <path
                d={tangentPathD}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeDasharray={zoomMicroscope ? 'none' : '6 3'}
              />
            )}

            {/* Function Curve f(x) in Blue */}
            {curvePathD && (
              <path
                d={curvePathD}
                fill="none"
                stroke="url(#curveGradient)"
                strokeWidth="3"
              />
            )}

            {/* Vertical guidelines and differential bracket */}
            {currentEval && showDifferentials && (
              <g className="differentials-indicators">
                {/* Vertical line at x = evalX */}
                <line
                  x1={xScale(evalX)}
                  y1={yScale(currentEval.fOfA)}
                  x2={xScale(evalX)}
                  y2={yScale(Math.max(currentEval.linearizationVal, currentEval.actualVal))}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />

                {/* Horizontal baseline from (a, f(a)) to (x, f(a)) */}
                <line
                  x1={xScale(centerA)}
                  y1={yScale(currentEval.fOfA)}
                  x2={xScale(evalX)}
                  y2={yScale(currentEval.fOfA)}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />

                {/* dx indicator */}
                <text
                  x={(xScale(centerA) + xScale(evalX)) / 2}
                  y={yScale(currentEval.fOfA) + 15}
                  fill="#94a3b8"
                  fontSize="11"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  dx = {currentEval.dx >= 0 ? `+${currentEval.dx.toFixed(2)}` : currentEval.dx.toFixed(2)}
                </text>

                {/* dy segment (tangent rise) */}
                <line
                  x1={xScale(evalX) - 4}
                  y1={yScale(currentEval.fOfA)}
                  x2={xScale(evalX) - 4}
                  y2={yScale(currentEval.linearizationVal)}
                  stroke="#f59e0b"
                  strokeWidth="3"
                />

                {/* Error gap between L(x) and f(x) */}
                <line
                  x1={xScale(evalX) + 5}
                  y1={yScale(currentEval.linearizationVal)}
                  x2={xScale(evalX) + 5}
                  y2={yScale(currentEval.actualVal)}
                  stroke="#ef4444"
                  strokeWidth="4"
                />

                {/* Error label */}
                <text
                  x={xScale(evalX) + 12}
                  y={(yScale(currentEval.linearizationVal) + yScale(currentEval.actualVal)) / 2 + 4}
                  fill="#ef4444"
                  fontSize="11"
                  fontWeight="bold"
                >
                  Hata = {currentEval.approxError.toFixed(4)}
                </text>
              </g>
            )}

            {/* Center Point (a, f(a)) */}
            {currentEval && (
              <g className="center-point-marker">
                <circle
                  cx={xScale(centerA)}
                  cy={yScale(currentEval.fOfA)}
                  r="6"
                  fill="#8b5cf6"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={xScale(centerA)}
                  y={yScale(currentEval.fOfA) - 10}
                  fill="#a78bfa"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  a = {centerA}
                </text>
              </g>
            )}

            {/* Evaluation Point on Tangent (x, L(x)) */}
            {currentEval && (
              <circle
                cx={xScale(evalX)}
                cy={yScale(currentEval.linearizationVal)}
                r="5"
                fill="#f59e0b"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            )}

            {/* Evaluation Point on Curve (x, f(x)) */}
            {currentEval && (
              <circle
                cx={xScale(evalX)}
                cy={yScale(currentEval.actualVal)}
                r="6"
                fill="#0284c7"
                stroke="#ffffff"
                strokeWidth="2"
              />
            )}

            {/* Legend inside plot */}
            <g transform={`translate(${MARGIN.left + 12}, ${MARGIN.top + 20})`}>
              <line x1="0" y1="0" x2="20" y2="0" stroke="#0ea5e9" strokeWidth="3" />
              <text x="26" y="4" fill="#e2e8f0" fontSize="11">
                y = f(x) ({isTr ? 'Gerçek Eğri' : 'Actual Curve'})
              </text>
              <line x1="0" y1="16" x2="20" y2="16" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 2" />
              <text x="26" y="20" fill="#f59e0b" fontSize="11">
                y = L(x) ({isTr ? 'Lineer Teğet' : 'Linear Tangent'})
              </text>
            </g>
          </svg>
        </div>

        {/* Sidebar Controls and Live Metrics */}
        <div className="studio-sidebar">
          {/* Controls */}
          <div className="control-card">
            <h3>{isTr ? 'Çalışma Noktası ve Değişim' : 'Evaluation Point & Step'}</h3>
            <div className="control-group">
              <label htmlFor="eval-x-slider">
                {isTr ? 'Hesaplanan Nokta (x):' : 'Evaluation Point (x):'}{' '}
                <strong>{evalX.toFixed(2)}</strong>
              </label>
              <input
                id="eval-x-slider"
                type="range"
                min={meta.minX}
                max={meta.maxX}
                step={meta.step}
                value={evalX}
                onChange={(e) => setEvalX(parseFloat(e.target.value))}
              />
              <span className="slider-hint">
                {isTr ? 'Adım' : 'Step'} dx = Δx = {(evalX - centerA).toFixed(2)}
              </span>
            </div>

            {/* Quick Presets for Calculus classic points */}
            <div className="preset-buttons" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="chip-btn"
                onClick={() => setEvalX(centerA + 0.05)}
              >
                dx = +0.05
              </button>
              <button
                type="button"
                className="chip-btn"
                onClick={() => setEvalX(centerA + 0.2)}
              >
                dx = +0.20
              </button>
              <button
                type="button"
                className="chip-btn"
                onClick={() => setEvalX(centerA - 0.1)}
              >
                dx = -0.10
              </button>
            </div>
          </div>

          {/* Live Linearization Metrics */}
          {currentEval && (
            <div className="metrics-card">
              <h3>{isTr ? 'Canlı Yaklaşım ve Hata Paneli' : 'Live Approximation & Error Panel'}</h3>

              <div className="metric-row">
                <span>{isTr ? 'Lineer Yaklaşım L(x)' : 'Linearization L(x)'}</span>
                <strong style={{ color: '#f59e0b' }}>{currentEval.linearizationVal.toFixed(6)}</strong>
              </div>

              <div className="metric-row">
                <span>{isTr ? 'Gerçek Fonksiyon f(x)' : 'Actual Function f(x)'}</span>
                <strong style={{ color: '#0ea5e9' }}>{currentEval.actualVal.toFixed(6)}</strong>
              </div>

              <div className="metric-row">
                <span>{isTr ? 'Diferansiyel dy = f\'(a)dx' : 'Differential dy = f\'(a)dx'}</span>
                <span>{currentEval.dy.toFixed(6)}</span>
              </div>

              <div className="metric-row">
                <span>{isTr ? 'Gerçek Değişim Δy = f(x) - f(a)' : 'Actual Change Δy = f(x) - f(a)'}</span>
                <span>{currentEval.deltaY.toFixed(6)}</span>
              </div>

              <div
                className="metric-row highlight"
                style={{
                  borderTop: '1px solid var(--border-subtle, #334155)',
                  paddingTop: '8px',
                  color: currentEval.percentError > 2 ? '#ef4444' : '#10b981'
                }}
              >
                <span>{isTr ? 'Yaklaşım Hatası |Δy - dy|' : 'Approximation Error |Δy - dy|'}</span>
                <strong>{currentEval.approxError.toFixed(6)}</strong>
              </div>

              <div className="metric-row">
                <span>{isTr ? 'Yüzde Hata' : 'Percent Error'}</span>
                <strong>%{currentEval.percentError.toFixed(3)}</strong>
              </div>
            </div>
          )}

          {/* Sphere Uncertainty Mini Calculator */}
          {modelId === 'sphere-volume' && sphereResult && sphereResult.ok && (
            <div className="control-card sphere-calculator" style={{ marginTop: '16px' }}>
              <h4>{isTr ? 'Küre Hacim Belirsizliği (Ölçüm Hatası)' : 'Sphere Volume Measurement Error'}</h4>
              <div className="control-group">
                <label htmlFor="sphere-radius-slider">
                  {isTr ? 'Ölçülen Yarıçap r:' : 'Measured Radius r:'}{' '}
                  <strong>{sphereRadius.toFixed(1)} cm</strong>
                </label>
                <input
                  id="sphere-radius-slider"
                  type="range"
                  min="5"
                  max="20"
                  step="0.5"
                  value={sphereRadius}
                  onChange={(e) => setSphereRadius(parseFloat(e.target.value))}
                />
              </div>
              <div className="control-group">
                <label htmlFor="sphere-dr-slider">
                  {isTr ? 'Ölçüm Belirsizliği dr:' : 'Measurement Uncertainty dr:'}{' '}
                  <strong>{sphereDr.toFixed(2)} cm</strong>
                </label>
                <input
                  id="sphere-dr-slider"
                  type="range"
                  min="0.01"
                  max="0.5"
                  step="0.01"
                  value={sphereDr}
                  onChange={(e) => setSphereDr(parseFloat(e.target.value))}
                />
              </div>

              <div className="sphere-stats" style={{ fontSize: '13px', marginTop: '8px' }}>
                <p>
                  <strong>dV = 4πr²dr:</strong> {sphereResult.value.differentialDy.toFixed(2)} cm³
                </p>
                <p>
                  <strong>{isTr ? 'Bağıl Hata (dV/V = 3 dr/r):' : 'Relative Error (dV/V = 3 dr/r):'}</strong>{' '}
                  %{sphereResult.value.percentError.toFixed(2)} ({isTr ? 'Yarıçaptaki %' : 'Radius %'}
                  {sphereResult.value.propagatedPercentError.toFixed(2)} {isTr ? 'hatanın 3 katı' : 'propagated 3×'})
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Explanation Footer */}
      {currentEval && (
        <footer className="studio-footer">
          <p>{isTr ? currentEval.explanationTr : currentEval.explanationEn}</p>
        </footer>
      )}
    </div>
  );
}
