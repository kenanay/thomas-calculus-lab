'use client';

import React, { useState } from 'react';
import { evaluateLipschitzDescent } from '@calculus/math-core';

type BridgeCardProps = Readonly<{
  locale: string;
}>;

const PLOT_W = 500;
const PLOT_H = 220;
const MARGIN = { top: 20, right: 25, bottom: 35, left: 45 };

export function LipschitzGradientBridgeCard({ locale }: BridgeCardProps) {
  const isTr = locale === 'tr';

  const [lipschitzL, setLipschitzL] = useState<number>(2.0);
  const [learningRateEta, setLearningRateEta] = useState<number>(0.4);

  const res = evaluateLipschitzDescent(lipschitzL, learningRateEta);
  const sim = res.ok
    ? res.value
    : {
        lipschitzConstantL: lipschitzL,
        learningRateEta,
        maxStepAllowed: 1.0,
        isConvergent: true,
        stepStatusTr: '',
        stepStatusEn: '',
        explanationTr: '',
        explanationEn: '',
      };

  // Trajectory simulation for f(w) = 0.5 * L * w^2 starting at w0 = 2.0
  const w0 = 2.0;
  const trajectory: number[] = [w0];
  let curW = w0;
  for (let step = 0; step < 5; step++) {
    const grad = lipschitzL * curW;
    curW = curW - learningRateEta * grad;
    if (Math.abs(curW) > 10) {
      trajectory.push(curW > 0 ? 10 : -10);
      break;
    }
    trajectory.push(curW);
  }

  // Coordinate scales for SVG
  const wMin = -2.5;
  const wMax = 2.5;
  const lossMin = 0.0;
  const lossMax = 5.0;

  const innerW = PLOT_W - MARGIN.left - MARGIN.right;
  const innerH = PLOT_H - MARGIN.top - MARGIN.bottom;

  const toSvgX = (w: number) => MARGIN.left + ((w - wMin) / (wMax - wMin)) * innerW;
  const toSvgY = (l: number) => MARGIN.top + innerH - ((l - lossMin) / (lossMax - lossMin)) * innerH;

  // Parabola L(w) = 0.5 * L * w^2
  const parabolaPoints: string[] = [];
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const w = wMin + (i * (wMax - wMin)) / steps;
    const l = 0.5 * lipschitzL * w * w;
    const sx = toSvgX(w);
    const sy = toSvgY(Math.min(lossMax, l));
    parabolaPoints.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
  }
  const parabolaD = parabolaPoints.join(' ');

  // Trajectory path
  const trajPoints: string[] = [];
  trajectory.forEach((w, idx) => {
    const l = Math.min(lossMax, 0.5 * lipschitzL * w * w);
    const sx = toSvgX(Math.max(wMin, Math.min(wMax, w)));
    const sy = toSvgY(l);
    trajPoints.push(`${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
  });
  const trajD = trajPoints.join(' ');

  const optimalStepThreshold = 1.0 / lipschitzL;
  const divergentStepThreshold = 2.0 / lipschitzL;

  return (
    <article
      className="viewing-studio-panel ai-bridge-card"
      aria-labelledby="lipschitz-gradient-bridge-title"
    >
      <header className="card-header">
        <span className="source-tag">
          {isTr
            ? 'YAPAY ZEKÂ VE OPTİMİZASYON KÖPRÜSÜ · LIPSCHITZ GRADİYAN SÜREKLİLİĞİ & İNİŞ LEMMASI'
            : 'AI & OPTIMIZATION BRIDGE · LIPSCHITZ CONTINUITY & DESCENT LEMMA'}
        </span>
        <h2 id="lipschitz-gradient-bridge-title" className="card-title">
          {isTr
            ? 'Ortalama Değer Teoremi, Lipschitz Gradyan Sınırı ve Öğrenme Oranı Kararlılığı'
            : 'Mean Value Theorem, Lipschitz Gradient Bound & Learning Rate Stability'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Yapay zekâda gradyan inişi yaparken en kritik hiperparametre öğrenme oranıdır (learning rate - η). Eğer adımı çok küçük seçerseniz model öğrenemez; çok büyük seçerseniz gradyan patlar (divergence). Ortalama Değer Teoremi sayesinde kayıp yüzeyinin eğriliği bir L sabitiyle sınırlandırılır (|∇f(x) - ∇f(y)| ≤ L|x - y|) ve İniş Lemması gereği η ≤ 1/L koşulunda her adımda kaybın KESİN olarak azalacağı matematiksel olarak kanıtlanır.'
            : 'The learning rate (η) is the most critical hyperparameter in neural network training. Step too small and training stalls; step too large and gradients explode. Through the Mean Value Theorem, loss surface curvature is bounded by a Lipschitz constant L (|∇f(x) - ∇f(y)| ≤ L|x - y|). The Descent Lemma proves monotone loss reduction whenever η ≤ 1/L.'}
        </p>
      </header>

      <div className="bridge-content-grid">
        {/* Theory Section */}
        <section className="bridge-theory-section">
          <h3>
            {isTr
              ? '1. MVT İle İspatlanan İniş Lemması (Descent Lemma)'
              : '1. The Descent Lemma Proven via MVT'}
          </h3>
          <p>
            {isTr ? (
              <>
                Ortalama Değer Teoremi, iki nokta arasındaki gradyan farkını Hessian eğriliği ile ilişkilendirir. Eğer gradyan{' '}
                <strong>L-Lipschitz sürekli</strong> ise, Taylor açılımı şu kesin üst sınırı verir:
              </>
            ) : (
              <>
                The Mean Value Theorem couples gradient differences to Hessian curvature bounds. If the gradient is{' '}
                <strong>L-Lipschitz continuous</strong>, Taylor’s expansion yields the rigorous upper bound:
              </>
            )}
          </p>

          <div className="bridge-formula-box" aria-label="Descent Lemma formula">
            <code>
              {'f(w_{t+1}) ≤ f(w_t) - η ||∇f(w_t)||² + (L η² / 2) ||∇f(w_t)||²'}
            </code>
          </div>

          <p>
            {isTr ? (
              <>
                Burada <code>{'η ≤ 1/L'}</code> seçildiğinde karesel terim lineer azalmanın yarısını aşamaz ve kayıp{' '}
                <code>{'Δf ≤ -(η/2) ||∇f||²'}</code> garanti azalır. Eğer <code>{'η ≥ 2/L'}</code> olursa karesel terim baskın çıkar ve gradyan salınımı sonsuza patlar.
              </>
            ) : (
              <>
                Choosing <code>{'η ≤ 1/L'}</code> ensures the quadratic term never cancels linear decrease, guaranteeing{' '}
                <code>{'Δf ≤ -(η/2) ||∇f||²'}</code>. If <code>{'η ≥ 2/L'}</code>, the quadratic term dominates, causing explosive oscillation.
              </>
            )}
          </p>

          <div className="bridge-metrics-list">
            <div className="bridge-metric-item">
              <span className="metric-label">{isTr ? 'Lipschitz Sabiti L' : 'Lipschitz Constant L'}</span>
              <span className="metric-value">{lipschitzL.toFixed(1)}</span>
            </div>
            <div className="bridge-metric-item">
              <span className="metric-label">{isTr ? 'Optimal Adım (1/L)' : 'Optimal Step (1/L)'}</span>
              <span className="metric-value">≤ {optimalStepThreshold.toFixed(3)}</span>
            </div>
            <div className="bridge-metric-item">
              <span className="metric-label">{isTr ? 'Iraksama Sınırı (2/L)' : 'Divergence Limit (2/L)'}</span>
              <span className="metric-value">{divergentStepThreshold.toFixed(3)}</span>
            </div>
            <div className="bridge-metric-item">
              <span className="metric-label">{isTr ? 'Kararlılık Durumu' : 'Stability Status'}</span>
              <span
                className={`metric-value ${
                  learningRateEta <= optimalStepThreshold
                    ? 'status-interior'
                    : learningRateEta < divergentStepThreshold
                      ? 'status-boundary'
                      : 'status-error'
                }`}
              >
                {isTr ? sim.stepStatusTr : sim.stepStatusEn}
              </span>
            </div>
          </div>
        </section>

        {/* Interactive Simulation Section */}
        <section className="bridge-sim-section">
          <h3>
            {isTr
              ? '2. İnteraktif Adım Kararlılığı Deneyi'
              : '2. Interactive Step Stability Experiment'}
          </h3>

          <div className="bridge-controls-bar">
            <div className="control-group">
              <label htmlFor="mvt-lipschitz-slider" className="control-label">
                <span>{isTr ? 'Kayıp Eğriliği L' : 'Curvature L'}:</span>
                <strong>{lipschitzL.toFixed(1)}</strong>
              </label>
              <input
                id="mvt-lipschitz-slider"
                type="range"
                min="0.5"
                max="5.0"
                step="0.5"
                value={lipschitzL}
                onChange={(e) => setLipschitzL(parseFloat(e.target.value))}
                className="bridge-range"
              />
            </div>

            <div className="control-group">
              <label htmlFor="mvt-eta-slider" className="control-label">
                <span>{isTr ? 'Öğrenme Oranı η' : 'Learning Rate η'}:</span>
                <strong>{learningRateEta.toFixed(2)}</strong>
              </label>
              <input
                id="mvt-eta-slider"
                type="range"
                min="0.05"
                max="1.50"
                step="0.05"
                value={learningRateEta}
                onChange={(e) => setLearningRateEta(parseFloat(e.target.value))}
                className="bridge-range"
              />
            </div>
          </div>

          <div className="bridge-presets-row">
            <button
              type="button"
              className="preset-pill-btn"
              onClick={() => {
                setLipschitzL(2.0);
                setLearningRateEta(0.4);
              }}
            >
              {isTr ? 'Optimal (η = 0.4 ≤ 1/L)' : 'Optimal (η = 0.4 ≤ 1/L)'}
            </button>
            <button
              type="button"
              className="preset-pill-btn"
              onClick={() => {
                setLipschitzL(2.0);
                setLearningRateEta(0.8);
              }}
            >
              {isTr ? 'Salınımlı (η = 0.8)' : 'Oscillatory (η = 0.8)'}
            </button>
            <button
              type="button"
              className="preset-pill-btn"
              onClick={() => {
                setLipschitzL(2.0);
                setLearningRateEta(1.2);
              }}
            >
              {isTr ? 'Patlayan (η = 1.2 ≥ 2/L)' : 'Exploding (η = 1.2 ≥ 2/L)'}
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
                  ? 'Lipschitz gradyan inişi yakınsama simülasyon grafiği'
                  : 'Lipschitz gradient descent convergence simulation plot'
              }
            >
              {/* Axes */}
              <line
                x1={MARGIN.left}
                y1={toSvgY(0)}
                x2={MARGIN.left + innerW}
                y2={toSvgY(0)}
                stroke="var(--line-subtle, rgba(255,255,255,0.15))"
                strokeWidth="1"
              />

              {/* Loss Curve */}
              <path
                d={parabolaD}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Trajectory path */}
              <path
                d={trajD}
                fill="none"
                stroke={learningRateEta < divergentStepThreshold ? '#10b981' : '#ef4444'}
                strokeWidth="2"
                strokeDasharray="4 3"
              />

              {/* Trajectory nodes */}
              {trajectory.map((w, idx) => {
                if (Math.abs(w) > 2.5) return null;
                const sx = toSvgX(w);
                const sy = toSvgY(0.5 * lipschitzL * w * w);
                return (
                  <g key={`traj-node-${idx}`}>
                    <circle
                      cx={sx}
                      cy={sy}
                      r={idx === 0 ? 6 : 4}
                      fill={idx === 0 ? '#f59e0b' : learningRateEta < divergentStepThreshold ? '#10b981' : '#ef4444'}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <text
                      x={sx}
                      y={sy - 8}
                      fill="var(--text-muted, #94a3b8)"
                      fontSize="9"
                      textAnchor="middle"
                    >
                      w{idx}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="bridge-explanation-text">
            {isTr ? sim.explanationTr : sim.explanationEn}
          </p>
        </section>
      </div>
    </article>
  );
}
