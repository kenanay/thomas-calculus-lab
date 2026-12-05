'use client';

import React, { useState, useMemo } from 'react';
import type { ImplicitModelId, ImplicitPresetPoint } from '@calculus/math-core';
import {
  evaluateImplicitFunction,
  IMPLICIT_MODELS,
  sampleImplicitCurve,
} from '@calculus/math-core';

type ImplicitStudioProps = Readonly<{
  locale: string;
}>;

// SVG plot dimensions
const PLOT_WIDTH = 500;
const PLOT_HEIGHT = 340;
const PAD = 36;

function scaleX(x: number, bounds: { xMin: number; xMax: number }): number {
  return PAD + ((x - bounds.xMin) / (bounds.xMax - bounds.xMin)) * (PLOT_WIDTH - 2 * PAD);
}

function scaleY(y: number, bounds: { yMin: number; yMax: number }): number {
  const clamped = Math.max(bounds.yMin, Math.min(bounds.yMax, y));
  return PLOT_HEIGHT - PAD - ((clamped - bounds.yMin) / (bounds.yMax - bounds.yMin)) * (PLOT_HEIGHT - 2 * PAD);
}

export function ImplicitDifferentiationStudio({ locale }: ImplicitStudioProps) {
  const isTr = locale === 'tr';
  const [modelId, setModelId] = useState<ImplicitModelId>('folium-of-descartes');
  const meta = IMPLICIT_MODELS[modelId];

  const [curX, setCurX] = useState<number>(meta.defaultPoint.x);
  const [curY, setCurY] = useState<number>(meta.defaultPoint.y);
  const [showNormal, setShowNormal] = useState<boolean>(true);

  // Synchronize point when model changes
  const handleModelChange = (id: ImplicitModelId) => {
    setModelId(id);
    const newMeta = IMPLICIT_MODELS[id];
    setCurX(newMeta.defaultPoint.x);
    setCurY(newMeta.defaultPoint.y);
  };

  const handlePresetSelect = (p: ImplicitPresetPoint) => {
    setCurX(p.x);
    setCurY(p.y);
  };

  // Pure evaluations
  const evalResult = useMemo(() => {
    return evaluateImplicitFunction(modelId, curX, curY);
  }, [modelId, curX, curY]);

  const curveSegments = useMemo(() => {
    return sampleImplicitCurve(modelId);
  }, [modelId]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // Build SVG path data for all curve segments
  const svgPaths = useMemo(() => {
    return curveSegments.map((segment) => {
      return segment
        .map((pt, i) => {
          const cx = scaleX(pt.x, meta.plotBounds);
          const cy = scaleY(pt.y, meta.plotBounds);
          return `${i === 0 ? 'M' : 'L'} ${cx.toFixed(1)} ${cy.toFixed(1)}`;
        })
        .join(' ');
    });
  }, [curveSegments, meta.plotBounds]);

  // Tangent line segment
  const tangentSegment = useMemo(() => {
    if (!currentEval) return null;
    if (currentEval.isVerticalTangent) {
      const topY = meta.plotBounds.yMax;
      const botY = meta.plotBounds.yMin;
      return {
        x1: scaleX(curX, meta.plotBounds),
        y1: scaleY(topY, meta.plotBounds),
        x2: scaleX(curX, meta.plotBounds),
        y2: scaleY(botY, meta.plotBounds),
      };
    }
    if (currentEval.slope === null) return null;

    const span = (meta.plotBounds.xMax - meta.plotBounds.xMin) * 0.35;
    const x1 = curX - span;
    const x2 = curX + span;
    const y1 = curY + currentEval.slope * (x1 - curX);
    const y2 = curY + currentEval.slope * (x2 - curX);
    return {
      x1: scaleX(x1, meta.plotBounds),
      y1: scaleY(y1, meta.plotBounds),
      x2: scaleX(x2, meta.plotBounds),
      y2: scaleY(y2, meta.plotBounds),
    };
  }, [currentEval, curX, curY, meta.plotBounds]);

  // Normal line segment
  const normalSegment = useMemo(() => {
    if (!currentEval || !showNormal) return null;
    if (currentEval.normalSlope === null) {
      // vertical normal
      return {
        x1: scaleX(curX, meta.plotBounds),
        y1: scaleY(meta.plotBounds.yMax, meta.plotBounds),
        x2: scaleX(curX, meta.plotBounds),
        y2: scaleY(meta.plotBounds.yMin, meta.plotBounds),
      };
    }

    const span = (meta.plotBounds.xMax - meta.plotBounds.xMin) * 0.35;
    const x1 = curX - span;
    const x2 = curX + span;
    const y1 = curY + currentEval.normalSlope * (x1 - curX);
    const y2 = curY + currentEval.normalSlope * (x2 - curX);
    return {
      x1: scaleX(x1, meta.plotBounds),
      y1: scaleY(y1, meta.plotBounds),
      x2: scaleX(x2, meta.plotBounds),
      y2: scaleY(y2, meta.plotBounds),
    };
  }, [currentEval, showNormal, curX, curY, meta.plotBounds]);

  return (
    <section className="viewing-studio-panel" aria-labelledby="implicit-studio-heading">
      <header className="card-header">
        <span className="source-tag">
          {isTr ? 'İNTERAKTİF KAPALI EĞRİ VE TEĞET STÜDYOSU' : 'INTERACTIVE IMPLICIT CURVE & TANGENT STUDIO'}
        </span>
        <h2 id="implicit-studio-heading" className="studio-title">
          {isTr ? 'Kapalı Fonksiyon Türevi ve Normal Doğruları Laboratuvarı' : 'Implicit Differentiation & Normal Lines Laboratory'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Kapalı denklemlerle tanımlanan eğrilerde nokta seçin; türevin teğet eğimini ve teğete dik normal doğrusunu keşfedin.'
            : 'Explore curves defined by implicit equations; inspect tangent slope dy/dx and the orthogonal normal line.'}
        </p>
      </header>

      {/* 1. Model Selector */}
      <section className="studio-section" aria-labelledby="implicit-model-heading">
        <h3 id="implicit-model-heading" className="section-label">
          {isTr ? '1. Kapalı Eğri Modeli Seçin' : '1. Choose Implicit Curve Model'}
        </h3>
        <div className="button-group" role="group" aria-label={isTr ? 'Model seçimi' : 'Model selection'}>
          {(Object.keys(IMPLICIT_MODELS) as ImplicitModelId[]).map((id) => {
            const m = IMPLICIT_MODELS[id];
            const isSelected = modelId === id;
            return (
              <button
                key={id}
                type="button"
                className={`btn btn-sm ${isSelected ? 'btn-active' : 'btn-outline'}`}
                onClick={() => handleModelChange(id)}
              >
                {isTr ? m.nameTr : m.nameEn}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Preset Points & Coordinate Sliders */}
      <section className="studio-section" aria-labelledby="implicit-point-heading">
        <h3 id="implicit-point-heading" className="section-label">
          {isTr ? '2. Eğri Üzerinde Nokta Seçin (x₀, y₀)' : '2. Select Point on Curve (x₀, y₀)'}
        </h3>

        <div className="button-group" style={{ marginBottom: '0.75rem' }}>
          {meta.presetPoints.map((p) => {
            const isSelected = Math.abs(curX - p.x) < 1e-3 && Math.abs(curY - p.y) < 1e-3;
            return (
              <button
                key={p.label}
                type="button"
                className={`btn btn-sm ${isSelected ? 'btn-active' : 'btn-outline'}`}
                onClick={() => handlePresetSelect(p)}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="controls-row">
          <div className="control-group">
            <label htmlFor="implicit-x-slider">
              {isTr ? 'Apsis (x):' : 'Abscissa (x):'} <strong>{curX.toFixed(2)}</strong>
            </label>
            <input
              id="implicit-x-slider"
              type="range"
              min={meta.plotBounds.xMin + 0.5}
              max={meta.plotBounds.xMax - 0.5}
              step={0.1}
              value={curX}
              onChange={(e) => setCurX(parseFloat(e.target.value))}
              className="range-slider"
            />
          </div>

          <div className="control-group">
            <label htmlFor="implicit-y-slider">
              {isTr ? 'Ordinat (y):' : 'Ordinate (y):'} <strong>{curY.toFixed(2)}</strong>
            </label>
            <input
              id="implicit-y-slider"
              type="range"
              min={meta.plotBounds.yMin + 0.5}
              max={meta.plotBounds.yMax - 0.5}
              step={0.1}
              value={curY}
              onChange={(e) => setCurY(parseFloat(e.target.value))}
              className="range-slider"
            />
          </div>
        </div>

        {/* Status bar */}
        <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              padding: '0.25rem 0.6rem',
              borderRadius: '0.35rem',
              fontSize: '0.8rem',
              fontWeight: '600',
              background: currentEval?.isExactOrClose ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              color: currentEval?.isExactOrClose ? '#34d399' : '#f87171',
              border: `1px solid ${currentEval?.isExactOrClose ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
            }}
          >
            {currentEval?.isExactOrClose
              ? isTr ? '✓ Eğri Üzerinde (F ≈ 0)' : '✓ On Curve (F ≈ 0)'
              : isTr ? '⚠ Eğri Dışında (F ≠ 0)' : '⚠ Off Curve (F ≠ 0)'}
          </div>

          <button
            type="button"
            className={`btn btn-sm ${showNormal ? 'btn-active' : 'btn-outline'}`}
            onClick={() => setShowNormal(!showNormal)}
          >
            {showNormal
              ? isTr ? '✓ Normal Doğrusu Açık' : '✓ Normal Line ON'
              : isTr ? 'Normal Doğrusunu Göster' : 'Show Normal Line'}
          </button>
        </div>
      </section>

      {/* 3. SVG Plot */}
      <section className="studio-section" aria-labelledby="implicit-plot-heading">
        <h3 id="implicit-plot-heading" className="section-label">
          {isTr ? '3. Canlı Eğri, Teğet ve Dik Normal Çizimi' : '3. Live Curve, Tangent & Normal Plot'}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg
            viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
            width="100%"
            height="auto"
            style={{
              maxWidth: `${PLOT_WIDTH}px`,
              background: '#0f172a',
              borderRadius: '0.5rem',
              border: '1px solid #334155',
            }}
            role="img"
            aria-label={
              isTr
                ? `Kapalı eğri grafiği: ${meta.equationLatex}. Seçili nokta (${curX.toFixed(2)}, ${curY.toFixed(2)})`
                : `Implicit curve plot: ${meta.equationLatex}. Selected point (${curX.toFixed(2)}, ${curY.toFixed(2)})`
            }
          >
            {/* Grid Axes */}
            <line
              x1={PAD}
              y1={scaleY(0, meta.plotBounds)}
              x2={PLOT_WIDTH - PAD}
              y2={scaleY(0, meta.plotBounds)}
              stroke="#475569"
              strokeDasharray="3 3"
            />
            <line
              x1={scaleX(0, meta.plotBounds)}
              y1={PAD}
              x2={scaleX(0, meta.plotBounds)}
              y2={PLOT_HEIGHT - PAD}
              stroke="#475569"
              strokeDasharray="3 3"
            />

            {/* Zero-Contour Implicit Curve Segments */}
            {svgPaths.map((dStr, idx) => (
              <path key={idx} d={dStr} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
            ))}

            {/* Tangent Line (Orange) */}
            {tangentSegment && (
              <line
                x1={tangentSegment.x1}
                y1={tangentSegment.y1}
                x2={tangentSegment.x2}
                y2={tangentSegment.y2}
                stroke="#f59e0b"
                strokeWidth="2"
              />
            )}

            {/* Normal Line (Emerald) */}
            {normalSegment && (
              <line
                x1={normalSegment.x1}
                y1={normalSegment.y1}
                x2={normalSegment.x2}
                y2={normalSegment.y2}
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
            )}

            {/* Current Selected Point */}
            <circle
              cx={scaleX(curX, meta.plotBounds)}
              cy={scaleY(curY, meta.plotBounds)}
              r="6"
              fill="#ec4899"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
          </svg>

          {/* Legend */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              marginTop: '0.5rem',
              fontSize: '0.8rem',
              color: '#cbd5e1',
            }}
          >
            <span>
              <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>—</span> {meta.equationLatex}
            </span>
            <span>
              <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>—</span> {isTr ? 'Teğet Doğrusu' : 'Tangent Line'}
            </span>
            {showNormal && (
              <span>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>- -</span> {isTr ? 'Normal Doğrusu' : 'Normal Line'}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 4. Numerical Readout Table */}
      {currentEval && (
        <section className="studio-section" aria-labelledby="implicit-metrics-heading">
          <h3 id="implicit-metrics-heading" className="section-label">
            {isTr ? '4. Analitik Türev ve Doğru Denklemleri' : '4. Analytical Derivative & Linear Equations'}
          </h3>

          <div className="table-responsive" style={{ overflowX: 'auto' }}>
            <table
              className="data-table"
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.875rem',
                textAlign: 'left',
              }}
            >
              <thead>
                <tr style={{ borderBottom: '1px solid #334155', color: '#94a3b8' }}>
                  <th style={{ padding: '0.5rem' }}>{isTr ? 'Metrik' : 'Metric'}</th>
                  <th style={{ padding: '0.5rem' }}>{isTr ? 'Formül' : 'Formula'}</th>
                  <th style={{ padding: '0.5rem' }}>{isTr ? 'Değer' : 'Value'}</th>
                  <th style={{ padding: '0.5rem' }}>{isTr ? 'Geometrik Yorum' : 'Geometric Meaning'}</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #1e293b' }}>
                  <td style={{ padding: '0.5rem' }}>
                    <strong style={{ color: '#f59e0b' }}>{isTr ? 'Teğet Eğimi (m)' : 'Tangent Slope (m)'}</strong>
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    <code>{meta.derivativeFormulaLatex}</code>
                  </td>
                  <td style={{ padding: '0.5rem', fontWeight: 'bold', color: '#f59e0b' }}>
                    {currentEval.isVerticalTangent
                      ? 'DÜŞEY (±∞)'
                      : currentEval.slope !== null
                      ? currentEval.slope.toFixed(4)
                      : 'TANIMSIZ'}
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    <code>{currentEval.tangentEquation}</code>
                  </td>
                </tr>

                <tr style={{ borderBottom: '1px solid #1e293b' }}>
                  <td style={{ padding: '0.5rem' }}>
                    <strong style={{ color: '#10b981' }}>{isTr ? 'Normal Eğimi (m_norm)' : 'Normal Slope (m_norm)'}</strong>
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    <code>-1 / (dy/dx)</code>
                  </td>
                  <td style={{ padding: '0.5rem', fontWeight: 'bold', color: '#10b981' }}>
                    {currentEval.normalSlope !== null ? currentEval.normalSlope.toFixed(4) : isTr ? 'DÜŞEY' : 'VERTICAL'}
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    <code>{currentEval.normalEquation}</code>
                  </td>
                </tr>

                {currentEval.secondDerivative !== null && (
                  <tr>
                    <td style={{ padding: '0.5rem' }}>
                      <strong style={{ color: '#a78bfa' }}>{isTr ? 'İkinci Türev (d²y/dx²)' : 'Second Derivative'}</strong>
                    </td>
                    <td style={{ padding: '0.5rem' }}>
                      <code>y&apos;&apos;</code>
                    </td>
                    <td style={{ padding: '0.5rem', fontWeight: 'bold', color: '#a78bfa' }}>
                      {currentEval.secondDerivative.toFixed(4)}
                    </td>
                    <td style={{ padding: '0.5rem' }}>
                      {currentEval.secondDerivative > 0
                        ? isTr ? 'Yukarı Konveks (U-şekli)' : 'Concave Up'
                        : isTr ? 'Aşağı Konkav (Ters U)' : 'Concave Down'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </section>
  );
}
