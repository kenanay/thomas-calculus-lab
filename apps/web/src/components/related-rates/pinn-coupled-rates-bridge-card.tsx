'use client';

import React, { useState } from 'react';
import { evaluatePinnRateResidual } from '@calculus/math-core';

type BridgeCardProps = Readonly<{
  locale: string;
}>;

export function PinnCoupledRatesBridgeCard({ locale }: BridgeCardProps) {
  const isTr = locale === 'tr';

  // State for Sliding Ladder PINN simulation
  const [ladderX, setLadderX] = useState<number>(6.0);
  const [ladderVx, setLadderVx] = useState<number>(1.0);
  const [predictedVy, setPredictedVy] = useState<number>(-0.60);

  const res = evaluatePinnRateResidual('sliding-ladder', ladderX, ladderVx, predictedVy);

  const setExactPrediction = () => {
    setPredictedVy(parseFloat(res.actualPhysicalRate.toFixed(4)));
  };

  return (
    <article
      className="viewing-studio-panel ai-bridge-card"
      aria-labelledby="pinn-bridge-title"
    >
      <header className="card-header">
        <span className="source-tag">
          {isTr
            ? 'YAPAY ZEKÂ VE FİZİK KÖPRÜSÜ · PINN (PHYSICS-INFORMED NEURAL NETWORKS)'
            : 'AI & PHYSICS BRIDGE · PINN (PHYSICS-INFORMED NEURAL NETWORKS)'}
        </span>
        <h2 id="pinn-bridge-title" className="card-title">
          {isTr
            ? 'Fizik Bilgili Sinir Ağları (PINN) ve İlişkili Hız Kısıtları'
            : 'Physics-Informed Neural Networks (PINN) & Coupled Rate Constraints'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Geleneksel derin öğrenme modelleri yalnızca veri noktalarına uyum sağlarken fizik kurallarını ihlal edebilir. PINN mimarisi, Thomas 3.10 ilişkili diferansiyel denklemini (2x dx/dt + 2y dy/dt = 0) kayıp fonksiyonuna ceza rezidüeli olarak ekler ve ağın fiziksel yasalarla tam uyumlu tahminler üretmesini sağlar.'
            : 'Standard neural networks can violate physical conservation laws. Physics-Informed Neural Networks (PINNs) directly embed Thomas 3.10 coupled rate equations (2x dx/dt + 2y dy/dt = 0) into the loss function, forcing predictions to obey kinematic and physical laws.'}
        </p>
      </header>

      <div className="bridge-content-grid">
        {/* Theory Section */}
        <section className="bridge-theory-section">
          <h3>
            {isTr
              ? '1. Fiziksel Rezidüel ve Diferansiyel Kısıt Kaybı'
              : '1. Physical Residual & Differential Constraint Loss'}
          </h3>
          <p>
            {isTr ? (
              <>
                Kayan bir merdivenin tepe hızı için sinir ağı bir <code>{"v̂_y"}</code> tahmini ürettiğinde,
                bu tahminin merdivenin rijit boy kuralına <code>{"(x² + y² = L²)"}</code> uyması gerekir:
              </>
            ) : (
              <>
                When a neural network predicts ladder top downward velocity <code>{"v̂_y"}</code>,
                it must obey rigid length conservation <code>{"(x² + y² = L²)"}</code>:
              </>
            )}
          </p>

          <div className="math-proof-box">
            <h4>{isTr ? 'PINN Kayıp Formülasyonu:' : 'PINN Loss Formulation:'}</h4>
            <div className="math-step">
              <span className="step-badge">1</span>
              <code>{"R(t) = 2x(dx/dt) + 2y(v̂_y) = 0"}</code>
            </div>
            <div className="math-step">
              <span className="step-badge">2</span>
              <code>{"ℒ_PINN = || R(t) ||² = (v̂_y - v_exact)²"}</code>
            </div>
            <div className="math-step">
              <span className="step-badge">3</span>
              <code>{"ℒ_total = ℒ_data + λ · ℒ_PINN"}</code>
            </div>
          </div>

          <p className="highlight-callout">
            {isTr
              ? 'Robotik Diferansiyel Kinematik: Bir robot kolunda uç eleman hızı (dx/dt), eklem açı hızlarıyla (dq/dt) Jacobian matrisi üzerinden bağlanır: dx/dt = J(q) dq/dt. Bu denklem doğrudan çok boyutlu ilişkili oran türevidir.'
              : 'Robotic Differential Kinematics: The end-effector velocity (dx/dt) couples to joint motor velocities (dq/dt) through the kinematic Jacobian matrix: dx/dt = J(q) dq/dt.'}
          </p>
        </section>

        {/* Interactive Simulator Section */}
        <section className="bridge-interactive-section">
          <h3>
            {isTr ? 'Canlı PINN Rezidüel Simülatörü' : 'Live PINN Residual Simulator'}
          </h3>

          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="ladder-x-slider" className="control-label">
                {isTr ? 'Merdiven Zemin Mesafesi (x):' : 'Ladder Base Distance (x):'}
              </label>
              <span className="slider-val">x = {ladderX.toFixed(2)} m</span>
            </div>
            <input
              id="ladder-x-slider"
              type="range"
              min={1.0}
              max={9.5}
              step={0.1}
              value={ladderX}
              onChange={(e) => setLadderX(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="ladder-vx-slider" className="control-label">
                {isTr ? 'Zemin Kayma Hızı (dx/dt):' : 'Base Slide Rate (dx/dt):'}
              </label>
              <span className="slider-val">dx/dt = {ladderVx.toFixed(2)} m/s</span>
            </div>
            <input
              id="ladder-vx-slider"
              type="range"
              min={0.2}
              max={3.0}
              step={0.1}
              value={ladderVx}
              onChange={(e) => setLadderVx(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="pinn-pred-slider" className="control-label">
                {isTr ? 'Yapay Zekâ Model Tahmini (v̂_y):' : 'Neural Net Predicted Rate (v̂_y):'}
              </label>
              <span className="slider-val">v̂_y = {predictedVy.toFixed(4)} m/s</span>
            </div>
            <input
              id="pinn-pred-slider"
              type="range"
              min={-3.0}
              max={0.0}
              step={0.05}
              value={predictedVy}
              onChange={(e) => setPredictedVy(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          <div className="action-buttons-row">
            <button
              type="button"
              onClick={setExactPrediction}
              className="tab-btn active"
            >
              {isTr ? 'Kesin Fiziksel Hıza Eşitle' : 'Align with Exact Physical Rate'}
            </button>
          </div>

          <div className="live-metrics-panel">
            <div className="metric-row">
              <span className="metric-lbl">
                {isTr ? 'Kesin Fiziksel Türev Hızı (dy/dt):' : 'Exact Physical Rate (dy/dt):'}
              </span>
              <span className="metric-val highlight">
                {res.actualPhysicalRate.toFixed(4)} m/s
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-lbl">
                {isTr ? 'Rezidüel Hata |v̂_y - dy/dt|:' : 'Residual Error |v̂_y - dy/dt|:'}
              </span>
              <span className="metric-val">
                {res.residualError.toFixed(4)} m/s
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-lbl">
                <strong>{isTr ? 'PINN Ceza Kaybı (ℒ_PINN):' : 'PINN Penalty Loss (ℒ_PINN):'}</strong>
              </span>
              <span className="metric-val active-grad">
                {res.pinnLoss.toFixed(6)}
              </span>
            </div>
          </div>

          <p className="bridge-explanation-box">
            {isTr ? res.explanationTr : res.explanationEn}
          </p>
        </section>
      </div>
    </article>
  );
}
