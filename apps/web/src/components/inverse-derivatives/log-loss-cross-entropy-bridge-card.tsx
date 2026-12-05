'use client';

import React, { useState } from 'react';
import { evaluateLogLossGradient } from '@calculus/math-core';

type BridgeCardProps = Readonly<{
  locale: string;
}>;

export function LogLossCrossEntropyBridgeCard({ locale }: BridgeCardProps) {
  const isTr = locale === 'tr';

  const [yTrue, setYTrue] = useState<number>(1);
  const [logitZ, setLogitZ] = useState<number>(0.0);

  const res = evaluateLogLossGradient(yTrue, logitZ);

  // Mean Squared Error comparison: L_mse = 0.5 * (p - y)^2 -> dL/dz = (p - y) * p * (1 - p)
  const mseGrad = (res.probability - yTrue) * res.activationDerivative;

  return (
    <article
      className="viewing-studio-panel ai-bridge-card"
      aria-labelledby="log-loss-bridge-title"
    >
      <header className="card-header">
        <span className="source-tag">
          {isTr
            ? 'YAPAY ZEKÂ KÖPRÜSÜ · LOGARİTMİK KAYIP VE TERS DÖNÜŞÜMLER'
            : 'AI BRIDGE · LOGARITHMIC LOSS & INVERSE TRANSFORMS'}
        </span>
        <h2 id="log-loss-bridge-title" className="card-title">
          {isTr
            ? 'Çapraz Entropi (Log-Loss): Logaritma Türevi Derin Öğrenmeyi Nasıl Kurtarır?'
            : 'Cross-Entropy (Log-Loss): How the Log Derivative Saves Deep Learning'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Tüm sınıflandırma yapay sinir ağlarında (ChatGPT, görüntü sınıflandırıcılar) neden karesel hata (MSE) yerine logaritma içeren Çapraz Entropi kullanılır? Çünkü d/dx[ln(x)] = 1/x türevi, aktivasyon doyumundaki (vanishing gradient) paydaları sadeleştirerek kusursuz bir lineer hata üretir.'
            : 'Why do all classification neural networks (ChatGPT, vision models) use log-based Cross-Entropy instead of Mean Squared Error? Because the derivative d/dx[ln(x)] = 1/x cancels activation saturation denominators, yielding an exact linear error.'}
        </p>
      </header>

      <div className="bridge-content-grid">
        {/* Theory Column */}
        <section className="bridge-theory-section">
          <h3>
            {isTr
              ? '1. Logaritma Türevinin Sadeleştirme Mucizesi'
              : '1. The Simplification Miracle of the Log Derivative'}
          </h3>
          <p>
            {isTr ? (
              <>
                Sigmoid aktivasyonu <code>p = σ(z) = 1 / (1 + e^-z)</code> fonksiyonunun türevi{' '}
                <code>dp/dz = p(1 - p)</code>&apos;dir. Model çok emin olduğunda (örneğin z = +5 için p ≈ 0.993), bu türev{' '}
                <strong>0&apos;a yaklaşır</strong> (doyum / saturation).
              </>
            ) : (
              <>
                The sigmoid activation <code>p = σ(z) = 1 / (1 + e^-z)</code> has derivative{' '}
                <code>dp/dz = p(1 - p)</code>. When confident (e.g. z = +5, p ≈ 0.993), this derivative{' '}
                <strong>approaches 0</strong> (gradient saturation).
              </>
            )}
          </p>

          <div className="math-proof-box">
            <h4>{isTr ? 'Zincir Kuralı ile Gradyan Sadeleşmesi:' : 'Gradient Simplification via Chain Rule:'}</h4>
            <div className="math-step">
              <span className="step-badge">1</span>
              <code>ℒ = - [ y · ln(p) + (1 - y) · ln(1 - p) ]</code>
            </div>
            <div className="math-step">
              <span className="step-badge">2</span>
              <code>∂ℒ/∂p = - y/p + (1 - y)/(1 - p) = (p - y) / [p(1 - p)]</code>
            </div>
            <div className="math-step">
              <span className="step-badge">3</span>
              <code>∂ℒ/∂z = (∂ℒ/∂p) · (dp/dz) = {"{(p - y) / [p(1 - p)]}"} · [p(1 - p)] = p - y</code>
            </div>
          </div>

          <p className="highlight-callout">
            {isTr
              ? 'Sonuç: Paydadaki p(1-p) ile türevdeki p(1-p) birbirini yok eder! Geriye kalan gradyan tam olarak tahmin ile gerçek arasındaki farktır: ∂ℒ/∂z = p - y.'
              : 'Result: The p(1-p) in the denominator and the derivative cancel each other completely! The resulting gradient is simply prediction minus target: ∂ℒ/∂z = p - y.'}
          </p>

          <h3>
            {isTr
              ? '2. Tersinir Sinir Ağları (Normalizing Flows)'
              : '2. Invertible Neural Networks (Normalizing Flows)'}
          </h3>
          <p>
            {isTr
              ? 'Üretici modellerde (RealNVP, Glow) veri uzayı x ile gizli uzay z arasında tersinir birebir dönüşümler f(x) kullanılır. Ters fonksiyon türev kuralı gereği, yoğunluk dönüşümünde log-Jacobian determinantı log|det J_{f^-1}| = -log|det J_f| eşitliğiyle saniyeler içinde hesaplanır.'
              : 'In generative modeling (RealNVP, Glow), invertible mappings f(x) link data x and latent z. By the inverse derivative theorem, change-of-variables log-Jacobian determinants satisfy log|det J_{f^-1}| = -log|det J_f|, evaluated in milliseconds.'}
          </p>
        </section>

        {/* Interactive Simulator Column */}
        <section className="bridge-interactive-section">
          <h3>
            {isTr ? 'Canlı Kayıp ve Gradyan Simülatörü' : 'Live Loss & Gradient Simulator'}
          </h3>

          <div className="control-group">
            <label className="control-label">
              {isTr ? 'Gerçek Hedef Sınıf (y):' : 'Ground Truth Class (y):'}
            </label>
            <div className="segmented-controls" role="group">
              <button
                type="button"
                className={`choice-btn ${yTrue === 1 ? 'active' : ''}`}
                onClick={() => setYTrue(1)}
              >
                {isTr ? 'Pozitif Sınıf (y = 1)' : 'Positive Class (y = 1)'}
              </button>
              <button
                type="button"
                className={`choice-btn ${yTrue === 0 ? 'active' : ''}`}
                onClick={() => setYTrue(0)}
              >
                {isTr ? 'Negatif Sınıf (y = 0)' : 'Negative Class (y = 0)'}
              </button>
            </div>
          </div>

          <div className="control-group">
            <div className="slider-header">
              <label htmlFor="logit-slider" className="control-label">
                {isTr ? 'Modelin Çıktı Logiti (z):' : 'Model Output Logit (z):'}
              </label>
              <span className="slider-val">z = {logitZ.toFixed(2)}</span>
            </div>
            <input
              id="logit-slider"
              type="range"
              min={-5.0}
              max={5.0}
              step={0.1}
              value={logitZ}
              onChange={(e) => setLogitZ(parseFloat(e.target.value))}
              className="styled-range"
            />
          </div>

          <div className="live-metrics-panel">
            <div className="metric-row">
              <span className="metric-lbl">
                {isTr ? 'Sigmoid Olasılığı (p):' : 'Sigmoid Probability (p):'}
              </span>
              <span className="metric-val highlight">{(res.probability * 100).toFixed(1)}% ({res.probability.toFixed(4)})</span>
            </div>
            <div className="metric-row">
              <span className="metric-lbl">
                {isTr ? 'Sigmoid Türevi σ\'(z):' : 'Sigmoid Derivative σ\'(z):'}
              </span>
              <span className="metric-val">{res.activationDerivative.toFixed(4)}</span>
            </div>
            <div className="metric-row">
              <span className="metric-lbl">
                {isTr ? 'Çapraz Entropi Kaybı (ℒ):' : 'Cross-Entropy Loss (ℒ):'}
              </span>
              <span className="metric-val">{res.loss.toFixed(4)}</span>
            </div>
            <div className="metric-row">
              <span className="metric-lbl">
                <strong>{isTr ? 'Log-Loss Gradyanı (∂ℒ/∂z = p - y):' : 'Log-Loss Gradient (∂ℒ/∂z = p - y):'}</strong>
              </span>
              <span className={`metric-val ${Math.abs(res.gradient) > 0.05 ? 'active-grad' : ''}`}>
                {res.gradient >= 0 ? `+${res.gradient.toFixed(4)}` : res.gradient.toFixed(4)}
              </span>
            </div>
            <div className="metric-row mse-row">
              <span className="metric-lbl">
                {isTr ? 'Karesel Hata (MSE) Gradyanı:' : 'MSE Loss Gradient:'}
              </span>
              <span className="metric-val muted">
                {mseGrad >= 0 ? `+${mseGrad.toFixed(4)}` : mseGrad.toFixed(4)}
              </span>
            </div>
          </div>

          <div className="gradient-bar-container" aria-hidden="true">
            <div className="gauge-label">
              <span>{isTr ? 'Geriye Yayılım Gradyan Şiddeti:' : 'Backprop Gradient Magnitude:'}</span>
              <span>|∂ℒ/∂z| = {Math.abs(res.gradient).toFixed(3)}</span>
            </div>
            <div className="gradient-bar-track">
              <div
                className="gradient-bar-fill"
                style={{ width: `${Math.min(100, Math.abs(res.gradient) * 100)}%` }}
              />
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
