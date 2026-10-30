'use client';

import React, {useCallback, useMemo} from 'react';
import type {
  GraphingFunctionId,
  SamplingResult,
  ViewingWindow
} from '@calculus/math-core';
import {GRAPHING_CATALOG} from '@calculus/math-core';

type InteractiveGraphPlotterProps = Readonly<{
  fnId: GraphingFunctionId;
  window: ViewingWindow;
  samplingResult: SamplingResult;
  showDots: boolean;
  locale: string;
}>;

const WIDTH = 540;
const HEIGHT = 340;
const PADDING = {top: 24, right: 30, bottom: 36, left: 50};

const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;

export function InteractiveGraphPlotter({
  fnId,
  window,
  samplingResult,
  showDots,
  locale
}: InteractiveGraphPlotterProps) {
  const isTr = locale === 'tr';
  const info = GRAPHING_CATALOG[fnId];

  // Scale functions
  const scaleX = useCallback(
    (x: number) => {
      return PADDING.left + ((x - window.xMin) / (window.xMax - window.xMin)) * PLOT_WIDTH;
    },
    [window.xMin, window.xMax]
  );

  const scaleY = useCallback(
    (y: number) => {
      return PADDING.top + ((window.yMax - y) / (window.yMax - window.yMin)) * PLOT_HEIGHT;
    },
    [window.yMin, window.yMax]
  );

  // Zero axes positions
  const zeroX = scaleX(0);
  const zeroY = scaleY(0);
  const isZeroXVisible = zeroX >= PADDING.left && zeroX <= WIDTH - PADDING.right;
  const isZeroYVisible = zeroY >= PADDING.top && zeroY <= HEIGHT - PADDING.bottom;

  // Paths for segments
  const paths = useMemo(() => {
    return samplingResult.smartSegments.map((seg) => {
      return seg
        .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(pt.x).toFixed(1)} ${scaleY(pt.y).toFixed(1)}`)
        .join(' ');
    });
  }, [samplingResult.smartSegments, scaleX, scaleY]);

  // Compute 5 horizontal and 5 vertical ticks
  const xTicks = useMemo(() => {
    const count = 5;
    const ticks: number[] = [];
    const step = (window.xMax - window.xMin) / (count - 1);
    for (let i = 0; i < count; i += 1) {
      ticks.push(window.xMin + i * step);
    }
    return ticks;
  }, [window.xMin, window.xMax]);

  const yTicks = useMemo(() => {
    const count = 5;
    const ticks: number[] = [];
    const step = (window.yMax - window.yMin) / (count - 1);
    for (let i = 0; i < count; i += 1) {
      ticks.push(window.yMin + i * step);
    }
    return ticks;
  }, [window.yMin, window.yMax]);

  return (
    <div className="plotter-panel">
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '📈 İnteraktif Çizim ve Görselleştirme' : '📈 Interactive Plot & Visualizer'}
        </h2>
        <div className="plotter-meta-badge">
          <span>{`[${window.xMin}, ${window.xMax}] × [${window.yMin}, ${window.yMax}]`}</span>
        </div>
      </div>

      <div className="plotter-canvas-wrapper">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="plotter-svg"
          role="img"
          aria-label={
            isTr
              ? `${info.nameTr} grafiği. Pencere: X [${window.xMin}, ${window.xMax}], Y [${window.yMin}, ${window.yMax}]. Örnek sayısı: ${samplingResult.sampleCount}`
              : `${info.nameEn} graph. Window: X [${window.xMin}, ${window.xMax}], Y [${window.yMin}, ${window.yMax}]. Sample count: ${samplingResult.sampleCount}`
          }
        >
          <defs>
            <clipPath id="plotClip">
              <rect
                x={PADDING.left}
                y={PADDING.top}
                width={PLOT_WIDTH}
                height={PLOT_HEIGHT}
              />
            </clipPath>
          </defs>

          {/* Grid lines */}
          {xTicks.map((x, i) => {
            const sx = scaleX(x);
            return (
              <line
                key={`grid-x-${i}`}
                x1={sx}
                y1={PADDING.top}
                x2={sx}
                y2={HEIGHT - PADDING.bottom}
                stroke="rgba(255, 255, 255, 0.05)"
                strokeDasharray="3 3"
              />
            );
          })}

          {yTicks.map((y, i) => {
            const sy = scaleY(y);
            return (
              <line
                key={`grid-y-${i}`}
                x1={PADDING.left}
                y1={sy}
                x2={WIDTH - PADDING.right}
                y2={sy}
                stroke="rgba(255, 255, 255, 0.05)"
                strokeDasharray="3 3"
              />
            );
          })}

          {/* Zero X Axis */}
          {isZeroYVisible && (
            <line
              x1={PADDING.left}
              y1={zeroY}
              x2={WIDTH - PADDING.right}
              y2={zeroY}
              stroke="#64748b"
              strokeWidth="1.2"
            />
          )}

          {/* Zero Y Axis */}
          {isZeroXVisible && (
            <line
              x1={zeroX}
              y1={PADDING.top}
              x2={zeroX}
              y2={HEIGHT - PADDING.bottom}
              stroke="#64748b"
              strokeWidth="1.2"
            />
          )}

          {/* Ticks and Labels */}
          {xTicks.map((x, i) => {
            const sx = scaleX(x);
            return (
              <g key={`xtick-${i}`}>
                <line x1={sx} y1={HEIGHT - PADDING.bottom} x2={sx} y2={HEIGHT - PADDING.bottom + 4} stroke="#94a3b8" />
                <text
                  x={sx}
                  y={HEIGHT - PADDING.bottom + 16}
                  fill="#94a3b8"
                  fontSize="10"
                  textAnchor="middle"
                  fontFamily="ui-monospace, monospace"
                >
                  {x.toFixed(x % 1 === 0 ? 0 : 1)}
                </text>
              </g>
            );
          })}

          {yTicks.map((y, i) => {
            const sy = scaleY(y);
            return (
              <g key={`ytick-${i}`}>
                <line x1={PADDING.left - 4} y1={sy} x2={PADDING.left} y2={sy} stroke="#94a3b8" />
                <text
                  x={PADDING.left - 6}
                  y={sy + 3}
                  fill="#94a3b8"
                  fontSize="10"
                  textAnchor="end"
                  fontFamily="ui-monospace, monospace"
                >
                  {y.toFixed(y % 1 === 0 ? 0 : 1)}
                </text>
              </g>
            );
          })}

          {/* Function Curves inside plotClip */}
          <g clipPath="url(#plotClip)">
            {paths.map((p, idx) => (
              <path
                key={`curve-${idx}`}
                d={p}
                fill="none"
                stroke={samplingResult.isAliased ? '#f59e0b' : '#38bdf8'}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

            {/* Asymptote dashed guide if rational function */}
            {fnId === 'rational-asymptote' && (
              <line
                x1={scaleX(2)}
                y1={PADDING.top}
                x2={scaleX(2)}
                y2={HEIGHT - PADDING.bottom}
                stroke="#f43f5e"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            )}

            {/* Discrete sample dots */}
            {showDots &&
              samplingResult.points.map((pt, i) => {
                const cx = scaleX(pt.x);
                const cy = scaleY(pt.y);
                if (cx < PADDING.left || cx > WIDTH - PADDING.right || cy < PADDING.top || cy > HEIGHT - PADDING.bottom) {
                  return null;
                }
                return (
                  <circle
                    key={`dot-${i}`}
                    cx={cx}
                    cy={cy}
                    r="2.5"
                    fill="#10b981"
                    stroke="#ffffff"
                    strokeWidth="0.5"
                  />
                );
              })}
          </g>
        </svg>
      </div>

      {/* Insight Explainer Card */}
      <div className="plotter-insight-card">
        <div className="insight-header">
          <span className="insight-pill">{isTr ? 'Thomas 1.4 Gözlemi' : 'Thomas 1.4 Observation'}</span>
          <h3 className="insight-title">{info.nameTr}</h3>
        </div>
        <p className="insight-body">{isTr ? info.descriptionTr : info.descriptionEn}</p>
      </div>
    </div>
  );
}
