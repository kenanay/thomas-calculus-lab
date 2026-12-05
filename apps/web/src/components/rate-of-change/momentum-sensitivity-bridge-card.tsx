'use client';

import React, { useState } from 'react';

type MomentumSensitivityBridgeCardProps = Readonly<{
  locale: string;
}>;

export function MomentumSensitivityBridgeCard({ locale }: MomentumSensitivityBridgeCardProps) {
  const isTr = locale === 'tr';
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bridge-card">
      <button
        type="button"
        className="bridge-card-header"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <span className="bridge-tag">
          {isTr ? 'YAPAY ZEKÂ & FİZİKSEL SİSTEMLER KÖPRÜSÜ' : 'AI & PHYSICAL DYNAMICS BRIDGE'}
        </span>
        <h3 className="bridge-title">
          {isTr
            ? '🚀 Değişim Oranları: SGD Momentum Optimizasyonu ve Duyarlılık Analizi'
            : '🚀 Rates of Change: SGD Momentum Optimization & Sensitivity Analysis'}
        </h3>
        <span className="bridge-toggle">{expanded ? '▼' : '▶'}</span>
      </button>

      {expanded && (
        <div className="bridge-content">
          {/* Section 1: Momentum */}
          <section className="bridge-section">
            <h4 className="bridge-section-title">
              {isTr
                ? '1. Fiziksel Hız ve İvmeden Derin Öğrenme Momentumuna'
                : '1. From Physical Velocity & Acceleration to Deep Learning Momentum'}
            </h4>
            <p>
              {isTr
                ? 'Klasik mekanikte konum s(t), hız v(t) = s\'(t) ve ivme a(t) = v\'(t) hiyerarşisi, derin öğrenmede gradyan inişinin (SGD) salınımlarını sönümlemek için kullanılan Momentum optimizasyonunun doğrudan temelidir.'
                : 'The classical mechanics hierarchy of position s(t), velocity v(t) = s\'(t), and acceleration a(t) = v\'(t) is the exact foundation of Momentum optimization used to dampen gradient oscillations in Deep Learning.'}
            </p>
            <div className="formula-box">
              <span className="formula-display">
                {"v_{t} = \\gamma v_{t-1} + \\eta \\nabla L(\\theta_t), \\quad \\theta_{t+1} = \\theta_t - v_t"}
              </span>
            </div>
            <p>
              {isTr
                ? 'Burada model parametresi θ(t) konum gibi davranırken, gradyan ∇L(θ) net kuvvet/ivme görevi görür ve hız vektörünü v_t besler. Bu sayede yerel minimum çukurlarından aşılabilir ve v ile a aynı yönde olduğunda öğrenme hızlanır.'
                : 'Here, the parameter vector θ(t) acts as position, while the loss gradient ∇L(θ) acts as net force/acceleration accumulating velocity v_t. This enables escaping shallow local minima and accelerates convergence when velocity and gradient align.'}
            </p>
          </section>

          {/* Section 2: Sensitivity Analysis */}
          <section className="bridge-section">
            <h4 className="bridge-section-title">
              {isTr
                ? '2. Parametre Duyarlılığı (Sensitivity Analysis) ve Marjinal Değişim'
                : '2. Parameter Sensitivity Analysis and Marginal Change'}
            </h4>
            <p>
              {isTr
                ? 'Thomas 3.4\'te türevin genel tanımı bir büyüklüğün diğerine göre anlık duyarlılığıdır (dy/dx). İktisatta bu marjinal maliyet ve marjinal gelirdir; yapay zekâda ise bir ağırlık bozulduğunda model çıktısının ne kadar değişeceğini ölçen duyarlılık gradyanıdır:'
                : 'In Thomas 3.4, the derivative broadly represents the sensitivity of one quantity to changes in another (dy/dx). In economics this is marginal cost/revenue; in AI it measures output sensitivity to weight perturbations:'}
            </p>
            <div className="formula-box">
              <span className="formula-display">
                {"\\text{Sensitivity} = \\lim_{\\Delta \\theta \\to 0} \\frac{L(\\theta + \\Delta \\theta) - L(\\theta)}{\\Delta \\theta} = \\frac{dL}{d\\theta}"}
              </span>
            </div>
          </section>

          {/* Section 3: Comparison Table */}
          <section className="bridge-section">
            <h4 className="bridge-section-title">
              {isTr ? 'Fiziksel Kinematik vs Yapay Zekâ Eğitimi' : 'Physical Kinematics vs AI Training'}
            </h4>
            <div className="table-responsive">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>{isTr ? 'Kavram' : 'Concept'}</th>
                    <th>{isTr ? 'Fiziksel Anlam (Thomas 3.4)' : 'Physical Meaning (Thomas 3.4)'}</th>
                    <th>{isTr ? 'Yapay Zekâ Eşdeğeri' : 'AI Equivalent'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>{isTr ? 'Konum' : 'Position'} $s(t)$</strong></td>
                    <td>{isTr ? 'Parçacığın koordinat doğrusundaki yeri' : 'Particle coordinate along trajectory'}</td>
                    <td>{isTr ? 'Ağırlık parametreleri $\\theta$' : 'Model weight parameters $\\theta$'}</td>
                  </tr>
                  <tr>
                    <td><strong>{isTr ? 'Hız' : 'Velocity'} {"$v(t) = s'(t)$"}</strong></td>
                    <td>{isTr ? 'Anlık hareket hızı ve yönü' : 'Instantaneous rate of change & direction'}</td>
                    <td>{isTr ? 'Momentum vektörü $v_t$' : 'Momentum accumulator $v_t$'}</td>
                  </tr>
                  <tr>
                    <td><strong>{isTr ? 'İvme' : 'Acceleration'} {"$a(t) = v'(t)$"}</strong></td>
                    <td>{isTr ? 'Hızın zamana göre değişim oranı' : 'Rate of change of velocity'}</td>
                    <td>{isTr ? 'Kayıp gradyanı $-\\nabla L(\\theta)$' : 'Negative loss gradient $-\\nabla L(\\theta)$'}</td>
                  </tr>
                  <tr>
                    <td><strong>{isTr ? 'Hızlanma Koşulu' : 'Speeding Up'}</strong></td>
                    <td>{"$v(t) \\cdot a(t) > 0$"}</td>
                    <td>{isTr ? 'Gradyan ve momentum aynı yönde: Hızlı adım' : 'Gradient & momentum aligned: Accelerated step'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
