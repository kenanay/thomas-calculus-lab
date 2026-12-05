'use client';

import React, { useState } from 'react';
import { evaluateFirstOrderOptimizationStep } from '@calculus/math-core';

type BridgeCardProps = Readonly<{
  locale: string;
}>;

export function FirstOrderBridgeCard({ locale }: BridgeCardProps) {
  const isTr = locale === 'tr';

  const [weight, setWeight] = useState<number>(2.0);
  const [learningRate, setLearningRate] = useState<number>(0.05);

  const optRes = evaluateFirstOrderOptimizationStep(weight, learningRate);
  const opt = optRes.ok
    ? optRes.value
    : {
        weight,
        learningRate,
        loss: 0,
        gradient: 0,
        nextWeightPredicted: 0,
        nextWeightActual: 0,
        surrogateLossPredicted: 0,
        actualLossNext: 0,
        firstOrderDiscrepancy: 0,
        isInTrustRegion: true,
        explanationTr: '',
        explanationEn: '',
      };

  return (
    <article
      className="viewing-studio-panel ai-bridge-card"
      aria-labelledby="first-order-bridge-title"
    >
      <header className="card-header">
        <span className="source-tag">
          {isTr
            ? 'YAPAY ZEKÂ VE OPTİMİZASYON KÖPRÜSÜ · 1. MERTEBE TAYLOR & GÜVEN BÖLGESİ'
            : 'AI & OPTIMIZATION BRIDGE · 1ST-ORDER TAYLOR & TRUST REGION'}
        </span>
        <h2 id="first-order-bridge-title" className="card-title">
          {isTr
            ? 'Birinci Mertebe Model Yaklaşımı ve Gradyan İnişi Güven Bölgesi'
            : 'First-Order Model Approximation & Gradient Descent Trust Region'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Derin öğrenmede yapay sinir ağları milyarlarca parametreli karmaşık kayıp yüzeylerini optimize eder. Standart gradyan inişi (SGD/Adam), her adımda kayıp fonksiyonunun teğet düzlemini—yani Thomas 3.11 standart lineerleştirmesini—kullanır. Öğrenme oranı (η), bu lineer yaklaşımın geçerli kaldığı "güven bölgesi" genişliğini tayin eder.'
            : 'Deep learning optimizers navigate highly non-linear loss landscapes. First-order gradient descent (SGD/Adam) relies on local linearization—the exact tangent line approximation of Thomas 3.11. The learning rate (η) dictates whether the step remains within the safe trust region where linear approximation holds.'}
        </p>
      </header>

      <div className="bridge-content-grid">
        {/* Theory Section */}
        <section className="bridge-theory-section">
          <h3>
            {isTr
              ? '1. Neden Gradyan İnişi Lineerleştirmeye Dayanır?'
              : '1. Why Gradient Descent Depends on Linearization'}
          </h3>
          <p>
            {isTr ? (
              <>
                Kayıp fonksiyonu <code>{"L(w)"}</code> için $w_t$ noktasındaki 1. mertebe Taylor açılımı (lineerleştirme):
                <br />
                <code>{"L(w) ≈ L(w_t) + ∇L(w_t) · (w - w_t)"}</code>
                <br />
                Ağırlık güncellemesi <code>{"w_{t+1} = w_t - η ∇L(w_t)"}</code> yapıldığında, lineer model kaybın{' '}
                <code>{"ΔL_tahmin = -η ||∇L||²"}</code> kadar azalacağını öngörür. Fakat kayıp yüzeyinin ikinci türevi (Hessian eğriliği), büyük adımlarda lineerleştirmeyi yıkar.
              </>
            ) : (
              <>
                The first-order Taylor approximation of loss <code>{"L(w)"}</code> around $w_t$ is:
                <br />
                <code>{"L(w) ≈ L(w_t) + ∇L(w_t) · (w - w_t)"}</code>
                <br />
                With the update rule <code>{"w_{t+1} = w_t - η ∇L(w_t)"}</code>, the linear surrogate predicts a decrease of{' '}
                <code>{"ΔL_pred = -η ||∇L||²"}</code>. However, non-linear curvature (Hessian) invalidates this whenever η is too large.
              </>
            )}
          </p>

          <div className="bridge-formula-box" aria-label="First order optimization formula">
            <code>
              {isTr
                ? 'L_surrogate(w - ηg) = L(w) - η · g²'
                : 'L_surrogate(w - ηg) = L(w) - η · g²'}
            </code>
          </div>

          <h3>
            {isTr
              ? '2. Hata Yayılımı ve Sensör Duyarlılığı (Sensitivity Analysis)'
              : '2. Error Propagation & Sensitivity Analysis'}
          </h3>
          <p>
            {isTr
              ? 'Otonom robotik algılayıcılarda ölçülen girdi hatası dx (örneğin kamera piksel gürültüsü), diferansiyel kuralı dy = f\'(x)dx ile çıktı kestirimine yayılır. |f\'(x)| duyarlılık faktörü (Jacobian koşul sayısı) ne kadar büyükse, yapay zekâ modelinin girdi gürültüsüne karşı hassasiyeti o kadar artar.'
              : 'In robotics and computer vision, sensor measurement uncertainty dx propagates to output predictions via the differential dy = f\'(x)dx. The sensitivity factor |f\'(x)| (Jacobian condition number) dictates adversarial vulnerability to input noise.'}
          </p>
        </section>

        {/* Interactive Simulation Section */}
        <section className="bridge-simulation-section">
          <h3>
            {isTr ? 'İnteraktif Güven Bölgesi Simülatörü' : 'Interactive Trust Region Simulator'}
          </h3>
          <p className="sim-helper-text">
            {isTr
              ? 'L(w) = 0.25w⁴ - w² + 2 çift kuyulu kayıp yüzeyinde öğrenme oranını değiştirerek lineer model öngörüsü ile gerçek kayıp arasındaki sapmayı izleyin.'
              : 'Explore the non-linear double-well loss L(w) = 0.25w⁴ - w² + 2. Adjust the learning rate to see where linear surrogate accuracy breaks down.'}
          </p>

          <div className="control-group">
            <label htmlFor="sgd-weight-slider">
              {isTr ? 'Mevcut Parametre (w):' : 'Current Weight (w):'}{' '}
              <strong>{weight.toFixed(2)}</strong>
            </label>
            <input
              id="sgd-weight-slider"
              type="range"
              min="-2.5"
              max="2.5"
              step="0.05"
              value={weight}
              onChange={(e) => setWeight(parseFloat(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label htmlFor="sgd-lr-slider">
              {isTr ? 'Öğrenme Oranı (η / Learning Rate):' : 'Learning Rate (η):'}{' '}
              <strong>{learningRate.toFixed(3)}</strong>
            </label>
            <input
              id="sgd-lr-slider"
              type="range"
              min="0.01"
              max="1.2"
              step="0.01"
              value={learningRate}
              onChange={(e) => setLearningRate(parseFloat(e.target.value))}
            />
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <span className="metric-label">{isTr ? 'Mevcut Kayıp L(w)' : 'Current Loss L(w)'}</span>
              <span className="metric-value">{opt.loss.toFixed(4)}</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">{isTr ? 'Gradyan g = L\'(w)' : 'Gradient g = L\'(w)'}</span>
              <span className="metric-value">{opt.gradient.toFixed(4)}</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">
                {isTr ? '1. Mertebe Tahmin' : '1st-Order Predicted'}
              </span>
              <span className="metric-value" style={{ color: 'var(--primary-color, #2563eb)' }}>
                {opt.surrogateLossPredicted.toFixed(4)}
              </span>
            </div>
            <div className="metric-card">
              <span className="metric-label">{isTr ? 'Gerçek Yeni Kayıp' : 'Actual Next Loss'}</span>
              <span className="metric-value" style={{ color: opt.isInTrustRegion ? '#16a34a' : '#dc2626' }}>
                {opt.actualLossNext.toFixed(4)}
              </span>
            </div>
          </div>

          {/* Status badge */}
          <div
            className="status-banner"
            style={{
              marginTop: '16px',
              padding: '12px 16px',
              borderRadius: '8px',
              backgroundColor: opt.isInTrustRegion ? 'rgba(22, 163, 74, 0.1)' : 'rgba(220, 38, 38, 0.1)',
              border: `1px solid ${opt.isInTrustRegion ? '#16a34a' : '#dc2626'}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
              <span aria-hidden="true">{opt.isInTrustRegion ? '✅' : '⚠️'}</span>
              <span>
                {opt.isInTrustRegion
                  ? isTr
                    ? 'Güven Bölgesi İçinde (Trust Region Safe)'
                    : 'Inside Trust Region (Safe)'
                  : isTr
                    ? 'Güven Bölgesi Aşıldı (Linearization Breakdown)'
                    : 'Trust Region Exceeded (Breakdown)'}
              </span>
            </div>
            <p style={{ margin: '8px 0 0 0', fontSize: '13px' }}>
              {isTr ? opt.explanationTr : opt.explanationEn}
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
