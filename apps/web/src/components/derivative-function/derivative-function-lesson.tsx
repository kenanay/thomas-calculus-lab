'use client';

import React, {useState} from 'react';

type DerivativeFunctionLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'concept' | 'notations-theorems' | 'models-pitfalls' | 'ai-evaluation';

export function DerivativeFunctionLesson({locale}: DerivativeFunctionLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('concept');

  return (
    <section className="lesson-panel" aria-labelledby="drv-func-lesson-heading">
      <div className="panel-header">
        <h2 id="drv-func-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Bir Fonksiyon Olarak Türev'
            : '📚 15-Layer Pedagogy: The Derivative as a Function'}
        </h2>
        <span className="source-tag">Thomas’ Calculus 13e §3.2 (s. 128)</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-drv-func-concept"
          aria-selected={activeTab === 'concept'}
          aria-controls="panel-drv-func-concept"
          className={`tab-btn ${activeTab === 'concept' ? 'active' : ''}`}
          onClick={() => setActiveTab('concept')}
        >
          {isTr ? '1. Sezgi & Fonksiyonel Doğuş' : '1. Intuition & Functional Birth'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-drv-func-notations-theorems"
          aria-selected={activeTab === 'notations-theorems'}
          aria-controls="panel-drv-func-notations-theorems"
          className={`tab-btn ${activeTab === 'notations-theorems' ? 'active' : ''}`}
          onClick={() => setActiveTab('notations-theorems')}
        >
          {isTr ? '2. Gösterimler & Teoremler' : '2. Notations & Theorems'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-drv-func-models-pitfalls"
          aria-selected={activeTab === 'models-pitfalls'}
          aria-controls="panel-drv-func-models-pitfalls"
          className={`tab-btn ${activeTab === 'models-pitfalls' ? 'active' : ''}`}
          onClick={() => setActiveTab('models-pitfalls')}
        >
          {isTr ? '3. 4 Model & Yanılgılar' : '3. 4 Models & Pitfalls'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-drv-func-ai-evaluation"
          aria-selected={activeTab === 'ai-evaluation'}
          aria-controls="panel-drv-func-ai-evaluation"
          className={`tab-btn ${activeTab === 'ai-evaluation' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-evaluation')}
        >
          {isTr ? '4. AI Autodiff & Değerlendirme' : '4. AI Autodiff & Self-Check'}
        </button>
      </div>

      {/* TAB 1: Concept & Definition (Layers 1-5) */}
      <div
        id="panel-drv-func-concept"
        role="tabpanel"
        aria-labelledby="tab-drv-func-concept"
        className={`tab-panel ${activeTab === 'concept' ? 'active' : ''}`}
      >
        <article className="layer-block">
          <h3>{isTr ? 'Katman 1: Tarihsel ve Fiziksel Bağlam' : 'Layer 1: Historical & Physical Context'}</h3>
          <p>
            {isTr
              ? "Thomas §3.1'de bir eğrinin belirli bir x=a noktasındaki teğet eğimini ve anlık hızını hesaplamıştık. Ancak Isaac Newton gök mekaniğini ve hareket yasalarını formüle ederken tek bir andaki hızla yetinemezdi; zamanın her anında hızı veren genel bir 'hız fonksiyonuna' ihtiyaç vardı. Gottfried Wilhelm Leibniz ve Joseph-Louis Lagrange, türevi bir noktadaki sabit sayısal değer olmaktan çıkarıp, girdi uzayındaki her x değerine o noktadaki teğet eğimini eşleyen bağımsız bir yeni fonksiyona — f'(x) fonksiyonuna — dönüştürdüler."
              : "In Thomas §3.1 we computed the tangent slope at a specific fixed point x=a. However, Isaac Newton needed a general velocity function mapping every point in time to an instantaneous rate of change. Gottfried Wilhelm Leibniz and Joseph-Louis Lagrange transformed the derivative from a static number at a point into an independent function f'(x) mapping each domain point x to its local tangent slope."}
          </p>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 2: Sezgisel Soru' : 'Layer 2: The Guiding Intuition'}</h3>
          <p>
            {isTr
              ? "Her x noktası için fark bölümü limitini ayrı ayrı sıfırdan hesaplamak zorunda mıyız? Yoksa f(x) fonksiyonunun kurallarından doğrudan türeyen ve x verildiğinde anında teğet eğimini m veren yeni bir f'(x) kuralı elde edebilir miyiz?"
              : "Must we re-evaluate difference quotient limits from scratch for every separate x? Or can we obtain a general formula f'(x) that directly takes any x and outputs the instantaneous tangent slope m?"}
          </p>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 3: İnteraktif Laboratuvar Direktifi' : 'Layer 3: Interactive Laboratory Directive'}</h3>
          <p>
            {isTr
              ? "Yukarıdaki stüdyoda x slider'ını sağa ve sola kaydırın. Üst grafikte teğet doğrusunun eğiminin m nasıl değiştiğini, alt grafikteki yeşil noktanın ise tam olarak bu m değerini yükseklik olarak çizdiğini izleyin. Eğrinin düzleştiği (teğetin yatay olduğu) anlarda alt grafiğin y=0 eksenini kestiğini gözlemleyin."
              : 'Move the x slider in the studio above. Observe how the tangent line on the upper plot tilts, while the green point on the lower plot tracks this exact slope m as its vertical height. Notice that whenever the upper tangent is horizontal, the lower graph crosses the horizontal axis (f\'(x) = 0).'}
          </p>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 4: Kesin Matematiksel Tanım' : 'Layer 4: Formal Mathematical Definition'}</h3>
          <div className="math-display-card">
            <p className="formula-main">
              <code>f&apos;(x) = lim&#123;h → 0&#125; [f(x + h) - f(x)] / h</code>
            </p>
            <p className="formula-alt">
              {isTr ? 'veya alternatif olarak z → x yaklaşımıyla:' : 'or alternatively with z approaching x:'}
              <br />
              <code>f&apos;(x) = lim&#123;z → x&#125; [f(z) - f(x)] / (z - x)</code>
            </p>
          </div>
          <p>
            {isTr
              ? "Bu limitin sonlu bir sayı olarak var olduğu her x noktası için f'(x) tanımlıdır. Limitin var olduğu tüm bu x noktalarının kümesine türev fonksiyonunun tanım kümesi denir."
              : 'For every x where this limit exists as a finite real number, f\'(x) is defined. The set of all such points constitutes the domain of the derivative function.'}
          </p>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 5: Tanım Kümeleri İlişkisi' : 'Layer 5: Domain Relation dom(f\') ⊆ dom(f)'}</h3>
          <p>
            {isTr
              ? "Çok kritik bir ilke: dom(f') her zaman dom(f)'in bir alt kümesidir (dom(f') ⊆ dom(f)). Bir fonksiyonun tanımlı olduğu her noktada türevi olmak zorunda DEĞİLDİR! Örneğin mutlak değer f(x) = |x| fonksiyonu tüm reel sayılarda tanımlıdır (dom(f) = ℝ), fakat x = 0 noktasında köşesi olduğu için f'(0) tanımsızdır; dolayısıyla dom(f') = ℝ \\ {0} olur."
              : "A critical theorem: dom(f') is always a subset of dom(f) (dom(f') ⊆ dom(f)). A function is NOT necessarily differentiable everywhere it is defined! For instance, f(x) = |x| is defined everywhere on ℝ, but because of its sharp corner at x = 0, f'(0) is undefined, making dom(f') = ℝ \\ {0}."}
          </p>
        </article>
      </div>

      {/* TAB 2: Notations & Theorems (Layers 6-8) */}
      <div
        id="panel-drv-func-notations-theorems"
        role="tabpanel"
        aria-labelledby="tab-drv-func-notations-theorems"
        className={`tab-panel ${activeTab === 'notations-theorems' ? 'active' : ''}`}
      >
        <article className="layer-block">
          <h3>{isTr ? 'Katman 6: Klasik Türev Gösterimleri' : 'Layer 6: Classical Derivative Notations'}</h3>
          <p>
            {isTr
              ? "Matematik tarihinde türev için farklı disiplinlere uyarlanmış standart gösterimler geliştirilmiştir:"
              : 'Different historical branches of mathematics developed standard derivative notations:'}
          </p>
          <ul className="lesson-list">
            <li>
              <strong>Lagrange (Asal İşareti):</strong> <code>y&apos;</code> veya <code>f&apos;(x)</code> — Fonksiyon bakış açısı için en yaygın gösterim.
            </li>
            <li>
              <strong>Leibniz (Diferansiyel Oranı):</strong> <code>dy/dx</code> veya <code>d/dx [f(x)]</code> — Fizik, zincir kuralı ve oranlar için ideal.
            </li>
            <li>
              <strong>Euler / Cauchy (Operatör):</strong> <code>D f</code> veya <code>D_x [y]</code> — Türevi fonksiyon uzayında bir lineer operatör olarak inceler.
            </li>
            <li>
              <strong>Newton (Nokta Gösterimi):</strong> <code>ẏ</code> — Fizik ve klasik mekanikte zamana göre türevler için kullanılır.
            </li>
          </ul>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 7: Teorem 1 — Türevlenebilirlik Sürekliliği Gerektirir' : 'Layer 7: Theorem 1 — Differentiability Implies Continuity'}</h3>
          <div className="theorem-card">
            <span className="theorem-badge">{isTr ? 'TEOREM' : 'THEOREM'}</span>
            <p>
              {isTr
                ? "Eğer f fonksiyonu x = c noktasında türevlenebilirse, f bu noktada MUTLAKA süreklidir."
                : 'If f is differentiable at x = c, then f is necessarily continuous at x = c.'}
            </p>
          </div>
          <p>
            {isTr
              ? "İspat Mantığı: lim_{x→c} [f(x) - f(c)] = lim_{x→c} [(f(x)-f(c))/(x-c) · (x-c)] = f'(c) · 0 = 0. Dolayısıyla lim_{x→c} f(x) = f(c) sağlanır. Bu teoremin mantıksal karşıtı (contrapositive): Eğer f, x = c noktasında süreksiz ise, o noktada ASLA türevlenemez."
              : 'Proof insight: lim_{x→c} [f(x) - f(c)] = lim_{x→c} [(f(x)-f(c))/(x-c) · (x-c)] = f\'(c) · 0 = 0. Hence lim_{x→c} f(x) = f(c). Contrapositive: If f is discontinuous at x = c, then f CANNOT be differentiable at c.'}
          </p>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 8: Bir Fonksiyonun Türevlenemediği 4 Durum' : 'Layer 8: Four Cases Where a Function Fails to Have a Derivative'}</h3>
          <div className="cases-grid">
            <div className="case-card">
              <h4>{isTr ? '1. Köşe (Corner)' : '1. Corner'}</h4>
              <p>
                {isTr
                  ? "Sol ve sağ türevler sonlu sayılardır ancak birbirine eşit değildir. Örnek: f(x) = |x| noktasında m_sol = -1 iken m_sağ = +1'dir."
                  : 'Left and right derivatives exist as finite numbers but are unequal. Example: f(x) = |x| at x = 0 (left = -1, right = +1).'}
              </p>
            </div>
            <div className="case-card">
              <h4>{isTr ? '2. Sivri Uç (Cusp)' : '2. Cusp'}</h4>
              <p>
                {isTr
                  ? "Fark bölümü bir taraftan +∞'a, diğer taraftan -∞'a gider. Örnek: f(x) = x^(2/3) fonksiyonunun x = 0 noktası."
                  : 'The difference quotient approaches +∞ from one side and -∞ from the other. Example: f(x) = x^(2/3) at x = 0.'}
              </p>
            </div>
            <div className="case-card">
              <h4>{isTr ? '3. Dik Teğet (Vertical Tangent)' : '3. Vertical Tangent'}</h4>
              <p>
                {isTr
                  ? "Fark bölümü her iki taraftan da aynı sonsuzluğa (+∞ veya -∞) yaklaşır. Teğet x = c dikey doğrusudur, eğim sonlu değildir. Örnek: f(x) = ∛x at x = 0."
                  : 'Difference quotient approaches +∞ (or -∞) from both sides. Tangent is a vertical line x = c with infinite slope. Example: f(x) = ∛x at x = 0.'}
              </p>
            </div>
            <div className="case-card">
              <h4>{isTr ? '4. Süreksizlik (Discontinuity)' : '4. Discontinuity'}</h4>
              <p>
                {isTr
                  ? 'Fonksiyonun grafiğinde sıçrama, delik veya sonsuzluk varsa teğet eğimi tanımlanamaz.'
                  : 'If the graph has a jump, hole, or asymptote, a unique tangent slope cannot be defined.'}
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* TAB 3: Four Models & Pitfalls (Layers 9-11) */}
      <div
        id="panel-drv-func-models-pitfalls"
        role="tabpanel"
        aria-labelledby="tab-drv-func-models-pitfalls"
        className={`tab-panel ${activeTab === 'models-pitfalls' ? 'active' : ''}`}
      >
        <article className="layer-block">
          <h3>{isTr ? 'Katman 9: Laboratuvardaki 4 Modelin Davranışı' : 'Layer 9: Behavior of the 4 Models in the Lab'}</h3>
          <ul className="lesson-list">
            <li>
              <strong>1. Parabol: f(x) = x² - 2x</strong> → Türevi <code>f&apos;(x) = 2x - 2</code>. Düzgün bir doğrudur. x = 1 tepe noktasında teğet yataydır (f&apos;(1) = 0). x &lt; 1 için f azalan ve f&apos; negatiftir; x &gt; 1 için f artan ve f&apos; pozitiftir.
            </li>
            <li>
              <strong>2. Kübik Salınım: f(x) = ⅓x³ - x</strong> → Türevi <code>f&apos;(x) = x² - 1</code>. x = -1 ve x = +1 noktalarında f&apos; sıfırdır (yerel maksimum ve minimum). -1 &lt; x &lt; 1 aralığında f&apos; negatif olduğundan f aşağı doğru iner.
            </li>
            <li>
              <strong>3. Köşe: f(x) = |x|</strong> → Türevi işaret fonksiyonudur: x &gt; 0 için +1, x &lt; 0 için -1. x = 0 noktasında bir basamak süreksizliği vardır; f&apos;(0) tanımsızdır.
            </li>
            <li>
              <strong>4. Dik Teğet: f(x) = ∛x</strong> → Türevi <code>f&apos;(x) = 1 / (3x^(2/3))</code>. x = 0 hariç her yerde pozitiftir. x sıfıra yaklaştıkça türev +∞&apos;a fırlar, x = 0 noktasında teğet dikey eksen olur.
            </li>
          </ul>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 10: Sayısal ve Grafiksel Doğrulama' : 'Layer 10: Numerical & Graphical Verification'}</h3>
          <p>
            {isTr
              ? "Saf matematik motorumuz (@calculus/math-core), hem analitik türev fonksiyonunu hem de çift taraflı sayısal fark yaklaşımını 1e-11 duyarlılıkla hesaplar. Stüdyoda gördüğünüz teğet doğrusu ve alt paneldeki nokta daima aynı saf durumdan beslenir."
              : 'Our pure math engine computes both analytical closed forms and two-sided differences to 1e-11 precision. The tangent line on the upper plot and the point on the lower plot are driven by the exact same computation state.'}
          </p>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 11: Kritik Öğrenci Yanılgıları' : 'Layer 11: Common Misconceptions & Traps'}</h3>
          <div className="pitfall-box">
            <h4>❌ {isTr ? 'Yanılgı 1: "Sürekli olan her fonksiyon türevlenebilirdir."' : 'Trap 1: "Every continuous function is differentiable."'}</h4>
            <p>
              {isTr
                ? "Büyük bir yanılgıdır! Teorem tek yönlüdür: Türevlenebilirlik sürekliliği garanti eder; fakat süreklilik türevlenebilirliği garanti ETMEZ. En açık örnek f(x) = |x|'tir; x = 0'da sürekli olmasına karşın köşe nedeniyle türevsizdir. (Hatta Karl Weierstrass, her noktada sürekli olan ancak hiçbir noktada türevi olmayan fraktal fonksiyonlar inşa etmiştir)."
                : 'A major trap! Differentiability guarantees continuity, but continuity does NOT guarantee differentiability. Absolute value f(x) = |x| is perfectly continuous at x = 0, but fails to have a derivative due to its corner. Karl Weierstrass proved continuous functions can be nowhere differentiable.'}
            </p>
          </div>
          <div className="pitfall-box">
            <h4>❌ {isTr ? 'Yanılgı 2: "Teğet doğrusu eğriyi asla başka bir noktada kesemez."' : 'Trap 2: "A tangent line can never intersect the curve elsewhere."'}</h4>
            <p>
              {isTr
                ? "Öklid geometrisindeki çember teğeti tanımı kalkülüste geçerli değildir. Teğet, eğriye yalnızca YEREL olarak en iyi uyan doğrudur. Kübik modelimizde (⅓x³ - x) teğet doğrusunun eğriyi ileride başka bir noktada kestiğini açıkça görebilirsiniz."
                : 'The circle tangent definition from Euclidean geometry does not apply in calculus. A tangent is the best LOCAL linear approximation; on cubic or oscillating curves it often cuts through the curve at distant points.'}
            </p>
          </div>
        </article>
      </div>

      {/* TAB 4: AI Bridge & Evaluation (Layers 12-15) */}
      <div
        id="panel-drv-func-ai-evaluation"
        role="tabpanel"
        aria-labelledby="tab-drv-func-ai-evaluation"
        className={`tab-panel ${activeTab === 'ai-evaluation' ? 'active' : ''}`}
      >
        <article className="layer-block">
          <h3>{isTr ? 'Katman 12: KÖPRÜ — Dual Sayılar ve Otomatik Türevleme' : 'Layer 12: BRIDGE — Dual Numbers & Automatic Differentiation'}</h3>
          <p>
            {isTr
              ? "Yapay zekâ modellerinde (Transformer, LLM, CNN) milyarlarca parametrenin türevi nasıl hesaplanır? Sembolik türev formülleri katlanarak büyür; sayısal fark bölümleri ise yuvarlama hatası üretir ve her parametre için ayrı çalıştırma gerektirir. Çözüm: Dual Sayılardır (a + bε, ε² = 0). Bir girdi x yerine x + 1ε verildiğinde, cebirsel işlemler otomatik olarak gerçek kısımda f(x)'i, dual kısımda ise kesin f'(x)'i üretir."
              : 'How do deep neural networks compute gradients for billions of parameters? Symbolic differentiation experiences combinatorial explosion; numerical finite differences suffer from catastrophic cancellation. The solution is Dual Numbers (a + bε, ε² = 0). When feeding x + 1ε, the algebra automatically produces f(x) in the real component and the exact derivative f\'(x) in the dual component.'}
          </p>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 13: 5 Dilde Poliglot Doğrulama' : 'Layer 13: Polyglot Verification in 5 Languages'}</h3>
          <p>
            {isTr
              ? "TypeScript, Python, Rust, C++ ve C kod örneklerimiz, Thomas §3.2 ve dual number autodiff mantığını aynı golden değerlerle (x = 3.0 için f(3)=3.0, f'(3)=4.0) uygular."
              : 'Our polyglot code snippets in TypeScript, Python, Rust, C++, and C implement the exact same Thomas §3.2 dual number autodiff algorithm yielding identical golden outputs (f(3)=3.0, f\'(3)=4.0 at x=3.0).'}
          </p>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 14: Öz-Değerlendirme Senaryoları' : 'Layer 14: Self-Assessment Scenarios'}</h3>
          <div className="quiz-card">
            <h4>{isTr ? 'Soru 1: Bir noktada teğet yatay ise f\'(x) neye eşittir?' : 'Question 1: If the tangent is horizontal at a point, what is f\'(x)?'}</h4>
            <p>
              <strong>{isTr ? 'Cevap:' : 'Answer:'}</strong>{' '}
              {isTr
                ? 'Yatay doğruların eğimi 0 olduğundan f\'(x) = 0\'dır. Bu noktalar olası tepe veya çukur (ekstremum) noktalarıdır.'
                : 'Since horizontal lines have slope 0, f\'(x) = 0. These are potential stationary points or local extrema.'}
            </p>
          </div>
          <div className="quiz-card">
            <h4>{isTr ? 'Soru 2: f(x) = |x| için dom(f) ile dom(f\') neden farklıdır?' : 'Question 2: Why do dom(f) and dom(f\') differ for f(x) = |x|?'}</h4>
            <p>
              <strong>{isTr ? 'Cevap:' : 'Answer:'}</strong>{' '}
              {isTr
                ? 'f(x) tüm ℝ üzerinde tanımlıdır. Ancak x = 0 noktasında sol eğim -1, sağ eğim +1 olduğundan iki taraflı limit yoktur ve f\'(0) tanımsızdır. Bu nedenle dom(f\') = ℝ \\ {0}\'dır.'
                : 'f(x) is defined across all ℝ. But at x = 0, the left slope is -1 while right slope is +1; having no two-sided limit, f\'(0) is undefined. Thus dom(f\') = ℝ \\ {0}.'}
            </p>
          </div>
        </article>

        <article className="layer-block">
          <h3>{isTr ? 'Katman 15: Kaynakça ve Referanslar' : 'Layer 15: Academic References'}</h3>
          <ul className="lesson-list">
            <li><strong>Thomas’ Calculus 13th Edition:</strong> George B. Thomas, Maurice D. Weir, Joel Hass — Section 3.2: <em>The Derivative as a Function</em>, pp. 128–135.</li>
            <li><strong>Automatic Differentiation in Machine Learning: a Survey:</strong> Baydin, A. G., Pearlmutter, B. A., Radul, A. A., &amp; Siskind, J. M. (2018), <em>Journal of Machine Learning Research</em>.</li>
            <li><strong>Geliştirici ve Mimari:</strong> Kenan AY — Thomas’ Calculus Lab v1.2.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
