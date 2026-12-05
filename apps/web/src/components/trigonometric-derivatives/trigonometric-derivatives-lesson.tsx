'use client';

import React, { useState } from 'react';

type TrigDerivativesLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'sine-cosine' | 'other-trig' | 'kinematics-higher-order';

export function TrigDerivativesLesson({ locale }: TrigDerivativesLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('sine-cosine');

  return (
    <section className="lesson-panel" aria-labelledby="trig-lesson-heading">
      <div className="panel-header">
        <h2 id="trig-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Trigonometrik Fonksiyonların Türevleri'
            : '📚 15-Layer Pedagogy: Derivatives of Trigonometric Functions'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §3.5 (s. 156–163)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-trig-sine-cosine"
          aria-selected={activeTab === 'sine-cosine'}
          aria-controls="panel-trig-sine-cosine"
          className={`tab-btn ${activeTab === 'sine-cosine' ? 'active' : ''}`}
          onClick={() => setActiveTab('sine-cosine')}
        >
          {isTr ? '1. Sinüs ve Kosinüs İspatı' : '1. Sine & Cosine Proof'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-trig-other-trig"
          aria-selected={activeTab === 'other-trig'}
          aria-controls="panel-trig-other-trig"
          className={`tab-btn ${activeTab === 'other-trig' ? 'active' : ''}`}
          onClick={() => setActiveTab('other-trig')}
        >
          {isTr ? '2. Tanjant, Sekant ve 6 Temel Kural' : '2. Tangent, Secant & 6 Rules'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-trig-kinematics"
          aria-selected={activeTab === 'kinematics-higher-order'}
          aria-controls="panel-trig-kinematics"
          className={`tab-btn ${activeTab === 'kinematics-higher-order' ? 'active' : ''}`}
          onClick={() => setActiveTab('kinematics-higher-order')}
        >
          {isTr ? '3. Çember Hızı ve Yüksek Mertebe' : '3. Circle Velocity & Higher Orders'}
        </button>
      </div>

      {/* Tab 1: Sine and Cosine Proof */}
      {activeTab === 'sine-cosine' && (
        <div
          id="panel-trig-sine-cosine"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby="tab-trig-sine-cosine"
          className="tab-content"
        >
          <div className="concept-card">
            <h3>{isTr ? 'Sinüs Fonksiyonunun Türevi ve Fark Oranı İspatı' : 'Derivative of the Sine Function & Proof'}</h3>
            <p>
              {isTr
                ? 'Thomas Calculus §3.5 uyarınca, f(x) = sin(x) fonksiyonunun türevi doğrudan türevin limit tanımı kullanılarak hesaplanır:'
                : 'Following Thomas Calculus §3.5, the derivative of f(x) = sin(x) is derived directly from the limit definition of the derivative:'}
            </p>

            <div className="formula-box">
              <span className="formula-label">{isTr ? 'Türev Tanımı:' : 'Derivative Definition:'}</span>
              <p className="font-mono text-center">
                {"\\frac{d}{dx}[\\sin x] = \\lim_{h \\to 0} \\frac{\\sin(x + h) - \\sin x}{h}"}
              </p>
            </div>

            <p>
              {isTr ? (
                <>
                  Trigonometrik toplam formülü kullanılarak <code>{"\\sin(x + h) = \\sin x \\cos h + \\cos x \\sin h"}</code> açılımı yapılır:
                </>
              ) : (
                <>
                  Applying the angle addition identity <code>{"\\sin(x + h) = \\sin x \\cos h + \\cos x \\sin h"}</code>:
                </>
              )}
            </p>

            <div className="proof-steps-card">
              <h4>{isTr ? 'Adım Adım Limit Ayrışımı (Thomas s. 157):' : 'Step-by-Step Limit Decomposition (Thomas p. 157):'}</h4>
              <ol className="proof-list">
                <li>
                  <strong>{isTr ? 'Terimleri Gruplama:' : 'Grouping Terms:'}</strong>
                  <div className="font-mono">
                    {"= \\lim_{h \\to 0} \\left[ \\frac{\\sin x (\\cos h - 1) + \\cos x \\sin h}{h} \\right]"}
                  </div>
                </li>
                <li>
                  <strong>{isTr ? 'Limit Yasalarını Uygulama:' : 'Applying Limit Laws:'}</strong>
                  <div className="font-mono">
                    {"= \\sin x \\cdot \\lim_{h \\to 0} \\left(\\frac{\\cos h - 1}{h}\\right) + \\cos x \\cdot \\lim_{h \\to 0} \\left(\\frac{\\sin h}{h}\\right)"}
                  </div>
                </li>
                <li>
                  <strong>{isTr ? 'İki Temel Trigonometrik Limit:' : 'Two Fundamental Trig Limits:'}</strong>
                  <div className="limits-grid">
                    <span className="badge badge-info">{"\\lim_{h \\to 0} \\frac{\\sin h}{h} = 1"}</span>
                    <span className="badge badge-info">{"\\lim_{h \\to 0} \\frac{\\cos h - 1}{h} = 0"}</span>
                  </div>
                </li>
                <li>
                  <strong>{isTr ? 'Sonuç:' : 'Conclusion:'}</strong>
                  <div className="font-mono">
                    {"= \\sin x \\cdot (0) + \\cos x \\cdot (1) = \\mathbf{\\cos x}"}
                  </div>
                </li>
              </ol>
            </div>

            <div className="highlight-box">
              <strong>{isTr ? 'Benzer Şekilde Kosinüsün Türevi:' : 'Similarly for Cosine:'}</strong>
              <p>
                {"\\frac{d}{dx}[\\cos x] = -\\sin x"}
                <br />
                {isTr
                  ? 'Kosinüsün türevinin önündeki eksi işaretine dikkat edilmelidir; x = 0 noktasında cos(x) tepe noktasındadır ve sağa gidildikçe azalır, bu nedenle eğim negatiftir.'
                  : 'Notice the negative sign in the derivative of cosine; at x = 0, cos(x) is at a maximum and decreases as x increases, yielding a negative slope.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Other Trig Functions */}
      {activeTab === 'other-trig' && (
        <div
          id="panel-trig-other-trig"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby="tab-trig-other-trig"
          className="tab-content"
        >
          <div className="concept-card">
            <h3>{isTr ? 'Bölüm Kuralı ile 4 Fonksiyonun Türetilmesi' : 'Deriving the Remaining 4 Rules via the Quotient Rule'}</h3>
            <p>
              {isTr
                ? 'Tanjant, kotanjant, sekant ve kosekant fonksiyonları sinüs ve kosinüsün oranları olduğundan, türevleri Thomas 3.3 Bölüm Kuralı (Quotient Rule) ile kolayca elde edilir:'
                : 'Because tangent, cotangent, secant, and cosecant are ratios of sine and cosine, their derivatives follow directly from the Quotient Rule (Thomas 3.3):'}
            </p>

            <div className="proof-steps-card">
              <h4>{isTr ? 'Tanjantın Türevi: d/dx[tan x] = sec² x' : 'Derivative of Tangent: d/dx[tan x] = sec² x'}</h4>
              <div className="font-mono">
                {"\\frac{d}{dx}\\left[\\frac{\\sin x}{\\cos x}\\right] = \\frac{\\cos x \\cdot \\frac{d}{dx}[\\sin x] - \\sin x \\cdot \\frac{d}{dx}[\\cos x]}{\\cos^2 x}"}
              </div>
              <div className="font-mono mt-2">
                {"= \\frac{\\cos x(\\cos x) - \\sin x(-\\sin x)}{\\cos^2 x} = \\frac{\\cos^2 x + \\sin^2 x}{\\cos^2 x} = \\frac{1}{\\cos^2 x} = \\mathbf{\\sec^2 x}"}
              </div>
            </div>

            <div className="rules-summary-table-wrapper mt-4">
              <h4>{isTr ? 'Thomas 3.5 — 6 Temel Trigonometrik Türev Tablosu:' : 'Thomas 3.5 — The 6 Trigonometric Derivative Formulas:'}</h4>
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>{isTr ? 'Fonksiyon f(x)' : 'Function f(x)'}</th>
                    <th>{isTr ? 'Türev f\'(x)' : 'Derivative f\'(x)'}</th>
                    <th>{isTr ? 'Tanım Kümesi / Asimptotlar' : 'Domain / Singularities'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>sin(x)</code></td>
                    <td><strong><code>cos(x)</code></strong></td>
                    <td>{isTr ? 'Tüm reel sayılar (Asimptot yok)' : 'All real numbers (No asymptotes)'}</td>
                  </tr>
                  <tr>
                    <td><code>cos(x)</code></td>
                    <td><strong><code>-sin(x)</code></strong></td>
                    <td>{isTr ? 'Tüm reel sayılar (Asimptot yok)' : 'All real numbers (No asymptotes)'}</td>
                  </tr>
                  <tr>
                    <td><code>tan(x)</code></td>
                    <td><strong><code>sec²(x)</code></strong></td>
                    <td>{"x \\neq \\pi/2 + k\\pi"}</td>
                  </tr>
                  <tr>
                    <td><code>sec(x)</code></td>
                    <td><strong><code>sec(x) tan(x)</code></strong></td>
                    <td>{"x \\neq \\pi/2 + k\\pi"}</td>
                  </tr>
                  <tr>
                    <td><code>csc(x)</code></td>
                    <td><strong><code>-csc(x) cot(x)</code></strong></td>
                    <td>{"x \\neq k\\pi"}</td>
                  </tr>
                  <tr>
                    <td><code>cot(x)</code></td>
                    <td><strong><code>-csc²(x)</code></strong></td>
                    <td>{"x \\neq k\\pi"}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="highlight-box mt-3">
              <strong>{isTr ? '💡 Kolay Hatırlama Kuralı (Mnemonic):' : '💡 Easy Mnemonic:'}</strong>
              <p>
                {isTr
                  ? '"Co-" ile başlayan tüm trigonometrik fonksiyonların (cos, cot, csc) türevlerinin işareti negatiftir (-).'
                  : 'All trigonometric functions beginning with "co-" (cos, cot, csc) have negative (-) derivatives.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Kinematics and Higher Orders */}
      {activeTab === 'kinematics-higher-order' && (
        <div
          id="panel-trig-kinematics"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby="tab-trig-kinematics"
          className="tab-content"
        >
          <div className="concept-card">
            <h3>{isTr ? 'Birim Çemberde Dairesel Hareket ve Teğetsel Hız' : 'Circular Motion on the Unit Circle & Tangential Velocity'}</h3>
            <p>
              {isTr
                ? 'Birim çember üzerinde sabit bir açısal hızla hareket eden bir parçacığın konum vektörü r(θ) = (cos θ, sin θ) olsun.'
                : 'Consider a particle moving along the unit circle with position vector r(θ) = (cos θ, sin θ).'}
            </p>

            <div className="kinematics-box">
              <div className="font-mono">
                {"\\mathbf{r}(\\theta) = \\begin{pmatrix} \\cos \\theta \\\\ \\sin \\theta \\end{pmatrix}, \\quad \\mathbf{v}(\\theta) = \\frac{d\\mathbf{r}}{d\\theta} = \\begin{pmatrix} -\\sin \\theta \\\\ \\cos \\theta \\end{pmatrix}"}
              </div>
              <p className="mt-2">
                {isTr
                  ? 'Konum ve hız vektörlerinin skaler çarpımı (nokta çarpımı) daima sıfırdır:'
                  : 'The dot product of position and velocity is identically zero:'}
              </p>
              <div className="font-mono text-center">
                {"\\mathbf{r} \\cdot \\mathbf{v} = (\\cos \\theta)(-\\sin \\theta) + (\\sin \\theta)(\\cos \\theta) = 0"}
              </div>
              <p className="mt-1 text-sm text-secondary">
                {isTr
                  ? 'Bu matematiksel sonuç, dairesel harekette hız vektörünün yarıçapa DAİMA DİK olduğunu kanıtlar.'
                  : 'This proves that the velocity vector is ALWAYS PERPENDICULAR to the position radius.'}
              </p>
            </div>

            <h4 className="mt-4">{isTr ? 'Sinüs ve Kosinüsün 4 Periyotlu Ardışık Türevleri:' : '4-Periodic Higher-Order Derivatives:'}</h4>
            <div className="cycle-grid">
              <div className="cycle-item">
                <span className="cycle-order">n = 0</span>
                <span className="cycle-fn">f(x) = sin(x)</span>
              </div>
              <div className="cycle-item">
                <span className="cycle-order">n = 1</span>
                <span className="cycle-fn">f&apos;(x) = cos(x)</span>
              </div>
              <div className="cycle-item">
                <span className="cycle-order">n = 2</span>
                <span className="cycle-fn">f&apos;&apos;(x) = -sin(x)</span>
              </div>
              <div className="cycle-item">
                <span className="cycle-order">n = 3</span>
                <span className="cycle-fn">f&apos;&apos;&apos;(x) = -cos(x)</span>
              </div>
              <div className="cycle-item repeat">
                <span className="cycle-order">n = 4</span>
                <span className="cycle-fn">f⁽⁴⁾(x) = sin(x) 🔄</span>
              </div>
            </div>
            <p className="text-sm mt-2">
              {isTr
                ? 'Örneğin f⁽⁹⁹⁾(x) türevi için: 99 mod 4 = 3 olduğundan doğrudan -cos(x) elde edilir.'
                : 'For instance, to find the 99th derivative: 99 mod 4 = 3, which immediately yields -cos(x).'}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
