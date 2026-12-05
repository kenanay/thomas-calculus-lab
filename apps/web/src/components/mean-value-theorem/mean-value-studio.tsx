'use client';

import React, { useState, useMemo } from 'react';
import type { MVTModelId } from '@calculus/math-core';
import {
  evaluateMeanValueTheorem,
  getMVTModelMeta,
  MVT_MODELS,
} from '@calculus/math-core';

type MeanValueStudioProps = Readonly<{
  locale: string;
}>;

const PLOT_WIDTH = 580;
const PLOT_HEIGHT = 400;
const MARGIN = { top: 30, right: 35, bottom: 45, left: 65 };

export function MeanValueStudio({ locale }: MeanValueStudioProps) {
  const isTr = locale === 'tr';

  const [modelId, setModelId] = useState<MVTModelId>('parabola');
  const meta = getMVTModelMeta(modelId);

  const [intervalA, setIntervalA] = useState<number>(meta.defaultA);
  const [intervalB, setIntervalB] = useState<number>(meta.defaultB);
  const [showSecant, setShowSecant] = useState<boolean>(true);
  const [showTangents, setShowTangents] = useState<boolean>(true);

  const handleModelChange = (newId: MVTModelId) => {
    setModelId(newId);
    const newMeta = getMVTModelMeta(newId);
    setIntervalA(newMeta.defaultA);
    setIntervalB(newMeta.defaultB);
  };

  const handleReset = () => {
    setIntervalA(meta.defaultA);
    setIntervalB(meta.defaultB);
  };

  // Math evaluation
  const evalResult = useMemo(() => {
    return evaluateMeanValueTheorem(modelId, intervalA, intervalB);
  }, [modelId, intervalA, intervalB]);

  const currentEval = evalResult.ok ? evalResult.value : null;

  // SVG coordinate scales
  const { xScale, yScale, plotXMin, plotXMax, plotYMin, plotYMax } = useMemo(() => {
    const padX = Math.max((intervalB - intervalA) * 0.15, 0.3);
    const pXMin = intervalA - padX;
    const pXMax = intervalB + padX;

    const sampleYValues: number[] = [];
    if (currentEval) {
      for (const pt of currentEval.curvePoints) {
        if (Number.isFinite(pt.y)) sampleYValues.push(pt.y);
      }
      sampleYValues.push(currentEval.fOfA, currentEval.fOfB);
      for (const pt of currentEval.interiorPointsC) {
        sampleYValues.push(pt.fOfC);
      }
    } else {
      sampleYValues.push(0, 1);
    }

    let pYMin = Math.min(...sampleYValues);
    let pYMax = Math.max(...sampleYValues);

    const padY = Math.max((pYMax - pYMin) * 0.2, 0.5);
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

  // Curve path
  const curvePathD = useMemo(() => {
    if (!currentEval || currentEval.curvePoints.length === 0) return '';
    return currentEval.curvePoints
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xScale(pt.x).toFixed(1)} ${yScale(pt.y).toFixed(1)}`)
      .join(' ');
  }, [currentEval, xScale, yScale]);

  // Grid ticks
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
      aria-labelledby="mean-value-studio-title"
    >
      <header className="studio-header">
        <div>
          <span className="source-tag">THOMAS’ CALCULUS 13E §4.2 (s. 232–241)</span>
          <h2 id="mean-value-studio-title" className="studio-title">
            {isTr
              ? 'Ortalama Değer Teoremi (MVT) & Rolle Stüdyosu'
              : 'Mean Value Theorem (MVT) & Rolle Studio'}
          </h2>
          <p className="studio-desc">
            {isTr
              ? 'Kapalı ve sınırlı [a, b] aralığında sürekli, açık (a, b)\'de türevlenebilir eğrilerde sekant kirişinin eğimine (m_sekant) eşit eğimli paralel teğetlerin varlığını keşfedin. Rolle Teoremi (m_sekant = 0), çoklu paralel teğetler ve hız koridoru radarlarının matematiksel kanıtını inceleyin.'
              : 'Investigate parallel tangents matching the secant chord slope (m_secant) on closed, bounded intervals. Explore Rolle’s Theorem (m_secant = 0), multiple parallel tangents, and the rigorous mathematical justification of average speed enforcement radars.'}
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
        {MVT_MODELS.map((m) => {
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
            <label htmlFor="mvt-interval-a-slider" className="control-label">
              <span>{isTr ? 'Sol Uç Nokta a' : 'Left Endpoint a'}:</span>
              <strong>{intervalA.toFixed(2)}</strong>
            </label>
            <input
              id="mvt-interval-a-slider"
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
            <label htmlFor="mvt-interval-b-slider" className="control-label">
              <span>{isTr ? 'Sağ Uç Nokta b' : 'Right Endpoint b'}:</span>
              <strong>{intervalB.toFixed(2)}</strong>
            </label>
            <input
              id="mvt-interval-b-slider"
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
                checked={showSecant}
                onChange={(e) => setShowSecant(e.target.checked)}
              />
              <span>{isTr ? 'Sekant Kirişini Göster' : 'Show Secant Line'}</span>
            </label>

            <label className="toggle-label">
              <input
                type="checkbox"
                checked={showTangents}
                onChange={(e) => setShowTangents(e.target.checked)}
              />
              <span>{isTr ? 'Paralel Teğet(ler)i Göster' : 'Show Parallel Tangent(s)'}</span>
            </label>
          </div>

          {/* MVT Status Badge */}
          {currentEval && (
            <div className="evt-status-card" role="status">
              <div className="evt-badge">
                <span className={`evt-dot ${currentEval.mvtApplies ? '' : 'error'}`} />
                <strong>
                  {currentEval.isRolleCondition
                    ? isTr ? 'Teorem 3: Rolle Teoremi Geçerli' : 'Theorem 3: Rolle\'s Theorem Applies'
                    : currentEval.mvtApplies
                      ? isTr ? 'Teorem 4: MVT Garantisi Geçerli' : 'Theorem 4: MVT Applies'
                      : isTr ? 'MVT Hipotezi Bozuldu' : 'MVT Hypotheses Violated'}
                </strong>
              </div>
              <p className="evt-desc">
                {currentEval.isRolleCondition
                  ? isTr
                    ? `f(a) = f(b) = ${currentEval.fOfA.toFixed(2)} olduğundan sekant eğimi sıfırdır. En az bir noktada f'(c) = 0 yatay teğeti mevcuttur.`
                    : `Since f(a) = f(b) = ${currentEval.fOfA.toFixed(2)}, secant slope is 0. Horizontal tangent f'(c) = 0 guaranteed.`
                  : currentEval.mvtApplies
                    ? isTr
                      ? `[${intervalA.toFixed(2)}, ${intervalB.toFixed(2)}] üzerinde f sürekli ve (a, b)'de türevlenebilirdir. En az bir c noktasında f'(c) = m_sekant sağlanır.`
                      : `f is continuous on [${intervalA.toFixed(2)}, ${intervalB.toFixed(2)}] and differentiable on (a, b). Tangent parallel to secant chord guaranteed.`
                    : isTr
                      ? `Fonksiyon aralık içinde türevlenemez (köşe noktası x = 0). Paralel teğet garantisi çöker.`
                      : `Function is non-differentiable in the interior (corner at x = 0). Parallel tangent guarantee fails.`}
              </p>
            </div>
          )}

          {/* Metrics summary */}
          {currentEval && (
            <div className="extrema-summary-row">
              <div className="summary-card max-card">
                <span className="card-tag">{isTr ? 'SEKANT KİRİŞ EĞİMİ' : 'SECANT CHORD SLOPE'}</span>
                <span className="card-value">{currentEval.secantSlope.toFixed(4)}</span>
                <span className="card-coord">
                  {`Δy / Δx = (${currentEval.fOfB.toFixed(2)} - ${currentEval.fOfA.toFixed(2)}) / (${intervalB.toFixed(2)} - ${intervalA.toFixed(2)})`}
                </span>
              </div>

              <div className="summary-card min-card">
                <span className="card-tag">{isTr ? 'PARALEL TEĞET NOKTALARI' : 'PARALLEL TANGENT POINTS'}</span>
                <span className="card-value">
                  {currentEval.interiorPointsC.length > 0
                    ? currentEval.interiorPointsC.map((p) => `c = ${p.c.toFixed(3)}`).join(', ')
                    : isTr ? 'Mevcut Değil' : 'None'}
                </span>
                <span className="card-coord">
                  {currentEval.interiorPointsC.length > 0
                    ? `f'(c) = ${currentEval.secantSlope.toFixed(4)}`
                    : isTr ? 'Türevlenemez' : 'Non-differentiable'}
                </span>
              </div>
            </div>
          )}

          {/* Speed Radar Real-World Callout */}
          <div className="speed-radar-callout">
            <span className="radar-icon">⚡</span>
            <div>
              <strong>{isTr ? 'Otoyol Hız Koridoru Radarı' : 'Highway Average Speed Camera'}</strong>
              <p>
                {isTr
                  ? `İki gişe arası ortalama hızınız ${Math.abs(currentEval?.secantSlope ?? 0).toFixed(1)} birim/zaman olarak ölçüldü. MVT gereği araç en az bir anda tam olarak bu anlık hıza ulaşmıştır.`
                  : `Average speed over [a, b] is ${Math.abs(currentEval?.secantSlope ?? 0).toFixed(1)} units/time. By MVT, the speedometer matched this exact speed at least once.`}
              </p>
            </div>
          </div>
        </section>

        {/* Visualizer Column */}
        <section
          className="studio-plot-column"
          aria-label={isTr ? 'MVT grafiği ve kiriş analizi' : 'MVT plot and secant chord analysis'}
        >
          {/* SVG Plot */}
          <div className="plot-svg-container">
            <svg
              viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
              className="studio-svg"
              role="img"
              aria-label={
                isTr
                  ? `[${intervalA}, ${intervalB}] aralığında ${meta.nameTr} MVT grafiği`
                  : `Plot of ${meta.nameEn} on [${intervalA}, ${intervalB}]`
              }
            >
              <defs>
                <linearGradient id="mvtDomainGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Shaded Interval [intervalA, intervalB] */}
              <rect
                x={xScale(intervalA)}
                y={MARGIN.top}
                width={Math.max(0, xScale(intervalB) - xScale(intervalA))}
                height={PLOT_HEIGHT - MARGIN.top - MARGIN.bottom}
                fill="url(#mvtDomainGradient)"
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

              {/* Secant Chord Line */}
              {showSecant && currentEval && (
                <g>
                  <line
                    x1={xScale(intervalA)}
                    y1={yScale(currentEval.fOfA)}
                    x2={xScale(intervalB)}
                    y2={yScale(currentEval.fOfB)}
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                    strokeDasharray="5 3"
                  />
                  <text
                    x={(xScale(intervalA) + xScale(intervalB)) / 2}
                    y={(yScale(currentEval.fOfA) + yScale(currentEval.fOfB)) / 2 - 12}
                    fill="#f59e0b"
                    fontSize="11"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    m_sekant = {currentEval.secantSlope.toFixed(2)}
                  </text>
                </g>
              )}

              {/* Parallel Tangent Line(s) */}
              {showTangents &&
                currentEval?.interiorPointsC.map((pt, idx) => {
                  const span = (intervalB - intervalA) * 0.45;
                  const x1 = pt.c - span;
                  const x2 = pt.c + span;
                  const y1 = pt.tangentLine.slope * x1 + pt.tangentLine.intercept;
                  const y2 = pt.tangentLine.slope * x2 + pt.tangentLine.intercept;

                  return (
                    <g key={`tangent-${idx}`}>
                      <line
                        x1={xScale(x1)}
                        y1={yScale(y1)}
                        x2={xScale(x2)}
                        y2={yScale(y2)}
                        stroke="#10b981"
                        strokeWidth="2.5"
                      />
                      {/* Tangent point on curve */}
                      <circle
                        cx={xScale(pt.c)}
                        cy={yScale(pt.fOfC)}
                        r="6"
                        fill="#10b981"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      {/* Drop line to x-axis */}
                      <line
                        x1={xScale(pt.c)}
                        y1={yScale(pt.fOfC)}
                        x2={xScale(pt.c)}
                        y2={yScale(0)}
                        stroke="#10b981"
                        strokeWidth="1.2"
                        strokeDasharray="3 2"
                        opacity="0.6"
                      />
                      <text
                        x={xScale(pt.c)}
                        y={yScale(pt.fOfC) - 12}
                        fill="#10b981"
                        fontSize="11"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        c = {pt.c.toFixed(2)} (f&apos; = m_sek)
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

              {/* Endpoints A and B */}
              {currentEval && (
                <g>
                  <circle
                    cx={xScale(intervalA)}
                    cy={yScale(currentEval.fOfA)}
                    r="6"
                    fill="#f59e0b"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={xScale(intervalA)}
                    y={yScale(currentEval.fOfA) > PLOT_HEIGHT / 2 ? yScale(currentEval.fOfA) - 12 : yScale(currentEval.fOfA) + 18}
                    fill="#f59e0b"
                    fontSize="11"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    A({intervalA.toFixed(1)}, {currentEval.fOfA.toFixed(1)})
                  </text>

                  <circle
                    cx={xScale(intervalB)}
                    cy={yScale(currentEval.fOfB)}
                    r="6"
                    fill="#f59e0b"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={xScale(intervalB)}
                    y={yScale(currentEval.fOfB) > PLOT_HEIGHT / 2 ? yScale(currentEval.fOfB) - 12 : yScale(currentEval.fOfB) + 18}
                    fill="#f59e0b"
                    fontSize="11"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    B({intervalB.toFixed(1)}, {currentEval.fOfB.toFixed(1)})
                  </text>
                </g>
              )}
            </svg>
          </div>

          <p className="explanation-paragraph">
            {isTr ? currentEval?.explanationTr : currentEval?.explanationEn}
          </p>
        </section>
      </div>
    </article>
  );
}
