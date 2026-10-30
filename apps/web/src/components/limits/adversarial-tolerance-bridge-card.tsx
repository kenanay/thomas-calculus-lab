'use client';

import React, {useState} from 'react';
import {evaluateAdversarialRobustness} from '@calculus/math-core';

type AdversarialToleranceBridgeCardProps = Readonly<{
  locale: string;
}>;

export function AdversarialToleranceBridgeCard({locale}: AdversarialToleranceBridgeCardProps) {
  const isTr = locale === 'tr';
  const [deltaNoise, setDeltaNoise] = useState<number>(0.2);
  const [epsilonTolerance, setEpsilonTolerance] = useState<number>(0.5);

  const evaluation = evaluateAdversarialRobustness(
    'linear-proof',
    epsilonTolerance,
    deltaNoise
  );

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
            ? '🤖 AI ve Sayısal Hesaplama Köprüsü: ε-Ball Adversarial Robustness ve Tolerans'
            : '🤖 AI & Scientific Computing Bridge: ε-Ball Adversarial Robustness & Tolerance'}
        </h2>
        <span
          id="adversarial-status-badge"
          className="sample-badge"
          style={{
            borderColor: evaluation.isRobust ? '#10b981' : '#ef4444',
            color: evaluation.isRobust ? '#34d399' : '#f87171',
            background: evaluation.isRobust
              ? 'rgba(16, 185, 129, 0.15)'
              : 'rgba(239, 68, 68, 0.15)'
          }}
        >
          {evaluation.isRobust
            ? isTr ? '✅ Model Kararlı (Robust)' : '✅ Model Robust'
            : isTr ? '⚠️ Savunmasız (Vulnerable)' : '⚠️ Vulnerable'}
        </span>
      </div>

      <p style={{fontSize: '13px', color: '#94a3b8', lineHeight: '1.5', margin: '4px 0 12px 0'}}>
        {isTr
          ? 'Calculus’teki kesin limit tanımı (0 < |x - c| < δ ⇒ |f(x) - L| < ε), modern yapay zekâda hasmane saldırılara (adversarial attacks) karşı model dayanıklılığının doğrudan matematiksel omurgasıdır. Bir görüntüye veya girdi vektörüne eklenen insan gözüyle fark edilemez δ yarıçaplı gürültü (perturbation), model tahmininde en fazla ne kadar sapma üretir?'
          : 'The precise limit definition (0 < |x - c| < δ ⇒ |f(x) - L| < ε) is the direct mathematical formulation of adversarial robustness in deep learning. Does an imperceptible input noise perturbation of radius δ guarantee that the model output shift remains strictly bounded by tolerance ε?'}
      </p>

      {/* Sliders Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
          marginBottom: '16px'
        }}
      >
        {/* Delta Perturbation Slider */}
        <div style={{background: 'rgba(30, 41, 59, 0.5)', padding: '12px', borderRadius: '6px', border: '1px solid #334155'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
            <label htmlFor="adv-delta-slider" className="control-label" style={{color: '#38bdf8'}}>
              {isTr ? 'Girdi Gürültü Yarıçapı (δ-Ball Perturbation):' : 'Input Noise Radius (δ-Ball Perturbation):'}
            </label>
            <span style={{fontFamily: 'monospace', color: '#38bdf8', fontWeight: 'bold'}}>
              δ = {deltaNoise.toFixed(2)}
            </span>
          </div>
          <input
            id="adv-delta-slider"
            type="range"
            min="0.05"
            max="0.8"
            step="0.05"
            value={deltaNoise}
            onChange={(e) => setDeltaNoise(parseFloat(e.target.value))}
            className="slider-range"
            aria-label={isTr ? 'Hasmane gürültü sürgüsü' : 'Adversarial perturbation slider'}
          />
        </div>

        {/* Epsilon Tolerance Slider */}
        <div style={{background: 'rgba(30, 41, 59, 0.5)', padding: '12px', borderRadius: '6px', border: '1px solid #334155'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
            <label htmlFor="adv-epsilon-slider" className="control-label" style={{color: '#f59e0b'}}>
              {isTr ? 'Çıktı Güvenlik Toleransı (ε Güven Sınırı):' : 'Output Security Tolerance (ε Bound):'}
            </label>
            <span style={{fontFamily: 'monospace', color: '#f59e0b', fontWeight: 'bold'}}>
              ε = {epsilonTolerance.toFixed(2)}
            </span>
          </div>
          <input
            id="adv-epsilon-slider"
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={epsilonTolerance}
            onChange={(e) => setEpsilonTolerance(parseFloat(e.target.value))}
            className="slider-range"
            aria-label={isTr ? 'Çıktı tolerans sürgüsü' : 'Output tolerance slider'}
          />
        </div>
      </div>

      {/* Explanation Box */}
      <div
        className="callout-box"
        style={{
          margin: '0',
          borderColor: evaluation.isRobust ? '#10b981' : '#ef4444'
        }}
      >
        <div style={{fontSize: '12px', lineHeight: '1.5', color: '#cbd5e1'}}>
          <strong style={{color: evaluation.isRobust ? '#34d399' : '#f87171'}}>
            {isTr ? 'Adversarial Teşhis: ' : 'Adversarial Diagnosis: '}
          </strong>
          {isTr ? evaluation.explanationTr : evaluation.explanationEn}
        </div>
        <div style={{fontSize: '11px', color: '#94a3b8', marginTop: '6px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '6px'}}>
          <strong>{isTr ? 'Sayısal Kütüphane Bağlantısı: ' : 'Numerical Library Connection: '}</strong>
          {isTr
            ? 'NumPy ve PyTorch’taki np.isclose(a, b, rtol=1e-5, atol=1e-8) ve torch.allclose fonksiyonları da |a - b| ≤ atol + rtol·|b| biçiminde bir ε-tolerans bandı kurar. Limitlerin kesin tanımı, bilgisayarda "eşitlik" yerine "yeterince yakınlık" kontrolünün matematiksel temelidir.'
            : 'NumPy and PyTorch np.isclose(a, b, rtol=1e-5, atol=1e-8) and torch.allclose test |a - b| ≤ atol + rtol·|b|. The epsilon-delta definition is the exact mathematical origin of computer numerical equality checking.'}
        </div>
      </div>
    </div>
  );
}
