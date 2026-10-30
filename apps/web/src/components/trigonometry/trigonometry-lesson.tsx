'use client';

import {useState} from 'react';

type TrigonometryLessonProps = Readonly<{
  locale: string;
}>;

type LessonTab = 'concept' | 'identities' | 'proof' | 'ai';

export function TrigonometryLesson({locale}: TrigonometryLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<LessonTab>('concept');

  return (
    <article
      className="function-lesson-panel"
      role="region"
      aria-label={isTr ? 'Trigonometrik Fonksiyonlar Dersi' : 'Trigonometric Functions Lesson'}
    >
      <header className="lesson-header">
        <div className="lesson-source-tag">
          <span className="source-pill thomas-pill">Thomas’ Calculus 13e §1.3 (s. 21)</span>
          <span className="source-pill ai-pill">
            {isTr ? 'AI Köprüsü: Transformer Konumsal Kodlama' : 'AI Bridge: Transformer Positional Encoding'}
          </span>
        </div>
        <h2 className="lesson-title">
          {isTr
            ? '1.3 Trigonometrik Fonksiyonlar (Trigonometric Functions)'
            : '1.3 Trigonometric Functions'}
        </h2>
        <p className="lesson-lead">
          {isTr
            ? 'Birim çember üzerindeki bir noktanın izdüşümünden periyodik dalgalara, temel Pisagor özdeşliğinden modern yapay zekâdaki Transformer konum kodlamasına 15 katmanlı derinlemesine kılavuz.'
            : 'A 15-layer comprehensive guide from unit circle projections and periodic waves to the Pythagorean identity and modern Transformer positional encodings.'}
        </p>
      </header>

      {/* Navigation tabs */}
      <div className="lesson-nav-tabs" role="tablist" aria-label={isTr ? 'Ders Bölümleri' : 'Lesson Sections'}>
        <button
          type="button"
          role="tab"
          id="tab-trig-concept"
          aria-selected={activeTab === 'concept'}
          aria-controls="panel-trig-concept"
          className={`lesson-nav-btn ${activeTab === 'concept' ? 'active' : ''}`}
          onClick={() => setActiveTab('concept')}
        >
          {isTr ? '1. Birim Çember ve Radyan' : '1. Unit Circle & Radians'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-trig-identities"
          aria-selected={activeTab === 'identities'}
          aria-controls="panel-trig-identities"
          className={`lesson-nav-btn ${activeTab === 'identities' ? 'active' : ''}`}
          onClick={() => setActiveTab('identities')}
        >
          {isTr ? '2. Özdeşlikler ve Simetri' : '2. Identities & Symmetry'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-trig-proof"
          aria-selected={activeTab === 'proof'}
          aria-controls="panel-trig-proof"
          className={`lesson-nav-btn ${activeTab === 'proof' ? 'active' : ''}`}
          onClick={() => setActiveTab('proof')}
        >
          {isTr ? '3. Matematiksel İspat' : '3. Mathematical Proof'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-trig-ai"
          aria-selected={activeTab === 'ai'}
          aria-controls="panel-trig-ai"
          className={`lesson-nav-btn ${activeTab === 'ai' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai')}
        >
          {isTr ? '4. Yapay Zekâ Bağı' : '4. AI Connection'}
        </button>
      </div>

      {/* Tab 1: Concept & Radians (Layers 1-4) */}
      {activeTab === 'concept' && (
        <div id="panel-trig-concept" role="tabpanel" aria-labelledby="tab-trig-concept" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span>{' '}
              {isTr ? 'Büyük Resim ve Radyan Doğallığı' : 'The Big Picture & Natural Radians'}
            </h3>
            <p>
              {isTr
                ? 'Neden dereceler (360°) yerine radyan kullanırız? Derece tarihi bir Babil mirasıdır (yılda 360 gün varsayımı). Radyan ise çemberin kendi geometrisinden doğar: Yay uzunluğu s = r · θ formülünde r = 1 alındığında, açının radyan değeri tam olarak çember üzerinde taranan yayın uzunluğuna eşittir!'
                : 'Why do mathematicians prefer radians over degrees (360°)? Degrees are a Babylonian historical relic (approximating 360 days/year). Radians arise naturally from circle geometry: from arc length s = r · θ, setting r = 1 makes the radian angle measure identical to the arc distance traversed along the unit circle!'}
            </p>
            <div className="callout-box">
              <strong>{isTr ? 'Dönüşüm Kuralı:' : 'Conversion Rule:'}</strong>{' '}
              <code>π rad = 180° &nbsp;⟹&nbsp; 1 rad = 180°/π ≈ 57.296°</code>
            </div>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">03–04</span>{' '}
              {isTr ? 'Koordinat Tanımı ve 4 Bölge İşaretleri' : 'Coordinate Definition & The 4 Quadrants'}
            </h3>
            <p>
              {isTr
                ? 'Birim çember (x² + y² = 1) üzerinde başlangıç noktası (1, 0) olan ve saat yönünün tersine θ kadar dönen bir P noktasının koordinatları doğrudan trigonometrik fonksiyonları tanımlar:'
                : 'On the unit circle (x² + y² = 1), a point P starting at (1, 0) and rotated counterclockwise by angle θ defines the fundamental trigonometric functions directly via its coordinates:'}
            </p>
            <ul className="lesson-bullets">
              <li>
                <strong>x = cos(θ)</strong>:{' '}
                {isTr ? 'Yatay izdüşüm (komşu dik kenar).' : 'Horizontal projection (adjacent side).'}
              </li>
              <li>
                <strong>y = sin(θ)</strong>:{' '}
                {isTr ? 'Düşey izdüşüm (karşı dik kenar).' : 'Vertical projection (opposite side).'}
              </li>
              <li>
                <strong>tan(θ) = y / x = sin(θ) / cos(θ)</strong>:{' '}
                {isTr
                  ? 'Yarıçap doğrusunun eğimi. cos(θ) = 0 olduğunda (θ = π/2, 3π/2) tanımsızdır.'
                  : 'Slope of the radial line. Undefined whenever cos(θ) = 0 (at θ = π/2, 3π/2).'}
              </li>
            </ul>
            <div className="quadrant-summary">
              <strong>{isTr ? 'Bölgelere Göre İşaretler:' : 'Signs across Quadrants:'}</strong>
              <div className="quadrant-grid">
                <div>Q1 (0 - π/2): All (+)</div>
                <div>Q2 (π/2 - π): Sin (+), Cos (-), Tan (-)</div>
                <div>Q3 (π - 3π/2): Tan (+), Sin (-), Cos (-)</div>
                <div>Q4 (3π/2 - 2π): Cos (+), Sin (-), Tan (-)</div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Identities & Symmetry (Layers 5-9) */}
      {activeTab === 'identities' && (
        <div id="panel-trig-identities" role="tabpanel" aria-labelledby="tab-trig-identities" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">05–06</span>{' '}
              {isTr ? 'Pisagor Özdeşliği ve Türetilmiş Formüller' : 'Pythagorean Identity & Derived Formulas'}
            </h3>
            <p>
              {isTr
                ? 'Birim çemberdeki her dik üçgende Pisagor bağıntısı (x² + y² = 1) doğrudan şu ana özdeşliği verir:'
                : 'By applying the Pythagorean theorem (x² + y² = 1) to the right triangle in the unit circle:'}
            </p>
            <div className="formula-highlight">
              <code>cos²(θ) + sin²(θ) = 1</code>
            </div>
            <p>
              {isTr
                ? 'Bu eşitliğin her iki tarafını cos²(θ) veya sin²(θ) ile böldüğümüzde diğer iki temel özdeşlik çıkar:'
                : 'Dividing both sides by cos²(θ) or sin²(θ) yields the two secondary Pythagorean identities:'}
            </p>
            <ul className="lesson-bullets">
              <li><code>1 + tan²(θ) = sec²(θ) &nbsp; (cos(θ) ≠ 0)</code></li>
              <li><code>1 + cot²(θ) = csc²(θ) &nbsp; (sin(θ) ≠ 0)</code></li>
            </ul>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">07–09</span>{' '}
              {isTr ? 'Parite (Çift/Tek), Periyot ve Özel Açılar' : 'Parity (Even/Odd), Periodicity & Special Angles'}
            </h3>
            <p>
              {isTr
                ? 'Kosinüs x-ekseni simetrisi nedeniyle çift fonksiyondur: cos(-θ) = cos(θ). Sinüs ise orijin simetrisi nedeniyle tek fonksiyondur: sin(-θ) = -sin(θ).'
                : 'Cosine reflects across the horizontal axis, making it an even function: cos(-θ) = cos(θ). Sine reflects through the origin, making it an odd function: sin(-θ) = -sin(θ).'}
            </p>
            <div className="special-angles-table-box">
              <table className="compact-table">
                <thead>
                  <tr>
                    <th>θ (rad)</th>
                    <th>θ (°)</th>
                    <th>sin(θ)</th>
                    <th>cos(θ)</th>
                    <th>tan(θ)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>0</td><td>0°</td><td>0</td><td>1</td><td>0</td></tr>
                  <tr><td>π/6</td><td>30°</td><td>1/2</td><td>√3/2</td><td>1/√3</td></tr>
                  <tr><td>π/4</td><td>45°</td><td>√2/2</td><td>√2/2</td><td>1</td></tr>
                  <tr><td>π/3</td><td>60°</td><td>√3/2</td><td>1/2</td><td>√3</td></tr>
                  <tr><td>π/2</td><td>90°</td><td>1</td><td>0</td><td>{isTr ? 'Tanımsız' : 'Undefined'}</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* Tab 3: Proof & Verification (Layers 10-11, 13-14) */}
      {activeTab === 'proof' && (
        <div id="panel-trig-proof" role="tabpanel" aria-labelledby="tab-trig-proof" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">10</span>{' '}
              {isTr ? 'Adım Adım Pisagor Özdeşliği İspatı' : 'Step-by-Step Proof of Pythagorean Identity'}
            </h3>
            <ol className="proof-steps-list">
              <li>
                <strong>{isTr ? 'Adım 1 (Çember Tanımı):' : 'Step 1 (Circle Equation):'}</strong>{' '}
                {isTr
                  ? 'Orijin merkezli birim çemberin kartezyen denklemi x² + y² = 1 dir.'
                  : 'The Cartesian equation of the unit circle centered at the origin is x² + y² = 1.'}
              </li>
              <li>
                <strong>{isTr ? 'Adım 2 (Koordinat Eşlemesi):' : 'Step 2 (Coordinate Substitution):'}</strong>{' '}
                {isTr
                  ? 'Birim çember üzerindeki herhangi bir P noktasının koordinatları x = cos(θ) ve y = sin(θ) olarak tanımlanmıştır.'
                  : 'By definition of trigonometric functions on the unit circle, x = cos(θ) and y = sin(θ).'}
              </li>
              <li>
                <strong>{isTr ? 'Adım 3 (Yerine Koyma):' : 'Step 3 (Substitution):'}</strong>{' '}
                {isTr
                  ? 'x ve y değerlerini çember denklemine yerleştirdiğimizde (cos θ)² + (sin θ)² = 1 elde edilir.'
                  : 'Substituting x and y into the circle equation yields (cos θ)² + (sin θ)² = 1.'}
              </li>
              <li>
                <strong>{isTr ? 'Adım 4 (Genelleme):' : 'Step 4 (Generalization):'}</strong>{' '}
                {isTr
                  ? 'Bu eşitlik bütün gerçel sayılar θ ∈ ℝ için koşulsuz olarak geçerlidir. Q.E.D.'
                  : 'This identity holds unconditionally for all real numbers θ ∈ ℝ. Q.E.D.'}
              </li>
            </ol>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">13–14</span>{' '}
              {isTr ? 'Sayısal Kayan Nokta ve Yaygın Hatalar' : 'Floating-Point Precisions & Common Pitfalls'}
            </h3>
            <ul className="lesson-bullets">
              <li>
                <strong>IEEE 754 Kayan Nokta Epsilonu:</strong>{' '}
                {isTr
                  ? 'Bilgisayarda Math.sin(Math.PI) tam 0 vermez; yaklaşık 1.22e-16 üretir. Asimptot kontrollerinde abs(cos) < 1e-11 toleransı kullanılmalıdır.'
                  : 'In computer floating-point math, Math.sin(Math.PI) is not exactly 0; it yields ~1.22e-16. Use a tolerance like abs(cos) < 1e-11 for asymptote checks.'}
              </li>
              <li>
                <strong>{isTr ? 'Lineerlik Yanılgısı:' : 'Linearity Trap:'}</strong>{' '}
                <code>sin(A + B) ≠ sin(A) + sin(B)</code>.{' '}
                {isTr
                  ? 'Doğru açılım: sin(A)cos(B) + cos(A)sin(B).'
                  : 'Correct sum expansion: sin(A)cos(B) + cos(A)sin(B).'}
              </li>
              <li>
                <strong>{isTr ? 'Radyan/Derece Karışıklığı:' : 'Radian/Degree Confusion:'}</strong>{' '}
                {isTr
                  ? 'Tüm programlama dillerindeki (Python, C, Rust) math kütüphaneleri radyan bekler; dereceyi radyana çevirmeyi unutmayın!'
                  : 'Math libraries in Python, C, Rust, and TS expect radians; never pass degrees directly without converting!'}
              </li>
            </ul>
          </section>
        </div>
      )}

      {/* Tab 4: AI Connection (Layer 12, 15) */}
      {activeTab === 'ai' && (
        <div id="panel-trig-ai" role="tabpanel" aria-labelledby="tab-trig-ai" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">12</span>{' '}
              {isTr ? 'Yapay Zekâ Köprüsü: Transformer Konumsal Kodlama' : 'AI Bridge: Transformer Positional Encoding'}
            </h3>
            <p>
              {isTr
                ? 'ChatGPT ve modern LLM mimarilerinin kalbinde yer alan Transformer (Vaswani et al. 2017 "Attention Is All You Need") modeli, kelimeleri aynı anda paralel olarak işler. Fakat bu durum kelimelerin sırasının kaybolmasına yol açar ("Köpek adamı ısırdı" ile "Adam köpeği ısırdı" aynı kelimelere sahiptir).'
                : 'Transformers (Vaswani et al. 2017 "Attention Is All You Need"), the foundation of ChatGPT and modern LLMs, process tokens in parallel. However, Self-Attention is permutation-invariant, meaning it cannot distinguish "dog bit man" from "man bit dog" on its own.'}
            </p>
            <p>
              {isTr
                ? 'Çözüm: Her kelimenin konumuna (pos) geometrik frekanslarda sinüs ve kosinüs dalgaları eklenir:'
                : 'The Solution: Vaswani et al. inject deterministic sinusoidal waves across varying frequencies into each token position:'}
            </p>
            <div className="formula-highlight">
              <code>PE(pos, 2i) = sin(pos / 10000^(2i/d)) &nbsp;·&nbsp; PE(pos, 2i+1) = cos(pos / 10000^(2i/d))</code>
            </div>
            <p>
              {isTr
                ? 'Neden sinüs ve kosinüs? Çünkü cos(α + β) ve sin(α + β) toplam formülleri sayesinde, model doğrusal bir dönüşümle göreceli mesafeleri (pos + k) kolayca öğrenebilir! Trigonometri, 2000 yıllık bir miras olarak modern yapay zekânın hafızasını oluşturmaktadır.'
                : 'Why sine and cosine? Because trigonometric angle addition formulas allow the model to learn relative position offsets (pos + k) as a linear transformation! 2000-year-old calculus powers the sequential memory of state-of-the-art AI.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">15</span>{' '}
              {isTr ? 'Özet ve Kendini Sınama' : 'Summary & Self-Check'}
            </h3>
            <div className="self-check-box">
              <p>
                <strong>{isTr ? 'Soru 1:' : 'Question 1:'}</strong>{' '}
                {isTr
                  ? 'Birim çemberde θ = 3π/2 radyan için (x, y) koordinatları ve tan(θ) nedir?'
                  : 'On the unit circle, what are the (x, y) coordinates and tan(θ) for θ = 3π/2?'}
              </p>
              <p className="answer-reveal">
                <em>{isTr ? 'Cevap:' : 'Answer:'}</em> x = cos(3π/2) = 0, y = sin(3π/2) = -1. tan(3π/2) = -1/0 ={' '}
                <strong>{isTr ? 'Tanımsız (Düşey Asimptot)' : 'Undefined (Vertical Asymptote)'}</strong>.
              </p>
            </div>
          </section>
        </div>
      )}
    </article>
  );
}
