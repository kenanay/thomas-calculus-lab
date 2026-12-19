'use client';

import React from 'react';
import type {EpsilonDeltaVerification, Point2D, PreciseLimitModelId} from '@calculus/math-core';
import {PRECISE_LIMIT_CATALOG} from '@calculus/math-core';

type InteractiveEpsilonDeltaGraphProps = Readonly<{
  selectedModel: PreciseLimitModelId;
  curvePoints: readonly Point2D[];
  epsilon: number;
  delta: number;
  verification: EpsilonDeltaVerification;
  showCorridor: boolean;
  showTunnel: boolean;
  showViolations: boolean;
  locale: string;
}>;

export function InteractiveEpsilonDeltaGraph({
  selectedModel,
  curvePoints,
  epsilon,
  delta,
  verification,
  showCorridor,
  showTunnel,
  showViolations,
  locale
}: InteractiveEpsilonDeltaGraphProps) {
  const isTr = locale === 'tr';
  const info = PRECISE_LIMIT_CATALOG[selectedModel];

  const svgWidth = 600;
  const svgHeight = 440;
  const padding = 55;

  const [xMin, xMax] = info.xRange;
  const [yMin, yMax] = info.yRange;

  const toSvgX = (x: number): number => {
    return padding + ((x - xMin) / (xMax - xMin)) * (svgWidth - 2 * padding);
  };

  const toSvgY = (y: number): number => {
    return svgHeight - padding - ((y - yMin) / (yMax - yMin)) * (svgHeight - 2 * padding);
  };

  const svgPathFromPoints = (points: readonly Point2D[]): string => {
    if (points.length === 0) return '';
    let d = '';
    let isFirst = true;

    for (const p of points) {
      if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) {
        isFirst = true;
        continue;
      }
      const sx = toSvgX(p.x);
      const sy = toSvgY(p.y);

      if (sy < -60 || sy > svgHeight + 60) {
        isFirst = true;
        continue;
      }

      if (isFirst) {
        d += `M ${sx.toFixed(1)} ${sy.toFixed(1)} `;
        isFirst = false;
      } else {
        d += `L ${sx.toFixed(1)} ${sy.toFixed(1)} `;
      }
    }
    return d;
  };

  const fPath = svgPathFromPoints(curvePoints);

  // SVG Coordinates for geometry
  const cSvgX = toSvgX(info.c);
  const lSvgY = toSvgY(info.L);

  const xLeft = info.c - delta;
  const xRight = info.c + delta;
  const leftSvgX = toSvgX(xLeft);
  const rightSvgX = toSvgX(xRight);

  const yTop = info.L + epsilon;
  const yBottom = info.L - epsilon;
  const topSvgY = toSvgY(yTop);
  const bottomSvgY = toSvgY(yBottom);

  // Axes ticks
  const xTicks: number[] = [];
  const xStep = (xMax - xMin) <= 5 ? 1 : 2;
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += xStep) {
    xTicks.push(x);
  }

  const yTicks: number[] = [];
  const yStep = (yMax - yMin) <= 4 ? 1 : 2;
  for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y += yStep) {
    yTicks.push(y);
  }

  return (
    <div className="interactive-plotter-panel" style={{position: 'relative'}}>
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '📈 2B Dinamik ε-δ Koridor Grafiği' : '📈 2D Dynamic ε-δ Corridor Graph'}
        </h2>
        <div style={{display: 'flex', gap: '8px', fontSize: '11px', flexWrap: 'wrap'}}>
          <span style={{color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#38bdf8'}} />
            f(x)
          </span>
          <span style={{color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b'}} />
            (c, L)
          </span>
          {showCorridor && (
            <span style={{color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px'}}>
              <span style={{display: 'inline-block', width: '10px', height: '4px', background: 'rgba(245, 158, 11, 0.4)'}} />
              ε-Koridoru (L ± ε)
            </span>
          )}
          {showTunnel && (
            <span style={{color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px'}}>
              <span style={{display: 'inline-block', width: '4px', height: '10px', background: 'rgba(56, 189, 248, 0.4)'}} />
              δ-Tüneli (c ± δ)
            </span>
          )}
        </div>
      </div>

      <div className="svg-container" style={{width: '100%', overflowX: 'auto'}}>
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="plot-svg"
          style={{background: '#090d16', borderRadius: '8px', display: 'block', margin: '0 auto'}}
          role="img"
          aria-label={
            isTr
              ? `${info.nameTr} için ε-δ koridor grafiği. Durum: ${verification.status}.`
              : `Epsilon-delta corridor graph for ${info.nameEn}. Status: ${verification.status}.`
          }
        >
          {/* Background Grid */}
          <g className="grid-lines" stroke="#1f2937" strokeWidth="0.8" strokeDasharray="3 3">
            {xTicks.map((xVal) => {
              const sx = toSvgX(xVal);
              return <line key={`gx-${xVal}`} x1={sx} y1={padding} x2={sx} y2={svgHeight - padding} />;
            })}
            {yTicks.map((yVal) => {
              const sy = toSvgY(yVal);
              return <line key={`gy-${yVal}`} x1={padding} y1={sy} x2={svgWidth - padding} y2={sy} />;
            })}
          </g>

          {/* Horizontal Epsilon-Corridor Band */}
          {showCorridor && (
            <g className="epsilon-corridor-band">
              <rect
                x={padding}
                y={Math.min(topSvgY, bottomSvgY)}
                width={svgWidth - 2 * padding}
                height={Math.abs(bottomSvgY - topSvgY)}
                fill="rgba(245, 158, 11, 0.08)"
              />
              {/* Top border line L + eps */}
              <line
                x1={padding}
                y1={topSvgY}
                x2={svgWidth - padding}
                y2={topSvgY}
                stroke="#f59e0b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text
                x={padding + 6}
                y={topSvgY - 4}
                textAnchor="start"
                fill="#f59e0b"
                fontSize="10"
                fontFamily="monospace"
              >
                L+ε ({yTop.toFixed(2)})
              </text>

              {/* Bottom border line L - eps */}
              <line
                x1={padding}
                y1={bottomSvgY}
                x2={svgWidth - padding}
                y2={bottomSvgY}
                stroke="#f59e0b"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text
                x={padding + 6}
                y={bottomSvgY + 12}
                textAnchor="start"
                fill="#f59e0b"
                fontSize="10"
                fontFamily="monospace"
              >
                L-ε ({yBottom.toFixed(2)})
              </text>
            </g>
          )}

          {/* Vertical Delta-Tunnel Band */}
          {showTunnel && (
            <g className="delta-tunnel-band">
              <rect
                x={Math.min(leftSvgX, rightSvgX)}
                y={padding}
                width={Math.abs(rightSvgX - leftSvgX)}
                height={svgHeight - 2 * padding}
                fill="rgba(56, 189, 248, 0.08)"
              />
              {/* Left border line c - delta */}
              <line
                x1={leftSvgX}
                y1={padding}
                x2={leftSvgX}
                y2={svgHeight - padding}
                stroke="#38bdf8"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text
                x={leftSvgX}
                y={svgHeight - padding + 16}
                textAnchor="middle"
                fill="#38bdf8"
                fontSize="10"
                fontFamily="monospace"
              >
                c-δ ({xLeft.toFixed(2)})
              </text>

              {/* Right border line c + delta */}
              <line
                x1={rightSvgX}
                y1={padding}
                x2={rightSvgX}
                y2={svgHeight - padding}
                stroke="#38bdf8"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text
                x={rightSvgX}
                y={svgHeight - padding + 16}
                textAnchor="middle"
                fill="#38bdf8"
                fontSize="10"
                fontFamily="monospace"
              >
                c+δ ({xRight.toFixed(2)})
              </text>
            </g>
          )}

          {/* Intersection Safe Window [c - delta, c + delta] x [L - eps, L + eps] */}
          {showCorridor && showTunnel && (
            <rect
              x={Math.min(leftSvgX, rightSvgX)}
              y={Math.min(topSvgY, bottomSvgY)}
              width={Math.abs(rightSvgX - leftSvgX)}
              height={Math.abs(bottomSvgY - topSvgY)}
              fill={verification.isSatisfied ? "rgba(16, 185, 129, 0.15)" : "rgba(239, 68, 68, 0.15)"}
              stroke={verification.isSatisfied ? "#10b981" : "#ef4444"}
              strokeWidth="1.8"
            />
          )}

          {/* Coordinate Axes */}
          <g className="axes" stroke="#4b5563" strokeWidth="1.2">
            <line x1={padding} y1={svgHeight - padding} x2={svgWidth - padding} y2={svgHeight - padding} />
            <line x1={padding} y1={padding} x2={padding} y2={svgHeight - padding} />
          </g>

          {/* Axis Numerical Labels */}
          <g className="axis-labels" fill="#9ca3af" fontSize="10" fontFamily="sans-serif">
            {xTicks.map((xVal) => {
              const sx = toSvgX(xVal);
              return (
                <text key={`tx-${xVal}`} x={sx} y={svgHeight - padding + 28} textAnchor="middle">
                  {xVal}
                </text>
              );
            })}
            {yTicks.map((yVal) => {
              const sy = toSvgY(yVal);
              return (
                <text key={`ty-${yVal}`} x={padding - 18} y={sy + 3} textAnchor="end">
                  {yVal}
                </text>
              );
            })}
          </g>

          {/* Horizontal Limit Line y = L */}
          <line
            x1={padding}
            y1={lSvgY}
            x2={svgWidth - padding}
            y2={lSvgY}
            stroke="#f59e0b"
            strokeWidth="1.2"
            strokeDasharray="2 3"
          />
          <text
            x={svgWidth - padding - 6}
            y={lSvgY - 4}
            textAnchor="end"
            fill="#f59e0b"
            fontSize="10"
            fontWeight="bold"
            fontFamily="monospace"
          >
            L={info.L}
          </text>

          {/* Vertical c line */}
          <line
            x1={cSvgX}
            y1={padding}
            x2={cSvgX}
            y2={svgHeight - padding}
            stroke="#6b7280"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          <text
            x={cSvgX}
            y={svgHeight - padding + 28}
            textAnchor="middle"
            fill="#f59e0b"
            fontSize="10"
            fontWeight="bold"
          >
            c={info.c}
          </text>

          {/* Main Curve f(x) */}
          <path
            d={fPath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Target Point (c, L) */}
          <circle
            cx={cSvgX}
            cy={lSvgY}
            r="6"
            fill="#f59e0b"
            stroke="#ffffff"
            strokeWidth="2"
          />

          {/* Highlight Violations */}
          {showViolations && verification.violatingPoints.length > 0 && (
            <g className="violation-markers">
              {verification.violatingPoints.map((pt, idx) => {
                const sx = toSvgX(pt.x);
                const sy = toSvgY(pt.y);
                if (sx < padding || sx > svgWidth - padding) return null;
                return (
                  <circle
                    key={`viol-${idx}`}
                    cx={sx}
                    cy={sy}
                    r="4.5"
                    fill="#ef4444"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                );
              })}
            </g>
          )}
        </svg>
      </div>

      {/* Footer Info */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '10px',
          padding: '8px 12px',
          background: 'rgba(15, 23, 42, 0.6)',
          borderRadius: '6px',
          fontSize: '12px',
          color: '#cbd5e1',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        <div>
          <span style={{color: '#f59e0b', fontWeight: 'bold'}}>ε-Bant Aralığı:</span> [{yBottom.toFixed(2)}, {yTop.toFixed(2)}]
        </div>
        <div style={{color: verification.isSatisfied ? '#34d399' : '#f87171', fontWeight: 'bold'}}>
          {verification.isSatisfied
            ? isTr ? '✓ Fonksiyon δ tüneli boyunca tamamen ε koridorunda kalıyor' : '✓ Function remains inside ε corridor throughout δ tunnel'
            : isTr ? '✗ Fonksiyon δ tüneli içinde ε koridorunun dışına taşıyor!' : '✗ Function escapes ε corridor inside δ tunnel!'}
        </div>
        <div>
          <span style={{color: '#38bdf8', fontWeight: 'bold'}}>δ-Tünel Aralığı:</span> [{xLeft.toFixed(2)}, {xRight.toFixed(2)}]
        </div>
      </div>
    </div>
  );
}
