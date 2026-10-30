'use client';

import React, {useState} from 'react';

type DerivativeLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'concept' | 'notation-proof' | 'examples' | 'ai-beyond';

export function DerivativeLesson({locale}: DerivativeLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('concept');

  return (
    <section className="lesson-panel" aria-labelledby="derivative-lesson-heading">
      <div className="panel-header">
        <h2 id="derivative-lesson-heading" className="panel-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Teğetler ve Bir Noktada Türev'
            : '📚 15-Layer Pedagogy: Tangents & Derivative at a Point'}
        </h2>
        <span className="source-tag">Thomas’ Calculus 13e §3.1 (s. 123)</span>
      </div>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-derivative-concept"
          aria-selected={activeTab === 'concept'}
          aria-controls="panel-derivative-concept"
          className={`tab-btn ${activeTab === 'concept' ? 'active' : ''}`}
          onClick={() => setActiveTab('concept')}
        >
          {isTr ? '1. Sezgi & Fark Bölümü' : '1. Intuition & Difference Quotient'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-derivative-notation-proof"
          aria-selected={activeTab === 'notation-proof'}
          aria-controls="panel-derivative-notation-proof"
          className={`tab-btn ${activeTab === 'notation-proof' ? 'active' : ''}`}
          onClick={() => setActiveTab('notation-proof')}
        >
          {isTr ? '2. Simgeler, Teğet & İspat' : '2. Notation, Tangents & Proof'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-derivative-examples"
          aria-selected={activeTab === 'examples'}
          aria-controls="panel-derivative-examples"
          className={`tab-btn ${activeTab === 'examples' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples')}
        >
          {isTr ? '3. 4 Çözümlü Örnek & Köşeler' : '3. 4 Worked Examples & Corners'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-derivative-ai-beyond"
          aria-selected={activeTab === 'ai-beyond'}
          aria-controls="panel-derivative-ai-beyond"
          className={`tab-btn ${activeTab === 'ai-beyond' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-beyond')}
        >
          {isTr ? '4. AI Gradyan İnişi & Kaynak' : '4. AI Gradient Descent & Source'}
        </button>
      </div>

      {/* Tab 1: Concept & Difference Quotient */}
      {activeTab === 'concept' && (
        <div id="panel-derivative-concept" role="tabpanel" aria-labelledby="tab-derivative-concept" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span>{' '}
              {isTr ? 'Hikâye & Sezgi: Tam Bir Anda Hız ve Eğim Ne Anlama Gelir?' : 'Story & Intuition: What Do Instantaneous Velocity & Slope Mean?'}
            </h3>
            <p>
              {isTr
                ? 'Bir roket fırlatılışını hayal edin. Telemetri sistemleri iki saniye arasındaki ortalama yükselme hızını kolayca hesaplar: Δs / Δt. Ancak motor kontrol yazılımı roketin t = 3.000 saniyesindeki anlık hızını ve ivmesini bilmek zorundadır. Tam bir anda zaman aralığı sıfırdır (h = 0). Mesafedeki değişim de sıfırdır. Formülde h = 0 yazarsak 0/0 tanımsızlığıyla karşılaşırız!'
                : 'Imagine a rocket launch. Telemetry easily calculates average ascent speed over an interval: Δs / Δt. But flight control guidance needs instantaneous velocity at t = 3.000 seconds exactly. At an exact instant, duration is zero (h = 0) and distance covered is zero. Direct substitution yields 0/0 undefined!'}
            </p>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'Calculus bu açmazı sekant kirişleri üzerinden çözer: Eğri üzerinde P(a, f(a)) noktasını sabitleyip Q(a+h, f(a+h)) noktasını h adımını küçülterek P\'ye doğru kaydırırız. h sıfıra yaklaştıkça sekant doğruları dönerek tek bir sınır doğrusuna—teğet doğrusuna (tangent line)—yakınsar. Bu teğetin eğimi, fonksiyonun o noktadaki türevidir.'
                : 'Calculus solves this via secant chords: fix point P(a, f(a)) and slide Q(a+h, f(a+h)) along the curve toward P by shrinking step h. As h → 0, secants rotate toward a single limiting line—the tangent line. Its slope is the derivative at that point.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">03–04</span>{' '}
              {isTr ? 'Ön Koşullar & Kesin Tanım: Bir Noktada Türev' : 'Prerequisites & Formal Definition: Derivative at a Point'}
            </h3>
            <p>
              {isTr
                ? 'Ön koşullar: Bölüm 2.1 ortalama değişim oranları, Bölüm 2.2 limit yasaları ve Bölüm 2.4 tek taraflı limitler. Thomas’ Calculus 13e Tanım 1 uyarınca:'
                : 'Prerequisites: Section 2.1 rates of change, Section 2.2 limit laws, and Section 2.4 one-sided limits. Under Thomas’ Calculus 13e Definition 1:'}
            </p>
            <div className="formula-highlight">
              {'f\'(a) = lim_{h → 0} [f(a + h) - f(a)] / h = lim_{x → a} [f(x) - f(a)] / (x - a)'}
            </div>
            <p style={{marginTop: '10px'}}>
              {isTr
                ? 'Eğer bu limit sonlu bir gerçek sayı olarak varsa, f fonksiyonunun x = a noktasında türevlenebilir (differentiable) olduğu söylenir. Limit mevcut değilse (köşe, dik teğet veya sıçrama varsa) fonksiyon o noktada türevlenemez.'
                : 'If this limit exists as a finite real number, f is differentiable at x = a. If the limit does not exist (corner, vertical tangent, or jump), f is not differentiable at that point.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 2: Notation, Tangents & Proof */}
      {activeTab === 'notation-proof' && (
        <div id="panel-derivative-notation-proof" role="tabpanel" aria-labelledby="tab-derivative-notation-proof" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">05–08</span>{' '}
              {isTr ? 'Simgeler, Teğet/Normal Doğruları ve Formül Anatomisi' : 'Notation, Tangent/Normal Lines & Formula Anatomy'}
            </h3>
            <p>
              {isTr
                ? 'Türev farklı bağlamlarda şu standart simgelerle gösterilir:'
                : 'The derivative is denoted using standard notations across contexts:'}
            </p>
            <ul style={{paddingLeft: '20px', marginTop: '6px', lineHeight: '1.6'}}>
              <li><strong>Lagrange (asal simgesi):</strong> f&apos;(a) — fonksiyonel ve kompakt.</li>
              <li><strong>Leibniz (oran simgesi):</strong> df/dx|_{'{x=a}'} — infinitesimal farklar ve zincir kuralında üstün.</li>
              <li><strong>Euler/Cauchy (operatör):</strong> D f(a) — doğrusal operatör bakışı.</li>
            </ul>
            <div className="formula-highlight" style={{marginTop: '12px'}}>
              {'Teğet Doğrusu: y - f(a) = f\'(a) · (x - a)'}
              <br />
              {'Normal Doğru: y - f(a) = -[1 / f\'(a)] · (x - a)  (f\'(a) ≠ 0 ise)'}
            </div>
            <p style={{marginTop: '10px'}}>
              {isTr
                ? 'Formülün anatomisi: [f(a+h) - f(a)] payı çıktının dikey yer değiştirmesini (Δy), h paydası girdinin yatay adımını (Δx) temsil eder. Kesir sekant eğimidir; lim_{h→0} işlemi ise doğrudan bölme (0/0) yapmadan bu eğim trendinin vardığı sonlu durağı bulur.'
                : 'Formula anatomy: numerator [f(a+h) - f(a)] is the vertical output shift (Δy), denominator h is the horizontal step (Δx). The ratio is secant slope; lim_{h→0} captures the limiting value without dividing by zero.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">10</span>{' '}
              {isTr ? 'Cebirsel Türetim ve İspat: f(x) = x² için f\'(a) = 2a' : 'Algebraic Derivation & Proof: f\'(a) = 2a for f(x) = x²'}
            </h3>
            <p>
              {isTr
                ? 'Tanımı f(x) = x² fonksiyonuna doğrudan uygulayalım. h ≠ 0 varsayımıyla fark bölümünü açıyoruz:'
                : 'Apply the definition directly to f(x) = x² under the assumption h ≠ 0:'}
            </p>
            <div className="formula-highlight">
              {'[f(a+h) - f(a)] / h = [(a+h)² - a²] / h = [a² + 2ah + h² - a²] / h = [2ah + h²] / h = 2a + h'}
            </div>
            <p style={{marginTop: '8px'}}>
              {isTr
                ? 'h sıfıra yaklaşırken (h → 0) doğrusal polinom süreklidir: lim_{h→0} (2a + h) = 2a + 0 = 2a. Böylece f\'(a) = 2a ispatlanır. Örneğin a = 1 noktasında teğet eğimi m = 2, teğet doğrusu ise y - 1 = 2(x - 1) ⇒ y = 2x - 1 olur.'
                : 'As h → 0, the linear term is continuous: lim_{h→0} (2a + h) = 2a. Thus f\'(a) = 2a is proved. At a = 1, tangent slope m = 2, giving equation y - 1 = 2(x - 1) ⇒ y = 2x - 1.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 3: Worked Examples & Corners */}
      {activeTab === 'examples' && (
        <div id="panel-derivative-examples" role="tabpanel" aria-labelledby="tab-derivative-examples" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">09</span>{' '}
              {isTr ? 'Dört Özgün Çözümlü Örnek (Kolay, Köşe, Dik Teğet, AI)' : 'Four Worked Examples (Basic, Corner, Vertical Tangent, AI)'}
            </h3>

            <div style={{display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '10px'}}>
              <div style={{background: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '8px', borderLeft: '3px solid #34d399'}}>
                <strong>{isTr ? 'Örnek 1 (Temel Düzgün Parabol):' : 'Example 1 (Basic Smooth Parabola):'}</strong> f(x) = x², a = 1
                <p style={{fontSize: '13px', marginTop: '4px'}}>
                  {isTr
                    ? 'f\'(1) = 2(1) = 2.0. Teğet doğrusu: y = 2x - 1. h = 0.5 için sekant eğimi 2.5, h = 0.001 için 2.001\'dir; hızla 2.0\'a yakınsar.'
                    : 'f\'(1) = 2(1) = 2.0. Tangent: y = 2x - 1. For h = 0.5 secant slope is 2.5; for h = 0.001 it is 2.001, converging rapidly to 2.0.'}
                </p>
              </div>

              <div style={{background: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '8px', borderLeft: '3px solid #f59e0b'}}>
                <strong>{isTr ? 'Örnek 2 (Köşe Noktası - Türev Yok):' : 'Example 2 (Corner Point - No Derivative):'}</strong> f(x) = |x|, a = 0
                <p style={{fontSize: '13px', marginTop: '4px'}}>
                  {isTr
                    ? 'Sağdan eğim: lim_{h→0⁺} (|0+h|-0)/h = h/h = +1. Soldan eğim: lim_{h→0⁻} (|0+h|-0)/h = -h/h = -1. Sol limit (-1) ≠ Sağ limit (+1) olduğundan f\'(0) MEVCUT DEĞİLDİR! Fonksiyon süreklidir ama türevlenemez.'
                    : 'Right slope: lim_{h→0⁺} h/h = +1. Left slope: lim_{h→0⁻} -h/h = -1. Since left (-1) ≠ right (+1), f\'(0) DOES NOT EXIST! Continuous, but non-differentiable.'}
                </p>
              </div>

              <div style={{background: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '8px', borderLeft: '3px solid #38bdf8'}}>
                <strong>{isTr ? 'Örnek 3 (Dik Teğet - Sonsuz Eğim):' : 'Example 3 (Vertical Tangent - Infinite Slope):'}</strong> f(x) = ∛x, a = 0
                <p style={{fontSize: '13px', marginTop: '4px'}}>
                  {isTr
                    ? 'Fark bölümü: (∛h - 0) / h = 1 / h^(2/3). h → 0 iken payda sıfıra gider, kesir +∞\'a fırlar! Geometrik olarak x = 0\'da dikey bir teğet doğrusu vardır, ancak eğim sonlu bir reel sayı olmadığından türev yoktur.'
                    : 'Difference quotient: (∛h - 0) / h = 1 / h^(2/3). As h → 0, the fraction blows up to +∞. Geometrically there is a vertical tangent x = 0, but no finite derivative.'}
                </p>
              </div>

              <div style={{background: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '8px', borderLeft: '3px solid #ec4899'}}>
                <strong>{isTr ? 'Örnek 4 (Yapay Zekâ Loss Gradyanı):' : 'Example 4 (AI Loss Gradient):'}</strong> L(w) = (w - 3)² + 1, w = 5
                <p style={{fontSize: '13px', marginTop: '4px'}}>
                  {isTr
                    ? 'L(5) = 5.0. Gradyan (türev): L\'(5) = 2(5 - 3) = 4.0. Öğrenme hızı η = 0.1 ile yeni ağırlık: w_{yeni} = 5 - 0.1(4.0) = 4.6. Yeni hata: L(4.6) = (1.6)² + 1 = 3.56. Hata 5.0\'dan 3.56\'ya başarıyla düştü!'
                    : 'L(5) = 5.0. Gradient (derivative): L\'(5) = 2(5 - 3) = 4.0. With learning rate η = 0.1, new weight w_next = 5 - 0.1(4.0) = 4.6. New loss L(4.6) = 3.56. Loss successfully decreased!'}
                </p>
              </div>
            </div>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">11</span>{' '}
              {isTr ? 'Kendin Dene & Kavramsal Test' : 'Try It Yourself & Conceptual Check'}
            </h3>
            <p>
              {isTr
                ? 'Yukarıdaki stüdyoda Köşe modelini seçin ve h adımını küçültün. Sol ve sağ sütunların neden asla birbirine yaklaşmadığını gözlemleyin. Ardından Parabol modeline dönüp h = 0.0 butonuna tıklayarak bilgisayarın 0/0 tekilliğine karşı nasıl korunduğunu inceleyin.'
                : 'Select the Corner model above and shrink step h. Observe why left and right columns never converge. Then switch to Parabola and click h = 0.0 to see how the software guards against 0/0 division.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 4: AI Gradient Descent & Source */}
      {activeTab === 'ai-beyond' && (
        <div id="panel-derivative-ai-beyond" role="tabpanel" aria-labelledby="tab-derivative-ai-beyond" className="tab-content-panel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">12–13</span>{' '}
              {isTr ? 'Yapay Zekâ ve Sayısal Optimizasyon Köprüsü' : 'AI & Numerical Optimization Bridge'}
            </h3>
            <p>
              {isTr
                ? 'Yapay zekâ modellerinin (LLM, görüntü üreticiler) eğitimi milyarlarca ağırlık parametresinin optimize edilmesidir. Bir sinir ağındaki her w ağırlığı için bir noktadaki türev (kısmi türev / gradyan), loss fonksiyonunun o parametreye göre anlık eğimini verir. Türevin işareti ağırlığı artırmamız mı azaltmamız mı gerektiğini söyler; büyüklüğü ise kaybın ne kadar dik olduğunu gösterir.'
                : 'Training AI models entails optimizing billions of weight parameters. For each weight w, the derivative at that point (gradient) provides the instantaneous slope of the loss. The sign of the derivative dictates whether to increase or decrease the weight, while its magnitude reflects steepness.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">14–15</span>{' '}
              {isTr ? 'İleri Bağlantılar, Kaynak & Sınırlamalar' : 'Beyond, Source & Limitations'}
            </h3>
            <p>
              {isTr
                ? 'İleri bağlantı: Bu bölümde türevi tek bir sabit x = a noktasında bir sayı olarak hesapladık. Bölüm 3.2\'de bu noktayı serbest bırakarak her x değerine bir f\'(x) eğimi eşleyen türev fonksiyonunu kuracağız. Bölüm 3.3\'te ise limit tanımını her seferinde baştan açmak yerine türev alma kurallarını (kuvvet, çarpım, bölüm) öğreneceğiz.'
                : 'Beyond: In this section we computed the derivative at a single fixed point x = a. In Section 3.2 we allow x to vary to form the derivative function x ↦ f\'(x). In Section 3.3 we develop differentiation rules (power, product, quotient) instead of evaluating limits from scratch.'}
            </p>
            <p style={{marginTop: '8px', fontSize: '13px', color: '#94a3b8'}}>
              {isTr
                ? 'Kaynak: Thomas’ Calculus 13e, Bölüm 3.1 (s. 123–128). Bu açık eğitim laboratuvarı Kenan AY tarafından bağımsız olarak geliştirilmiştir. Hiçbir kullanıcı veya izleme verisi toplanmaz.'
                : 'Source: Thomas’ Calculus 13e, Section 3.1 (pp. 123–128). This open learning lab is independently developed by Kenan AY. No tracking or user data is collected.'}
            </p>
          </section>
        </div>
      )}
    </section>
  );
}
