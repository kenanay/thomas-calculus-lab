'use client';

import React, { useState } from 'react';

type InverseLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'inverse-theorem-reflection' | 'logarithm-derivatives-power-rule' | 'examples-ai-pitfalls';

export function InverseDerivativesLesson({ locale }: InverseLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('inverse-theorem-reflection');

  return (
    <section className="lesson-panel" aria-labelledby="inverse-lesson-heading">
      <div className="panel-header">
        <h2 id="inverse-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Ters Fonksiyonlar ve Logaritma Türevleri'
            : '📚 15-Layer Pedagogy: Derivatives of Inverse Functions and Logarithms'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §3.8 (s. 177–187)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-inverse-theorem"
          aria-selected={activeTab === 'inverse-theorem-reflection'}
          aria-controls="panel-inverse-theorem"
          className={`tab-btn ${activeTab === 'inverse-theorem-reflection' ? 'active' : ''}`}
          onClick={() => setActiveTab('inverse-theorem-reflection')}
        >
          {isTr ? '1. Ters Fonksiyon Teoremi & Geometri' : '1. Inverse Function Theorem & Geometry'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-logarithm-power"
          aria-selected={activeTab === 'logarithm-derivatives-power-rule'}
          aria-controls="panel-logarithm-power"
          className={`tab-btn ${activeTab === 'logarithm-derivatives-power-rule' ? 'active' : ''}`}
          onClick={() => setActiveTab('logarithm-derivatives-power-rule')}
        >
          {isTr ? '2. Logaritma Türevleri & Logaritmik Türetme' : '2. Logarithm Derivatives & Log Differentiation'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-examples-ai"
          aria-selected={activeTab === 'examples-ai-pitfalls'}
          aria-controls="panel-examples-ai"
          className={`tab-btn ${activeTab === 'examples-ai-pitfalls' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples-ai-pitfalls')}
        >
          {isTr ? '3. Sayısal Örnekler, AI Köprüsü & Tuzaklar' : '3. Numerical Examples, AI Bridge & Pitfalls'}
        </button>
      </div>

      {/* Tab 1: Inverse Theorem & Reflection Geometry */}
      {activeTab === 'inverse-theorem-reflection' && (
        <div id="panel-inverse-theorem" role="tabpanel" aria-labelledby="tab-inverse-theorem" className="tab-content">
          {/* Katman 1: Hikâye ve Gerçek Dünya Bağlamı */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">1</span>
              {isTr ? 'Hikâye ve Motivasyon: Robotik Ters Kinematik ve Sensör Aynası' : 'Story & Motivation: Robotic Inverse Kinematics & Sensor Mirroring'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Robotik bir cerrahi kolun motor açılarını (<code>θ</code>) bildiğinizde, robot ucunun ameliyat masasındaki konumunu (<code>x, y, z</code>) hesaplamak <strong>ileri kinematik</strong> (<code>f(θ)</code>) işlemidir. Ancak cerrahın istediği şey tam tersidir: Cerrah neşterin ulaştığı konumu belirler; kontrol yazılımı bu konumu sağlayacak motor açılarını <strong>ters kinematik</strong> (<code>f⁻¹(x)</code>) ile bulmak zorundadır.
                  <br /><br />
                  Peki robot ucu saniyede 5 mm hızla hareket ederken motorların hangi açısal hızla dönmesi gerekir? Yanıt: Ters fonksiyonun türevi! Motor hızları ve uç hızı birbirinin tam olarak çarpmaya göre tersi (<code>{"1 / f'(θ)"}</code>) oranında bağlıdır.
                </>
              ) : (
                <>
                  Computing surgical robot tip position (<code>x, y, z</code>) from motor joint angles (<code>θ</code>) is <strong>forward kinematics</strong> (<code>f(θ)</code>). But the surgeon requires the opposite: targeting a precise location, the control software must compute required joint angles via <strong>inverse kinematics</strong> (<code>f⁻¹(x)</code>).
                  <br /><br />
                  How fast must joint motors rotate when the tip moves at 5 mm/s? The answer is the derivative of the inverse function! Joint angular velocity and Cartesian velocity are linked by the reciprocal slope (<code>{"1 / f'(θ)"}</code>).
                </>
              )}
            </p>
          </article>

          {/* Katman 2: Önkoşullar & Sezgi */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">2</span>
              {isTr ? 'Önkoşullar ve Sezgi: Ne Zaman Bir Fonksiyonun Tersi Türevlenebilir?' : 'Prerequisites & Intuition: When is an Inverse Differentiable?'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Bir fonksiyonun tersinin türevlenebilir olması için şu temel koşullar sağlanmalıdır:
                </>
              ) : (
                <>
                  For an inverse function to be differentiable, these conditions must hold:
                </>
              )}
            </p>
            <ul className="lesson-list">
              <li>
                <strong>{isTr ? 'Birebirlik (One-to-One):' : 'One-to-One:'}</strong>{' '}
                {isTr ? "Fonksiyon yatay doğru testini (Horizontal Line Test) geçmelidir; farklı x girdileri farklı y çıktıları üretmelidir." : "The function must pass the Horizontal Line Test; distinct inputs must yield distinct outputs."}
              </li>
              <li>
                <strong>{isTr ? 'Süreklilik ve Türevlenebilirlik:' : 'Continuity & Differentiability:'}</strong>{' '}
                {isTr ? "f bir I aralığında sürekli ve türevlenebilir olmalıdır." : "f must be continuous and differentiable on an interval I."}
              </li>
              <li>
                <strong>{isTr ? "Sıfırdan Farklı Eğim (f'(x) ≠ 0):" : "Non-Zero Derivative (f'(x) ≠ 0):"}</strong>{' '}
                {isTr ? "Eğer orijinal fonksiyonda teğet yataysa (f'(a) = 0), y=x aynasındaki yansıması olan ters fonksiyonda teğet düşey olur (eğim tanımsız / sonsuz)!" : "If the original tangent is horizontal (f'(a) = 0), the mirrored inverse tangent becomes vertical (slope is undefined / infinite)!"}
              </li>
            </ul>
          </article>

          {/* Katman 3: Tanım ve Thomas Teorem 1 */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">3</span>
              {isTr ? "Thomas Teorem 1 (s. 178): Ters Fonksiyonun Türev Kuralı" : "Thomas Theorem 1 (p. 178): The Derivative Rule for Inverses"}
            </h3>
            <div className="math-proof-box">
              <p className="theorem-quote">
                {isTr
                  ? "f bir I aralığında türevlenebilir olsun ve her x ∈ I için f'(x) ≠ 0 olsun. Bu durumda f⁻¹, f(I) aralığında her noktada türevlenebilirdir ve b = f(a) olmak üzere:"
                  : "Let f be differentiable on an interval I, with f'(x) ≠ 0 at every point. Then f⁻¹ is differentiable throughout its domain, and with b = f(a):"}
              </p>
              <div className="math-step">
                <code>{"(f⁻¹)'(b) = 1 / f'(f⁻¹(b)) = 1 / f'(a)"}</code>
              </div>
              <p className="theorem-quote">
                {isTr ? "Leibniz gösterimiyle: dx/dy = 1 / (dy/dx)" : "In Leibniz notation: dx/dy = 1 / (dy/dx)"}
              </p>
            </div>
          </article>

          {/* Katman 4: Geometrik Yansıma ve Eğimler */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">4</span>
              {isTr ? 'Geometrik Yansıma: y = x Aynasında Eğimlerin Takası' : 'Geometric Reflection: Swapping Slopes in the y = x Mirror'}
            </h3>
            <p>
              {isTr ? (
                <>
                  <code>y = f(x)</code> eğrisi üzerindeki herhangi bir <code>(a, b)</code> noktası, <code>y = x</code> doğrusuna göre yansıtıldığında ters fonksiyon üzerindeki <code>(b, a)</code> noktasına dönüşür.
                  <br /><br />
                  Orijinal eğrinin teğet eğimi <code>m = Δy / Δx</code>&apos;tir. Noktanın koordinatları takas edildiğinde (<code>{"x ↔ y"}</code>), değişim farkları da takas edilir: <code>{"Δy' = Δx"}</code> ve <code>{"Δx' = Δy"}</code>.
                  Böylece ters eğrinin eğimi:
                  <br />
                  <code>{"m_inv = Δy' / Δx' = Δx / Δy = 1 / m"}</code>
                  <br /><br />
                  Sonuç: <strong>m · m_inv = 1.0</strong>! İki eğim birbirinin çarpmaya göre tam tersidir.
                </>
              ) : (
                <>
                  Any point <code>(a, b)</code> on <code>y = f(x)</code> reflected across the line <code>y = x</code> lands at <code>(b, a)</code> on <code>f⁻¹</code>.
                  <br /><br />
                  The tangent slope of f is <code>m = Δy / Δx</code>. Because coordinates swap (<code>{"x ↔ y"}</code>), increments also swap: <code>{"Δy' = Δx"}</code> and <code>{"Δx' = Δy"}</code>.
                  Therefore the slope of the inverse is:
                  <br />
                  <code>{"m_inv = Δy' / Δx' = Δx / Δy = 1 / m"}</code>
                  <br /><br />
                  Conclusion: <strong>m · m_inv = 1.0</strong>! The slopes are multiplicative reciprocals.
                </>
              )}
            </p>
          </article>

          {/* Katman 5: Cebirsel İspat (Zincir Kuralı) */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">5</span>
              {isTr ? 'Cebirsel İspat: Zincir Kuralı ile 3 Satırda Türetim' : 'Algebraic Proof: 3-Line Derivation via Chain Rule'}
            </h3>
            <div className="math-proof-box">
              <div className="math-step">
                <span className="step-badge">1</span>
                <code>{"f(f⁻¹(x)) = x"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">2</span>
                <code>{"d/dx [ f(f⁻¹(x)) ] = d/dx [ x ]"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">3</span>
                <code>{"f'(f⁻¹(x)) · (f⁻¹)'(x) = 1 ⟹ (f⁻¹)'(x) = 1 / f'(f⁻¹(x)) ∎"}</code>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Tab 2: Logarithm Derivatives & Log Differentiation */}
      {activeTab === 'logarithm-derivatives-power-rule' && (
        <div id="panel-logarithm-power" role="tabpanel" aria-labelledby="tab-logarithm-power" className="tab-content">
          {/* Katman 6: Doğal Logaritma Türevi */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">6</span>
              {isTr ? 'Doğal Logaritma Türevi: d/dx [ln(x)] = 1/x' : 'Derivative of Natural Logarithm: d/dx [ln(x)] = 1/x'}
            </h3>
            <p>
              {isTr ? (
                <>
                  <code>y = ln(x)</code> fonksiyonu, <code>x = e^y</code> fonksiyonunun tersidir.
                  <br />
                  <code>dx/dy = e^y = x</code> olduğuna göre, Teorem 1&apos;i uygularsak:
                  <br />
                  <code>{"dy/dx = 1 / (dx/dy) = 1 / e^y = 1 / x, x > 0"}</code>.
                </>
              ) : (
                <>
                  <code>y = ln(x)</code> is the inverse of <code>x = e^y</code>.
                  <br />
                  Since <code>dx/dy = e^y = x</code>, applying Theorem 1:
                  <br />
                  <code>{"dy/dx = 1 / (dx/dy) = 1 / e^y = 1 / x, x > 0"}</code>.
                </>
              )}
            </p>
          </article>

          {/* Katman 7: Zincir Kuralı ile Logaritma */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">7</span>
              {isTr ? 'Zincir Kuralı ile Bileşke Logaritma: d/dx [ln(u)] = (1/u) · (du/dx)' : 'Composite Logarithm with Chain Rule: d/dx [ln(u)] = (1/u) · (du/dx)'}
            </h3>
            <p>
              {isTr ? (
                <>
                  İç fonksiyon <code>u = g(x) &gt; 0</code> türevlenebilir olduğunda:
                  <br />
                  <code>{"d/dx [ln(u)] = (1 / u) · (du/dx) = u' / u"}</code>
                  <br /><br />
                  Ayrıca mutlak değerli logaritma için de geçerlidir:
                  <br />
                  <code>{"d/dx [ln|x|] = 1 / x, x ≠ 0"}</code>.
                </>
              ) : (
                <>
                  When inner function <code>u = g(x) &gt; 0</code> is differentiable:
                  <br />
                  <code>{"d/dx [ln(u)] = (1 / u) · (du/dx) = u' / u"}</code>
                  <br /><br />
                  Also valid for absolute value:
                  <br />
                  <code>{"d/dx [ln|x|] = 1 / x, x ≠ 0"}</code>.
                </>
              )}
            </p>
          </article>

          {/* Katman 8: Genel Tabanlar */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">8</span>
              {isTr ? 'Genel Taban Üstel ve Logaritma: a^x ve log_a(x)' : 'General Base Exponential & Logarithm: a^x and log_a(x)'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Taban değiştirme kuralı <code>log_a(x) = ln(x) / ln(a)</code> sayesinde:
                  <br />
                  <code>{"d/dx [log_a(x)] = 1 / (x · ln a), a > 0, a ≠ 1"}</code>
                  <br /><br />
                  Benzer şekilde <code>a^x = e^(x · ln a)</code> olduğundan:
                  <br />
                  <code>{"d/dx [a^x] = a^x · ln(a)"}</code>.
                </>
              ) : (
                <>
                  Via the change-of-base identity <code>log_a(x) = ln(x) / ln(a)</code>:
                  <br />
                  <code>{"d/dx [log_a(x)] = 1 / (x · ln a), a > 0, a ≠ 1"}</code>
                  <br /><br />
                  Similarly because <code>a^x = e^(x · ln a)</code>:
                  <br />
                  <code>{"d/dx [a^x] = a^x · ln(a)"}</code>.
                </>
              )}
            </p>
          </article>

          {/* Katman 9: Logaritmik Türetme */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">9</span>
              {isTr ? 'Logaritmik Türetme (Logarithmic Differentiation): y = x^x' : 'Logarithmic Differentiation: y = x^x'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Hem taban hem üs <code>x</code> değişkenine bağlı olduğunda (örneğin <code>y = x^x</code>), kuvvet kuralı uygulanamaz çünkü üs sabit değildir; üstel kural da uygulanamaz çünkü taban sabit değildir!
                  <br /><br />
                  <strong>Çözüm Yolu:</strong>
                  <br />
                  1. Her iki tarafın doğal logaritmasını al: <code>{"ln(y) = ln(x^x) = x · ln(x)"}</code>.
                  <br />
                  2. x&apos;e göre kapalı türev al: <code>{"(1 / y)(dy/dx) = 1 · ln(x) + x · (1 / x) = ln(x) + 1"}</code>.
                  <br />
                  3. dy/dx&apos;i yalnız bırak: <code>{"dy/dx = y · (ln x + 1) = x^x (ln x + 1)"}</code>.
                </>
              ) : (
                <>
                  When both base and exponent depend on <code>x</code> (e.g. <code>y = x^x</code>), neither power rule nor exponential rule applies!
                  <br /><br />
                  <strong>Algorithm:</strong>
                  <br />
                  1. Take natural logarithm of both sides: <code>{"ln(y) = ln(x^x) = x · ln(x)"}</code>.
                  <br />
                  2. Differentiate implicitly: <code>{"(1 / y)(dy/dx) = ln(x) + 1"}</code>.
                  <br />
                  3. Solve for dy/dx: <code>{"dy/dx = y · (ln x + 1) = x^x (ln x + 1)"}</code>.
                </>
              )}
            </p>
          </article>

          {/* Katman 10: Reel Kuvvet Kuralı İspatı */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">10</span>
              {isTr ? 'Keyfi Reel Sayılar için Kuvvet Kuralı İspatı (Power Rule for Any Real r)' : 'Proof of Power Rule for Any Real Exponent r'}
            </h3>
            <div className="math-proof-box">
              <p>
                {isTr
                  ? "r herhangi bir reel sayı (rasyonel, irrasyonel, π veya √2) olsun. x^r fonksiyonunun türevi:"
                  : "Let r be any arbitrary real number. Then the derivative of x^r is:"}
              </p>
              <div className="math-step">
                <span className="step-badge">1</span>
                <code>{"x^r = e^(r · ln x), x > 0"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">2</span>
                <code>{"d/dx [x^r] = d/dx [ e^(r ln x) ] = e^(r ln x) · d/dx[r ln x]"}</code>
              </div>
              <div className="math-step">
                <span className="step-badge">3</span>
                <code>{"= x^r · (r · 1/x) = r · x^(r - 1) ∎"}</code>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Tab 3: Examples, AI Bridge & Pitfalls */}
      {activeTab === 'examples-ai-pitfalls' && (
        <div id="panel-examples-ai" role="tabpanel" aria-labelledby="tab-examples-ai" className="tab-content">
          {/* Katman 11: Sayısal Örnek ve Doğrulama */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">11</span>
              {isTr ? "Thomas Örnek 1 (s. 178): f(x) = x³ ve a = 2 Altın Örneği" : "Thomas Example 1 (p. 178): f(x) = x³ and a = 2 Golden Case"}
            </h3>
            <p>
              {isTr ? (
                <>
                  <code>f(x) = x³</code> ve <code>{"f'(x) = 3x²"}</code> olsun.
                  <br />
                  <code>a = 2</code> noktasında <code>b = f(2) = 8</code> ve eğim <code>{"f'(2) = 3(2²) = 12.0"}</code>.
                  <br />
                  Ters fonksiyon <code>f⁻¹(x) = x^(1/3)</code> için <code>b = 8</code> noktasında eğim:
                  <br />
                  <code>{"(f⁻¹)'(8) = 1 / f'(2) = 1 / 12 ≈ 0.083333"}</code>.
                  <br />
                  Ters fonksiyonun doğrudan türev formülü <code>(1/3)x^(-2/3)</code> ile de hesaplarsak:
                  <br />
                  <code>(1/3) · 8^(-2/3) = (1/3) · (1/4) = 1/12</code>! Sonuçlar tam olarak örtüşür.
                </>
              ) : (
                <>
                  Let <code>f(x) = x³</code>, so <code>{"f'(x) = 3x²"}</code>.
                  <br />
                  At <code>a = 2</code>, <code>b = f(2) = 8</code> and slope <code>{"f'(2) = 12.0"}</code>.
                  <br />
                  For the inverse <code>f⁻¹(x) = x^(1/3)</code> at <code>b = 8</code>:
                  <br />
                  <code>{"(f⁻¹)'(8) = 1 / f'(2) = 1 / 12 ≈ 0.083333"}</code>.
                  <br />
                  Direct differentiation <code>(1/3)x^(-2/3)</code> yields <code>(1/3) · (1/4) = 1/12</code>, confirming exact equality!
                </>
              )}
            </p>
          </article>

          {/* Katman 12: Sık Yapılan Hatalar ve Yanılgılar */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">12</span>
              {isTr ? 'Sık Yapılan Hatalar ve Kavram Yanılgıları' : 'Common Pitfalls and Misconceptions'}
            </h3>
            <ul className="lesson-list">
              <li>
                <strong>{isTr ? 'f⁻¹(x) ile 1/f(x) Karışıklığı:' : 'Confusing f⁻¹(x) with 1/f(x):'}</strong>{' '}
                {isTr ? "f⁻¹(x) fonksiyonel terstir (ör. x³'ün tersi küpkök x'tir). [f(x)]⁻¹ ise çarpmaya göre terstir (1/x³). İkisi tamamen farklıdır!" : "f⁻¹(x) is the inverse function (cube root of x), while [f(x)]⁻¹ is reciprocal (1/x³). They are completely distinct concepts!"}
              </li>
              <li>
                <strong>{isTr ? 'Hangi Noktada Türev Değerlendirilecek?:' : 'At Which Point to Evaluate the Derivative?:'}</strong>{' '}
                {isTr ? "(f⁻¹)'(b) hesaplanırken f'(b) değil, f'(a) kullanılır! Örneğin (f⁻¹)'(8) için f'(8)=192 değil, f'(2)=12 kullanılır: 1/12." : "To find (f⁻¹)'(b), evaluate 1/f'(a), NOT 1/f'(b)! For (f⁻¹)'(8), evaluate 1/f'(2) = 1/12, not 1/f'(8)."}
              </li>
              <li>
                <strong>{isTr ? 'Logaritma Özelliklerini Yanlış Kullanma:' : 'Misapplying Logarithm Properties:'}</strong>{' '}
                {isTr ? "ln(A + B) ≠ ln A + ln B ve ln(A / B) ≠ ln A / ln B. Yalnızca ln(A · B) = ln A + ln B ve ln(A^B) = B · ln A geçerlidir." : "ln(A + B) ≠ ln A + ln B. Only ln(A · B) = ln A + ln B and ln(A^B) = B · ln A are valid."}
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
                  Aşağıdaki kod sekmesinde Python, TypeScript, C++20 ve Rust dillerinde Teorem 1 hesaplamasını inceleyebilirsiniz. Dört dil de IEEE 754 çift duyarlılıkla <code>a=2, b=8</code> için <code>f&apos;=12.0</code> ve <code>(f⁻¹)&apos;=0.083333</code> altın çıktısını üretir.
                </>
              ) : (
                <>
                  Inspect Theorem 1 implementations across Python, TypeScript, C++20, and Rust in the code tabs below. All 4 languages yield identical double-precision values for <code>a=2, b=8</code>.
                </>
              )}
            </p>
          </article>

          {/* Katman 14: Yapay Zekâ ve Modern Mühendislik Bağlantısı */}
          <article className="layer-card">
            <h3 className="layer-title">
              <span className="layer-num">14</span>
              {isTr ? 'Yapay Zekâ Bağlantısı: Log-Loss ve Tersinir Akışlar (Normalizing Flows)' : 'AI Connection: Log-Loss & Invertible Normalizing Flows'}
            </h3>
            <p>
              {isTr ? (
                <>
                  Derin öğrenmede sınıflandırma modelleri çıktıyı logitlerden olasılıklara (Softmax / Sigmoid) dönüştürür. Logaritma türevinin <code>1/p</code> olması, softmax&apos;ın aktivasyon türeviyle çarpıldığında kusursuz bir lineer hata gradyanı (<code>p - y</code>) oluşturur. Bu sayede derin ağlar doyum yaşamaz ve kararlı öğrenir.
                </>
              ) : (
                <>
                  In deep learning, classifiers convert logits to probabilities via Sigmoid/Softmax. Because the derivative of log is <code>1/p</code>, multiplying with the softmax derivative cancels saturation terms, leaving an exact linear error gradient (<code>p - y</code>).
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
              <p><strong>{isTr ? 'Soru 1:' : 'Question 1:'}</strong> {isTr ? "f(x) = x⁵ + 2x + 1 ise (f⁻¹)'(4) türevi kaçtır?" : "If f(x) = x⁵ + 2x + 1, what is (f⁻¹)'(4)?"}</p>
              <p className="quiz-hint">{isTr ? "İpucu: Önce f(a) = 4 sağlayan a değerini bulun (a = 1). Ardından f'(1) = 5(1⁴) + 2 = 7 hesaplayın. Yanıt: 1/7." : "Hint: Find a such that f(a) = 4 (a = 1). Then compute f'(1) = 5(1⁴) + 2 = 7. Answer: 1/7."}</p>
              
              <p><strong>{isTr ? 'Soru 2:' : 'Question 2:'}</strong> {isTr ? "f(x) = ln(x² + 4) fonksiyonunun x = 1 noktasındaki teğet eğimi kaçtır?" : "What is the slope of f(x) = ln(x² + 4) at x = 1?"}</p>
              <p className="quiz-hint">{isTr ? "İpucu: Zincir kuralı f'(x) = 2x / (x² + 4). x = 1 için 2 / 5 = 0.4." : "Hint: Chain rule f'(x) = 2x / (x² + 4). At x = 1, 2 / 5 = 0.4."}</p>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
