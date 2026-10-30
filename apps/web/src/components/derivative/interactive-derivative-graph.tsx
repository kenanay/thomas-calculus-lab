'use client';

import React from 'react';
import type {
  DerivativeAtPointResult,
  DerivativeModelId,
  Point2D
} from '@calculus/math-core';
import {DERIVATIVE_AT_POINT_CATALOG} from '@calculus/math-core';

type InteractiveDerivativeGraphProps = Readonly<{
  modelId: DerivativeModelId;
  curvePoints: readonly (Point2D | null)[];
  result: DerivativeAtPointResult;
  showSecant: boolean;
  showTangent: boolean;
  locale: string;
}>;

export function InteractiveDerivativeGraph({
  modelId,
  curvePoints,
  result,
  showSecant,
  showTangent,
  locale
}: InteractiveDerivativeGraphProps) {
  const isTr = locale === 'tr';
  const info = DERIVATIVE_AT_POINT_CATALOG[modelId];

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

  const svgPathFromPoints = (points: readonly (Point2D | null)[]): string => {
    let d = '';
    let isDrawing = false;

    for (const p of points) {
      if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) {
        isDrawing = false;
        continue;
      }
      const sx = toSvgX(p.x);
      const sy = toSvgY(p.y);

      // Clamp extreme points
      if (sy < -60 || sy > svgHeight + 60) {
        isDrawing = false;
        continue;
      }

      if (!isDrawing) {
        d += `M ${sx.toFixed(1)} ${sy.toFixed(1)} `;
        isDrawing = true;
      } else {
        d += `L ${sx.toFixed(1)} ${sy.toFixed(1)} `;
      }
    }
    return d;
  };

  const fPath = svgPathFromPoints(curvePoints);

  // Line endpoints for tangent line
  const tanStart = result.tangentLine
    ? {x: xMin, y: result.tangentLine.m * xMin + result.tangentLine.b}
    : null;
  const tanEnd = result.tangentLine
    ? {x: xMax, y: result.tangentLine.m * xMax + result.tangentLine.b}
    : null;

  // Secant line endpoints if right sample is finite and h > 0
  const hasSecant =
    result.h > 1e-12 &&
    result.right.status === 'finite' &&
    result.right.slope !== null &&
    result.point !== null &&
    result.right.y !== null;

  const secantM = hasSecant ? result.right.slope! : null;
  const secantB = hasSecant ? result.point!.y - secantM! * result.a : null;
  const secStart = secantM !== null && secantB !== null ? {x: xMin, y: secantM * xMin + secantB} : null;
  const secEnd = secantM !== null && secantB !== null ? {x: xMax, y: secantM * xMax + secantB} : null;

  // Origin position
  const originX = toSvgX(0);
  const originY = toSvgY(0);

  return (
    <div className="interactive-plotter-panel" style={{position: 'relative'}}>
      <div className="panel-header">
        <h3 className="panel-title" style={{fontSize: '1rem'}}>
          {isTr ? '📈 2B Dinamik Sekant ve Teğet Grafiği' : '📈 2D Dynamic Secant & Tangent Graph'}
        </h3>
        <div style={{display: 'flex', gap: '12px', fontSize: '11px', flexWrap: 'wrap'}}>
          <span style={{color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#38bdf8'}} />
            {isTr ? 'Sekant (m_sec)' : 'Secant'}
          </span>
          <span style={{color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b'}} />
            {isTr ? 'Teğet (m_tan)' : 'Tangent'}
          </span>
          <span style={{color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px'}}>
            <span style={{display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#34d399'}} />
            {isTr ? 'Eğri f(x)' : 'Curve f(x)'}
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="w-full h-auto select-none"
        style={{background: 'rgba(15, 23, 42, 0.6)', borderRadius: '12px'}}
        role="img"
        aria-label={
          isTr
            ? `${info.nameTr} grafiği, x=${result.a} noktasında sekant ve teğet doğruları`
            : `${info.nameEn} plot, secant and tangent lines at x=${result.a}`
        }
      >
        <defs>
          <clipPath id="derivative-plot-clip">
            <rect x={padding} y={padding} width={svgWidth - 2 * padding} height={svgHeight - 2 * padding} />
          </clipPath>
        </defs>

        {/* Coordinate Grid */}
        <g stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1">
          {Array.from({length: Math.floor(xMax - xMin) + 1}, (_, i) => {
            const gx = Math.ceil(xMin) + i;
            if (gx < xMin || gx > xMax) return null;
            const sx = toSvgX(gx);
            return <line key={`gx-${gx}`} x1={sx} y1={padding} x2={sx} y2={svgHeight - padding} />;
          })}
          {Array.from({length: Math.floor(yMax - yMin) + 1}, (_, i) => {
            const gy = Math.ceil(yMin) + i;
            if (gy < yMin || gy > yMax) return null;
            const sy = toSvgY(gy);
            return <line key={`gy-${gy}`} x1={padding} y1={sy} x2={svgWidth - padding} y2={sy} />;
          })}
        </g>

        {/* Axes */}
        <g stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.5">
          {/* X-axis */}
          {yMin <= 0 && yMax >= 0 && (
            <line x1={padding} y1={originY} x2={svgWidth - padding} y2={originY} />
          )}
          {/* Y-axis */}
          {xMin <= 0 && xMax >= 0 && (
            <line x1={originX} y1={padding} x2={originX} y2={svgHeight - padding} />
          )}
        </g>

        {/* Axis Ticks and Labels */}
        <g fill="rgba(255, 255, 255, 0.5)" fontSize="10" textAnchor="middle">
          {Array.from({length: Math.floor(xMax - xMin) + 1}, (_, i) => {
            const gx = Math.ceil(xMin) + i;
            if (gx < xMin || gx > xMax || Math.abs(gx) < 1e-9) return null;
            const sx = toSvgX(gx);
            const sy = Math.min(Math.max(originY, padding + 15), svgHeight - padding - 5);
            return (
              <text key={`lx-${gx}`} x={sx} y={sy + 12}>
                {gx}
              </text>
            );
          })}
          {Array.from({length: Math.floor(yMax - yMin) + 1}, (_, i) => {
            const gy = Math.ceil(yMin) + i;
            if (gy < yMin || gy > yMax || Math.abs(gy) < 1e-9) return null;
            const sy = toSvgY(gy);
            const sx = Math.min(Math.max(originX, padding + 15), svgWidth - padding - 15);
            return (
              <text key={`ly-${gy}`} x={sx - 10} y={sy + 3} textAnchor="end">
                {gy}
              </text>
            );
          })}
        </g>

        {/* Clipped Geometry */}
        <g clipPath="url(#derivative-plot-clip)">
          {/* Function Curve */}
          <path d={fPath} fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />

          {/* Tangent Line */}
          {showTangent && tanStart && tanEnd && (
            <line
              x1={toSvgX(tanStart.x)}
              y1={toSvgY(tanStart.y)}
              x2={toSvgX(tanEnd.x)}
              y2={toSvgY(tanEnd.y)}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="none"
            />
          )}

          {/* Vertical Tangent Line (if classification is vertical-tangent) */}
          {showTangent && result.verticalTangentX !== null && (
            <line
              x1={toSvgX(result.verticalTangentX)}
              y1={padding}
              x2={toSvgX(result.verticalTangentX)}
              y2={svgHeight - padding}
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
          )}

          {/* Corner Indicator: One-sided half tangents */}
          {showTangent && result.classification === 'corner' && result.point && (
            <>
              {/* Left half tangent: slope = analyticLeftSlope */}
              {typeof result.analyticLeftSlope === 'number' && (
                <line
                  x1={toSvgX(xMin)}
                  y1={toSvgY(result.point.y + result.analyticLeftSlope * (xMin - result.a))}
                  x2={toSvgX(result.a)}
                  y2={toSvgY(result.point.y)}
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              )}
              {/* Right half tangent: slope = analyticRightSlope */}
              {typeof result.analyticRightSlope === 'number' && (
                <line
                  x1={toSvgX(result.a)}
                  y1={toSvgY(result.point.y)}
                  x2={toSvgX(xMax)}
                  y2={toSvgY(result.point.y + result.analyticRightSlope * (xMax - result.a))}
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              )}
            </>
          )}

          {/* Secant Line */}
          {showSecant && secStart && secEnd && (
            <line
              x1={toSvgX(secStart.x)}
              y1={toSvgY(secStart.y)}
              x2={toSvgX(secEnd.x)}
              y2={toSvgY(secEnd.y)}
              stroke="#38bdf8"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
          )}

          {/* Point P (Pivot Point) */}
          {result.point && (
            <g>
              <circle
                cx={toSvgX(result.point.x)}
                cy={toSvgY(result.point.y)}
                r="6"
                fill="#f59e0b"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <text
                x={toSvgX(result.point.x) + 10}
                y={toSvgY(result.point.y) - 10}
                fill="#f59e0b"
                fontSize="12"
                fontWeight="bold"
              >
                P({result.point.x.toFixed(2)}, {result.point.y.toFixed(2)})
              </text>
            </g>
          )}

          {/* Point Q (Secant Point: a + h) */}
          {result.point && result.right.status === 'finite' && result.right.y !== null && result.h > 1e-12 && (
            <g>
              <circle
                cx={toSvgX(result.right.x)}
                cy={toSvgY(result.right.y)}
                r="5"
                fill="#38bdf8"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <text
                x={toSvgX(result.right.x) + 10}
                y={toSvgY(result.right.y) - 10}
                fill="#38bdf8"
                fontSize="11"
                fontWeight="bold"
              >
                Q({result.right.x.toFixed(2)}, {result.right.y.toFixed(2)})
              </text>
            </g>
          )}
        </g>
      </svg>

      {/* Accessible Table / Text Alternative */}
      <div className="sr-only">
        <h4>{isTr ? 'Grafik Sayısal Değerleri' : 'Graph Numerical Values'}</h4>
        <p>
          {isTr
            ? `P noktası (${result.point?.x ?? 'Tanımsız'}, ${result.point?.y ?? 'Tanımsız'}), sağ sekant noktası (${result.right.x}, ${result.right.y ?? 'Tanımsız'}).`
            : `Point P (${result.point?.x ?? 'Undefined'}, ${result.point?.y ?? 'Undefined'}), right secant point (${result.right.x}, ${result.right.y ?? 'Undefined'}).`}
        </p>
      </div>
    </div>
  );
}
