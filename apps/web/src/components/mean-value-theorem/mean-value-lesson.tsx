'use client';

import React, { useState } from 'react';

type MeanValueLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'rolle-and-mvt-foundations' | 'proofs-and-corollaries' | 'examples-ai-and-traps';

export function MeanValueLesson({ locale }: MeanValueLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('rolle-and-mvt-foundations');

  return (
    <section className="lesson-panel" aria-labelledby="mean-value-lesson-heading">
      <div className="panel-header">
        <h2 id="mean-value-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Ortalama Değer Teoremi (The Mean Value Theorem)'
            : '📚 15-Layer Pedagogy: The Mean Value Theorem'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §4.2 (s. 232–241)"}</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-mvt-foundations"
          aria-selected={activeTab === 'rolle-and-mvt-foundations'}
          aria-controls="panel-mvt-foundations"
          className={`tab-btn ${activeTab === 'rolle-and-mvt-foundations' ? 'active' : ''}`}
          onClick={() => setActiveTab('rolle-and-mvt-foundations')}
        >
          {isTr ? '1. Rolle & MVT Temelleri' : '1. Rolle & MVT Foundations'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-mvt-proofs"
          aria-selected={activeTab === 'proofs-and-corollaries'}
          aria-controls="panel-mvt-proofs"
          className={`tab-btn ${activeTab === 'proofs-and-corollaries' ? 'active' : ''}`}
          onClick={() => setActiveTab('proofs-and-corollaries')}
        >
          {isTr ? '2. Matematiksel İspatlar & Korolar' : '2. Proofs & Corollaries'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-mvt-ai-traps"
          aria-selected={activeTab === 'examples-ai-and-traps'}
          aria-controls="panel-mvt-ai-traps"
          className={`tab-btn ${activeTab === 'examples-ai-and-traps' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples-ai-and-traps')}
        >
          {isTr ? '3. Örnekler, Lipschitz AI & Tuzaklar' : '3. Examples, Lipschitz AI & Traps'}
        </button>
      </div>

      {/* Tab 1: Rolle and MVT Foundations */}
      {activeTab === 'rolle-and-mvt-foundations' && (
        <div
          id="panel-mvt-foundations"
          role="tabpanel"
          aria-labelledby="tab-mvt-foundations"
          className="lesson-content"
        >
          {/* Layer 1: Story / Hook */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 01 · Story / Hikâye' : 'Layer 01 · Story'}</span>
            <h3>{isTr ? 'Otoyol Gişe Radarlarının Kaçınılmaz Mantığı' : 'The Inescapable Logic of Toll Road Radars'}</h3>
            <p>
              {isTr
                ? 'İstanbul-Ankara otoyolunda iki gişe arasındaki 120 km mesafeyi tam 1 saatte katettiğinizi hayal edin. Çıkış gişesinde polis sizi durdurur ve hız sınırı 110 km/s olan otoyolda hız yaptığınız gerekçesiyle ceza yazar. "Yol boyunca hiçbir sabit radara yakalanmadım, anlık hızımı ölçmediniz!" diye itiraz edebilirsiniz. Ancak polis memuru Ortalama Değer Teoremini bilir: Eğer konumunuz zamanla sürekli ve türevlenebilir değiştiyse, ortalama hızınız 120 km/s olduğuna göre yolculuğun EN AZ BİR ANINDA hız göstergeniz KESİNLİKLE tam olarak 120 km/s hızını göstermiştir.'
                : 'Imagine driving 120 km between two highway toll booths in exactly 1 hour. At the exit, an officer issues a ticket on a road with a 110 km/h speed limit. You protest: "You never caught me on a speed gun, you can’t prove my instantaneous speed!" But the officer knows the Mean Value Theorem: Since position is continuous and differentiable over time, having an average speed of 120 km/h mathematically guarantees that at LEAST AT ONE MOMENT, your speedometer read exactly 120 km/h.'}
            </p>
          </article>

          {/* Layer 2: Rolle's Theorem */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 02 · Teorem 3: Rolle Teoremi' : 'Layer 02 · Theorem 3: Rolle’s Theorem'}</span>
            <h3>{isTr ? 'Yatay Kirişte Sıfır Eğim Garantisi' : 'Zero Slope Guarantee on Level Chords'}</h3>
            <p>
              {isTr
                ? 'Michel Rolle (1691) tarafından ortaya konan bu teorem, Ortalama Değer Teoreminin temel yapı taşıdır:'
                : 'Formulated by Michel Rolle in 1691, this theorem forms the foundation of the Mean Value Theorem:'}
            </p>
            <div className="math-display">
              <code>{'f, [a, b] kapalı aralığında SÜREKLİ'}</code>
              <br />
              <code>{'f, (a, b) açık aralığında TÜREVLENEBİLİR'}</code>
              <br />
              <code>{'f(a) = f(b)'}</code>
              <br />
              <code>{'⟹ ∃ c ∈ (a, b)  öyle ki  f\'(c) = 0 (yatay teğet)'}</code>
            </div>
            <p>
              {isTr
                ? 'Fonksiyon başlangıç ve bitiş noktalarında aynı yüksekliğe sahipse, eğri yukarı çıkıp geri inmek (veya aşağı inip geri çıkmak) zorundadır. Dönüş yaptığı zirve veya dip noktasında teğet tamamen yataydır.'
                : 'If a curve starts and finishes at identical heights, it must turn around somewhere in between. At that peak or valley, the tangent line is completely horizontal.'}
            </p>
          </article>

          {/* Layer 3: Geometric Meaning of Rolle */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 03 · Geometrik Sezgi: Rolle Teoremi' : 'Layer 03 · Geometric Intuition: Rolle'}</span>
            <h3>{isTr ? 'Tepe ve Vadi Dönüşlerinde Eğimin Sıfırlanması' : 'Vanishing Slopes at Peaks and Troughs'}</h3>
            <p>
              {isTr
                ? 'Eğer fonksiyon sabit bir doğruysa, aralıktaki tüm noktalarda f\'(c)=0\'dır. Sabit değilse, Ekstremum Değer Teoremi (EVT) gereği fonksiyon [a, b] aralığında mutlaka mutlak maksimum ve mutlak minimum değerlerine ulaşır. f(a)=f(b) olduğundan bu ekstremumlardan en az biri aralığın İÇİNDE (a, b) gerçekleşmelidir. Fermat Teoremi gereği iç noktadaki bu yerel ekstremumda türev sıfır olmak zorundadır.'
                : 'If f is a constant function, f\'(c)=0 everywhere. If f is non-constant, the Extreme Value Theorem (EVT) guarantees it achieves absolute extrema in [a, b]. Since endpoints are level (f(a)=f(b)), at least one extremum occurs in the INTERIOR (a, b). By Fermat’s Theorem, the derivative vanishes at that interior turning point.'}
            </p>
          </article>

          {/* Layer 4: The Mean Value Theorem (MVT) */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 04 · Teorem 4: Ortalama Değer Teoremi (MVT)' : 'Layer 04 · Theorem 4: The Mean Value Theorem'}</span>
            <h3>{isTr ? 'Eğri Üzerinde Paralel Teğet Varlığı' : 'Existence of a Parallel Tangent'}</h3>
            <p>
              {isTr
                ? 'Rolle Teoreminin genel eğimli kirişlere genelleştirilmiş halidir:'
                : 'Generalization of Rolle’s Theorem to arbitrary slanted secant chords:'}
            </p>
            <div className="math-display">
              <code>{'f, [a, b] kapalı aralığında SÜREKLİ'}</code>
              <br />
              <code>{'f, (a, b) açık aralığında TÜREVLENEBİLİR'}</code>
              <br />
              <code>{'⟹ ∃ c ∈ (a, b)  öyle ki:   f\'(c) = [f(b) - f(a)] / (b - a)'}</code>
            </div>
            <p>
              {isTr
                ? 'Eşitliğin sağ tarafı (a, f(a)) ile (b, f(b)) noktalarını birleştiren SEKANT KİRİŞİNİN EĞİMİDİR (m_sekant). Sol taraf ise c noktasındaki TEĞETİN EĞİMİDİR (f\'(c)). Teorem, kirişe tam paralel en az bir teğetin var olduğunu söyler.'
                : 'The right-hand side is the SECANT CHORD SLOPE (m_secant) connecting endpoints. The left-hand side is the INSTANTANEOUS TANGENT SLOPE at c (f\'(c)). The theorem guarantees at least one tangent exactly parallel to the chord.'}
            </p>
          </article>

          {/* Layer 5: Geometric Meaning of MVT */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 05 · Geometrik Yorum: Kiriş ve Teğet Paralelliği' : 'Layer 05 · Secant & Tangent Parallelism'}</span>
            <h3>{isTr ? 'Dönüş ve Eğim Eşleşmesi' : 'Slope Equivalence via Chord Translation'}</h3>
            <p>
              {isTr
                ? 'Geometrik olarak, sekant kirişini kendisine paralel kalacak şekilde yukarı veya aşağı ötelediğinizi hayal edin. Kiriş eğriden ayrılmadan önce son olarak temas ettiği teğet noktası c, aradığımız MVT noktasıdır. Birden fazla dalgaya sahip eğrilerde bu şekilde 2, 3 veya daha fazla paralel teğet noktası bulunabilir.'
                : 'Geometrically, imagine translating the secant chord parallel to itself across the curve. The last point of contact before leaving the curve is a tangency point c satisfying MVT. For wavy or oscillatory curves, there may be multiple parallel points c.'}
            </p>
          </article>
        </div>
      )}

      {/* Tab 2: Proofs and Corollaries */}
      {activeTab === 'proofs-and-corollaries' && (
        <div
          id="panel-mvt-proofs"
          role="tabpanel"
          aria-labelledby="tab-mvt-proofs"
          className="lesson-content"
        >
          {/* Layer 6: Proof of Rolle's Theorem */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 06 · Matematiksel İspat: Rolle Teoremi' : 'Layer 06 · Proof: Rolle’s Theorem'}</span>
            <h3>{isTr ? 'EVT ve Fermat Teoremi Yardımıyla İspat' : 'Proof via EVT and Fermat’s Theorem'}</h3>
            <p>
              {isTr
                ? 'İspat Adımları:'
                : 'Proof Steps:'}
            </p>
            <ol className="lesson-numbered-list">
              <li>
                {isTr
                  ? 'f, [a, b] üzerinde sürekli olduğundan Ekstremum Değer Teoremi (EVT) gereği bir mutlak maksimum M ve bir mutlak minimum m değerine ulaşır.'
                  : 'Since f is continuous on [a, b], by the Extreme Value Theorem (EVT) it achieves an absolute maximum M and absolute minimum m.'}
              </li>
              <li>
                {isTr
                  ? 'Eğer M = m ise f sabittir; her c ∈ (a, b) için f\'(c) = 0 olur.'
                  : 'If M = m, f is constant; f\'(c) = 0 for every c in (a, b).'}
              </li>
              <li>
                {isTr
                  ? 'Eğer M > m ise, f(a) = f(b) olduğundan bu iki ekstremumdan en az biri (örneğin maksimum) uç noktalarda DEĞİL, bir iç nokta c ∈ (a, b)\'de gerçekleşir.'
                  : 'If M > m, since f(a) = f(b), at least one extremum occurs in the interior (a, b) rather than at the endpoints.'}
              </li>
              <li>
                {isTr
                  ? 'f iç nokta c\'de yerel ekstremuma sahip ve türevlenebilir olduğundan Fermat Teoremi gereği f\'(c) = 0 olmak zorundadır. ■'
                  : 'By Fermat’s Theorem, f\'(c) = 0 at that interior extremum. ■'}
              </li>
            </ol>
          </article>

          {/* Layer 7: Proof of MVT */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 07 · Matematiksel İspat: Ortalama Değer Teoremi' : 'Layer 07 · Proof: Mean Value Theorem'}</span>
            <h3>{isTr ? 'Yardımcı Fonksiyon h(x) ve Rolle İndirgemesi' : 'Auxiliary Function h(x) & Reduction to Rolle'}</h3>
            <p>
              {isTr
                ? 'MVT, eğrinin sekant kirişinden dikey uzaklığını ölçen dahiyane bir yardımcı fonksiyon h(x) tanımlanarak Rolle Teoremine indirgenir:'
                : 'MVT is proven by constructing an auxiliary function h(x) measuring vertical displacement between the curve and the secant chord:'}
            </p>
            <div className="math-display">
              <code>{'Sekant Doğrusu: g(x) = f(a) + [ (f(b) - f(a)) / (b - a) ] · (x - a)'}</code>
              <br />
              <code>{'Düşey Fark: h(x) = f(x) - g(x)'}</code>
            </div>
            <ul className="lesson-list">
              <li><code>{'h(a) = f(a) - g(a) = f(a) - f(a) = 0'}</code></li>
              <li><code>{'h(b) = f(b) - g(b) = f(b) - f(b) = 0'}</code></li>
              <li>{isTr ? 'h(a) = h(b) = 0 olduğundan h(x) fonksiyonu Rolle Teoreminin tüm koşullarını sağlar!' : 'Since h(a) = h(b) = 0, h(x) satisfies all hypotheses of Rolle’s Theorem!'}</li>
              <li><code>{"∃ c ∈ (a, b) :  h'(c) = f'(c) - g'(c) = 0  ⟹  f'(c) = [f(b) - f(a)] / (b - a). ■"}</code></li>
            </ul>
          </article>

          {/* Layer 8: Corollary 1 */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 08 · Koro 1: Sıfır Türev Sabit Fonksiyonu Doğurur' : 'Layer 08 · Corollary 1: Zero Derivative'}</span>
            <h3>{"f'(x) = 0 ⟹ f(x) = C"}</h3>
            <p>
              {isTr
                ? 'Eğer (a, b) açık aralığındaki her x için f\'(x) = 0 ise, o halde f bu aralıkta bir sabittir (f(x) = C).'
                : 'If f\'(x) = 0 at each point of an open interval (a, b), then f(x) = C (a constant) for all x in the interval.'}
            </p>
            <p>
              {isTr
                ? 'İspat: Aralıktan herhangi iki x₁ < x₂ noktası seçin. MVT gereği (f(x₂) - f(x₁)) / (x₂ - x₁) = f\'(c) = 0 olur. Buradan f(x₂) - f(x₁) = 0 ⟹ f(x₁) = f(x₂) elde edilir.'
                : 'Proof: Pick any x₁ < x₂. By MVT, (f(x₂) - f(x₁)) / (x₂ - x₁) = f\'(c) = 0, which implies f(x₁) = f(x₂).'}
            </p>
          </article>

          {/* Layer 9: Corollary 2 */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 09 · Koro 2: Aynı Türeve Sahip Fonksiyonlar Sabitle Ayrılır' : 'Layer 09 · Corollary 2: Same Derivative'}</span>
            <h3>{"f'(x) = g'(x) ⟹ f(x) = g(x) + C"}</h3>
            <p>
              {isTr
                ? 'Bu koro tüm Kalkülüs integral hesabının ve diferansiyel denklemlerin en temel kuralıdır: Eğer iki fonksiyonun türevi özdeşse, aralarındaki fark bir sabittir.'
                : 'This corollary forms the absolute foundation of integral calculus: Functions with identical derivatives differ by only an additive constant.'}
            </p>
            <div className="math-display">
              <code>{"(f - g)'(x) = f'(x) - g'(x) = 0 ⟹ f(x) - g(x) = C ⟹ f(x) = g(x) + C"}</code>
            </div>
          </article>

          {/* Layer 10: Corollary 3 */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 10 · Koro 3: Türevin İşareti ve Monotonluk' : 'Layer 10 · Corollary 3: Monotonicity'}</span>
            <h3>{isTr ? 'Artan ve Azalan Fonksiyon Sınaması' : 'First Derivative Test for Monotonicity'}</h3>
            <p>
              {isTr
                ? 'Ortalama Değer Teoremi, türev işaretinin eğrinin yükselişini veya inişini belirlediğini kanıtlar:'
                : 'MVT proves that the algebraic sign of the derivative dictates curve trajectory:'}
            </p>
            <ul className="lesson-list">
              <li><code>{"f'(x) > 0  (∀ x ∈ (a, b))  ⟹  f, [a, b] üzerinde KESİN ARTANDIR (strictly increasing)."}</code></li>
              <li><code>{"f'(x) < 0  (∀ x ∈ (a, b))  ⟹  f, [a, b] üzerinde KESİN AZALANDIR (strictly decreasing)."}</code></li>
            </ul>
          </article>
        </div>
      )}

      {/* Tab 3: Examples, AI and Traps */}
      {activeTab === 'examples-ai-and-traps' && (
        <div
          id="panel-mvt-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-mvt-ai-traps"
          className="lesson-content"
        >
          {/* Layer 11: Worked Golden Example 1 */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 11 · Çözümlü Altın Örnek 1: Parabol' : 'Layer 11 · Golden Example 1: Parabola'}</span>
            <h3>{"f(x) = x²  üzerinde  [0, 2]"}</h3>
            <p>
              {isTr
                ? 'Thomas 13e Örnek 3\'ün adım adım çözümü:'
                : 'Step-by-step resolution of Thomas 13e Example 3:'}
            </p>
            <ul className="lesson-list">
              <li><code>{"a = 0, b = 2 ⟹ f(0) = 0, f(2) = 4"}</code></li>
              <li><code>{"m_sekant = (4 - 0) / (2 - 0) = 2.0"}</code></li>
              <li><code>{"f'(c) = 2c = m_sekant = 2.0 ⟹ c = 1.0 ∈ (0, 2)"}</code></li>
              <li>
                {isTr
                  ? 'c = 1.0 noktasındaki teğet doğrusu: y - 1 = 2(x - 1) ⟹ y = 2x - 1. Bu teğet, (0, 0) ile (2, 4)\'ü birleştiren sekant kirişine (y = 2x) tam paraleldir!'
                  : 'Tangent at c = 1.0: y - 1 = 2(x - 1) ⟹ y = 2x - 1. Perfectly parallel to the secant line y = 2x!'}
              </li>
            </ul>
          </article>

          {/* Layer 12: Worked Golden Example 2 */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 12 · Çözümlü Altın Örnek 2: Karekök Modeli' : 'Layer 12 · Golden Example 2: Square Root'}</span>
            <h3>{"f(x) = √x  üzerinde  [1, 4]"}</h3>
            <p>
              {isTr
                ? 'Thomas 13e Örnek 4\'ün adım adım analitik çözümü:'
                : 'Analytical solution of Thomas 13e Example 4:'}
            </p>
            <ul className="lesson-list">
              <li><code>{"a = 1, b = 4 ⟹ f(1) = 1, f(4) = 2"}</code></li>
              <li><code>{"m_sekant = (2 - 1) / (4 - 1) = 1/3 ≈ 0.3333"}</code></li>
              <li><code>{"f'(c) = 1 / (2√c) = 1/3 ⟹ 2√c = 3 ⟹ √c = 1.5 ⟹ c = 2.25 ∈ (1, 4)"}</code></li>
              <li>
                {isTr
                  ? 'Dikkat: c = 2.25 değeri [1, 4] aralığının orta noktası (2.5) DEĞİLDİR! MVT teğetin ortada olacağını iddia etmez; sadece aralıkta var olduğunu garanti eder.'
                  : 'Notice: c = 2.25 is NOT the interval midpoint (2.5)! MVT asserts existence of c, not that c is symmetric.'}
              </li>
            </ul>
          </article>

          {/* Layer 13: Non-Example & Broken Hypotheses */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 13 · Karşıt Örnek: Koşullar Bozulursa Ne Olur?' : 'Layer 13 · Broken Hypotheses Counterexample'}</span>
            <h3>{"f(x) = |x|  üzerinde  [-1, 2]"}</h3>
            <p>
              {isTr
                ? 'Neden (a, b) üzerinde türevlenebilirlik şarttır?'
                : 'Why differentiability on (a, b) is strictly mandatory:'}
            </p>
            <ul className="lesson-list">
              <li><code>{"f(-1) = 1, f(2) = 2 ⟹ m_sekant = (2 - 1) / (2 - (-1)) = 1/3"}</code></li>
              <li>
                {isTr
                  ? 'f\'(x) değeri x > 0 için +1, x < 0 için -1\'dir. x = 0 noktasında türev YOKTUR (köşe). Dolayısıyla aralıkta f\'(c) = 1/3 değerini alan hiçbir nokta YOKTUR!'
                  : 'f\'(x) is +1 for x > 0 and -1 for x < 0. At x = 0, no derivative exists (sharp corner). Thus no c satisfies f\'(c) = 1/3!'}
              </li>
              <li>
                {isTr
                  ? 'Sonuç: Tek bir noktada bile türev yoksa MVT garantisi tamamen çöker.'
                  : 'Conclusion: Non-differentiability at even a single interior point completely voids the MVT guarantee.'}
              </li>
            </ul>
          </article>

          {/* Layer 14: AI & Optimization Bridge */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 14 · Yapay Zekâ Köprüsü: Lipschitz Sürekliliği & İniş Lemması' : 'Layer 14 · AI Bridge: Lipschitz Continuity'}</span>
            <h3>{isTr ? 'Makine Öğreniminde Gradyan Patlaması ve Yakınsama Sınırı' : 'Gradient Explosion & Convergence Bounds in ML'}</h3>
            <p>
              {isTr
                ? 'Derin öğrenmede kayıp fonksiyonunun gradyan değişim hızı Ortalama Değer Teoremi ile sınırlanır:'
                : 'In deep learning, loss surface gradient variation is bounded via the Mean Value Theorem:'}
            </p>
            <div className="math-display">
              <code>{'|f(x) - f(y)| = |f\'(c)| · |x - y| ≤ L · |x - y|  (Lipschitz Sürekliliği)'}</code>
            </div>
            <p>
              {isTr
                ? 'Wasserstein GAN\'larda (WGAN) diskriminatörün 1-Lipschitz kalması gradient penalty ile sağlanır. Gradyan inişinde (SGD) ise İniş Lemması gereği öğrenme oranı η ≤ 1/L seçilirse kayıp her adımda kesin olarak azalır. η ≥ 2/L seçilirse gradyan patlar (divergence) ve model ağırlıkları NaN üretir.'
                : 'Wasserstein GANs enforce 1-Lipschitz continuity via gradient penalty. In Gradient Descent, the Descent Lemma guarantees loss reduction whenever η ≤ 1/L. If η ≥ 2/L, gradients explode into NaNs.'}
            </p>
          </article>

          {/* Layer 15: Concept Checklist & Common Traps */}
          <article className="layer-card">
            <span className="layer-badge">{isTr ? 'Katman 15 · Kavram Denetim Listesi & Tuzaklar' : 'Layer 15 · Checklist & Traps'}</span>
            <h3>{isTr ? 'Sınavlarda En Sık Yapılan 4 Hata' : 'Top 4 Traps in Exams'}</h3>
            <ul className="lesson-list">
              <li>
                <strong>{isTr ? 'Tuzak 1: c noktasını orta nokta sanmak.' : 'Trap 1: Assuming c is the midpoint.'}</strong>{' '}
                {isTr ? 'c = (a+b)/2 eşitliği YALNIZCA parabollerde (ikinci derece polinomlarda) geçerlidir; genel eğrilerde analitik türev çözülmelidir.' : 'c = (a+b)/2 holds ONLY for quadratic parabolas; general curves require solving f\'(c) = m_sec.'}
              </li>
              <li>
                <strong>{isTr ? 'Tuzak 2: c noktasını uç noktalarda aramak.' : 'Trap 2: Looking for c at the boundary.'}</strong>{' '}
                {isTr ? 'c değeri kesinlikle AÇIK aralıkta (a, b) olmalıdır. c = a veya c = b kabul edilmez.' : 'c must strictly lie in the OPEN interval (a, b); endpoints are invalid.'}
              </li>
              <li>
                <strong>{isTr ? 'Tuzak 3: Köşeleri ve süreksizlikleri unutmak.' : 'Trap 3: Overlooking corners and jumps.'}</strong>{' '}
                {isTr ? '|x| veya parçalı fonksiyonlarda aralıkta köşe varsa MVT garantisi geçerli değildir.' : 'If any corner or discontinuity exists in (a, b), MVT guarantee fails.'}
              </li>
              <li>
                <strong>{isTr ? 'Tuzak 4: Ortalama oran ile anlık oranı karıştırmak.' : 'Trap 4: Confusing average and instantaneous rates.'}</strong>{' '}
                {isTr ? 'm_sekant iki nokta arasındaki genel eğimdir; f\'(c) ise o eğime paralel teğetin değme anıdır.' : 'm_secant is the chord slope across the span; f\'(c) is the instantaneous slope matching it.'}
              </li>
            </ul>
          </article>
        </div>
      )}
    </section>
  );
}
