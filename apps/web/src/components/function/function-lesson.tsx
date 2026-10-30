'use client';

import {useState} from 'react';

type FunctionLessonProps = Readonly<{
  locale: string;
}>;

export function FunctionLesson({locale}: FunctionLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'concept' | 'examples' | 'proof' | 'ai'>('concept');

  return (
    <article className="function-lesson-panel" role="region" aria-label={isTr ? '15 Katmanlı Ders Anlatımı' : '15-Layer Lesson Architecture'}>
      <header className="lesson-header">
        <div className="lesson-source-tag">
          <span className="source-pill thomas-pill">Thomas’ Calculus 13e §1.1</span>
          <span className="source-pill ai-pill">{isTr ? 'AI Köprüsü' : 'AI Bridge'}</span>
        </div>
        <h2 className="lesson-title">
          {isTr ? 'Fonksiyonlar ve Grafikleri' : 'Functions and Their Graphs'}
        </h2>
        <p className="lesson-lead">
          {isTr
            ? 'Bir makineye girdi verdiğinizde neden her zaman tek bir kesin sonuç beklersiniz? Matematikte ve yapay zekâda fonksiyon kavramının temeli.'
            : 'When you feed an input into a machine, why do you expect a single unique outcome? The foundation of functions in mathematics and AI.'}
        </p>
      </header>

      {/* Navigation tabs for lesson depth */}
      <div className="lesson-nav-tabs" role="tablist" aria-label={isTr ? 'Ders Bölümleri' : 'Lesson Sections'}>
        <button
          type="button"
          role="tab"
          id="tab-concept"
          aria-selected={activeTab === 'concept'}
          aria-controls="panel-concept"
          className={`lesson-nav-btn ${activeTab === 'concept' ? 'active' : ''}`}
          onClick={() => setActiveTab('concept')}
        >
          {isTr ? '1. Sezgi & Tanımlar' : '1. Intuition & Definitions'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-examples"
          aria-selected={activeTab === 'examples'}
          aria-controls="panel-examples"
          className={`lesson-nav-btn ${activeTab === 'examples' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples')}
        >
          {isTr ? '2. Çözümlü Örnekler' : '2. Worked Examples'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-proof"
          aria-selected={activeTab === 'proof'}
          aria-controls="panel-proof"
          className={`lesson-nav-btn ${activeTab === 'proof' ? 'active' : ''}`}
          onClick={() => setActiveTab('proof')}
        >
          {isTr ? '3. Düşey Doğru Teoremi' : '3. Vertical Line Theorem'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-ai"
          aria-selected={activeTab === 'ai'}
          aria-controls="panel-ai"
          className={`lesson-nav-btn ${activeTab === 'ai' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai')}
        >
          {isTr ? '4. Yapay Zekâ Bağı' : '4. AI Connection'}
        </button>
      </div>

      {/* Tab 1: Intuition & Definitions */}
      {activeTab === 'concept' && (
        <div id="panel-concept" role="tabpanel" aria-labelledby="tab-concept" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span> {isTr ? 'Hikâye ve Günlük Sezgi' : 'Story & Real-World Intuition'}
            </h3>
            <p>
              {isTr
                ? 'Bir bankamatikten 100 TL çekmek istediğinizde, aynı tuş kombinasyonunun aynı anda hem 100 TL verip hem de hesabınızdan 500 TL düşmesini kabul eder misiniz? Ya da bir aracın gaz pedalına 2 cm bastığınızda araba aynı anda hem 40 km/s hem de 90 km/s hızda gidebilir mi?'
                : 'When withdrawing $100 from an ATM, would you accept the machine dispensing $100 while simultaneously debiting $500? Or when pressing a gas pedal 2 cm, could a car travel at both 40 km/h and 90 km/h simultaneously?'}
            </p>
            <p>
              {isTr
                ? 'Elbette hayır! Doğada, mühendislikte ve bilgisayar biliminde güvenilir bir sistemin çalışabilmesi için her girdinin belirlenmiş tek bir çıktısı olmalıdır. İşte matematikçiler bu deterministik kurala fonksiyon (function) adını verir.'
                : 'Of course not! In nature, engineering, and computer science, a predictable system requires each input to produce exactly one determined output. Mathematicians call this deterministic rule a function.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">04–05</span> {isTr ? 'Kesin Matematiksel Tanım ve Simgeler' : 'Rigorous Definition & Notation'}
            </h3>
            <div className="math-definition-box">
              <p>
                <strong>{isTr ? 'Tanım (Fonksiyon):' : 'Definition (Function):'}</strong>{' '}
                {isTr
                  ? 'D kümesinden bir Y kümesine tanımlı f fonksiyonu; D kümesindeki her bir x elemanına Y kümesinden tam olarak bir (ve yalnız bir) f(x) elemanı eşleyen bir kuraldır.'
                  : 'A function f from a set D to a set Y is a rule that assigns a unique (single) element f(x) in Y to each element x in D.'}
              </p>
            </div>
            <ul className="terms-list">
              <li>
                <strong>{isTr ? 'Tanım Kümesi (Domain, D):' : 'Domain (D):'}</strong>{' '}
                {isTr
                  ? 'Fonksiyonun kabul ettiği tüm geçerli girdilerin kümesi. Açıkça belirtilmediğinde, gerçel sayı üreten en geniş aralık olan doğal tanım kümesi (natural domain) esas alınır.'
                  : 'The set of all valid inputs for which the rule yields a real number. If unspecified, the natural domain is assumed.'}
              </li>
              <li>
                <strong>{isTr ? 'Görüntü Kümesi (Range, R):' : 'Range (R):'}</strong>{' '}
                {isTr
                  ? 'Girdiler tanım kümesini tararken f(x) fonksiyonunun ürettiği tüm gerçek çıktıların kümesi: R = {f(x) | x ∈ D}.'
                  : 'The set of all actual output values produced as x varies over the domain: R = {f(x) | x ∈ D}.'}
              </li>
              <li>
                <strong>{isTr ? 'Değer Kümesi (Codomain, Y):' : 'Codomain (Y):'}</strong>{' '}
                {isTr
                  ? 'Çıktıların ait olabileceği hedef küme (genellikle gerçel sayılar ℝ). Görüntü kümesi daima değer kümesinin bir alt kümesidir (R ⊆ Y).'
                  : 'The target set containing the outputs (typically real numbers ℝ). The range is always a subset of the codomain (R ⊆ Y).'}
              </li>
            </ul>
          </section>
        </div>
      )}

      {/* Tab 2: Worked Examples */}
      {activeTab === 'examples' && (
        <div id="panel-examples" role="tabpanel" aria-labelledby="tab-examples" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">08–09</span> {isTr ? 'Dört Temel Fonksiyon Ailesi' : 'Four Core Function Families'}
            </h3>
            <div className="examples-grid">
              <div className="example-item">
                <h4>1. f(x) = x² (Kuvvet / Polinom)</h4>
                <p>
                  {isTr
                    ? 'Her gerçel sayının karesi alınabilir. Bir sayının karesi asla negatif olamaz.'
                    : 'Any real number can be squared. The square of a real number is never negative.'}
                </p>
                <div className="example-specs">
                  <span><strong>Domain:</strong> (-∞, ∞)</span>
                  <span><strong>Range:</strong> [0, ∞)</span>
                </div>
              </div>

              <div className="example-item">
                <h4>2. f(x) = √x (Karekök Fonksiyonu)</h4>
                <p>
                  {isTr
                    ? 'Gerçel sayılarda negatif sayıların karekökü tanımsızdır. Çıktı daima sıfır veya pozitiftir.'
                    : 'The square root of a negative number is undefined in real numbers. Output is always non-negative.'}
                </p>
                <div className="example-specs">
                  <span><strong>Domain:</strong> [0, ∞)</span>
                  <span><strong>Range:</strong> [0, ∞)</span>
                </div>
              </div>

              <div className="example-item">
                <h4>3. f(x) = 1/x (Rasyonel Fonksiyon)</h4>
                <p>
                  {isTr
                    ? 'Sıfıra bölme tanımsızdır (x ≠ 0). Sıfır çıktısı da asla elde edilemez.'
                    : 'Division by zero is undefined (x ≠ 0). An output of zero can never be attained.'}
                </p>
                <div className="example-specs">
                  <span><strong>Domain:</strong> (-∞, 0) ∪ (0, ∞)</span>
                  <span><strong>Range:</strong> (-∞, 0) ∪ (0, ∞)</span>
                </div>
              </div>

              <div className="example-item">
                <h4>4. f(x) = √(4 - x²) (Üst Yarım Çember)</h4>
                <p>
                  {isTr
                    ? 'Kök içi 4 - x² ≥ 0 olmalıdır; bu da |x| ≤ 2 demektir. Çıktı en fazla 2 olabilir.'
                    : '4 - x² ≥ 0 requires |x| ≤ 2. The maximum output reached is 2.'}
                </p>
                <div className="example-specs">
                  <span><strong>Domain:</strong> [-2, 2]</span>
                  <span><strong>Range:</strong> [0, 2]</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 3: Proof & Vertical Line Theorem */}
      {activeTab === 'proof' && (
        <div id="panel-proof" role="tabpanel" aria-labelledby="tab-proof" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">10</span> {isTr ? 'Düşey Doğru Teoremi (Vertical Line Test)' : 'The Vertical Line Test'}
            </h3>
            <div className="theorem-box">
              <div className="theorem-title">{isTr ? 'Teorem:' : 'Theorem:'}</div>
              <p>
                {isTr
                  ? 'xy-düzlemindeki bir eğri, ancak ve ancak hiçbir düşey doğru eğriyi birden fazla noktada kesmiyorsa bir fonksiyonun y = f(x) grafiğidir.'
                  : 'A curve in the xy-plane is the graph of a function y = f(x) if and only if no vertical line intersects the curve more than once.'}
              </p>
            </div>

            <div className="proof-steps">
              <h4>{isTr ? 'İspatın Mantığı (Gerek ve Yeter Koşul):' : 'Proof Rationale (If and Only If):'}</h4>
              <ol>
                <li>
                  <strong>{isTr ? '(⇒ Gereklilik):' : '(⇒ Necessity):'}</strong>{' '}
                  {isTr
                    ? 'Eğer eğri bir f fonksiyonunun grafiğiyse, tanım gereği her x₀ ∈ D girdisine karşılık tam olarak bir y₀ = f(x₀) vardır. Dolayısıyla x = x₀ düşey doğrusu grafiği yalnız (x₀, y₀) tek noktasında kesebilir.'
                    : 'If the curve is a function graph, each input x₀ yields exactly one output y₀ = f(x₀). Thus x = x₀ can intersect the curve at only that single point (x₀, y₀).'}
                </li>
                <li>
                  <strong>{isTr ? '(⇐ Yeterlilik):' : '(⇐ Sufficiency):'}</strong>{' '}
                  {isTr
                    ? 'Eğer her düşey doğru eğriyi en fazla bir noktada kesiyorsa, bu kesim noktasının ordinatına f(x) deriz. Hiçbir girdi için iki farklı ordinat bulunamayacağından f iyi tanımlı bir fonksiyondur.'
                    : 'If every vertical line intersects at most once, we define f(x) as the y-coordinate of the intersection. Since no input produces two distinct values, f is well-defined.'}
                </li>
              </ol>
            </div>

            <div className="counter-example-box">
              <h4>{isTr ? 'Klasik Karşı Örnek: Çember Bağıntısı' : 'Classic Counter-Example: Circle Relation'}</h4>
              <p>
                <code>x² + y² = 4</code>{' '}
                {isTr
                  ? 'denklemi bir fonksiyon DEĞİLDİR. Çünkü örneğin x = 0 için y = 2 ve y = -2 olmak üzere iki farklı çıktı vardır. x = 0 düşey doğrusu çemberi iki noktada keser!'
                  : 'is NOT a function. For x = 0, we have both y = 2 and y = -2. The vertical line x = 0 intersects the circle twice!'}
              </p>
            </div>
          </section>
        </div>
      )}

      {/* Tab 4: AI Connection */}
      {activeTab === 'ai' && (
        <div id="panel-ai" role="tabpanel" aria-labelledby="tab-ai" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">13</span> {isTr ? 'Yapay Zekâ Bağı: Aktivasyon Fonksiyonları' : 'AI Bridge: Activation Functions'}
            </h3>
            <p>
              {isTr
                ? 'Derin öğrenmede yapay sinir ağları katmanlardan oluşur: y = W · x + b. Ancak doğrusal katmanların bileşkesi yine doğrusal bir fonksiyondur! Eğer araya doğrusal olmayan bir fonksiyon koymazsanız, 100 katmanlı bir sinir ağı tek katmanlı basit bir regresyondan farksız kalır.'
                : 'Deep neural networks stack layers: y = W · x + b. But composing linear transformations always yields another linear transformation! Without non-linear functions between layers, a 100-layer network has no more representational power than a single linear regression.'}
            </p>
            <div className="ai-functions-comparison">
              <div className="ai-fn-card">
                <h4>ReLU (Rectified Linear Unit)</h4>
                <code>f(x) = max(0, x)</code>
                <p>
                  {isTr
                    ? 'Modern derin öğrenmenin standardı. Negatif değerleri sıfırlar, pozitif değerleri olduğu gibi geçirir. Hesaplaması son derece ucuzdur ve gradyan kaybolmasını (vanishing gradient) önler.'
                    : 'The gold standard of deep learning. Clamps negatives to 0, passes positives linearly. Highly efficient and mitigates vanishing gradients.'}
                </p>
              </div>

              <div className="ai-fn-card">
                <h4>Sigmoid (Lojistik Aktivasyon)</h4>
                <code>σ(x) = 1 / (1 + e⁻ˣ)</code>
                <p>
                  {isTr
                    ? 'Tüm gerçel sayıları (0, 1) açık aralığına sıkıştırır. Bir olayın olasılığını modellemek ve ikili sınıflandırma (binary classification) çıktısı üretmek için idealdir.'
                    : 'Compresses any real number into the open interval (0, 1). Essential for modeling probabilities and binary classification outputs.'}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </article>
  );
}
