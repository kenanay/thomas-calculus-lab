'use client';

import React, { useState } from 'react';

type ImplicitLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'implicit-concept-steps' | 'folium-tangent-normal' | 'second-derivative-pitfalls';

export function ImplicitLesson({ locale }: ImplicitLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('implicit-concept-steps');

  return (
    <section className="lesson-panel" aria-labelledby="implicit-lesson-heading">
      <div className="panel-header">
        <h2 id="implicit-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Kapalı Fonksiyon Türevi (Implicit Differentiation)'
            : '📚 15-Layer Pedagogy: Implicit Differentiation'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §3.7 (s. 171–177)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-implicit-concept"
          aria-selected={activeTab === 'implicit-concept-steps'}
          aria-controls="panel-implicit-concept"
          className={`tab-btn ${activeTab === 'implicit-concept-steps' ? 'active' : ''}`}
          onClick={() => setActiveTab('implicit-concept-steps')}
        >
          {isTr ? '1. Kapalı Diferansiyel Adımları' : '1. Implicit Differentiation Steps'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-implicit-folium"
          aria-selected={activeTab === 'folium-tangent-normal'}
          aria-controls="panel-implicit-folium"
          className={`tab-btn ${activeTab === 'folium-tangent-normal' ? 'active' : ''}`}
          onClick={() => setActiveTab('folium-tangent-normal')}
        >
          {isTr ? '2. Descartes Yaprağı, Teğet ve Normal' : '2. Folium of Descartes, Tangent & Normal'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-implicit-second-deriv"
          aria-selected={activeTab === 'second-derivative-pitfalls'}
          aria-controls="panel-implicit-second-deriv"
          className={`tab-btn ${activeTab === 'second-derivative-pitfalls' ? 'active' : ''}`}
          onClick={() => setActiveTab('second-derivative-pitfalls')}
        >
          {isTr ? '3. İkinci Türev ve Yaygın Tuzaklar' : '3. Second Derivative & Pitfalls'}
        </button>
      </div>

      {/* Panel 1 */}
      {activeTab === 'implicit-concept-steps' && (
        <div
          id="panel-implicit-concept"
          role="tabpanel"
          aria-labelledby="tab-implicit-concept"
          className="tab-content"
        >
          <div className="theory-block">
            <h3>{isTr ? '1. Açık (Explicit) vs. Kapalı (Implicit) Fonksiyon' : '1. Explicit vs. Implicit Functions'}</h3>
            <p>
              {isTr ? (
                <>
                  Şimdiye kadar incelediğimiz çoğu fonksiyon açıkça tanımlanmıştı: <code>y = f(x)</code>.
                  Ancak bir çember denklemi <code>x² + y² = 25</code> veya bir lemniskat <code>(x² + y²)² = 4(x² - y²)</code> verildiğinde
                  y&apos;yi x cinsinden tek bir formülle çözmek imkansızdır veya karekökün pozitif/negatif iki ayrı koluna (üst ve alt yarımküre) bölünmeyi gerektirir.
                  Kapalı türev alma yöntemi, y&apos;yi yalnız bırakmadan doğrudan eğrinin diferansiyelini almamızı sağlar.
                </>
              ) : (
                <>
                  Most functions encountered so far were explicit: <code>y = f(x)</code>.
                  However, curves such as the circle <code>x² + y² = 25</code> or lemniscates cannot be written as a single single-valued function <code>y = f(x)</code> without splitting into branches.
                  Implicit differentiation allows us to find <code>dy/dx</code> directly without solving for y explicitly.
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '2. Thomas 4 Aşamalı Kapalı Diferansiyel Protokolü' : '2. Thomas 4-Step Implicit Differentiation Protocol'}</h3>
            <p>
              {isTr ? (
                <>
                  Thomas Calculus Bölüm 3.7 gereğince standart yöntem:
                  <br />
                  <strong>Adım 1:</strong> Eşitliğin her iki tarafının x&apos;e göre türevini <code>d/dx</code> alın.
                  <br />
                  <strong>Adım 2:</strong> y içeren her terimde Zincir Kuralı uygulayın: <code>d/dx[y²] = 2y · (dy/dx)</code> ve <code>d/dx[y] = dy/dx</code>.
                  <br />
                  <strong>Adım 3:</strong> dy/dx içeren terimleri sol tarafa, içermeyen terimleri sağ tarafa toplayın.
                  <br />
                  <strong>Adım 4:</strong> Sol tarafı dy/dx parantezine alıp katsayıya bölerek yalnız bırakın.
                </>
              ) : (
                <>
                  The standard method from Thomas Calculus Section 3.7:
                  <br />
                  <strong>Step 1:</strong> Differentiate both sides of the equation with respect to x (<code>d/dx</code>).
                  <br />
                  <strong>Step 2:</strong> Apply the Chain Rule to terms involving y: <code>d/dx[y²] = 2y · (dy/dx)</code> and <code>d/dx[y] = dy/dx</code>.
                  <br />
                  <strong>Step 3:</strong> Collect all terms with <code>dy/dx</code> on the left side and other terms on the right.
                  <br />
                  <strong>Step 4:</strong> Factor out <code>dy/dx</code> and solve algebraically.
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '3. Çember Örneği (Thomas Örnek 1)' : '3. Circle Example (Thomas Example 1)'}</h3>
            <p>
              {isTr ? (
                <>
                  <code>x² + y² = 25</code> denklemini türetelim:
                  <br />
                  <code>d/dx[x²] + d/dx[y²] = d/dx[25]</code>
                  <br />
                  <code>2x + 2y (dy/dx) = 0 ⟹ 2y (dy/dx) = -2x ⟹ dy/dx = -x/y</code>
                  <br />
                  (3, 4) noktasında teğet eğimi <code>m = -3/4 = -0.75</code> olur.
                  y = 0 olduğunda (5, 0 ve -5, 0 noktaları) payda sıfır olur; bu noktalarda teğet düşeydir (x = 5 ve x = -5).
                </>
              ) : (
                <>
                  Differentiating <code>x² + y² = 25</code>:
                  <br />
                  <code>d/dx[x²] + d/dx[y²] = d/dx[25]</code>
                  <br />
                  <code>2x + 2y (dy/dx) = 0 ⟹ 2y (dy/dx) = -2x ⟹ dy/dx = -x/y</code>
                  <br />
                  At (3, 4), tangent slope is <code>m = -3/4 = -0.75</code>.
                  When y = 0 (points (5, 0) and (-5, 0)), the denominator vanishes, yielding vertical tangents (x = 5 and x = -5).
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Panel 2 */}
      {activeTab === 'folium-tangent-normal' && (
        <div
          id="panel-implicit-folium"
          role="tabpanel"
          aria-labelledby="tab-implicit-folium"
          className="tab-content"
        >
          <div className="theory-block">
            <h3>{isTr ? '4. Descartes Yaprağı İspatı (Thomas Örnek 2)' : '4. Folium of Descartes Proof (Thomas Example 2)'}</h3>
            <p>
              {isTr ? (
                <>
                  Denklem: <code>x³ + y³ - 9xy = 0</code>.
                  Orta terimde Çarpım Kuralı gerekir: <code>d/dx[9xy] = 9 · (y + x dy/dx)</code>.
                  <br />
                  <code>3x² + 3y² (dy/dx) - 9y - 9x (dy/dx) = 0</code>
                  <br />
                  <code>(3y² - 9x) dy/dx = 9y - 3x²</code>
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#38bdf8' }}>
                    {"\\frac{dy}{dx} = \\frac{3y - x^2}{y^2 - 3x}"}
                  </strong>
                  <br />
                  Thomas Örnek 2 altın noktası (4, 2):
                  <br />
                  <code>dy/dx = (3(2) - 16) / (4 - 12) = -10 / -8 = 5/4 = 1.25</code>.
                </>
              ) : (
                <>
                  Equation: <code>x³ + y³ - 9xy = 0</code>.
                  The product rule is essential on the mixed term: <code>d/dx[9xy] = 9(y + x dy/dx)</code>.
                  <br />
                  <code>3x² + 3y² (dy/dx) - 9y - 9x (dy/dx) = 0</code>
                  <br />
                  <code>(3y² - 9x) dy/dx = 9y - 3x²</code>
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#38bdf8' }}>
                    {"\\frac{dy}{dx} = \\frac{3y - x^2}{y^2 - 3x}"}
                  </strong>
                  <br />
                  Evaluating at golden point (4, 2):
                  <br />
                  <code>dy/dx = (3(2) - 16) / (4 - 12) = -10 / -8 = 5/4 = 1.25</code>.
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '5. Teğet ve Normal Doğruları (Orthogonality)' : '5. Tangent and Normal Lines (Orthogonality)'}</h3>
            <p>
              {isTr ? (
                <>
                  Bir eğrinin bir noktadaki normal doğrusu, o noktadaki teğet doğrusuna dik olan doğrudur.
                  Eğer teğet eğimi m ise, normal eğimi <code>m_norm = -1/m</code> olur (m · m_norm = -1).
                  <br />
                  (4, 2) noktasında:
                  <br />
                  • Teğet Doğrusu: <code>y - 2 = 1.25 (x - 4) ⟹ y = 1.25x - 3.0</code>
                  <br />
                  • Normal Doğrusu: <code>y - 2 = -0.80 (x - 4) ⟹ y = -0.80x + 5.2</code>
                </>
              ) : (
                <>
                  The normal line to a curve at a given point is the line perpendicular to the tangent at that point.
                  If the tangent slope is m, the normal slope is <code>m_norm = -1/m</code> (such that m · m_norm = -1).
                  <br />
                  At point (4, 2):
                  <br />
                  • Tangent Line: <code>y - 2 = 1.25 (x - 4) ⟹ y = 1.25x - 3.0</code>
                  <br />
                  • Normal Line: <code>y - 2 = -0.80 (x - 4) ⟹ y = -0.80x + 5.2</code>
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '6. Yatay ve Düşey Teğet Koşulları' : '6. Horizontal and Vertical Tangent Conditions'}</h3>
            <p>
              {isTr ? (
                <>
                  Kesirli bir kapalı türev <code>dy/dx = P(x, y) / Q(x, y)</code> için:
                  <br />
                  • <strong>Yatay Teğet:</strong> Pay sıfır, payda sıfırdan farklı: <code>P(x, y) = 0, Q(x, y) ≠ 0</code>.
                  <br />
                  • <strong>Düşey Teğet:</strong> Payda sıfır, pay sıfırdan farklı: <code>Q(x, y) = 0, P(x, y) ≠ 0</code>.
                  <br />
                  • <strong>Tekil Düğüm (Cusp/Node):</strong> Hem pay hem payda sıfır ise <code>(0/0)</code> eğri kendisini kesiyor veya sivri uç yapıyor olabilir (örneğin Descartes yaprağında orijin (0, 0)).
                </>
              ) : (
                <>
                  For an implicit derivative quotient <code>dy/dx = P(x, y) / Q(x, y)</code>:
                  <br />
                  • <strong>Horizontal Tangent:</strong> Numerator is zero, denominator nonzero: <code>P(x, y) = 0, Q(x, y) ≠ 0</code>.
                  <br />
                  • <strong>Vertical Tangent:</strong> Denominator is zero, numerator nonzero: <code>Q(x, y) = 0, P(x, y) ≠ 0</code>.
                  <br />
                  • <strong>Singular Node (Cusp):</strong> If both are zero <code>(0/0)</code>, the curve may self-intersect or form a cusp (e.g., origin (0, 0) on the Folium).
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Panel 3 */}
      {activeTab === 'second-derivative-pitfalls' && (
        <div
          id="panel-implicit-second-deriv"
          role="tabpanel"
          aria-labelledby="tab-implicit-second-deriv"
          className="tab-content"
        >
          <div className="theory-block">
            <h3>{isTr ? '7. İkinci Mertebeden Kapalı Türev (Thomas Örnek 4)' : '7. Second Derivative by Implicit Differentiation'}</h3>
            <p>
              {isTr ? (
                <>
                  <code>x² + y² = 25</code> için <code>y&apos; = -x/y</code> bulmuştuk.
                  İkinci türevi almak için bölüm kuralını uygulayalım:
                  <br />
                  <code>y&apos;&apos; = d/dx[-x/y] = - (y · 1 - x y&apos;) / y²</code>
                  <br />
                  Şimdi <code>y&apos; = -x/y</code> ifadesini yerine koyalım:
                  <br />
                  <code>y&apos;&apos; = - (y - x(-x/y)) / y² = - (y + x²/y) / y² = - (y² + x²) / y³</code>
                  <br />
                  Fakat orijinal denklemimiz <code>x² + y² = 25</code> idi! Bu sabiti paya yerleştirdiğimizde:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#38bdf8' }}>
                    {"\\frac{d^2y}{dx^2} = -\\frac{25}{y^3}"}
                  </strong>
                  <br />
                  Orijinal eğri denklemini kullanarak türevi sadeleştirmek kapalı analizin en zarif adımıdır.
                </>
              ) : (
                <>
                  From <code>x² + y² = 25</code>, we obtained <code>y&apos; = -x/y</code>.
                  Applying quotient rule for the second derivative:
                  <br />
                  <code>y&apos;&apos; = d/dx[-x/y] = - (y · 1 - x y&apos;) / y²</code>
                  <br />
                  Substituting <code>y&apos; = -x/y</code>:
                  <br />
                  <code>y&apos;&apos; = - (y - x(-x/y)) / y² = - (y² + x²) / y³</code>
                  <br />
                  Recalling the original curve identity <code>x² + y² = 25</code>:
                  <br />
                  <strong style={{ fontSize: '1.1rem', color: '#38bdf8' }}>
                    {"\\frac{d^2y}{dx^2} = -\\frac{25}{y^3}"}
                  </strong>
                  <br />
                  Using the original curve equation to simplify high-order derivatives is a hallmark of implicit analysis.
                </>
              )}
            </p>
          </div>

          <div className="theory-block">
            <h3>{isTr ? '8. Sık Yapılan Kritik Hatalar' : '8. Critical Common Pitfalls'}</h3>
            <p>
              {isTr ? (
                <>
                  ⚠️ <strong>Hata 1 (dy/dx Çarpanını Unutmak):</strong> <code>d/dx[y³] = 3y²</code> yazmak ölümcül hatadır; y x&apos;in bir fonksiyonu olduğundan mutlaka <code>3y² · (dy/dx)</code> olmalıdır.
                  <br />
                  ⚠️ <strong>Hata 2 (Çarpım Terimlerinde Dikkatsizlik):</strong> <code>d/dx[xy] = x dy/dx</code> yazıp <code>+ y</code> terimini unutmak sıklıkla yapılır. Çarpım kuralı <code>1·y + x(dy/dx)</code> gerektirir.
                  <br />
                  ⚠️ <strong>Hata 3 (Normal Doğrusu Eğiminde İşaret Hatası):</strong> Normal doğrusunun eğimi <code>1/m</code> değil, <code>-1/m</code>&apos;dir.
                </>
              ) : (
                <>
                  ⚠️ <strong>Pitfall 1 (Omitting dy/dx on y-terms):</strong> Writing <code>d/dx[y³] = 3y²</code> is fatal; by the Chain Rule it must be <code>3y² · (dy/dx)</code>.
                  <br />
                  ⚠️ <strong>Pitfall 2 (Botched Product Rule on Mixed Terms):</strong> Differentiating <code>xy</code> to <code>x dy/dx</code> while dropping <code>+ y</code> is a common oversight.
                  <br />
                  ⚠️ <strong>Pitfall 3 (Sign Error on Normal Slope):</strong> The orthogonal slope is negative reciprocal <code>-1/m</code>, not positive <code>1/m</code>.
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
