'use client';

import React, {useCallback, useRef} from 'react';
import type {AngleMode, SpecialAngle, UnitCircleState} from '@calculus/math-core';
import {SPECIAL_ANGLES, degreesToRadians} from '@calculus/math-core';

type UnitCircleProps = Readonly<{
  state: UnitCircleState;
  mode: AngleMode;
  onAngleChange: (thetaRad: number) => void;
  onModeToggle: (mode: AngleMode) => void;
  locale: string;
}>;

const RADIUS = 100;

export function UnitCircle({
  state,
  mode,
  onAngleChange,
  onModeToggle,
  locale
}: UnitCircleProps) {
  const isTr = locale === 'tr';
  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDragging = useRef(false);

  const {thetaRadians, thetaDegrees, cos, sin, tan, isTanDefined, pythagoreanSum, quadrant} =
    state;

  // SVG coordinate transformation:
  // Mathematical (x, y) -> SVG (cx + x*R, cy - y*R)
  const px = cos * RADIUS;
  const py = -sin * RADIUS;

  // Arc path for theta angle
  const arcRadius = 28;
  const arcEndAngle = thetaRadians % (2 * Math.PI);
  const largeArcFlag = arcEndAngle > Math.PI ? 1 : 0;
  const arcEndX = arcRadius * Math.cos(arcEndAngle);
  const arcEndY = -arcRadius * Math.sin(arcEndAngle);
  const arcPath =
    arcEndAngle > 0.01
      ? `M ${arcRadius} 0 A ${arcRadius} ${arcRadius} 0 ${largeArcFlag} 0 ${arcEndX} ${arcEndY}`
      : '';

  // Tangent line endpoints if within reasonable display range
  const hasDisplayableTan = isTanDefined && tan !== null && Math.abs(tan) <= 3.5;
  const tanY = hasDisplayableTan ? -tan * RADIUS : 0;

  const updateAngleFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = clientX - centerX;
      const dy = centerY - clientY; // Invert SVG y

      let rad = Math.atan2(dy, dx);
      if (rad < 0) {
        rad += 2 * Math.PI;
      }
      onAngleChange(rad);
    },
    [onAngleChange]
  );

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    isDragging.current = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    updateAngleFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (isDragging.current) {
      updateAngleFromPointer(e.clientX, e.clientY);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    isDragging.current = false;
    (e.target as Element).releasePointerCapture?.(e.pointerId);
  };

  // Slider change handler
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = parseFloat(e.target.value);
    if (mode === 'degrees') {
      onAngleChange(degreesToRadians(rawVal));
    } else {
      onAngleChange(rawVal);
    }
  };

  // Special angle button click
  const handlePresetClick = (preset: SpecialAngle) => {
    onAngleChange(preset.radians);
  };

  return (
    <div className="unit-circle-panel">
      <div className="panel-header">
        <h2 className="panel-title">
          {isTr ? '⭕ Birim Çember ve İzdüşüm Üçgeni' : '⭕ Unit Circle & Projection Triangle'}
        </h2>
        <div className="unit-toggle" role="group" aria-label={isTr ? 'Açı birimi' : 'Angle unit'}>
          <button
            type="button"
            className={`unit-toggle-btn ${mode === 'radians' ? 'active' : ''}`}
            onClick={() => onModeToggle('radians')}
            aria-pressed={mode === 'radians'}
          >
            {isTr ? 'Radyan (rad)' : 'Radians (rad)'}
          </button>
          <button
            type="button"
            className={`unit-toggle-btn ${mode === 'degrees' ? 'active' : ''}`}
            onClick={() => onModeToggle('degrees')}
            aria-pressed={mode === 'degrees'}
          >
            {isTr ? 'Derece (°)' : 'Degrees (°)'}
          </button>
        </div>
      </div>

      {/* SVG Unit Circle */}
      <div className="unit-circle-canvas-wrapper">
        <svg
          ref={svgRef}
          viewBox="-140 -140 280 280"
          className="unit-circle-svg"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          role="img"
          aria-label={
            isTr
              ? `Birim çember: Açı ${thetaDegrees.toFixed(1)} derece, cos ${cos.toFixed(3)}, sin ${sin.toFixed(3)}`
              : `Unit circle: Angle ${thetaDegrees.toFixed(1)} degrees, cos ${cos.toFixed(3)}, sin ${sin.toFixed(3)}`
          }
        >
          <defs>
            <radialGradient id="circleGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.01" />
            </radialGradient>
            <marker id="axisArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748b" />
            </marker>
          </defs>

          {/* Background circle fill */}
          <circle cx="0" cy="0" r={RADIUS} fill="url(#circleGrad)" stroke="#334155" strokeWidth="1.5" />

          {/* Axes */}
          <line x1="-130" y1="0" x2="130" y2="0" stroke="#475569" strokeWidth="1.2" markerEnd="url(#axisArrow)" />
          <line x1="0" y1="130" x2="0" y2="-130" stroke="#475569" strokeWidth="1.2" markerEnd="url(#axisArrow)" />

          {/* Axis Labels */}
          <text x="132" y="4" fill="#a8b3be" fontSize="12" fontWeight="600" fontFamily="ui-monospace, monospace">x</text>
          <text x="4" y="-130" fill="#a8b3be" fontSize="12" fontWeight="600" fontFamily="ui-monospace, monospace">y</text>
          <text x="102" y="16" fill="#a0aab5" fontSize="11" fontWeight="600" fontFamily="ui-monospace, monospace">1</text>
          <text x="-112" y="16" fill="#a0aab5" fontSize="11" fontWeight="600" fontFamily="ui-monospace, monospace">-1</text>
          <text x="-16" y="-98" fill="#a0aab5" fontSize="11" fontWeight="600" fontFamily="ui-monospace, monospace">1</text>
          <text x="-20" y="104" fill="#a0aab5" fontSize="11" fontWeight="600" fontFamily="ui-monospace, monospace">-1</text>

          {/* Angle Arc */}
          {arcPath && (
            <path d={arcPath} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
          )}

          {/* Projection Triangle */}
          {/* Horizontal leg (cos theta) */}
          <line
            x1="0"
            y1="0"
            x2={px}
            y2="0"
            stroke="#6366f1"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Vertical leg (sin theta) */}
          <line
            x1={px}
            y1="0"
            x2={px}
            y2={py}
            stroke="#10b981"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Hypotenuse / Radius Vector (r = 1) */}
          <line
            x1="0"
            y1="0"
            x2={px}
            y2={py}
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeDasharray="none"
          />

          {/* Right angle marker at (px, 0) */}
          {Math.abs(cos) > 0.15 && Math.abs(sin) > 0.15 && (
            <path
              d={`M ${px - (cos > 0 ? 10 : -10)} 0 L ${px - (cos > 0 ? 10 : -10)} ${-(sin > 0 ? 10 : -10)} L ${px} ${-(sin > 0 ? 10 : -10)}`}
              fill="none"
              stroke="#64748b"
              strokeWidth="1"
            />
          )}

          {/* Tangent line at x = 1 if defined */}
          {hasDisplayableTan && (
            <>
              <line
                x1={RADIUS}
                y1="-130"
                x2={RADIUS}
                y2="130"
                stroke="rgba(168, 85, 247, 0.3)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <line
                x1={0}
                y1={0}
                x2={RADIUS}
                y2={tanY}
                stroke="#a855f7"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx={RADIUS} cy={tanY} r="4" fill="#a855f7" />
            </>
          )}

          {/* Point P on Unit Circle */}
          <circle
            cx={px}
            cy={py}
            r="8"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="2.5"
            className="unit-circle-point graph-interactive-point"
          />

          {/* Coordinate label */}
          <text
            x={px + (cos >= 0 ? 12 : -80)}
            y={py + (sin >= 0 ? -12 : 24)}
            fill="#f8fafc"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
            className="point-label"
          >
            P({cos.toFixed(2)}, {sin.toFixed(2)})
          </text>
        </svg>

        <p className="canvas-hint">
          {isTr
            ? '💡 İpucu: Çember üzerinde farenizi tıklayıp sürükleyerek açıyı doğrudan döndürebilirsiniz.'
            : '💡 Hint: Click and drag around the circle to interactively rotate the angle vector.'}
        </p>
      </div>

      {/* Angle Slider Controls */}
      <div className="angle-control-group">
        <div className="control-label-row">
          <label htmlFor="angle-slider" className="control-label">
            {isTr ? 'Açı Değeri (θ):' : 'Angle Value (θ):'}
          </label>
          <span className="angle-value-badge" id="angle-display">
            {mode === 'degrees'
              ? `${thetaDegrees.toFixed(1)}° (${(thetaRadians / Math.PI).toFixed(2)}π rad)`
              : `${(thetaRadians / Math.PI).toFixed(2)}π rad (${thetaDegrees.toFixed(1)}°)`}
          </span>
        </div>
        <input
          id="angle-slider"
          type="range"
          min="0"
          max={mode === 'degrees' ? '360' : (2 * Math.PI).toString()}
          step={mode === 'degrees' ? '1' : '0.01'}
          value={mode === 'degrees' ? thetaDegrees : thetaRadians}
          onChange={handleSliderChange}
          className="angle-slider-input"
          aria-label={isTr ? 'Açı sürgüsü' : 'Angle slider'}
          aria-valuemin={0}
          aria-valuemax={mode === 'degrees' ? 360 : 6.28}
          aria-valuenow={mode === 'degrees' ? Math.round(thetaDegrees) : Number(thetaRadians.toFixed(2))}
          aria-valuetext={
            mode === 'degrees'
              ? `${Math.round(thetaDegrees)} derece`
              : `${thetaRadians.toFixed(2)} radyan`
          }
        />
      </div>

      {/* Special Angle Presets */}
      <div className="presets-group">
        <span className="presets-label">
          {isTr ? 'Özel Açı Seçicileri:' : 'Special Angle Presets:'}
        </span>
        <div className="presets-buttons" role="group" aria-label={isTr ? 'Özel açılar' : 'Special angles'}>
          {SPECIAL_ANGLES.map((preset) => {
            const isMatch = Math.abs(state.thetaRadians - preset.radians) < 0.02;
            const label = isTr ? preset.labelTr : preset.labelEn;
            return (
              <button
                key={preset.radians}
                type="button"
                className={`preset-btn ${isMatch ? 'active' : ''}`}
                onClick={() => handlePresetClick(preset)}
                aria-pressed={isMatch}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="trig-metrics-grid">
        <div className="trig-metric-card cos-card">
          <div className="metric-header">
            <span className="metric-indicator cos-indicator" />
            <span className="metric-name">cos(θ)</span>
          </div>
          <div className="metric-value">{cos.toFixed(4)}</div>
          <div className="metric-sub">{isTr ? 'Yatay izdüşüm (x)' : 'Horizontal projection (x)'}</div>
        </div>

        <div className="trig-metric-card sin-card">
          <div className="metric-header">
            <span className="metric-indicator sin-indicator" />
            <span className="metric-name">sin(θ)</span>
          </div>
          <div className="metric-value">{sin.toFixed(4)}</div>
          <div className="metric-sub">{isTr ? 'Düşey izdüşüm (y)' : 'Vertical projection (y)'}</div>
        </div>

        <div className="trig-metric-card tan-card">
          <div className="metric-header">
            <span className="metric-indicator tan-indicator" />
            <span className="metric-name">tan(θ)</span>
          </div>
          <div className="metric-value">
            {isTanDefined && tan !== null ? (
              tan.toFixed(4)
            ) : (
              <span className="tan-undefined">{isTr ? 'Tanımsız' : 'Undefined'}</span>
            )}
          </div>
          <div className="metric-sub">
            {isTanDefined ? 'sin(θ) / cos(θ)' : (isTr ? 'Asimptot (cos θ = 0)' : 'Asymptote (cos θ = 0)')}
          </div>
        </div>

        <div className="trig-metric-card identity-card">
          <div className="metric-header">
            <span className="metric-indicator id-indicator" />
            <span className="metric-name">cos²θ + sin²θ</span>
          </div>
          <div className="metric-value highlight">{pythagoreanSum.toFixed(4)}</div>
          <div className="metric-sub">{isTr ? `Bölge: ${quadrant}. Bölge` : `Quadrant: Q${quadrant}`}</div>
        </div>
      </div>

      {/* Screen Reader Table */}
      <div className="sr-only">
        <table>
          <caption>{isTr ? 'Trigonometrik Değerler Tablosu' : 'Trigonometric Values Table'}</caption>
          <thead>
            <tr>
              <th>{isTr ? 'Açı (rad)' : 'Angle (rad)'}</th>
              <th>{isTr ? 'Açı (°)' : 'Angle (°)'}</th>
              <th>cos(θ)</th>
              <th>sin(θ)</th>
              <th>tan(θ)</th>
              <th>cos²θ + sin²θ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{thetaRadians.toFixed(4)}</td>
              <td>{thetaDegrees.toFixed(1)}</td>
              <td>{cos.toFixed(4)}</td>
              <td>{sin.toFixed(4)}</td>
              <td>{isTanDefined && tan !== null ? tan.toFixed(4) : 'Tanımsız'}</td>
              <td>{pythagoreanSum.toFixed(4)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
