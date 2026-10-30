'use client';

import React, {useMemo} from 'react';
import {
  calculatePositionalEncoding,
  generateTrigWaveSamples
} from '@calculus/math-core';

type WaveGraphProps = Readonly<{
  theta: number;
  onSelectTheta: (theta: number) => void;
  locale: string;
}>;

const WIDTH = 520;
const HEIGHT = 240;
const PADDING = {top: 24, right: 30, bottom: 36, left: 45};

const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;

const X_MIN = 0;
const X_MAX = 2 * Math.PI;
const Y_MIN = -1.25;
const Y_MAX = 1.25;

export function WaveGraph({theta, onSelectTheta, locale}: WaveGraphProps) {
  const isTr = locale === 'tr';

  const samples = useMemo(() => {
    return generateTrigWaveSamples(X_MIN, X_MAX, 120);
  }, []);

  // Coordinate scales
  const scaleX = (x: number) => PADDING.left + ((x - X_MIN) / (X_MAX - X_MIN)) * PLOT_WIDTH;
  const scaleY = (y: number) => PADDING.top + ((Y_MAX - y) / (Y_MAX - Y_MIN)) * PLOT_HEIGHT;

  // Path generators
  const sinPath = useMemo(() => {
    return samples
      .map((s, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(s.theta).toFixed(1)} ${scaleY(s.sin).toFixed(1)}`)
      .join(' ');
  }, [samples]);

  const cosPath = useMemo(() => {
    return samples
      .map((s, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(s.theta).toFixed(1)} ${scaleY(s.cos).toFixed(1)}`)
      .join(' ');
  }, [samples]);

  // Current angle cursor
  const normalizedTheta = theta % (2 * Math.PI);
  const cursorX = scaleX(normalizedTheta);
  const currentSin = Math.sin(normalizedTheta);
  const currentCos = Math.cos(normalizedTheta);
  const curSinY = scaleY(currentSin);
  const curCosY = scaleY(currentCos);

  // Positional Encoding demo calculation for current theta
  const tokenPos = Math.max(1, Math.round((normalizedTheta / (2 * Math.PI)) * 16));
  const peVector = useMemo(() => {
    return calculatePositionalEncoding(tokenPos, 8);
  }, [tokenPos]);

  // Click on SVG to select theta
  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = (clickX - PADDING.left) / PLOT_WIDTH;
    if (ratio >= 0 && ratio <= 1) {
      const newTheta = X_MIN + ratio * (X_MAX - X_MIN);
      onSelectTheta(newTheta);
    }
  };

  // Ticks
  const xTicks = [
    {val: 0, label: '0'},
    {val: Math.PI / 2, label: 'π/2'},
    {val: Math.PI, label: 'π'},
    {val: (3 * Math.PI) / 2, label: '3π/2'},
    {val: 2 * Math.PI, label: '2π'}
  ];

  const yTicks = [1.0, 0.5, 0, -0.5, -1.0];

  return (
    <div className="wave-graph-panel">
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '🌊 Eşzamanlı Sinüs ve Kosinüs Dalgaları' : '🌊 Concurrent Sine & Cosine Waves'}
        </h2>
        <div className="wave-legend" aria-hidden="true">
          <span className="legend-item">
            <span className="legend-line sin-line" />
            <span className="legend-text">sin(θ)</span>
          </span>
          <span className="legend-item">
            <span className="legend-line cos-line" />
            <span className="legend-text">cos(θ)</span>
          </span>
        </div>
      </div>

      <div className="wave-canvas-wrapper">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="wave-svg"
          onClick={handleSvgClick}
          role="img"
          aria-label={
            isTr
              ? `Sinüs ve kosinüs dalga grafiği. Seçili açı: ${(normalizedTheta / Math.PI).toFixed(2)}π radyan, sin: ${currentSin.toFixed(2)}, cos: ${currentCos.toFixed(2)}`
              : `Sine and cosine wave graph. Selected angle: ${(normalizedTheta / Math.PI).toFixed(2)}π radians, sin: ${currentSin.toFixed(2)}, cos: ${currentCos.toFixed(2)}`
          }
        >
          {/* Subtle Grid */}
          {yTicks.map((y) => (
            <line
              key={`grid-y-${y}`}
              x1={PADDING.left}
              y1={scaleY(y)}
              x2={WIDTH - PADDING.right}
              y2={scaleY(y)}
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1"
              strokeDasharray={y === 0 ? 'none' : '3 3'}
            />
          ))}

          {/* Zero Axis */}
          <line
            x1={PADDING.left}
            y1={scaleY(0)}
            x2={WIDTH - PADDING.right}
            y2={scaleY(0)}
            stroke="#475569"
            strokeWidth="1.2"
          />
          <line
            x1={scaleX(0)}
            y1={PADDING.top}
            x2={scaleX(0)}
            y2={HEIGHT - PADDING.bottom}
            stroke="#475569"
            strokeWidth="1.2"
          />

          {/* X Ticks & Labels */}
          {xTicks.map((t) => {
            const x = scaleX(t.val);
            return (
              <g key={`xtick-${t.label}`}>
                <line x1={x} y1={scaleY(0) - 3} x2={x} y2={scaleY(0) + 3} stroke="#94a3b8" />
                <text
                  x={x}
                  y={HEIGHT - PADDING.bottom + 18}
                  fill="#94a3b8"
                  fontSize="11"
                  textAnchor="middle"
                  fontFamily="ui-monospace, monospace"
                >
                  {t.label}
                </text>
              </g>
            );
          })}

          {/* Y Ticks & Labels */}
          {yTicks.map((y) => (
            <text
              key={`ytick-${y}`}
              x={PADDING.left - 8}
              y={scaleY(y) + 4}
              fill="#64748b"
              fontSize="10"
              textAnchor="end"
              fontFamily="ui-monospace, monospace"
            >
              {y.toFixed(1)}
            </text>
          ))}

          {/* Cosine Wave (Indigo) */}
          <path
            d={cosPath}
            fill="none"
            stroke="#6366f1"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Sine Wave (Emerald) */}
          <path
            d={sinPath}
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Vertical cursor line at theta */}
          <line
            x1={cursorX}
            y1={PADDING.top}
            x2={cursorX}
            y2={HEIGHT - PADDING.bottom}
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Current Cos point marker */}
          <circle cx={cursorX} cy={curCosY} r="5" fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />

          {/* Current Sin point marker */}
          <circle cx={cursorX} cy={curSinY} r="5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      </div>

      {/* AI Transformer Positional Encoding Connection Card */}
      <div className="pe-bridge-card">
        <div className="pe-bridge-header">
          <div className="pe-title-group">
            <span className="pe-badge">AI Bridge · Attention Is All You Need</span>
            <h3 className="pe-heading">
              {isTr
                ? 'Transformer Konumsal Kodlama (Positional Encoding)'
                : 'Transformer Positional Encoding (Vaswani et al. 2017)'}
            </h3>
          </div>
          <span className="pe-pos-pill">
            {isTr ? `Belirteç Konumu (pos): ${tokenPos}` : `Token Position (pos): ${tokenPos}`}
          </span>
        </div>

        <p className="pe-description">
          {isTr
            ? 'Dikkat (Self-Attention) mekanizması sıra-duyarsızdır (farklı sıradaki kelimeleri ayırt edemez). Transformer mimarisi, her kelimenin sırasını sinüs ve kosinüs dalgalarının geometrik frekansları ile kodlar:'
            : 'Self-Attention is permutation-invariant (order-blind). Transformers inject token order by projecting sequence positions across orthogonal sine and cosine waves at varying geometric frequencies:'}
        </p>

        <div className="pe-formula-box">
          <code>PE(pos, 2i) = sin(pos / 10000^(2i/d)) &nbsp;·&nbsp; PE(pos, 2i+1) = cos(pos / 10000^(2i/d))</code>
        </div>

        <div className="pe-vector-display">
          <span className="pe-vector-label">
            {isTr ? `pos = ${tokenPos} için PE Vektörü (d = 8):` : `PE Vector for pos = ${tokenPos} (d = 8):`}
          </span>
          <div className="pe-values-row">
            {peVector.values.map((v, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`pe-cell ${isEven ? 'sin-dim' : 'cos-dim'}`}>
                  <span className="pe-dim-label">{isEven ? `sin(i=${idx/2})` : `cos(i=${(idx-1)/2})`}</span>
                  <span className="pe-dim-val">{v.toFixed(3)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
