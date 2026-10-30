'use client';

import React, {useState} from 'react';
import {DualNumberOps} from '@calculus/math-core';

type AutodiffDualNumberBridgeCardProps = Readonly<{
  locale: string;
}>;

const PRESET_X = [
  {val: 0.0, id: 'btn-dual-0_0'},
  {val: 1.0, id: 'btn-dual-1_0'},
  {val: 2.0, id: 'btn-dual-2_0'},
  {val: 3.0, id: 'btn-dual-3_0'}
];

export function AutodiffDualNumberBridgeCard({locale}: AutodiffDualNumberBridgeCardProps) {
  const isTr = locale === 'tr';
  const [xVal, setXVal] = useState<number>(3.0);

  // Compute dual evaluation: f(X) = X^2 - 2X where X = x + 1ε
  const xDual = DualNumberOps.variable(xVal);
  const xSquared = DualNumberOps.square(xDual);
  const twoX = DualNumberOps.scale(xDual, 2.0);
  const resultDual = DualNumberOps.sub(xSquared, twoX);

  return (
    <section className="loss-gradient-bridge-card" aria-labelledby="autodiff-bridge-title">
      <header className="bridge-header">
        <span className="source-tag">
          {isTr ? 'KÖPRÜ: AI & OTOMATİK TÜREVLEME' : 'BRIDGE: AI & AUTOMATIC DIFFERENTIATION'}
        </span>
        <h2 id="autodiff-bridge-title" className="bridge-title">
          {isTr
            ? 'Dual Sayılar ve İleri Yönlü Otomatik Türevleme (Forward Autodiff)'
            : 'Dual Numbers & Forward-Mode Automatic Differentiation'}
        </h2>
        <p className="bridge-desc">
          {isTr
            ? 'Modern yapay zekâ (PyTorch, JAX), türevleri yaklaşık fark bölümleriyle değil; hesaplama çizgesinde her işlemi (f(x), f\'(x)) çifti olarak taşıyan dual sayı aritmetiğiyle sıfır yuvarlama hatasıyla hesaplar.'
            : 'Modern AI frameworks (PyTorch, JAX) do not evaluate derivatives via approximate differences; they propagate values and exact derivatives simultaneously using dual number arithmetic (ε² = 0) with zero approximation error.'}
        </p>
      </header>

      <div className="bridge-body">
        {/* Controls */}
        <div className="bridge-controls">
          <div className="control-group">
            <label htmlFor="dual-x-input" className="control-label">
              {isTr ? 'Girdi Değeri x:' : 'Input Value x:'}
            </label>
            <div className="control-row">
              <input
                id="dual-x-input"
                type="number"
                step="0.5"
                min="-5"
                max="5"
                value={xVal}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  if (Number.isFinite(val)) setXVal(val);
                }}
                className="bridge-number-input"
              />
              <span className="unit-label">x</span>
            </div>
          </div>

          <div className="preset-buttons-group">
            <span className="preset-label">{isTr ? 'Hızlı Seçim:' : 'Presets:'}</span>
            <div className="preset-row">
              {PRESET_X.map((p) => (
                <button
                  key={p.val}
                  id={p.id}
                  type="button"
                  onClick={() => setXVal(p.val)}
                  className={`preset-btn ${xVal === p.val ? 'active' : ''}`}
                >
                  x = {p.val.toFixed(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dual Arithmetic Breakdown */}
        <div className="dual-steps-container">
          <div className="step-card">
            <span className="step-badge">{isTr ? '1. Dual Değişken' : '1. Dual Variable'}</span>
            <div className="step-formula">
              <code>X = {xVal.toFixed(1)} + 1ε</code>
            </div>
            <p className="step-note">
              {isTr ? 'Gerçek kısım x, dual kısım dx/dx = 1' : 'Real part x, dual seed dx/dx = 1'}
            </p>
          </div>

          <div className="step-card">
            <span className="step-badge">{isTr ? '2. X² Terimi (ε² = 0)' : '2. X² Term (ε² = 0)'}</span>
            <div className="step-formula">
              <code>
                X² = {xSquared.real.toFixed(1)} + {xSquared.dual.toFixed(1)}ε
              </code>
            </div>
            <p className="step-note">
              {isTr
                ? `(${xVal.toFixed(1)})² = ${xSquared.real.toFixed(1)}, dual: 2(${xVal.toFixed(1)})·1 = ${xSquared.dual.toFixed(1)}`
                : `(${xVal.toFixed(1)})² = ${xSquared.real.toFixed(1)}, dual: 2(${xVal.toFixed(1)})·1 = ${xSquared.dual.toFixed(1)}`}
            </p>
          </div>

          <div className="step-card">
            <span className="step-badge">{isTr ? '3. 2X Terimi' : '3. 2X Term'}</span>
            <div className="step-formula">
              <code>
                2X = {twoX.real.toFixed(1)} + {twoX.dual.toFixed(1)}ε
              </code>
            </div>
            <p className="step-note">
              {isTr
                ? `2·${xVal.toFixed(1)} = ${twoX.real.toFixed(1)}, dual: 2·1 = ${twoX.dual.toFixed(1)}`
                : `2·${xVal.toFixed(1)} = ${twoX.real.toFixed(1)}, dual: 2·1 = ${twoX.dual.toFixed(1)}`}
            </p>
          </div>

          <div className="step-card highlight">
            <span className="step-badge success">
              {isTr ? '4. Sonuç: f(X) = X² - 2X' : '4. Result: f(X) = X² - 2X'}
            </span>
            <div className="step-formula large">
              <code>
                f(X) = <strong>{resultDual.real.toFixed(2)}</strong> +{' '}
                <strong>{resultDual.dual.toFixed(2)}ε</strong>
              </code>
            </div>
            <div className="result-breakdown">
              <span className="breakdown-item">
                {isTr ? 'Fonksiyon Değeri f(x):' : 'Function Output f(x):'}{' '}
                <strong>{resultDual.real.toFixed(2)}</strong>
              </span>
              <span className="breakdown-item highlight-text">
                {isTr ? "Kesin Türev f'(x):" : "Exact Derivative f'(x):"}{' '}
                <strong>{resultDual.dual.toFixed(2)}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Conceptual take-away */}
        <div className="bridge-insight-box">
          <h3>
            {isTr
              ? '💡 Thomas §3.2 ve Derin Öğrenme Arasındaki Köprü'
              : '💡 The Bridge between Thomas §3.2 and Deep Learning'}
          </h3>
          <p>
            {isTr
              ? "Thomas 3.2'de türevin tek bir noktadaki teğet eğimi olmaktan çıkıp, tüm girdi uzayında değer üreten yeni bir fonksiyona dönüştüğünü gördük. Yapay zekâda gradyan tabanlı optimizasyon (SGD, Adam) tam da bu ilkeye dayanır: Ağın ağırlıkları güncellenirken her katmanın çıktısıyla eşzamanlı olarak yerel türev fonksiyonu değerleri hesaplanır."
              : 'In Thomas 3.2 we see how derivative transitions from a single tangent slope into a functional mapping across the entire domain. Gradient-based AI optimization (SGD, Adam) relies precisely on this: as neural weights update, local derivative evaluations are propagated side-by-side with tensor values.'}
          </p>
        </div>
      </div>
    </section>
  );
}
