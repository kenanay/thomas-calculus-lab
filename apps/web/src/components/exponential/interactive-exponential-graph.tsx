'use client';

import React, {useCallback, useMemo, useState} from 'react';
import type {ExponentialCurve} from '@calculus/math-core';

type InteractiveExponentialGraphProps = Readonly<{
  curve: ExponentialCurve;
  showTangent: boolean;
  locale: string;
}>;

const WIDTH = 540;
const HEIGHT = 340;
const PADDING = {top: 24, right: 30, bottom: 36, left: 50};

const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;

const X_MIN = -3;
const X_MAX = 3;
const Y_MIN = -0.5;
const Y_MAX = 8.0;

export function InteractiveExponentialGraph({
  curve,
  showTangent,
  locale
}: InteractiveExponentialGraphProps) {
  const isTr = locale === 'tr';
  const [hoverX, setHoverX] = useState<number | null>(null);

  const scaleX = useCallback((x: number) => {
    return PADDING.left + ((x - X_MIN) / (X_MAX - X_MIN)) * PLOT_WIDTH;
  }, []);

  const scaleY = useCallback((y: number) => {
    return PADDING.top + ((Y_MAX - y) / (Y_MAX - Y_MIN)) * PLOT_HEIGHT;
  }, []);

  const zeroX = scaleX(0);
  const zeroY = scaleY(0);

  // Curve path string (clipped to Y_MAX)
  const curvePath = useMemo(() => {
    return curve.points
      .filter((pt) => pt.y >= Y_MIN - 1 && pt.y <= Y_MAX + 5)
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(pt.x).toFixed(1)} ${scaleY(pt.y).toFixed(1)}`)
      .join(' ');
  }, [curve.points, scaleX, scaleY]);

  // Tangent line path: y = m*x + 1
  const tangentPath = useMemo(() => {
    if (!showTangent) return '';
    const m = curve.tangentSlopeAtZero;
    const x1 = -2.5;
    const y1 = m * x1 + 1;
    const x2 = 2.5;
    const y2 = m * x2 + 1;
    return `M ${scaleX(x1).toFixed(1)} ${scaleY(y1).toFixed(1)} L ${scaleX(x2).toFixed(1)} ${scaleY(y2).toFixed(1)}`;
  }, [showTangent, curve.tangentSlopeAtZero, scaleX, scaleY]);

  // Hovered coordinates
  const hoverPoint = useMemo(() => {
    if (hoverX === null) return null;
    const y = Math.pow(curve.base, hoverX);
    return {
      x: hoverX,
      y,
      cx: scaleX(hoverX),
      cy: scaleY(y)
    };
  }, [hoverX, curve.base, scaleX, scaleY]);

  // Handle pointer move
  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * WIDTH;
    if (svgX < PADDING.left || svgX > WIDTH - PADDING.right) {
      setHoverX(null);
      return;
    }
    const mathX = X_MIN + ((svgX - PADDING.left) / PLOT_WIDTH) * (X_MAX - X_MIN);
    setHoverX(parseFloat(mathX.toFixed(2)));
  };

  const handlePointerLeave = () => {
    setHoverX(null);
  };

  // Ticks
  const xTicks = [-3, -2, -1, 0, 1, 2, 3];
  const yTicks = [0, 2, 4, 6, 8];

  return (
    <div className="plotter-panel">
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '📈 Üstel Fonksiyon Grafiği' : '📈 Exponential Function Graph'}
        </h2>
        <div className="plotter-meta-badge">
          <span>{`f(x) = ${curve.base.toFixed(2)}ˣ`}</span>
        </div>
      </div>

      <div className="plotter-canvas-wrapper">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="plotter-svg"
          role="img"
          aria-label={
            isTr
              ? `Taban a = ${curve.base.toFixed(2)} için üstel fonksiyon grafiği. Sabit kesişim noktası (0, 1).`
              : `Exponential function graph for base a = ${curve.base.toFixed(2)}. Fixed intercept at (0, 1).`
          }
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <defs>
            <clipPath id="expPlotClip">
              <rect
                x={PADDING.left}
                y={PADDING.top}
                width={PLOT_WIDTH}
                height={PLOT_HEIGHT}
              />
            </clipPath>
          </defs>

          {/* Grid lines */}
          {xTicks.map((x) => (
            <line
              key={`grid-x-${x}`}
              x1={scaleX(x)}
              y1={PADDING.top}
              x2={scaleX(x)}
              y2={HEIGHT - PADDING.bottom}
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          ))}
          {yTicks.map((y) => (
            <line
              key={`grid-y-${y}`}
              x1={PADDING.left}
              y1={scaleY(y)}
              x2={WIDTH - PADDING.right}
              y2={scaleY(y)}
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          ))}

          {/* Zero Axes */}
          <line
            x1={PADDING.left}
            y1={zeroY}
            x2={WIDTH - PADDING.right}
            y2={zeroY}
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth="1.5"
          />
          <line
            x1={zeroX}
            y1={PADDING.top}
            x2={zeroX}
            y2={HEIGHT - PADDING.bottom}
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth="1.5"
          />

          {/* Asymptote guideline y = 0 */}
          <line
            x1={PADDING.left}
            y1={zeroY}
            x2={WIDTH - PADDING.right}
            y2={zeroY}
            stroke="#f59e0b"
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity={0.6}
          />

          {/* Axis Labels */}
          {xTicks.map((x) => (
            <text
              key={`tick-x-${x}`}
              x={scaleX(x)}
              y={HEIGHT - PADDING.bottom + 20}
              fill="#a8b3be"
              fontSize="13"
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontWeight="600"
            >
              {x}
            </text>
          ))}
          {yTicks.map((y) => (
            <text
              key={`tick-y-${y}`}
              x={PADDING.left - 10}
              y={scaleY(y) + 4}
              fill="#a8b3be"
              fontSize="13"
              textAnchor="end"
              fontFamily="ui-monospace, monospace"
              fontWeight="600"
            >
              {y}
            </text>
          ))}

          {/* Main Curve */}
          <g clipPath="url(#expPlotClip)">
            <path
              d={curvePath}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Tangent line at (0, 1) */}
            {showTangent && tangentPath && (
              <path
                d={tangentPath}
                fill="none"
                stroke="#ec4899"
                strokeWidth="1.8"
                strokeDasharray="5 4"
              />
            )}

            {/* Pivot Point (0, 1) */}
            <circle
              cx={scaleX(0)}
              cy={scaleY(1)}
              r="7"
              fill="#10b981"
              stroke="#ffffff"
              strokeWidth="2"
              className="graph-interactive-point"
            />
            <text
              x={scaleX(0) + 10}
              y={scaleY(1) - 8}
              fill="#10b981"
              fontSize="13"
              fontWeight="bold"
              fontFamily="ui-monospace, monospace"
            >
              (0, 1)
            </text>

            {/* Hover inspection dot */}
            {hoverPoint && hoverPoint.cy >= PADDING.top && hoverPoint.cy <= HEIGHT - PADDING.bottom && (
              <g>
                <circle
                  cx={hoverPoint.cx}
                  cy={hoverPoint.cy}
                  r="4.5"
                  fill="#f59e0b"
                  stroke="#ffffff"
                  strokeWidth="1"
                />
                <rect
                  x={hoverPoint.cx - 40}
                  y={hoverPoint.cy - 30}
                  width="80"
                  height="22"
                  rx="4"
                  fill="rgba(13, 17, 23, 0.9)"
                  stroke="rgba(255, 255, 255, 0.2)"
                />
                <text
                  x={hoverPoint.cx}
                  y={hoverPoint.cy - 16}
                  fill="#f0f6fc"
                  fontSize="11"
                  textAnchor="middle"
                  fontFamily="ui-monospace, monospace"
                >
                  {`(${hoverPoint.x}, ${hoverPoint.y.toFixed(2)})`}
                </text>
              </g>
            )}
          </g>
        </svg>
      </div>

      {/* Observation Card */}
      <div className="plotter-insight-card">
        <div className="insight-header">
          <span className="insight-pill">{isTr ? 'Thomas 1.5 Temel Kuralı' : 'Thomas 1.5 Fundamental Rule'}</span>
          <h3 className="insight-title">
            {curve.behavior === 'growth'
              ? (isTr ? 'Üstel Büyüme (a > 1)' : 'Exponential Growth (a > 1)')
              : curve.behavior === 'decay'
                ? (isTr ? 'Üstel Azalma (0 < a < 1)' : 'Exponential Decay (0 < a < 1)')
                : (isTr ? 'Sabit Doğru (a = 1)' : 'Constant Line (a = 1)')}
          </h3>
        </div>
        <p className="insight-body">
          {isTr
            ? `Tüm a > 0 için a⁰ = 1 olduğundan eğri daima (0, 1) noktasından geçer. x ekseni (y = 0) yatay asimptottur. Taban a = e ≈ 2.718 olduğunda (0, 1) noktasındaki teğet eğimi tam olarak 1.000'dir (ln e = 1).`
            : `For all a > 0, since a⁰ = 1, the curve invariably passes through (0, 1). The x-axis (y = 0) acts as a horizontal asymptote. When base a = e ≈ 2.718, the tangent line slope at (0, 1) is exactly 1.000 (ln e = 1).`}
        </p>
      </div>
    </div>
  );
}
