'use client';

import {useState} from 'react';

type CompositionLessonProps = Readonly<{
  locale: string;
}>;

export function CompositionLesson({locale}: CompositionLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'concept' | 'rules' | 'examples' | 'ai'>('concept');

  return (
    <article className="function-lesson-panel" role="region" aria-label={isTr ? 'Bileşke ve Dönüşümler Dersi' : 'Composition and Transformations Lesson'}>
      <header className="lesson-header">
        <div className="lesson-source-tag">
          <span className="source-pill thomas-pill">Thomas’ Calculus 13e §1.2</span>
          <span className="source-pill ai-pill">{isTr ? 'AI Köprüsü: Katman Bileşimi' : 'AI Bridge: Layer Stacking'}</span>
        </div>
        <h2 className="lesson-title">
          {isTr
            ? 'Fonksiyonların Bileşimi; Grafik Kaydırma ve Ölçekleme'
            : 'Combining Functions; Shifting and Scaling Graphs'}
        </h2>
        <p className="lesson-lead">
          {isTr
            ? 'İki fonksiyon makinesini arka arkaya bağladığınızda ne olur? Grafiklerin ötelenmesi ve yapay zekâdaki çok katmanlı sinir ağlarının temeli.'
            : 'What happens when you chain two function machines sequentially? Shifting graphs and the foundation of multi-layer neural networks.'}
        </p>
      </header>

      {/* Navigation tabs */}
      <div className="lesson-nav-tabs" role="tablist" aria-label={isTr ? 'Ders Bölümleri' : 'Lesson Sections'}>
        <button
          type="button"
          role="tab"
          id="tab-comp-concept"
          aria-selected={activeTab === 'concept'}
          aria-controls="panel-comp-concept"
          className={`lesson-nav-btn ${activeTab === 'concept' ? 'active' : ''}`}
          onClick={() => setActiveTab('concept')}
        >
          {isTr ? '1. Bileşke Sezgisi' : '1. Composition Intuition'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-comp-rules"
          aria-selected={activeTab === 'rules'}
          aria-controls="panel-comp-rules"
          className={`lesson-nav-btn ${activeTab === 'rules' ? 'active' : ''}`}
          onClick={() => setActiveTab('rules')}
        >
          {isTr ? '2. Kaydırma & Ölçekleme' : '2. Shifting & Scaling'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-comp-examples"
          aria-selected={activeTab === 'examples'}
          aria-controls="panel-comp-examples"
          className={`lesson-nav-btn ${activeTab === 'examples' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples')}
        >
          {isTr ? '3. Çözümlü Örnekler' : '3. Worked Examples'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-comp-ai"
          aria-selected={activeTab === 'ai'}
          aria-controls="panel-comp-ai"
          className={`lesson-nav-btn ${activeTab === 'ai' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai')}
        >
          {isTr ? '4. Yapay Zekâ Bağı' : '4. AI Connection'}
        </button>
      </div>

      {/* Tab 1: Composition Concept */}
      {activeTab === 'concept' && (
        <div id="panel-comp-concept" role="tabpanel" aria-labelledby="tab-comp-concept" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span> {isTr ? 'Boru Hattı Sezgisi: Montaj Bandı' : 'Pipeline Intuition: The Assembly Line'}
            </h3>
            <p>
              {isTr
                ? 'Bir otomobil fabrikasında birinci robot sacı keser (g kuralı), ikinci robot ise kesilen parçayı boyar (f kuralı). Nihai araba parçası, bu iki işlemin ardışık bileşkesidir: f(g(x)).'
                : 'In an automotive plant, robot 1 cuts steel sheets (rule g), and robot 2 paints the cut part (rule f). The finished component is the sequential composition of both operations: f(g(x)).'}
            </p>
            <p>
              {isTr
                ? 'Önemli kural: Robotların sırasını değiştiremezsiniz! Önce boyayıp sonra sacı keserseniz boyasız kenarlar kalır. Matematikte de (f ∘ g)(x) ile (g ∘ f)(x) genel olarak birbirinden tamamen farklıdır!'
                : 'Crucial rule: You cannot commute the robots! Painting before cutting leaves raw unpainted edges. Similarly in mathematics, (f ∘ g)(x) and (g ∘ f)(x) generally yield completely distinct results!'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">04–05</span> {isTr ? 'Bileşke Tanımı ve Tanım Kümesi Kısıtı' : 'Definition & Domain Constraint'}
            </h3>
            <div className="math-definition-box">
              <p>
                <strong>{isTr ? 'Tanım (Bileşke Fonksiyon):' : 'Definition (Composite Function):'}</strong>{' '}
                {isTr
                  ? 'f ve g iki fonksiyon olmak üzere, f ∘ g ("f bileşke g") fonksiyonu (f ∘ g)(x) = f(g(x)) formülüyle tanımlanır.'
                  : 'Given two functions f and g, the composite function f ∘ g ("f composed with g") is defined by (f ∘ g)(x) = f(g(x)).'}
              </p>
            </div>
            <div className="theorem-box">
              <div className="theorem-title">{isTr ? 'Tanım Kümesi Kuralı:' : 'Domain Condition:'}</div>
              <p>
                {isTr
                  ? '(f ∘ g) fonksiyonunun tanım kümesi; x’in g’nin tanım kümesinde olduğu VE g(x) çıktısının f’nin tanım kümesinde olduğu tüm x sayılarıdır: Dom(f ∘ g) = {x ∈ Dom(g) | g(x) ∈ Dom(f)}.'
                  : 'The domain of f ∘ g consists of all numbers x in the domain of g for which g(x) lies in the domain of f: Dom(f ∘ g) = {x ∈ Dom(g) | g(x) ∈ Dom(f)}.'}
              </p>
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Shifting & Scaling Rules */}
      {activeTab === 'rules' && (
        <div id="panel-comp-rules" role="tabpanel" aria-labelledby="tab-comp-rules" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">06–08</span> {isTr ? 'Dört Temel Grafik Dönüşümü' : 'Four Core Graph Transformations'}
            </h3>
            <div className="examples-grid">
              <div className="example-item">
                <h4>{isTr ? '1. Düşey Kaydırma: y = f(x) + k' : '1. Vertical Shift: y = f(x) + k'}</h4>
                <p>
                  {isTr
                    ? 'k > 0 ise grafiği k birim YUKARI, k < 0 ise |k| birim AŞAĞI öteler. x-koordinatları değişmez, tüm y değerlerine k eklenir.'
                    : 'k > 0 shifts the graph UP by k units; k < 0 shifts DOWN by |k|. x-coordinates remain unchanged.'}
                </p>
              </div>

              <div className="example-item">
                <h4>{isTr ? '2. Yatay Kaydırma: y = f(x - h)' : '2. Horizontal Shift: y = f(x - h)'}</h4>
                <p>
                  {isTr
                    ? 'Zıt işaret sezgisi: h > 0 ise grafiği h birim SAĞA, h < 0 ise |h| birim SOLA öteler. Çünkü aynı çıktıyı üretmek için x’in h kadar büyük olması gerekir!'
                    : 'Opposite sign intuition: h > 0 shifts RIGHT by h; h < 0 shifts LEFT by |h|. x must be larger by h to produce the same input.'}
                </p>
              </div>

              <div className="example-item">
                <h4>{isTr ? '3. Düşey Ölçek / Yansıma: y = a · f(x)' : '3. Vertical Stretch / Reflection: y = a · f(x)'}</h4>
                <p>
                  {isTr
                    ? '|a| > 1 düşey esnetir, 0 < |a| < 1 basar. a < 0 ise grafiği x-eksenine göre ters çevirir (yansıtır).'
                    : '|a| > 1 stretches vertically; 0 < |a| < 1 compresses. a < 0 reflects across the x-axis.'}
                </p>
              </div>

              <div className="example-item">
                <h4>{isTr ? '4. Yatay Ölçek: y = f(b · x)' : '4. Horizontal Compression: y = f(b · x)'}</h4>
                <p>
                  {isTr
                    ? '|b| > 1 grafiği 1/|b| oranında yatay sıkıştırır. b < 0 ise y-eksenine göre yansıtır.'
                    : '|b| > 1 compresses horizontally by factor 1/|b|. b < 0 reflects across the y-axis.'}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 3: Worked Examples */}
      {activeTab === 'examples' && (
        <div id="panel-comp-examples" role="tabpanel" aria-labelledby="tab-comp-examples" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">09</span> {isTr ? 'Çözümlü Örnekler' : 'Worked Examples'}
            </h3>
            <div className="examples-grid">
              <div className="example-item">
                <h4>{isTr ? 'Örnek 1: f(x) = √x ve g(x) = x + 1' : 'Example 1: f(x) = √x and g(x) = x + 1'}</h4>
                <p>
                  <code>(f ∘ g)(x) = f(x + 1) = √(x + 1)</code>.
                  {isTr
                    ? ' Kök içi x + 1 ≥ 0 olmalıdır. Tanım kümesi: [-1, ∞).'
                    : ' Square root requires x + 1 ≥ 0. Domain: [-1, ∞).'}
                </p>
              </div>

              <div className="example-item">
                <h4>{isTr ? 'Örnek 2: Sıra Değişimi' : 'Example 2: Commutativity Failure'}</h4>
                <p>
                  <code>(g ∘ f)(x) = g(√x) = √x + 1</code>.
                  {isTr
                    ? ' Dikkat edilirse √(x + 1) ≠ √x + 1! Örneğin x = 0 için f(g(0)) = 1, fakat g(f(0)) = 1 iken; x = 3 için f(g(3)) = 2, g(f(3)) = √3 + 1 ≈ 2.732!'
                    : ' Notice that √(x + 1) ≠ √x + 1! At x = 3, f(g(3)) = 2 while g(f(3)) = √3 + 1 ≈ 2.732!'}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 4: AI Connection */}
      {activeTab === 'ai' && (
        <div id="panel-comp-ai" role="tabpanel" aria-labelledby="tab-comp-ai" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">13</span> {isTr ? 'Yapay Zekâ Bağı: Katman İstifleme (Layer Stacking)' : 'AI Bridge: Layer Stacking'}
            </h3>
            <p>
              {isTr
                ? 'Derin öğrenmedeki bir "Derin Sinir Ağı" (Deep Neural Network), aslında devasa bir fonksiyon bileşkesinden başka bir şey değildir:'
                : 'A Deep Neural Network is fundamentally a large chain of nested function compositions:'}
            </p>
            <div className="math-definition-box">
              <code>y = f_L(f_{'{'}L-1{'}'}(... f_2(f_1(x)) ...))</code>
            </div>
            <p>
              {isTr
                ? 'Burada her fᵢ katmanı bir afin dönüşüm (ölçekleme ve kaydırma: W · x + b) ve ardından gelen doğrusal olmayan aktivasyon fonksiyonudur (örneğin ReLU). Calculus’un türevdeki en büyük aracı olan Zincir Kuralı (Chain Rule), bu bileşke fonksiyonun geriye doğru türevini alarak yapay zekânın öğrenmesini sağlar (Backpropagation).'
                : 'Each layer fᵢ computes an affine transformation (scaling and shifting: W · x + b) followed by an activation (like ReLU). Calculus’s premier tool, the Chain Rule, differentiates this exact composite function during Backpropagation.'}
            </p>
          </section>
        </div>
      )}
    </article>
  );
}
