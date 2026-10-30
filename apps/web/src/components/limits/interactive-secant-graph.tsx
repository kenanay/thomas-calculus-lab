'use client';

import React from 'react';
import type {Point2D, RatesCurveId, SecantTangentState} from '@calculus/math-core';
import {RATES_CATALOG} from '@calculus/math-core';

type InteractiveSecantGraphProps = Readonly<{
  selectedCurve: RatesCurveId;
  curvePoints: readonly Point2D[];
  state: SecantTangentState;
  showSecant: boolean;
  showTangent: boolean;
  showDeltaTriangle: boolean;
  locale: string;
}>;

export function InteractiveSecantGraph({
  selectedCurve,
  curvePoints,
  state,
  showSecant,
  showTangent,
  showDeltaTriangle,
  locale
}: InteractiveSecantGraphProps) {
  const isTr = locale === 'tr';
  const info = RATES_CATALOG[selectedCurve];

  const svgWidth = 600;
  const svgHeight = 440;
  const padding = 45;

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

      // Clamp extreme points
      if (sy < -50 || sy > svgHeight + 50) {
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

  // Line endpoints for tangent line
  const tanStart = {x: xMin, y: state.tangentLine.m * xMin + state.tangentLine.b};
  const tanEnd = {x: xMax, y: state.tangentLine.m * xMax + state.tangentLine.b};

  // Line endpoints for secant line (if exists)
  const secStart = state.secantLine ? {x: xMin, y: state.secantLine.m * xMin + state.secantLine.b} : null;
  const secEnd = state.secantLine ? {x: xMax, y: state.secantLine.m * xMax + state.secantLine.b} : null;

  // Origin
  const originX = toSvgX(0);
  const originY = toSvgY(0);

  return (
    <div className="interactive-plotter-panel" style={{position: 'relative'}}>
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '📈 2B Dinamik Sekant ve Teğet Grafiği' : '📈 2D Dynamic Secant & Tangent Graph'}
        </h2>
        <div style={{display: 'flex', gap: '8px', fontSize: '11px'}}>
          <span style={{color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#38bdf8'}} />
            {isTr ? 'Sekant (m_sec)' : 'Secant'}
          </span>
          <span style={{color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b'}} />
            {isTr ? 'Teğet (m_tan)' : 'Tangent'}
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="plot-svg"
        role="img"
        aria-label={
          isTr
            ? `${info.nameTr} fonksiyonu, P sabit pivot noktası, Q hareketli noktası, sekant ve teğet doğruları`
            : `${info.nameEn} curve with fixed pivot P, moving Q, secant and tangent lines`
        }
        style={{
          width: '100%',
          height: 'auto',
          background: 'rgba(10, 14, 23, 0.7)',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <title>{isTr ? 'Sekant ve Teğet Geometrisi' : 'Secant and Tangent Geometry'}</title>

        {/* X Axis */}
        {yMin <= 0 && yMax >= 0 && (
          <line
            x1={padding}
            y1={originY}
            x2={svgWidth - padding}
            y2={originY}
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1.5"
          />
        )}

        {/* Y Axis */}
        {xMin <= 0 && xMax >= 0 && (
          <line
            x1={originX}
            y1={padding}
            x2={originX}
            y2={svgHeight - padding}
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1.5"
          />
        )}

        {/* Delta Triangle (Δx, Δy) */}
        {showDeltaTriangle && state.q && !state.isSingular && (
          <g className="delta-triangle">
            {/* Horizontal line: P(x0, y0) -> (x1, y0) */}
            <line
              x1={toSvgX(state.p.x)}
              y1={toSvgY(state.p.y)}
              x2={toSvgX(state.q.x)}
              y2={toSvgY(state.p.y)}
              stroke="#06b6d4"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            {/* Vertical line: (x1, y0) -> Q(x1, y1) */}
            <line
              x1={toSvgX(state.q.x)}
              y1={toSvgY(state.p.y)}
              x2={toSvgX(state.q.x)}
              y2={toSvgY(state.q.y)}
              stroke="#ec4899"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            {/* Labels */}
            <text
              x={(toSvgX(state.p.x) + toSvgX(state.q.x)) / 2}
              y={toSvgY(state.p.y) + (state.deltaY && state.deltaY > 0 ? 16 : -8)}
              fill="#06b6d4"
              fontSize="11"
              fontFamily="monospace"
              textAnchor="middle"
            >
              Δx = {state.deltaX.toFixed(2)}
            </text>
            <text
              x={toSvgX(state.q.x) + (state.deltaX > 0 ? 10 : -10)}
              y={(toSvgY(state.p.y) + toSvgY(state.q.y)) / 2}
              fill="#ec4899"
              fontSize="11"
              fontFamily="monospace"
              textAnchor={state.deltaX > 0 ? 'start' : 'end'}
            >
              Δy = {state.deltaY ? state.deltaY.toFixed(2) : '0'}
            </text>
          </g>
        )}

        {/* Tangent Line (Golden) */}
        {showTangent && (
          <line
            x1={toSvgX(tanStart.x)}
            y1={toSvgY(tanStart.y)}
            x2={toSvgX(tanEnd.x)}
            y2={toSvgY(tanEnd.y)}
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeDasharray="6 3"
            opacity="0.85"
          />
        )}

        {/* Secant Line (Cyan/Blue) */}
        {showSecant && secStart && secEnd && (
          <line
            x1={toSvgX(secStart.x)}
            y1={toSvgY(secStart.y)}
            x2={toSvgX(secEnd.x)}
            y2={toSvgY(secEnd.y)}
            stroke="#38bdf8"
            strokeWidth="2.5"
          />
        )}

        {/* Curve f(x) */}
        <path
          d={fPath}
          fill="none"
          stroke="#a855f7"
          strokeWidth="3"
        />

        {/* Pivot Point P(x0, y0) */}
        <g>
          <circle
            cx={toSvgX(state.p.x)}
            cy={toSvgY(state.p.y)}
            r="6"
            fill="#f59e0b"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <text
            x={toSvgX(state.p.x) - 10}
            y={toSvgY(state.p.y) - 12}
            fill="#fbbf24"
            fontSize="12"
            fontWeight="bold"
            fontFamily="monospace"
          >
            P({state.p.x.toFixed(1)}, {state.p.y.toFixed(1)})
          </text>
        </g>

        {/* Moving Point Q(x1, y1) */}
        {state.q && !state.isSingular && (
          <g>
            <circle
              cx={toSvgX(state.q.x)}
              cy={toSvgY(state.q.y)}
              r="6"
              fill="#38bdf8"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={toSvgX(state.q.x) + 10}
              y={toSvgY(state.q.y) - 12}
              fill="#38bdf8"
              fontSize="12"
              fontWeight="bold"
              fontFamily="monospace"
            >
              Q({state.q.x.toFixed(1)}, {state.q.y.toFixed(1)})
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
