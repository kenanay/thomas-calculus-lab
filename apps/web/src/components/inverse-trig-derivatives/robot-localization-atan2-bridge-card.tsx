'use client';

import React, { useState } from 'react';
import { evaluateRobotPoseJacobian } from '@calculus/math-core';

type BridgeCardProps = Readonly<{
  locale: string;
}>;

export function RobotLocalizationAtan2BridgeCard({ locale }: BridgeCardProps) {
  const isTr = locale === 'tr';

  const [dx, setDx] = useState<number>(3.0);
  const [dy, setDy] = useState<number>(4.0);

  const res = evaluateRobotPoseJacobian(dx, dy);

  return (
    <article
      className="viewing-studio-panel ai-bridge-card"
      aria-labelledby="robot-atan2-bridge-title"
    >
      <header className="card-header">
        <span className="source-tag">
          {isTr
            ? 'YAPAY ZEKÂ VE ROBOTİK KÖPRÜSÜ · ATAN2 VE EKF LOKALİZASYONU'
            : 'AI & ROBOTICS BRIDGE · ATAN2 & EKF LOCALIZATION'}
        </span>
        <h2 id="robot-atan2-bridge-title" className="card-title">
          {isTr
            ? 'Robotik Lokalizasyonda Açı Geri Kazanımı ve EKF Jacobian Gradyanları'
            : 'Angle Recovery in Robot Localization & EKF Jacobian Gradients'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Otonom araçlar (Waymo, Tesla) ve mobil robotlar (SLAM), kamera ve LiDAR ile tespit ettikleri işaretçi koordinatlarından yönelim açısını atan2(Δy, Δx) ile geri kazanır. Genişletilmiş Kalman Filtresi (EKF) durum kovaryansını güncellemek için ters tanjant türev Jacobian matrisini kullanır.'
            : 'Autonomous vehicles (Waymo, Tesla) and mobile robots (SLAM) recover bearing heading via atan2(Δy, Δx) from landmark coordinates. The Extended Kalman Filter (EKF) relies on the inverse tangent Jacobian matrix for covariance updates.'}
        </p>
      </header>

      <div className="bridge-content-grid">
        {/* Theory Section */}
        <section className="bridge-theory-section">
          <h3>
            {isTr
              ? '1. Doğrudan Açı ve Ters Tanjant Türevi'
              : '1. Direct Angle & Inverse Tangent Derivative'}
          </h3>
          <p>
            {isTr ? (
              <>
                Bir robotun hedef noktaya göre bağıl konumu <code>(Δx, Δy)</code> olduğunda, yönelim açısı{' '}
                <code>θ = arctan(Δy / Δx)</code> bağıntısıyla verilir.
                <br /><br />
                Zincir kuralı ve <code>{"d/du[arctan(u)] = 1 / (1 + u²)"}</code> türevi uygulandığında:
              </>
            ) : (
              <>
                Given target relative offset <code>(Δx, Δy)</code>, the observed bearing angle is{' '}
                <code>θ = arctan(Δy / Δx)</code>.
                <br /><br />
                Applying chain rule with <code>{"d/du[arctan(u)] = 1 / (1 + u²)"}</code>:
              </>
            )}
          </p>

          <div className="math-proof-box">
            <h4>{isTr ? 'Jacobian Gözlem Gradyanları:' : 'Jacobian Measurement Gradients:'}</h4>
            <div className="math-step">
              <span className="step-badge">1</span>
              <code>{"∂θ/∂x = -Δy / (Δx² + Δy²) = -Δy / r²"}</code>
            </div>
            <div className="math-step">
              <span className="step-badge">2</span>
              <code>{"∂θ/∂y = Δx / (Δx² + Δy²) = Δx / r²"}</code>
            </div>
            <div className="math-step">
              <span className="step-badge">3</span>
              <code>{"H = [ ∂θ/∂x, ∂θ/∂y ] = [ -y/r², x/r² ]"}</code>
            </div>
          </div>

          <p className="highlight-callout">
            {isTr
              ? 'Fiziksel Sezgi: Robot hedefe yaklaştıkça (r küçüldükçe) paydadaki r² nedeniyle açı duyarlılığı hızla artar. Yakın mesafedeki en ufak yanal hareket açıda devasa bir sapmaya yol açar.'
              : 'Physical Intuition: As the robot nears the target (r decreases), angular sensitivity spikes due to r² in the denominator. Small lateral drift creates huge heading angle swings.'}
          </p>
        </section>

        {/* Interactive Simulator Section */}
        <section className="bridge-interactive-section">
          <h3>
            {isTr ? 'Canlı Konum ve Jacobian Simülatörü' : 'Live Pose & Jacobian Simulator'}
          </h3>

          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="robot-dx-slider" className="control-label">
                {isTr ? 'İşaretçinin Göreceli Konumu (Δx):' : 'Landmark Offset (Δx):'}
              </label>
              <span className="slider-val">Δx = {dx.toFixed(2)} m</span>
            </div>
            <input
              id="robot-dx-slider"
              type="range"
              min={-5.0}
              max={5.0}
              step={0.1}
              value={dx}
              onChange={(e) => setDx(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="robot-dy-slider" className="control-label">
                {isTr ? 'İşaretçinin Göreceli Konumu (Δy):' : 'Landmark Offset (Δy):'}
              </label>
              <span className="slider-val">Δy = {dy.toFixed(2)} m</span>
            </div>
            <input
              id="robot-dy-slider"
              type="range"
              min={-5.0}
              max={5.0}
              step={0.1}
              value={dy}
              onChange={(e) => setDy(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          <div className="live-metrics-panel">
            <div className="metric-row">
              <span className="metric-lbl">
                {isTr ? 'Öklid Mesafesi (r):' : 'Euclidean Distance (r):'}
              </span>
              <span className="metric-val highlight">{res.distance.toFixed(3)} m</span>
            </div>
            <div className="metric-row">
              <span className="metric-lbl">
                {isTr ? 'Yönelim Açısı θ = atan2(Δy, Δx):' : 'Bearing Angle θ = atan2(Δy, Δx):'}
              </span>
              <span className="metric-val highlight">
                {res.headingRad.toFixed(4)} rad ({res.headingDeg.toFixed(1)}°)
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-lbl">
                <strong>{isTr ? 'Duyarlılık Gradyanı ∂θ/∂x:' : 'Sensitivity Gradient ∂θ/∂x:'}</strong>
              </span>
              <span className="metric-val active-grad">
                {res.gradWrtX >= 0 ? `+${res.gradWrtX.toFixed(4)}` : res.gradWrtX.toFixed(4)} rad/m
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-lbl">
                <strong>{isTr ? 'Duyarlılık Gradyanı ∂θ/∂y:' : 'Sensitivity Gradient ∂θ/∂y:'}</strong>
              </span>
              <span className="metric-val active-grad">
                {res.gradWrtY >= 0 ? `+${res.gradWrtY.toFixed(4)}` : res.gradWrtY.toFixed(4)} rad/m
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
