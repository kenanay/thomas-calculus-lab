'use client';

import React, { useState } from 'react';

type InverseTrigLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'restricted-domains-arcsin' | 'arctan-arcsec-table' | 'examples-robot-pitfalls';

export function InverseTrigLesson({ locale }: InverseTrigLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('restricted-domains-arcsin');

  return (
    <section className="lesson-panel" aria-labelledby="inverse-trig-lesson-heading">
      <div className="panel-header">
        <h2 id="inverse-trig-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Ters Trigonometrik Fonksiyonlar'
            : '📚 15-Layer Pedagogy: Inverse Trigonometric Functions'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §3.9 (s. 187–193)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-restricted-domains"
          aria-selected={activeTab === 'restricted-domains-arcsin'}
          aria-controls="panel-restricted-domains"
          className={`tab-btn ${activeTab === 'restricted-domains-arcsin' ? 'active' : ''}`}
          onClick={() => setActiveTab('restricted-domains-arcsin')}
        >
          {isTr ? '1. Kısıtlı Aralıklar & arcsin/arccos' : '1. Restricted Domains & arcsin/arccos'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-arctan-table"
          aria-selected={activeTab === 'arctan-arcsec-table'}
          aria-controls="panel-arctan-table"
          className={`tab-btn ${activeTab === 'arctan-arcsec-table' ? 'active' : ''}`}
          onClick={() => setActiveTab('arctan-arcsec-table')}
        >
          {isTr ? '2. arctan, arcsec & Türev Tablosu' : '2. arctan, arcsec & Derivative Table'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-robot-pitfalls"
          aria-selected={activeTab === 'examples-robot-pitfalls'}
          aria-controls="panel-robot-pitfalls"
          className={`tab-btn ${activeTab === 'examples-robot-pitfalls' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples-robot-pitfalls')}
        >
          {isTr ? '3. Örnekler, Robotik atan2 & Tuzaklar' : '3. Examples, Robotics atan2 & Pitfalls'}
        </button>
      </div>

      {/* Tab 1: Restricted Domains & arcsin/arccos */}
      {activeTab === 'restricted-domains-arcsin' && (
        <div id="panel-restricted-domains" role="tabpanel" aria-labelledby="tab-restricted-domains" className="tab-content">
          {/* Katman 1: Hikâye ve Gerçek Dünya Bağlamı */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">1</span>
              {isTr ? 'Hikâye ve Motivasyon: Robotik Görüş ve Açı Kestirimi' : 'Story & Motivation: Robotic Vision and Bearing Angle'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Bir otonom fabrika robotu veya otonom insansız hava aracı (İHA), kameranın piksel düzleminde bir hedef işaretçi gördüğünde koordinatları ölçer: <code>x = Δy / d</code>. Ancak motorları hedefe kilitlemek için mesafeye değil, <strong>açıya (θ)</strong> ihtiyaç duyar.
                  <br /><br />
                  Açıyı geri kazanmak için trigonometrik fonksiyonun tersi (<code>θ = arcsin x</code> veya <code>θ = arctan(y/x)</code>) alınmalıdır. Hedef hareket ettikçe açının ne kadar hızlı değiştiği ise doğrudan bu ters trigonometrik fonksiyonların türevleriyle yönetilir.
                </>
              ) : (
                <>
                  When a factory robot or autonomous drone detects a visual landmark, it measures coordinates on the camera sensor plane: <code>x = Δy / d</code>. But to lock its steering actuator, it needs the <strong>angle (θ)</strong>, not raw pixels.
                  <br /><br />
                  Recovering the angle requires inverting trigonometric functions (<code>θ = arcsin x</code> or <code>θ = arctan(y/x)</code>). How quickly that angle rotates as the target moves is dictated by the derivatives of these inverse functions.
                </>
              )}
            </p>
          </article>

          {/* Katman 2: Önkoşullar & Sezgi */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">2</span>
              {isTr ? 'Önkoşullar: Neden Trigonometrik Fonksiyonların Tersi Doğrudan Alınamaz?' : 'Prerequisites: Why Cannot Trig Functions Be Inverted Directly?'}
            </h3>
            <p>
              {isTr ? (
                <>
                  <code>y = sin(x)</code> fonksiyonu tüm reel eksende periyodiktir (<code>2π</code> periyoduyla kendini tekrarlar). Yatay doğru testini (Horizontal Line Test) sonsuz sayıda ihlal eder: Örneğin <code>sin(x) = 0.5</code> denkleminin sonsuz sayıda çözümü vardır (<code>π/6, 5π/6, 13π/6...</code>).
                  <br /><br />
                  Bir ters fonksiyonun tek bir geçerli çıktı üretebilmesi için tanım kümesi, fonksiyonun kesinlikle artan veya azalan olduğu <strong>esas değer aralığına</strong> kısıtlanmak zorundadır.
                </>
              ) : (
                <>
                  <code>y = sin(x)</code> is periodic across the real line with period <code>2π</code>. It fails the Horizontal Line Test infinitely: <code>sin(x) = 0.5</code> has infinite solutions (<code>π/6, 5π/6, 13π/6...</code>).
                  <br /><br />
                  For an inverse function to exist uniquely, the domain must be restricted to a monotonic <strong>principal interval</strong>.
                </>
              )}
            </p>
          </article>

          {/* Katman 3: Esas Değer Aralıkları */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">3</span>
              {isTr ? 'Esas Değer Aralıkları (Principal Value Intervals)' : 'Principal Value Intervals'}
            </h3>
            <ul className="lesson-list">
              <li>
                <strong>arcsin(x):</strong> Tanım kümesi <code>[-1, 1]</code>, Değer kümesi <code>{"[-π/2, π/2]"}</code>.
              </li>
              <li>
                <strong>arccos(x):</strong> Tanım kümesi <code>[-1, 1]</code>, Değer kümesi <code>[0, π]</code>.
              </li>
              <li>
                <strong>arctan(x):</strong> Tanım kümesi <code>{"(-∞, ∞)"}</code>, Değer kümesi <code>{"(-π/2, π/2)"}</code>.
              </li>
              <li>
                <strong>arcsec(x):</strong> Tanım kümesi <code>{"|x| ≥ 1"}</code>, Değer kümesi <code>{"[0, π/2) ∪ (π/2, π]"}</code>.
              </li>
            </ul>
          </article>

          {/* Katman 4: arcsin Türevinin Geometrik ve Kapalı İspatı */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">4</span>
              {isTr ? 'arcsin(x) Türevinin İspatı: Kapalı Diferansiyel ve Dik Üçgen' : 'Proof of arcsin(x) Derivative: Implicit Differentiation & Right Triangle'}
            </h3>
            <div className="math-proof-box">
              <div className="math-step">
                <span className="step-badge">1</span>
                <code>{"y = arcsin(x) ⟺ sin(y) = x, -π/2 < y < π/2"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">2</span>
                <code>{"d/dx [sin(y)] = d/dx [x] ⟹ cos(y) · (dy/dx) = 1"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">3</span>
                <code>{"dy/dx = 1 / cos(y)"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">4</span>
                <code>{"y ∈ (-π/2, π/2) aralığında cos(y) > 0'dır: cos(y) = √(1 - sin² y) = √(1 - x²)"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">5</span>
                <code>{"d/dx [arcsin(x)] = 1 / √(1 - x²), -1 < x < 1 ∎"}</code>
              </div>
            </div>
          </article>

          {/* Katman 5: arccos Türevi ve Tamamlayıcılık Özdeşliği */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">5</span>
              {isTr ? 'arccos(x) Türevi ve Tamamlayıcılık Özdeşliği' : 'arccos(x) Derivative & Cofunction Identity'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Bir dik üçgende dar açılar birbirini 90°&apos;ye (<code>π/2</code> rad) tamamlar:
                  <br />
                  <code>{"arcsin(x) + arccos(x) = π/2"}</code>.
                  <br /><br />
                  Her iki tarafın x&apos;e göre türevini alırsak:
                  <br />
                  <code>{"d/dx[arcsin x] + d/dx[arccos x] = 0"}</code>
                  <br />
                  <code>{"⟹ d/dx[arccos x] = -d/dx[arcsin x] = -1 / √(1 - x²)"}</code>.
                </>
              ) : (
                <>
                  In a right triangle, acute angles sum to <code>π/2</code>:
                  <br />
                  <code>{"arcsin(x) + arccos(x) = π/2"}</code>.
                  <br /><br />
                  Differentiating both sides:
                  <br />
                  <code>{"d/dx[arcsin x] + d/dx[arccos x] = 0"}</code>
                  <br />
                  <code>{"⟹ d/dx[arccos x] = -d/dx[arcsin x] = -1 / √(1 - x²)"}</code>.
                </>
              )}
            </p>
          </article>
        </div>
      )}

      {/* Tab 2: arctan, arcsec & Derivative Table */}
      {activeTab === 'arctan-arcsec-table' && (
        <div id="panel-arctan-table" role="tabpanel" aria-labelledby="tab-arctan-table" className="tab-content">
          {/* Katman 6: arctan Türevi */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">6</span>
              {isTr ? 'arctan(x) Türevinin İspatı: Pürüzsüz Cebirsel Türev' : 'Proof of arctan(x) Derivative: Smooth Algebraic Result'}
            </h3>
            <div className="math-proof-box">
              <div className="math-step">
                <span className="step-badge">1</span>
                <code>{"y = arctan(x) ⟺ tan(y) = x"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">2</span>
                <code>{"d/dx [tan(y)] = d/dx [x] ⟹ sec²(y) · (dy/dx) = 1"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">3</span>
                <code>{"dy/dx = 1 / sec²(y) = 1 / (1 + tan² y)"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">4</span>
                <code>{"d/dx [arctan(x)] = 1 / (1 + x²), -∞ < x < ∞ ∎"}</code>
              </div>
            </div>
          </article>

          {/* Katman 7: Pürüzsüz Rasyonel Dönüşüm */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">7</span>
              {isTr ? 'Trigonometriden Cebire Pürüzsüz Geçiş' : 'Smooth Bridge from Trigonometry to Algebra'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Ters tanjant türevi <code>1 / (1 + x²)</code>, matematikteki en zarif formüllerden biridir. Fonksiyon trigonometrik bir ters olmasına rağmen, türevinde hiçbir trigonometrik sembol veya karekök kalmaz; rasyonel bir cebirsel fonksiyona dönüşür.
                  Bu formül kalkülüsün ileriki bölümlerinde integrallerin ve Lorentzian dağılımlarının temel taşıdır.
                </>
              ) : (
                <>
                  The derivative <code>1 / (1 + x²)</code> is one of the most elegant formulas in calculus. Despite stemming from an inverse trigonometric root, no trigonometric symbols or radicals survive; it is a smooth rational function.
                </>
              )}
            </p>
          </article>

          {/* Katman 8: arcsec Türevi ve Mutlak Değer */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">8</span>
              {isTr ? 'arcsec(x) Türevi ve Mutlak Değerin Önemi' : 'arcsec(x) Derivative and the Role of Absolute Value'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Thomas s. 190&apos;da açıklandığı üzere:
                  <br />
                  <code>{"d/dx [arcsec(x)] = 1 / (|x| · √(x² - 1)), |x| > 1"}</code>.
                  <br /><br />
                  Paydadaki mutlak değer <code>|x|</code>, türevin hem <code>x &gt; 1</code> hem de <code>x &lt; -1</code> kollarında pozitif kalmasını sağlar; çünkü <code>arcsec(x)</code> her iki aralıkta da kesin olarak artan bir fonksiyondur.
                </>
              ) : (
                <>
                  As detailed in Thomas p. 190:
                  <br />
                  <code>{"d/dx [arcsec(x)] = 1 / (|x| · √(x² - 1)), |x| > 1"}</code>.
                  <br /><br />
                  The absolute value <code>|x|</code> ensures the derivative remains positive on both branches (<code>x &gt; 1</code> and <code>x &lt; -1</code>), reflecting that <code>arcsec(x)</code> is strictly increasing everywhere.
                </>
              )}
            </p>
          </article>

          {/* Katman 9: Zincir Kuralı ile Bileşke Formüller */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">9</span>
              {isTr ? 'Zincir Kuralı ile Bileşke Ters Trigonometrik Türevler' : 'Chain Rule with Inverse Trigonometric Functions'}
            </h3>
            <p>
              {isTr ? (
                <>
                  İç fonksiyon <code>u = g(x)</code> olduğunda:
                  <br />
                  <code>{"d/dx [arcsin(u)] = (1 / √(1 - u²)) · (du/dx)"}</code>
                  <br />
                  <code>{"d/dx [arctan(u)] = (1 / (1 + u²)) · (du/dx)"}</code>
                  <br />
                  Örneğin <code>y = arctan(2x)</code> için <code>{"dy/dx = 2 / (1 + 4x²)"}</code> elde edilir.
                </>
              ) : (
                <>
                  For an inner differentiable function <code>u = g(x)</code>:
                  <br />
                  <code>{"d/dx [arcsin(u)] = (1 / √(1 - u²)) · (du/dx)"}</code>
                  <br />
                  <code>{"d/dx [arctan(u)] = (1 / (1 + u²)) · (du/dx)"}</code>
                  <br />
                  For example, <code>y = arctan(2x)</code> yields <code>{"dy/dx = 2 / (1 + 4x²)"}</code>.
                </>
              )}
            </p>
          </article>

          {/* Katman 10: Tam Türev Tablosu */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">10</span>
              {isTr ? 'Thomas 3.9 Tam Ters Trigonometrik Türev Tablosu' : 'Thomas 3.9 Complete Inverse Trig Derivative Table'}
            </h3>
            <div className="math-proof-box">
              <div className="math-step">
                <code>{"d/dx [arcsin x] = + 1 / √(1 - x²)"}</code>
              </div>
              <div className="math-step">
                <code>{"d/dx [arccos x] = - 1 / √(1 - x²)"}</code>
              </div>
              <div className="math-step">
                <code>{"d/dx [arctan x] = + 1 / (1 + x²)"}</code>
              </div>
              <div className="math-step">
                <code>{"d/dx [arccot x] = - 1 / (1 + x²)"}</code>
              </div>
              <div className="math-step">
                <code>{"d/dx [arcsec x] = + 1 / (|x| √(x² - 1))"}</code>
              </div>
              <div className="math-step">
                <code>{"d/dx [arccsc x] = - 1 / (|x| √(x² - 1))"}</code>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Tab 3: Examples, Robotics atan2 & Pitfalls */}
      {activeTab === 'examples-robot-pitfalls' && (
        <div id="panel-robot-pitfalls" role="tabpanel" aria-labelledby="tab-robot-pitfalls" className="tab-content">
          {/* Katman 11: Sayısal Örnek ve Adım Adım İnceleme */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">11</span>
              {isTr ? 'Sayısal Altın Örnekler: arcsin(0.5) ve arctan(1.0)' : 'Numerical Golden Cases: arcsin(0.5) and arctan(1.0)'}
            </h3>
            <p>
              {isTr ? (
                <>
                  <strong>Örnek 1:</strong> <code>x = 0.5</code> için <code>{"y = arcsin(0.5) = π/6 rad (30°)"}</code>.
                  <br />
                  Türev: <code>{"dy/dx = 1 / √(1 - 0.25) = 1 / √0.75 = 2 / √3 ≈ 1.154701"}</code>.
                  <br /><br />
                  <strong>Örnek 2:</strong> <code>x = 1.0</code> için <code>{"y = arctan(1.0) = π/4 rad (45°)"}</code>.
                  <br />
                  Türev: <code>{"dy/dx = 1 / (1 + 1²) = 1 / 2 = 0.500000"}</code>.
                </>
              ) : (
                <>
                  <strong>Case 1:</strong> At <code>x = 0.5</code>, <code>{"y = arcsin(0.5) = π/6 rad (30°)"}</code>.
                  <br />
                  Derivative: <code>{"dy/dx = 1 / √(1 - 0.25) = 2 / √3 ≈ 1.154701"}</code>.
                  <br /><br />
                  <strong>Case 2:</strong> At <code>x = 1.0</code>, <code>{"y = arctan(1.0) = π/4 rad (45°)"}</code>.
                  <br />
                  Derivative: <code>{"dy/dx = 1 / (1 + 1²) = 0.500000"}</code>.
                </>
              )}
            </p>
          </article>

          {/* Katman 12: Sık Yapılan Hatalar ve Kavram Yanılgıları */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">12</span>
              {isTr ? 'Sık Yapılan Hatalar ve Kavram Yanılgıları' : 'Common Pitfalls and Misconceptions'}
            </h3>
            <ul className="lesson-list">
              <li>
                <strong>{"sin⁻¹(x) ile (sin x)⁻¹ Karışıklığı:"}</strong>{' '}
                {isTr ? "sin⁻¹(x) veya arcsin(x) fonksiyonel terstir (açıyı bulur). (sin x)⁻¹ ise çarpmaya göre terstir, yani cosecant (csc x = 1 / sin x)'tir. İkisi tamamen farklı kavramlardır." : "sin⁻¹(x) is inverse function (angle). (sin x)⁻¹ is reciprocal (csc x = 1 / sin x). They are completely distinct."}
              </li>
              <li>
                <strong>{"Tanım Sınırları ve Düşey Teğetler (|x| = 1):"}</strong>{' '}
                {isTr ? "x = ±1 noktalarında √(1 - x²) = 0 olduğundan arcsin ve arccos türevleri tanımsızdır (sonsuza gider, dikey teğet oluşur)." : "At x = ±1, √(1 - x²) = 0, so arcsin and arccos derivatives blow up to infinity (vertical tangents)."}
              </li>
              <li>
                <strong>{"Dört Bölge Uyuşmazlığı (atan vs atan2):"}</strong>{' '}
                {isTr ? "arctan(y/x) yalnızca (-π/2, π/2) aralığında açı verir; II. ve III. bölgelerdeki işaretleri ayırt edemez. Yazılım ve robotikte daima iki argümanlı atan2(y, x) kullanılır." : "arctan(y/x) only outputs in (-π/2, π/2); it cannot distinguish Quadrant II and III. Software and robotics always use atan2(y, x)."}
              </li>
            </ul>
          </article>

          {/* Katman 13: Kod ve Algoritmik Temsil */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">13</span>
              {isTr ? 'Kod ve Algoritmik Temsil: Dört Dilli Mimari' : 'Code & Algorithmic Representation: Polyglot Architecture'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Aşağıdaki kod sekmesinde Python, TypeScript, C++20 ve Rust dillerinde arcsin ve arctan analitik diferansiyel adımlarını inceleyebilirsiniz. Dört dil de IEEE 754 standardıyla tam olarak aynı altın sayısal çıktıları üretir.
                </>
              ) : (
                <>
                  Inspect analytical differentiation in Python, TypeScript, C++20, and Rust in the code tabs below. All 4 languages yield identical IEEE 754 golden outputs.
                </>
              )}
            </p>
          </article>

          {/* Katman 14: Yapay Zekâ ve Robotik Bağlantısı */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">14</span>
              {isTr ? 'Yapay Zekâ ve Robotik Bağlantısı: EKF Lokalizasyon ve SLAM' : 'AI & Robotics Connection: EKF Localization and SLAM'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Otonom araçlar ve robotlar, LiDAR veya kamera ile gördükleri harita işaretçilerinden yönelim açısını <code>{"θ = atan2(dy, dx)"}</code> ile kestirir. Genişletilmiş Kalman Filtresi (EKF), gözlem kovaryansını güncellemek için ters tanjantın türevlerinden oluşan Jacobian matrisini (<code>{"[-dy/r², dx/r²]"}</code>) kullanır.
                </>
              ) : (
                <>
                  Autonomous vehicles estimate bearing heading from landmark features via <code>{"θ = atan2(dy, dx)"}</code>. The Extended Kalman Filter (EKF) uses the Jacobian gradient matrix (<code>{"[-dy/r², dx/r²]"}</code>) derived from inverse tangent differentiation.
                </>
              )}
            </p>
          </article>

          {/* Katman 15: Pekiştirme ve Öz Değerlendirme */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">15</span>
              {isTr ? 'Pekiştirme Soruları ve Öz Değerlendirme' : 'Self-Assessment & Challenge Questions'}
            </h3>
            <div className="quiz-box">
              <p><strong>{isTr ? 'Soru 1:' : 'Question 1:'}</strong> {isTr ? "f(x) = arcsin(3x) fonksiyonunun x = 0 noktasındaki teğet eğimi kaçtır?" : "What is the slope of f(x) = arcsin(3x) at x = 0?"}</p>
              <p className="quiz-hint">{isTr ? "İpucu: Zincir kuralı f'(x) = 3 / √(1 - 9x²). x = 0 için 3 / 1 = 3." : "Hint: Chain rule f'(x) = 3 / √(1 - 9x²). At x = 0, 3 / 1 = 3."}</p>
              
              <p><strong>{isTr ? 'Soru 2:' : 'Question 2:'}</strong> {isTr ? "arctan(x) eğrisinin eğimi hangi noktada maksimumdur?" : "At what point is the slope of arctan(x) maximized?"}</p>
              <p className="quiz-hint">{isTr ? "İpucu: f'(x) = 1 / (1 + x²). Payda x = 0 noktasında en küçük (1) olduğundan eğim maksimum 1.0 değerini x = 0 noktasında alır." : "Hint: f'(x) = 1 / (1 + x²). Denominator is minimized at x = 0 (1), so maximum slope is 1.0 at x = 0."}</p>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
