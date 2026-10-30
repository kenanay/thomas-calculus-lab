'use client';

import React, {useState} from 'react';

type LimitLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'concept' | 'limit-laws' | 'squeeze' | 'ai-stability';

export function LimitLesson({locale}: LimitLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('concept');

  return (
    <section className="lesson-panel" aria-labelledby="limit-lesson-heading">
      <div className="panel-header">
        <h2 id="limit-lesson-heading" className="panel-title">
          {isTr ? '📚 15 Katmanlı Pedagojik Ders: Bir Fonksiyonun Limiti ve Limit Yasaları' : '📚 15-Layer Pedagogy: Limit of a Function & Limit Laws'}
        </h2>
        <span className="source-tag">Thomas’ Calculus 13e §2.2 (s. 66)</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-concept"
          aria-selected={activeTab === 'concept'}
          aria-controls="panel-concept"
          className={`tab-btn ${activeTab === 'concept' ? 'active' : ''}`}
          onClick={() => setActiveTab('concept')}
        >
          {isTr ? '1. Sezgi & İki Taraflı Yaklaşım' : '1. Intuition & Two-Sided Approach'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-limit-laws"
          aria-selected={activeTab === 'limit-laws'}
          aria-controls="panel-limit-laws"
          className={`tab-btn ${activeTab === 'limit-laws' ? 'active' : ''}`}
          onClick={() => setActiveTab('limit-laws')}
        >
          {isTr ? '2. Temel Limit Yasaları' : '2. Fundamental Limit Laws'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-squeeze"
          aria-selected={activeTab === 'squeeze'}
          aria-controls="panel-squeeze"
          className={`tab-btn ${activeTab === 'squeeze' ? 'active' : ''}`}
          onClick={() => setActiveTab('squeeze')}
        >
          {isTr ? '3. Sıkıştırma (Sandwich) Teoremi' : '3. Squeeze (Sandwich) Theorem'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-ai-stability"
          aria-selected={activeTab === 'ai-stability'}
          aria-controls="panel-ai-stability"
          className={`tab-btn ${activeTab === 'ai-stability' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-stability')}
        >
          {isTr ? '4. AI Kararlılık & Sayısal Tuzaklar' : '4. AI Stability & Numerical Traps'}
        </button>
      </div>

      {/* Tab 1: Concept & Two-Sided Approach */}
      {activeTab === 'concept' && (
        <div id="panel-concept" role="tabpanel" aria-labelledby="tab-concept" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span>{' '}
              {isTr ? 'Kanca ve Sezgi: Noktada Olmak ile Noktaya Yaklaşmak Arasındaki Fark' : 'Hook & Intuition: Being AT a Point vs APPROACHING a Point'}
            </h3>
            <p>
              {isTr
                ? 'Calculus tarihindeki en kritik zihinsel eşik, f(c) değeri ile lim(x → c) f(x) değeri arasındaki temel ayrımı kavramaktır. Bir fonksiyona tam x = c noktasında ne olduğunu sormak ile c noktasına soldan ve sağdan sonsuz yaklaşıldığında değerlerin nereye yöneldiğini sormak tamamen farklı sorulardır.'
                : 'The most pivotal intellectual milestone in calculus is distinguishing between f(c) and lim(x → c) f(x). Asking what happens AT x = c versus asking what value the function heads toward as x approaches c from both sides are fundamentally different questions.'}
            </p>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'Örneğin f(x) = (x² - 1) / (x - 1) fonksiyonunu ele alalım. x = 1 koyduğunuzda 0/0 tanımsızlığı elde edersiniz; fonksiyonun bu noktada tanımı yoktur (grafikte açık bir delik ○ oluşur). Ancak x ≠ 1 olduğu sürece (x² - 1) = (x - 1)(x + 1) sadeleşir ve f(x) = x + 1 olur. x sayısı 1’e yaklaştıkça (0.9, 0.99, 1.01, 1.001...), f(x) değeri kararlı biçimde 2’ye yaklaşır!'
                : 'Consider f(x) = (x² - 1) / (x - 1). Evaluating at x = 1 yields 0/0 (undefined; an open hole ○ on the graph). Yet whenever x ≠ 1, algebra yields f(x) = x + 1. As x approaches 1 (0.999, 1.001...), f(x) converges unequivocally toward 2!'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">03–04</span>{' '}
              {isTr ? 'Gayriresmi Tanım ve İki Taraflı Yaklaşım Şartı' : 'Informal Definition & The Two-Sided Condition'}
            </h3>
            <p>
              {isTr
                ? 'Thomas Calculus 13e Tanımı: Eğer f(x) değerleri, x değerleri c sayısına (c’ye eşit olmaksızın) her iki taraftan yeterince yakın seçildiğinde keyfi olarak L sayısına yaklaşıyorsa, "x, c’ye giderken f(x)’in limiti L’dir" deriz ve şöyle yazarız:'
                : 'Thomas’ Calculus 13e Definition: If f(x) can be made arbitrarily close to L by taking x sufficiently close to c (without letting x equal c), we say that the limit of f(x) as x approaches c is L:'}
            </p>
            <div className="math-display">
              {'$$\\lim_{x \\to c} f(x) = L$$'}
            </div>
            <p>
              {isTr
                ? 'Önemli Koşul: İki taraflı limitin var olabilmesi için, soldan yaklaşım (x → c⁻) ile sağdan yaklaşımın (x → c⁺) aynı L gerçel sayısına eşit olması ZORUNLUDUR. Biri diğerinden farklıysa veya sonsuza ıraksıyorsa iki taraflı limit yoktur.'
                : 'Crucial Requirement: For a two-sided limit to exist, both the left-hand limit (x → c⁻) and right-hand limit (x → c⁺) MUST exist and converge to the EXACT same real number L.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 2: Limit Laws */}
      {activeTab === 'limit-laws' && (
        <div id="panel-limit-laws" role="tabpanel" aria-labelledby="tab-limit-laws" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">05–06</span>{' '}
              {isTr ? 'Teorem 1: Temel Limit Yasaları (Thomas s. 67)' : 'Theorem 1: Fundamental Limit Laws (Thomas p. 67)'}
            </h3>
            <p>
              {isTr
                ? 'Eğer L, M ve k gerçel sayılar ve lim(x → c) f(x) = L, lim(x → c) g(x) = M ise aşağıdaki cebirsel yasalar geçerlidir:'
                : 'If L, M, and k are real numbers with lim(x → c) f(x) = L and lim(x → c) g(x) = M, then:'}
            </p>
            <div className="math-display" style={{fontSize: '13px', lineHeight: '1.8'}}>
              <ol style={{paddingLeft: '20px', margin: '4px 0'}}>
                <li><strong>{isTr ? 'Toplam Kuralı:' : 'Sum Rule:'}</strong> {'$\\lim [f(x) + g(x)] = L + M$'}</li>
                <li><strong>{isTr ? 'Fark Kuralı:' : 'Difference Rule:'}</strong> {'$\\lim [f(x) - g(x)] = L - M$'}</li>
                <li><strong>{isTr ? 'Sabit Çarpan Kuralı:' : 'Constant Multiple Rule:'}</strong> {'$\\lim [k \\cdot f(x)] = k \\cdot L$'}</li>
                <li><strong>{isTr ? 'Çarpım Kuralı:' : 'Product Rule:'}</strong> {'$\\lim [f(x) \\cdot g(x)] = L \\cdot M$'}</li>
                <li><strong>{isTr ? 'Bölüm Kuralı:' : 'Quotient Rule:'}</strong> {'$\\lim [f(x) / g(x)] = L / M \\quad (M \\ne 0)$'}</li>
                <li><strong>{isTr ? 'Kuvvet Kuralı:' : 'Power Rule:'}</strong> {'$\\lim [f(x)]^n = L^n \\quad (n \\in \\mathbb{Z}^+)$'}</li>
              </ol>
            </div>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">07–08</span>{' '}
              {isTr ? 'Teorem 2: Polinomlar ve Rasyonel Fonksiyonlarda Doğrudan Yerine Koyma' : 'Theorem 2: Direct Substitution for Polynomials & Rationals'}
            </h3>
            <p>
              {isTr
                ? 'P(x) = aₙxⁿ + ... + a₀ bir polinom ise, limit doğrudan değerine eşittir: lim(x → c) P(x) = P(c). Rasyonel bir fonksiyon P(x)/Q(x) için ise payda sıfır olmadığı sürece (Q(c) ≠ 0) limit doğrudan P(c)/Q(c) olur.'
                : 'If P(x) is a polynomial, lim(x → c) P(x) = P(c). For a rational function P(x)/Q(x), lim(x → c) P(x)/Q(x) = P(c)/Q(c) provided the denominator Q(c) ≠ 0.'}
            </p>
            <p style={{marginTop: '8px', color: '#f59e0b'}}>
              {isTr
                ? '⚠️ Kritik Tuzak: Eğer Q(c) = 0 ise doğrudan yerine koyma KULLANILAMAZ! Pay ve payda (x - c) çarpanına ayrılarak sadeleştirilmeli veya eşlenikle rasyonelleştirilmelidir.'
                : '⚠️ Critical Pitfall: If Q(c) = 0, direct substitution FAILS! One must factor (x - c) terms or multiply by the conjugate.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 3: Squeeze Theorem */}
      {activeTab === 'squeeze' && (
        <div id="panel-squeeze" role="tabpanel" aria-labelledby="tab-squeeze" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">09–10</span>{' '}
              {isTr ? 'Teorem 4: Sıkıştırma (Sandwich / Squeeze) Teoremi' : 'Theorem 4: The Squeeze (Sandwich) Theorem'}
            </h3>
            <p>
              {isTr
                ? 'c noktasını içeren açık bir aralıkta (belki c hariç) her x için g(x) ≤ f(x) ≤ h(x) olsun. Eğer:'
                : 'Suppose that g(x) ≤ f(x) ≤ h(x) for all x in an open interval containing c (except possibly at c itself), and that:'}
            </p>
            <div className="math-display">
              {'$$\\lim_{x \\to c} g(x) = \\lim_{x \\to c} h(x) = L \\implies \\lim_{x \\to c} f(x) = L$$'}
            </div>
            <p>
              {isTr
                ? 'Bu teorem, doğrudan cebirsel olarak çözülemeyen veya osilasyon yapan karmaşık fonksiyonların limitini, bilinen iki sınır arasına "sandviç" yaparak bulmamızı sağlar.'
                : 'This theorem enables computing limits for oscillating or intricate functions by sandwiching them between two readily solvable bounding functions.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">11–12</span>{' '}
              {isTr ? 'Tarihî Uygulama: lim(x → 0) (sin x) / x = 1 İspatı' : 'Historical Milestone: Proof of lim(x → 0) (sin x) / x = 1'}
            </h3>
            <p>
              {isTr
                ? 'Trigonometrik çember geometrisinden elde edilen temel eşitsizlik:'
                : 'From unit circle geometry and circular sector areas:'}
            </p>
            <div className="math-display">
              {'$$1 - \\frac{x^2}{6} \\le \\frac{\\sin x}{x} \\le 1 \\quad (x \\ne 0)$$'}
            </div>
            <p>
              {isTr
                ? 'x → 0 iken sol tarafın limiti lim(1 - x²/6) = 1 - 0 = 1 ve sağ tarafın limiti lim(1) = 1 olduğundan, Sıkıştırma Teoremi gereğince ortadaki (sin x)/x ifadesi de 1 limitine sıkışır!'
                : 'Since lim(1 - x²/6) = 1 and lim(1) = 1 as x → 0, the Squeeze Theorem strictly bounds and forces lim (sin x)/x = 1.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 4: AI Stability & Numerical Traps */}
      {activeTab === 'ai-stability' && (
        <div id="panel-ai-stability" role="tabpanel" aria-labelledby="tab-ai-stability" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">13–14</span>{' '}
              {isTr ? 'Thomas s. 69: Kayan Nokta Aritmetiği ve Katastrofik İptal' : 'Thomas p. 69: Floating-Point Arithmetic & Catastrophic Cancellation'}
            </h3>
            <p>
              {isTr
                ? 'Thomas Calculus 13e Sayfa 69, hesap makinelerinin limit hesaplarken neden feci şekilde yanılabileceğini açıklar. Fonksiyon: f(x) = (√(x² + 100) - 10) / x².'
                : 'Thomas Calculus 13e, p. 69 demonstrates why digital calculators can fail catastrophically when evaluating limits numerically. Function: f(x) = (√(x² + 100) - 10) / x².'}
            </p>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'Cebirsel olarak eşlenikle çarparsak: (√(x²+100)-10)(√(x²+100)+10) / [x²(√(x²+100)+10)] = x² / [x²(√(x²+100)+10)] = 1 / (√(x²+100)+10). x → 0 iken limit tam 1/(10+10) = 1/20 = 0.05’tir.'
                : 'Algebraic conjugate multiplication: (√(x²+100)-10)(√(x²+100)+10) / [x²(√(x²+100)+10)] = 1 / (√(x²+100)+10). As x → 0, limit is exactly 1/(10+10) = 0.05.'}
            </p>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'Ancak bilgisayarda x = 10⁻⁷ aldığınızda x² = 10⁻¹⁴ olur. 100 + 10⁻¹⁴ sayısı 64-bit IEEE 754 mantisine sığmaz ve doğrudan 100.0 olarak saklanır. Karekökü tam 10.0 çıkar. 10.0 - 10.0 = 0.0 olur ve tüm formül 0/x² = 0 değerine çöker! Sayısal limit analizi, cebirsel ispatın yerine geçemez.'
                : 'In IEEE 754 float64, for x = 10⁻⁷, x² = 10⁻¹⁴. 100 + 10⁻¹⁴ exceeds the 53-bit mantissa, rounding to 100.0. The square root evaluates to 10.0, 10.0 - 10.0 vanishes to 0.0, and naive arithmetic yields 0.0 (%100 error)! Numeric probing can never replace rigorous algebraic analysis.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">15</span>{' '}
              {isTr ? 'Yapay Zekada Log-Sum-Exp ve Gradyan Kararlılığı' : 'Log-Sum-Exp & Gradient Stability in Artificial Intelligence'}
            </h3>
            <p>
              {isTr
                ? 'Modern derin öğrenme modellerinde (LLM’ler, Transformer dikkat mekanizmaları) Softmax hesaplanırken exp(zᵢ) terimleri z büyük olduğunda taşma (overflow), z çok küçük veya negatif olduğunda sıfırlanma (underflow) yaşar.'
                : 'In modern deep learning architectures (Transformers, attention layers), standard softmax evaluates exp(zᵢ), which easily overflows for large logits or underflows to zero for negative logits.'}
            </p>
            <div className="math-display">
              {'$$\\text{Softmax}(z)_i = \\frac{e^{z_i}}{\\sum_j e^{z_j}} = \\frac{e^{z_i - \\max(z)}}{\\sum_j e^{z_j - \\max(z)}}$$'}
            </div>
            <p>
              {isTr
                ? 'Thomas Calculus’te gördüğümüz eşlenik dönüştürme gibi, yapay zekada da her logitten maksimum değer max(z) çıkarılarak limit durumlarında sıfır hatası önlenir. Calculus’ün limit kararlılığı kuralları, modern yapay zekanın sayısal omurgasını oluşturur.'
                : 'Just like algebraic conjugate rationalization in Thomas Calculus, shifting logits by max(z) guarantees mathematical equivalence while shielding float hardware from catastrophic overflow and underflow.'}
            </p>
          </section>
        </div>
      )}
    </section>
  );
}
