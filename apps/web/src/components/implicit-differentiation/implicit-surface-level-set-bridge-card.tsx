'use client';

import React, { useState } from 'react';

type ImplicitBridgeCardProps = Readonly<{
  locale: string;
}>;

export function ImplicitSurfaceLevelSetBridgeCard({ locale }: ImplicitBridgeCardProps) {
  const isTr = locale === 'tr';

  // Interactive 2D SDF circle radius R = 3.0
  // F(x, y) = sqrt(x^2 + y^2) - 3.0
  const [pointX, setPointX] = useState<number>(2.4);
  const [pointY, setPointY] = useState<number>(1.8);
  const R = 3.0;

  const dist = Math.sqrt(pointX * pointX + pointY * pointY);
  const sdfVal = dist - R; // < 0 inside, == 0 surface, > 0 outside

  // Gradient vector grad F = (dF/dx, dF/dy) = (x/dist, y/dist)
  const gradX = dist > 1e-6 ? pointX / dist : 0;
  const gradY = dist > 1e-6 ? pointY / dist : 1;

  // Implicit slope dy/dx = - (dF/dx) / (dF/dy)
  const isVertical = Math.abs(gradY) < 1e-4;
  const implicitSlope = !isVertical ? -gradX / gradY : null;
  const normalSlope = !isVertical && Math.abs(implicitSlope ?? 0) > 1e-4 ? -1 / (implicitSlope!) : (isVertical ? 0 : null);

  return (
    <article
      className="viewing-studio-panel ai-bridge-card"
      aria-labelledby="sdf-bridge-title"
    >
      <header className="card-header">
        <span className="source-tag">
          {isTr
            ? 'YAPAY ZEKÂ KÖPRÜSÜ · ÖRTÜK SİNİRSEL YÜZEYLER VE SEVİYE KÜMELERİ'
            : 'AI BRIDGE · NEURAL IMPLICIT SURFACES & LEVEL SETS'}
        </span>
        <h2 id="sdf-bridge-title" className="card-title">
          {isTr
            ? 'DeepSDF, NeRF ve 3B Üretici Yapay Zekâda Kapalı Fonksiyonlar'
            : 'Implicit Functions in DeepSDF, NeRF & 3D Generative AI'}
        </h2>
        <p className="card-subtitle">
          {isTr
            ? 'Modern 3B yapay zekâ modelleri nesneleri yüz binlerce üçgen poligon yerine kapalı bir seviye kümesi F(x, y, z) = 0 (Signed Distance Field) olarak öğrenir. Yüzey normalleri ve ışık yansımaları doğrudan kapalı türev gradyanıyla hesaplanır.'
            : 'State-of-the-art 3D AI models represent geometry not as explicit polygon meshes, but as zero-level sets of implicit neural networks F(x, y, z) = 0. Surface normals and light reflection derive directly from implicit gradients.'}
        </p>
      </header>

      <div className="bridge-content-grid">
        {/* Core Concepts */}
        <section className="bridge-theory-section">
          <h3>
            {isTr
              ? '1. Açık Poligon Ağlarından Kapalı Seviye Kümelerine (Level Sets)'
              : '1. From Explicit Meshes to Implicit Level Sets'}
          </h3>
          <p>
            {isTr ? (
              <>
                Klasik 3B grafiklerde yüzeyler tepe noktaları ve yüzlerle (mesh) tanımlanır. Ancak yapay sinir ağları için topolojisi değişen (bölünen veya birleşen) şekilleri öğrenmek zordur.
                İşaretli Mesafe Fonksiyonu (SDF) bir uzay noktasının yüzeye olan en kısa mesafesini verir:
                <br />
                <strong>{"S = { (x, y, z) : F(x, y, z) = 0 }"}</strong>
                <br />
                Burada $F &lt; 0$ nesnenin içi, $F &gt; 0$ dışı, $F = 0$ ise tam olarak nesnenin kabuğudur.
              </>
            ) : (
              <>
                Traditional 3D graphics represent geometry with vertices and faces, which struggle with topological changes like tearing or merging.
                Signed Distance Fields (SDFs) map coordinates to the distance to the nearest boundary:
                <br />
                <strong>{"S = { (x, y, z) : F(x, y, z) = 0 }"}</strong>
                <br />
                $F &lt; 0$ represents interior volume, $F &gt; 0$ exterior space, and $F = 0$ the exact surface boundary.
              </>
            )}
          </p>

          <h3>
            {isTr
              ? '2. Yüzey Normali ve Kapalı Türev Bağıntısı: dy/dx = -(∂F/∂x) / (∂F/∂y)'
              : '2. Surface Normal & Implicit Derivative: dy/dx = -(∂F/∂x) / (∂F/∂y)'}
          </h3>
          <p>
            {isTr ? (
              <>
                Seviye kümesi üzerinde $dF = 0$ kaldığından, çok değişkenli zincir kuralı gereğince:
                <br />
                <strong>{"dF = (∂F/∂x) dx + (∂F/∂y) dy = 0 \\implies dy/dx = -\\frac{∂F/∂x}{∂F/∂y}"}</strong>
                <br />
                Yüzey normal vektörü tam olarak gradyan vektörüdür: <code>n = ∇F = (∂F/∂x, ∂F/∂y)</code>.
                Teğet doğrusunun eğimi m ile normal doğrusunun eğimi m_norm arasındaki <code>m · m_norm = -1</code> diklik ilişkisi, 3B ışın izlemede (Ray Marching) ışık gölgelendirmesinin temelidir.
              </>
            ) : (
              <>
                Because dF = 0 along any level curve, multivariate chain rule yields:
                <br />
                <strong>{"dF = (∂F/∂x) dx + (∂F/∂y) dy = 0 \\implies dy/dx = -\\frac{∂F/∂x}{∂F/∂y}"}</strong>
                <br />
                The surface normal vector is precisely the gradient: <code>n = ∇F = (∂F/∂x, ∂F/∂y)</code>.
                The orthogonality <code>m · m_norm = -1</code> forms the foundation of lighting calculations in neural ray-marching.
              </>
            )}
          </p>
        </section>

        {/* Interactive Parameter Experiment */}
        <section className="bridge-interactive-section">
          <div className="experiment-card">
            <h3 className="experiment-title">
              {isTr
                ? '🔬 Canlı 2B SDF Alanı ve Kapalı Yüzey Gradyanı Deneyi'
                : '🔬 Live 2D SDF Field & Implicit Surface Gradient Experiment'}
            </h3>
            <p className="experiment-desc">
              {isTr
                ? 'Hedef seviye kümesi R = 3.0 çemberidir (x² + y² = 9). Noktayı hareket ettirerek SDF mesafesini, yüzey normalini ve teğet eğimini izleyin:'
                : 'Target level set is circle R = 3.0 (x² + y² = 9). Move point to observe SDF distance, surface normal, and implicit tangent slope:'}
            </p>

            <div className="controls-row">
              <div className="control-group">
                <label htmlFor="sdf-point-x">
                  {isTr ? 'Nokta X:' : 'Point X:'} <strong>{pointX.toFixed(2)}</strong>
                </label>
                <input
                  id="sdf-point-x"
                  type="range"
                  min="-4.0"
                  max="4.0"
                  step="0.1"
                  value={pointX}
                  onChange={(e) => setPointX(parseFloat(e.target.value))}
                  className="range-slider"
                />
              </div>

              <div className="control-group">
                <label htmlFor="sdf-point-y">
                  {isTr ? 'Nokta Y:' : 'Point Y:'} <strong>{pointY.toFixed(2)}</strong>
                </label>
                <input
                  id="sdf-point-y"
                  type="range"
                  min="-4.0"
                  max="4.0"
                  step="0.1"
                  value={pointY}
                  onChange={(e) => setPointY(parseFloat(e.target.value))}
                  className="range-slider"
                />
              </div>
            </div>

            {/* Readout metric cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '0.75rem',
                marginTop: '1rem',
                padding: '0.75rem',
                background: 'rgba(0, 0, 0, 0.25)',
                borderRadius: '0.5rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  {isTr ? 'SDF Mesafesi F(x, y)' : 'SDF Distance F(x, y)'}
                </div>
                <div
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    color: Math.abs(sdfVal) < 0.1 ? '#10b981' : sdfVal < 0 ? '#38bdf8' : '#f59e0b',
                  }}
                >
                  {sdfVal.toFixed(3)}{' '}
                  <span style={{ fontSize: '0.75rem' }}>
                    {Math.abs(sdfVal) < 0.1
                      ? isTr ? '(Yüzeyde)' : '(Surface)'
                      : sdfVal < 0
                      ? isTr ? '(İçinde)' : '(Inside)'
                      : isTr ? '(Dışında)' : '(Outside)'}
                  </span>
                </div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  {isTr ? 'Normal Vektörü ∇F' : 'Normal Vector ∇F'}
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#a78bfa' }}>
                  ({gradX.toFixed(2)}, {gradY.toFixed(2)})
                </div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  {isTr ? 'Kapalı Teğet Eğimi dy/dx' : 'Implicit Tangent dy/dx'}
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#38bdf8' }}>
                  {implicitSlope !== null ? implicitSlope.toFixed(3) : 'DÜŞEY (±∞)'}
                </div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  {isTr ? 'Normal Eğimi m_norm' : 'Normal Slope m_norm'}
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#34d399' }}>
                  {normalSlope !== null ? normalSlope.toFixed(3) : 'YATAY (0.0)'}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
