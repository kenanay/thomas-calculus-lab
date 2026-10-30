'use client';

import React from 'react';
import type {OneSidedLimitEvaluation, OneSidedModelId, Point2D} from '@calculus/math-core';
import {ONE_SIDED_CATALOG, sampleOneSidedCurve} from '@calculus/math-core';

type ApproachDirection = 'both' | 'left' | 'right';

type InteractiveOneSidedGraphProps = Readonly<{
  selectedModel: OneSidedModelId;
  approachDirection: ApproachDirection;
  currentStep: number;
  evaluation: OneSidedLimitEvaluation;
  locale: string;
}>;

export function InteractiveOneSidedGraph({
  selectedModel,
  approachDirection,
  currentStep,
  evaluation,
  locale
}: InteractiveOneSidedGraphProps) {
  const isTr = locale === 'tr';
  const info = ONE_SIDED_CATALOG[selectedModel];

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

  const c = evaluation.targetC;
  const cSvgX = toSvgX(c);

  // Left approaching coordinate
  const xLeft = c - currentStep;
  const yLeft = info.fn(xLeft);
  const leftValid = yLeft !== null && Number.isFinite(yLeft);

  // Right approaching coordinate
  const xRight = c + currentStep;
  const yRight = info.fn(xRight);
  const rightValid = yRight !== null && Number.isFinite(yRight);

  // Curve points
  const curvePoints = sampleOneSidedCurve(selectedModel, xMin, xMax, 220);

  // Build SVG path chunks (breaking on nulls to prevent ugly jump lines)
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

  // Ticks for axes
  const xStep = (xMax - xMin) <= 5 ? 1 : 2;
  const xTicks: number[] = [];
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += xStep) {
    xTicks.push(x);
  }

  const yStep = (yMax - yMin) <= 3 ? 0.5 : 1;
  const yTicks: number[] = [];
  for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y += yStep) {
    yTicks.push(y);
  }

  const showLeft = approachDirection === 'both' || approachDirection === 'left';
  const showRight = approachDirection === 'both' || approachDirection === 'right';

  return (
    <div className="limit-graph-container" style={{position: 'relative'}}>
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="limit-svg-canvas"
        role="img"
        aria-label={
          isTr
            ? `${info.nameTr} için sol ve sağ yaklaşım grafiği. Yaklaşım adımı h=${currentStep}.`
            : `Left and right approach plot for ${info.nameEn}. Approach step h=${currentStep}.`
        }
        style={{width: '100%', height: 'auto', display: 'block'}}
      >
        <defs>
          {/* Arrow markers */}
          <marker
            id="arrow-left"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
          <marker
            id="arrow-right"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 10 1 L 0 5 L 10 9 z" fill="#f472b6" />
          </marker>
          {/* Hatch pattern for outside domain */}
          <pattern id="outside-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="2" />
          </pattern>
        </defs>

        {/* Outside domain bands if semicircle */}
        {selectedModel === 'semicircle-boundary' && (
          <>
            <rect
              x={padding}
              y={padding}
              width={Math.max(0, toSvgX(-2.0) - padding)}
              height={svgHeight - 2 * padding}
              fill="url(#outside-hatch)"
            />
            <rect
              x={toSvgX(2.0)}
              y={padding}
              width={Math.max(0, svgWidth - padding - toSvgX(2.0))}
              height={svgHeight - 2 * padding}
              fill="url(#outside-hatch)"
            />
            <text
              x={toSvgX(-2.25)}
              y={padding + 30}
              fill="#94a3b8"
              fontSize="11"
              textAnchor="middle"
            >
              {isTr ? 'Tanım Dışı' : 'Outside'}
            </text>
            <text
              x={toSvgX(2.25)}
              y={padding + 30}
              fill="#94a3b8"
              fontSize="11"
              textAnchor="middle"
            >
              {isTr ? 'Tanım Dışı' : 'Outside'}
            </text>
          </>
        )}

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

        {/* Axis Ticks & Labels */}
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

        {/* Piecewise Open / Closed Markers */}
        {info.markers.map((marker, idx) => {
          const mx = toSvgX(marker.x);
          const my = toSvgY(marker.y);
          const isOpen = marker.type === 'open';

          return (
            <g key={`marker-${idx}`}>
              <circle
                cx={mx}
                cy={my}
                r="5.5"
                fill={isOpen ? '#0f172a' : '#818cf8'}
                stroke="#818cf8"
                strokeWidth="2.5"
              />
            </g>
          );
        })}

        {/* Left Approach Vector (Cyan) */}
        {showLeft && leftValid && (
          <g className="left-approach-group">
            {/* Guide line down to X-axis */}
            <line
              x1={toSvgX(xLeft)}
              y1={toSvgY(yLeft!)}
              x2={toSvgX(xLeft)}
              y2={toSvgY(0)}
              stroke="#38bdf8"
              strokeDasharray="2 2"
              strokeOpacity="0.6"
            />
            {/* Directional approach arrow along curve */}
            <line
              x1={toSvgX(xLeft - 0.25)}
              y1={toSvgY(info.fn(xLeft - 0.25) ?? yLeft!)}
              x2={toSvgX(xLeft)}
              y2={toSvgY(yLeft!)}
              stroke="#38bdf8"
              strokeWidth="2.5"
              markerEnd="url(#arrow-left)"
            />
            {/* Left Probe Dot */}
            <circle
              cx={toSvgX(xLeft)}
              cy={toSvgY(yLeft!)}
              r="6"
              fill="#38bdf8"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={toSvgX(xLeft) - 8}
              y={toSvgY(yLeft!) - 10}
              fill="#38bdf8"
              fontSize="11"
              fontWeight="bold"
              textAnchor="end"
            >
              x → c⁻ ({xLeft.toFixed(2)})
            </text>
          </g>
        )}

        {/* Right Approach Vector (Pink) */}
        {showRight && rightValid && (
          <g className="right-approach-group">
            {/* Guide line down to X-axis */}
            <line
              x1={toSvgX(xRight)}
              y1={toSvgY(yRight!)}
              x2={toSvgX(xRight)}
              y2={toSvgY(0)}
              stroke="#f472b6"
              strokeDasharray="2 2"
              strokeOpacity="0.6"
            />
            {/* Directional approach arrow along curve */}
            <line
              x1={toSvgX(xRight + 0.25)}
              y1={toSvgY(info.fn(xRight + 0.25) ?? yRight!)}
              x2={toSvgX(xRight)}
              y2={toSvgY(yRight!)}
              stroke="#f472b6"
              strokeWidth="2.5"
              markerEnd="url(#arrow-right)"
            />
            {/* Right Probe Dot */}
            <circle
              cx={toSvgX(xRight)}
              cy={toSvgY(yRight!)}
              r="6"
              fill="#f472b6"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={toSvgX(xRight) + 8}
              y={toSvgY(yRight!) - 10}
              fill="#f472b6"
              fontSize="11"
              fontWeight="bold"
              textAnchor="start"
            >
              x → c⁺ ({xRight.toFixed(2)})
            </text>
          </g>
        )}

        {/* Boundary Notice if one side invalid */}
        {showLeft && !leftValid && (
          <text
            x={cSvgX - 40}
            y={toSvgY(0) - 20}
            fill="#f87171"
            fontSize="11"
            fontWeight="bold"
            textAnchor="middle"
          >
            {isTr ? 'Sol Yaklaşım Yok (Tanım Dışı)' : 'No Left Limit (Outside Domain)'}
          </text>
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
        <span style={{color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px'}}>
          <span style={{width: '10px', height: '10px', borderRadius: '50%', background: '#38bdf8'}} />
          {isTr ? 'Sol Yaklaşım (x → c⁻)' : 'Left Approach (x → c⁻)'}
        </span>
        <span style={{color: '#f472b6', display: 'flex', alignItems: 'center', gap: '4px'}}>
          <span style={{width: '10px', height: '10px', borderRadius: '50%', background: '#f472b6'}} />
          {isTr ? 'Sağ Yaklaşım (x → c⁺)' : 'Right Approach (x → c⁺)'}
        </span>
        <span style={{color: '#818cf8', display: 'flex', alignItems: 'center', gap: '4px'}}>
          <span style={{width: '10px', height: '10px', borderRadius: '50%', background: '#0f172a', border: '2px solid #818cf8'}} />
          {isTr ? 'Açık / Kapalı Noktalar' : 'Open / Closed Points'}
        </span>
      </div>
    </div>
  );
}
