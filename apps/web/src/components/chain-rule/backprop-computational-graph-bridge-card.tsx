'use client';

import React, { useState } from 'react';

type BackpropBridgeCardProps = Readonly<{
  locale: string;
}>;

export function BackpropComputationalGraphBridgeCard({ locale }: BackpropBridgeCardProps) {
  const isTr = locale === 'tr';

  // Interactive toy neuron:
  // Forward:
  // x (input), w (weight), b (bias = 0.5)
  // z = w * x + b
  // a = sigmoid(z) = 1 / (1 + exp(-z))
  // Loss L = 0.5 * (a - y_target)^2
  const [x, setX] = useState<number>(1.5);
  const [w, setW] = useState<number>(1.2);
  const yTarget = 1.0; // target label
  const b = 0.5;

  // Forward calculations
  const z = w * x + b;
  const sigmoid = (val: number) => 1.0 / (1.0 + Math.exp(-val));
  const a = sigmoid(z);
  const loss = 0.5 * Math.pow(a - yTarget, 2);

  // Backward (Chain Rule / Backprop) calculations
  // dL/da = a - yTarget
  const dL_da = a - yTarget;
  // da/dz = sigmoid(z) * (1 - sigmoid(z)) = a * (1 - a)
  const da_dz = a * (1.0 - a);
  // dz/dw = x
  const dz_dw = x;
  // Chain Rule: dL/dw = (dL/da) * (da/dz) * (dz/dw)
  const dL_dz = dL_da * da_dz;
  const dL_dw = dL_dz * dz_dw;

  return (
    <article
      className="viewing-studio-panel ai-bridge-card"
      aria-labelledby="backprop-bridge-title"
    >
      <header className="card-header">
        <span className="source-tag">
          {isTr
            ? 'YAPAY ZEKÂ KÖPRÜSÜ · HESAPLAMA ÇİZGESİ VE GERİYE YAYILIM'
            : 'AI BRIDGE · COMPUTATIONAL GRAPH & BACKPROPAGATION'}
        </span>
        <h2 id="backprop-bridge-title" className="card-title">
          {isTr
            ? 'Derin Öğrenmede Geriye Yayılım (Backprop) ve Zincir Kuralı'
            : 'Backpropagation and Chain Rule in Deep Learning'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Milyarlarca parametreli derin yapay sinir ağları (GPT-4, Claude, Gemini) ağırlıklarını Thomas 3.6 Zincir Kuralı\'nın yönlendirilmiş hesaplama çizgesi (DAG) üzerinde tersten işletilmesiyle (Reverse-Mode Automatic Differentiation) eğitir.'
            : 'Modern deep neural networks (GPT-4, Claude, Gemini) update billions of parameters via Thomas 3.6 Chain Rule applied backwards along a directed acyclic graph (Reverse-Mode Automatic Differentiation).'}
        </p>
      </header>

      <div className="bridge-content-grid">
        {/* Core Concepts */}
        <section className="bridge-theory-section">
          <h3>
            {isTr
              ? '1. Hesaplama Çizgesi (Computational Graph) ve İleri Geçiş (Forward Pass)'
              : '1. Computational Graph and Forward Pass'}
          </h3>
          <p>
            {isTr ? (
              <>
                Bir yapay sinir ağındaki her matematiksel işlem (çarpma, toplama, aktivasyon, hata fonksiyonu) bir düğüm (node) oluşturur.
                İleri geçişte girdi verisi x katmanlar boyunca ilerleyerek ara durumları (z, a) ve nihai hata değerini (ℒ) üretir:
                <br />
                <strong>{'x \\xrightarrow{\\times w + b} z \\xrightarrow{\\sigma} a \\xrightarrow{\\frac{1}{2}(a - y)^2} \\mathcal{L}'}</strong>
              </>
            ) : (
              <>
                Every mathematical operation in a neural net (multiply, add, activation, loss) represents a node in a directed acyclic graph.
                In the forward pass, input x flows through layers to produce intermediate activations (z, a) and the scalar loss (ℒ):
                <br />
                <strong>{'x \\xrightarrow{\\times w + b} z \\xrightarrow{\\sigma} a \\xrightarrow{\\frac{1}{2}(a - y)^2} \\mathcal{L}'}</strong>
              </>
            )}
          </p>

          <h3>
            {isTr
              ? '2. Geriye Yayılım (Backward Pass): Leibniz Zincir Kuralının Tersine İşletimi'
              : '2. Backward Pass: Reversing the Leibniz Chain Rule'}
          </h3>
          <p>
            {isTr ? (
              <>
                Optimizasyon algoritması (SGD/Adam), ağın ağırlıklarını hatayı azaltacak yönde güncellemek için ağırlığa göre kısmi türevi (<code>∂ℒ/∂w</code>) arar.
                Thomas 3.6 çok kademeli zincir kuralı gereğince:
                <br />
                <strong>{'\\frac{\\partial \\mathcal{L}}{\\partial w} = \\frac{\\partial \\mathcal{L}}{\\partial a} \\cdot \\frac{\\partial a}{\\partial z} \\cdot \\frac{\\partial z}{\\partial w}'}</strong>
                <br />
                Her katman sadece kendi yerel türevini (local gradient) hesaplar ve arkadan gelen gradyan sinyaliyle çarparak bir önceki katmana devreder.
              </>
            ) : (
              <>
                Optimizers (SGD/Adam) require the loss gradient with respect to weights (<code>∂ℒ/∂w</code>) to adjust parameters.
                By Thomas 3.6 multi-stage chain rule:
                <br />
                <strong>{'\\frac{\\partial \\mathcal{L}}{\\partial w} = \\frac{\\partial \\mathcal{L}}{\\partial a} \\cdot \\frac{\\partial a}{\\partial z} \\cdot \\frac{\\partial z}{\\partial w}'}</strong>
                <br />
                Each layer computes only its local derivative, multiplies it with the upstream gradient, and passes the signal backward.
              </>
            )}
          </p>
        </section>

        {/* Interactive Parameter Experiment */}
        <section className="bridge-interactive-section">
          <div className="experiment-card">
            <h3 className="experiment-title">
              {isTr
                ? '🔬 Canlı Yapay Nöron Gradyan Akışı (Forward & Backward Simülasyonu)'
                : '🔬 Live Artificial Neuron Gradient Flow (Forward & Backward Simulation)'}
            </h3>
            <p className="experiment-desc">
              {isTr
                ? 'Aşağıdaki girdi (x) ve ağırlığı (w) değiştirin. Ara durumları, yerel türevleri ve geriye doğru biriken gradyan akışını izleyin:'
                : 'Adjust input (x) and weight (w) below. Observe intermediate states, local derivatives, and accumulated backward gradient flow:'}
            </p>

            <div className="controls-row">
              <div className="control-group">
                <label htmlFor="ai-input-x">
                  {isTr ? 'Girdi (x):' : 'Input (x):'} <strong>{x.toFixed(2)}</strong>
                </label>
                <input
                  id="ai-input-x"
                  type="range"
                  min="-3.0"
                  max="3.0"
                  step="0.1"
                  value={x}
                  onChange={(e) => setX(parseFloat(e.target.value))}
                  className="range-slider"
                />
              </div>

              <div className="control-group">
                <label htmlFor="ai-weight-w">
                  {isTr ? 'Ağırlık (w):' : 'Weight (w):'} <strong>{w.toFixed(2)}</strong>
                </label>
                <input
                  id="ai-weight-w"
                  type="range"
                  min="-3.0"
                  max="3.0"
                  step="0.1"
                  value={w}
                  onChange={(e) => setW(parseFloat(e.target.value))}
                  className="range-slider"
                />
              </div>
            </div>

            {/* Computational Pipeline Diagram */}
            <div className="pipeline-flow-diagram" style={{ marginTop: '1rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                  gap: '0.75rem',
                  padding: '1rem',
                  background: 'rgba(0, 0, 0, 0.25)',
                  borderRadius: '0.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                {/* Stage 1 */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                    {isTr ? 'Girdi & Ağırlık' : 'Input & Weight'}
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#38bdf8' }}>
                    x={x.toFixed(2)}, w={w.toFixed(2)}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#cbd5e1', marginTop: '0.25rem' }}>
                    dz/dw = x = <strong>{dz_dw.toFixed(2)}</strong>
                  </div>
                </div>

                {/* Stage 2 */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                    {isTr ? 'Doğrusal Aşama z' : 'Linear Stage z'}
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#a78bfa' }}>
                    z = {z.toFixed(2)}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#cbd5e1', marginTop: '0.25rem' }}>
                    da/dz = σ&apos;(z) = <strong>{da_dz.toFixed(3)}</strong>
                  </div>
                </div>

                {/* Stage 3 */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                    {isTr ? 'Aktivasyon a' : 'Activation a'}
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#34d399' }}>
                    a = {a.toFixed(3)}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#cbd5e1', marginTop: '0.25rem' }}>
                    dL/da = a - y = <strong>{dL_da.toFixed(3)}</strong>
                  </div>
                </div>

                {/* Stage 4 */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                    {isTr ? 'Hata Kaybı (Loss)' : 'Loss Value'}
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#f87171' }}>
                    ℒ = {loss.toFixed(4)}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#fbbf24', marginTop: '0.25rem' }}>
                    dL/dw = <strong>{dL_dw.toFixed(4)}</strong>
                  </div>
                </div>
              </div>

              {/* Chain Multiplier Summary Box */}
              <div
                style={{
                  marginTop: '0.75rem',
                  padding: '0.75rem 1rem',
                  background: 'rgba(56, 189, 248, 0.08)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                }}
              >
                <strong>{isTr ? 'Geriye Doğru Çarpan Zinciri:' : 'Backward Multiplier Chain:'}</strong>{' '}
                <code>
                  dL/dw = ({dL_da.toFixed(3)}) × ({da_dz.toFixed(3)}) × ({dz_dw.toFixed(2)}) ={' '}
                  <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>{dL_dw.toFixed(4)}</span>
                </code>
              </div>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
