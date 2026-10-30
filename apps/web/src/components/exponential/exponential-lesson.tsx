'use client';

import React, {useState} from 'react';

type ExponentialLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'definition' | 'natural-e' | 'properties' | 'ai-softmax';

export function ExponentialLesson({locale}: ExponentialLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('definition');

  return (
    <article className="function-lesson-panel" aria-labelledby="lesson-exp-title">
      <header className="lesson-header">
        <div className="lesson-source-tag">
          <span className="source-pill thomas-pill">Thomas’ Calculus 13e §1.5 (s. 36)</span>
          <span className="source-pill ai-pill">
            {isTr ? 'KÖPRÜ: Softmax & Olasılık Dağılımları' : 'BRIDGE: Softmax & Probability Distributions'}
          </span>
        </div>
        <h2 id="lesson-exp-title" className="lesson-title">
          {isTr
            ? 'Üstel Fonksiyonlar, Doğal Taban e ve Softmax Mimarisi'
            : 'Exponential Functions, Natural Base e, and Softmax Architecture'}
        </h2>
        <p className="lesson-lead">
          {isTr
            ? 'Bir büyüklüğün değişim hızı kendi miktarıyla doğru orantılı olduğunda ortaya çıkan evrensel matematiksel yasa: üs kuralları, Euler sayısı e ve modern yapay zekâdaki sınıflandırma olasılıkları.'
            : 'The universal mathematical law that arises when rate of change is proportional to current amount: exponent rules, Euler’s number e, and AI classification probabilities.'}
        </p>
      </header>

      {/* Tabs Nav */}
      <div className="lesson-nav-tabs" role="tablist" aria-label={isTr ? 'Ders Bölümleri' : 'Lesson Sections'}>
        <button
          type="button"
          role="tab"
          id="tab-exp-def"
          aria-selected={activeTab === 'definition'}
          aria-controls="panel-exp-def"
          className={`lesson-nav-btn ${activeTab === 'definition' ? 'active' : ''}`}
          onClick={() => setActiveTab('definition')}
        >
          {isTr ? '1. Tanım ve Büyüme/Azalma' : '1. Definition & Growth/Decay'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-exp-e"
          aria-selected={activeTab === 'natural-e'}
          aria-controls="panel-exp-e"
          className={`lesson-nav-btn ${activeTab === 'natural-e' ? 'active' : ''}`}
          onClick={() => setActiveTab('natural-e')}
        >
          {isTr ? '2. Doğal Taban e Sayısı' : '2. Natural Base e'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-exp-prop"
          aria-selected={activeTab === 'properties'}
          aria-controls="panel-exp-prop"
          className={`lesson-nav-btn ${activeTab === 'properties' ? 'active' : ''}`}
          onClick={() => setActiveTab('properties')}
        >
          {isTr ? '3. Üs Kuralları ve Tuzaklar' : '3. Exponent Laws & Pitfalls'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-exp-ai"
          aria-selected={activeTab === 'ai-softmax'}
          aria-controls="panel-exp-ai"
          className={`lesson-nav-btn ${activeTab === 'ai-softmax' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-softmax')}
        >
          {isTr ? '4. Yapay Zekâ: Softmax & Entropi' : '4. AI: Softmax & Entropy'}
        </button>
      </div>

      {/* Tab 1: Definition */}
      {activeTab === 'definition' && (
        <div id="panel-exp-def" role="tabpanel" aria-labelledby="tab-exp-def" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span>{' '}
              {isTr ? 'Sezgi: Bakteri Çoğalması ve Radyoaktif Yarılanma' : 'Intuition: Bacterial Doubling & Radioactive Half-Life'}
            </h3>
            <p>
              {isTr
                ? 'Bir petri kabındaki bakteri popülasyonu her 20 dakikada bir ikiye katlanır (1, 2, 4, 8, 16...). Buna karşılık radyoaktif Karbon-14 atomları her 5730 yılda bir yarıya iner. Değişken tabanda değil, üstte (kuvvette) olduğunda f(x) = aˣ biçimindeki fonksiyonlara üstel fonksiyon denir.'
                : 'A bacterial culture doubles every 20 minutes (1, 2, 4, 8, 16...). Conversely, Carbon-14 radioactive atoms decay to half their mass every 5730 years. When the independent variable is in the exponent rather than the base, f(x) = aˣ is called an exponential function.'}
            </p>
            <div className="callout-box">
              <strong>{isTr ? 'Kesin Tanım (Thomas 1.5):' : 'Rigorous Definition (Thomas 1.5):'}</strong>
              <p style={{margin: '6px 0 0'}}>
                {isTr
                  ? 'a > 0 ve a ≠ 1 olmak üzere f(x) = aˣ fonksiyonunun tanım kümesi (-∞, ∞) tüm reel sayılar, görüntü kümesi ise (0, ∞) pozitif reel sayılardır.'
                  : 'For a > 0 and a ≠ 1, f(x) = aˣ has domain (-∞, ∞) and range (0, ∞).'}
              </p>
            </div>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">03–04</span>{' '}
              {isTr ? 'Büyüme (a > 1) ve Azalma (0 < a < 1) Dikotomisi' : 'Growth (a > 1) vs Decay (0 < a < 1) Dichotomy'}
            </h3>
            <ul className="lesson-bullets">
              <li>
                <strong>{isTr ? 'a > 1 (Üstel Büyüme):' : 'a > 1 (Exponential Growth):'}</strong>{' '}
                {isTr
                  ? 'Fonksiyon kesin artandır. x → ∞ iken y → ∞ olur; x → -∞ iken y → 0⁺ olur (x ekseni sol yatay asimptottur).'
                  : 'Function is strictly increasing. As x → ∞, y → ∞; as x → -∞, y → 0⁺ (x-axis is the left horizontal asymptote).'}
              </li>
              <li>
                <strong>{isTr ? '0 < a < 1 (Üstel Azalma):' : '0 < a < 1 (Exponential Decay):'}</strong>{' '}
                {isTr
                  ? 'Fonksiyon kesin azalandır. (1/2)ˣ = 2⁻ˣ olduğundan, azalma eğrisi büyüme eğrisinin y eksenine göre simetriğidir.'
                  : 'Function is strictly decreasing. Since (1/2)ˣ = 2⁻ˣ, the decay curve is the reflection of the growth curve across the y-axis.'}
              </li>
              <li>
                <strong>{isTr ? 'Ortak Nokta (0, 1):' : 'Common Pivot (0, 1):'}</strong>{' '}
                {isTr
                  ? 'Her pozitif taban için a⁰ = 1 olduğundan, tüm üstel eğriler istisnasız (0, 1) noktasından geçer.'
                  : 'Because a⁰ = 1 for all positive bases, all exponential curves pass through (0, 1).'}
              </li>
            </ul>
          </section>
        </div>
      )}

      {/* Tab 2: Natural Base e */}
      {activeTab === 'natural-e' && (
        <div id="panel-exp-e" role="tabpanel" aria-labelledby="tab-exp-e" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">05–06</span>{' '}
              {isTr ? 'Doğal Taban e Sayısının Doğuşu: Kesintisiz Bileşik Büyüme' : 'The Birth of Natural Base e: Continuous Compounding'}
            </h3>
            <p>
              {isTr
                ? 'Yıllık %100 faiz veren 1 TL’lik bir yatırım yılda 1 kez bileşirse yıl sonunda 2 TL olur. Yılda n kez bileşirse yıl sonundaki tutar (1 + 1/n)ⁿ formülüyle hesaplanır. n sonsuza giderken para sonsuza patlamaz; evrensel bir sınıra yakınsar:'
                : 'A principal of $1 yielding 100% annual interest compounded once yields $2. Compounded n times per year, final value is (1 + 1/n)ⁿ. As n → ∞, money does not grow unbounded; it converges to a fundamental constant:'}
            </p>
            <div className="formula-highlight">
              e = lim (n → ∞) (1 + 1/n)ⁿ ≈ 2.71828 18284 59045...
            </div>
            <p style={{marginTop: '10px'}}>
              {isTr
                ? 'İsviçreli matematikçi Leonhard Euler’in onuruna e olarak adlandırılan bu sayı irrasyonel ve aşkındır (transcendental).'
                : 'Named in honor of Leonhard Euler, e is an irrational and transcendental constant.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">07–08</span>{' '}
              {isTr ? 'Kalkülüsün Kalbi: Teğet Eğimi 1 Olan Tek Taban' : 'Heart of Calculus: The Unique Base with Unit Slope'}
            </h3>
            <p>
              {isTr
                ? 'Herhangi bir f(x) = aˣ fonksiyonunun (0, 1) noktasındaki teğet eğimi m = ln(a) değerindedir. Örneğin a = 2 için eğim 0.693, a = 3 için 1.099’dur. Teğet eğiminin TAM OLARAK 1.000 olduğu eşsiz ve doğal taban a = e sayısıdır!'
                : 'For any f(x) = aˣ, the tangent slope at (0, 1) is m = ln(a). For a = 2 it is 0.693, for a = 3 it is 1.099. The unique base whose tangent slope at (0, 1) is EXACTLY 1.000 is Euler’s number e!'}
            </p>
            <div className="callout-box">
              <strong>{isTr ? 'Kalkülüs Sonucu:' : 'Calculus Corollary:'}</strong>
              <p style={{margin: '4px 0 0'}}>
                d/dx [eˣ] = eˣ (Kendi türevi kendisine eşit olan yegâne fonksiyon).
              </p>
            </div>
          </section>
        </div>
      )}

      {/* Tab 3: Properties & Misconceptions */}
      {activeTab === 'properties' && (
        <div id="panel-exp-prop" role="tabpanel" aria-labelledby="tab-exp-prop" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">09–10</span>{' '}
              {isTr ? 'Cebirsel Üs Yasaları (Thomas 1.5)' : 'Algebraic Laws of Exponents (Thomas 1.5)'}
            </h3>
            <ul className="lesson-bullets">
              <li><code>aˣ · aʸ = aˣ⁺ʸ</code> — Tabanlar aynıyken üsler toplanır.</li>
              <li><code>aˣ / aʸ = aˣ⁻ʸ</code> — Bölmede üsler çıkarılır.</li>
              <li><code>(aˣ)ʸ = aˣʸ = (aʸ)ˣ</code> — Üssün üssü çarpılır.</li>
              <li><code>(ab)ˣ = aˣ · bˣ</code> — Ortak üs dağıtılır.</li>
              <li><code>(a/b)ˣ = aˣ / bˣ</code> — Bölümde ortak üs dağıtılır.</li>
            </ul>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">13–14</span>{' '}
              {isTr ? 'Kritik Hata: Üstel Fonksiyon (aˣ) vs Kuvvet Fonksiyonu (xᵃ)' : 'Critical Pitfall: Exponential (aˣ) vs Power (xᵃ)'}
            </h3>
            <p>
              {isTr
                ? 'Öğrencilerin en sık yaptığı hata f(x) = x² (kuvvet fonksiyonu, taban değişken, üs sabit) ile f(x) = 2ˣ (üstel fonksiyon, taban sabit, üs değişken) kavramlarını karıştırmaktır. x büyüdükçe 2ˣ, herhangi bir xⁿ polinomundan çok daha hızlı büyür.'
                : 'A frequent error is confusing f(x) = x² (power function: variable base, constant exponent) with f(x) = 2ˣ (exponential function: constant base, variable exponent). As x → ∞, 2ˣ grows strictly faster than any polynomial xⁿ.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 4: AI Softmax */}
      {activeTab === 'ai-softmax' && (
        <div id="panel-exp-ai" role="tabpanel" aria-labelledby="tab-exp-ai" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">11–12</span>{' '}
              {isTr ? 'Yapay Zekâ ve LLM’lerde Softmax Mimarisi' : 'Softmax Architecture in Modern AI and LLMs'}
            </h3>
            <p>
              {isTr
                ? 'ChatGPT ve modern sınıflandırma ağları son katmanda reel sayılardan oluşan "logit" vektörü üretir (örn. [-3.2, 5.1, 0.4]). Bu değerler negatif olabilir ve toplamları 1 değildir. Doğal üstel fonksiyon eᶻ kullanılarak:'
                : 'Classification networks and LLMs produce unconstrained real "logits" at their output head (e.g. [-3.2, 5.1, 0.4]). Using the natural exponential eᶻ:'}
            </p>
            <ol className="lesson-bullets" style={{listStyleType: 'decimal', paddingLeft: '20px'}}>
              <li>
                {isTr
                  ? 'Her zᵢ için eᶻⁱ alınarak değerler kesinlikle pozitif (0, ∞) yapılır.'
                  : 'Computing eᶻⁱ ensures strictly positive numbers in (0, ∞).'}
              </li>
              <li>
                {isTr
                  ? 'Toplam ∑ eᶻʲ değerine bölünerek toplamı tam 1.0 olan geçerli olasılık dağılımı elde edilir.'
                  : 'Dividing by the sum ∑ eᶻʲ normalizes probabilities to sum to exactly 1.0.'}
              </li>
            </ol>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">15</span>{' '}
              {isTr ? 'Numerik Stabilite Hilesi: exp(z - max(z))' : 'Numerical Stability Trick: exp(z - max(z))'}
            </h3>
            <p>
              {isTr
                ? 'IEEE-754 64-bit float formatında e⁷¹⁰ değeri taşma (overflow) yaratarak +Infinity ve ardından NaN sonucuna yol açar. PyTorch ve TensorFlow gibi kütüphaneler tüm logitlerden maksimum logiti çıkarır: z - max(z) ≤ 0 olduğundan exp(z - max(z)) daima [0, 1] aralığında kalır ve taşma imkânsız hale gelir!'
                : 'In IEEE-754 64-bit floating point, e⁷¹⁰ overflows to +Infinity, causing NaN crashes. Modern frameworks subtract the maximum logit: since z - max(z) ≤ 0, exp(z - max(z)) is bounded in [0, 1], guaranteeing zero float overflow!'}
            </p>
          </section>
        </div>
      )}
    </article>
  );
}
