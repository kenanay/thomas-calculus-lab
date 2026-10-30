'use client';

import {useId} from 'react';
import type {PlotSegment} from '@calculus/math-core';

type CompositionGraphProps = Readonly<{
  baseSegments: readonly PlotSegment[];
  transformedSegments: readonly PlotSegment[];
  inputX: number;
  baseY: number | null;
  transformedY: number | null;
  formulaLatex: string;
  onSelectX: (newX: number) => void;
  locale: string;
}>;

const WIDTH = 640;
const HEIGHT = 420;
const ORIGIN_X = 320;
const ORIGIN_Y = 210;
const SCALE = 36; // 36px per math unit

function mathToScreen(x: number, y: number): {x: number; y: number} {
  return {
    x: ORIGIN_X + x * SCALE,
    y: ORIGIN_Y - y * SCALE
  };
}

function screenToMathX(screenX: number): number {
  return (screenX - ORIGIN_X) / SCALE;
}

export function CompositionGraph({
  baseSegments,
  transformedSegments,
  inputX,
  baseY,
  transformedY,
  formulaLatex,
  onSelectX,
  locale
}: CompositionGraphProps) {
  const isTr = locale === 'tr';
  const filterId = useId();

  function segmentsToPath(segments: readonly PlotSegment[]): string[] {
    return segments.map((points) => {
      if (points.length === 0) return '';
      return points
        .map((pt, idx) => {
          const {x, y} = mathToScreen(pt.x, pt.y);
          const clampedY = Math.max(-600, Math.min(HEIGHT + 600, y));
          return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${clampedY.toFixed(1)}`;
        })
        .join(' ');
    });
  }

  const basePaths = segmentsToPath(baseSegments);
  const transformedPaths = segmentsToPath(transformedSegments);
  const screenVerticalX = mathToScreen(inputX, 0).x;

  function handleSvgClick(event: React.MouseEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const svgX = (clickX / rect.width) * WIDTH;
    const mathX = Number(screenToMathX(svgX).toFixed(2));
    onSelectX(Math.max(-7, Math.min(7, mathX)));
  }

  const gridLinesX = [-8, -6, -4, -2, 2, 4, 6, 8];
  const gridLinesY = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5];

  return (
    <div className="function-graph-container" role="region" aria-label={isTr ? 'Dönüşüm Grafiği' : 'Transformation Graph'}>
      <div className="function-graph-header">
        <span className="graph-badge relation-badge">{formulaLatex}</span>
        <div className="legend-pills">
          <span className="legend-pill base-pill">
            <span className="pill-dash" /> {isTr ? 'Orijinal f(x)' : 'Original f(x)'}
          </span>
          <span className="legend-pill transformed-pill">
            <span className="pill-line" /> {isTr ? 'Dönüştürülmüş Eğri' : 'Transformed Curve'}
          </span>
        </div>
      </div>

      <svg
        className="function-graph-svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        onClick={handleSvgClick}
        role="img"
        aria-label={
          isTr
            ? `Dönüşüm grafiği: x=${inputX.toFixed(2)}, dönüştürülmüş y=${transformedY !== null ? transformedY.toFixed(2) : 'tanımsız'}`
            : `Transformation graph: x=${inputX.toFixed(2)}, transformed y=${transformedY !== null ? transformedY.toFixed(2) : 'undefined'}`
        }
      >
        <defs>
          <filter id={`comp-glow-${filterId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Grid lines */}
        <g stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1">
          {gridLinesX.map((gx) => (
            <line key={`gx-${gx}`} x1={mathToScreen(gx, 0).x} y1={0} x2={mathToScreen(gx, 0).x} y2={HEIGHT} />
          ))}
          {gridLinesY.map((gy) => (
            <line key={`gy-${gy}`} x1={0} y1={mathToScreen(0, gy).y} x2={WIDTH} y2={mathToScreen(0, gy).y} />
          ))}
        </g>

        {/* Axes */}
        <g stroke="rgba(255, 255, 255, 0.35)" strokeWidth="1.5">
          <line x1={0} y1={ORIGIN_Y} x2={WIDTH} y2={ORIGIN_Y} />
          <line x1={ORIGIN_X} y1={0} x2={ORIGIN_X} y2={HEIGHT} />
        </g>

        {/* Axis labels */}
        <g fill="rgba(210, 220, 230, 0.9)" fontSize="13" fontWeight="600" textAnchor="middle">
          {gridLinesX.map((gx) => (
            <text key={`lx-${gx}`} x={mathToScreen(gx, 0).x} y={ORIGIN_Y + 18}>
              {gx}
            </text>
          ))}
          {gridLinesY.map((gy) => (
            <text key={`ly-${gy}`} x={ORIGIN_X - 14} y={mathToScreen(0, gy).y + 5} textAnchor="end">
              {gy}
            </text>
          ))}
        </g>

        {/* Base Curve (Ghost dashed) */}
        {basePaths.map((d, i) => (
          <path
            key={`base-${i}`}
            d={d}
            fill="none"
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        ))}

        {/* Transformed Curve (Vibrant glowing) */}
        {transformedPaths.map((d, i) => (
          <path
            key={`trans-${i}`}
            d={d}
            fill="none"
            stroke="#a78bfa"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#comp-glow-${filterId})`}
          />
        ))}

        {/* Vertical Test Line (x = inputX) */}
        <line
          x1={screenVerticalX}
          y1={0}
          x2={screenVerticalX}
          y2={HEIGHT}
          stroke="rgba(56, 189, 248, 0.6)"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />

        {/* Original Base Point Marker (Ghost) */}
        {baseY !== null && (
          <circle
            cx={mathToScreen(inputX, baseY).x}
            cy={mathToScreen(inputX, baseY).y}
            r="5.5"
            fill="rgba(255, 255, 255, 0.5)"
            strokeWidth="1.5"
            stroke="rgba(255, 255, 255, 0.7)"
          />
        )}

        {/* Transformed Point Marker */}
        {transformedY !== null && (
          <g>
            {(() => {
              const {x, y} = mathToScreen(inputX, transformedY);
              return (
                <>
                  <circle
                    cx={x}
                    cy={y}
                    r="7.5"
                    fill="#a78bfa"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    filter={`url(#comp-glow-${filterId})`}
                    className="graph-interactive-point"
                  />
                  <rect
                    x={x + 12}
                    y={y - 14}
                    width="95"
                    height="26"
                    rx="5"
                    fill="rgba(10, 16, 30, 0.90)"
                    stroke="rgba(167, 139, 250, 0.5)"
                    strokeWidth="1.5"
                  />
                  <text x={x + 59} y={y + 4} fill="#ffffff" fontSize="12" textAnchor="middle" fontWeight="bold">
                    ({inputX.toFixed(1)}, {transformedY.toFixed(2)})
                  </text>
                </>
              );
            })()}
          </g>
        )}
      </svg>
      <div className="graph-footer-hint">
        <small>
          {isTr
            ? '💡 İpucu: Beyaz kesikli çizgi baz fonksiyonu, mor ışıltılı çizgi ise dönüşüm uygulanmış eğriyi gösterir.'
            : '💡 Tip: The white dashed line represents the original function, while the purple line shows the transformed curve.'}
        </small>
      </div>
    </div>
  );
}
