'use client';

import React, { useState } from 'react';

type PeriodicLossBridgeCardProps = Readonly<{
  locale: string;
}>;

export function PeriodicLossBridgeCard({ locale }: PeriodicLossBridgeCardProps) {
  const isTr = locale === 'tr';
  const [freq, setFreq] = useState<number>(2);
  const [pos, setPos] = useState<number>(1.0);

  // PE component: f(pos) = sin(freq * pos)
  // Derivative: f'(pos) = freq * cos(freq * pos)
  const peVal = Math.sin(freq * pos);
  const dPeVal = freq * Math.cos(freq * pos);

  return (
    <article
      className="viewing-studio-panel ai-bridge-card"
      aria-labelledby="periodic-bridge-title"
    >
      <header className="card-header">
        <span className="source-tag">
          {isTr
            ? 'YAPAY ZEKÂ KÖPRÜSÜ · PERİYODİK ÖZELLİK VE GRADİYANLAR'
            : 'AI BRIDGE · PERIODIC FEATURE & GRADIENTS'}
        </span>
        <h2 id="periodic-bridge-title" className="card-title">
          {isTr
            ? 'Transformer Konum Kodlaması ve SIREN Ağlarında Trigonometrik Türevler'
            : 'Trigonometric Derivatives in Transformer Positional Encoding & SIREN Networks'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Sinüs ve kosinüsün türevleri, doğal dil işlemedeki (NLP) Transformer dikkat mekanizmalarında ve sinirsel 3B sahne temsilinde (NeRF / SIREN) temel yapı taşıdır.'
            : 'Derivatives of sine and cosine form the bedrock of Transformer attention in NLP and neural implicit scene representations (NeRF / SIREN).'}
        </p>
      </header>

      <div className="bridge-content-grid">
        {/* Core Concepts */}
        <section className="bridge-theory-section">
          <h3>
            {isTr
              ? '1. Transformer Sinüzoidal Pozisyon Kodlaması (Vaswani et al.)'
              : '1. Transformer Sinusoidal Positional Encoding (Vaswani et al.)'}
          </h3>
          <p>
            {isTr ? (
              <>
                Kendi kendine dikkat (Self-Attention) katmanları kelimelerin sırasını bilmez. Transformer modelleri her kelime konumuna (<code>pos</code>) benzersiz bir sinüzoidal vektör ekler:
                <br />
                <strong>{"$PE_{(pos, 2i)} = \\sin(\\omega_i \\cdot pos), \\quad PE_{(pos, 2i+1)} = \\cos(\\omega_i \\cdot pos)$"}</strong>
                <br />
                Sinüs ve kosinüsün türevleri sayesinde, model herhangi bir göreceli mesafeyi ($pos + k$) doğrusal bir projeksiyon rotasyon matrisi olarak öğrenebilir.
              </>
            ) : (
              <>
                Self-Attention is permutation invariant. Transformers inject sequence order by adding sinusoidal vectors to token embeddings:
                <br />
                <strong>{"$PE_{(pos, 2i)} = \\sin(\\omega_i \\cdot pos), \\quad PE_{(pos, 2i+1)} = \\cos(\\omega_i \\cdot pos)$"}</strong>
                <br />
                Because derivatives cycle between sine and cosine, any fixed offset $pos + k$ can be represented as a linear rotation of $PE_{pos}$.
              </>
            )}
          </p>

          <h3>
            {isTr
              ? '2. SIREN: Sinüs Aktivasyonlu Sinir Ağları ve Yüksek Mertebe Korunumu'
              : '2. SIREN: Sinusoidal Activation Networks & High-Order Preservation'}
          </h3>
          <p>
            {isTr ? (
              <>
                Geleneksel ReLU ağlarının ikinci türevi sıfırdır, bu yüzden dalga denklemleri veya Laplace operatörünü ($\nabla^2 f$) öğrenemezler.
                SIREN mimarisinde aktivasyon fonksiyonu doğrudan $\phi(x) = \sin(\omega_0 x)$ olarak seçilir.
                Sinüsün türevi kosinüs, kosinüsün türevi tekrar sinüs olduğundan türevler asla sönümlenmez ve sonsuz mertebeden diferansiyel denklemler tam doğrulukla çözülür.
              </>
            ) : (
              <>
                Standard ReLU networks have zero second derivatives, rendering them incapable of modeling boundary value wave equations or Laplacians ($\nabla^2 f$).
                SIREN uses periodic activations $\phi(x) = \sin(\omega_0 x)$. Since trigonometric derivatives cycle perpetually, high-order derivatives never vanish.
              </>
            )}
          </p>
        </section>

        {/* Interactive Parameter Experiment */}
        <section className="bridge-interactive-section">
          <div className="experiment-card">
            <h3 className="experiment-title">
              {isTr
                ? '🔬 Canlı Gradyan Ölçekleme Deneyi: d/d(pos) [sin(ω · pos)]'
                : '🔬 Live Gradient Scaling Experiment: d/d(pos) [sin(ω · pos)]'}
            </h3>
            <p className="experiment-desc">
              {isTr
                ? 'Frekans (ω) arttıkça dalga sıklaşır ve teğet eğiminin genliği ω çarpanıyla doğrudan ölçeklenir:'
                : 'As frequency (ω) increases, oscillations tighten and derivative amplitude scales directly by ω:'}
            </p>

            <div className="controls-row">
              <div className="control-group">
                <label htmlFor="freq-select">
                  {isTr ? 'Frekans ω:' : 'Frequency ω:'}
                </label>
                <div className="button-group" id="freq-select">
                  {[1, 2, 4, 8].map((f) => (
                    <button
                      key={f}
                      type="button"
                      className={`btn btn-sm ${freq === f ? 'btn-active' : 'btn-outline'}`}
                      onClick={() => setFreq(f)}
                    >
                      ω = {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-group">
                <label htmlFor="pos-slider">
                  {isTr ? 'Konum (pos):' : 'Position (pos):'} <strong>{pos.toFixed(2)}</strong>
                </label>
                <input
                  id="pos-slider"
                  type="range"
                  min="0"
                  max="3.14"
                  step="0.05"
                  value={pos}
                  onChange={(e) => setPos(parseFloat(e.target.value))}
                  className="range-slider"
                />
              </div>
            </div>

            <div className="experiment-results">
              <div className="result-metric">
                <span className="metric-label">{isTr ? 'Özellik Değeri PE:' : 'Feature PE:'}</span>
                <span className="metric-value font-mono">
                  sin({freq} · {pos.toFixed(2)}) = <strong>{peVal.toFixed(4)}</strong>
                </span>
              </div>
              <div className="result-metric highlight">
                <span className="metric-label">{isTr ? 'Konumsal Gradyan ∂PE/∂pos:' : 'Positional Gradient ∂PE/∂pos:'}</span>
                <span className="metric-value font-mono">
                  {freq} · cos({freq} · {pos.toFixed(2)}) = <strong>{dPeVal.toFixed(4)}</strong>
                </span>
              </div>
              <div className="metric-subtext">
                {isTr
                  ? `Maksimum türev genliği: ±${freq}.00 (Yüksek frekanslı katmanlarda gradyan patlamasını önlemek için ağırlıklar 1/ω ile ilklendirilir).`
                  : `Peak derivative amplitude: ±${freq}.00 (Weights are initialized with 1/ω to prevent exploding gradients in high-frequency bands).`}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="comparison-table-wrapper">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>{isTr ? 'Matematiksel İlke (Thomas 3.5)' : 'Mathematical Principle (Thomas 3.5)'}</th>
              <th>{isTr ? 'Analitik Türev Kuralı' : 'Analytical Derivative Rule'}</th>
              <th>{isTr ? 'Yapay Zekâ ve Bilgisayar Bilimi Karşılığı' : 'AI & Computing Application'}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>{isTr ? 'Sinüs Türevi' : 'Sine Derivative'}</strong></td>
              <td>{"$\\frac{d}{dx}[\\sin x] = \\cos x$"}</td>
              <td>{isTr ? 'Transformer konumsal temsilinde faz kayması' : 'Phase-shift in Transformer positional representations'}</td>
            </tr>
            <tr>
              <td><strong>{isTr ? 'Periyodik Çevrim' : 'Periodic Cycling'}</strong></td>
              <td>{"$f^{(4)}(x) = f(x)$"}</td>
              <td>{isTr ? 'SIREN ağlarında sonsuz mertebeli dalga ve diferansiyel denklem çözümü' : 'Infinite-order wave & PDE solving in SIREN neural fields'}</td>
            </tr>
            <tr>
              <td><strong>{isTr ? 'Frekans Zinciri' : 'Frequency Scaling'}</strong></td>
              <td>{"$\\frac{d}{dx}[\\sin(\\omega x)] = \\omega \\cos(\\omega x)$"}</td>
              <td>{isTr ? 'NeRF / Fourier özelliklerinde yüksek frekanslı gradyan kontrolü' : 'High-frequency gradient dynamics in NeRF & Fourier features'}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>
  );
}
