'use client';

import React, {useState} from 'react';
import {evaluateSubgradientRelu} from '@calculus/math-core';

type ReluSubgradientBridgeCardProps = Readonly<{
  locale: string;
}>;

export function ReluSubgradientBridgeCard({locale}: ReluSubgradientBridgeCardProps) {
  const isTr = locale === 'tr';
  const [probeX, setProbeX] = useState<number>(0.0);
  const [chosenSubgradient, setChosenSubgradient] = useState<number>(0.0);

  const evalResult = evaluateSubgradientRelu(probeX);

  return (
    <div
      className="viewing-studio-panel"
      style={{
        border: '1px solid #0284c7',
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(8, 14, 26, 0.95) 100%)'
      }}
    >
      <div className="panel-header">
        <h2 className="panel-title" style={{color: '#38bdf8'}}>
          {isTr
            ? '🤖 AI ve Derin Öğrenme Köprüsü: ReLU Aktivasyonu ve Alt-Gradyan (Subgradient)'
            : '🤖 AI & Deep Learning Bridge: ReLU Activation & Subgradient Calculus'}
        </h2>
        <span
          id="relu-differentiable-badge"
          className="sample-badge"
          style={{
            borderColor: evalResult.isDifferentiable ? '#10b981' : '#f59e0b',
            color: evalResult.isDifferentiable ? '#34d399' : '#fbbf24',
            background: evalResult.isDifferentiable
              ? 'rgba(16, 185, 129, 0.15)'
              : 'rgba(245, 158, 11, 0.15)'
          }}
        >
          {evalResult.isDifferentiable
            ? (isTr ? '✅ Klasik Türevli' : '✅ Differentiable')
            : (isTr ? '⚠️ Köşe Noktası: Alt-Gradyan [0, 1]' : '⚠️ Non-Smooth: Subgradient [0, 1]')}
        </span>
      </div>

      <p style={{fontSize: '13px', color: '#94a3b8', lineHeight: '1.5', margin: '4px 0 12px 0'}}>
        {isTr
          ? 'Modern yapay sinir ağlarının en popüler aktivasyon fonksiyonu olan ReLU (Rectified Linear Unit, f(x) = max(0, x)), x = 0 noktasında bir kırılma köşesine sahiptir. Soldan yaklaşan türev 0 iken, sağdan yaklaşan türev 1’dir. Tek taraflı türevler eşit olmadığı için klasik türev yoktur. Derin öğrenme çerçeveleri (PyTorch, TensorFlow) bu sorunu konveks optimizasyonun alt-gradyan (subdifferential) teorisiyle aşar.'
          : 'The dominant activation function in modern deep networks, ReLU (f(x) = max(0, x)), has a sharp corner at x = 0. The left-hand directional derivative is 0, while the right-hand derivative is 1. Because the one-sided derivatives do not match, the classical derivative does not exist. Frameworks like PyTorch and TensorFlow resolve this via convex subgradient calculus.'}
      </p>

      {/* Interactive Controls */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
          margin: '12px 0'
        }}
      >
        {/* Probe X Control */}
        <div style={{background: 'rgba(30, 41, 59, 0.7)', padding: '12px', borderRadius: '8px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '6px'}}>
            <span style={{fontSize: '12px', color: '#cbd5e1'}}>
              {isTr ? 'Girdi Noktası (x):' : 'Input Point (x):'}
            </span>
            <span style={{fontSize: '12px', fontWeight: 'bold', color: '#38bdf8'}}>
              x = {probeX.toFixed(2)}
            </span>
          </div>
          <input
            id="relu-x-slider"
            type="range"
            min={-2.0}
            max={2.0}
            step={0.05}
            value={probeX}
            onChange={(e) => setProbeX(Number(e.target.value))}
            className="styled-slider"
            aria-label={isTr ? 'ReLU girdi noktası x' : 'ReLU input point x'}
          />
          <div style={{display: 'flex', gap: '6px', marginTop: '8px'}}>
            <button
              id="btn-relu-x-neg"
              type="button"
              className="quick-step-btn"
              onClick={() => setProbeX(-1.0)}
            >
              x = -1.0
            </button>
            <button
              id="btn-relu-x-zero"
              type="button"
              className="quick-step-btn"
              style={{borderColor: '#fbbf24', color: '#fbbf24'}}
              onClick={() => setProbeX(0.0)}
            >
              x = 0.0 ({isTr ? 'Kırılma' : 'Corner'})
            </button>
            <button
              id="btn-relu-x-pos"
              type="button"
              className="quick-step-btn"
              onClick={() => setProbeX(1.0)}
            >
              x = +1.0
            </button>
          </div>
        </div>

        {/* Subgradient Selector at x = 0 */}
        <div style={{background: 'rgba(30, 41, 59, 0.7)', padding: '12px', borderRadius: '8px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '6px'}}>
            <span style={{fontSize: '12px', color: '#cbd5e1'}}>
              {isTr ? 'Seçilen Alt-Gradyan (g ∈ ∂f):' : 'Selected Subgradient (g ∈ ∂f):'}
            </span>
            <span style={{fontSize: '12px', fontWeight: 'bold', color: '#a78bfa'}}>
              g = {evalResult.isDifferentiable ? evalResult.leftDerivative.toFixed(2) : chosenSubgradient.toFixed(2)}
            </span>
          </div>
          <input
            id="subgradient-slider"
            type="range"
            min={0.0}
            max={1.0}
            step={0.05}
            value={chosenSubgradient}
            disabled={evalResult.isDifferentiable}
            onChange={(e) => setChosenSubgradient(Number(e.target.value))}
            className="styled-slider"
            aria-label={isTr ? 'Alt-gradyan eğimi g' : 'Subgradient slope g'}
          />
          <div style={{display: 'flex', gap: '6px', marginTop: '8px'}}>
            <button
              type="button"
              className="quick-step-btn"
              disabled={evalResult.isDifferentiable}
              onClick={() => setChosenSubgradient(0.0)}
            >
              PyTorch: g=0.0
            </button>
            <button
              type="button"
              className="quick-step-btn"
              disabled={evalResult.isDifferentiable}
              onClick={() => setChosenSubgradient(0.5)}
            >
              Simetrik: g=0.5
            </button>
            <button
              type="button"
              className="quick-step-btn"
              disabled={evalResult.isDifferentiable}
              onClick={() => setChosenSubgradient(1.0)}
            >
              Üst Limit: g=1.0
            </button>
          </div>
        </div>
      </div>

      {/* Derivative Analysis Metric Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '10px',
          marginTop: '12px'
        }}
      >
        <div style={{background: 'rgba(15, 23, 42, 0.6)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid #38bdf8'}}>
          <div style={{fontSize: '11px', color: '#94a3b8'}}>{isTr ? 'Fonksiyon Değeri' : 'Function Value'}</div>
          <div style={{fontSize: '15px', fontWeight: 'bold', color: '#f8fafc', marginTop: '2px'}}>
            f({probeX.toFixed(2)}) = {evalResult.value.toFixed(2)}
          </div>
        </div>

        <div style={{background: 'rgba(15, 23, 42, 0.6)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid #38bdf8'}}>
          <div style={{fontSize: '11px', color: '#38bdf8'}}>{isTr ? 'Sol Türev (h → 0⁻)' : 'Left Derivative'}</div>
          <div style={{fontSize: '15px', fontWeight: 'bold', color: '#38bdf8', marginTop: '2px'}}>
            f&apos;₋({probeX.toFixed(2)}) = {evalResult.leftDerivative.toFixed(1)}
          </div>
        </div>

        <div style={{background: 'rgba(15, 23, 42, 0.6)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid #f472b6'}}>
          <div style={{fontSize: '11px', color: '#f472b6'}}>{isTr ? 'Sağ Türev (h → 0⁺)' : 'Right Derivative'}</div>
          <div style={{fontSize: '15px', fontWeight: 'bold', color: '#f472b6', marginTop: '2px'}}>
            f&apos;₊({probeX.toFixed(2)}) = {evalResult.rightDerivative.toFixed(1)}
          </div>
        </div>

        <div style={{background: 'rgba(15, 23, 42, 0.6)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid #a78bfa'}}>
          <div style={{fontSize: '11px', color: '#a78bfa'}}>{isTr ? 'Alt-Diferansiyel ∂f(x)' : 'Subdifferential ∂f(x)'}</div>
          <div style={{fontSize: '15px', fontWeight: 'bold', color: '#a78bfa', marginTop: '2px'}}>
            [{evalResult.subgradientRange[0].toFixed(1)}, {evalResult.subgradientRange[1].toFixed(1)}]
          </div>
        </div>
      </div>

      {/* Deep Learning Takeaway Note */}
      <div
        style={{
          marginTop: '12px',
          padding: '10px 14px',
          background: 'rgba(2, 132, 199, 0.1)',
          border: '1px solid rgba(2, 132, 199, 0.3)',
          borderRadius: '6px',
          fontSize: '12px',
          color: '#bae6fd',
          lineHeight: '1.5'
        }}
      >
        <strong>{isTr ? 'PyTorch & TensorFlow Ters Yayılım Kuralı:' : 'PyTorch & TensorFlow Autograd Rule:'}</strong>{' '}
        {isTr
          ? 'PyTorch `torch.relu` motoru, x = 0 noktasında f\'(0) = 0 seçimini yapar (d/dx relu(x)|_{x=0} = 0). Bu, alt-gradyan aralığı [0, 1] içindeki geçerli bir elemandır ve gradyan inişi (SGD/Adam) algoritmalarının sonsuz döngüye girmeden küresel minimuma yakınsamasını garanti eder.'
          : 'PyTorch\'s `torch.relu` autograd engine chooses f\'(0) = 0 when x = 0 (d/dx relu(x)|_{x=0} = 0). This choice belongs to the valid subdifferential interval [0, 1], guaranteeing that gradient descent (SGD/Adam) converges reliably.'}
      </div>
    </div>
  );
}
