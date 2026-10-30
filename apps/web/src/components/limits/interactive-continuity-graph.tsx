'use client';

import React from 'react';
import type {ContinuityConditionCheck, ContinuityModelId, IvtEvaluation, Point2D} from '@calculus/math-core';
import {CONTINUITY_CATALOG, sampleContinuityCurve} from '@calculus/math-core';

type InteractiveContinuityGraphProps = Readonly<{
  selectedModel: ContinuityModelId;
  conditionCheck: ContinuityConditionCheck;
  customFc: number | null;
  ivtEval: IvtEvaluation;
  locale: string;
}>;

export function InteractiveContinuityGraph({
  selectedModel,
  conditionCheck,
  customFc,
  ivtEval,
  locale
}: InteractiveContinuityGraphProps) {
  const isTr = locale === 'tr';
  const info = CONTINUITY_CATALOG[selectedModel];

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

  const c = conditionCheck.c;
  const cSvgX = toSvgX(c);

  // Curve points
  const curvePoints = sampleContinuityCurve(selectedModel, xMin, xMax, customFc, 220);

  // Build SVG path chunks (breaking on nulls to prevent connecting across asymptotes/holes)
  const pathChunks: string[] = [];
  let currentChunk: Point2D[] = [];

  for (const pt of curvePoints) {
    if (pt === null) {
      if (currentChunk.length > 1) {
        pathChunks.push(
          currentChunk
            .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toSvgX(p.x).toFixed(1)} ${toSvgY(p.y).toFixed(1)}`)
            .join(' ')
        );
      }
      currentChunk = [];
    } else {
      currentChunk.push(pt);
    }
  }
  if (currentChunk.length > 1) {
    pathChunks.push(
      currentChunk
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toSvgX(p.x).toFixed(1)} ${toSvgY(p.y).toFixed(1)}`)
        .join(' ')
    );
  }

  // Ticks
  const xSpan = xMax - xMin;
  const xStep = xSpan <= 4 ? 1 : 2;
  const xTicks: number[] = [];
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += xStep) {
    xTicks.push(x);
  }

  const ySpan = yMax - yMin;
  const yStep = ySpan <= 4 ? 1 : (ySpan <= 10 ? 2 : 5);
  const yTicks: number[] = [];
  for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y += yStep) {
    yTicks.push(y);
  }

  return (
    <div className="limit-graph-container" style={{position: 'relative'}}>
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="limit-svg-canvas"
        role="img"
        aria-label={
          isTr
            ? `${info.nameTr} süreklilik ve süreksizlik analizi grafiği. Test noktası c=${c}.`
            : `Continuity analysis plot for ${info.nameEn}. Test point c=${c}.`
        }
        style={{width: '100%', height: 'auto', display: 'block'}}
      >
        {/* Coordinate Grid */}
        {xTicks.map((xt) => {
          const sx = toSvgX(xt);
          return (
            <line
              key={`x-grid-${xt}`}
              x1={sx}
              y1={padding}
              x2={sx}
              y2={svgHeight - padding}
              stroke="rgba(255, 255, 255, 0.07)"
              strokeDasharray="2 3"
            />
          );
        })}
        {yTicks.map((yt) => {
          const sy = toSvgY(yt);
          return (
            <line
              key={`y-grid-${yt}`}
              x1={padding}
              y1={sy}
              x2={svgWidth - padding}
              y2={sy}
              stroke="rgba(255, 255, 255, 0.07)"
              strokeDasharray="2 3"
            />
          );
        })}

        {/* X and Y Axes */}
        <line
          x1={padding}
          y1={toSvgY(0)}
          x2={svgWidth - padding}
          y2={toSvgY(0)}
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="1.5"
        />
        <line
          x1={toSvgX(0)}
          y1={svgHeight - padding}
          x2={toSvgX(0)}
          y2={padding}
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="1.5"
        />

        {/* Axis Labels */}
        {xTicks.map((xt) => (
          <text
            key={`x-label-${xt}`}
            x={toSvgX(xt)}
            y={toSvgY(0) + 16}
            fill="#94a3b8"
            fontSize="10"
            textAnchor="middle"
          >
            {xt}
          </text>
        ))}
        {yTicks.map((yt) => (
          <text
            key={`y-label-${yt}`}
            x={toSvgX(0) - 8}
            y={toSvgY(yt) + 3}
            fill="#94a3b8"
            fontSize="10"
            textAnchor="end"
          >
            {yt}
          </text>
        ))}

        {/* Function Curves */}
        {pathChunks.map((chunk, idx) => (
          <path
            key={`chunk-${idx}`}
            d={chunk}
            fill="none"
            stroke="#818cf8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}

        {/* Target c Vertical Dashed Line */}
        <line
          x1={cSvgX}
          y1={padding}
          x2={cSvgX}
          y2={svgHeight - padding}
          stroke="#e2e8f0"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <text
          x={cSvgX}
          y={padding - 10}
          fill="#f8fafc"
          fontSize="11"
          fontWeight="bold"
          textAnchor="middle"
        >
          c = {c}
        </text>

        {/* Removable Hole Model Special Visuals */}
        {selectedModel === 'removable-hole' && (
          <g className="removable-markers">
            {/* Open circle at (1, 2) where limit = 2 */}
            <circle
              cx={toSvgX(1.0)}
              cy={toSvgY(2.0)}
              r="6"
              fill={customFc === 2.0 ? '#818cf8' : '#0f172a'}
              stroke="#818cf8"
              strokeWidth="2.5"
            />
            {/* Detached point if customFc is defined and != 2 */}
            {customFc !== null && customFc !== 2.0 && (
              <g>
                <line
                  x1={toSvgX(1.0)}
                  y1={toSvgY(2.0)}
                  x2={toSvgX(1.0)}
                  y2={toSvgY(customFc)}
                  stroke="#f472b6"
                  strokeDasharray="2 3"
                  strokeWidth="1.5"
                />
                <circle
                  cx={toSvgX(1.0)}
                  cy={toSvgY(customFc)}
                  r="6"
                  fill="#f472b6"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={toSvgX(1.0) + 10}
                  y={toSvgY(customFc) + 4}
                  fill="#f472b6"
                  fontSize="11"
                  fontWeight="bold"
                >
                  f(1) = {customFc}
                </text>
              </g>
            )}
            {customFc === null && (
              <text
                x={toSvgX(1.0) + 10}
                y={toSvgY(2.0) - 10}
                fill="#f87171"
                fontSize="11"
                fontWeight="bold"
              >
                {isTr ? 'f(1) Tanımsız Delik' : 'f(1) Undefined Hole'}
              </text>
            )}
            {customFc === 2.0 && (
              <text
                x={toSvgX(1.0) + 10}
                y={toSvgY(2.0) - 10}
                fill="#34d399"
                fontSize="11"
                fontWeight="bold"
              >
                {isTr ? 'f(1) = 2 (Sürekli)' : 'f(1) = 2 (Continuous)'}
              </text>
            )}
          </g>
        )}

        {/* Jump Discontinuity Visuals */}
        {selectedModel === 'jump-piecewise' && (
          <g className="jump-markers">
            {/* Left approach endpoint: (1, 1) open */}
            <circle
              cx={toSvgX(1.0)}
              cy={toSvgY(1.0)}
              r="6"
              fill="#0f172a"
              stroke="#818cf8"
              strokeWidth="2.5"
            />
            {/* Right approach / actual point: (1, 2) closed */}
            <circle
              cx={toSvgX(1.0)}
              cy={toSvgY(2.0)}
              r="6"
              fill="#818cf8"
              stroke="#818cf8"
              strokeWidth="2.5"
            />
            {/* Gap indicator */}
            <line
              x1={toSvgX(1.0)}
              y1={toSvgY(1.0)}
              x2={toSvgX(1.0)}
              y2={toSvgY(2.0)}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
            <text
              x={toSvgX(1.0) + 12}
              y={(toSvgY(1.0) + toSvgY(2.0)) / 2 + 4}
              fill="#ef4444"
              fontSize="11"
              fontWeight="bold"
            >
              Δ = 1.0 ({isTr ? 'Sıçrama' : 'Jump'})
            </text>
          </g>
        )}

        {/* Infinite Asymptote Visuals */}
        {selectedModel === 'infinite-asymptote' && (
          <g className="infinite-asymptote-markers">
            <line
              x1={toSvgX(2.0)}
              y1={padding}
              x2={toSvgX(2.0)}
              y2={svgHeight - padding}
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <text
              x={toSvgX(2.0)}
              y={padding + 25}
              fill="#ef4444"
              fontSize="11"
              fontWeight="bold"
              textAnchor="middle"
            >
              x = 2 ({isTr ? 'Dikey Asimptot' : 'Vertical Asymptote'})
            </text>
          </g>
        )}

        {/* IVT Model Visuals */}
        {selectedModel === 'ivt-polynomial' && ivtEval.isApplicable && ivtEval.cFound !== null && (
          <g className="ivt-visuals">
            {/* Interval [a, b] shading */}
            <rect
              x={toSvgX(ivtEval.a)}
              y={toSvgY(ivtEval.fb)}
              width={toSvgX(ivtEval.b) - toSvgX(ivtEval.a)}
              height={toSvgY(ivtEval.fa) - toSvgY(ivtEval.fb)}
              fill="rgba(56, 189, 248, 0.08)"
              stroke="rgba(56, 189, 248, 0.3)"
              strokeDasharray="3 3"
            />
            {/* Horizontal target y0 line */}
            <line
              x1={padding}
              y1={toSvgY(ivtEval.targetY)}
              x2={svgWidth - padding}
              y2={toSvgY(ivtEval.targetY)}
              stroke="#38bdf8"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <text
              x={svgWidth - padding - 8}
              y={toSvgY(ivtEval.targetY) - 8}
              fill="#38bdf8"
              fontSize="11"
              fontWeight="bold"
              textAnchor="end"
            >
              y₀ = {ivtEval.targetY.toFixed(2)}
            </text>

            {/* Found c intersection dot */}
            <line
              x1={toSvgX(ivtEval.cFound)}
              y1={toSvgY(ivtEval.targetY)}
              x2={toSvgX(ivtEval.cFound)}
              y2={toSvgY(0)}
              stroke="#34d399"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
            <circle
              cx={toSvgX(ivtEval.cFound)}
              cy={toSvgY(ivtEval.targetY)}
              r="6.5"
              fill="#34d399"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={toSvgX(ivtEval.cFound)}
              y={toSvgY(ivtEval.targetY) - 12}
              fill="#34d399"
              fontSize="11"
              fontWeight="bold"
              textAnchor="middle"
            >
              c ≈ {ivtEval.cFound.toFixed(4)}
            </text>
          </g>
        )}
      </svg>

      {/* Floating Legend */}
      <div
        className="graph-legend-badge"
        style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          marginTop: '8px',
          fontSize: '0.85rem'
        }}
      >
        <span style={{color: '#818cf8', display: 'flex', alignItems: 'center', gap: '4px'}}>
          <span style={{width: '10px', height: '10px', borderRadius: '50%', background: '#818cf8'}} />
          {isTr ? 'f(x) Eğrisi' : 'f(x) Curve'}
        </span>
        <span style={{color: '#f472b6', display: 'flex', alignItems: 'center', gap: '4px'}}>
          <span style={{width: '10px', height: '10px', borderRadius: '50%', background: '#f472b6'}} />
          {isTr ? 'Tanımlı Nokta f(c)' : 'Defined Point f(c)'}
        </span>
        <span style={{color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px'}}>
          <span style={{width: '10px', height: '10px', borderRadius: '50%', background: '#34d399'}} />
          {isTr ? 'Sürekli / IVT Kök Noktası' : 'Continuous / IVT Root'}
        </span>
      </div>
    </div>
  );
}
