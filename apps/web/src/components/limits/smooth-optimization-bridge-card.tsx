'use client';

import React, {useState} from 'react';
import {evaluateSmoothSurrogate} from '@calculus/math-core';

type SmoothOptimizationBridgeCardProps = Readonly<{
  locale: string;
}>;

export function SmoothOptimizationBridgeCard({locale}: SmoothOptimizationBridgeCardProps) {
  const isTr = locale === 'tr';
  const [probeX, setProbeX] = useState<number>(0.2);
  const [sharpnessK, setSharpnessK] = useState<number>(4.0);

  const evalResult = evaluateSmoothSurrogate(probeX, sharpnessK);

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
            ? '🤖 AI ve Optimizasyon Köprüsü: Süreklilik Neden Gradyan İnişinin Ön Şartıdır?'
            : '🤖 AI & Optimization Bridge: Why Continuity is Mandatory for Gradient Descent'}
        </h2>
        <span
          id="surrogate-gradient-badge"
          className="sample-badge"
          style={{
            borderColor: evalResult.sigmoidDerivative > 0.01 ? '#10b981' : '#f59e0b',
            color: evalResult.sigmoidDerivative > 0.01 ? '#34d399' : '#fbbf24',
            background: evalResult.sigmoidDerivative > 0.01
              ? 'rgba(16, 185, 129, 0.15)'
              : 'rgba(245, 158, 11, 0.15)'
          }}
        >
          {evalResult.sigmoidDerivative > 0.01
            ? (isTr ? '✅ Sürekli ve Eğitilebilir Gradyan' : '✅ Continuous Differentiable Gradient')
            : (isTr ? '⚠️ Doygunluk / Yok Olan Gradyan' : '⚠️ Vanishing Gradient')}
        </span>
      </div>

      <p style={{fontSize: '13px', color: '#94a3b8', lineHeight: '1.5', margin: '4px 0 12px 0'}}>
        {isTr
          ? 'Derin öğrenmede yapay sinir ağları milyarlarca ağırlık parametresini gradyan inişi (SGD, Adam) ile günceller. Eğer bir fonksiyon süreksizse (örneğin Heaviside basamak fonksiyonu veya ayrık argmax), türevi sıçrama anında tanımsız, diğer her yerde ise tam olarak sıfırdır (∇L = 0). Bu durumda ağ hiçbir şey öğrenemez! Yapay zekâ, süreksiz kararları sıcaklık/diklik parametreli sürekli yaklaşımlarla (Sigmoid, Softmax) çözer.'
          : 'Deep networks optimize billions of parameters using gradient descent. If an activation or loss function is discontinuous (like the Heaviside step or discrete argmax), its derivative is zero almost everywhere and undefined at the jump (∇L = 0). Backpropagation completely stalls! Modern AI resolves this by replacing discrete discontinuous switches with smooth, continuous surrogate functions like Sigmoid and temperature-scaled Softmax.'}
      </p>

      {/* Interactive Sliders */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
          margin: '12px 0'
        }}
      >
        {/* Input Point X Slider */}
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
            id="surrogate-x-slider"
            type="range"
            min={-3.0}
            max={3.0}
            step={0.1}
            value={probeX}
            onChange={(e) => setProbeX(Number(e.target.value))}
            className="styled-slider"
            aria-label={isTr ? 'Girdi noktası x' : 'Input point x'}
          />
          <div style={{display: 'flex', gap: '6px', marginTop: '8px'}}>
            <button
              id="btn-probe-neg"
              type="button"
              className="quick-step-btn"
              onClick={() => setProbeX(-1.5)}
            >
              x = -1.5
            </button>
            <button
              id="btn-probe-zero"
              type="button"
              className="quick-step-btn"
              onClick={() => setProbeX(0.0)}
            >
              x = 0.0 ({isTr ? 'Geçiş' : 'Center'})
            </button>
            <button
              id="btn-probe-pos"
              type="button"
              className="quick-step-btn"
              onClick={() => setProbeX(1.5)}
            >
              x = +1.5
            </button>
          </div>
        </div>

        {/* Sharpness K / Inverse Temperature Slider */}
        <div style={{background: 'rgba(30, 41, 59, 0.7)', padding: '12px', borderRadius: '8px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '6px'}}>
            <span style={{fontSize: '12px', color: '#cbd5e1'}}>
              {isTr ? 'Diklik / Ters Sıcaklık (k = 1/T):' : 'Sharpness / Inverse Temp (k = 1/T):'}
            </span>
            <span style={{fontSize: '12px', fontWeight: 'bold', color: '#a78bfa'}}>
              k = {sharpnessK.toFixed(1)}
            </span>
          </div>
          <input
            id="surrogate-k-slider"
            type="range"
            min={0.5}
            max={20.0}
            step={0.5}
            value={sharpnessK}
            onChange={(e) => setSharpnessK(Number(e.target.value))}
            className="styled-slider"
            aria-label={isTr ? 'Diklik parametresi k' : 'Sharpness parameter k'}
          />
          <div style={{display: 'flex', gap: '6px', marginTop: '8px'}}>
            <button
              id="btn-k-smooth"
              type="button"
              className="quick-step-btn"
              onClick={() => setSharpnessK(1.0)}
            >
              k = 1.0 ({isTr ? 'Yumuşak' : 'Smooth'})
            </button>
            <button
              id="btn-k-std"
              type="button"
              className="quick-step-btn"
              onClick={() => setSharpnessK(4.0)}
            >
              k = 4.0 ({isTr ? 'Standart' : 'Default'})
            </button>
            <button
              id="btn-k-sharp"
              type="button"
              className="quick-step-btn"
              onClick={() => setSharpnessK(16.0)}
            >
              k = 16.0 ({isTr ? 'Sert Basamak' : 'Near-Step'})
            </button>
          </div>
        </div>
      </div>

      {/* Numerical Metrics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '10px',
          marginTop: '12px'
        }}
      >
        <div style={{background: 'rgba(15, 23, 42, 0.6)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid #ef4444'}}>
          <div style={{fontSize: '11px', color: '#f87171'}}>{isTr ? 'Süreksiz Basamak U(x)' : 'Discontinuous Step U(x)'}</div>
          <div style={{fontSize: '15px', fontWeight: 'bold', color: '#f8fafc', marginTop: '2px'}}>
            U({probeX.toFixed(2)}) = {evalResult.stepValue.toFixed(1)}
          </div>
          <div style={{fontSize: '10px', color: '#94a3b8', marginTop: '2px'}}>
            {isTr ? 'Türevi = 0 (Öğrenemez)' : 'Derivative = 0 (Stalls)'}
          </div>
        </div>

        <div style={{background: 'rgba(15, 23, 42, 0.6)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid #38bdf8'}}>
          <div style={{fontSize: '11px', color: '#38bdf8'}}>{isTr ? 'Sürekli Sigmoid σ(kx)' : 'Continuous Sigmoid σ(kx)'}</div>
          <div style={{fontSize: '15px', fontWeight: 'bold', color: '#38bdf8', marginTop: '2px'}}>
            σ({(sharpnessK * probeX).toFixed(2)}) = {evalResult.sigmoidValue.toFixed(4)}
          </div>
          <div style={{fontSize: '10px', color: '#34d399', marginTop: '2px'}}>
            {isTr ? 'Her yerde sürekli' : 'Continuous everywhere'}
          </div>
        </div>

        <div style={{background: 'rgba(15, 23, 42, 0.6)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid #34d399'}}>
          <div style={{fontSize: '11px', color: '#34d399'}}>{isTr ? 'Ters Yayılım Gradyanı (dσ/dx)' : 'Backprop Gradient'}</div>
          <div style={{fontSize: '15px', fontWeight: 'bold', color: '#34d399', marginTop: '2px'}}>
            ∇σ = {evalResult.sigmoidDerivative.toFixed(4)}
          </div>
          <div style={{fontSize: '10px', color: '#38bdf8', marginTop: '2px'}}>
            k · σ(1 - σ) &gt; 0
          </div>
        </div>

        <div style={{background: 'rgba(15, 23, 42, 0.6)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid #a78bfa'}}>
          <div style={{fontSize: '11px', color: '#a78bfa'}}>{isTr ? 'Yaklaşım Hatası |U - σ|' : 'Surrogate Gap |U - σ|'}</div>
          <div style={{fontSize: '15px', fontWeight: 'bold', color: '#a78bfa', marginTop: '2px'}}>
            Δ = {evalResult.difference.toFixed(4)}
          </div>
        </div>
      </div>

      {/* Transformer Temperature Scaling Note */}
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
        <strong>{isTr ? 'LLM ve Transformer Sıcaklık (Temperature) Parametresi:' : 'LLM & Transformer Temperature Scaling:'}</strong>{' '}
        {isTr
          ? 'Büyük dil modellerinde Softmax(z / T) fonksiyonunda T → 0 alındığında olasılık dağılımı süreksiz argmax basamağına yaklaşır. Süreklilik olmasaydı self-attention ağırlıkları türetilemezdi. Sıcaklık T > 0 seçimi, matematiksel sürekliliği koruyarak modelin eğitilmesini ve yaratıcı token örneklemesi yapmasını sağlar.'
          : 'In Transformer models, Softmax(z / T) approaches discrete discontinuous argmax as T → 0. Without continuity, self-attention mechanisms would have zero gradients. Maintaining T > 0 guarantees mathematical continuity, enabling backpropagation to train billion-parameter architectures.'}
      </div>
    </div>
  );
}
