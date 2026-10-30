'use client';

import React, {useState} from 'react';

type OneSidedLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'concept' | 'formal-theory' | 'piecewise-boundary' | 'ai-deep-learning';

export function OneSidedLesson({locale}: OneSidedLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('concept');

  return (
    <section className="lesson-panel" aria-labelledby="one-sided-lesson-heading">
      <div className="panel-header">
        <h2 id="one-sided-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Tek Taraflı Limitler ve Süreksizlikler'
            : '📚 15-Layer Pedagogy: One-Sided Limits & Discontinuities'}
        </h2>
        <span className="source-tag">Thomas’ Calculus 13e §2.4 (s. 86)</span>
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
          {isTr ? '1. Sezgi & Dijital Eşik' : '1. Intuition & Thresholds'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-formal-theory"
          aria-selected={activeTab === 'formal-theory'}
          aria-controls="panel-formal-theory"
          className={`tab-btn ${activeTab === 'formal-theory' ? 'active' : ''}`}
          onClick={() => setActiveTab('formal-theory')}
        >
          {isTr ? '2. Formal Teori & Teorem 6' : '2. Formal Theory & Theorem 6'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-piecewise-boundary"
          aria-selected={activeTab === 'piecewise-boundary'}
          aria-controls="panel-piecewise-boundary"
          className={`tab-btn ${activeTab === 'piecewise-boundary' ? 'active' : ''}`}
          onClick={() => setActiveTab('piecewise-boundary')}
        >
          {isTr ? '3. Parçalı & Sınır Noktaları' : '3. Piecewise & Boundaries'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-ai-deep-learning"
          aria-selected={activeTab === 'ai-deep-learning'}
          aria-controls="panel-ai-deep-learning"
          className={`tab-btn ${activeTab === 'ai-deep-learning' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-deep-learning')}
        >
          {isTr ? '4. AI & ReLU Alt-Gradyanları' : '4. AI & ReLU Subgradients'}
        </button>
      </div>

      {/* Tab 1: Sezgi & Dijital Eşik */}
      {activeTab === 'concept' && (
        <div id="panel-concept" role="tabpanel" aria-labelledby="tab-concept" tabIndex={0} className="tab-content">
          <h3 className="section-title">
            {isTr
              ? 'Katman 1-4: Sezgisel Kanca — Neden Yaklaşım Yönü Hayati Önem Taşır?'
              : 'Layers 1-4: Intuitive Hook — Why Does the Direction of Approach Matter?'}
          </h3>
          <p>
            {isTr
              ? 'Günlük yaşamda bir duvara, uçuruma veya otoyol gişesine yaklaşırken hangi yönden geldiğiniz her şeyi belirler. Bir otonom araç bir köprü girişine doğudan yaklaşırken asfalt yol görürken, batıdan yaklaşırken köprünün açılır kapağını görebilir.'
              : 'In everyday physics, your direction of approach defines what you experience. An autonomous robot approaching an optical tripwire from the left reads a zero voltage state, but the microsecond it crosses the threshold, the sensor jumps discontinuously to a 5-volt HIGH signal.'}
          </p>

          <div className="card-subgrid">
            <div className="mini-card">
              <h4>{isTr ? '🔴 Schmitt Trigger & Dijital Eşikler' : '🔴 Schmitt Triggers & Digital Thresholds'}</h4>
              <p>
                {isTr
                  ? 'Elektronik devrelerde gürültülü analog sinyalleri 0 ve 1 mantık seviyelerine dönüştürmek için Heaviside basamak fonksiyonu kullanılır. Gerilim eşik değerinin altındayken çıkış 0V iken, eşiği geçtiği anda 5V olur.'
                  : 'Digital logic converts continuous voltages into binary 0 and 1 states using step models. Approaching threshold V_th from below yields 0V, but from above it is immediately 5V.'}
              </p>
            </div>
            <div className="mini-card">
              <h4>{isTr ? '🟢 Tek Yönlü Fiziksel Sınırlar' : '🟢 One-Way Physical Boundaries'}</h4>
              <p>
                {isTr
                  ? 'Bir kabın içinde kaynayan suyun hacmi veya bir yarım çember telin üzerindeki bir parçacık için tanım aralığının dışı fiziksel olarak mevcut değildir. Parçacık yalnızca tanım kümesinin içinden sınıra doğru yaklaşabilir.'
                  : 'For a bead sliding on a semicircle wire defined on [-r, r], positions |x| > r are physically impossible. The bead can only approach endpoint x = -r from the right (interior).' }
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Formal Teori & Teorem 6 */}
      {activeTab === 'formal-theory' && (
        <div id="panel-formal-theory" role="tabpanel" aria-labelledby="tab-formal-theory" tabIndex={0} className="tab-content">
          <h3 className="section-title">
            {isTr
              ? 'Katman 5-8: Matematiksel Teori — Sol/Sağ Limitler ve Teorem 6'
              : 'Layers 5-8: Mathematical Theory — One-Sided Limits & Theorem 6'}
          </h3>

          <div className="math-proof-box">
            <h4>{isTr ? 'Sağ Taraflı Limit (Right-Hand Limit)' : 'Right-Hand Limit Definition'}</h4>
            <p>
              {isTr
                ? 'x, c sayısına yalnızca c\'den büyük değerlerle yaklaştığında (c < x < c + δ) f(x) değerleri L\'ye istenildiği kadar yaklaşıyorsa:'
                : 'If f(x) is defined on an open interval (c, b) and approaches L as x approaches c from the right (c < x < c + δ):'}
            </p>
            <div className="math-display">
              {'$$\\lim_{x \\to c^+} f(x) = L \\iff \\forall \\epsilon > 0, \\; \\exists \\delta > 0 : c < x < c + \\delta \\implies |f(x) - L| < \\epsilon$$'}
            </div>

            <h4 style={{marginTop: '16px'}}>{isTr ? 'Sol Taraflı Limit (Left-Hand Limit)' : 'Left-Hand Limit Definition'}</h4>
            <p>
              {isTr
                ? 'x, c sayısına yalnızca c\'den küçük değerlerle yaklaştığında (c - δ < x < c) f(x) değerleri L\'ye istenildiği kadar yaklaşıyorsa:'
                : 'If f(x) is defined on an open interval (a, c) and approaches L as x approaches c from the left (c - δ < x < c):'}
            </p>
            <div className="math-display">
              {'$$\\lim_{x \\to c^-} f(x) = L \\iff \\forall \\epsilon > 0, \\; \\exists \\delta > 0 : c - \\delta < x < c \\implies |f(x) - L| < \\epsilon$$'}
            </div>

            <div className="proof-step-card" style={{marginTop: '16px', borderLeft: '4px solid #10b981'}}>
              <h4 style={{color: '#10b981'}}>{isTr ? '⭐️ Thomas 13e Teorem 6: İki Taraflı Limit Varlık Teoremi' : '⭐️ Thomas 13e Theorem 6: Two-Sided Limit Existence'}</h4>
              <p>
                {isTr
                  ? 'Bir f(x) fonksiyonunun bir c noktasında iki taraflı limitinin var olması için GEREK VE YETER şart, o noktada hem sol hem de sağ limitin var olması ve bu iki limitin birbirine eşit olmasıdır:'
                  : 'A function f(x) has a limit as x approaches c if and only if it has left-hand and right-hand limits there and these one-sided limits are equal:'}
              </p>
              <div className="math-display">
                {'$$\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = L \\quad \\text{ve} \\quad \\lim_{x \\to c^+} f(x) = L$$'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Parçalı & Sınır Noktaları */}
      {activeTab === 'piecewise-boundary' && (
        <div id="panel-piecewise-boundary" role="tabpanel" aria-labelledby="tab-piecewise-boundary" tabIndex={0} className="tab-content">
          <h3 className="section-title">
            {isTr
              ? 'Katman 9-11: Sıçrama Süreksizlikleri, Uç Noktalar ve Teorem 7'
              : 'Layers 9-11: Jump Discontinuities, Domain Boundaries & Theorem 7'}
          </h3>

          <div className="step-breakdown-list">
            <div className="breakdown-item">
              <span className="step-num">1</span>
              <div>
                <h4>{isTr ? 'Heaviside Basamak Fonksiyonu ve Sıçrama Süreksizliği' : 'Unit Step Heaviside & Jump Discontinuity'}</h4>
                <p>
                  {isTr
                    ? 'U(x) = 0 (x < 0) ve U(x) = 1 (x ≥ 0) için; c = 0 noktasında lim_{x→0⁻} U(x) = 0 iken lim_{x→0⁺} U(x) = 1\'dir. İki limit farklı olduğundan (0 ≠ 1), Teorem 6 gereğince iki taraflı limit YOKTUR. Sıçrama büyüklüğü Δ = |1 - 0| = 1\'dir.'
                    : 'For U(x) = 0 (x < 0) and 1 (x ≥ 0); at c = 0, the left limit is 0 and the right limit is 1. Since 0 ≠ 1, Theorem 6 dictates that the two-sided limit DOES NOT EXIST. The jump magnitude is Δ = 1.'}
                </p>
              </div>
            </div>

            <div className="breakdown-item">
              <span className="step-num">2</span>
              <div>
                <h4>{isTr ? 'Tanım Kümesi Sınırları: f(x) = √(4 - x²)' : 'Domain Boundaries: f(x) = √(4 - x²)'}</h4>
                <p>
                  {isTr
                    ? 'Bu fonksiyon [-2, 2] kapalı aralığında tanımlıdır. x = -2 sol uç noktasında fonksiyonun solunda (x < -2) reel değerler tanımlı DEĞİLDİR. Bu nedenle x = -2 noktasında sol limit aranamaz; yalnızca sağ limit lim_{x→-2⁺} √(4 - x²) = 0 tanımlıdır.'
                    : 'Defined exclusively on [-2, 2]. At the left endpoint x = -2, the function is undefined in reals for x < -2. Therefore, a left-hand limit is meaningless; only the right-hand limit lim_{x→-2⁺} √(4 - x²) = 0 exists.'}
                </p>
              </div>
            </div>

            <div className="breakdown-item">
              <span className="step-num">3</span>
              <div>
                <h4>{isTr ? 'Thomas 13e Teorem 7: lim_{θ→0} (sin θ)/θ = 1 Geometrik Temeli' : 'Thomas 13e Theorem 7: Geometric Foundation of lim_{θ→0} (sin θ)/θ = 1'}</h4>
                <p>
                  {isTr
                    ? 'Birim çember üzerindeki alan karşılaştırmasıyla cos θ < (sin θ)/θ < 1 eşitsizliği önce sağdan yaklaşım için (0 < θ < π/2) kanıtlanır. Ardından fonksiyon çift olduğu için (f(-θ) = f(θ)) sol yaklaşım da 1\'e eşit olur. Her iki tek taraflı limit 1 olduğundan iki taraflı limit 1 çıkar!'
                    : 'By comparing circular sector areas, cos θ < (sin θ)/θ < 1 is first proven for right approach θ → 0⁺. Because (sin θ)/θ is an even function, the left approach matches identically. Since both one-sided limits equal 1, the two-sided limit is rigorously 1.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: AI & ReLU Alt-Gradyanları */}
      {activeTab === 'ai-deep-learning' && (
        <div id="panel-ai-deep-learning" role="tabpanel" aria-labelledby="tab-ai-deep-learning" tabIndex={0} className="tab-content">
          <h3 className="section-title">
            {isTr
              ? 'Katman 12-15: Modern Yapay Zekâ — ReLU Aktivasyonu ve Alt-Gradyan Kalkülüsü'
              : 'Layers 12-15: Modern AI — ReLU Activations & Subgradient Calculus'}
          </h3>
          <p>
            {isTr
              ? 'Milyarlarca parametreli derin öğrenme modellerinde (LLM’ler, Convolutional Networks, Transformer MLP blokları) en yaygın aktivasyon fonksiyonu ReLU\'dur: f(x) = max(0, x).'
              : 'In state-of-the-art deep networks (Transformers, LLMs, ResNets), ReLU (f(x) = max(0, x)) is the foundational activation function powering expressive nonlinear representations.'}
          </p>

          <div className="card-subgrid">
            <div className="mini-card">
              <h4>{isTr ? '⚙️ x = 0 Kırılmasında Türev Çıkmazı' : '⚙️ Non-Differentiability at x = 0'}</h4>
              <p>
                {isTr
                  ? 'f\'₋(0) = lim_{h→0⁻} (0 - 0)/h = 0 iken f\'₊(0) = lim_{h→0⁺} (h - 0)/h = 1\'dir. Tek taraflı türevler eşit olmadığından fonksiyon x = 0 noktasında klasik anlamda türevlenemez.'
                  : 'The left derivative is 0, while the right derivative is 1. Because the one-sided directional derivatives disagree (0 ≠ 1), classical calculus declares f not differentiable at the origin.'}
              </p>
            </div>
            <div className="mini-card">
              <h4>{isTr ? '🚀 Subgradient Descent & PyTorch Kuralı' : '🚀 Subgradient Descent & PyTorch Rule'}</h4>
              <p>
                {isTr
                  ? 'Konveks analizde kırılma noktasındaki türev tek bir sayı değil, alt-diferansiyel kümesidir: ∂f(0) = [0, 1]. PyTorch ve TensorFlow, ters yayılımda (backpropagation) bu aralıktan f\'(0) = 0 değerini seçerek ağların kararlı biçimde eğitilmesini sağlar.'
                  : 'Convex analysis defines the subdifferential set ∂f(0) = [0, 1]. In backpropagation, PyTorch autograd convention assigns f\'(0) = 0, ensuring numerical optimization routines converge smoothly.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
