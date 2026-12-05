'use client';

import React, { useState, useMemo } from 'react';
import type { RelatedRatesModelId } from '@calculus/math-core';
import {
  evaluateRelatedRate,
  RELATED_RATES_MODELS,
} from '@calculus/math-core';

type RelatedRatesStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 520;
const PLOT_HEIGHT = 360;

export function RelatedRatesStudio({ locale }: RelatedRatesStudioProps) {
  const isTr = locale === 'tr';
  const [modelId, setModelId] = useState<RelatedRatesModelId>('sliding-ladder');
  const meta = RELATED_RATES_MODELS[modelId];

  const [primaryVal, setPrimaryVal] = useState<number>(meta.defaultVal);
  const [primaryRate, setPrimaryRate] = useState<number>(meta.defaultRate);

  const [showVectors, setShowVectors] = useState<boolean>(true);
  const [showGuides, setShowGuides] = useState<boolean>(true);

  const handleModelChange = (id: RelatedRatesModelId) => {
    setModelId(id);
    const newMeta = RELATED_RATES_MODELS[id];
    setPrimaryVal(newMeta.defaultVal);
    setPrimaryRate(newMeta.defaultRate);
  };

  const evalResult = useMemo(() => {
    return evaluateRelatedRate(modelId, primaryVal, primaryRate);
  }, [modelId, primaryVal, primaryRate]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  return (
    <div className="viewing-studio-panel" aria-label={isTr ? 'İlişkili Hızlar Stüdyosu' : 'Related Rates Studio'}>
      {/* Model Selection Tabs */}
      <div
        role="tablist"
        aria-label={isTr ? 'İlişkili Hız Modelleri' : 'Related Rate Models'}
        className="studio-tab-bar"
      >
        {(Object.keys(RELATED_RATES_MODELS) as RelatedRatesModelId[]).map((id) => {
          const m = RELATED_RATES_MODELS[id];
          const isSelected = modelId === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={isSelected}
              className={`tab-btn ${isSelected ? 'active' : ''}`}
              onClick={() => handleModelChange(id)}
            >
              {isTr ? m.nameTr : m.nameEn}
            </button>
          );
        })}
      </div>

      <div className="studio-workspace-grid">
        {/* Left: Interactive Diagram / SVG Plot */}
        <div className="plot-container">
          <svg
            className="math-plot-svg"
            viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
            role="img"
            aria-label={
              isTr
                ? `${meta.nameTr} geometrik şeması ve anlık hız vektörleri`
                : `Geometric diagram of ${meta.nameEn} and instantaneous rate vectors`
            }
          >
            <rect width={PLOT_WIDTH} height={PLOT_HEIGHT} className="svg-bg" />

            {/* Model 1: Sliding Ladder */}
            {modelId === 'sliding-ladder' && currentEval && (
              <g className="ladder-diagram">
                {/* Wall & Floor */}
                <line x1={80} y1={40} x2={80} y2={300} stroke="#475569" strokeWidth={5} />
                <line x1={60} y1={300} x2={460} y2={300} stroke="#475569" strokeWidth={5} />

                {/* Wall Hatching */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <line
                    key={`wall-${i}`}
                    x1={60}
                    y1={60 + i * 30}
                    x2={80}
                    y2={80 + i * 30}
                    stroke="#94a3b8"
                    strokeWidth={1.5}
                  />
                ))}

                {/* Floor Hatching */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <line
                    key={`floor-${i}`}
                    x1={90 + i * 30}
                    y1={300}
                    x2={75 + i * 30}
                    y2={320}
                    stroke="#94a3b8"
                    strokeWidth={1.5}
                  />
                ))}

                {/* Scaled Coordinates: L = 10m -> 220px */}
                {(() => {
                  const scale = 22.0;
                  const xPx = 80 + currentEval.primaryVal * scale;
                  const yPx = 300 - currentEval.secondaryVal * scale;

                  return (
                    <>
                      {/* Guides */}
                      {showGuides && (
                        <>
                          <line
                            x1={80}
                            y1={300}
                            x2={xPx}
                            y2={300}
                            stroke="#0284c7"
                            strokeWidth={3}
                            strokeDasharray="4 4"
                          />
                          <line
                            x1={80}
                            y1={300}
                            x2={80}
                            y2={yPx}
                            stroke="#dc2626"
                            strokeWidth={3}
                            strokeDasharray="4 4"
                          />
                        </>
                      )}

                      {/* Ladder beam */}
                      <line
                        x1={80}
                        y1={yPx}
                        x2={xPx}
                        y2={300}
                        stroke="#f59e0b"
                        strokeWidth={7}
                        strokeLinecap="round"
                      />

                      {/* Ladder ends */}
                      <circle cx={80} cy={yPx} r={7} fill="#dc2626" />
                      <circle cx={xPx} cy={300} r={7} fill="#0284c7" />

                      {/* Dimension Labels */}
                      <text x={80 + (xPx - 80) / 2} y={325} className="point-label-text" textAnchor="middle">
                        x = {currentEval.primaryVal.toFixed(2)} m
                      </text>
                      <text x={45} y={yPx + (300 - yPx) / 2} className="point-label-text" textAnchor="middle">
                        y = {currentEval.secondaryVal.toFixed(2)} m
                      </text>
                      <text
                        x={(80 + xPx) / 2 + 15}
                        y={(yPx + 300) / 2 - 15}
                        className="point-label-text"
                        fill="#d97706"
                        fontWeight="bold"
                      >
                        L = 10 m
                      </text>

                      {/* Velocity Vectors */}
                      {showVectors && (
                        <>
                          {/* dx/dt arrow */}
                          <line
                            x1={xPx}
                            y1={300}
                            x2={xPx + 45}
                            y2={300}
                            stroke="#059669"
                            strokeWidth={4}
                            markerEnd="url(#arrow-green)"
                          />
                          <text x={xPx + 50} y={305} fill="#059669" fontWeight="bold" fontSize={13}>
                            dx/dt = +{currentEval.primaryRate.toFixed(2)} m/s
                          </text>

                          {/* dy/dt arrow */}
                          <line
                            x1={80}
                            y1={yPx}
                            x2={80}
                            y2={Math.min(300, yPx + Math.abs(currentEval.secondaryRate) * 35)}
                            stroke="#e11d48"
                            strokeWidth={4}
                          />
                          <text x={90} y={yPx + 20} fill="#e11d48" fontWeight="bold" fontSize={13}>
                            dy/dt = {currentEval.secondaryRate.toFixed(3)} m/s
                          </text>
                        </>
                      )}
                    </>
                  );
                })()}
              </g>
            )}

            {/* Model 2: Conical Tank */}
            {modelId === 'conical-tank' && currentEval && (
              <g className="conical-tank-diagram">
                {(() => {
                  const cx = 260;
                  const topY = 60;
                  const apexY = 310;
                  const topR = 150; // R = 2m in pixels
                  const hScale = (apexY - topY) / 4.0;
                  const waterHeightPx = currentEval.primaryVal * hScale;
                  const waterY = apexY - waterHeightPx;
                  const waterR = (topR * currentEval.primaryVal) / 4.0;

                  return (
                    <>
                      {/* Tank outline */}
                      <ellipse cx={cx} cy={topY} rx={topR} ry={25} fill="none" stroke="#64748b" strokeWidth={3} />
                      <line x1={cx - topR} y1={topY} x2={cx} y2={apexY} stroke="#64748b" strokeWidth={3} />
                      <line x1={cx + topR} y1={topY} x2={cx} y2={apexY} stroke="#64748b" strokeWidth={3} />

                      {/* Water Body (Polygon from apex to water surface) */}
                      <path
                        d={`M ${cx - waterR} ${waterY} L ${cx} ${apexY} L ${cx + waterR} ${waterY} Z`}
                        fill="rgba(14, 165, 233, 0.35)"
                        stroke="#0284c7"
                        strokeWidth={2}
                      />
                      {/* Water surface ellipse */}
                      <ellipse
                        cx={cx}
                        cy={waterY}
                        rx={waterR}
                        ry={Math.max(5, waterR * 0.18)}
                        fill="#38bdf8"
                        fillOpacity={0.6}
                        stroke="#0284c7"
                        strokeWidth={2}
                      />

                      {/* Depth Gauge */}
                      <line x1={cx} y1={waterY} x2={cx} y2={apexY} stroke="#0369a1" strokeWidth={2} strokeDasharray="3 3" />
                      <text x={cx + 10} y={(waterY + apexY) / 2} fill="#0369a1" fontWeight="bold" fontSize={13}>
                        h = {currentEval.primaryVal.toFixed(2)} m
                      </text>

                      {/* Radius Gauge */}
                      <line x1={cx} y1={waterY} x2={cx + waterR} y2={waterY} stroke="#059669" strokeWidth={2} />
                      <text x={cx + waterR / 2} y={waterY - 8} fill="#059669" fontSize={12} textAnchor="middle">
                        r = {(currentEval.primaryVal / 2).toFixed(2)} m
                      </text>

                      {/* Top Dimensions */}
                      <text x={cx} y={topY - 10} fill="#475569" fontSize={12} textAnchor="middle">
                        R = 2.0 m, H = 4.0 m
                      </text>

                      {/* Rates indicator */}
                      {showVectors && (
                        <>
                          <text x={cx - topR - 10} y={100} fill="#0284c7" fontWeight="bold" fontSize={13}>
                            dV/dt = +{currentEval.primaryRate.toFixed(2)} m³/dk
                          </text>
                          <line x1={cx - waterR - 20} y1={waterY + 15} x2={cx - waterR - 20} y2={waterY - 15} stroke="#059669" strokeWidth={3} />
                          <text x={cx - waterR - 25} y={waterY} fill="#059669" fontWeight="bold" fontSize={13} textAnchor="end">
                            dh/dt = +{currentEval.secondaryRate.toFixed(4)} m/dk
                          </text>
                        </>
                      )}
                    </>
                  );
                })()}
              </g>
            )}

            {/* Model 3: Expanding Circle */}
            {modelId === 'expanding-circle' && currentEval && (
              <g className="circle-diagram">
                {(() => {
                  const cx = 260;
                  const cy = 180;
                  const rPx = Math.min(140, currentEval.primaryVal * 7);

                  return (
                    <>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={rPx}
                        fill="rgba(16, 185, 129, 0.2)"
                        stroke="#059669"
                        strokeWidth={3}
                      />
                      <circle cx={cx} cy={cy} r={4} fill="#059669" />
                      <line x1={cx} y1={cy} x2={cx + rPx} y2={cy} stroke="#047857" strokeWidth={2.5} />
                      <text x={cx + rPx / 2} y={cy - 10} fill="#047857" fontWeight="bold" fontSize={13}>
                        r = {currentEval.primaryVal.toFixed(2)} cm
                      </text>
                      <text x={cx} y={cy + rPx / 2} fill="#065f46" fontWeight="bold" fontSize={14} textAnchor="middle">
                        A = {currentEval.secondaryVal.toFixed(1)} cm²
                      </text>

                      {showVectors && (
                        <>
                          <line x1={cx + rPx} y1={cy} x2={cx + rPx + 40} y2={cy} stroke="#2563eb" strokeWidth={4} />
                          <text x={cx + rPx + 45} y={cy + 5} fill="#2563eb" fontWeight="bold" fontSize={13}>
                            dr/dt = +{currentEval.primaryRate.toFixed(2)} cm/s
                          </text>
                          <text x={cx} y={320} fill="#059669" fontWeight="bold" fontSize={14} textAnchor="middle">
                            dA/dt = 2πr (dr/dt) = +{currentEval.secondaryRate.toFixed(2)} cm²/s
                          </text>
                        </>
                      )}
                    </>
                  );
                })()}
              </g>
            )}

            {/* Model 4: Radar Tracking */}
            {modelId === 'radar-tracking' && currentEval && (
              <g className="radar-diagram">
                {(() => {
                  const rX = 80;
                  const rY = 280;
                  const pX = 80 + Math.min(360, currentEval.primaryVal * 24);
                  const pY = 120; // 3km altitude

                  return (
                    <>
                      {/* Ground line */}
                      <line x1={40} y1={rY} x2={480} y2={rY} stroke="#64748b" strokeWidth={3} />
                      {/* Radar Dish */}
                      <circle cx={rX} cy={rY} r={8} fill="#4f46e5" />
                      <path d={`M ${rX - 15} ${rY - 15} Q ${rX} ${rY} ${rX + 15} ${rY - 15}`} stroke="#4f46e5" strokeWidth={4} fill="none" />
                      <text x={rX} y={rY + 25} fill="#4f46e5" fontWeight="bold" fontSize={12} textAnchor="middle">
                        Radar İstasyonu
                      </text>

                      {/* Altitude line */}
                      <line x1={pX} y1={pY} x2={pX} y2={rY} stroke="#94a3b8" strokeWidth={2} strokeDasharray="4 4" />
                      <text x={pX + 10} y={(pY + rY) / 2} fill="#64748b" fontSize={12}>
                        h = 3.0 km
                      </text>

                      {/* Slant line (s) */}
                      <line x1={rX} y1={rY} x2={pX} y2={pY} stroke="#ea580c" strokeWidth={3} />
                      <text x={(rX + pX) / 2 - 15} y={(rY + pY) / 2 - 10} fill="#ea580c" fontWeight="bold" fontSize={13}>
                        s = {currentEval.secondaryVal.toFixed(2)} km
                      </text>

                      {/* Airplane icon / marker */}
                      <polygon points={`${pX},${pY - 6} ${pX + 16},${pY} ${pX},${pY + 6}`} fill="#0284c7" />
                      <text x={pX} y={pY - 12} fill="#0284c7" fontWeight="bold" fontSize={13}>
                        Uçak (v = {currentEval.primaryRate.toFixed(0)} km/h)
                      </text>

                      {showVectors && (
                        <text x={260} y={320} fill="#ea580c" fontWeight="bold" fontSize={13} textAnchor="middle">
                          ds/dt = (x/s) v = +{currentEval.secondaryRate.toFixed(2)} km/h
                        </text>
                      )}
                    </>
                  );
                })()}
              </g>
            )}

            {/* Model 5: Spherical Balloon */}
            {modelId === 'spherical-balloon' && currentEval && (
              <g className="balloon-diagram">
                {(() => {
                  const cx = 260;
                  const cy = 180;
                  const rPx = Math.min(130, currentEval.primaryVal * 5.5);

                  return (
                    <>
                      <defs>
                        <radialGradient id="balloon-grad" cx="35%" cy="35%" r="65%">
                          <stop offset="0%" stopColor="#ec4899" />
                          <stop offset="70%" stopColor="#be185d" />
                          <stop offset="100%" stopColor="#831843" />
                        </radialGradient>
                      </defs>
                      <circle cx={cx} cy={cy} r={rPx} fill="url(#balloon-grad)" />
                      <line x1={cx} y1={cy} x2={cx + rPx} y2={cy} stroke="#ffffff" strokeWidth={2.5} />
                      <text x={cx + rPx / 2} y={cy - 8} fill="#ffffff" fontWeight="bold" fontSize={13}>
                        r = {currentEval.primaryVal.toFixed(1)} cm
                      </text>
                      <text x={cx} y={cy + 30} fill="#ffffff" fontWeight="bold" fontSize={14} textAnchor="middle">
                        V = {currentEval.secondaryVal.toFixed(0)} cm³
                      </text>

                      {showVectors && (
                        <text x={cx} y={330} fill="#be185d" fontWeight="bold" fontSize={14} textAnchor="middle">
                          dV/dt = 4πr² (dr/dt) = +{currentEval.secondaryRate.toFixed(2)} cm³/s
                        </text>
                      )}
                    </>
                  );
                })()}
              </g>
            )}
          </svg>
        </div>

        {/* Right: Controls & Real-time Metrics Panel */}
        <div className="controls-container">
          {/* Primary Value Slider */}
          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="primary-val-slider" className="control-label">
                {isTr ? meta.primaryLabelTr : meta.primaryLabelEn}:
              </label>
              <span className="slider-val">
                {primaryVal.toFixed(2)} {meta.primaryUnit}
              </span>
            </div>
            <input
              id="primary-val-slider"
              type="range"
              min={meta.minVal}
              max={meta.maxVal}
              step={meta.stepVal}
              value={primaryVal}
              onChange={(e) => setPrimaryVal(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          {/* Primary Rate Slider */}
          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="primary-rate-slider" className="control-label">
                {isTr ? meta.rateLabelTr : meta.rateLabelEn}:
              </label>
              <span className="slider-val">
                {primaryRate.toFixed(2)} {meta.rateUnit}
              </span>
            </div>
            <input
              id="primary-rate-slider"
              type="range"
              min={meta.minRate}
              max={meta.maxRate}
              step={meta.stepRate}
              value={primaryRate}
              onChange={(e) => setPrimaryRate(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          {/* Visual Toggles */}
          <div className="toggle-group" role="group" aria-label={isTr ? 'Görsel Katmanlar' : 'Visual Layers'}>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showVectors}
                onChange={(e) => setShowVectors(e.target.checked)}
              />
              <span>{isTr ? 'Hız Vektörleri' : 'Rate Vectors'}</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showGuides}
                onChange={(e) => setShowGuides(e.target.checked)}
              />
              <span>{isTr ? 'Geometrik Kılavuzlar' : 'Geometry Guides'}</span>
            </label>
          </div>

          {/* Real-time Metrics Cards */}
          {currentEval && (
            <div className="metrics-card-grid">
              <div className="metric-box">
                <span className="metric-title">
                  {isTr ? 'Anlık Geometri' : 'Current Dimensions'}
                </span>
                <div className="metric-field">
                  <span>{isTr ? meta.primaryLabelTr : meta.primaryLabelEn}:</span>
                  <strong>{currentEval.primaryVal.toFixed(2)} {meta.primaryUnit}</strong>
                </div>
                <div className="metric-field">
                  <span>{isTr ? meta.secondaryLabelTr : meta.secondaryLabelEn}:</span>
                  <strong>{currentEval.secondaryVal.toFixed(3)} {meta.secondaryUnit}</strong>
                </div>
                <div className="metric-field equation-field">
                  <code>{currentEval.equationLatex}</code>
                </div>
              </div>

              <div className="metric-box">
                <span className="metric-title">
                  {isTr ? 'İlişkili Türev Oranı' : 'Coupled Derivative Rate'}
                </span>
                <div className="metric-field">
                  <span>{isTr ? meta.resultRateLabelTr : meta.resultRateLabelEn}:</span>
                  <strong className="f-slope-val">
                    {currentEval.isSingular
                      ? '-∞ (TEKİLLİK)'
                      : `${currentEval.secondaryRate.toFixed(4)} ${meta.resultRateUnit}`}
                  </strong>
                </div>
                <div className="metric-field equation-field">
                  <code>{currentEval.rateEquationLatex}</code>
                </div>
              </div>
            </div>
          )}

          {currentEval && (
            <p className="studio-live-expl">
              {isTr ? currentEval.explanationTr : currentEval.explanationEn}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
