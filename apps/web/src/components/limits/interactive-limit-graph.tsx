'use client';

import React from 'react';
import type {LimitModelId, Point2D} from '@calculus/math-core';
import {LIMIT_CATALOG} from '@calculus/math-core';

type InteractiveLimitGraphProps = Readonly<{
  selectedModel: LimitModelId;
  curvePoints: readonly Point2D[];
  lowerCurvePoints?: readonly Point2D[];
  upperCurvePoints?: readonly Point2D[];
  holePoint?: Point2D;
  c: number;
  delta: number;
  showHoleMarker: boolean;
  showLimitLine: boolean;
  showBounds: boolean;
  locale: string;
}>;

export function InteractiveLimitGraph({
  selectedModel,
  curvePoints,
  lowerCurvePoints,
  upperCurvePoints,
  holePoint,
  c,
  delta,
  showHoleMarker,
  showLimitLine,
  showBounds,
  locale
}: InteractiveLimitGraphProps) {
  const isTr = locale === 'tr';
  const info = LIMIT_CATALOG[selectedModel];

  const svgWidth = 600;
  const svgHeight = 440;
  const padding = 50;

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
  const lowerPath = lowerCurvePoints ? svgPathFromPoints(lowerCurvePoints) : '';
  const upperPath = upperCurvePoints ? svgPathFromPoints(upperCurvePoints) : '';

  // Limit value L
  const L = info.analyticLimit;
  const limitSvgY = toSvgY(L);
  const cSvgX = toSvgX(c);

  // Left approaching point
  const xLeft = c - delta;
  const yLeft = info.fn(xLeft) ?? (info.fnStabilized ? info.fnStabilized(xLeft) : L);
  const leftSvgX = toSvgX(xLeft);
  const leftSvgY = toSvgY(yLeft);

  // Right approaching point
  const xRight = c + delta;
  const yRight = info.fn(xRight) ?? (info.fnStabilized ? info.fnStabilized(xRight) : L);
  const rightSvgX = toSvgX(xRight);
  const rightSvgY = toSvgY(yRight);

  // Zero axes
  const originX = toSvgX(0);
  const originY = toSvgY(0);

  // Generate tick marks
  const xTicks: number[] = [];
  const xStep = (xMax - xMin) <= 4 ? 1 : 2;
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += xStep) {
    xTicks.push(x);
  }

  const yTicks: number[] = [];
  const ySpan = yMax - yMin;
  const yStep = ySpan <= 0.1 ? 0.02 : ySpan <= 2 ? 0.5 : 2;
  for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
    yTicks.push(Number(y.toFixed(3)));
  }

  return (
    <div className="interactive-plotter-panel" style={{position: 'relative'}}>
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '📈 2B Dinamik Limit ve Yaklaşım Grafiği' : '📈 2D Dynamic Limit & Approach Graph'}
        </h2>
        <div style={{display: 'flex', gap: '8px', fontSize: '11px', flexWrap: 'wrap'}}>
          <span style={{color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#38bdf8'}} />
            f(x)
          </span>
          <span style={{color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#60a5fa'}} />
            {isTr ? 'Sol Yaklaşım (c - δ)' : 'Left Approach'}
          </span>
          <span style={{color: '#ec4899', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#ec4899'}} />
            {isTr ? 'Sağ Yaklaşım (c + δ)' : 'Right Approach'}
          </span>
          {showLimitLine && (
            <span style={{color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px'}}>
              <span style={{display: 'inline-block', width: '10px', height: '2px', background: '#f59e0b'}} />
              y = L
            </span>
          )}
          {showBounds && selectedModel === 'squeeze-sinc' && (
            <>
              <span style={{color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px'}}>
                <span style={{display: 'inline-block', width: '10px', height: '2px', background: '#10b981'}} />
                g(x) = 1 - x²/6
              </span>
              <span style={{color: '#a855f7', display: 'flex', alignItems: 'center', gap: '4px'}}>
                <span style={{display: 'inline-block', width: '10px', height: '2px', background: '#a855f7'}} />
                h(x) = 1
              </span>
            </>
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
              ? `${info.nameTr} için grafik, x yaklaştıkça sol ve sağ noktalar L=${L.toFixed(4)} değerine yakınsar.`
              : `Graph for ${info.nameEn}, points converge towards limit L=${L.toFixed(4)}.`
          }
        >
          {/* Background Grid */}
          <g className="grid-lines" stroke="#2a3647" strokeWidth="1" strokeDasharray="3 3">
            {xTicks.map((xVal) => {
              const sx = toSvgX(xVal);
              return <line key={`gx-${xVal}`} x1={sx} y1={padding} x2={sx} y2={svgHeight - padding} />;
            })}
            {yTicks.map((yVal) => {
              const sy = toSvgY(yVal);
              return <line key={`gy-${yVal}`} x1={padding} y1={sy} x2={svgWidth - padding} y2={sy} />;
            })}
          </g>

          {/* Coordinate Axes */}
          <g className="axes" stroke="#5b6a7e" strokeWidth="1.5">
            {/* X axis (if in range) */}
            {originY >= padding && originY <= svgHeight - padding && (
              <line x1={padding} y1={originY} x2={svgWidth - padding} y2={originY} />
            )}
            {/* Y axis (if in range) */}
            {originX >= padding && originX <= svgWidth - padding && (
              <line x1={originX} y1={padding} x2={originX} y2={svgHeight - padding} />
            )}
          </g>

          {/* Axis Labels & Ticks */}
          <g className="axis-labels" fill="#b0b8c4" fontSize="12" fontWeight="600" fontFamily="sans-serif">
            {xTicks.map((xVal) => {
              const sx = toSvgX(xVal);
              const labelY = Math.min(Math.max(originY + 16, padding + 16), svgHeight - padding + 16);
              return (
                <text key={`tx-${xVal}`} x={sx} y={labelY} textAnchor="middle">
                  {xVal}
                </text>
              );
            })}
            {yTicks.map((yVal) => {
              const sy = toSvgY(yVal);
              const labelX = Math.min(Math.max(originX - 8, padding - 8), svgWidth - padding - 8);
              return (
                <text key={`ty-${yVal}`} x={labelX} y={sy + 4} textAnchor="end">
                  {yVal.toFixed(ySpan <= 0.1 ? 2 : 1)}
                </text>
              );
            })}
          </g>

          {/* Squeeze Theorem Bounds (if enabled) */}
          {showBounds && selectedModel === 'squeeze-sinc' && (
            <>
              {lowerPath && (
                <path
                  d={lowerPath}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
              )}
              {upperPath && (
                <path
                  d={upperPath}
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
              )}
            </>
          )}

          {/* Horizontal Limit Line y = L */}
          {showLimitLine && limitSvgY >= padding && limitSvgY <= svgHeight - padding && (
            <g className="limit-guide-line">
              <line
                x1={padding}
                y1={limitSvgY}
                x2={svgWidth - padding}
                y2={limitSvgY}
                stroke="#f59e0b"
                strokeWidth="1.6"
                strokeDasharray="6 4"
              />
              <text
                x={svgWidth - padding - 6}
                y={limitSvgY - 8}
                textAnchor="end"
                fill="#fbbf24"
                fontSize="12"
                fontWeight="700"
              >
                {`L = ${L.toFixed(L < 0.1 ? 3 : 2)}`}
              </text>
            </g>
          )}

          {/* Target c vertical guide */}
          {cSvgX >= padding && cSvgX <= svgWidth - padding && (
            <line
              x1={cSvgX}
              y1={padding}
              x2={cSvgX}
              y2={svgHeight - padding}
              stroke="#6b7280"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
          )}

          {/* Main Curve f(x) */}
          <path
            d={fPath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Delta Approach Arrows & Interval on X-axis */}
          {cSvgX >= padding && cSvgX <= svgWidth - padding && (
            <g className="delta-indicators">
              {/* Left approach point vertical dotted line */}
              <line
                x1={leftSvgX}
                y1={leftSvgY}
                x2={leftSvgX}
                y2={originY >= padding && originY <= svgHeight - padding ? originY : svgHeight - padding}
                stroke="#60a5fa"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              {/* Right approach point vertical dotted line */}
              <line
                x1={rightSvgX}
                y1={rightSvgY}
                x2={rightSvgX}
                y2={originY >= padding && originY <= svgHeight - padding ? originY : svgHeight - padding}
                stroke="#ec4899"
                strokeWidth="1"
                strokeDasharray="2 2"
              />

              {/* Left Approaching Point (Blue) */}
              <circle
                cx={leftSvgX}
                cy={leftSvgY}
                r="6.5"
                fill="#60a5fa"
                stroke="#ffffff"
                strokeWidth="2"
                className="graph-interactive-point"
              />
              {/* Right Approaching Point (Pink) */}
              <circle
                cx={rightSvgX}
                cy={rightSvgY}
                r="6.5"
                fill="#ec4899"
                stroke="#ffffff"
                strokeWidth="2"
                className="graph-interactive-point"
              />
            </g>
          )}

          {/* Removable Discontinuity Hole (Open Circle) */}
          {showHoleMarker && holePoint && (
            <g className="hole-marker">
              <circle
                cx={cSvgX}
                cy={limitSvgY}
                r="6.5"
                fill="#090d16"
                stroke="#f59e0b"
                strokeWidth="2.8"
              />
              {/* Text label indicating hole */}
              <rect
                x={cSvgX + 8}
                y={limitSvgY - 18}
                width={isTr ? "108" : "96"}
                height="18"
                rx="4"
                fill="rgba(15, 23, 42, 0.85)"
                stroke="#f59e0b"
                strokeWidth="0.8"
              />
              <text
                x={cSvgX + 12}
                y={limitSvgY - 5}
                fill="#f59e0b"
                fontSize="10"
                fontWeight="bold"
              >
                {isTr ? `Delik: f(${c}) tanımsız` : `Hole: f(${c}) undef.`}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Legend / Visual explanation footer */}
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
          <span style={{color: '#60a5fa', fontWeight: 'bold'}}>
            x = c - δ ({xLeft.toFixed(4)}):
          </span>{' '}
          f(x) = {yLeft.toFixed(5)}
        </div>
        <div style={{color: '#f59e0b', fontWeight: 'bold'}}>
          {info.hasHole
            ? isTr
              ? `○ c = ${c} noktasında fonksiyon tanımsız, ancak limit L = ${L.toFixed(4)}!`
              : `○ Function undefined at c = ${c}, yet limit L = ${L.toFixed(4)}!`
            : isTr
              ? `Limit L = ${L.toFixed(4)}`
              : `Limit L = ${L.toFixed(4)}`}
        </div>
        <div>
          <span style={{color: '#ec4899', fontWeight: 'bold'}}>
            x = c + δ ({xRight.toFixed(4)}):
          </span>{' '}
          f(x) = {yRight.toFixed(5)}
        </div>
      </div>
    </div>
  );
}
