'use client';

import React from 'react';
import type {FunctionModelConfig, FunctionPointState} from '@calculus/math-core';
import {
  sampleDerivativeCurveSegments,
  sampleFunctionCurve
} from '@calculus/math-core';

type SynchronizedDerivativeGraphProps = Readonly<{
  model: FunctionModelConfig;
  pointState: FunctionPointState;
  locale: string;
}>;

export function SynchronizedDerivativeGraph({
  model,
  pointState,
  locale
}: SynchronizedDerivativeGraphProps) {
  const isTr = locale === 'tr';

  // Coordinate setup for dual stacked graphs
  const width = 640;
  const height = 480;
  const padding = {top: 24, right: 30, bottom: 24, left: 50};
  const gap = 36;
  const plotHeight = (height - padding.top - padding.bottom - gap) / 2;

  const topPlot = {
    top: padding.top,
    bottom: padding.top + plotHeight,
    height: plotHeight
  };

  const bottomPlot = {
    top: padding.top + plotHeight + gap,
    bottom: height - padding.bottom,
    height: plotHeight
  };

  const plotWidth = width - padding.left - padding.right;
  const [minX, maxX] = model.xRange;

  // Linear scaling utilities
  const scaleX = (x: number): number => {
    return padding.left + ((x - minX) / (maxX - minX)) * plotWidth;
  };

  const scaleYTop = (y: number): number => {
    const [minY, maxY] = model.fRange;
    return topPlot.bottom - ((y - minY) / (maxY - minY)) * topPlot.height;
  };

  const scaleYBottom = (y: number): number => {
    const [minY, maxY] = model.fPrimeRange;
    return bottomPlot.bottom - ((y - minY) / (maxY - minY)) * bottomPlot.height;
  };

  // Sample curves
  const fnCurve = sampleFunctionCurve(model.id, 140);
  const fnPathD = fnCurve.reduce((acc, pt, idx) => {
    const sx = scaleX(pt.x);
    const sy = scaleYTop(pt.y);
    return idx === 0 ? `M ${sx.toFixed(1)} ${sy.toFixed(1)}` : `${acc} L ${sx.toFixed(1)} ${sy.toFixed(1)}`;
  }, '');

  const derivSegments = sampleDerivativeCurveSegments(model.id, 140);
  const derivPathsD = derivSegments.map((segment) =>
    segment.reduce((acc, pt, idx) => {
      const sx = scaleX(pt.x);
      const sy = scaleYBottom(pt.y);
      return idx === 0 ? `M ${sx.toFixed(1)} ${sy.toFixed(1)}` : `${acc} L ${sx.toFixed(1)} ${sy.toFixed(1)}`;
    }, '')
  );

  // Tangent line on top plot
  const x0 = pointState.x;
  const sx0 = scaleX(x0);
  let tangentLinePath = '';

  if (pointState.tangentLine) {
    const {m, b} = pointState.tangentLine;
    const tanX1 = Math.max(minX, x0 - 1.8);
    const tanX2 = Math.min(maxX, x0 + 1.8);
    const tanY1 = m * tanX1 + b;
    const tanY2 = m * tanX2 + b;
    tangentLinePath = `M ${scaleX(tanX1).toFixed(1)} ${scaleYTop(tanY1).toFixed(1)} L ${scaleX(tanX2).toFixed(1)} ${scaleYTop(tanY2).toFixed(1)}`;
  }

  // Zero lines (axes)
  const [minYTop, maxYTop] = model.fRange;
  const zeroYTop = minYTop <= 0 && maxYTop >= 0 ? scaleYTop(0) : null;

  const [minYBot, maxYBot] = model.fPrimeRange;
  const zeroYBottom = minYBot <= 0 && maxYBot >= 0 ? scaleYBottom(0) : null;

  const zeroX = minX <= 0 && maxX >= 0 ? scaleX(0) : null;

  return (
    <div className="derivative-graph-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="derivative-svg"
        role="img"
        aria-label={
          isTr
            ? `Eşzamanlı f(x) ve f'(x) grafiği. Şu anki x = ${x0.toFixed(2)}, f(x) = ${pointState.fx?.toFixed(2) ?? 'tanımsız'}, f'(x) = ${pointState.fPrime?.toFixed(2) ?? 'tanımsız'}.`
            : `Synchronized f(x) and f'(x) graph. Current x = ${x0.toFixed(2)}, f(x) = ${pointState.fx?.toFixed(2) ?? 'undefined'}, f'(x) = ${pointState.fPrime?.toFixed(2) ?? 'undefined'}.`
        }
      >
        <title>
          {isTr ? 'Bir Fonksiyon Olarak Türev Grafiği' : 'The Derivative as a Function Graph'}
        </title>
        <desc>
          {isTr
            ? 'Üst panelde seçilen fonksiyon ve x noktasındaki teğet doğrusu; alt panelde türev fonksiyonu eğrisi ve x noktasındaki türev değeri gösterilmektedir.'
            : 'Top panel shows function f(x) with tangent line at x; bottom panel shows derivative function f\'(x) with derivative value at x.'}
        </desc>

        {/* TOP PANEL: f(x) */}
        <g className="graph-panel top-panel">
          <rect
            x={padding.left}
            y={topPlot.top}
            width={plotWidth}
            height={topPlot.height}
            fill="var(--graph-bg, #0d1117)"
            stroke="var(--graph-border, #30363d)"
            strokeWidth="1"
            rx="4"
          />

          {/* Grid lines and Axes */}
          {zeroYTop !== null && (
            <line
              x1={padding.left}
              y1={zeroYTop}
              x2={width - padding.right}
              y2={zeroYTop}
              stroke="var(--axis-color, #484f58)"
              strokeWidth="1.5"
            />
          )}
          {zeroX !== null && (
            <line
              x1={zeroX}
              y1={topPlot.top}
              x2={zeroX}
              y2={topPlot.bottom}
              stroke="var(--axis-color, #484f58)"
              strokeWidth="1.5"
            />
          )}

          {/* Panel title */}
          <text
            x={padding.left + 10}
            y={topPlot.top + 18}
            fill="#38bdf8"
            fontSize="12"
            fontWeight="bold"
          >
            y = f(x) {isTr ? '(Orijinal Fonksiyon & Teğet)' : '(Original Function & Tangent)'}
          </text>

          {/* Function Curve */}
          <path
            d={fnPathD}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Tangent Line */}
          {pointState.status === 'differentiable' && tangentLinePath && (
            <path
              d={tangentLinePath}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
          )}

          {/* Corner half-tangents for |x| at x=0 */}
          {pointState.status === 'corner' && (
            <>
              <line
                x1={scaleX(-1.5)}
                y1={scaleYTop(1.5)}
                x2={scaleX(0)}
                y2={scaleYTop(0)}
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
              <line
                x1={scaleX(0)}
                y1={scaleYTop(0)}
                x2={scaleX(1.5)}
                y2={scaleYTop(1.5)}
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
            </>
          )}

          {/* Vertical tangent line for cube-root at x=0 */}
          {pointState.status === 'vertical-tangent' && (
            <line
              x1={scaleX(0)}
              y1={topPlot.top + 5}
              x2={scaleX(0)}
              y2={topPlot.bottom - 5}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          )}

          {/* Pivot point P(x0, f(x0)) */}
          {pointState.fx !== null && (
            <g className="pivot-point-group">
              <circle
                cx={sx0}
                cy={scaleYTop(pointState.fx)}
                r="7"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="2.5"
                className="graph-interactive-point"
              />
              <text
                x={sx0 + 10}
                y={scaleYTop(pointState.fx) - 10}
                fill="#e2e8f0"
                fontSize="12"
                fontWeight="bold"
              >
                P({x0.toFixed(2)}, {pointState.fx.toFixed(2)})
              </text>
            </g>
          )}
        </g>

        {/* SYNCHRONIZED TRACKER LINE (CONNECTING TOP AND BOTTOM) */}
        <line
          x1={sx0}
          y1={topPlot.top}
          x2={sx0}
          y2={bottomPlot.bottom}
          stroke="#a855f7"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          opacity="0.85"
        />

        {/* BOTTOM PANEL: f'(x) */}
        <g className="graph-panel bottom-panel">
          <rect
            x={padding.left}
            y={bottomPlot.top}
            width={plotWidth}
            height={bottomPlot.height}
            fill="var(--graph-bg, #0d1117)"
            stroke="var(--graph-border, #30363d)"
            strokeWidth="1"
            rx="4"
          />

          {/* Zero lines */}
          {zeroYBottom !== null && (
            <line
              x1={padding.left}
              y1={zeroYBottom}
              x2={width - padding.right}
              y2={zeroYBottom}
              stroke="var(--axis-color, #484f58)"
              strokeWidth="1.5"
            />
          )}
          {zeroX !== null && (
            <line
              x1={zeroX}
              y1={bottomPlot.top}
              x2={zeroX}
              y2={bottomPlot.bottom}
              stroke="var(--axis-color, #484f58)"
              strokeWidth="1.5"
            />
          )}

          {/* Panel title */}
          <text
            x={padding.left + 10}
            y={bottomPlot.top + 18}
            fill="#10b981"
            fontSize="12"
            fontWeight="bold"
          >
            y = f&apos;(x) {isTr ? '(Türev Fonksiyonu / Eğim İzleyici)' : '(Derivative Function / Slope Tracer)'}
          </text>

          {/* Derivative Curves */}
          {derivPathsD.map((pathD, idx) => (
            <path
              key={`deriv-seg-${idx}`}
              d={pathD}
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}

          {/* Absolute value jump indicators at x=0 */}
          {model.id === 'absolute-value' && (
            <>
              {/* Left open circle at (0, -1) */}
              <circle
                cx={scaleX(0)}
                cy={scaleYBottom(-1)}
                r="4.5"
                fill="var(--graph-bg, #0d1117)"
                stroke="#10b981"
                strokeWidth="2"
              />
              {/* Right open circle at (0, +1) */}
              <circle
                cx={scaleX(0)}
                cy={scaleYBottom(1)}
                r="4.5"
                fill="var(--graph-bg, #0d1117)"
                stroke="#10b981"
                strokeWidth="2"
              />
            </>
          )}

          {/* Derivative Tracing Point P'(x0, f'(x0)) */}
          {pointState.fPrime !== null ? (
            <g className="deriv-point-group">
              <circle
                cx={sx0}
                cy={scaleYBottom(pointState.fPrime)}
                r="7"
                fill="#10b981"
                stroke="#ffffff"
                strokeWidth="2.5"
                className="graph-interactive-point"
              />
              <text
                x={sx0 + 10}
                y={scaleYBottom(pointState.fPrime) - 10}
                fill="#e2e8f0"
                fontSize="12"
                fontWeight="bold"
              >
                ({x0.toFixed(2)}, {pointState.fPrime.toFixed(2)})
              </text>
            </g>
          ) : (
            <g className="undefined-point-group">
              <circle
                cx={sx0}
                cy={bottomPlot.top + bottomPlot.height / 2}
                r="8"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeDasharray="2 2"
              />
              <text
                x={sx0 + 12}
                y={bottomPlot.top + bottomPlot.height / 2 + 5}
                fill="#ef4444"
                fontSize="12"
                fontWeight="bold"
              >
                {isTr ? "f'(x) Tanımsız!" : "f'(x) Undefined!"}
              </text>
            </g>
          )}
        </g>
      </svg>

      <footer className="graph-caption">
        <div className="caption-item">
          <span className="dot dot-blue" />
          <span>{isTr ? 'Orijinal f(x)' : 'Original f(x)'}</span>
        </div>
        <div className="caption-item">
          <span className="dot dot-amber" />
          <span>{isTr ? 'Teğet Doğrusu (m)' : 'Tangent Line (m)'}</span>
        </div>
        <div className="caption-item">
          <span className="dot dot-emerald" />
          <span>{isTr ? "Türev f'(x) Eğrisi" : "Derivative f'(x) Curve"}</span>
        </div>
        <div className="caption-item">
          <span className="dot dot-purple" />
          <span>{isTr ? 'Ortak x İşaretçisi' : 'Shared x Tracker'}</span>
        </div>
      </footer>
    </div>
  );
}
