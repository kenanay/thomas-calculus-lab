'use client';

import React, { useState, useMemo } from 'react';
import type { TrigFunctionId } from '@calculus/math-core';
import {
  evaluateTrigFunction,
  evaluateUnitCircleKinematics,
  sampleTrigCurves,
  TRIG_FUNCTIONS,
} from '@calculus/math-core';

type TrigDerivativesStudioProps = Readonly<{
  locale: string;
}>;

const PRESET_ANGLES = [
  { label: '0', val: 0 },
  { label: 'π/6 (30°)', val: Math.PI / 6 },
  { label: 'π/4 (45°)', val: Math.PI / 4 },
  { label: 'π/3 (60°)', val: Math.PI / 3 },
  { label: 'π/2 (90°)', val: Math.PI / 2 },
  { label: 'π (180°)', val: Math.PI },
  { label: '3π/2 (270°)', val: (3 * Math.PI) / 2 },
  { label: '2π (360°)', val: 2 * Math.PI },
];

// SVG dimensions for Cartesian Wave Plot
const WAVE_WIDTH = 480;
const WAVE_HEIGHT = 220;
const PAD = 36;
const X_MIN = -2 * Math.PI;
const X_MAX = 2 * Math.PI;
const Y_MIN = -2.5;
const Y_MAX = 2.5;

function scaleX(x: number): number {
  return PAD + ((x - X_MIN) / (X_MAX - X_MIN)) * (WAVE_WIDTH - 2 * PAD);
}

function scaleY(y: number): number {
  const clamped = Math.max(Y_MIN, Math.min(Y_MAX, y));
  return WAVE_HEIGHT - PAD - ((clamped - Y_MIN) / (Y_MAX - Y_MIN)) * (WAVE_HEIGHT - 2 * PAD);
}

export function TrigDerivativesStudio({ locale }: TrigDerivativesStudioProps) {
  const isTr = locale === 'tr';
  const [selectedFunc, setSelectedFunc] = useState<TrigFunctionId>('sin');
  const [xVal, setXVal] = useState<number>(Math.PI / 3); // Default pi/3 (60 deg)

  const meta = TRIG_FUNCTIONS[selectedFunc];

  // Pure evaluations
  const pointEval = useMemo(() => {
    return evaluateTrigFunction(selectedFunc, xVal);
  }, [selectedFunc, xVal]);

  const circleState = useMemo(() => {
    return evaluateUnitCircleKinematics(xVal);
  }, [xVal]);

  const curvePoints = useMemo(() => {
    return sampleTrigCurves(selectedFunc, -2 * Math.PI, 2 * Math.PI, 140);
  }, [selectedFunc]);

  // Build SVG path for f(x)
  const curvePaths = useMemo(() => {
    let fPath = '';
    let dfPath = '';

    for (let i = 0; i < curvePoints.length; i++) {
      const p = curvePoints[i]!;
      if (p.isDefined && p.y !== null && p.dy !== null) {
        const cx = scaleX(p.x);
        const cy = scaleY(p.y);
        const cdy = scaleY(p.dy);

        const prev = i > 0 ? curvePoints[i - 1] : null;
        if (!prev || !prev.isDefined || prev.y === null) {
          fPath += `M ${cx.toFixed(1)} ${cy.toFixed(1)} `;
          dfPath += `M ${cx.toFixed(1)} ${cdy.toFixed(1)} `;
        } else {
          fPath += `L ${cx.toFixed(1)} ${cy.toFixed(1)} `;
          dfPath += `L ${cx.toFixed(1)} ${cdy.toFixed(1)} `;
        }
      }
    }

    return { fPath, dfPath };
  }, [curvePoints]);

  // Tangent line coordinates for Cartesian plot
  const tangentLine = useMemo(() => {
    if (!pointEval.isDefined || pointEval.y === null || pointEval.derivative === null) {
      return null;
    }
    const m = pointEval.derivative;
    const x0 = xVal;
    const y0 = pointEval.y;

    const span = 1.6; // x span around point
    const xLeft = Math.max(X_MIN, x0 - span);
    const xRight = Math.min(X_MAX, x0 + span);
    const yLeft = y0 + m * (xLeft - x0);
    const yRight = y0 + m * (xRight - x0);

    return {
      x1: scaleX(xLeft),
      y1: scaleY(yLeft),
      x2: scaleX(xRight),
      y2: scaleY(yRight),
    };
  }, [pointEval, xVal]);

  // Unit circle SVG parameters (240x240)
  const circleSize = 240;
  const cCenter = circleSize / 2;
  const cRadius = 80;
  const cPad = 24;

  const pX = cCenter + circleState.position.x * cRadius;
  const pY = cCenter - circleState.position.y * cRadius; // SVG y inverted

  // Velocity vector endpoint starting from point P
  const vScale = 45; // visual vector length
  const vEndX = pX + circleState.velocity.x * vScale;
  const vEndY = pY - circleState.velocity.y * vScale;

  return (
    <div className="studio-panel" aria-label={isTr ? 'Trigonometrik Türev Stüdyosu' : 'Trigonometric Derivatives Studio'}>
      <header className="studio-header">
        <div>
          <span className="source-tag">{isTr ? 'ETKİLEŞİMLİ TÜREV DENEYİ' : 'INTERACTIVE DERIVATIVE LAB'}</span>
          <h2 className="studio-title">
            {isTr
              ? 'Birim Çember Teğet Hızı ve Dalga Türevi Simülatörü'
              : 'Unit Circle Tangent Velocity & Wave Derivative Simulator'}
          </h2>
          <p className="studio-subtitle">
            {isTr
              ? 'Açı değerini değiştirerek birim çemberdeki dik teğet hız vektörünü ve dalga üzerindeki anlık türev eğimini eşzamanlı izleyin.'
              : 'Adjust the angle to observe the orthogonal velocity vector on the unit circle and the instantaneous tangent slope on the curve simultaneously.'}
          </p>
        </div>
      </header>

      {/* Model Function Selector */}
      <div className="model-selector-bar">
        <label className="selector-label">{isTr ? 'Fonksiyon Seçimi:' : 'Select Function:'}</label>
        <div className="button-group" role="group" aria-label={isTr ? 'Trigonometrik Fonksiyonlar' : 'Trigonometric Functions'}>
          {(['sin', 'cos', 'tan', 'sec'] as TrigFunctionId[]).map((fid) => (
            <button
              key={fid}
              type="button"
              className={`btn ${selectedFunc === fid ? 'btn-active' : 'btn-secondary'}`}
              onClick={() => setSelectedFunc(fid)}
            >
              {fid}(x)
            </button>
          ))}
        </div>
      </div>

      {/* Angle Slider and Steppers */}
      <div className="control-section">
        <div className="slider-container">
          <div className="slider-header">
            <label htmlFor="angle-slider" className="control-label">
              {isTr ? 'Açı / Konum x:' : 'Angle / Position x:'}{' '}
              <strong>{xVal.toFixed(2)} rad</strong> ({(xVal * 180 / Math.PI).toFixed(1)}°)
            </label>
            <div className="slider-actions">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setXVal((prev) => Math.max(-2 * Math.PI, +(prev - 0.1).toFixed(2)))}
              >
                − 0.1 rad
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setXVal((prev) => Math.min(2 * Math.PI, +(prev + 0.1).toFixed(2)))}
              >
                + 0.1 rad
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setXVal(Math.PI / 3)}
              >
                {isTr ? 'Sıfırla (π/3)' : 'Reset (π/3)'}
              </button>
            </div>
          </div>
          <input
            type="range"
            id="angle-slider"
            className="range-slider"
            min={-2 * Math.PI}
            max={2 * Math.PI}
            step={0.05}
            value={xVal}
            onChange={(e) => setXVal(parseFloat(e.target.value))}
          />
        </div>

        {/* Preset Angle Buttons */}
        <div className="preset-buttons">
          <span className="preset-label">{isTr ? 'Özel Açılar:' : 'Special Angles:'}</span>
          {PRESET_ANGLES.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setXVal(preset.val)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="metrics-grid">
        <div className="metric-box">
          <span className="metric-title">{isTr ? 'Fonksiyon Değeri f(x)' : 'Function Value f(x)'}</span>
          <span className="metric-value font-mono">
            {pointEval.isAsymptote ? (
              <span className="badge badge-danger">{isTr ? 'TANIMSIZ (ASİMPTOT)' : 'UNDEFINED (ASYMPTOTE)'}</span>
            ) : (
              `${meta.id}(${xVal.toFixed(2)}) = ${pointEval.y?.toFixed(4)}`
            )}
          </span>
        </div>

        <div className="metric-box highlight">
          <span className="metric-title">{isTr ? 'Türev Eğimi f\'(x)' : 'Derivative Slope f\'(x)'}</span>
          <span className="metric-value font-mono">
            {pointEval.isAsymptote ? (
              <span className="badge badge-danger">±∞</span>
            ) : (
              `${pointEval.derivative?.toFixed(4)}`
            )}
          </span>
        </div>

        <div className="metric-box">
          <span className="metric-title">{isTr ? 'Teğet Açısı' : 'Tangent Angle'}</span>
          <span className="metric-value font-mono">
            {pointEval.tangentAngleRad !== null ? (
              `${((pointEval.tangentAngleRad * 180) / Math.PI).toFixed(1)}°`
            ) : (
              '90° (Dik)'
            )}
          </span>
        </div>

        <div className="metric-box">
          <span className="metric-title">{isTr ? 'Birim Çember Dikliği' : 'Circle Orthogonality'}</span>
          <span className="metric-value font-mono">
            <span className="badge badge-success">
              r · v = {circleState.dotProductPosVel.toFixed(2)} (90°)
            </span>
          </span>
        </div>
      </div>

      {/* Dual Visual Simulation Panels */}
      <div className="trig-sim-layout">
        {/* Panel 1: Unit Circle Vector Simulation */}
        <div className="sim-card circle-sim-card">
          <div className="sim-card-header">
            <h3>{isTr ? '1. Birim Çember ve Teğet Hız Vektörü v = dr/dθ' : '1. Unit Circle & Tangent Velocity v = dr/dθ'}</h3>
            <span className="text-xs text-secondary">
              {isTr ? 'r(θ) [Mavi] ⊥ v(θ) [Yeşil]' : 'r(θ) [Blue] ⊥ v(θ) [Green]'}
            </span>
          </div>

          <div className="circle-svg-wrapper">
            <svg
              viewBox={`0 0 ${circleSize} ${circleSize}`}
              className="circle-svg"
              aria-label={isTr ? 'Birim çember hız vektörü görselleştirmesi' : 'Unit circle velocity vector visualization'}
            >
              {/* Axes */}
              <line x1={cPad} y1={cCenter} x2={circleSize - cPad} y2={cCenter} stroke="currentColor" strokeOpacity={0.25} />
              <line x1={cCenter} y1={cPad} x2={cCenter} y2={circleSize - cPad} stroke="currentColor" strokeOpacity={0.25} />

              {/* Unit Circle (r = cRadius) */}
              <circle
                cx={cCenter}
                cy={cCenter}
                r={cRadius}
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.4}
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />

              {/* Triangle projections */}
              <line
                x1={pX}
                y1={cCenter}
                x2={pX}
                y2={pY}
                stroke="rgba(244, 63, 94, 0.7)"
                strokeWidth={1.5}
                strokeDasharray="2 2"
              />
              <line
                x1={cCenter}
                y1={cCenter}
                x2={pX}
                y2={cCenter}
                stroke="rgba(14, 165, 233, 0.7)"
                strokeWidth={1.5}
                strokeDasharray="2 2"
              />

              {/* Radius Vector r(theta) */}
              <line
                x1={cCenter}
                y1={cCenter}
                x2={pX}
                y2={pY}
                stroke="#0284c7"
                strokeWidth={2.5}
              />

              {/* Tangent Velocity Vector v(theta) */}
              <line
                x1={pX}
                y1={pY}
                x2={vEndX}
                y2={vEndY}
                stroke="#10b981"
                strokeWidth={3}
              />
              {/* Arrowhead */}
              <circle cx={vEndX} cy={vEndY} r={3.5} fill="#10b981" />

              {/* Center dot */}
              <circle cx={cCenter} cy={cCenter} r={3} fill="currentColor" />

              {/* Particle point P */}
              <circle cx={pX} cy={pY} r={5} fill="#f43f5e" />

              {/* Labels */}
              <text x={cCenter + cRadius + 4} y={cCenter - 4} fontSize="10" fill="currentColor" opacity={0.6}>
                1.0
              </text>
              <text x={cCenter - 14} y={cCenter - cRadius - 4} fontSize="10" fill="currentColor" opacity={0.6}>
                1.0
              </text>
            </svg>
          </div>

          <div className="vector-readouts font-mono text-xs">
            <div>
              <strong style={{ color: '#0284c7' }}>r(θ):</strong> ({circleState.position.x.toFixed(2)}, {circleState.position.y.toFixed(2)})
            </div>
            <div>
              <strong style={{ color: '#10b981' }}>v(θ):</strong> ({circleState.velocity.x.toFixed(2)}, {circleState.velocity.y.toFixed(2)})
            </div>
          </div>
        </div>

        {/* Panel 2: Synchronized Wave & Tangent Line */}
        <div className="sim-card wave-sim-card">
          <div className="sim-card-header">
            <h3>{isTr ? '2. Dalga Grafiği ve Anlık Teğet Doğrusu' : '2. Wave Curve & Instantaneous Tangent Line'}</h3>
            <span className="legend-pills">
              <span className="legend-pill" style={{ color: '#0284c7' }}>— f(x)</span>
              <span className="legend-pill" style={{ color: '#f59e0b' }}>- - f&apos;(x)</span>
              <span className="legend-pill" style={{ color: '#f43f5e' }}>— Teğet</span>
            </span>
          </div>

          <div className="wave-svg-wrapper">
            <svg
              viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
              className="wave-svg"
              aria-label={isTr ? 'Trigonometrik fonksiyon ve türev grafiği' : 'Trigonometric function and derivative plot'}
            >
              {/* Grid / Zero lines */}
              <line x1={PAD} y1={scaleY(0)} x2={WAVE_WIDTH - PAD} y2={scaleY(0)} stroke="currentColor" strokeOpacity={0.3} />
              <line x1={scaleX(0)} y1={PAD} x2={scaleX(0)} y2={WAVE_HEIGHT - PAD} stroke="currentColor" strokeOpacity={0.3} />

              {/* Axis Ticks */}
              {[-Math.PI, 0, Math.PI].map((tick) => (
                <g key={tick}>
                  <line
                    x1={scaleX(tick)}
                    y1={scaleY(0) - 4}
                    x2={scaleX(tick)}
                    y2={scaleY(0) + 4}
                    stroke="currentColor"
                    strokeOpacity={0.5}
                  />
                  <text
                    x={scaleX(tick)}
                    y={scaleY(0) + 16}
                    fontSize="10"
                    textAnchor="middle"
                    fill="currentColor"
                    opacity={0.7}
                  >
                    {tick === 0 ? '0' : tick > 0 ? 'π' : '-π'}
                  </text>
                </g>
              ))}

              {/* Function Curve f(x) */}
              <path d={curvePaths.fPath} fill="none" stroke="#0284c7" strokeWidth={2.5} />

              {/* Derivative Curve f'(x) */}
              <path d={curvePaths.dfPath} fill="none" stroke="#f59e0b" strokeWidth={1.8} strokeDasharray="4 3" />

              {/* Tangent line at current probe */}
              {tangentLine && (
                <line
                  x1={tangentLine.x1}
                  y1={tangentLine.y1}
                  x2={tangentLine.x2}
                  y2={tangentLine.y2}
                  stroke="#f43f5e"
                  strokeWidth={2}
                />
              )}

              {/* Current probe points */}
              {pointEval.isDefined && pointEval.y !== null && (
                <>
                  <circle
                    cx={scaleX(xVal)}
                    cy={scaleY(pointEval.y)}
                    r={5}
                    fill="#f43f5e"
                  />
                  {pointEval.derivative !== null && (
                    <circle
                      cx={scaleX(xVal)}
                      cy={scaleY(pointEval.derivative)}
                      r={4}
                      fill="#f59e0b"
                    />
                  )}
                </>
              )}
            </svg>
          </div>

          <div className="wave-readouts font-mono text-xs">
            <span>
              {isTr ? 'Teğet Doğrusu:' : 'Tangent Line:'}{' '}
              {pointEval.isDefined && pointEval.y !== null && pointEval.derivative !== null
                ? `y - (${pointEval.y.toFixed(2)}) = ${pointEval.derivative.toFixed(2)} · (x - ${xVal.toFixed(2)})`
                : isTr ? 'Düşey Asimptot (Eğim tanımsız)' : 'Vertical Asymptote (Undefined)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
