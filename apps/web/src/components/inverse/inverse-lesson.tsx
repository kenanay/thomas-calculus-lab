'use client';

import React, {useState} from 'react';

type InverseLessonProps = Readonly<{
  locale: string;
}>;

type TabKey = 'definition' | 'reflection' | 'logarithms' | 'ai-loss';

export function InverseLesson({locale}: InverseLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<TabKey>('definition');

  return (
    <article className="function-lesson-panel" aria-labelledby="lesson-inv-title">
      <header className="lesson-header">
        <div className="lesson-source-tag">
          <span className="source-pill thomas-pill">Thomas’ Calculus 13e §1.6 (s. 41)</span>
          <span className="source-pill ai-pill">
            {isTr ? 'KÖPRÜ: Log-Likelihood & Cross-Entropy' : 'BRIDGE: Log-Likelihood & Cross-Entropy'}
          </span>
        </div>
        <h2 id="lesson-inv-title" className="lesson-title">
          {isTr
            ? 'Ters Fonksiyonlar, Logaritma Yasaları ve Kayıp Fonksiyonları'
            : 'Inverse Functions, Logarithm Laws, and Loss Functions'}
        </h2>
        <p className="lesson-lead">
          {isTr
            ? 'Bir sürecin çıktısından girdisini tek ve kesin bir biçimde geri elde edebilir miyiz? Birebirlik şartı, y = x aynası, doğal logaritma ve modern makine öğreniminin ceza fonksiyonları.'
            : 'Can we uniquely reconstruct the input of a system from its output? One-to-one condition, the y = x mirror, natural logarithms, and machine learning loss functions.'}
        </p>
      </header>

      {/* Tabs Nav */}
      <div className="lesson-nav-tabs" role="tablist" aria-label={isTr ? 'Ders Bölümleri' : 'Lesson Sections'}>
        <button
          type="button"
          role="tab"
          id="tab-inv-def"
          aria-selected={activeTab === 'definition'}
          aria-controls="panel-inv-def"
          className={`lesson-nav-btn ${activeTab === 'definition' ? 'active' : ''}`}
          onClick={() => setActiveTab('definition')}
        >
          {isTr ? '1. Birebirlik ve Yatay Doğru' : '1. One-to-One & Horizontal Line'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-inv-ref"
          aria-selected={activeTab === 'reflection'}
          aria-controls="panel-inv-ref"
          className={`lesson-nav-btn ${activeTab === 'reflection' ? 'active' : ''}`}
          onClick={() => setActiveTab('reflection')}
        >
          {isTr ? '2. y = x Aynası ve Simetri' : '2. y = x Mirror & Symmetry'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-inv-log"
          aria-selected={activeTab === 'logarithms'}
          aria-controls="panel-inv-log"
          className={`lesson-nav-btn ${activeTab === 'logarithms' ? 'active' : ''}`}
          onClick={() => setActiveTab('logarithms')}
        >
          {isTr ? '3. Logaritma Kuralları' : '3. Logarithm Laws'}
        </button>
        <button
          type="button"
          role="tab"
          id="tab-inv-ai"
          aria-selected={activeTab === 'ai-loss'}
          aria-controls="panel-inv-ai"
          className={`lesson-nav-btn ${activeTab === 'ai-loss' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-loss')}
        >
          {isTr ? '4. Yapay Zekâ: Cross-Entropy' : '4. AI: Cross-Entropy Loss'}
        </button>
      </div>

      {/* Tab 1: Definition */}
      {activeTab === 'definition' && (
        <div id="panel-inv-def" role="tabpanel" aria-labelledby="tab-inv-def" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">01–02</span>{' '}
              {isTr ? 'Sezgi: Şifreleme ve Geri Çözme (Decryption)' : 'Intuition: Encryption & Decryption'}
            </h3>
            <p>
              {isTr
                ? 'Bir mesajı şifreleyen f fonksiyonu düşünün. Eğer iki farklı mesaj aynı şifreli metne dönüşseydi (f(x₁) = f(x₂)), şifre çözücü hangi orijinal mesaja döneceğini bilemezdi! Bir fonksiyonun tersinin (f⁻¹) bulunabilmesi için her çıktının yalnızca TEK BİR girdiden gelmesi zorunludur.'
                : 'Imagine an encryption function f. If two distinct plaintexts mapped to the exact same ciphertext (f(x₁) = f(x₂)), decryption would be ambiguous! An inverse function f⁻¹ exists if and only if each output originates from a unique input.'}
            </p>
            <div className="callout-box">
              <strong>{isTr ? 'Birebir Fonksiyon Tanımı (Thomas 1.6):' : 'One-to-One Definition (Thomas 1.6):'}</strong>
              <p style={{margin: '6px 0 0'}}>
                {isTr
                  ? 'Tanım kümesindeki her x₁ ≠ x₂ için f(x₁) ≠ f(x₂) oluyorsa (veya denk olarak f(x₁) = f(x₂) iken x₁ = x₂ ise) f fonksiyonuna birebir (one-to-one) denir.'
                  : 'A function f is one-to-one on a domain D if f(x₁) ≠ f(x₂) whenever x₁ ≠ x₂ in D.'}
              </p>
            </div>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">03–04</span>{' '}
              {isTr ? 'Yatay Doğru Testi ve Tanım Kümesi Kısıtlaması' : 'Horizontal Line Test & Domain Restriction'}
            </h3>
            <p>
              {isTr
                ? 'Düşey doğru testi bir bağıntının fonksiyon olup olmadığını sınarken, YATAY DOĞRU TESTİ fonksiyonun tersinin olup olmadığını sınar: Grafiği iki veya daha fazla noktada kesen tek bir yatay doğru bile varsa fonksiyon birebir değildir (örn. f(x) = x² tüm reel sayılarda).'
                : 'While the vertical line test verifies whether a relation is a function, the HORIZONTAL LINE TEST verifies whether an inverse exists: If any horizontal line intersects the graph at more than one point, the function is not one-to-one (e.g. f(x) = x² across R).'}
            </p>
            <p style={{marginTop: '10px'}}>
              {isTr
                ? 'Ancak tanım kümesini x ≥ 0 ile kısıtlarsak, f(x) = x² birebir hale gelir ve tersi f⁻¹(x) = √x var olur!'
                : 'Restricting the domain to x ≥ 0 restores one-to-one status, yielding the inverse f⁻¹(x) = √x!'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 2: Reflection */}
      {activeTab === 'reflection' && (
        <div id="panel-inv-ref" role="tabpanel" aria-labelledby="tab-inv-ref" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">05–06</span>{' '}
              {isTr ? 'Geometrik Yansıma: y = x Doğrusuna Göre Ayna' : 'Geometric Reflection: Mirror Across y = x'}
            </h3>
            <p>
              {isTr
                ? 'f fonksiyonu (a, b) noktasından geçiyorsa f(a) = b demektir. Ters fonksiyonun tanımı gereği f⁻¹(b) = a olur; yani f⁻¹ eğrisi zorunlu olarak (b, a) noktasından geçer. Koordinat eksenlerinde (a, b) noktasının (b, a) noktasına dönüşmesi, y = x köşegenine göre dik simetri (yansıma) işlemidir.'
                : 'If f passes through (a, b), then f(a) = b. By inverse definition, f⁻¹(b) = a; thus f⁻¹ necessarily contains (b, a). Swapping coordinates (a, b) ↔ (b, a) is geometrically identical to orthogonal reflection across the line y = x.'}
            </p>
            <div className="formula-highlight">
              {isTr ? 'f(f⁻¹(x)) = x  ve  f⁻¹(f(x)) = x' : 'f(f⁻¹(x)) = x  and  f⁻¹(f(x)) = x'}
            </div>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">07–08</span>{' '}
              {isTr ? 'Tanım ve Görüntü Kümelerinin Değişimi' : 'Exchange of Domain and Range'}
            </h3>
            <ul className="lesson-bullets">
              <li>
                <strong>{isTr ? 'f’in Tanım Kümesi = f⁻¹’in Görüntü Kümesi' : 'Domain of f = Range of f⁻¹'}</strong>
              </li>
              <li>
                <strong>{isTr ? 'f’in Görüntü Kümesi = f⁻¹’in Tanım Kümesi' : 'Range of f = Domain of f⁻¹'}</strong>
              </li>
              <li>
                {isTr
                  ? 'Örnek: f(x) = eˣ için tanım (-∞, ∞) ve görüntü (0, ∞) iken; tersi ln(x) için tanım (0, ∞) ve görüntü (-∞, ∞) olur.'
                  : 'Example: for f(x) = eˣ, domain is (-∞, ∞) and range is (0, ∞); for its inverse ln(x), domain is (0, ∞) and range is (-∞, ∞).'}
              </li>
            </ul>
          </section>
        </div>
      )}

      {/* Tab 3: Logarithms */}
      {activeTab === 'logarithms' && (
        <div id="panel-inv-log" role="tabpanel" aria-labelledby="tab-inv-log" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">09–10</span>{' '}
              {isTr ? 'Doğal Logaritma ln(x) ve Cebirsel Özellikler' : 'Natural Logarithm ln(x) & Algebraic Laws'}
            </h3>
            <p>
              {isTr
                ? 'Doğal üstel fonksiyon eˣ kesin artan ve birebir olduğundan tersi mevcuttur ve buna "Doğal Logaritma" (ln x) denir. ln(x) = y ⟺ eʸ = x.'
                : 'Since the natural exponential eˣ is strictly increasing, its inverse exists and is called the Natural Logarithm (ln x). ln(x) = y ⟺ eʸ = x.'}
            </p>
            <ul className="lesson-bullets">
              <li><code>ln(ax) = ln a + ln x</code> — Çarpım logaritması toplama dönüşür.</li>
              <li><code>ln(a/x) = ln a - ln x</code> — Bölüm logaritması farka dönüşür.</li>
              <li><code>ln(xʳ) = r · ln x</code> — Kuvvet başa katsayı olarak geçer.</li>
              <li><code>ln(1) = 0</code> ve <code>ln(e) = 1</code>.</li>
              <li><code>logₐ(x) = ln(x) / ln(a)</code> — Taban değiştirme kuralı.</li>
            </ul>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">13–14</span>{' '}
              {isTr ? 'Asimptot Davranışı ve Negatif Sayı Tuzağı' : 'Asymptotic Behavior & Negative Argument Pitfall'}
            </h3>
            <p>
              {isTr
                ? 'ln(x) fonksiyonu x ≤ 0 için tanımsızdır! x sağdan sıfıra yaklaşırken (x → 0⁺) fonksiyon eksi sonsuza düşer (x = 0 düşey asimptottur). x büyüdükçe fonksiyon sonsuza gider ama artış hızı giderek yavaşlar.'
                : 'ln(x) is undefined for x ≤ 0! As x → 0⁺, ln(x) → -∞ (vertical asymptote at x = 0). As x → ∞, ln(x) → ∞, albeit with ever-decreasing rate of growth.'}
            </p>
          </section>
        </div>
      )}

      {/* Tab 4: AI Cross-Entropy */}
      {activeTab === 'ai-loss' && (
        <div id="panel-inv-ai" role="tabpanel" aria-labelledby="tab-inv-ai" className="lesson-tabpanel">
          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">11–12</span>{' '}
              {isTr ? 'Yapay Zekâda Neden Her Şey Logaritmadır? (Log-Likelihood)' : 'Why Everything in AI Relies on Logarithms (Log-Likelihood)'}
            </h3>
            <p>
              {isTr
                ? 'Bir sınıflandırıcı 1000 örnek için doğru sınıf olasılıklarını p₁, p₂, ..., p₁₀₀₀ olarak hesaplasın. Tüm veri kümesinin ortak gerçekleşme olasılığı (Likelihood) P = ∏ pᵢ çarpımıdır. 1000 tane 0.1’in çarpımı 10⁻¹⁰⁰⁰ eder ve bilgisayarın kayan nokta belleğinde (float) sıfıra yuvarlanıp yok olur (underflow).'
                : 'Consider a classifier predicting probabilities p₁, p₂, ..., p₁₀₀₀ over a dataset. The joint likelihood is the product P = ∏ pᵢ. Multiplying 1000 small probabilities produces 10⁻¹⁰⁰⁰, instantly collapsing to zero in 64-bit float registers (underflow).'}
            </p>
            <div className="formula-highlight">
              {'ln(∏ pᵢ) = ∑ ln(pᵢ)'}
            </div>
            <p style={{marginTop: '10px'}}>
              {isTr
                ? 'Doğal logaritma çarpımı toplama çevirerek underflow sorununu tamamen çözer ve türev almayı olağanüstü kolaylaştırır.'
                : 'The natural logarithm converts fragile products into robust sums, eliminating underflow and greatly simplifying gradient computations.'}
            </p>
          </section>

          <section className="lesson-card">
            <h3 className="card-heading">
              <span className="layer-num">15</span>{' '}
              {isTr ? 'Binary Cross-Entropy (BCE) ve Ağır Ceza Mekanizması' : 'Binary Cross-Entropy (BCE) & Heavy Penalty Mechanism'}
            </h3>
            <p>
              {isTr
                ? 'Gerçek sınıf y = 1 iken model p = 0.99 tahmin ederse kayıp -ln(0.99) ≈ 0.01 olur (neredeyse sıfır ceza). Fakat model kendine aşırı güvenip p = 0.001 gibi yanlış bir tahmin yaparsa ceza -ln(0.001) ≈ 6.91’e ve p → 0 iken +∞’a fırlar! Bu asimptotik ceza, modelin ağırlıklarını hızla doğru yöne iter.'
                : 'When true label y = 1 and prediction is p = 0.99, loss is -ln(0.99) ≈ 0.01 (minimal penalty). But if the model confidently errs with p = 0.001, loss explodes to -ln(0.001) ≈ 6.91, approaching +∞ as p → 0! This steep logarithmic slope aggressively drives gradient descent.'}
            </p>
          </section>
        </div>
      )}
    </article>
  );
}
