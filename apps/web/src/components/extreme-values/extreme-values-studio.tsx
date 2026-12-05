'use client';

import React, { useState, useMemo } from 'react';
import type { ExtremeValueModelId } from '@calculus/math-core';
import {
  evaluateExtremeValues,
  EXTREME_VALUE_MODELS,
  getExtremeValueModelMeta,
} from '@calculus/math-core';

type ExtremeValuesStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 580;
const PLOT_HEIGHT = 400;
const MARGIN = { top: 30, right: 35, bottom: 45, left: 65 };

export function ExtremeValuesStudio({ locale }: ExtremeValuesStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<ExtremeValueModelId>('cubic-polynomial');
  const meta = getExtremeValueModelMeta(modelId);

  const [intervalA, setIntervalA] = useState<number>(meta.defaultA);
  const [intervalB, setIntervalB] = useState<number>(meta.defaultB);
  const [showTangentSegments, setShowTangentSegments] = useState<boolean>(true);

  const handleModelChange = (newId: ExtremeValueModelId) => {
    setModelId(newId);
    const newMeta = getExtremeValueModelMeta(newId);
    setIntervalA(newMeta.defaultA);
    setIntervalB(newMeta.defaultB);
  };

  const handleReset = () => {
    setIntervalA(meta.defaultA);
    setIntervalB(meta.defaultB);
  };

  // Math evaluation
  const evalResult = useMemo(() => {
    return evaluateExtremeValues(modelId, intervalA, intervalB);
  }, [modelId, intervalA, intervalB]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // SVG coordinate scales
  const { xScale, yScale, plotXMin, plotXMax, plotYMin, plotYMax } = useMemo(() => {
    const padX = Math.max((intervalB - intervalA) * 0.12, 0.2);
    const pXMin = intervalA - padX;
    const pXMax = intervalB + padX;

    const sampleYValues: number[] = [];
    if (currentEval) {
      for (const pt of currentEval.curvePoints) {
        if (Number.isFinite(pt.y)) sampleYValues.push(pt.y);
      }
      for (const cand of currentEval.candidates) {
        if (Number.isFinite(cand.y)) sampleYValues.push(cand.y);
      }
    } else {
      sampleYValues.push(0, 1);
    }

    let pYMin = Math.min(...sampleYValues);
    let pYMax = Math.max(...sampleYValues);

    const padY = Math.max((pYMax - pYMin) * 0.18, 0.4);
    pYMin -= padY;
    pYMax += padY;

    const innerWidth = PLOT_WIDTH - MARGIN.left - MARGIN.right;
    const innerHeight = PLOT_HEIGHT - MARGIN.top - MARGIN.bottom;

    const toSvgX = (x: number) =>
      MARGIN.left + ((x - pXMin) / (pXMax - pXMin)) * innerWidth;

    const toSvgY = (y: number) =>
      MARGIN.top + innerHeight - ((y - pYMin) / (pYMax - pYMin)) * innerHeight;

    return {
      xScale: toSvgX,
      yScale: toSvgY,
      plotXMin: pXMin,
      plotXMax: pXMax,
      plotYMin: pYMin,
      plotYMax: pYMax,
    };
  }, [currentEval, intervalA, intervalB]);

  // Curve SVG path
  const curvePathD = useMemo(() => {
    if (!currentEval || currentEval.curvePoints.length === 0) return '';
    return currentEval.curvePoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, xScale, yScale]);

  // Grid tick marks
  const xTicks = useMemo(() => {
    const ticks: number[] = [];
    const count = 6;
    const step = (plotXMax - plotXMin) / count;
    for (let i = 0; i <= count; i++) {
      ticks.push(plotXMin + i * step);
    }
    return ticks;
  }, [plotXMin, plotXMax]);

  const yTicks = useMemo(() => {
    const ticks: number[] = [];
    const count = 5;
    const step = (plotYMax - plotYMin) / count;
    for (let i = 0; i <= count; i++) {
      ticks.push(plotYMin + i * step);
    }
    return ticks;
  }, [plotYMin, plotYMax]);

  return (
    <article
      className="viewing-studio-panel"
      aria-labelledby="extreme-values-studio-title"
    >
      <header className="studio-header">
        <div>
          <span className="source-tag">THOMAS’ CALCULUS 13E §4.1 (s. 223–231)</span>
          <h2 id="extreme-values-studio-title" className="studio-title">
            {isTr
              ? 'Fonksiyonların Ekstremum Değerleri & Thomas 3-Adım Stüdyosu'
              : 'Extreme Values of Functions & Thomas 3-Step Studio'}
          </h2>
          <p className="studio-desc">
            {isTr
              ? 'Kapalı ve sınırlı [a, b] aralığında sürekli fonksiyonların mutlak (global) ve yerel ekstremum değerlerini keşfedin. Fermat Teoremi (f\'(c)=0), türevin tanımlı olmadığı sivri uçlar (cusp/corner) ve uç nokta adaylarını Thomas 3-adım prosedürüyle karşılaştırın.'
              : 'Explore absolute (global) and local extrema on a closed, bounded interval [a, b]. Test Fermat’s Theorem (f\'(c)=0), non-differentiable cusps/corners, and boundary endpoints using the canonical Thomas 3-step candidate procedure.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="reset-btn"
        >
          {isTr ? 'Aralığı Sıfırla' : 'Reset Interval'}
        </button>
      </header>

      {/* Model Selection Tabs */}
      <nav
        className="model-selection-bar"
        aria-label={isTr ? 'Fonksiyon modelleri' : 'Function models'}
      >
        {EXTREME_VALUE_MODELS.map((m) => {
          const isSelected = m.id === modelId;
          return (
            <button
              key={m.id}
              type="button"
              className={`model-btn ${isSelected ? 'active' : ''}`}
              onClick={() => handleModelChange(m.id)}
              aria-pressed={isSelected}
            >
              <span className="model-btn-name">{isTr ? m.nameTr : m.nameEn}</span>
              <span className="model-btn-formula">{`$${m.formulaLatex}$`}</span>
            </button>
          );
        })}
      </nav>

      <div className="studio-main-grid">
        {/* Controls Column */}
        <section
          className="studio-controls-column"
          aria-label={isTr ? 'Parametre kontrolleri' : 'Parameter controls'}
        >
          {/* Interval [a, b] Sliders */}
          <div className="control-group">
            <label htmlFor="interval-a-slider" className="control-label">
              <span>{isTr ? 'Sol Uç Nokta a' : 'Left Endpoint a'}:</span>
              <strong>{intervalA.toFixed(2)}</strong>
            </label>
            <input
              id="interval-a-slider"
              type="range"
              min={meta.allowedMinA}
              max={intervalB - 0.2}
              step={meta.step}
              value={intervalA}
              onChange={(e) => setIntervalA(parseFloat(e.target.value))}
              className="studio-slider"
            />
            <span className="control-hint">
              {isTr
                ? `Aralık: [${meta.allowedMinA}, ${(intervalB - 0.2).toFixed(1)}]`
                : `Range: [${meta.allowedMinA}, ${(intervalB - 0.2).toFixed(1)}]`}
            </span>
          </div>

          <div className="control-group">
            <label htmlFor="interval-b-slider" className="control-label">
              <span>{isTr ? 'Sağ Uç Nokta b' : 'Right Endpoint b'}:</span>
              <strong>{intervalB.toFixed(2)}</strong>
            </label>
            <input
              id="interval-b-slider"
              type="range"
              min={intervalA + 0.2}
              max={meta.allowedMaxB}
              step={meta.step}
              value={intervalB}
              onChange={(e) => setIntervalB(parseFloat(e.target.value))}
              className="studio-slider"
            />
            <span className="control-hint">
              {isTr
                ? `Aralık: [${(intervalA + 0.2).toFixed(1)}, ${meta.allowedMaxB}]`
                : `Range: [${(intervalA + 0.2).toFixed(1)}, ${meta.allowedMaxB}]`}
            </span>
          </div>

          <div className="control-toggles">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={showTangentSegments}
                onChange={(e) => setShowTangentSegments(e.target.checked)}
              />
              <span>{isTr ? 'Yatay Teğetleri Göster (f\'=0)' : 'Show Horizontal Tangents (f\'=0)'}</span>
            </label>
          </div>

          {/* EVT Status Badge */}
          {currentEval && (
            <div className="evt-status-card" role="status">
              <div className="evt-badge">
                <span className="evt-dot" />
                <strong>{isTr ? 'Teorem 1: EVT Garantisi' : 'Theorem 1: EVT Guarantee'}</strong>
              </div>
              <p className="evt-desc">
                {isTr
                  ? `[${intervalA.toFixed(1)}, ${intervalB.toFixed(1)}] kapalı ve sınırlı aralığında fonksiyon süreklidir. Mutlak Maksimum ve Mutlak Minimum değerlerinin varlığı garanti altındadır.`
                  : `f is continuous on the closed, bounded interval [${intervalA.toFixed(1)}, ${intervalB.toFixed(1)}]. The existence of both Absolute Maximum and Absolute Minimum is guaranteed.`}
              </p>
            </div>
          )}

          {/* Quick Summary Cards */}
          {currentEval && (
            <div className="extrema-summary-row">
              <div className="summary-card max-card">
                <span className="card-tag">{isTr ? 'MUTLAK MAKSİMUM' : 'ABSOLUTE MAXIMUM'}</span>
                <span className="card-value">{currentEval.absoluteMax.y.toFixed(4)}</span>
                <span className="card-coord">
                  {`x = ${currentEval.absoluteMax.x.toFixed(2)} (${
                    currentEval.absoluteMax.type === 'left-endpoint'
                      ? isTr ? 'Sol Uç' : 'Left Endpoint'
                      : currentEval.absoluteMax.type === 'right-endpoint'
                        ? isTr ? 'Sağ Uç' : 'Right Endpoint'
                        : isTr ? 'Kritik Nokta' : 'Critical Point'
                  })`}
                </span>
              </div>

              <div className="summary-card min-card">
                <span className="card-tag">{isTr ? 'MUTLAK MİNİMUM' : 'ABSOLUTE MINIMUM'}</span>
                <span className="card-value">{currentEval.absoluteMin.y.toFixed(4)}</span>
                <span className="card-coord">
                  {`x = ${currentEval.absoluteMin.x.toFixed(2)} (${
                    currentEval.absoluteMin.type === 'left-endpoint'
                      ? isTr ? 'Sol Uç' : 'Left Endpoint'
                      : currentEval.absoluteMin.type === 'right-endpoint'
                        ? isTr ? 'Sağ Uç' : 'Right Endpoint'
                        : isTr ? 'Kritik Nokta' : 'Critical Point'
                  })`}
                </span>
              </div>
            </div>
          )}
        </section>

        {/* Visualizer Column */}
        <section
          className="studio-plot-column"
          aria-label={isTr ? 'Ekstremum grafiği ve aday tablosu' : 'Extrema plot and candidate table'}
        >
          {/* SVG Plot */}
          <div className="plot-svg-container">
            <svg
              viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
              className="studio-svg"
              role="img"
              aria-label={
                isTr
                  ? `[${intervalA}, ${intervalB}] aralığında ${meta.nameTr} fonksiyon grafiği`
                  : `Plot of ${meta.nameEn} on [${intervalA}, ${intervalB}]`
              }
            >
              <defs>
                <linearGradient id="domainGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Shaded Domain Region [intervalA, intervalB] */}
              <rect
                x={xScale(intervalA)}
                y={MARGIN.top}
                width={Math.max(0, xScale(intervalB) - xScale(intervalA))}
                height={PLOT_HEIGHT - MARGIN.top - MARGIN.bottom}
                fill="url(#domainGradient)"
                stroke="#38bdf8"
                strokeWidth="1"
                strokeDasharray="4 3"
                opacity="0.6"
              />

              {/* Grid Lines */}
              {xTicks.map((val, idx) => {
                const sx = xScale(val);
                return (
                  <g key={`xtick-${idx}`}>
                    <line
                      x1={sx}
                      y1={MARGIN.top}
                      x2={sx}
                      y2={PLOT_HEIGHT - MARGIN.bottom}
                      stroke="var(--line-subtle, rgba(255,255,255,0.07))"
                      strokeWidth="1"
                    />
                    <text
                      x={sx}
                      y={PLOT_HEIGHT - MARGIN.bottom + 18}
                      fill="var(--text-muted, #94a3b8)"
                      fontSize="11"
                      textAnchor="middle"
                    >
                      {val.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {yTicks.map((val, idx) => {
                const sy = yScale(val);
                return (
                  <g key={`ytick-${idx}`}>
                    <line
                      x1={MARGIN.left}
                      y1={sy}
                      x2={PLOT_WIDTH - MARGIN.right}
                      y2={sy}
                      stroke="var(--line-subtle, rgba(255,255,255,0.07))"
                      strokeWidth="1"
                    />
                    <text
                      x={MARGIN.left - 8}
                      y={sy + 4}
                      fill="var(--text-muted, #94a3b8)"
                      fontSize="11"
                      textAnchor="end"
                    >
                      {val.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Zero Axes */}
              {plotYMin <= 0 && 0 <= plotYMax && (
                <line
                  x1={MARGIN.left}
                  y1={yScale(0)}
                  x2={PLOT_WIDTH - MARGIN.right}
                  y2={yScale(0)}
                  stroke="var(--text-muted, #94a3b8)"
                  strokeWidth="1.2"
                  opacity="0.4"
                />
              )}
              {plotXMin <= 0 && 0 <= plotXMax && (
                <line
                  x1={xScale(0)}
                  y1={MARGIN.top}
                  x2={xScale(0)}
                  y2={PLOT_HEIGHT - MARGIN.bottom}
                  stroke="var(--text-muted, #94a3b8)"
                  strokeWidth="1.2"
                  opacity="0.4"
                />
              )}

              {/* Horizontal Tangent Segments at f'=0 */}
              {showTangentSegments &&
                currentEval?.candidates
                  .filter((c) => c.type === 'critical-zero')
                  .map((c, idx) => {
                    const cx = xScale(c.x);
                    const cy = yScale(c.y);
                    const halfWidth = 35;
                    return (
                      <g key={`tangent-${idx}`}>
                        <line
                          x1={cx - halfWidth}
                          y1={cy}
                          x2={cx + halfWidth}
                          y2={cy}
                          stroke="#ec4899"
                          strokeWidth="2"
                          strokeDasharray="3 2"
                        />
                        <text
                          x={cx}
                          y={cy - 8}
                          fill="#ec4899"
                          fontSize="10"
                          textAnchor="middle"
                        >
                          f&apos;(c) = 0
                        </text>
                      </g>
                    );
                  })}

              {/* Function Curve */}
              <path
                d={curvePathD}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Candidate Markers */}
              {currentEval?.candidates.map((c, idx) => {
                const cx = xScale(c.x);
                const cy = yScale(c.y);
                const isAbsMax = c.classification === 'absolute-max' || c.classification === 'both';
                const isAbsMin = c.classification === 'absolute-min' || c.classification === 'both';

                let fillColor = '#60a5fa'; // default endpoint
                if (c.type === 'critical-zero') fillColor = '#c084fc'; // critical zero
                if (c.type === 'critical-undefined') fillColor = '#fb7185'; // critical corner/cusp
                if (isAbsMax) fillColor = '#f59e0b';
                if (isAbsMin) fillColor = '#10b981';

                return (
                  <g key={`cand-marker-${idx}`}>
                    {/* Ring indicator for global extrema */}
                    {(isAbsMax || isAbsMin) && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="11"
                        fill="none"
                        stroke={fillColor}
                        strokeWidth="2.5"
                        strokeDasharray="3 2"
                      />
                    )}

                    {/* Point shape */}
                    {c.type === 'critical-undefined' ? (
                      // Diamond for cusp/corner
                      <polygon
                        points={`${cx},${cy - 6} ${cx + 6},${cy} ${cx},${cy + 6} ${cx - 6},${cy}`}
                        fill={fillColor}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    ) : (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="6"
                        fill={fillColor}
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                    )}

                    {/* Label */}
                    <text
                      x={cx}
                      y={cy > PLOT_HEIGHT / 2 ? cy - 14 : cy + 18}
                      fill={fillColor}
                      fontSize="11"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {isAbsMax
                        ? isTr ? 'MUTLAK MAKS' : 'ABS MAX'
                        : isAbsMin
                          ? isTr ? 'MUTLAK MİN' : 'ABS MIN'
                          : c.type === 'left-endpoint'
                            ? 'a'
                            : c.type === 'right-endpoint'
                              ? 'b'
                              : 'c'}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Thomas 3-Step Candidate Points Table */}
          <div className="table-responsive-wrapper">
            <h3 className="candidate-table-title">
              {isTr
                ? 'Thomas 3-Adım Ekstremum Adayları Değerlendirme Tablosu'
                : 'Thomas 3-Step Candidate Points Evaluation Table'}
            </h3>
            <table className="candidate-table" aria-label={isTr ? 'Ekstremum aday tablosu' : 'Candidate extrema table'}>
              <thead>
                <tr>
                  <th scope="col">{isTr ? 'Nokta Türü' : 'Point Type'}</th>
                  <th scope="col">x</th>
                  <th scope="col">f(x)</th>
                  <th scope="col">f&apos;(x)</th>
                  <th scope="col">{isTr ? 'Sınıflandırma' : 'Classification'}</th>
                </tr>
              </thead>
              <tbody>
                {currentEval?.candidates.map((cand, idx) => {
                  const typeLabel =
                    cand.type === 'left-endpoint'
                      ? isTr ? 'Sol Uç Nokta (x = a)' : 'Left Endpoint (x = a)'
                      : cand.type === 'right-endpoint'
                        ? isTr ? 'Sağ Uç Nokta (x = b)' : 'Right Endpoint (x = b)'
                        : cand.type === 'critical-zero'
                          ? isTr ? 'Kritik Nokta (f\'=0)' : 'Critical Point (f\'=0)'
                          : isTr ? 'Kritik Nokta (f\' Tanımsız)' : 'Critical Point (f\' Undefined)';

                  const classificationLabel =
                    cand.classification === 'absolute-max'
                      ? isTr ? 'Mutlak Maksimum' : 'Absolute Maximum'
                      : cand.classification === 'absolute-min'
                        ? isTr ? 'Mutlak Minimum' : 'Absolute Minimum'
                        : cand.classification === 'both'
                          ? isTr ? 'Mutlak Maks & Min (Sabit)' : 'Absolute Max & Min (Constant)'
                          : cand.classification === 'local-max'
                            ? isTr ? 'Yerel Maksimum' : 'Local Maximum'
                            : cand.classification === 'local-min'
                              ? isTr ? 'Yerel Minimum' : 'Local Minimum'
                              : isTr ? 'Uç Değer (Aday)' : 'Boundary Point';

                  const badgeClass =
                    cand.classification === 'absolute-max'
                      ? 'badge-max'
                      : cand.classification === 'absolute-min'
                        ? 'badge-min'
                        : cand.classification === 'local-max' || cand.classification === 'local-min'
                          ? 'badge-local'
                          : 'badge-endpoint';

                  return (
                    <tr key={`cand-row-${idx}`}>
                      <td>
                        <strong>{typeLabel}</strong>
                      </td>
                      <td>{cand.x.toFixed(3)}</td>
                      <td className="highlight-cell">{cand.y.toFixed(4)}</td>
                      <td>
                        {cand.derivative !== null
                          ? cand.derivative.toFixed(4)
                          : isTr ? 'Tanımsız' : 'Undefined'}
                      </td>
                      <td>
                        <span className={`table-badge ${badgeClass}`}>{classificationLabel}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="explanation-paragraph">
            {isTr ? currentEval?.explanationTr : currentEval?.explanationEn}
          </p>
        </section>
      </div>
    </article>
  );
}
