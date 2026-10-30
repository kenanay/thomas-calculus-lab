'use client';

import React, {useCallback, useMemo} from 'react';
import type {HorizontalLineTestResult, InversePairId, Point2D, ReflectionPair} from '@calculus/math-core';
import {INVERSE_CATALOG} from '@calculus/math-core';

type InteractiveReflectionGraphProps = Readonly<{
  selectedPair: InversePairId;
  fPoints: readonly Point2D[];
  fInvPoints: readonly Point2D[];
  reflection: ReflectionPair | null;
  hltResult: HorizontalLineTestResult;
  showHorizontalLine: boolean;
  showReflectionLine: boolean;
  locale: string;
}>;

const WIDTH = 540;
const HEIGHT = 380;
const PADDING = {top: 24, right: 30, bottom: 36, left: 50};

const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;

const X_MIN = -4;
const X_MAX = 4;
const Y_MIN = -4;
const Y_MAX = 4;

export function InteractiveReflectionGraph({
  selectedPair,
  fPoints,
  fInvPoints,
  reflection,
  hltResult,
  showHorizontalLine,
  showReflectionLine,
  locale
}: InteractiveReflectionGraphProps) {
  const isTr = locale === 'tr';
  const info = INVERSE_CATALOG[selectedPair];

  const scaleX = useCallback((x: number) => {
    return PADDING.left + ((x - X_MIN) / (X_MAX - X_MIN)) * PLOT_WIDTH;
  }, []);

  const scaleY = useCallback((y: number) => {
    return PADDING.top + ((Y_MAX - y) / (Y_MAX - Y_MIN)) * PLOT_HEIGHT;
  }, []);

  const zeroX = scaleX(0);
  const zeroY = scaleY(0);

  // Path for f(x)
  const fPath = useMemo(() => {
    return fPoints
      .filter((pt) => pt.y >= Y_MIN - 2 && pt.y <= Y_MAX + 2)
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(pt.x).toFixed(1)} ${scaleY(pt.y).toFixed(1)}`)
      .join(' ');
  }, [fPoints, scaleX, scaleY]);

  // Path for f^-1(x)
  const fInvPath = useMemo(() => {
    return fInvPoints
      .filter((pt) => pt.y >= Y_MIN - 2 && pt.y <= Y_MAX + 2)
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(pt.x).toFixed(1)} ${scaleY(pt.y).toFixed(1)}`)
      .join(' ');
  }, [fInvPoints, scaleX, scaleY]);

  // Diagonal line y = x: from (-4, -4) to (4, 4)
  const diagX1 = scaleX(-4);
  const diagY1 = scaleY(-4);
  const diagX2 = scaleX(4);
  const diagY2 = scaleY(4);

  // Horizontal line y = c
  const hLineY = scaleY(hltResult.yLevel);

  const ticks = [-4, -2, 0, 2, 4];

  return (
    <div className="plotter-panel">
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '📈 y = x Simetrisi ve Yansıma Grafiği' : '📈 y = x Symmetry & Reflection Graph'}
        </h2>
        <div style={{display: 'flex', gap: '8px'}}>
          <span className="sample-badge" style={{color: '#38bdf8', borderColor: '#38bdf8'}}>
            f(x)
          </span>
          <span className="sample-badge" style={{color: '#fbbf24', borderColor: '#fbbf24'}}>
            y = x
          </span>
          {info.hasInverse && (
            <span className="sample-badge" style={{color: '#ec4899', borderColor: '#ec4899'}}>
              f⁻¹(x)
            </span>
          )}
        </div>
      </div>

      <div className="plotter-canvas-wrapper">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="plotter-svg"
          role="img"
          aria-label={
            isTr
              ? `${info.nameTr} fonksiyonunun ve y=x aynasındaki yansımasının grafiği.`
              : `${info.nameEn} graph and its reflection across y=x diagonal.`
          }
        >
          <defs>
            <clipPath id="invPlotClip">
              <rect
                x={PADDING.left}
                y={PADDING.top}
                width={PLOT_WIDTH}
                height={PLOT_HEIGHT}
              />
            </clipPath>
          </defs>

          {/* Grid lines */}
          {ticks.map((val) => (
            <React.Fragment key={`grid-${val}`}>
              <line
                x1={scaleX(val)}
                y1={PADDING.top}
                x2={scaleX(val)}
                y2={HEIGHT - PADDING.bottom}
                stroke="rgba(255, 255, 255, 0.05)"
                strokeDasharray="3 3"
              />
              <line
                x1={PADDING.left}
                y1={scaleY(val)}
                x2={WIDTH - PADDING.right}
                y2={scaleY(val)}
                stroke="rgba(255, 255, 255, 0.05)"
                strokeDasharray="3 3"
              />
            </React.Fragment>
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

          {/* Diagonal Line y = x */}
          <line
            x1={diagX1}
            y1={diagY1}
            x2={diagX2}
            y2={diagY2}
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity={0.7}
          />
          <text
            x={scaleX(3.4)}
            y={scaleY(3.7)}
            fill="#fbbf24"
            fontSize="12"
            fontWeight="bold"
            fontFamily="ui-monospace, monospace"
          >
            y = x
          </text>

          {/* Axis Labels */}
          {ticks.map((val) => (
            <React.Fragment key={`label-${val}`}>
              <text
                x={scaleX(val)}
                y={HEIGHT - PADDING.bottom + 18}
                fill="#8b949e"
                fontSize="11"
                textAnchor="middle"
                fontFamily="ui-monospace, monospace"
              >
                {val}
              </text>
              <text
                x={PADDING.left - 8}
                y={scaleY(val) + 4}
                fill="#8b949e"
                fontSize="11"
                textAnchor="end"
                fontFamily="ui-monospace, monospace"
              >
                {val}
              </text>
            </React.Fragment>
          ))}

          {/* Curves & Intersections inside plotClip */}
          <g clipPath="url(#invPlotClip)">
            {/* f(x) curve */}
            <path
              d={fPath}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* f^-1(x) curve */}
            {info.hasInverse && fInvPath && (
              <path
                d={fInvPath}
                fill="none"
                stroke="#ec4899"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            )}

            {/* Horizontal Test Line y = c */}
            {showHorizontalLine && (
              <g>
                <line
                  x1={PADDING.left}
                  y1={hLineY}
                  x2={WIDTH - PADDING.right}
                  y2={hLineY}
                  stroke="#f43f5e"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />
                {hltResult.intersections.map((pt, idx) => (
                  <circle
                    key={`hlt-pt-${idx}`}
                    cx={scaleX(pt.x)}
                    cy={scaleY(pt.y)}
                    r="4.5"
                    fill="#f43f5e"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                ))}
              </g>
            )}

            {/* Probe Reflection Connector Line */}
            {showReflectionLine && reflection && info.hasInverse && (
              <g>
                <line
                  x1={scaleX(reflection.original.x)}
                  y1={scaleY(reflection.original.y)}
                  x2={scaleX(reflection.reflected.x)}
                  y2={scaleY(reflection.reflected.y)}
                  stroke="#a855f7"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                {/* Original Point (a, b) */}
                <circle
                  cx={scaleX(reflection.original.x)}
                  cy={scaleY(reflection.original.y)}
                  r="5"
                  fill="#38bdf8"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                {/* Reflected Point (b, a) */}
                <circle
                  cx={scaleX(reflection.reflected.x)}
                  cy={scaleY(reflection.reflected.y)}
                  r="5"
                  fill="#ec4899"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                {/* Midpoint on diagonal */}
                <circle
                  cx={scaleX(reflection.midpointOnDiagonal.x)}
                  cy={scaleY(reflection.midpointOnDiagonal.y)}
                  r="3.5"
                  fill="#fbbf24"
                />
              </g>
            )}
          </g>
        </svg>
      </div>

      {/* Observation Insight Card */}
      <div className="plotter-insight-card">
        <div className="insight-header">
          <span className="insight-pill">{isTr ? 'Thomas 1.6 Yansıma Kuralı' : 'Thomas 1.6 Reflection Rule'}</span>
          <h3 className="insight-title">
            {isTr ? 'f ve f⁻¹ Eğrilerinin Geometrik Simetrisi' : 'Geometric Symmetry of f and f⁻¹'}
          </h3>
        </div>
        <p className="insight-body">
          {isTr
            ? '(a, b) noktası y = f(x) üzerindeyse, f(a) = b demektir. Ters fonksiyon tanımı gereği f⁻¹(b) = a olur; yani (b, a) noktası zorunlu olarak y = f⁻¹(x) eğrisi üzerindedir. Bu iki noktanın orta noktası daima y = x doğrusu üzerinde yer alır.'
            : 'If (a, b) lies on y = f(x), then f(a) = b. By the inverse definition, f⁻¹(b) = a; thus (b, a) necessarily lies on y = f⁻¹(x). The midpoint of these points always rests exactly on the diagonal y = x.'}
        </p>
      </div>
    </div>
  );
}
