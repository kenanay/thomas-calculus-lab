'use client';

import {useId} from 'react';
import type {PlotSegment, Point2D, RelationId} from '@calculus/math-core';
import {FUNCTION_CATALOG} from '@calculus/math-core';

type FunctionGraphProps = Readonly<{
  relationId: RelationId;
  inputX: number;
  segments: readonly PlotSegment[];
  intersections: readonly Point2D[];
  isInsideDomain: boolean;
  isFunction: boolean;
  onSelectX: (newX: number) => void;
  locale: string;
}>;

const WIDTH = 640;
const HEIGHT = 420;
const ORIGIN_X = 320;
const ORIGIN_Y = 210;
const SCALE = 40; // 40px per math unit

function mathToScreen(x: number, y: number): {x: number; y: number} {
  return {
    x: ORIGIN_X + x * SCALE,
    y: ORIGIN_Y - y * SCALE
  };
}

function screenToMathX(screenX: number): number {
  return (screenX - ORIGIN_X) / SCALE;
}

export function FunctionGraph({
  relationId,
  inputX,
  segments,
  intersections,
  isInsideDomain,
  isFunction,
  onSelectX,
  locale
}: FunctionGraphProps) {
  const isTr = locale === 'tr';
  const filterId = useId();
  const currentMeta = FUNCTION_CATALOG[relationId];

  // Build SVG path for each continuous plot segment
  const paths = segments.map((points) => {
    if (points.length === 0) return '';
    return points
      .map((pt, idx) => {
        const {x, y} = mathToScreen(pt.x, pt.y);
        // Clamp screen coords to prevent infinite SVG coordinates
        const clampedY = Math.max(-500, Math.min(HEIGHT + 500, y));
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${clampedY.toFixed(1)}`;
      })
      .join(' ');
  });

  const screenVerticalX = mathToScreen(inputX, 0).x;

  function handleSvgClick(event: React.MouseEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const svgX = (clickX / rect.width) * WIDTH;
    const mathX = Number(screenToMathX(svgX).toFixed(2));
    onSelectX(Math.max(-7, Math.min(7, mathX)));
  }

  // Grid lines
  const gridLinesX = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
  const gridLinesY = [-4, -3, -2, -1, 1, 2, 3, 4];

  return (
    <div className="function-graph-container" role="region" aria-label={isTr ? '2B Fonksiyon Grafiği' : '2D Function Graph'}>
      <div className="function-graph-header">
        <span className="graph-badge relation-badge">
          {currentMeta.formulaLatex}
        </span>
        <span className={`graph-badge test-badge ${isFunction ? 'badge-pass' : 'badge-fail'}`}>
          {isFunction
            ? (isTr ? '✓ Düşey Doğru Testi: Fonksiyon' : '✓ Vertical Line Test: Function')
            : (isTr ? '✗ Düşey Doğru Testi: Fonksiyon Değil (2 Kesişim)' : '✗ Vertical Line Test: Not a Function (2 Intersections)')}
        </span>
      </div>

      <svg
        className="function-graph-svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        onClick={handleSvgClick}
        role="img"
        aria-label={
          isTr
            ? `Grafik: x=${inputX.toFixed(2)}, kesişim sayısı: ${intersections.length}`
            : `Graph: x=${inputX.toFixed(2)}, intersections: ${intersections.length}`
        }
      >
        <defs>
          <filter id={`glow-${filterId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Background Grid */}
        <g className="grid-layer" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1">
          {gridLinesX.map((gx) => {
            const sx = mathToScreen(gx, 0).x;
            return <line key={`gx-${gx}`} x1={sx} y1={0} x2={sx} y2={HEIGHT} />;
          })}
          {gridLinesY.map((gy) => {
            const sy = mathToScreen(0, gy).y;
            return <line key={`gy-${gy}`} x1={0} y1={sy} x2={WIDTH} y2={sy} />;
          })}
        </g>

        {/* Main Axes */}
        <g className="axes-layer" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5">
          {/* X Axis */}
          <line x1={0} y1={ORIGIN_Y} x2={WIDTH} y2={ORIGIN_Y} />
          {/* Y Axis */}
          <line x1={ORIGIN_X} y1={0} x2={ORIGIN_X} y2={HEIGHT} />
        </g>

        {/* Axis Labels */}
        <g className="axes-labels" fill="rgba(200, 210, 220, 0.9)" fontSize="13" fontWeight="600" textAnchor="middle">
          {gridLinesX.map((gx) => (
            <text key={`lx-${gx}`} x={mathToScreen(gx, 0).x} y={ORIGIN_Y + 18}>
              {gx}
            </text>
          ))}
          {gridLinesY.map((gy) => (
            <text key={`ly-${gy}`} x={ORIGIN_X - 16} y={mathToScreen(0, gy).y + 5} textAnchor="end">
              {gy}
            </text>
          ))}
          <text x={WIDTH - 12} y={ORIGIN_Y - 10} fontWeight="bold" fill="var(--accent-cyan)">
            x
          </text>
          <text x={ORIGIN_X + 16} y={18} fontWeight="bold" fill="var(--accent-cyan)">
            y
          </text>
        </g>

        {/* Function Curve Paths */}
        {paths.map((d, index) => (
          <path
            key={`curve-${index}`}
            d={d}
            fill="none"
            stroke="var(--accent-cyan)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#glow-${filterId})`}
          />
        ))}

        {/* Vertical Test Line (x = inputX) */}
        <line
          x1={screenVerticalX}
          y1={0}
          x2={screenVerticalX}
          y2={HEIGHT}
          stroke={isFunction ? 'var(--accent-indigo)' : 'var(--color-danger)'}
          strokeWidth="2"
          strokeDasharray="5 4"
        />

        {/* Vertical Line Label at top */}
        <text
          x={screenVerticalX + 8}
          y={24}
          fill={isFunction ? 'var(--accent-indigo)' : 'var(--color-danger)'}
          fontSize="11"
          fontWeight="bold"
        >
          x = {inputX.toFixed(2)}
        </text>

        {/* Intersection Points */}
        {isInsideDomain &&
          intersections.map((pt, idx) => {
            const {x, y} = mathToScreen(pt.x, pt.y);
            return (
              <g key={`pt-${idx}`}>
                <circle
                  cx={x}
                  cy={y}
                  r="7"
                  fill={isFunction ? 'var(--accent-emerald)' : 'var(--color-danger)'}
                  stroke="#ffffff"
                  strokeWidth="2"
                  filter={`url(#glow-${filterId})`}
                />
                <rect
                  x={x + 10}
                  y={y - 12}
                  width="84"
                  height="22"
                  rx="4"
                  fill="rgba(10, 16, 30, 0.85)"
                  stroke="rgba(255, 255, 255, 0.2)"
                />
                <text x={x + 52} y={y + 3} fill="#ffffff" fontSize="11" textAnchor="middle" fontWeight="bold">
                  ({pt.x.toFixed(2)}, {pt.y.toFixed(2)})
                </text>
              </g>
            );
          })}

        {/* Outside Domain Indicator */}
        {!isInsideDomain && (
          <g>
            <circle
              cx={screenVerticalX}
              cy={ORIGIN_Y}
              r="6"
              fill="var(--color-danger)"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={screenVerticalX + 10}
              y={ORIGIN_Y - 10}
              fill="var(--color-danger)"
              fontSize="11"
              fontWeight="bold"
            >
              {isTr ? 'Tanım Dışı' : 'Outside Domain'}
            </text>
          </g>
        )}
      </svg>
      <div className="graph-footer-hint">
        <small>
          {isTr
            ? '💡 İpucu: Düşey doğruyu taşımak için grafiğe tıklayabilir veya aşağıdaki x sürgüsünü kullanabilirsiniz.'
            : '💡 Tip: Click on the graph or use the slider below to reposition the vertical test line.'}
        </small>
      </div>
    </div>
  );
}
