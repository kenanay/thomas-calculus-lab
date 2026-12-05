'use client';

import React, { useState } from 'react';
import { evaluateBoxConstrainedOptimization } from '@calculus/math-core';

type BridgeCardProps = Readonly<{
  locale: string;
}>;

const PLOT_W = 500;
const PLOT_H = 220;
const MARGIN = { top: 20, right: 25, bottom: 35, left: 45 };

export function ConstrainedOptimizationBridgeCard({ locale }: BridgeCardProps) {
  const isTr = locale === 'tr';

  const [boxMin, setBoxMin] = useState<number>(0.0);
  const [boxMax, setBoxMax] = useState<number>(2.0);

  const res = evaluateBoxConstrainedOptimization(boxMin, boxMax);
  const opt = res.ok
    ? res.value
    : {
        lossDescription: 'L(w) = (w - 2.5)^2 + 1',
        unconstrainedMin: { x: 2.5, y: 1.0 },
        boxMin,
        boxMax,
        constrainedMin: { x: 2.0, y: 1.25 },
        isAtBoundary: true,
        activeConstraint: 'upper-bound' as const,
        explanationTr: '',
        explanationEn: '',
      };

  // SVG coordinates for parabola L(w) on w in [-0.5, 4.5]
  const wMin = -0.5;
  const wMax = 4.5;
  const lossMin = 0.5;
  const lossMax = 6.0;

  const innerW = PLOT_W - MARGIN.left - MARGIN.right;
  const innerH = PLOT_H - MARGIN.top - MARGIN.bottom;

  const toSvgX = (w: number) => MARGIN.left + ((w - wMin) / (wMax - wMin)) * innerW;
  const toSvgY = (l: number) => MARGIN.top + innerH - ((l - lossMin) / (lossMax - lossMin)) * innerH;

  // Generate parabola path
  const parabolaPoints: string[] = [];
  const steps = 50;
  for (let i = 0; i <= steps; i++) {
    const w = wMin + (i * (wMax - wMin)) / steps;
    const l = Math.pow(w - 2.5, 2) + 1.0;
    const sx = toSvgX(w);
    const sy = toSvgY(l);
    parabolaPoints.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
  }
  const parabolaD = parabolaPoints.join(' ');

  const boxMinSvgX = toSvgX(boxMin);
  const boxMaxSvgX = toSvgX(boxMax);
  const constrainedSvgX = toSvgX(opt.constrainedMin.x);
  const constrainedSvgY = toSvgY(opt.constrainedMin.y);
  const unconstrainedSvgX = toSvgX(opt.unconstrainedMin.x);
  const unconstrainedSvgY = toSvgY(opt.unconstrainedMin.y);

  return (
    <article
      className="viewing-studio-panel ai-bridge-card"
      aria-labelledby="constrained-optimization-bridge-title"
    >
      <header className="card-header">
        <span className="source-tag">
          {isTr
            ? 'YAPAY ZEKÂ VE OPTİMİZASYON KÖPRÜSÜ · KUTU KISITLI MİNİMİZASYON'
            : 'AI & OPTIMIZATION BRIDGE · BOX-CONSTRAINED OPTIMIZATION'}
        </span>
        <h2 id="constrained-optimization-bridge-title" className="card-title">
          {isTr
            ? 'Kutu Kısıtlı Optimizasyon ve Sınırda Sıkışan Ekstremumlar (Active Constraints)'
            : 'Box-Constrained Optimization & Boundary-Pinned Extrema (Active Constraints)'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Makine öğreniminde hiperparametre arama aralıkları, ağırlık kırpma (weight clipping) veya destek vektör makinelerinde (SVM) parametreler genellikle kapalı bir [w_min, w_max] kutu kısıtına hapsedilir. Thomas 4.1 Teorem 1 (EVT) gereği çözüm her zaman mevcuttur; fakat küresel minimum kutunun dışındaysa optimum noktada gradyan sıfır DEĞİLDİR (aktif kısıt).'
            : 'In machine learning hyperparameter tuning, weight clipping, or Support Vector Machines (SVMs), weights are bounded within a box [w_min, w_max]. By Thomas 4.1 Theorem 1 (EVT), a solution is guaranteed. However, if the unconstrained minimum lies outside the box, the constrained optimum is pinned at the boundary with a NON-ZERO gradient (active constraint).'}
        </p>
      </header>

      <div className="bridge-content-grid">
        {/* Theory Section */}
        <section className="bridge-theory-section">
          <h3>
            {isTr
              ? '1. Neden Kısıtlı En İyilemede Uç Noktalar Kritik Öneme Sahiptir?'
              : '1. Why Boundary Endpoints are Critical in Constrained Optimization'}
          </h3>
          <p>
            {isTr ? (
              <>
                Kısıtsız optimizasyonda Fermat Teoremi gereği yerel ekstremumlar yalnızca gradyanın sıfır olduğu{' '}
                <code>{"∇L(w*) = 0"}</code> kritik noktalarında aranır. Oysa kapalı bir kutuda <code>{"w ∈ [w_min, w_max]"}</code>{' '}
                en iyi nokta çoğu kez sınırda (uç noktada) gerçekleşir. Bu durumda gradyan inişi sınırı aşamaz ve{' '}
                <strong>Karush-Kuhn-Tucker (KKT)</strong> koşulları gereği sınır kısıtı &ldquo;aktif&rdquo; hale gelir.
              </>
            ) : (
              <>
                In unconstrained optimization, Fermat’s Theorem dictates that local extrema only occur at critical points where{' '}
                <code>{"∇L(w*) = 0"}</code>. Under box constraints <code>{"w ∈ [w_min, w_max]"}</code>, the optimal feasible weight{' '}
                frequently hits the boundary. Gradient descent is projected back, and by the{' '}
                <strong>Karush-Kuhn-Tucker (KKT)</strong> conditions, the boundary constraint becomes active.
              </>
            )}
          </p>

          <div className="bridge-formula-box" aria-label="Box constrained optimization formula">
            <code>
              {isTr
                ? 'min L(w) = (w - 2.5)² + 1   kısıt: w_min ≤ w ≤ w_max'
                : 'min L(w) = (w - 2.5)² + 1   s.t. w_min ≤ w ≤ w_max'}
            </code>
          </div>

          <div className="bridge-metrics-list">
            <div className="bridge-metric-item">
              <span className="metric-label">
                {isTr ? 'Kısıtsız Minimum w*' : 'Unconstrained Minimum w*'}
              </span>
              <span className="metric-value">2.50 (L = 1.00, ∇L = 0)</span>
            </div>
            <div className="bridge-metric-item">
              <span className="metric-label">
                {isTr ? 'Kısıtlı Optimum w' : 'Constrained Optimum w'}
              </span>
              <span className="metric-value">
                {opt.constrainedMin.x.toFixed(2)} (L = {opt.constrainedMin.y.toFixed(2)})
              </span>
            </div>
            <div className="bridge-metric-item">
              <span className="metric-label">{isTr ? 'Durum' : 'Status'}</span>
              <span
                className={`metric-value ${
                  opt.isAtBoundary ? 'status-boundary' : 'status-interior'
                }`}
              >
                {opt.isAtBoundary
                  ? isTr
                    ? `Sınırda Aktif (${opt.activeConstraint === 'upper-bound' ? 'Üst Sınır' : 'Alt Sınır'})`
                    : `Active Boundary (${opt.activeConstraint})`
                  : isTr
                    ? 'İç Nokta (∇L = 0)'
                    : 'Interior Critical Point (∇L = 0)'}
              </span>
            </div>
          </div>
        </section>

        {/* Interactive Simulation Section */}
        <section className="bridge-sim-section">
          <h3>
            {isTr
              ? '2. İnteraktif Kutu Kısıtı Deneyi'
              : '2. Interactive Box Constraint Experiment'}
          </h3>

          <div className="bridge-controls-bar">
            <div className="control-group">
              <label htmlFor="box-min-slider" className="control-label">
                <span>{isTr ? 'Alt Sınır w_min' : 'Lower Bound w_min'}:</span>
                <strong>{boxMin.toFixed(1)}</strong>
              </label>
              <input
                id="box-min-slider"
                type="range"
                min="-0.5"
                max={boxMax - 0.2}
                step="0.1"
                value={boxMin}
                onChange={(e) => setBoxMin(parseFloat(e.target.value))}
                className="bridge-range"
              />
            </div>

            <div className="control-group">
              <label htmlFor="box-max-slider" className="control-label">
                <span>{isTr ? 'Üst Sınır w_max' : 'Upper Bound w_max'}:</span>
                <strong>{boxMax.toFixed(1)}</strong>
              </label>
              <input
                id="box-max-slider"
                type="range"
                min={boxMin + 0.2}
                max="4.5"
                step="0.1"
                value={boxMax}
                onChange={(e) => setBoxMax(parseFloat(e.target.value))}
                className="bridge-range"
              />
            </div>
          </div>

          <div className="bridge-presets-row">
            <button
              type="button"
              className="preset-pill-btn"
              onClick={() => {
                setBoxMin(0.0);
                setBoxMax(2.0);
              }}
            >
              {isTr ? 'Kayıp Dışta (w ≤ 2.0)' : 'Outside (w ≤ 2.0)'}
            </button>
            <button
              type="button"
              className="preset-pill-btn"
              onClick={() => {
                setBoxMin(1.0);
                setBoxMax(4.0);
              }}
            >
              {isTr ? 'İç Nokta [1.0, 4.0]' : 'Interior [1.0, 4.0]'}
            </button>
            <button
              type="button"
              className="preset-pill-btn"
              onClick={() => {
                setBoxMin(3.0);
                setBoxMax(4.5);
              }}
            >
              {isTr ? 'Alt Sınır (w ≥ 3.0)' : 'Lower Bound (w ≥ 3.0)'}
            </button>
          </div>

          {/* SVG Plot */}
          <div className="bridge-svg-wrapper">
            <svg
              viewBox={`0 0 ${PLOT_W} ${PLOT_H}`}
              className="bridge-svg-plot"
              role="img"
              aria-label={
                isTr
                  ? 'Kutu kısıtlı optimizasyon kayıp yüzeyi grafiği'
                  : 'Box-constrained optimization loss curve plot'
              }
            >
              {/* Shaded Feasible Box Region */}
              <rect
                x={boxMinSvgX}
                y={MARGIN.top}
                width={Math.max(0, boxMaxSvgX - boxMinSvgX)}
                height={innerH}
                fill="rgba(56, 189, 248, 0.12)"
                stroke="rgba(56, 189, 248, 0.4)"
                strokeDasharray="4 3"
              />

              {/* Axis lines */}
              <line
                x1={MARGIN.left}
                y1={toSvgY(0.5)}
                x2={MARGIN.left + innerW}
                y2={toSvgY(0.5)}
                stroke="var(--line-subtle, rgba(255,255,255,0.15))"
                strokeWidth="1"
              />

              {/* Parabola */}
              <path
                d={parabolaD}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Unconstrained minimum marker */}
              <circle
                cx={unconstrainedSvgX}
                cy={unconstrainedSvgY}
                r="5"
                fill="#94a3b8"
                stroke="#f8fafc"
                strokeWidth="1.5"
              />
              <text
                x={unconstrainedSvgX}
                y={unconstrainedSvgY + 16}
                fill="#94a3b8"
                fontSize="10"
                textAnchor="middle"
              >
                w* = 2.5
              </text>

              {/* Constrained optimum marker */}
              <circle
                cx={constrainedSvgX}
                cy={constrainedSvgY}
                r="7"
                fill={opt.isAtBoundary ? '#f59e0b' : '#10b981'}
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text
                x={constrainedSvgX}
                y={constrainedSvgY - 10}
                fill={opt.isAtBoundary ? '#f59e0b' : '#10b981'}
                fontSize="11"
                fontWeight="bold"
                textAnchor="middle"
              >
                {opt.isAtBoundary ? 'Optimum (Sınır)' : 'Optimum (İç)'}
              </text>

              {/* Box bounds labels */}
              <text
                x={boxMinSvgX}
                y={PLOT_H - 10}
                fill="#38bdf8"
                fontSize="11"
                textAnchor="middle"
              >
                w_min = {boxMin.toFixed(1)}
              </text>
              <text
                x={boxMaxSvgX}
                y={PLOT_H - 10}
                fill="#38bdf8"
                fontSize="11"
                textAnchor="middle"
              >
                w_max = {boxMax.toFixed(1)}
              </text>
            </svg>
          </div>

          <p className="bridge-explanation-text">
            {isTr ? opt.explanationTr : opt.explanationEn}
          </p>
        </section>
      </div>
    </article>
  );
}
